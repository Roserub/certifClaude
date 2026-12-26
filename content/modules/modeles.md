---
id: modeles
title: La famille de modèles Claude
summary: Savoir à quoi sert chaque tier (niveau de gamme), ce qui les distingue vraiment et quelles particularités éliminent un modèle avant même de parler de qualité.
minutes: 30
objectives: [A2.1]
sources:
  - title: Models overview (Claude Docs)
    url: https://platform.claude.com/docs/en/models/overview
  - title: Choosing the right model (Claude Docs)
    url: https://platform.claude.com/docs/en/about-claude/models/choosing-a-model
  - title: Model IDs and versioning (Claude Docs)
    url: https://platform.claude.com/docs/en/about-claude/models/model-ids-and-versions
  - title: Model deprecations (Claude Docs)
    url: https://platform.claude.com/docs/en/about-claude/model-deprecations
  - title: API and data retention (Claude Docs)
    url: https://platform.claude.com/docs/en/manage-claude/api-and-data-retention
  - title: Context windows (Claude Docs)
    url: https://platform.claude.com/docs/en/build-with-claude/context-windows
---

## En une minute

- La famille a quatre **tiers** (niveaux de gamme) ouverts à tous : **Fable** pour la capacité maximale, **Opus** pour les agents et le code de longue haleine, **Sonnet** pour l'équilibre, **Haiku** pour la vitesse et le volume. **Mythos** est réservé à des organisations vérifiées.
- Plus on monte, plus le modèle est capable, cher et souvent lent.
- Certains modèles sont éliminés avant tout test de qualité, parce que ton organisation n'y a pas accès, que ta plateforme ne les sert pas, ou qu'ils obligent à conserver les données 30 jours (la rétention, *retention*).
- Le **thinking** est le raisonnement que Claude mène avant de répondre. Il se règle avec l'**effort**, et la plupart des modèles actuels ne permettent pas de le couper.
- Un ID de modèle désigne un **snapshot**, une version figée. Elle ne change jamais, mais elle finit par être retirée : prévois ta migration.

## Un tier est un compromis, pas une note

Prends deux tâches. La première range 200 000 tickets par jour dans huit catégories. La seconde remanie le code d'un service de 40 000 lignes pendant deux heures, sans supervision. Un même modèle serait soit trop cher et trop lent pour la première, soit trop faible pour la seconde.

Chaque **tier** est un compromis (*trade-off*) entre capacité, vitesse et prix. Le nom (Fable, Opus, Sonnet, Haiku) indique le tier ; le numéro (5.2, 5.6), la génération. Regarde les deux : un Sonnet récent peut dépasser un Opus plus ancien sur ta tâche.

```matrix
title: Une tâche difficile appelle un tier plus capable ; un gros volume, un tier plus léger
caption: C'est un point de départ. Tes evals (tests de qualité rejouables) décident ensuite.
x "Volume et vitesse exigés" "faibles" "forts"
y "Difficulté de la tâche" "faible" "forte"
tl "Fable ou Opus" "Raisonnement exigeant, agents qui travaillent des heures" claude
tr "Opus ou Sonnet" "Agents et code en production" claude
bl "Sonnet" "Analyse, rédaction, petites corrections de code" claude
br "Haiku" "Classification, extraction, routage" claude
```

### La gamme au 25 décembre 2026

| | Fable 5.2 | Opus 5.6 | Sonnet 5.6 | Haiku 5.5 |
|---|---|---|---|---|
| Fait pour | Le raisonnement exigeant et les agents très longs | Le code écrit par des agents et le travail de fond en entreprise | Les tâches bien cadrées, à faire vite et bien | Les gros volumes qui demandent une réponse rapide |
| Latence relative | Modérée | Modérée | Rapide | La plus rapide |
| Fenêtre de contexte | 1M tokens | 1M tokens | 1M tokens | 1M tokens |
| Sortie maximale | 128K tokens | 128K tokens | 128K tokens | 128K tokens |
| Thinking | Toujours actif | Toujours actif | Toujours actif | Actif ; désactivable si l'effort ne dépasse pas `high` |
| Effort par défaut (API Messages) | `high` | `medium` | `medium` | `medium` |
| Rétention de 30 jours exigée | Oui, sauf exception ou EFS (voir plus bas) | Oui, sauf exception ou EFS | Non | Non |
| Prix entrée / sortie par million de tokens | 8 $ / 40 $ | 4 $ / 20 $ | 2 $ / 10 $ | à partir de 0,10 $ / 0,50 $ |

Les prix changent souvent : retiens seulement les **ordres de grandeur**. La sortie coûte cinq fois l'entrée sur toute la gamme, et l'écart de prix d'un tier au suivant n'est pas régulier.

