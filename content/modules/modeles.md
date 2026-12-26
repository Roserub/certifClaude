---
id: modeles
title: La famille de modèles Claude
summary: Savoir à quoi sert chaque tier, ce qui les distingue vraiment et quelles particularités éliminent un modèle avant même de parler de qualité.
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

- La famille a quatre **tiers** ouverts à tous : **Fable** (capacité maximale), **Opus** (agents et code longs), **Sonnet** (équilibre), **Haiku** (vitesse et volume). **Mythos** est réservé à des organisations vérifiées.
- Plus on monte, plus le plafond d'intelligence monte, et plus le prix et la latence montent avec lui.
- Certains modèles sont éliminés avant tout test de qualité : accès réservé, rétention de 30 jours exigée, paramètre refusé, plateforme qui ne les sert pas.
- Le **thinking** (raisonnement interne avant la réponse) est adaptatif. On le règle avec l'**effort**, et il ne se désactive pas sur la plupart des modèles actuels.
- Un ID de modèle est un **snapshot figé**. Il ne change jamais de poids, mais il finit par être retiré : ta migration se planifie.

## Un tier est un compromis, pas une note

Prends deux tâches. La première range 200 000 tickets par jour dans huit catégories. La seconde refactore un service de 40 000 lignes pendant deux heures sans supervision. Un même modèle pourrait faire les deux, mais il serait soit trop cher et trop lent pour la première, soit trop faible pour la seconde.

Un **tier** est une position sur ce compromis. Le nom (Fable, Opus, Sonnet, Haiku) indique le tier. Le numéro (5.2, 5.6) indique la génération. Compare toujours les deux : un Sonnet récent peut dépasser un Opus plus ancien sur ta tâche.

```matrix
title: Une tâche difficile appelle un tier plus capable, un gros volume un tier plus léger
caption: C'est un point de départ pour tes evals (tests de qualité rejouables). La mesure sur ta tâche tranche.
x "Volume et pression de latence" "faible" "forte"
y "Difficulté de la tâche" "faible" "forte"
tl "Fable ou Opus" "Difficile, peu de requêtes : raisonnement exigeant, agents de plusieurs heures" claude
tr "Opus ou Sonnet" "Difficile, beaucoup de requêtes : agents et code en production" claude
bl "Sonnet" "Bien cadré, peu de requêtes : analyse, rédaction, petites corrections de code" ok
br "Haiku" "Simple, très gros volume, réponse rapide : classification, extraction, routage" ok
```

### La gamme au 25 décembre 2026

| | Fable 5.2 | Opus 5.6 | Sonnet 5.6 | Haiku 5.5 |
|---|---|---|---|---|
| Fait pour | Raisonnement exigeant, très longs agents | Code agentique et travail de fond en entreprise | Vitesse et intelligence sur des tâches bien cadrées | Gros volumes sensibles à la latence |
| Latence relative | Modérée | Modérée | Rapide | La plus rapide |
| Fenêtre de contexte | 1M tokens | 1M tokens | 1M tokens | 1M tokens |
| Sortie maximale | 128K tokens | 128K tokens | 128K tokens | 128K tokens |
| Thinking | Toujours actif | Toujours actif | Toujours actif | Actif, désactivable jusqu'à l'effort `high` |
| Effort par défaut | `high` | `medium` | `medium` | `medium` |
| Rétention de 30 jours exigée | Oui, sauf autorisation d'Anthropic | Oui, sauf autorisation d'Anthropic | Non | Non |
| Prix entrée / sortie par million de tokens | 8 $ / 40 $ | 4 $ / 20 $ | 2 $ / 10 $ | dès 0,10 $ / 0,50 $ |

Les prix bougent à chaque génération, et l'examen ne les demande pas. Retiens les **ordres de grandeur** : la sortie coûte cinq fois l'entrée sur toute la gamme, et l'écart entre deux tiers n'est pas régulier.

