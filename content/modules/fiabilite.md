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
- Chaque classe a son remède. Attendre soigne un 429. Attendre ne soigne ni un `max_tokens`, ni un refus, ni un plafond de dépense atteint.
- Les SDK officiels réessaient déjà, avec backoff, jitter et respect de `retry-after`. Ajouter ta propre boucle autour multiplie les appels.
- Un **fallback** (la cible de secours, modèle ou plateforme) se prépare : fonctionnalités, quotas, cache, thinking et qualité changent.
- Après un timeout, tu ne sais pas si l'action a eu lieu. Pour un outil à effet de bord, seule une **clé d'idempotence** vérifiée hors du modèle empêche le doublon.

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
node t "Passagère\n429 court, 529, 5xx, timeout" plain
node d "Durable\n400, 401, 403, 404,\nplafond de dépense" plain
node k "Réponse coupée\nou en pause" plain
node r "Réponse écartée\nrefus, schéma raté" plain
node rt "Réessayer\npuis changer de cible" ok
node dt "Corriger\nrequête, droit ou plafond" ok
node kt "Continuer\nou changer la taille" ok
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
| 429 avec `retry-after` | **Ton** quota par minute est atteint | Attendre la durée indiquée, lisser, mettre en file | Réessayer tout de suite |
| 429 `ramp_limit_exceeded` | Ton trafic a augmenté trop vite, même sous le quota | Monter par paliers | Demander un quota plus haut |
| 429 `enforced_spend_limit_reached` | Plafond de dépense mensuel du palier, sans `retry-after` | Changer de palier ou attendre le retour de l'accès | Tout retry |
| 529 `overloaded_error` | L'API est surchargée pour **tout le monde** | Backoff, puis fallback | Augmenter ton palier |
| 500, 504, coupure réseau | Panne passagère ou requête trop longue | Backoff ; streaming si la génération est longue | Une boucle sans limite |
| 400, 401, 402, 403, 404, 413 | La requête, l'identité, la facturation ou la taille est en cause | Corriger | Réessayer à l'identique |

La distinction la plus testée est **429 contre 529**. Un 429 parle de toi : ton organisation dépasse ses limites, et la solution est de ton côté (lissage, cache, quota). Un 529 parle du service : ton trafic peut être minuscule. Attends, ou change de cible.

Les trois 429 du tableau partagent le type `rate_limit_error`. Le champ `error.details.error_code` les départage. Et le plafond de dépense que **tu** as fixé dans la Console renvoie, lui, un 400. Ne lis jamais le texte du message dans ton code, il peut changer.

### Les échecs dans un HTTP 200

| `stop_reason` | Ce qui s'est passé | Remède |
|---|---|---|
| `max_tokens` | La sortie a atteint la limite que tu as fixée. Le thinking compte dedans | Relancer avec une limite plus haute, ou faire continuer |
| `model_context_window_exceeded` | Entrée et sortie remplissent la fenêtre de contexte | Réduire l'entrée : compaction, retrieval plus court, découpage |
| `refusal` | Un classifieur de sûreté a décliné la requête | Jeter le contenu partiel, puis un autre modèle ou un autre prompt |
| `pause_turn` | La boucle d'outils côté serveur (recherche web par exemple) a atteint son nombre d'itérations | Renvoyer le contenu de l'assistant tel quel, sans message ajouté |
| `schema_enforcement_failed` | La sortie ne respecte pas le schéma demandé (modèles postérieurs à la génération 5.5) | Jeter, réessayer une seule fois, puis comparer prompt et schéma |

Quatre précisions qui font la différence dans une question.

**`max_tokens` et contexte plein se ressemblent et s'opposent.** Dans les deux cas le texte est coupé. Augmenter `max_tokens` répare le premier et ne change rien au second, puisque la place manque dans la fenêtre. Et si l'entrée seule dépasse déjà la fenêtre, tu n'obtiens même pas de `stop_reason` : c'est une erreur 400.

