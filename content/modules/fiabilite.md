---
id: fiabilite
title: Fiabilité d'un service Claude
summary: Reconnaître la classe d'échec avant de choisir le remède, puis réessayer, basculer ou s'arrêter, sans exécuter deux fois la même action.
intro: "Un appel à Claude peut échouer comme tout service en ligne. Selon la panne, on réessaie, on bascule ou on s'arrête."
minutes: 40
objectives: [A3.8, D2.1]
sources:
  - title: Claude API errors (Claude Docs)
    url: https://platform.claude.com/docs/en/api/errors
  - title: Stop reasons and fallback (Claude Docs)
    url: https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons
  - title: Refusals and fallback (Claude Docs)
    url: https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback
  - title: Server-side fallback (Claude Docs)
    url: https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback/server-side-fallback
  - title: Rate limits (Claude Docs)
    url: https://platform.claude.com/docs/en/api/rate-limits
---

## En une minute

- Un appel échoue de deux façons : une **erreur HTTP ou réseau** (429, 529, 5xx, timeout) ou un **HTTP 200 inutilisable**, que le champ `stop_reason` signale le plus souvent. Un tableau de bord qui compte les codes HTTP ne voit pas ces réponses inutilisables.
- Chaque classe d'échec a son remède. Attendre soigne un 429 dû au rate limit. Attendre ne soigne ni une réponse coupée, ni un refusal (Claude refuse de répondre), ni un plafond de dépense atteint.
- Les SDK officiels réessaient déjà les erreurs passagères. Ils attendent la durée donnée par l'en-tête `retry-after`, sinon un délai croissant (backoff) avec une part de hasard (jitter). Ta propre boucle autour multiplierait les appels.
- Un **fallback** (la cible de secours, modèle ou plateforme) se prépare avant la panne, car les fonctionnalités, les quotas, le cache, le thinking et la qualité changent d'une cible à l'autre.
- Après un timeout, tu ne sais pas si l'action a eu lieu. Pour un outil à effet de bord (*side effect*), comme un paiement, une **idempotency key** empêche le doublon. Cet identifiant reste le même à chaque tentative, et il est vérifié hors du modèle.

## Deux familles d'échec

Deux incidents, le même après-midi. À 14 h, l'API est surchargée et renvoie des 529 pendant quatre minutes : les erreurs s'affichent partout, l'astreinte sonne. À 16 h, un déploiement baisse `max_tokens`, la longueur maximale d'une réponse. Un résumé sur cinq est coupé au milieu d'une phrase. Toutes les requêtes sont en 200, aucun graphique ne bouge : c'est un client qui te prévient.

Le premier est un échec de **transport** : la requête n'a pas produit de réponse. Le second est un échec de **contenu** : la réponse existe, mais tu ne dois pas t'en servir telle quelle. Le champ `stop_reason` dit pourquoi la réponse s'est arrêtée. Lis-le **avant** `content`.

```flow
title: Chaque classe d'échec a son remède
caption: Avec une erreur HTTP, le modèle ne t'a rien rendu. Un HTTP 200 peut cacher une réponse inutilisable, et stop_reason aide à le voir. En vert, le remède.
dir: TB
node a "Appel à Claude" claude
node h "Erreur HTTP ou réseau" danger
node c "HTTP 200\nlire stop_reason" code
node t "Passagère\n429 de quota, 529, 5xx, timeout" plain
node d "Durable\n400, 401, 403, 404,\nplafond de dépense" plain
node k "Réponse coupée\nou en pause" plain
node r "Réponse à écarter\nrefus, schéma non respecté" plain
node rt "Attendre, réessayer\npuis changer de cible" ok
node dt "Corriger\nrequête, droit ou plafond" ok
node kt "Faire continuer\nou relever la limite,\nou réduire l'entrée" ok
node rr "Jeter\npuis changer de modèle\nou de prompt" ok
a -> h
a -> c
h -> t
h -> d
c -> k
c -> r
t -> rt
d -> dt
k -> kt
r -> rr
```

### Les échecs de transport

| Signal | Ce que ça veut dire | Remède | Ce qui ne sert à rien |
|---|---|---|---|
| 429 de quota, avec `retry-after` | **Ton** quota est atteint (*rate limit*), parfois par une rafale de quelques secondes | Attendre la durée indiquée, puis étaler les envois avec une file d'attente | Réessayer tout de suite |
| 429 `ramp_limit_exceeded` | Ton trafic a augmenté trop vite, même sous le quota : c'est la limite de montée (*ramp limit*) | Attendre la durée de `retry-after`, puis augmenter par étapes | Demander un quota plus haut |
| 429 `enforced_spend_limit_reached` | Le plafond de dépense mensuel (*spend cap*) est atteint. Il dépend de ton usage tier, le niveau que l'API donne à ton organisation. La réponse n'a pas de `retry-after` | Demander un plafond plus haut, ou attendre le premier du mois suivant | Réessayer d'ici là |
| 529 `overloaded_error` | L'API est surchargée, et **ton** quota n'y est pour rien | Réessayer avec un délai croissant (backoff), puis basculer (fallback) | Changer d'usage tier |
| 500, 504, coupure réseau | Panne passagère ou requête trop longue | Backoff, et streaming si la génération est longue | Réessayer sans limite |
| 400, 401, 402, 403, 404, 413 | La requête, l'identité, la facturation ou la taille est en cause | Corriger la cause | Réessayer à l'identique |

