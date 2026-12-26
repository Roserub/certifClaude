---
id: fiabilite
title: Fiabilité d'un service Claude
summary: Reconnaître la classe d'échec avant de choisir le remède, puis réessayer, basculer ou s'arrêter sans jamais payer deux fois.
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

- Un appel échoue de deux façons : une **erreur HTTP** (429, 529, 5xx, timeout) ou un **HTTP 200 inutilisable**, signalé par `stop_reason`. La seconde est invisible pour un tableau de bord qui compte les codes HTTP.
- Chaque classe d'échec a son remède. Attendre soigne un 429 de débit. Attendre un peu ne soigne ni un `max_tokens`, ni un refus, ni un plafond de dépense atteint.
- Les SDK officiels réessaient déjà, avec backoff, jitter et respect de `retry-after`. Ajouter ta propre boucle autour multiplie les appels.
- Un **fallback** (la cible de secours, modèle ou plateforme) se prépare, car les fonctionnalités, les quotas, le cache, le thinking et la qualité changent.
- Après un timeout, tu ne sais pas si l'action a eu lieu. Pour un outil à effet de bord (*side effect*), comme un paiement, c'est une **clé d'idempotence** (*idempotency key*), vérifiée hors du modèle, qui empêche le doublon.

## Deux familles d'échec

Voici deux incidents du même après-midi. À 14 h, l'API renvoie des 529 pendant quatre minutes : les erreurs s'affichent partout, l'astreinte sonne. À 16 h, un déploiement baisse `max_tokens`. Un résumé sur cinq est coupé au milieu d'une phrase. Toutes les requêtes sont en 200, aucun graphique ne bouge, et c'est un client qui te prévient.

Le premier échec est un échec de **transport** : la requête n'a pas produit de réponse. Le second est un échec de **contenu** : la réponse existe, mais tu ne dois pas t'en servir telle quelle. Le champ qui le dit est `stop_reason`, présent dans chaque réponse réussie. Il se lit **avant** `content`.