**Un appel d'outil peut être coupé.** Si la réponse s'arrête sur `max_tokens`, `refusal` ou un schéma raté, un bloc `tool_use` peut être présent, et même sembler complet. Ne l'exécute pas. La règle simple : un outil part seulement quand `stop_reason` vaut `tool_use`.

**Un refus peut aussi s'écrire en toutes lettres.** Quand Claude décline avec ses propres mots, tu reçois un `end_turn` ordinaire. Aucun mécanisme de fallback ne le voit. Il faut une mesure de qualité pour le repérer, voir [le monitoring](#/m/monitoring).

**La liste n'est pas fermée.** Des fonctions en bêta ajoutent leurs propres valeurs, comme `server_timeout` (réponse tronquée par le serveur) ou `compaction`. Et la même panne peut changer de forme selon la plateforme : un schéma raté est un 400 sur Amazon Bedrock. Écris donc une branche par défaut qui écarte toute valeur inconnue, et ne traite jamais « pas `max_tokens` » comme « réponse complète ».

::: trap Une erreur au milieu d'un stream
En streaming, le code 200 arrive avant le premier token. Une surcharge peut survenir ensuite, sous forme d'événement d'erreur dans le flux. Les SDK **ne réessaient pas** ce cas. Ton code doit vérifier que le flux s'est terminé normalement, sinon il affiche une moitié de réponse comme si elle était complète.
:::

### Lire la trace avant de choisir le contrôle

La même plainte, « c'est lent et parfois ça échoue », cache des causes différentes. La trace et la courbe de débit les séparent.

| Ce que tu lis | Ce que ça prouve | Contrôle |
|---|---|---|
| 429 en grappes, quota moyen à 40 % | Des rafales, pas un manque de quota | Lissage et file |
| 529 sur un seul modèle, les autres répondent | Surcharge localisée | Circuit breaker et fallback |
| p99 collé à 30,0 secondes exactement | Ton propre timeout coupe | Streaming, timeout revu |
| Deux exécutions d'outil, **même** identifiant `tool_use` | Le harness ou le client HTTP a relancé | Idempotence |
| Deux exécutions, identifiants **différents**, après une erreur | Claude a redemandé l'action | Clé d'intention métier, erreur plus claire |
| `output_tokens` égal à `max_tokens` | Réponse coupée | Limite de sortie |

## Réessayer correctement

Un bon retry a quatre propriétés : il attend de plus en plus longtemps (**backoff exponentiel**), il ajoute une part de hasard pour que mille clients ne reviennent pas à la même seconde (**jitter**), il obéit à `retry-after` quand l'en-tête est là, et il s'arrête.

`retry-after` ne dispense pas du jitter. Si 1 200 clients reçoivent la même valeur et attendent exactement 20 secondes, ils reviennent tous ensemble et provoquent la vague suivante. Attends la durée indiquée **plus** un court délai aléatoire, jamais moins. Et si les départs sont planifiés, étale-les : une file lissée évite la première vague.

Les SDK officiels font déjà presque tout cela. Par défaut, ils réessaient **deux fois**, soit trois tentatives en tout, sur les erreurs de connexion, les timeouts, et les codes 408, 409, 429 et 500 et plus. Si `retry-after` est présent, ils attendent exactement cette durée, sans jitter. Sinon, ils attendent entre 0,5 et 8 secondes, avec du jitter. Avec beaucoup de clients, c'est donc à ta file d'étaler les reprises. Un en-tête `x-should-retry` du serveur a le dernier mot.