La distinction à retenir est **429 contre 529**. Sur l'API Claude, un 429 parle de toi, et la solution est de ton côté : étaler les envois, mettre en cache, demander plus de quota. Un 529 parle du service, et il arrive même avec un trafic minuscule.

Les clouds ont leurs nuances. Amazon Bedrock signale aussi un manque de capacité par un 503. Sur Vertex AI (Claude sur Google Cloud, géré par Google), un 429 peut venir d'une capacité partagée saturée : traite-le alors comme un 529.

Les trois 429 du tableau partagent le type `rate_limit_error`. Sur l'API Messages, le champ `error.details.error_code` les départage : la limite de montée et le plafond ont chacun leur code. Dans ton code, teste ce champ et non le texte du message, qui peut changer. Si le code est absent ou inconnu, décide d'après le type et le statut HTTP.

Le plafond de dépense que **tu** as fixé dans la Console Claude renvoie, lui, un 400, sauf dans le workspace de Claude Code, où ce peut être un 429.

### Les échecs dans un HTTP 200

| `stop_reason` | Ce qui s'est passé | Remède |
|---|---|---|
| `max_tokens` | La sortie, thinking compris, a atteint la limite que tu as fixée | Relancer avec une limite plus haute, ou faire continuer |
| `model_context_window_exceeded` | Entrée et sortie remplissent la context window | Réduire l'entrée : résumer l'historique (compaction), fournir moins de documents ou découper la tâche |
| `refusal` | Un classifier de sûreté, le filtre automatique des demandes dangereuses, a décliné la requête | Jeter le contenu partiel. Si la demande est légitime, faire un seul essai sur un autre modèle. Si le motif est `reasoning_extraction` (le prompt réclame le raisonnement brut), corriger le prompt |
| `pause_turn` | Claude enchaînait des outils exécutés par Anthropic, comme la recherche web, et a atteint le nombre maximal d'itérations | Renvoyer le contenu de l'assistant tel quel, avec les mêmes outils et sans message ajouté |
| `schema_enforcement_failed` | La sortie ne respecte pas le schéma demandé. Les modèles Claude 5.5 et plus anciens ne le signalent pas : valide leur JSON toi-même | Jeter, réessayer une seule fois, puis comparer prompt et schéma |
| `end_turn`, mais `content` est vide | Claude juge son tour terminé. Cela arrive surtout quand du texte suit un `tool_result` dans le même message | Retirer ce texte. Si ça ne suffit pas, demander de continuer dans un nouveau message utilisateur |

**`max_tokens` et la fenêtre pleine se ressemblent, mais leurs remèdes s'opposent.** Dans les deux cas, le texte est coupé. Augmenter `max_tokens` répare une réponse arrêtée par cette limite. Quand la fenêtre est pleine, cela ne change rien, puisque c'est la place qui manque. Et si l'entrée seule dépasse déjà la fenêtre, tu n'obtiens même pas de `stop_reason` : c'est une erreur 400.

**Un tool call peut être coupé.** Claude demande un outil dans un bloc `tool_use`. Ce bloc peut être présent, et même sembler complet, dans une réponse arrêtée par `max_tokens`, par un refusal ou par un schéma non respecté. N'exécute donc un outil que si `stop_reason` vaut `tool_use`.