```stack
title: De Fable à Sonnet le prix est divisé par deux à chaque marche, puis Haiku décroche
caption: Prix d'un million de tokens de sortie en décembre 2026. Le trait de Haiku est un peu élargi pour rester visible.
row "Fable : 40 $"
seg "40 $" 40 claude
row "Opus : 20 $"
seg "20 $" 20 claude
seg "moitié de Fable" 20 plain
row "Sonnet : 10 $"
seg "10 $" 10 claude
seg "quart de Fable" 30 plain
row "Haiku : 0,50 $"
seg "" 0.5 claude
seg "vingt fois moins que Sonnet" 39.5 plain
```

Au-delà de 100 000 tokens de prompt, Haiku 5.5 passe à un tarif cinq fois plus élevé. Sur de très longs documents, il ne coûte donc plus que quatre fois moins que Sonnet, au lieu de vingt.

**Mythos 5.2** est le même modèle que Fable 5.2, avec les mêmes capacités et le même prix. Il n'est ouvert qu'aux organisations vérifiées par un programme d'Anthropic, par exemple le Cyber Verification Program. Si l'énoncé ne dit pas que l'organisation a cet accès, une réponse qui s'appuie sur Mythos est fausse.

::: key
Point de départ recommandé par la documentation : Opus à son effort par défaut pour la plupart des charges, Haiku pour les gros volumes simples et vérifiables, Fable quand tes evals montrent qu'Opus à effort élevé ne suffit pas.
:::

## Ce qu'un modèle sait, et ce qu'il ne sait pas

Un modèle connaît le monde jusqu'à sa **date de coupure** (knowledge cutoff). Au-delà, il ne sait rien, quel que soit son tier. Et la date ne suit pas la gamme : au 25 décembre 2026, Opus 5.6 et Sonnet 5.6 ont une coupure plus récente (octobre 2026) que Fable 5.2 (juin 2026).

Il ne connaît pas non plus tes runbooks, ton organigramme ni l'état de ton cluster. Monter de tier ne crée pas l'information absente. Le thinking non plus : le modèle raisonne à partir du prompt, des résultats d'outils et de son entraînement, il n'ajoute aucun fait.