```stack
title: De Fable à Sonnet, le prix est divisé par deux à chaque tier, puis Haiku décroche
caption: Prix d'un million de tokens de sortie en décembre 2026. Le trait de Haiku est un peu élargi pour rester visible.
row "Fable : 40 $"
seg "" 40 claude
row "Opus : 20 $"
seg "" 20 claude
seg "" 20 plain
row "Sonnet : 10 $"
seg "" 10 claude
seg "" 30 plain
row "Haiku : 0,50 $, vingt fois moins que Sonnet"
seg "" 0.5 claude
seg "" 39.5 plain
```

Au-delà de 100 000 tokens de prompt, Haiku 5.5 passe à un tarif cinq fois plus élevé que son tarif de base. Il est alors quatre fois moins cher que Sonnet, et non vingt.

**Mythos 5.2** est le même modèle que Fable 5.2, avec les mêmes capacités et le même prix. Il n'est ouvert qu'aux organisations vérifiées par un programme d'Anthropic, par exemple le Cyber Verification Program. Si l'énoncé ne dit pas que l'organisation a cet accès, une réponse qui s'appuie sur Mythos est fausse.

::: key
Point de départ recommandé par la documentation : Opus à son effort par défaut pour la plupart des usages, Haiku pour les gros volumes simples et vérifiables, Fable quand tes evals montrent qu'Opus à effort élevé ne suffit pas.
:::

## Ce qu'un modèle sait, et ce qu'il ne sait pas

Un modèle connaît le monde jusqu'à sa **date de coupure** (*knowledge cutoff*). Ce qui s'est passé ensuite, il l'ignore, quel que soit son tier. Un modèle plus cher n'est pas forcément plus à jour : au 25 décembre 2026, les connaissances d'Opus 5.6 et de Sonnet 5.6 vont jusqu'en octobre 2026, celles de Fable 5.2 jusqu'en juin 2026.

Un modèle ne connaît pas non plus tes runbooks, ton organigramme ni l'état de ton cluster. Ni un tier supérieur ni le thinking ne créent une information absente.