```python
import anthropic

# Une seule couche de retry : celle du SDK.
client = anthropic.Anthropic(max_retries=4)

def appeler(**requete):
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
    if r.stop_reason == "pause_turn":
        suite = requete["messages"] + [{"role": "assistant", "content": r.content}]
        return appeler(**{**requete, "messages": suite})  # à borner ; renvoyer aussi l'ID du container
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

Passe en **streaming** et surveille le silence entre deux événements plutôt que la durée totale. Compte tous les événements, pas seulement le texte, car le modèle peut réfléchir longtemps sans rien afficher. Pour les travaux de fond, utilise [les batches](#/m/debit-capacite).

## Circuit breaker et dégradation

Le mécanisme est celui d'un service mesh comme Istio : après trop d'échecs, on arrête d'appeler la cible pendant un moment. Avec Claude, il faut choisir ce qui a le droit d'ouvrir le circuit.

```flow
title: Seule la santé du service ouvre le circuit
caption: Un refus et un 400 dépendent de la demande, un 429 dépend de ton débit. Aucun des trois ne dit que Claude est en panne.
dir: TB
node a "Un appel échoue" danger
node c "Compteur du circuit\nun par plateforme et modèle" code
node l "Limiteur de débit\nenvoyer moins vite" code
node b "Traitement par demande\nautre modèle, correction" code
node o "Circuit ouvert\néchelle de dégradation" danger
node p "Sonde\npetite requête, sortie courte" plain
a -> c "529, 5xx, timeout"
a -> l "429"
a -> b "refus, 400"
c -> o "trop d'échecs"
o -> p "après un délai"
p --> c "succès : 1 %, 10 %, puis 100 %"
```

Le périmètre est le couple plateforme et modèle, car une panne d'Opus ne dit rien de Haiku. Si un refus ouvrait le circuit, un seul utilisateur aux demandes refusées couperait le service pour tous. Quand le circuit est ouvert, on suit l'échelle ci-dessous, décidée à froid et testée.

**Refermer par paliers.** Une sonde réussie ne prouve pas que la cible supporte tout ton trafic. Laisse passer 1 % des requêtes, puis 10 %, puis tout, et rouvre au premier recul. C'est l'état half-open d'un circuit breaker classique.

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

L'ordre dépend de la contrainte qui **lie** le système. Avec une résidence européenne, le cran 2 se limite aux autres cibles européennes.

::: key Dégrader dans le bon sens
Une fonction de confort échoue ouverte : on affiche la page sans le résumé. Un **contrôle** échoue fermé : si Claude vérifie qu'un paiement n'est pas frauduleux et qu'il est injoignable, le paiement attend.
:::

## Basculer vers un autre modèle ou une autre plateforme

Un fallback est un changement de version en urgence, au pire moment. Il échoue sur ce qu'on n'a pas vérifié avant.

| Ce qui change | Autre modèle, même plateforme | Même modèle, autre plateforme |
|---|---|---|
| Qualité et ton | Oui, le prompt a été réglé pour l'autre | Très proche |
| Paramètres acceptés | Souvent : effort, thinking, `tool_choice` forcé | Fonctions bêta, versions d'outils |
| Fonctionnalités | Presque identiques | À vérifier une par une |
| Quota | Parfois le même : Opus 5.6 et Opus 5.5 partagent une limite | Un quota séparé, à négocier à l'avance |
| Cache | Repart de zéro, une entrée appartient à un modèle | Repart de zéro |
| Identité et réseau | Inchangés | Autres identifiants, autre IAM, autre identifiant de modèle |
| Conformité | Durée de rétention exigée par le modèle | Région de traitement, contrat |

**La parité de fonctionnalités** est le point qui surprend. Les appels Messages, le streaming, les outils et le cache existent partout. En revanche, à la date de rédaction, l'API Message Batches, la Files API, l'exécution de code et la recherche web côté serveur ne sont pas proposées sur Amazon Bedrock, et le connecteur MCP n'existe ni sur Bedrock ni sur Vertex AI. Le server-side fallback, vu plus bas, n'existe que sur l'API Claude et sur Google Cloud géré par Anthropic. Ces listes bougent, donc vérifie-les pour ta cible et écris un test d'intégration par plateforme. Regarde aussi la rétention : certains modèles récents exigent que l'organisation accepte 30 jours de conservation, et un compte en Zero Data Retention (aucune conservation) y reçoit une erreur, sauf autorisation d'Anthropic. La comparaison complète est dans [les surfaces et runtimes](#/m/surfaces-runtimes).

**Le cache perdu** transforme une panne en deuxième panne. Les tokens relus depuis le cache ne comptent pas dans la limite d'entrée par minute de la plupart des modèles. Après le changement de modèle, tout l'historique compte.

```stack
title: Le fallback repart sans cache et consomme bien plus de quota
caption: Un tour d'un agent à 150 000 tokens de contexte.
row "Modèle principal, cache chaud"
seg "130 000 tokens relus du cache" 130 ok "hors limite d'entrée"
seg "20 000" 20 data "comptés"
row "Modèle de secours, cache vide"
seg "150 000 tokens comptés dans la limite d'entrée" 150 danger "risque de 429 en chaîne"
```

Dimensionne le quota de secours **sans cache**, et déplace le trafic par paliers : chaque modèle a sa propre montée progressive. Vérifie aussi que la limite n'est pas commune. Les limites se comptent par groupe de modèles. Après un 429 sur Opus 5.6, basculer vers Opus 5.5 ne libère aucun quota, car les deux puisent dans la même réserve.

**Les blocs de thinking** ne passent pas toujours d'un modèle à l'autre. Si le nouveau modèle ne sait pas les lire, l'API les écarte de la requête, sans erreur et sans les facturer. Il répond alors sans ce raisonnement. Renvoie-les quand même inchangés : si tu reviens au premier modèle, il les relira. Le raisonnement n'est perdu pour de bon que si ton code l'efface. Garde ensuite la conversation sur le modèle qui a répondu, car chaque changement coûte un cache.

**La région** n'est pas toujours un levier de capacité. Sur l'API Claude, passer `inference_geo` de `us` à `global` ne donne aucun quota supplémentaire, car les deux valeurs puisent dans la même réserve. Sur les clouds, les endpoints régionaux et globaux sont des cibles distinctes, et le choix engage la résidence des données.

::: note Dans Claude Code et l'Agent SDK
L'option `fallbackModel` accepte jusqu'à trois modèles à essayer quand le principal est surchargé ou indisponible. Le modèle principal est retenté au début de chaque tour de l'utilisateur, donc une panne courte ne rétrograde pas la session pour toujours.
:::

## Les refus ont leur propre mécanisme

Un refus arrive en HTTP 200, donc ni le retry du SDK ni le circuit breaker ne le voient. Renvoyer la même requête au même modèle donne le plus souvent le même refus. Chaque modèle a ses propres protections, donc un autre peut répondre à une demande légitime.

Le **server-side fallback** (en bêta) essaie un autre modèle dans le même appel : tu ajoutes le champ `fallbacks`, avec `"default"` ou une liste de trois modèles au plus, et l'API renvoie la requête refusée à un modèle autorisé. Certaines catégories de refus n'ont pas de modèle de secours : le refus te revient alors.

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
Le server-side fallback se déclenche **uniquement** sur un refus. Un 429, un 529 ou une erreur serveur du premier modèle te revient tel quel. Pour ces cas, le fallback est dans ton code, ta gateway ou l'option du harness.
:::

Quand il n'est pas disponible sur ta plateforme, le SDK propose un middleware côté client qui fait la même chose avec une requête de plus. Les batches n'acceptent pas `fallbacks` : un refus y apparaît comme un résultat `succeeded` dont le message porte `stop_reason: "refusal"`, à renvoyer toi-même vers un autre modèle.

Un cas échappe au changement de modèle : la catégorie `reasoning_extraction`. Elle vient d'un prompt, d'une Skill ou d'un champ JSON qui demande à Claude d'écrire son raisonnement mot pour mot. On corrige le **prompt** en demandant une courte justification.

Compte les refus dans une métrique à part, avec le modèle qui a finalement servi. L'écart entre refus et réponses de secours est ce que tes utilisateurs subissent.

## L'effet en double après un timeout

Un timeout ne dit pas « l'action a échoué ». Il dit « je ne sais pas ». Le paiement est peut-être passé, et seule la réponse s'est perdue. Relancer paie peut-être deux fois. Ne pas relancer ne paie peut-être jamais.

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

Un voyage demande un vol, un hôtel et une voiture chez trois fournisseurs. Aucune transaction ne les couvre ensemble : si l'hôtel refuse après le paiement du vol, le client a un billet inutile. Une clé d'idempotence n'aide pas, car elle évite les doublons et pas les lots incomplets.

Regarde d'abord si chaque service sait **réserver sans engager** : une option gratuite avec une date d'expiration, souvent appelée *hold*. Ton code pose toutes les options, les confirme seulement si elles sont toutes accordées, et libère les autres sinon.

Si l'option n'existe pas, exécute d'abord les étapes faciles à annuler et garde l'irréversible pour la fin. Prévois aussi une **compensation** par étape, c'est-à-dire l'action qui la défait : annuler, rembourser. Cette suite d'étapes compensables s'appelle une **saga**. Elle s'écrit dans le code, jamais dans une consigne à l'agent.

```flow
title: Tout confirmer d'un coup, ou savoir tout défaire
caption: Les deux chemins vivent dans ton code. Claude demande le voyage, il ne choisit pas l'ordre.
dir: TB
node q "Réserver sans\ns'engager ?" plain
node h "Poser les options\nvol, hôtel, voiture" code
node s "L'annulable d'abord\nl'irréversible en dernier" code
node a "Toutes accordées ?" plain
node e "Toutes réussies ?" plain
node l "Libérer les options\nrien n'est payé" danger
node ok "Voyage confirmé" ok
node d "Défaire les étapes\ndéjà faites" danger
q -> h "oui"
q -> s "non"
h -> a
s -> e
a -> l "non"
a -> ok "oui"
e -> ok "oui"
e -> d "non"
```

### Bien choisir la clé

C'est le détail qui sépare une bonne réponse d'une réponse presque bonne.

| Clé | Résiste à quoi | Où elle échoue |
|---|---|---|
| UUID créé à chaque tentative | Rien | Chaque tentative semble nouvelle |
| Identifiant du bloc `tool_use` | Le harness rejoue **le même** appel | Claude redemande l'action : nouvel identifiant, donc doublon |
| Empreinte des arguments | Un rappel mot pour mot | Un libellé reformulé change l'empreinte |
| **Intention métier** : opération + commande | Le réseau, le harness et Claude | Deux opérations légitimes sur la même commande : ajoute un numéro de rang |

La clé est fabriquée par **ton code** à partir de données métier, jamais demandée à Claude. Et elle est vérifiée par le système qui agit, avec une contrainte d'unicité, comme un admission controller qui refuse l'objet quoi qu'ait promis le client.

```python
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