```flow
title: Chaque classe d'échec a son remède
caption: La première question sépare le transport du contenu. Les remèdes n'ont rien en commun.
dir: TB
node a "Appel à Claude" claude
node h "Erreur HTTP ou réseau" danger
node c "HTTP 200\nlire stop_reason" code
node t "Passagère\n429 de débit, 529, 5xx, timeout" plain
node d "Durable\n400, 401, 403, 404,\nplafond de dépense" plain
node k "Réponse coupée\nou en pause" plain
node r "Réponse écartée\nrefus, schéma raté" plain
node rt "Réessayer\npuis changer de cible" ok
node dt "Corriger\nrequête, droit ou plafond" ok
node kt "Continuer\nou revoir la limite, l'entrée" ok
node rr "Jeter\nautre modèle ou autre prompt" ok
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
| 429 avec `retry-after`, sans `ramp_limit_exceeded` | **Ton** quota est atteint, parfois par une rafale de quelques secondes | Attendre la durée indiquée, étaler les envois (lissage), mettre en file | Réessayer tout de suite |
| 429 `ramp_limit_exceeded` | Ton trafic a augmenté trop vite, même sous le quota : c'est la limite de montée (*ramp limit*) | Attendre `retry-after`, puis augmenter par étapes | Demander un quota plus haut |
| 429 `enforced_spend_limit_reached` | Le plafond de dépense mensuel (*spend cap*) de ton palier d'usage est atteint. Pas de `retry-after` | Demander un plafond plus haut, ou attendre le mois suivant | Réessayer, même longtemps après |
| 529 `overloaded_error` | L'API est surchargée, quel que soit **ton** trafic. Plus rarement, elle ne peut pas compiler ton schéma JSON à cet instant | Backoff, puis fallback | Changer de palier d'usage |
| 500, 504, coupure réseau | Panne passagère ou requête trop longue | Backoff ; streaming si la génération est longue | Une boucle sans limite |
| 400, 401, 402, 403, 404, 413 | La requête, l'identité, la facturation ou la taille est en cause | Corriger | Réessayer à l'identique |

La distinction à ne jamais rater est **429 contre 529**. Un 429 parle de toi : ton organisation dépasse ses limites, et la solution est de ton côté (lissage, cache, quota). Un 529 parle du service, et il arrive même avec un trafic minuscule. Attends, ou change de cible.

Les trois 429 du tableau partagent le type `rate_limit_error`. Sur l'API Messages, le champ `error.details.error_code` les départage : la limite de montée et le plafond ont chacun leur code. Un quatrième, plus rare, est `schema_compilation_rate_limit_exceeded` : tu envoies trop de schémas JSON différents. D'autres API, comme Managed Agents, n'ajoutent pas le code du plafond. Le plafond de dépense que **tu** as fixé dans la Console renvoie, lui, un 400, sauf sur le workspace de Claude Code, où ce peut être un 429. Dans ton code, ne te fie pas au texte du message, car il peut changer.

### Les échecs dans un HTTP 200

| `stop_reason` | Ce qui s'est passé | Remède |
|---|---|---|
| `max_tokens` | La sortie, thinking compris, a atteint la limite que tu as fixée | Relancer avec une limite plus haute, ou faire continuer |
| `model_context_window_exceeded` | Entrée et sortie remplissent la fenêtre de contexte | Réduire l'entrée : compaction, retrieval plus court, découpage |
| `refusal` | Un classifieur de sûreté a décliné la requête | Jeter le contenu partiel. Si la demande est légitime, un seul essai sur un autre modèle ; pour `reasoning_extraction`, corriger le prompt |
| `pause_turn` | La boucle d'outils côté serveur (recherche web par exemple) a atteint son nombre maximal d'itérations | Renvoyer le contenu de l'assistant tel quel, sans message ajouté |
| `schema_enforcement_failed` | La sortie ne respecte pas le schéma demandé (modèles postérieurs à la génération 5.5) | Jeter, réessayer une seule fois, puis comparer prompt et schéma |

Quatre précisions qui font la différence dans une question.

**`max_tokens` et contexte plein se ressemblent et s'opposent.** Dans les deux cas le texte est coupé. Augmenter `max_tokens` répare le premier et ne change rien au second, puisque la place manque dans la fenêtre. Et si l'entrée seule dépasse déjà la fenêtre, tu n'obtiens même pas de `stop_reason` : c'est une erreur 400.

**Un appel d'outil peut être coupé.** Si la réponse s'arrête sur `max_tokens`, `refusal` ou un schéma raté, un bloc `tool_use` peut être présent, et même sembler complet. Ne l'exécute pas. La règle simple : un outil part seulement quand `stop_reason` vaut `tool_use`.

**Un refus peut aussi s'écrire en toutes lettres.** Quand Claude décline avec ses propres mots, tu reçois un `end_turn` ordinaire. Aucun mécanisme de fallback ne le voit. Il faut une mesure de qualité pour le repérer, voir [le monitoring](#/m/monitoring).

**La liste n'est pas fermée.** Des fonctions en bêta ajoutent leurs propres valeurs, comme `server_timeout` (réponse tronquée par le serveur) ou `compaction`. Et la même panne peut changer de forme selon la plateforme : un schéma raté est un 400 sur Amazon Bedrock, ou une erreur dans le flux en streaming. Écris donc une branche par défaut qui écarte toute valeur inconnue, et ne traite jamais « pas `max_tokens` » comme « réponse complète ».

::: trap Une erreur au milieu d'un stream
En streaming, le code 200 arrive avant le premier token. Une surcharge peut survenir ensuite, sous forme d'événement d'erreur dans le flux. Les SDK **ne réessaient pas** ce cas. Ton code doit vérifier que le flux s'est terminé normalement, sinon il affiche une moitié de réponse comme si elle était complète.
:::

### Lire la trace avant de choisir le remède

La même plainte, « c'est lent et parfois ça échoue », cache des causes différentes. La trace et la courbe de débit les séparent.

| Ce que tu lis | Ce que ça prouve | Remède |
|---|---|---|
| 429 en grappes, alors que 40 % du quota est utilisé en moyenne | Des rafales, pas un manque de quota | Lissage et file |
| 529 sur un seul modèle, les autres répondent | Surcharge localisée | Circuit breaker et fallback |
| p99 (le délai que 99 % des appels ne dépassent pas) à 30,0 secondes pile | Ton propre timeout coupe | Streaming, timeout plus long |
| Deux exécutions d'outil, **même** identifiant `tool_use` | Le harness ou le client HTTP a relancé | Idempotence |
| Deux exécutions, identifiants **différents**, après une erreur | Claude a redemandé l'action | Clé fondée sur l'intention métier, message d'erreur plus clair |
| `output_tokens` égal à `max_tokens` | Réponse coupée | Limite de sortie |

## Réessayer correctement

Un bon retry a quatre propriétés : il attend de plus en plus longtemps (**backoff exponentiel**), il ajoute une part de hasard pour que mille clients ne reviennent pas à la même seconde (**jitter**), il obéit à `retry-after` quand l'en-tête est là, et il s'arrête.

`retry-after` ne dispense pas du jitter. Si 1 200 clients reçoivent la même valeur et attendent exactement 20 secondes, ils reviennent tous ensemble et provoquent la vague suivante. Attends la durée indiquée **plus** un court délai aléatoire, jamais moins. Et si les départs sont planifiés, étale-les : une file lissée évite la première vague.

Les SDK officiels font déjà presque tout cela. Par défaut, ils réessaient **deux fois**, soit trois tentatives en tout, sur les erreurs de connexion, les timeouts, les codes 408, 409 et 429, et tous les codes à partir de 500. Si `retry-after` est présent, ils attendent exactement cette durée, sans jitter. Sinon, ils attendent entre 0,5 et 8 secondes, avec du jitter. Avec beaucoup de clients, c'est donc à ta file d'étaler les reprises. Un en-tête `x-should-retry` du serveur a le dernier mot.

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

    if r.stop_reason in ("end_turn", "tool_use", "stop_sequence"):
        return r
    if r.stop_reason == "pause_turn" and pauses:
        requete["messages"] = requete["messages"] + [{"role": "assistant", "content": r.content}]
        if r.container:
            requete["container"] = r.container.id         # garde les fichiers du tour
        return appeler(pauses - 1, **requete)             # ne rend que la fin du tour : garde aussi r
    raise ReponseInutilisable(r.stop_reason)              # coupée, refusée, hors schéma, inconnue
```