| Symptôme | Cause | Remède |
|---|---|---|
| La réponse est fausse sur un fait récent ou interne | L'information manque dans le contexte | Apporte la source : [RAG](#/m/rag), outil, document |
| Tous les faits sont là, mais la conclusion est fausse | Le raisonnement est trop court, ou le modèle trop faible | Monte l'effort, puis le tier |
| La conclusion est juste, mais le format est inexploitable | La consigne de sortie est floue | Impose un schéma de sortie, voir [l'API Messages](#/m/messages-api) |

::: trap « Prendre un modèle plus puissant » pour un problème de données
Si la politique interne a changé la semaine dernière et que Claude cite l'ancienne, le tier n'y est pour rien. Corrige le **retrieval** (la recherche des documents à fournir au modèle) ou la mise à jour de ces documents.
:::

## Tokens et fenêtre de contexte

Un **token** est un morceau de mot. Il sert à compter le prix, la taille du contexte et une partie des rate limits (plafonds de requêtes et de tokens par minute). Le **tokenizer** est le programme qui découpe le texte en tokens.

Le tokenizer actuel est arrivé avec Opus 4.7. Pour un même texte, il produit environ 30 % de tokens de plus que le précédent.

```stack
title: Avec le tokenizer actuel, un million de tokens contient un quart de mots en moins
caption: Ce sont des ordres de grandeur. L'écart exact dépend du texte.
row "1 million de tokens, tokenizer précédent"
seg "environ 750 000 mots" 75 data
row "1 million de tokens, tokenizer actuel"
seg "environ 555 000 mots" 55 claude
seg "" 20 plain
```

Quand tu passes d'un ancien modèle à un récent, par exemple de Haiku 4.5 à Haiku 5.5, trois choses changent :

- le prix au token ne suffit plus à prévoir le coût d'une requête, puisque le nombre de tokens augmente ;
- un `max_tokens` réglé sans marge coupe des réponses qui passaient avant ;
- un seuil exprimé en tokens (découpage de documents, quota par client) correspond à moins de texte, sans aucune erreur visible.

Recompte avec l'endpoint `count_tokens`, en donnant **l'ID du modèle cible**. N'utilise pas `tiktoken` : c'est le tokenizer d'OpenAI, et ses comptes ne valent pas pour Claude.

La **fenêtre de contexte** (*context window*) contient tout ce que le modèle lit et écrit pendant une requête : outils, system prompt, historique, images, résultats d'outils, thinking et réponse. Une fenêtre de 1M tokens est un maximum, pas un objectif. Plus le contexte grossit, plus Claude perd en précision et en rappel (*recall*), sa capacité à retrouver ce qu'il a lu. La documentation appelle cela le **context rot**. Un contexte court et pertinent bat souvent un contexte énorme : c'est le sujet de [contexte et mémoire](#/m/contexte-memoire).

## Thinking adaptatif et effort

Sans thinking, les premiers mots générés sont déjà la réponse : le modèle n'a pas de brouillon. Avec le **thinking**, il pose le problème, essaie une approche, vérifie, puis répond.

Le thinking est **adaptatif** (*adaptive thinking*) : Claude décide lui-même combien réfléchir. Il ne réfléchit presque pas pour une question factuelle, et longuement pour un bug difficile. Il peut aussi réfléchir entre deux appels d'outils (*interleaved thinking*). Les modèles récents refusent l'ancien mode à budget fixe (`budget_tokens`).

L'**effort** est ton réglage principal. Le paramètre `output_config.effort` prend cinq valeurs : `low`, `medium`, `high`, `xhigh`, `max`. Les modèles depuis Claude 4.7 les acceptent toutes, les plus anciens non. L'effort agit sur **toute** la sortie : thinking, texte et appels d'outils. À effort bas, Claude réfléchit moins et fait moins d'appels d'outils. La longueur de la réponse change peu sur certains modèles, comme Fable 5.2 : règle-la dans le prompt.

Trois faits surprennent en production :

1. **Le thinking est facturé comme de la sortie.** C'est vrai même si l'API ne te renvoie pas son texte, ce qui est le cas par défaut.
2. **Il compte dans `max_tokens`.** Une limite trop basse peut être atteinte avant le premier mot de la réponse.
3. **Un même niveau ne donne pas le même résultat d'un modèle à l'autre.** La valeur par défaut change aussi : `high` sur Fable 5.2, `medium` sur Opus 5.6. Un autre produit, comme Managed Agents, peut avoir la sienne. Indique donc l'effort dans ta requête, et refais la mesure à chaque migration.

Le choix du niveau est traité dans [choisir le modèle et l'effort](#/m/choix-modele-effort).

## Les particularités qui éliminent un modèle

Avant de comparer la qualité, vérifie que le modèle **peut** servir ta requête. Un scheduler Kubernetes fait pareil : il écarte les nœuds incompatibles, puis il note ceux qui restent.

```flow
title: Trois filtres éliminent un modèle, le quatrième demande seulement de changer ton code
caption: La rétention est la conservation des données par le fournisseur, que certains modèles imposent.
dir: TB
node a "Accès\nton organisation l'a-t-elle ?" plain
node r "Rétention\ntes contrats l'acceptent-ils ?" plain
node p "Plateforme et région\nle modèle y est-il servi ?" plain
node f "Paramètres\nenvoies-tu un champ refusé ?" plain
node s "Noter\nqualité, latence, coût" ok
node x "Éliminé\nquelle que soit sa qualité" danger
node c "Adapter le code\npuis noter" code
a -> r "oui"
a -> x "non"
r -> p "oui"
r -> x "non"
p -> f "oui"
p -> x "non"
f -> s "non"
f -> c "oui"
```

| Particularité (modèles actuels) | Ce qui se passe | Conséquence |
|---|---|---|
| **Rétention de 30 jours exigée** par Fable, Mythos et Opus 5.6 | Toutes les requêtes échouent si la rétention est désactivée : erreur 400 `invalid_request_error`, ou 404 pour Mythos | Sous ZDR (aucune conservation, voir plus bas), prends Sonnet 5.6, Haiku 5.5 ou Opus 5.5, ou demande une exception ou EFS |
| **Thinking toujours actif** sur Fable, Opus et Sonnet | `thinking: {"type": "disabled"}` renvoie une erreur 400 | Baisse l'effort |
| **Prefill supprimé** (début de réponse écrit à la place de Claude) depuis la génération 4.6 | L'API renvoie une erreur 400 | Utilise les structured outputs |
| **Outil forcé supprimé** (`tool_choice` à `any` ou `tool`) sur Fable, Opus et Sonnet | L'API renvoie une erreur 400 | Garde `auto`, demande l'outil dans le prompt et vérifie l'appel dans ton code |
| **`temperature`, `top_p` et `top_k` supprimés** (ils réglaient la part de hasard) | L'API renvoie une erreur 400 avec la version `2026-10-21`. Avec l'ancienne (`2023-06-01`), les modèles depuis Claude 4.7 n'acceptent que `temperature: 1` ou `top_p: 0.99`, jamais les deux, et aucun `top_k` | Guide Claude par le prompt |
| **Classifieurs de sûreté** (*safety classifiers*), des filtres qui peuvent bloquer une demande | L'API répond 200 avec `stop_reason: "refusal"` | Traite ce cas et prévois un fallback (modèle de secours) |

Ces six lignes changeront avec les générations : lis la page « What's new » du modèle et son guide de migration avant de mettre son ID dans ta configuration.

### Rétention et ZDR

**ZDR** (Zero Data Retention) est un accord avec Anthropic : ni les prompts ni les réponses ne sont conservés après l'appel, sauf obligation légale ou lutte contre les abus. Il ne couvre que les fonctions éligibles : l'API Batch, l'API Files ou Managed Agents gardent des données. Les **Covered Models** exigent au contraire 30 jours de conservation, sauf si l'organisation a obtenu une exception ou **EFS** (Enterprise Frontier Safeguards, en bêta). Avec EFS, Anthropic ne conserve rien : les données de sûreté, chiffrées, vont dans ton propre bucket. Les données de santé y sont interdites, et seule l'API Messages est couverte. La règle vaut aussi sur les clouds, mais l'erreur peut changer. Sur Google Cloud géré par Google, l'offre où Google sert lui-même le modèle, Opus 5.6 répond 403 tant que le partage de données n'est pas activé.

```flow
title: Sous ZDR, un Covered Model demande une exception, EFS ou un workspace à part
caption: ZDR : Anthropic ne conserve rien. Covered Model : modèle servi seulement avec 30 jours de rétention. EFS : les données de sûreté vont dans ton propre stockage.
dir: TB
node q "Le modèle exige-t-il\n30 jours de rétention ?" plain
node ok "Appel normal\nZDR s'applique" ok
node e "L'organisation est-elle\néligible à une exception\nou à EFS ?" plain
node x "Utilisable\naprès confirmation d'Anthropic" ok
node d "L'obligation interdit-elle\ntoute conservation ?" plain
node alt "Autre modèle\nsans cette exigence" claude
node ws "Workspace dédié\navec rétention de 30 jours" code
q -> ok "non"
q -> e "oui"
e -> x "oui"
e -> d "non"
d -> alt "oui"
d -> ws "non"
```

La rétention se règle par **workspace**, un espace de travail de la Console avec ses propres clés. Un workspace dédié peut donc accepter la rétention pendant que les autres restent sous ZDR. Le réglage vaut pour toutes les requêtes de ce workspace, quel que soit le modèle : n'y envoie que des données que tu as le droit de conserver. Les autres contrôles sont dans [conformité](#/m/conformite).

## Versions, snapshots et retraits

Depuis la génération 4.6, les ID n'ont plus de date : `claude-opus-5-6`, `claude-haiku-5-5`. On dirait le tag `latest` d'une image, mais un tel ID se comporte comme un digest. Les poids du modèle (*weights*, les paramètres appris) ne changent jamais, et une nouvelle version sort sous un nouvel ID.

Deux nuances :

- Les modèles plus anciens ont un ID daté (`claude-haiku-4-5-20251001`) et un alias court qui le désigne.
- Le service autour du modèle (routage, classifieurs) peut évoluer. Le comportement peut donc varier un peu avec le même ID : rejoue tes evals régulièrement.

```flow
title: Un modèle déprécié répond encore, un modèle retiré ne répond plus
dir: LR
node a "Active\npris en charge et conseillé" ok
node l "Legacy\naucune mise à jour" plain
node d "Deprecated\nrépond encore, retrait daté" plain
node r "Retired\nrépond 404" danger
a -> l
l -> d
d -> r "au moins 60 jours"
```

Pour un modèle public, Anthropic annonce le retrait au moins 60 jours avant. Après cette date, l'API répond **404 `not_found_error`**, sans rediriger vers le successeur. Amazon Bedrock et Google Cloud géré par Google fixent **leurs propres** calendriers : une date lue dans la documentation d'Anthropic ne vaut pas pour ces plateformes. Microsoft Foundry, lui, suit les dates d'Anthropic.

Pour trouver qui appelle encore un vieux modèle, exporte la page Usage de la Console : le fichier CSV détaille l'usage par clé d'API et par modèle. Pour lire les capacités d'un modèle sans les écrire en dur, interroge la Models API. Elle existe sur les plateformes opérées par Anthropic, pas sur Bedrock, Google Cloud géré par Google ni Foundry :

```python
from anthropic import Anthropic

client = Anthropic()
m = client.models.retrieve("claude-opus-5-6")
m.max_input_tokens                              # fenêtre de contexte
m.max_tokens                                    # sortie maximale
m.capabilities.thinking.types.disabled.supported  # False : thinking toujours actif
```

::: example Un test de pré-déploiement utile
Au démarrage du service, ou en CI, appelle `models.retrieve` avec l'ID configuré, dans le workspace de production. Tu détectes d'un coup l'ID mal tapé, le modèle retiré et le modèle auquel ton organisation n'a pas accès. Ajoute **un** vrai appel, avec un `max_tokens` faible : lui seul révèle une rétention incompatible.
:::

::: case Tout renvoie 400 après le changement de modèle
**Situation.** Un éditeur de logiciels médicaux utilise Claude sous ZDR, comme l'imposent ses contrats clients. L'équipe remplace Opus 5.5 par Opus 5.6 dans sa configuration. Toutes les requêtes renvoient alors 400 `invalid_request_error`, y compris un simple « Bonjour ». Sonnet 5.6, avec la même clé, répond normalement.

**Ce qu'on élimine.** Le corps de la requête n'est pas en cause, puisque même la requête minimale échoue. La clé et le réseau fonctionnent, puisqu'un autre modèle répond. Un quota dépassé donnerait un 429. Un ID inexistant ou inaccessible donnerait un 404.

**Ce qui reste.** Le modèle exige une rétention de 30 jours, et l'organisation l'a désactivée. Le message d'erreur le dit : la rétention des données doit être activée.

**Décision.** Les contrats interdisent toute conservation : la contrainte limitante (*binding constraint*) est la rétention, pas la qualité. On revient à Opus 5.5, qui n'a pas cette exigence. En parallèle, on demande à Anthropic si l'organisation est éligible à une exception. On mesure l'écart de qualité, et on l'inscrit comme risque accepté.

**Ce qu'on n'a pas fait.** Activer la rétention dans le workspace de production aurait réglé l'erreur en quelques clics, mais violé les contrats. Réessayer en boucle n'aurait servi à rien : la même requête donne la même erreur 400.
:::

## Pièges d'examen

- **« Prendre le modèle le plus capable »** demande une preuve dans l'énoncé : un échec d'Opus malgré un effort élevé, ou un raisonnement très exigeant. Sinon, ce choix dépasse souvent la limite de latence ou de coût.
- **Une grande fenêtre de contexte n'est pas un argument de qualité.** Toute la gamme actuelle a 1M tokens, donc la fenêtre ne départage plus les tiers.
- **« L'ID sans date suit la dernière version »** est faux. C'est un snapshot figé.
- **« Désactiver le thinking pour gagner en latence »** échoue sur les modèles où il est toujours actif. Baisse plutôt l'effort.
- **Une erreur 400 à chaque requête, sur un seul modèle,** fait penser à une incompatibilité (rétention, paramètre retiré), pas à une panne.
- **Comparer deux modèles au prix du token** oublie le tokenizer, le nombre d'appels et les échecs à refaire.

## Fiche de révision

| À savoir | Valeur ou règle |
|---|---|
| Ordre des tiers | Du plus capable au plus rapide : Fable, Opus, Sonnet, Haiku |
| Mythos | C'est le même modèle que Fable, réservé aux organisations vérifiées |
| Point de départ | Prends Opus à son effort par défaut, ou Haiku si le volume est élevé et la sortie vérifiable |
| Passage à Fable | Passe à Fable quand Opus à effort élevé échoue encore à tes evals |
| Fenêtre et sortie | Toute la gamme actuelle a 1M tokens de contexte et 128K tokens de sortie |
| Prix | La sortie coûte cinq fois l'entrée |
| Tokenizer récent | Il produit environ 30 % de tokens en plus pour le même texte |
| Comptage | Utilise `count_tokens` avec l'ID cible, pas `tiktoken` |
| Thinking | Il est adaptatif, facturé comme de la sortie et compté dans `max_tokens` |
| Effort | `low`, `medium`, `high`, `xhigh` ou `max`. Il agit sur toute la sortie |
| Covered Models | Ils exigent 30 jours de rétention. Sous ZDR, sans exception ni EFS, l'API Claude répond 400, ou 404 pour Mythos |
| ID de modèle | Il désigne un snapshot figé, même sans date |
| Retrait | Il est annoncé au moins 60 jours avant. Ensuite, l'API répond 404 |
| Bedrock, Google Cloud géré par Google | Ces plateformes fixent leurs propres dates de retrait. Foundry suit celles d'Anthropic |

**Le réflexe** : filtre d'abord (accès, rétention, plateforme, paramètres), note ensuite (qualité, latence, coût).