**Un refusal peut aussi s'écrire en toutes lettres.** Quand Claude décline avec ses propres mots, tu reçois un `end_turn` ordinaire, le signe d'une réponse terminée. Aucun mécanisme de fallback ne voit ce refusal. Pour le repérer, mesure la qualité des réponses ([le monitoring](#/m/monitoring)).

**La liste des `stop_reason` n'est pas fermée.** Des fonctions en bêta ajoutent leurs propres valeurs, comme `server_timeout` (réponse arrêtée par la limite de temps du serveur). Et le même échec change de forme selon la plateforme : sur Amazon Bedrock, un schéma non respecté donne une erreur 400. Écris donc une branche par défaut qui écarte toute valeur inconnue.

::: trap Une erreur au milieu d'un stream
En streaming, la réponse arrive morceau par morceau, et le code 200 part avant le premier token. Une surcharge peut survenir ensuite, comme un événement d'erreur dans le flux. Les SDK **ne réessaient pas** ce cas. Ton code doit vérifier que le flux s'est terminé normalement, sinon il affiche une moitié de réponse.
:::

### Lire la trace avant de choisir le remède

« C'est lent et parfois ça échoue » : la même plainte cache des causes différentes. La trace et les métriques les séparent.

| Ce que tu lis | Ce que ça indique | Remède |
|---|---|---|
| 429 en grappes, alors que 40 % du quota est utilisé en moyenne | Des rafales ou une montée trop rapide, pas un manque de quota | Étaler les envois avec une file |
| 529 sur un seul modèle, les autres répondent | La surcharge ne touche que ce modèle | Cesser d'appeler ce modèle (circuit breaker), et fallback |
| p99 (le délai que 99 % des appels ne dépassent pas) à 30,0 secondes pile | Un timeout coupe l'appel : celui de ton client, de ton proxy ou de ta gateway | Passer en streaming, ou allonger ce timeout |
| Deux exécutions d'outil, **même** identifiant `tool_use` | Le harness (ton code autour du modèle) ou le client HTTP a relancé l'appel | Idempotency key, l'identifiant anti-doublon expliqué plus bas |
| Deux exécutions, identifiants **différents**, après une erreur | Claude a redemandé l'action | Idempotency key tirée de l'action voulue (« rembourser la commande 812 »), et message d'erreur plus clair |
| `stop_reason` vaut `max_tokens` sur les demandes longues | La limite de sortie coupe la réponse | Relever cette limite |

## Réessayer correctement

Un bon retry a quatre propriétés :
- il attend de plus en plus longtemps (**backoff exponentiel**) ;
- il ajoute une part de hasard (**jitter**), pour que mille clients ne reviennent pas à la même seconde ;
- il obéit à `retry-after` quand l'en-tête est là ;
- il s'arrête.

`retry-after` ne dispense pas du jitter. Si 1 200 clients reçoivent la même valeur et attendent exactement 20 secondes, ils reviennent tous ensemble et provoquent la vague suivante. Attends la durée indiquée **plus** un court délai aléatoire, jamais moins. Si les envois sont planifiés, étale-les dès le départ avec une file.

Les SDK officiels font déjà presque tout cela. Par défaut, ils réessaient **deux fois**, soit trois tentatives en tout. Ils le font sur les erreurs de connexion, les timeouts, les codes 408, 409 et 429, et tous les codes à partir de 500. Sans `retry-after`, ils attendent d'environ 0,5 seconde jusqu'à 8 secondes, avec du jitter. Avec cet en-tête, ils attendent exactement la durée indiquée, sans jitter : si tu as beaucoup de clients, c'est à ta file d'étaler les reprises. Si le serveur envoie l'en-tête `x-should-retry`, c'est cet en-tête qui décide de réessayer ou non.

```python
import anthropic

class PlafondMensuel(Exception): pass
class RemettreEnFile(Exception): pass
class ChangerDeCible(Exception): pass
class ReponseInutilisable(Exception): pass

client = anthropic.Anthropic(max_retries=4)               # une seule couche de retry : le SDK

def appeler(pauses=5, **requete):
    try:
        r = client.messages.create(**requete)
    except anthropic.RateLimitError as e:                 # 429, après les retries du SDK
        if e.error_code == "enforced_spend_limit_reached":
            raise PlafondMensuel() from e                 # attendre ne sert à rien
        raise RemettreEnFile() from e                     # notre quota : on ralentit
    except (anthropic.InternalServerError,                # 500, 504, 529
            anthropic.APIConnectionError) as e:           # réseau, timeout client
        raise ChangerDeCible() from e                     # le service : fallback
    # Les 400, 401, 403 et 404 remontent : c'est un bug ou un droit, pas une panne.

    if r.stop_reason in ("end_turn", "tool_use", "stop_sequence") and r.content:
        return r                                          # un end_turn vide n'est pas une réponse
    if r.stop_reason == "pause_turn" and pauses:
        requete["messages"] = requete["messages"] + [{"role": "assistant", "content": r.content}]
        if r.container:
            requete["container"] = r.container.id         # garde les fichiers du tour
        return appeler(pauses - 1, **requete)             # ne renvoie que la suite du tour : garde aussi r
    raise ReponseInutilisable(r.stop_reason)              # coupée, refusée, hors schéma, vide, inconnue
```

### L'amplification

Suppose que le SDK fasse 3 tentatives, que ton code relance 3 fois le SDK, et que ta gateway relance 3 fois chaque appel reçu. Les couches se **multiplient** (*retry amplification*) : 3 × 3 × 3.

```stack
title: Trois couches de retry transforment une demande en 27 appels
caption: Chaque couche fait trois tentatives, et toutes échouent. La charge monte au moment où le service est déjà surchargé.
row "Une couche (SDK)"
seg "3 appels" 3 ok
seg "" 24 plain
row "Deux couches (SDK, ton code)"
seg "9 appels" 9 data
seg "" 18 plain
row "Trois couches (SDK, ton code, gateway)"
seg "27 appels" 27 danger
```

Garde le retry dans **une seule couche**, et fixe un délai maximal pour l'opération entière (*deadline*).

Avec un agent, il existe une couche de plus : **Claude lui-même**. S'il reçoit un résultat d'outil « erreur : timeout », il peut décider de rappeler l'outil. Aucun réglage `max_retries` ne le limite.

### Le timeout trop court

Une génération dure plus longtemps qu'un appel REST ordinaire. Si ton client coupe à 30 secondes une réponse qui en demande 45, chaque tentative repart de zéro et sera coupée elle aussi.

```stack
title: Un timeout plus court que la génération ne laisse aucune tentative réussir
caption: Une réponse de 45 secondes, un timeout client de 30 secondes. Attentes du backoff non comptées.
row "Sans streaming : 90 secondes, aucune réponse"
seg "Tentative 1" 30 danger "coupée à 30 s"
seg "Tentative 2" 30 danger "coupée à 30 s"
seg "Tentative 3" 30 danger "coupée à 30 s"
row "En streaming : 45 secondes, une réponse complète"
seg "Les événements arrivent en continu" 45 ok "rien n'est coupé"
seg "Temps gagné" 45 plain
```

Passe en **streaming** et surveille le silence entre deux événements plutôt que la durée totale. Surveille tous les événements, pas seulement le texte, car le modèle peut réfléchir longtemps sans rien afficher. Pour les travaux de fond, utilise [les batches](#/m/debit-capacite).

Les SDK Python et TypeScript ont leurs propres limites par défaut : dix minutes pour un appel sans streaming, et cinq minutes sans aucune donnée une fois le flux ouvert. Ils refusent même d'envoyer sans streaming une requête dont le `max_tokens` laisse prévoir plus de dix minutes.

## Circuit breaker et dégradation

Le retry insiste sur **une** requête, dans l'espoir que la suivante passe. Le circuit breaker regarde **toutes** les requêtes vers une cible. Après trop d'échecs, le circuit s'**ouvre** : plus aucun appel ne part vers cette cible pendant un moment, comme dans Istio.

La différence se voit pendant une panne. Avec trois tentatives et un timeout de 60 secondes, chaque utilisateur attend au moins trois minutes avant de voir une erreur. Quand le circuit est ouvert, l'appel échoue en quelques millisecondes, et le secours répond tout de suite. La cible en panne reçoit aussi moins de trafic.

Avec Claude, il faut choisir quels échecs ont le droit d'ouvrir le circuit.

```flow
title: Seule la santé du service ouvre le circuit
caption: Circuit fermé, les appels passent. Circuit ouvert, on n'appelle plus la cible. Un refusal et un 400 dépendent de la demande, un 429 de quota dépend de ton débit : aucun ne dit que Claude est en panne. À la reprise, les pourcentages sont la part du trafic rendue à la cible.
dir: TB
node a "Des appels échouent" danger
node o "Circuit ouvert\nle secours répond" danger
node b "Circuit fermé\nralentir ou corriger" code
node p "Sonde\npetite requête" plain
node k "Reprise\n1 %, 10 %, puis 100 %" ok
a -> o "trop de 529, 5xx, timeouts"
a -> b "429, refusal, 400"
o -> p "après un délai"
p --> o "échec"
p -> k "succès"
```

**Fixer le seuil d'ouverture.** Prends un **taux** d'échec sur une fenêtre glissante, avec un nombre minimal d'appels. Par exemple : 50 % d'échecs sur 30 secondes, et au moins 20 appels. Sans ce minimum, deux échecs sur trois appels ouvriraient le circuit la nuit. Un nombre fixe d'échecs, lui, ouvrirait le circuit pour rien en journée : 20 échecs sur 5 000 appels ne font que 0,4 %.

**Choisir le périmètre.** Donne un circuit à chaque cible qui peut tomber seule.

| Périmètre | Pourquoi | Ce qui se passe quand il s'ouvre |
|---|---|---|
| Chaque modèle, dans chaque région de chaque plateforme | Une panne d'Opus ne dit rien de Haiku, et une panne dans une région ne dit rien des autres régions | On bascule vers une autre cible |
| Chaque outil | L'API météo peut tomber alors que Claude va bien | Claude reçoit « outil indisponible » et continue avec les autres |

Avec un circuit unique, un outil en panne couperait tout l'agent. Et si un refusal comptait comme un échec, un seul utilisateur dont les demandes sont refusées couperait le service pour tous.

**Refermer par étapes.** Une sonde réussie ne prouve pas que la cible supporte tout ton trafic. Laisse passer 1 % des requêtes, puis 10 %, puis tout, et rouvre le circuit dès que les échecs reviennent. C'est l'état *half-open*, à moitié ouvert.

**Garder le secours en vie.** Un fallback jamais utilisé échoue souvent le jour où tu en as besoin : quota jamais accordé, prompt jamais adapté, droits expirés. Envoie-lui en permanence 1 à 5 % du trafic réel, noté avec les mêmes evals (tests de qualité), et vérifie que son quota couvre une bascule complète.

**Écrire l'échelle de dégradation** (*graceful degradation*). C'est la liste ordonnée des secours. Décide-la avant l'incident, et teste chaque cran.

```flow
title: On descend cran par cran, sauf si une contrainte en interdit un
caption: On passe au cran suivant quand le précédent a échoué. En pointillé, la contrainte qui interdit un cran et fait passer directement au suivant.
dir: TB
node n1 "1. Même cible\nretry borné du SDK" ok
node n2 "2. Même modèle ailleurs\nautre région ou plateforme" claude
node n3 "3. Autre modèle\ndéjà évalué sur la tâche" claude
node n4 "4. Service réduit\nlecture seule, sans agent" code
node n5 "5. Traitement différé\nfile, réponse plus tard" data
node n6 "6. Humain ou réponse fixe" human
node c2 "Résidence des données\naucune cible dans la zone : sauter" plain
node c3 "Qualité réglementée\nmodèle non validé : sauter" plain
node c5 "Réponse urgente\nattente impossible : sauter" plain
n1 -> n2
n2 -> n3
n3 -> n4
n4 -> n5
n5 -> n6
c2 --> n3
c3 --> n4
c5 --> n6
```

L'ordre dépend de la **contrainte limitante** (*binding constraint*), celle qui décide vraiment. Si les données doivent rester en Europe, le cran 2, le même modèle ailleurs, se limite aux cibles européennes.

::: key Dégrader dans le bon sens
Une fonction de confort échoue ouverte (*fail open*) : on affiche la page sans le résumé. Un **contrôle** échoue fermé (*fail closed*) : si Claude est injoignable alors qu'il doit vérifier un paiement, le paiement attend.
:::

## Basculer vers un autre modèle ou une autre plateforme

Un fallback est un changement de version en urgence. Ce que tu n'as pas vérifié avant peut le faire échouer.

| Ce qui change | Autre modèle, même plateforme | Même modèle, autre plateforme |
|---|---|---|
| Qualité et ton | Ils changent : le prompt a été réglé pour le premier modèle | C'est le même modèle : attends-toi à peu d'écart, et mesure-le |
| Paramètres acceptés | L'effort, le thinking et le tool call imposé par `tool_choice` changent souvent | Une fonction bêta ou une version d'outil peut manquer |
| Fonctionnalités | Elles changent peu | Elles se vérifient une par une |
| Quota | Il est parfois commun : sur l'API Claude, Opus 5.6 et Opus 5.5 partagent une limite, donc basculer de l'un à l'autre ne libère rien | Il est séparé, et se négocie à l'avance |
| Cache | Il repart de zéro, car une entrée appartient à un modèle | Il repart de zéro |
| Identité et réseau | Ils ne changent pas | Les identifiants, les droits IAM et le nom du modèle changent |
| Conformité | Le modèle peut imposer une durée de conservation des données (rétention) | La région de traitement et le contrat changent |

**La parité de fonctionnalités** (*feature parity*) surprend souvent. Les appels Messages, le streaming, les outils et le cache existent partout. Le reste varie, fin 2026 :
- Amazon Bedrock ne propose ni la Files API (dépôt de fichiers), ni l'exécution de code, ni la recherche web côté serveur. Il n'a pas non plus l'API Message Batches, mais AWS a sa propre offre batch.
- Le MCP connector, qui laisse l'API appeler elle-même un MCP server, n'existe ni sur Bedrock ni sur Vertex AI.
- Le server-side fallback, vu plus bas, n'existe que sur l'API Claude et sur Google Cloud dans la version gérée par Anthropic.

Vérifie ces listes pour ta cible et écris un test d'intégration par plateforme. Regarde aussi la rétention : certains modèles récents exigent 30 jours de conservation, et refusent une organisation sous zero data retention (aucune conservation), sauf autorisation d'Anthropic. La comparaison complète est dans [les surfaces et runtimes](#/m/surfaces-runtimes).

**Le cache perdu** peut provoquer une deuxième panne. Sur l'API Claude, les tokens relus depuis le cache ne comptent pas dans la limite de tokens d'entrée par minute. Au premier tour sur un autre modèle, tout l'historique compte.

```stack
title: Sans cache, le même tour consomme 7,5 fois plus de quota
caption: Un tour d'un agent qui garde 150 000 tokens de contexte. Le quota est la limite de tokens d'entrée par minute.
row "Modèle principal, cache chaud"
seg "130 000 tokens relus du cache" 130 ok "hors quota"
seg "20 000 tokens" 20 data "comptés"
row "Modèle de secours, cache vide"
seg "150 000 tokens comptés" 150 danger "risque de 429 en chaîne"
```

Dimensionne le quota de secours **sans cache**, et déplace le trafic par étapes : chaque modèle a sa propre limite de montée.

**Les blocs de thinking** (le raisonnement que Claude produit avant de répondre) ne passent pas toujours d'un modèle à l'autre. Si le nouveau modèle ne sait pas les lire, l'API les écarte de la requête, sans erreur et sans les facturer. Renvoie-les quand même inchangés : si tu reviens au premier modèle, il les relira en général. Si ton code les efface, ce raisonnement est perdu. Garde ensuite la conversation sur le modèle qui a répondu, car le cache de l'un ne sert pas à l'autre.

**La région** n'est pas toujours un levier de capacité. Sur l'API Claude, le champ `inference_geo` choisit la zone de calcul. Le passer de `us` à `global` ne donne aucun quota supplémentaire, car les deux valeurs puisent dans la même réserve. Sur les clouds, les endpoints régionaux et globaux sont des cibles distinctes, et le choix engage la résidence des données.

::: note Dans Claude Code et l'Agent SDK
L'option `fallbackModel` (`fallback_model` en Python) accepte jusqu'à trois modèles, à essayer quand le principal est surchargé ou indisponible. Elle n'agit ni sur un 429 ni sur une coupure réseau. Le modèle principal est retenté au début de chaque tour de l'utilisateur, donc une panne courte ne laisse pas la session sur le secours pour toujours.
:::

## Les refusals ont leur propre mécanisme

Un refusal arrive en HTTP 200, donc ni le retry du SDK ni un circuit breaker fondé sur les codes HTTP ne le voient. Il peut arriver au milieu d'une réponse.

1. **Teste `stop_reason` avant de lire le contenu.** En cas de refusal, jette toute réponse partielle, et n'exécute aucun outil de ce tour, même si le bloc `tool_use` semble complet.
2. **Ne relance pas la même requête sur le même modèle** : il refusera le plus souvent encore. Un autre modèle, qui a ses propres protections, peut répondre à une demande légitime.
3. **Retire le tour refusé de l'historique** si tu restes sur ce modèle, sinon les tours suivants seront souvent refusés aussi.

**Borne ce recours.** Fixe d'avance une courte liste de modèles, et ne fais qu'un essai par modèle. Reformuler ou changer de modèle jusqu'à obtenir une réponse, c'est attaquer ton propre [guardrail](#/m/garde-fous). Tu peux ajouter une fois une information vraie qui manquait, pas davantage. Si le secours refuse aussi, affiche un message clair et propose un relais humain.

Avec le **server-side fallback** (en bêta), l'API renvoie elle-même la requête refusée à un autre modèle, dans le même appel. Tu ajoutes le champ `fallbacks`, avec `"default"` ou une liste de trois modèles au plus, pris parmi ceux qu'Anthropic autorise. Le refusal te revient si sa catégorie n'a pas de modèle de secours, si le secours refuse aussi, ou s'il est surchargé ou à court de quota.

```python
r = client.beta.messages.create(
    model="claude-opus-5-6",
    max_tokens=16000,
    fallbacks="default",
    betas=["server-side-fallback-2026-07-01"],
    messages=messages,
)
servi_par = r.model               # le modèle qui a produit ce message : à tracer
refuse = r.stop_reason == "refusal"   # possible même avec un secours : à tester
```

::: trap Ce champ ne protège pas d'une panne
Le server-side fallback se déclenche **uniquement** sur un refusal. Un 429, un 529 ou une erreur serveur du premier modèle te revient tel quel. Pour ces cas, le fallback est dans ton code ou ta gateway.
:::

Si la conversation continue, renvoie le contenu reçu, y compris le bloc `fallback` qui marque le changement de modèle, et garde l'en-tête bêta. En streaming, si le refusal est arrivé en cours de réponse, retire d'abord les blocs de thinking et les appels d'outils du modèle qui a refusé.

Si ta plateforme n'a pas cette fonction, le SDK propose un middleware côté client, en bêta lui aussi. Il renvoie la requête refusée, quelle que soit la catégorie, aux modèles que tu listes : chaque essai est une requête de plus. Les batches n'acceptent pas `fallbacks`. Un refusal y apparaît comme un résultat `succeeded` dont le message porte `stop_reason: "refusal"` : renvoie-le toi-même vers un autre modèle.

Sur Opus 5.6 et Sonnet 5.6, le server-side fallback ne relance jamais un refusal de catégorie `general_harms` (dangers généraux) ou `reasoning_extraction` (extraction du raisonnement), même si tu nommes des modèles. Un refusal `reasoning_extraction` vient en général d'un prompt ou d'une Skill qui demande à Claude d'écrire son raisonnement, mot pour mot ou dans un format imposé (balise `<thinking>`, champ JSON `reasoning`). Corrige alors le **prompt** : demande une courte justification.

Compte les refusals dans une métrique à part, avec le modèle qui a finalement répondu. Les refusals qu'aucun secours n'a rattrapés sont ceux que tes utilisateurs subissent. Une hausse brutale peut venir d'une attaque, d'un prompt devenu inadapté ou d'un changement de modèle. Suis-les aussi **par utilisateur** : si l'un d'eux les accumule, préviens-le, ralentis ses demandes, puis suspends son accès. Si les refusals bloquent un métier légitime, comme le test d'intrusion autorisé, demande l'accès prévu, ici le Cyber Verification Program d'Anthropic.

## L'effet en double après un timeout

Un timeout ne dit pas « l'action a échoué ». Il dit « je ne sais pas ». Le paiement est peut-être passé, et seule la réponse s'est perdue. Relancer risque de payer deux fois. Ne pas relancer risque de ne jamais payer.

L'**idempotency key** lève le doute : un identifiant de l'intention, envoyé avec chaque tentative. Le service qui exécute garde la clé et le résultat, pendant une durée que tu dois vérifier. À la deuxième demande avec la même clé, il renvoie le résultat enregistré sans rien refaire.

```seq
title: Deux requêtes, une seule clé, un seul remboursement
caption: Le harness, ton code autour du modèle, fabrique la clé. À la seconde requête, l'API reconnaît la clé et rend le reçu sans payer de nouveau.
actor c "Claude" claude
actor h "Harness" code
actor p "API de paiement" ext
c -> h "rembourser(commande 812)"
h -> h "clé = remboursement:812"
h -> p "requête + clé"
p -> p "remboursement effectué"
note h,p "la réponse se perd, timeout" danger
h -> p "même requête, même clé"
p --> h "déjà fait, reçu R-55"
h --> c "tool_result : R-55"
note h "un seul remboursement" ok
```

Essaie le simulateur avec et sans clé : augmente le taux de timeouts, puis le nombre de tentatives, et regarde les paiements en double.

::: lab retry
:::

### Plusieurs services, tout ou rien

Un voyage demande un vol, un hôtel et une voiture chez trois fournisseurs. Aucune transaction ne les couvre ensemble : si l'hôtel refuse après le paiement du vol, le client a un billet inutile. Une idempotency key évite les doublons, pas les lots incomplets.

Regarde d'abord si chaque service sait **réserver sans engager** : une option gratuite avec une date d'expiration, souvent appelée *hold*. Ton code pose toutes les options. Si elles sont toutes accordées, il les confirme. Sinon, il libère celles qu'il a obtenues.

Si l'option n'existe pas, exécute d'abord les étapes faciles à annuler et garde l'irréversible pour la fin. Prévois aussi une **compensation** par étape, c'est-à-dire l'action qui la défait : annuler, rembourser. Cette suite d'étapes compensables s'appelle une **saga**. Elle s'écrit dans le code, jamais dans une consigne à l'agent.

```flow
title: Tout confirmer d'un coup, ou savoir tout défaire
caption: Les deux chemins vivent dans ton code. Claude demande le voyage, il ne choisit pas l'ordre.
dir: TB
node q "Peut-on réserver\nsans s'engager ?" plain
node h "Poser les options\nvol, hôtel, voiture" code
node s "Payer étape par étape\nl'irréversible en dernier" code
node c "Tout confirmer" ok
node l "Libérer les options\nrien n'est payé" danger
node f "Voyage complet" ok
node d "Compenser\ndéfaire les étapes faites" danger
q -> h "oui"
q -> s "non"
h -> c "toutes accordées"
h -> l "une refusée"
s -> f "toutes réussies"
s -> d "une échoue"
```

### Bien choisir la clé

| Clé | Ce qu'elle arrête | Où elle échoue |
|---|---|---|
| UUID créé à chaque tentative | Rien | Chaque tentative semble nouvelle, donc le doublon passe |
| Identifiant du bloc `tool_use` | Le doublon du harness, qui rejoue **le même** appel | Claude redemande l'action : nouvel identifiant, donc doublon |
| Empreinte (*hash*) des arguments | Le doublon d'un appel identique mot pour mot | Un libellé reformulé change l'empreinte |
| **Intention métier** : opération et commande | Les doublons du réseau, du harness et de Claude | Deux opérations légitimes sur la même commande ont la même clé : ajoute un numéro de rang (échéance 1, échéance 2) |

La clé est fabriquée par **ton code** à partir de données métier, jamais demandée à Claude. Elle est vérifiée par le système qui agit, avec une contrainte d'unicité, comme un admission controller qui refuse l'objet quoi qu'ait promis le client.

```python
# paiement : le client de ton API de paiement ; Timeout : son exception
def rembourser(commande_id: str, montant: int) -> dict:
    cle = f"remboursement:{commande_id}"
    try:
        recu = paiement.refund(commande_id, montant, idempotency_key=cle, timeout=10)
        return {"content": f"Remboursé, reçu {recu.id}"}
    except Timeout:
        etat = paiement.chercher(idempotency_key=cle)      # on demande, on ne devine pas
        if etat:
            return {"content": f"Remboursé, reçu {etat.id}"}
        return {"content": "Statut inconnu. Ne relance pas, le système réconcilie.",
                "is_error": True}
```

Si l'API distante n'accepte pas de clé, écris l'intention dans ta base avant l'appel, puis réconcilie : compare ta base avec l'état réel du service avant de relancer. Et si l'outil ne fait que lire, relance librement. Dans MCP, un serveur peut déclarer un outil sans danger à rejouer avec l'annotation `idempotentHint`, mais c'est une **indication**, pas une garantie.

L'appel à Claude n'est pas idempotent. Rejoué, il produit une autre réponse, avec de nouveaux identifiants d'outils. Sauvegarde donc la réponse du modèle **avant** d'exécuter ses outils : après un crash, tu reprends les mêmes appels au lieu d'en demander d'autres. C'est le sujet de [l'exécution durable](#/m/execution-durable).

::: case Des remboursements en double le vendredi soir
**Situation.** Un agent de support émet des remboursements. Le vendredi soir, 1,8 % des dossiers sont remboursés deux fois, contre aucun le reste de la semaine. Le system prompt contient déjà : « N'appelle jamais `create_refund` deux fois ». Le taux d'erreurs de l'API Claude est normal. Dans les traces, le p99 de l'API de paiement passe de 2 à 14 secondes le vendredi soir, et l'outil abandonne à 10 secondes.

**Ce qu'on élimine.** Ce n'est pas un problème de capacité côté Claude : pas de 429 ni de 529. Ce n'est pas une hallucination : chaque doublon suit un timeout de l'outil. Dans 60 % des cas, le client HTTP a réessayé. Dans 40 %, Claude a reçu « timeout » et a refait l'appel avec un nouvel identifiant.

**Décision.** Une idempotency key construite par le harness, `remboursement:{commande}`, avec une contrainte d'unicité côté paiement. Après un timeout, l'outil interroge l'état du paiement au lieu de renvoyer « timeout » à Claude. Un test automatique coupe la réponse après exécution et vérifie qu'un seul remboursement existe.

**Ce qu'on n'a pas fait.** Durcir la consigne : elle existe déjà et ne couvre pas les retries HTTP. Monter le timeout à 30 secondes : les doublons deviennent plus rares, pas impossibles. Couper les retries : des clients ne seraient jamais remboursés. Utiliser l'identifiant `tool_use` comme clé : on aurait supprimé 60 % des doublons et gardé les 40 % décidés par Claude.
:::

## Pièges d'examen

- **« Ajouter un retry avec backoff »** est faux dès que l'énoncé montre un `max_tokens`, un refusal, un plafond de dépense ou un 400.
- **« Demander un quota plus élevé »** pour un 529 est faux. Le quota concerne les 429.
- **« Le taux d'erreurs est nul, donc le service est sain »** oublie tous les échecs en HTTP 200.
- **« Interdire le double appel dans le prompt »** laisse passer les retries réseau. Le contrôle doit se trouver hors du modèle.
- **« Router vers l'endpoint global »** viole la contrainte limitante quand l'énoncé impose une résidence des données.
- **« Basculer vers le modèle de secours »** ne protège que si ce modèle a été testé sur la tâche. Cherche cette preuve dans l'énoncé.

## Fiche de révision

| À savoir | Règle |
|---|---|
| 429 avec `retry-after`, sur l'API Claude | Ton quota est atteint : attends, étale les envois, mets en cache, puis demande plus de quota |
| 429 `enforced_spend_limit_reached` | Ne réessaie pas : le plafond de dépense mensuel est atteint |
| 529, 5xx, timeout | Réessaie quelques fois, à délais croissants (backoff), puis bascule (fallback). Streaming pour les réponses longues |
| 400, 401, 403, 404 | Corrige la requête ou les droits, sans réessayer |
| `max_tokens` | Réponse coupée : relève la limite, ou fais continuer |
| `model_context_window_exceeded` | Fenêtre pleine : réduis l'entrée |
| `refusal` | Un seul essai sur un autre modèle si la demande est légitime, sinon un humain |
| `pause_turn` | Tour inachevé : renvoie le contenu tel quel |
| `schema_enforcement_failed` | Réessaie une seule fois, puis revois le schéma ou passe à un humain |
| `end_turn` sans contenu | Retire le texte ajouté après un `tool_result`. Si ça ne suffit pas, demande de continuer |
| Exécuter un outil | Seulement si `stop_reason` vaut `tool_use` |
| Retry | Garde-le dans une seule couche (SDK, code ou gateway). Par défaut, le SDK fait 3 tentatives, mais aucune au milieu d'un stream |
| Circuit breaker | Un par modèle et par outil, pour couper les appels en cas de panne. Il s'ouvre sur un taux d'échec, sans compter refusals, 400 et 429 de quota |
| Fallback | Vérifie avant la panne ses fonctionnalités, sa conformité et son quota, qui doit être distinct et calculé sans cache |
| Effet de bord (un paiement) | Une idempotency key évite le doublon. Ton code la tire de l'action voulue, le service la vérifie |
| Plusieurs services, tout ou rien | Réserve partout sans engager, puis confirme tout. Sinon, prévois pour chaque étape l'action qui l'annule (saga) |

**Le réflexe** : avant de choisir un remède, demande-toi si la même requête, renvoyée à l'identique dans une minute, a une raison de réussir.