### L'amplification

Suppose que le SDK fasse 3 tentatives, que ton code l'entoure d'une boucle de 3, et que la gateway en ajoute 3. Les couches se **multiplient** : 3 × 3 × 3.

```stack
title: Trois couches de retry transforment une demande en 27 appels
caption: Pire cas, quand chaque tentative échoue. La charge monte au moment où le service est déjà surchargé.
row "Une couche (SDK)"
seg "3 appels" 3 ok
seg "" 24 plain
row "Deux couches (SDK, ton code)"
seg "9 appels" 9 data
seg "" 18 plain
row "Trois couches (SDK, ton code, gateway)"
seg "27 appels" 27 danger
```

Garde le retry dans **une seule couche**, et fixe un budget de temps global pour l'opération entière.

Avec un agent, il existe une couche de plus, que l'on oublie : **Claude lui-même**. S'il reçoit un résultat d'outil « erreur : timeout », il peut décider de rappeler l'outil. Aucun réglage `max_retries` ne le limite.

### Le timeout trop court

Une génération dure plus longtemps qu'un appel REST ordinaire. Si ton client coupe à 30 secondes une réponse qui en demande 45, chaque tentative repart de zéro et sera coupée elle aussi.

```stack
title: Un timeout plus court que la génération ne laisse aucune tentative réussir
caption: Une réponse de 45 secondes, un timeout client de 30 secondes. Attentes du backoff non comptées.
row "Sans streaming : 90 secondes, aucune réponse"
seg "Tentative 1" 30 danger "coupée"
seg "Tentative 2" 30 danger "coupée"
seg "Tentative 3" 30 danger "coupée"
row "En streaming : 45 secondes, une réponse complète"
seg "Les événements arrivent en continu" 45 ok "rien n'est coupé"
seg "Temps gagné" 45 plain
```