| Symptôme | Cause | Remède |
|---|---|---|
| Réponse fausse sur un fait récent ou interne | Information absente du contexte | Apporter la source : [RAG](#/m/rag), outil, document |
| Tous les faits sont là, la conclusion est fausse | Raisonnement trop court ou modèle trop faible | Monter l'effort, puis le tier |
| Conclusion juste, format inexploitable | Consigne de sortie floue | Schéma de sortie, voir [l'API Messages](#/m/messages-api) |

::: trap « Prendre un modèle plus puissant » pour un problème de données
Quand l'énoncé dit que la politique interne a changé la semaine dernière et que Claude cite l'ancienne, le tier n'y est pour rien. Le bon remède touche au retrieval (la recherche des documents à fournir au modèle) ou à leur fraîcheur.
:::

## Tokens et fenêtre de contexte

Un **token** est un morceau de mot. C'est l'unité de tout : prix, rate limits (plafonds de requêtes et de tokens par minute), taille du contexte. Le **tokenizer** est le découpeur qui transforme le texte en tokens, et il change selon la génération.

Le tokenizer actuel, arrivé avec Opus 4.7, produit environ 30 % de tokens en plus pour le même texte que le précédent. Le contenu ne change pas, le compteur oui.

```stack
title: Avec le tokenizer actuel, un million de tokens contient un quart de mots en moins
caption: Ordres de grandeur pour de l'anglais courant. La fenêtre annoncée est la même.
row "Tokenizer précédent"
seg "environ 750 000 mots" 75 data
row "Tokenizer actuel"
seg "environ 555 000 mots" 55 claude
seg "195 000 mots de moins" 20 plain
```

Conséquences pour toi quand tu passes d'un ancien modèle à un récent, par exemple de Haiku 4.5 à Haiku 5.5 :

- ton coût par requête ne se déduit pas du seul rapport des prix au token ;
- un `max_tokens` calé au plus juste coupe des réponses qui passaient avant ;
- tes seuils exprimés en tokens (découpage de documents, quota par client) dérivent sans erreur visible.

Recompte avec l'endpoint `count_tokens`, en donnant **l'ID du modèle cible**. N'utilise pas `tiktoken` : c'est le tokenizer d'OpenAI, et il sous-estime Claude, surtout sur le code et les langues autres que l'anglais.

La **fenêtre de contexte** contient tout ce que le modèle lit et écrit pendant une requête : outils, system prompt, historique, images, résultats d'outils, thinking et réponse. Une fenêtre de 1M tokens est une capacité maximale, pas une cible. Plus le contexte grossit, plus la précision et le rappel baissent. La documentation appelle ça **context rot**, la dégradation par accumulation. Un contexte court et pertinent bat souvent un contexte énorme : c'est le sujet de [contexte et mémoire](#/m/contexte-memoire).

## Thinking adaptatif et effort

Sans thinking, les premiers mots générés sont déjà la réponse : le modèle n'a pas de brouillon. Avec le **thinking**, il pose le problème, teste une approche, vérifie, puis répond.

Le mode est dit **adaptatif** parce que Claude décide lui-même combien réfléchir : presque rien pour une question factuelle, longuement pour un bug retors. Il peut aussi réfléchir entre deux appels d'outils (interleaved thinking). L'ancien mode à budget fixe (`budget_tokens`) est refusé par les modèles récents.

L'**effort** est ta commande principale. Le paramètre `output_config.effort` prend cinq valeurs : `low`, `medium`, `high`, `xhigh`, `max`. Il agit sur **toute** la sortie : thinking, texte et appels d'outils. À effort bas, Claude réfléchit moins, regroupe ses appels d'outils et va droit au but.

Trois faits surprennent en production :

1. **Le thinking est facturé comme de la sortie**, même quand son texte ne t'est pas renvoyé (c'est le comportement par défaut).
2. **Il compte dans `max_tokens`.** Une limite trop basse peut être consommée avant le premier mot de la réponse.
3. **Un niveau n'a pas la même valeur d'un modèle à l'autre.** `medium` sur Opus 5.6 ne donne pas la même quantité de réflexion que `medium` sur Opus 5.5, et la valeur par défaut dépend du modèle : `high` sur Fable 5.2, `medium` sur Opus 5.6. Fixe l'effort explicitement et refais la mesure à chaque migration.

Le choix du bon niveau, avec la méthode et les chiffres, est traité dans [choisir le modèle et l'effort](#/m/choix-modele-effort).

## Les particularités qui éliminent un modèle

Avant de comparer la qualité, vérifie que le modèle **peut** servir ta requête. Le parallèle avec un scheduler Kubernetes est juste : on filtre les nœuds incompatibles (predicates), puis on note ceux qui restent. Un modèle qui échoue au filtre ne gagne jamais au score.

```flow
title: On filtre sur quatre critères, puis on note ce qui reste
dir: TB
node a "Accès\nl'organisation peut-elle l'appeler ?" plain
node r "Rétention\ncompatible avec tes contrats ?" plain
node p "Plateforme et région\nle modèle y est-il servi ?" plain
node f "Paramètres et fonctions\nton code envoie-t-il un champ refusé ?" plain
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
| **Rétention de 30 jours exigée** : Fable, Mythos, Opus 5.6 | 400 `invalid_request_error` (404 pour Mythos) sur toutes les requêtes si la rétention est désactivée | Sous ZDR (aucune conservation, voir plus bas), prendre Sonnet 5.6, Haiku 5.5 ou Opus 5.5, ou changer l'arrangement |
| **Thinking toujours actif** : Fable, Opus, Sonnet | `thinking: {"type": "disabled"}` renvoie 400 | Baisser l'effort au lieu de couper |
| **Pas de prefill** (début de réponse imposé dans un message `assistant` final) : depuis la génération 4.6 | 400 | Utiliser les structured outputs |
| **Pas d'outil forcé** (`tool_choice` à `any` ou `tool`) : Fable, Opus et Sonnet actuels | 400 | `auto`, consigne dans le prompt, vérification côté code |
| **Plus de `temperature`, `top_p`, `top_k`** | 400 avec la version d'API `2026-10-21`. Avec l'ancienne, 400 aussi sur les modèles récents, sauf valeur par défaut | Guider par le prompt |
| **Classifieurs de sûreté** | HTTP 200 avec `stop_reason: "refusal"` | Gérer ce cas et prévoir un fallback (modèle de secours) |

Ces six lignes changeront avec les générations. La méthode, elle, reste : lire la page « What's new » du modèle et son guide de migration avant de mettre un ID dans un fichier de configuration.

### Rétention et ZDR

**ZDR** (Zero Data Retention) est un arrangement contractuel : Anthropic ne conserve ni les prompts ni les réponses après l'appel, sauf obligation légale ou lutte contre les abus. Certains modèles sont des **Covered Models**. Ils exigent 30 jours de conservation, sauf si l'organisation a été reconnue éligible à une exception. La règle vaut aussi sur les clouds, avec une autre erreur : sur Google Cloud géré par Google, Opus 5.6 répond 403 tant que le partage de données n'est pas activé.

```flow
title: Sous ZDR, un Covered Model demande une exception, un workspace à part ou un autre choix
dir: TB
node q "Le modèle exige-t-il\n30 jours de rétention ?" plain
node ok "Appel normal\nZDR s'applique" ok
node e "L'organisation est-elle\néligible à l'exception ?" plain
node x "Utilisable\naprès confirmation d'Anthropic" ok
node d "L'obligation interdit-elle\ntoute conservation ?" human
node alt "Autre modèle\nsans cette exigence" claude
node ws "Workspace dédié\navec rétention de 30 jours" code
q -> ok "non"
q -> e "oui"
e -> x "oui"
e -> d "non"
d -> alt "oui"
d -> ws "non"
```

La rétention se règle par **workspace**. Un workspace dédié peut donc accepter la rétention pendant que les autres restent sous ZDR. Le réglage vaut pour toutes les requêtes de ce workspace, quel que soit le modèle : n'y envoie que des données qui ont le droit d'être conservées. Les autres contrôles de conformité sont dans [conformité](#/m/conformite).

## Versions, snapshots et retraits

Depuis la génération 4.6, les ID n'ont plus de date : `claude-opus-5-6`, `claude-haiku-5-5`. Ça ressemble au tag `latest` d'une image, et c'est le contraire : c'est un digest. Les poids derrière cet ID ne changent jamais. Une nouvelle version sort sous un nouvel ID.

Deux nuances :

- Les modèles plus anciens ont un ID daté (`claude-haiku-4-5-20251001`) et un alias court qui pointe dessus.
- L'infrastructure de service autour du modèle (routage, classifieurs, échantillonnage) peut évoluer. Une petite variation de comportement à ID constant est possible, ce qui justifie de rejouer tes evals en continu.

```flow
title: Un modèle déprécié répond encore, un modèle retiré ne répond plus
dir: LR
node a "Active\npleinement supporté" ok
node l "Legacy\nplus de mises à jour" plain
node d "Deprecated\ndate de retrait fixée" human
node r "Retired\nles requêtes échouent" danger
a -> l
l -> d
d -> r "60 jours min"
```

Pour un modèle public, Anthropic annonce le retrait au moins 60 jours avant. Après la date, l'API répond **404 `not_found_error`** : il n'y a pas de redirection automatique vers le successeur. Attention aux plateformes : Amazon Bedrock et Claude sur Google Cloud géré par Google fixent **leurs propres** calendriers. Une date lue dans la documentation d'Anthropic ne vaut pas pour elles.

Pour trouver qui appelle encore un vieux modèle, exporte la page Usage de la Console : le CSV détaille l'usage par clé d'API et par modèle. Pour lire les capacités sans les coder en dur, interroge la Models API :

```python
m = client.models.retrieve("claude-opus-5-6")
m.max_input_tokens                              # fenêtre de contexte
m.max_tokens                                    # sortie maximale
m.capabilities.thinking.types.disabled.supported  # False : thinking toujours actif
```

::: example Un test de pré-déploiement utile
Au démarrage du service, ou en CI, appelle `models.retrieve` avec l'ID configuré, dans le workspace de production. Tu détectes d'un coup l'ID mal tapé, le modèle retiré et le modèle auquel ton organisation n'a pas accès. Ajoute **un** appel réel à `max_tokens` faible : c'est lui qui révèle une rétention incompatible.
:::

::: case Tout renvoie 400 après le changement de modèle
**Situation.** Un éditeur de logiciels médicaux utilise Claude sous un arrangement ZDR imposé par ses contrats clients. L'équipe remplace Opus 5.5 par Opus 5.6 dans sa configuration. Toutes les requêtes renvoient alors 400 `invalid_request_error`, y compris un simple « Bonjour ». Sonnet 5.6, avec la même clé, répond normalement.

**Ce qu'on élimine.** Le corps de la requête n'est pas en cause, puisque même la requête minimale échoue. La clé et le réseau fonctionnent, puisqu'un autre modèle répond. Un quota dépassé donnerait un 429. Un ID inexistant ou inaccessible donnerait un 404.

**Ce qui reste.** Le modèle exige une rétention de 30 jours que la configuration de l'organisation interdit. Le message d'erreur le dit : la rétention des données doit être activée.

**Décision.** Les contrats interdisent toute conservation : la contrainte qui lie est la rétention, pas la qualité. On revient à Opus 5.5, qui n'a pas cette exigence, et on demande en parallèle à Anthropic si l'organisation est éligible à l'exception. L'écart de qualité éventuel est mesuré et inscrit comme risque accepté.

**Ce qu'on n'a pas fait.** Activer la rétention dans le workspace de production aurait fait passer les requêtes en quelques clics, en violant les contrats. Réessayer en boucle n'aurait rien donné : un 400 est déterministe.
:::

## Pièges d'examen

- **« Le modèle le plus capable »** n'est la bonne réponse que si l'énoncé montre un échec de capacité après réglage de l'effort. Sinon il viole souvent la latence ou le coût.
- **Une grande fenêtre de contexte n'est pas un argument de qualité.** Toute la gamme actuelle a 1M tokens, donc la fenêtre ne départage plus les tiers.
- **« L'ID sans date suit la dernière version »** est faux. C'est un snapshot figé.
- **« Désactiver le thinking pour gagner en latence »** échoue sur les modèles où il est toujours actif. Le levier est l'effort.
- **Un 400 systématique sur un seul modèle** fait penser à une incompatibilité (rétention, paramètre retiré), pas à une panne.
- **Comparer deux modèles au prix du token** ignore le tokenizer, le nombre de tours et les échecs à refaire.

## Fiche de révision

| À savoir | Valeur ou règle |
|---|---|
| Ordre des tiers | Fable, Opus, Sonnet, Haiku, du plus capable au plus rapide |
| Mythos | Même modèle que Fable, réservé aux organisations vérifiées |
| Point de départ | Opus à l'effort par défaut ; Haiku si volume élevé et sortie vérifiable |
| Passage à Fable | Quand les evals d'Opus à effort élevé échouent encore |
| Fenêtre et sortie | 1M et 128K sur toute la gamme actuelle |
| Rapport sortie / entrée | La sortie coûte cinq fois l'entrée |
| Tokenizer récent | Environ 30 % de tokens en plus pour le même texte |
| Compter | `count_tokens` avec l'ID cible, jamais `tiktoken` |
| Thinking | Adaptatif, facturé en sortie, inclus dans `max_tokens` |
| Effort | `low`, `medium`, `high`, `xhigh`, `max` ; agit sur toute la sortie |
| Covered Models | 30 jours de rétention exigés. Sous ZDR : 400 sur l'API Claude, 404 pour Mythos, sauf exception accordée |
| ID de modèle | Snapshot figé, y compris sans date |
| Retrait | 60 jours de préavis minimum, puis 404 |
| Bedrock, Google Cloud géré par Google | Calendriers de retrait propres |

**Le réflexe** : filtre d'abord (accès, rétention, plateforme, paramètres), note ensuite (qualité, latence, coût).