Deux compléments. Si l'API distante n'accepte pas de clé, écris l'intention dans ta base avant l'appel, puis réconcilie. Et si l'outil lit seulement, la question ne se pose pas : relance librement. MCP a une annotation `idempotentHint` pour déclarer ce trait, mais c'est une **indication** du serveur, pas une garantie.

L'appel à Claude, lui, n'est pas idempotent non plus. Rejoué, il produit une nouvelle génération, avec de nouveaux identifiants d'outils. Sauvegarde donc la réponse du modèle **avant** d'exécuter ses outils : après un crash, tu reprends les mêmes appels au lieu d'en demander d'autres. C'est le sujet de [l'exécution durable](#/m/execution-durable).

::: case Des remboursements en double le vendredi soir
**Situation.** Un agent de support émet des remboursements. Le vendredi soir, 1,8 % des dossiers sont remboursés deux fois. Le reste de la semaine, le taux est nul. Le system prompt contient déjà : « N'appelle jamais `create_refund` deux fois ». Le taux d'erreurs de l'API Claude est normal. Dans les traces, le p99 de l'API de paiement passe de 2 à 14 secondes le vendredi soir, et l'outil abandonne à 10 secondes.

**Ce qu'on élimine.** Ce n'est pas un problème de capacité côté Claude : pas de 429 ni de 529. Ce n'est pas une hallucination : chaque doublon suit un timeout de l'outil. Les traces montrent deux chemins. Dans 60 % des cas, le client HTTP a réessayé. Dans 40 %, Claude a reçu « timeout » et a refait l'appel avec un nouvel identifiant.

**Décision.** Une clé d'idempotence construite par le harness, `remboursement:{commande}`, avec une contrainte d'unicité côté paiement. Après un timeout, l'outil interroge l'état au lieu de renvoyer une erreur sèche. Un test automatique coupe la réponse après exécution et vérifie qu'un seul remboursement existe.

**Ce qu'on n'a pas fait.** Durcir la consigne : elle existe déjà et ne couvre pas les retries HTTP. Monter le timeout à 30 secondes : les doublons deviennent plus rares, pas impossibles. Couper les retries : des clients ne seraient jamais remboursés. Utiliser l'identifiant `tool_use` comme clé : on aurait supprimé 60 % des doublons et gardé les 40 % décidés par Claude.
:::

## Pièges d'examen

- **« Ajouter un retry avec backoff »** est la réponse réflexe. Elle est fausse dès que l'énoncé montre un `max_tokens`, un refus, un plafond de dépense ou un 400.
- **« Demander un quota plus élevé »** pour un 529 est faux. Le quota concerne les 429.
- **« Le taux d'erreurs est nul, donc le service est sain »** oublie tous les échecs en HTTP 200.
- **« Augmenter `max_tokens` »** ne répare pas `model_context_window_exceeded`.
- **« Le server-side fallback couvre la surcharge »** est faux : refus seulement.
- **« Interdire le double appel dans le prompt »** laisse passer les retries réseau. L'examen attend un contrôle hors du modèle.
- **« Router vers l'endpoint global »** quand l'énoncé impose une résidence des données viole la contrainte qui lie.
- Un fallback jamais évalué n'est pas une protection. Cherche dans l'énoncé si le modèle de secours a été testé sur la tâche.

## Fiche de révision

| À savoir | Règle |
|---|---|
| 429 | Ton quota : attendre `retry-after`, lisser, cacher, puis demander plus |
| 429 sans `retry-after` et `enforced_spend_limit_reached` | Plafond mensuel, aucun retry |
| 529 | Service surchargé : backoff, puis fallback |
| 5xx, timeout | Backoff borné, streaming pour les réponses longues |
| 400, 401, 403, 404 | Corriger, ne pas réessayer |
| `max_tokens` | Monter la limite ou continuer |
| `model_context_window_exceeded` | Réduire le contexte |
| `refusal` | Jeter, autre modèle ; pour `reasoning_extraction`, autre prompt |
| `pause_turn` | Renvoyer le contenu tel quel |
| `schema_enforcement_failed` | Jeter, une seule nouvelle tentative, puis revoir le schéma ou passer à un humain |
| Valeur inconnue | Écarter la réponse, ne pas la croire complète |
| Exécuter un outil | Seulement si `stop_reason` vaut `tool_use` |
| SDK par défaut | 2 retries (3 tentatives), `retry-after` sans jitter, sinon 0,5 à 8 s avec jitter ; rien au milieu d'un stream |
| Retry | Une seule couche, un budget de temps global |
| Circuit breaker | Par plateforme et modèle ; ni refus ni 400 |
| Fallback | Parité, conformité, quota distinct et calculé sans cache, blocs de thinking parfois illisibles, rester sur le modèle qui a répondu |
| Effet de bord | Clé d'intention métier, faite par le code, vérifiée par le service |
| Plusieurs services, tout ou rien | Options posées puis confirmées ensemble, sinon compensation par étape (saga) |

**Le réflexe** : avant de choisir un remède, demande si la même requête, renvoyée à l'identique dans une minute, a une raison de réussir.