Passe en **streaming** et surveille le silence entre deux événements plutôt que la durée totale. Surveille tous les événements, pas seulement le texte, car le modèle peut réfléchir longtemps sans rien afficher. Pour les travaux de fond, utilise [les batches](#/m/debit-capacite).

## Circuit breaker et dégradation

Le retry insiste sur **une** requête, dans l'espoir que la suivante passe. Le circuit breaker regarde **toutes** les requêtes vers une cible. Après trop d'échecs, il cesse de l'appeler pendant un moment, comme dans un service mesh tel qu'Istio.

La différence se voit pendant une panne. Avec trois tentatives et un timeout de 60 secondes, chaque utilisateur attend trois minutes avant de voir une erreur. Circuit ouvert, l'appel échoue en quelques millisecondes, et le secours répond tout de suite. La cible en panne reçoit aussi moins de trafic, donc elle se rétablit plus vite.

Avec Claude, il faut choisir ce qui a le droit d'ouvrir le circuit.

```flow
title: Seule la santé du service ouvre le circuit
caption: Un refus et un 400 dépendent de la demande, un 429 dépend de ton débit. Aucun des trois ne dit que Claude est en panne.
dir: TB
node a "Des appels échouent" danger
node o "Circuit ouvert\néchelle de dégradation" danger
node b "Circuit fermé\nralentir ou corriger" code
node p "Sonde\npetite requête" plain
node k "Reprise\n1 %, 10 %, puis 100 %" ok
a -> o "trop de 529, 5xx, timeouts"
a -> b "429, refus, 400"
o -> p "après un délai"
p --> o "échec"
p -> k "succès"
```

**Fixer le seuil d'ouverture.** Prends un **taux** d'échec sur une fenêtre glissante, avec un nombre minimal d'appels. Par exemple : 50 % d'échecs sur 30 secondes, et au moins 20 appels. Sans ce minimum, deux échecs sur trois appels ouvriraient le circuit la nuit. Et un nombre fixe d'échecs l'ouvrirait pour rien en journée : 20 échecs sur 5 000 appels font 0,4 %.

**Choisir le périmètre.** Donne un circuit à chaque cible qui peut tomber seule.

| Périmètre | Pourquoi | Ce qui se passe quand il s'ouvre |
|---|---|---|
| Plateforme, région et modèle | Une panne d'Opus ne dit rien de Haiku, ni une région d'une autre | On bascule vers une autre cible |
| Chaque outil | L'API météo peut tomber alors que Claude va bien | Claude reçoit « outil indisponible » et continue avec les autres |

Un circuit unique pour tout l'agent ferait l'inverse : un outil en panne couperait tout. Un seul client ne doit pas non plus pouvoir l'ouvrir. Si un refus comptait comme un échec, un utilisateur dont les demandes sont refusées couperait le service pour tous. Quand le circuit d'un modèle est ouvert, on suit l'échelle de dégradation (*graceful degradation*) ci-dessous, décidée à froid et testée.

**Refermer par étapes.** Une sonde réussie ne prouve pas que la cible supporte tout ton trafic. Laisse passer 1 % des requêtes, puis 10 %, puis tout, et rouvre le circuit dès que les échecs reviennent. C'est l'état *half-open* d'un circuit breaker classique.

**Garder le secours en vie.** Un fallback jamais utilisé tombe en panne le jour où tu en as besoin : quota jamais accordé, prompt jamais adapté, droits expirés. Envoie-lui en permanence 1 à 5 % du trafic réel, noté avec les mêmes evals, et vérifie que son quota couvre une bascule complète.

```flow
title: Échelle de dégradation, et les contraintes qui font sauter un cran
caption: On descend d'un cran quand celui du dessus a échoué. En pointillé, le raccourci quand une contrainte interdit ce cran.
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

L'ordre dépend de la contrainte qui **lie** le système (*binding constraint*), celle qui décide vraiment. Si les données doivent rester en Europe, le cran 2 se limite aux autres cibles européennes.

::: key Dégrader dans le bon sens
Une fonction de confort échoue ouverte (*fail open*) : on affiche la page sans le résumé. Un **contrôle** échoue fermé (*fail closed*) : si Claude est injoignable alors qu'il doit vérifier un paiement, le paiement attend.
:::

## Basculer vers un autre modèle ou une autre plateforme

Un fallback est un changement de version en urgence. Il échoue sur ce qu'on n'a pas vérifié avant.

| Ce qui change | Autre modèle, même plateforme | Même modèle, autre plateforme |
|---|---|---|
| Qualité et ton | Oui, le prompt a été réglé pour l'autre | Très proche |
| Paramètres acceptés | L'effort, le thinking et un `tool_choice` forcé changent souvent | Une fonction bêta ou une version d'outil peut manquer |
| Fonctionnalités | Presque identiques | À vérifier une par une |
| Quota | Parfois le même : sur l'API Claude, Opus 5.6 et Opus 5.5 partagent une limite | Un quota séparé, à négocier à l'avance |
| Cache | Repart de zéro, une entrée appartient à un modèle | Repart de zéro |
| Identité et réseau | Inchangés | Autres identifiants, autres droits IAM, autre nom de modèle |
| Conformité | Le modèle peut exiger une durée de rétention | La région de traitement et le contrat changent |

**La parité de fonctionnalités** (*feature parity*) est le point qui surprend. Les appels Messages, le streaming, les outils et le cache existent partout. En revanche, fin 2026, l'API Message Batches, la Files API, l'exécution de code et la recherche web côté serveur ne sont pas proposées sur Amazon Bedrock, et le connecteur MCP n'existe ni sur Bedrock ni sur Vertex AI (Claude sur Google Cloud, géré par Google). Le server-side fallback, vu plus bas, n'existe que sur l'API Claude et sur Google Cloud dans la version gérée par Anthropic. Ces listes bougent, donc vérifie-les pour ta cible et écris un test d'intégration par plateforme. Regarde aussi la rétention : certains modèles récents exigent que l'organisation accepte 30 jours de conservation, et un compte en Zero Data Retention (aucune conservation) y reçoit une erreur, sauf autorisation d'Anthropic. La comparaison complète est dans [les surfaces et runtimes](#/m/surfaces-runtimes).

**Le cache perdu** transforme une panne en deuxième panne. Sur l'API Claude, les tokens relus depuis le cache ne comptent pas dans la limite de tokens d'entrée par minute. Après un changement de modèle, tout l'historique compte à nouveau.

```stack
title: Le fallback repart sans cache et consomme bien plus de quota
caption: Un tour d'un agent à 150 000 tokens de contexte.
row "Modèle principal, cache chaud"
seg "130 000 tokens relus du cache" 130 ok "hors limite d'entrée"
seg "20 000" 20 data "comptés"
row "Modèle de secours, cache vide"
seg "150 000 tokens comptés dans la limite d'entrée" 150 danger "risque de 429 en chaîne"
```

Dimensionne le quota de secours **sans cache**, et déplace le trafic par étapes : chaque modèle a sa propre limite de montée. Vérifie aussi que les deux modèles n'ont pas une limite commune. Après un 429 sur Opus 5.6, basculer vers Opus 5.5 ne libère aucun quota, car les deux puisent dans la même réserve.

**Les blocs de thinking** ne passent pas toujours d'un modèle à l'autre. Si le nouveau modèle ne sait pas les lire, l'API les écarte de la requête, sans erreur et sans les facturer. Le nouveau modèle répond alors sans ce raisonnement. Renvoie-les quand même inchangés : si tu reviens au premier modèle, il les relira en général. Si ton code les efface, ce raisonnement est perdu pour de bon. Garde ensuite la conversation sur le modèle qui a répondu, car chaque changement oblige à réécrire le cache.

**La région** n'est pas toujours un levier de capacité. Sur l'API Claude, passer `inference_geo` de `us` à `global` ne donne aucun quota supplémentaire, car les deux valeurs puisent dans la même réserve. Sur les clouds, les endpoints régionaux et globaux sont des cibles distinctes, et le choix engage la résidence des données.

::: note Dans Claude Code et l'Agent SDK
L'option `fallbackModel` accepte jusqu'à trois modèles à essayer quand le principal est surchargé, indisponible ou en erreur serveur. Le modèle principal est retenté au début de chaque tour de l'utilisateur, donc une panne courte ne rétrograde pas la session pour toujours.
:::

## Les refus ont leur propre mécanisme

Un refus arrive en HTTP 200, donc ni le retry du SDK ni le circuit breaker ne le voient. Renvoyer la même requête au même modèle donne le plus souvent le même refus. Chaque modèle a ses propres protections, donc un autre peut répondre à une demande légitime.

**Borne ce recours.** Fixe d'avance le modèle de secours, ou une courte liste, et ne l'essaie qu'une fois. Reformuler en boucle ou changer de modèle jusqu'à obtenir une réponse, c'est contourner un contrôle de sûreté, comme l'explique [le module sur les garde-fous](#/m/garde-fous). Si le secours refuse aussi, affiche un message clair et propose un relais humain.

Le **server-side fallback** (en bêta) essaie un autre modèle dans le même appel : tu ajoutes le champ `fallbacks`, avec `"default"` ou une liste de trois modèles au plus, et l'API renvoie la requête refusée à un modèle autorisé. Certaines catégories n'ont pas de modèle de secours : le refus te revient.

```python
r = client.beta.messages.create(
    model="claude-opus-5-6",
    max_tokens=16000,
    fallbacks="default",
    betas=["server-side-fallback-2026-07-01"],
    messages=messages,
)
servi_par = r.model          # le modèle qui a vraiment répondu : à tracer
```

::: trap Ce champ ne protège pas d'une panne
Le server-side fallback se déclenche **uniquement** sur un refus. Un 429, un 529 ou une erreur serveur du premier modèle te revient tel quel. Pour ces cas, le fallback est dans ton code ou ta gateway. L'option de Claude Code n'agit pas sur un 429.
:::

Quand il n'est pas disponible sur ta plateforme, le SDK propose un middleware côté client, en bêta lui aussi, qui fait la même chose avec une requête de plus. Les batches n'acceptent pas `fallbacks` : un refus y apparaît comme un résultat `succeeded` dont le message porte `stop_reason: "refusal"`, à renvoyer toi-même vers un autre modèle.

Sur Opus 5.6 et Sonnet 5.6, le server-side fallback ne relance jamais un refus `general_harms` ou `reasoning_extraction`, même si tu nommes des modèles. Le second vient en général d'un prompt ou d'une Skill qui demande à Claude d'écrire son raisonnement, mot pour mot ou dans un format imposé (balise `<thinking>`, champ JSON `reasoning`). On corrige alors le **prompt** : demande une courte justification.

Compte les refus dans une métrique à part, avec le modèle qui a finalement répondu. L'écart entre les refus et les réponses de secours est ce que tes utilisateurs subissent.

## L'effet en double après un timeout

Un timeout ne dit pas « l'action a échoué ». Il dit « je ne sais pas ». Le paiement est peut-être passé, et seule la réponse s'est perdue. Si tu relances, tu paies peut-être deux fois. Si tu ne relances pas, tu ne paies peut-être jamais.

La **clé d'idempotence** lève le doute : un identifiant de l'intention, envoyé avec chaque tentative. Le service qui exécute garde la clé et le résultat. À la deuxième demande avec la même clé, il renvoie le résultat enregistré sans rien refaire.

```seq
title: Deux requêtes, une seule clé, un seul remboursement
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

Essaie avec et sans clé : augmente le taux de timeouts, puis le nombre de tentatives, et regarde les paiements en double.

::: lab retry
:::

### Plusieurs services, tout ou rien

Un voyage demande un vol, un hôtel et une voiture chez trois fournisseurs. Aucune transaction ne les couvre ensemble : si l'hôtel refuse après le paiement du vol, le client a un billet inutile. Une clé d'idempotence n'aide pas, car elle évite les doublons, pas les lots incomplets.

Regarde d'abord si chaque service sait **réserver sans engager** : une option gratuite avec une date d'expiration, souvent appelée *hold*. Ton code pose toutes les options, les confirme seulement si elles sont toutes accordées, et libère les autres sinon.

Si l'option n'existe pas, exécute d'abord les étapes faciles à annuler et garde l'irréversible pour la fin. Prévois aussi une **compensation** par étape, c'est-à-dire l'action qui la défait : annuler, rembourser. Cette suite d'étapes compensables s'appelle une **saga**. Elle s'écrit dans le code, jamais dans une consigne à l'agent.

```flow
title: Tout confirmer d'un coup, ou savoir tout défaire
caption: Les deux chemins vivent dans ton code. Claude demande le voyage, il ne choisit pas l'ordre.
dir: TB
node q "Peut-on réserver\nsans s'engager ?" plain
node h "Poser les options\nvol, hôtel, voiture" code
node s "Exécuter l'annulable d'abord\nl'irréversible en dernier" code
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

C'est le détail qui sépare une bonne réponse d'une réponse presque bonne.

| Clé | Ce qu'elle arrête | Où elle échoue |
|---|---|---|
| UUID créé à chaque tentative | Aucun doublon | Chaque tentative semble nouvelle |
| Identifiant du bloc `tool_use` | Le doublon du harness, qui rejoue **le même** appel | Claude redemande l'action : nouvel identifiant, donc doublon |
| Empreinte (*hash*) des arguments | Le doublon d'un appel identique mot pour mot | Un libellé reformulé change l'empreinte |
| **Intention métier** : opération + commande | Les doublons du réseau, du harness et de Claude | Deux opérations légitimes sur la même commande : ajoute un numéro de rang |

La clé est fabriquée par **ton code** à partir de données métier, jamais demandée à Claude. Et elle est vérifiée par le système qui agit, avec une contrainte d'unicité, comme un admission controller qui refuse l'objet quoi qu'ait promis le client.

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

Si l'API distante n'accepte pas de clé, écris l'intention dans ta base avant l'appel, puis réconcilie. Et si l'outil ne fait que lire, la question ne se pose pas : relance librement. MCP a une annotation `idempotentHint` pour déclarer ce trait, mais c'est une **indication** du serveur, pas une garantie.

L'appel à Claude, lui, n'est pas idempotent non plus. Rejoué, il produit une nouvelle génération, avec de nouveaux identifiants d'outils. Sauvegarde donc la réponse du modèle **avant** d'exécuter ses outils : après un crash, tu reprends les mêmes appels au lieu d'en demander d'autres. C'est le sujet de [l'exécution durable](#/m/execution-durable).

::: case Des remboursements en double le vendredi soir
**Situation.** Un agent de support émet des remboursements. Le vendredi soir, 1,8 % des dossiers sont remboursés deux fois. Le reste de la semaine, le taux est nul. Le system prompt contient déjà : « N'appelle jamais `create_refund` deux fois ». Le taux d'erreurs de l'API Claude est normal. Dans les traces, le p99 de l'API de paiement passe de 2 à 14 secondes le vendredi soir, et l'outil abandonne à 10 secondes.

**Ce qu'on élimine.** Ce n'est pas un problème de capacité côté Claude : pas de 429 ni de 529. Ce n'est pas une hallucination : chaque doublon suit un timeout de l'outil. Les traces montrent deux chemins. Dans 60 % des cas, le client HTTP a réessayé. Dans 40 %, Claude a reçu « timeout » et a refait l'appel avec un nouvel identifiant.

**Décision.** Une clé d'idempotence construite par le harness, `remboursement:{commande}`, avec une contrainte d'unicité côté paiement. Après un timeout, l'outil interroge l'état du paiement au lieu de renvoyer « timeout » à Claude. Un test automatique coupe la réponse après exécution et vérifie qu'un seul remboursement existe.

**Ce qu'on n'a pas fait.** Durcir la consigne : elle existe déjà et ne couvre pas les retries HTTP. Monter le timeout à 30 secondes : les doublons deviennent plus rares, pas impossibles. Couper les retries : des clients ne seraient jamais remboursés. Utiliser l'identifiant `tool_use` comme clé : on aurait supprimé 60 % des doublons et gardé les 40 % décidés par Claude.
:::

## Pièges d'examen

- **« Ajouter un retry avec backoff »** est la réponse réflexe. Elle est fausse dès que l'énoncé montre un `max_tokens`, un refus, un plafond de dépense ou un 400.
- **« Demander un quota plus élevé »** pour un 529 est faux. Le quota concerne les 429.
- **« Le taux d'erreurs est nul, donc le service est sain »** oublie tous les échecs en HTTP 200.
- **« Augmenter `max_tokens` »** ne répare pas `model_context_window_exceeded`.
- **« Le server-side fallback couvre la surcharge »** est faux : refus seulement.
- **« Interdire le double appel dans le prompt »** laisse passer les retries réseau. Le contrôle doit se trouver hors du modèle.
- **« Router vers l'endpoint global »** quand l'énoncé impose une résidence des données viole la contrainte limitante.
- Un fallback jamais évalué n'est pas une protection. Cherche dans l'énoncé si le modèle de secours a été testé sur la tâche.

## Fiche de révision

| À savoir | Règle |
|---|---|
| 429 avec `retry-after` | Ton quota : attendre, lisser, mettre en cache, puis demander plus |
| 429 `enforced_spend_limit_reached` | Plafond de dépense mensuel : ne pas réessayer |
| 529 | Service surchargé : backoff, puis fallback |
| 5xx, timeout | Backoff borné, et streaming pour les réponses longues |
| 400, 401, 403, 404 | Corriger, ne pas réessayer |
| `max_tokens` | Relever la limite, ou faire continuer |
| `model_context_window_exceeded` | Réduire le contexte |
| `refusal` | Jeter, puis un seul essai sur un autre modèle si la demande est légitime, sinon un humain. Pour `reasoning_extraction`, changer le prompt |
| `pause_turn` | Renvoyer le contenu tel quel |
| `schema_enforcement_failed` | Jeter, une seule nouvelle tentative, puis revoir le schéma ou passer à un humain |
| Valeur inconnue | Écarter la réponse, ne pas la croire complète |
| Exécuter un outil | Seulement si `stop_reason` vaut `tool_use` |
| SDK par défaut | 2 retries, soit 3 tentatives. Il suit `retry-after` sans jitter, sinon il attend de 0,5 à 8 s avec jitter. Il ne réessaie pas au milieu d'un stream |
| Retry | Une seule couche, un budget de temps global |
| Circuit breaker | Il échoue tout de suite au lieu d'insister. Seuil : un taux d'échec sur une fenêtre, avec un minimum d'appels. Un circuit par plateforme, région et modèle, et un par outil. Ni un refus, ni un 400, ni un 429 ne l'ouvre |
| Fallback | Vérifier avant la panne la parité, la conformité et un quota distinct, calculé sans cache. Ensuite, rester sur le modèle qui a répondu |
| Effet de bord | La clé vient de l'intention métier. Le code la fabrique, le service la vérifie |
| Plusieurs services, tout ou rien | Poser des options puis les confirmer ensemble, sinon prévoir une compensation par étape (saga) |

**Le réflexe** : avant de choisir un remède, demande si la même requête, renvoyée à l'identique dans une minute, a une raison de réussir.
