---
id: tool-use
title: Les outils et la boucle d'agent
summary: Comprendre qui fait quoi entre Claude et ton code, écrire des outils que Claude utilise bien, et garder la boucle sûre, rapide et économe.
intro: "Claude ne peut rien faire seul en dehors du texte. Un outil est une fonction de ton code qu'il a le droit de demander."
minutes: 40
objectives: [A3.1, D1.4]
sources:
  - title: Tool use with Claude (Claude Docs)
    url: https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview
  - title: Define tools (Claude Docs)
    url: https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools
  - title: Async tools (Claude Docs)
    url: https://platform.claude.com/docs/en/agents-and-tools/tool-use/async-tools
  - title: Server tools (Claude Docs)
    url: https://platform.claude.com/docs/en/agents-and-tools/tool-use/server-tools
  - title: Programmatic tool calling (Claude Docs)
    url: https://platform.claude.com/docs/en/agents-and-tools/tool-use/programmatic-tool-calling
  - title: Code execution tool (Claude Docs)
    url: https://platform.claude.com/docs/en/agents-and-tools/tool-use/code-execution-tool
---

## En une minute

- Claude **n'exécute pas** tes outils. Il émet une demande structurée (`tool_use`). Ton code décide, exécute et renvoie un `tool_result`. Tes contrôles se placent entre la demande et l'exécution. Seuls les outils serveur, comme la recherche web, sont exécutés par Anthropic.
- Un agent est une **boucle agentique** (*agentic loop*) : appeler Claude, exécuter les outils demandés, ajouter les résultats à l'historique (`messages`), recommencer tant que `stop_reason` vaut `tool_use`.
- La **description** d'un outil fait partie du prompt. Elle doit dire quand l'appeler, pas seulement ce qu'il fait.
- Une erreur d'outil se renvoie avec `is_error: true` et un message qui dit **comment corriger**.
- Un outil coûte trois fois : en tokens de définition, en tokens de résultats et en surface d'attaque (ce qu'un attaquant peut viser). Le premier geste d'une revue est d'en **retirer**.

## Qui fait quoi

C'est le *tool use*, l'utilisation d'outils. Tu demandes « Pourquoi le pod checkout redémarre ? ». Claude ne voit pas ton cluster. Il répond : « appelle `get_pod_events` avec `{"pod": "checkout-7d9"}` ». C'est un texte structuré, rien de plus. Ton code (on dit aussi le **harness**) lit cette demande, vérifie qu'elle est permise, interroge l'API Kubernetes et renvoie le résultat. Claude lit ce résultat et décide de la suite.

```seq
title: Claude demande, ton code décide et exécute
caption: tool_use est la demande de Claude, tool_result la réponse de ton code. À chaque appel, ton code renvoie tout l'historique (messages). end_turn marque la fin de la réponse.
actor u "Utilisateur" human
actor c "Ton code" code
actor a "Claude" claude
actor k "Cluster" ext
u -> c "ce pod redémarre"
c -> a "messages + tools"
a --> c "tool_use get_pod_events"
note c "contrôle : valider, autoriser" danger
c -> k "appel réel"
k --> c "OOMKilled, limite 256Mi"
c -> a "messages + tool_result"
a --> c "texte, end_turn"
c --> u "mémoire trop basse"
```

Pense à Kubernetes : Claude est un client qui soumet une requête, et ton harness est l'API server avec ses admission controllers. Un client peut demander n'importe quoi. C'est le serveur qui décide.

::: key
Tout ce qui doit être garanti se place entre `tool_use` et l'exécution : autorisation, validation, plafond, approbation, journal. Une consigne dans le prompt réduit la fréquence d'une erreur. Un contrôle dans le harness bloque l'action, même quand Claude se trompe.
:::

## La boucle, dans le détail

```python
messages = [{"role": "user", "content": question}]

for _ in range(MAX_TOURS):                       # limite stricte, imposée par le code
    r = client.messages.create(model=MODELE, max_tokens=16000,
                               tools=TOOLS, messages=messages)
    if r.stop_reason == "end_turn":
        return texte(r)
    if r.stop_reason not in ("tool_use", "pause_turn"):
        raise ArretInattendu(r.stop_reason)      # tronqué, refusé... : ne rien exécuter

    messages.append({"role": "assistant", "content": r.content})   # message entier
    if r.stop_reason == "pause_turn":
        continue                                 # outil serveur en pause : voir plus bas

    resultats = [executer(b) for b in r.content if b.type == "tool_use"]
    messages.append({"role": "user", "content": resultats})        # un seul message

raise BudgetDeToursEpuise()
```

Avance pas à pas dans le simulateur et regarde le tableau `messages` grandir à chaque tour : tout ce qui s'y ajoute sera relu, et payé, à la requête suivante.

::: lab agent-loop
:::

Cinq règles relient les appels et leurs résultats :

1. Chaque `tool_use` reçoit un `tool_result` avec le **même identifiant** (`tool_use_id`). Un appel laissé sans réponse fait rejeter la requête suivante.
2. Tous les résultats d'un même tour vont dans **un seul** message `user`. Répartis sur plusieurs messages, ils poussent Claude à ne plus grouper ses appels.
3. Dans ce message, les `tool_result` passent **avant** tout texte.
4. Le message `assistant` est renvoyé **entier**, blocs `thinking` compris.
5. N'exécute un outil que si `stop_reason` vaut `tool_use`. Avec une autre valeur, comme `max_tokens` (réponse coupée), `refusal` (refus) ou `schema_enforcement_failed` (schéma non respecté), le dernier appel peut être incomplet, même s'il a l'air correct.

La plupart des SDK fournissent un **tool runner** (en bêta), qui gère cette boucle pour les outils que ton code exécute. Prends-le par défaut. Écris la boucle toi-même quand il te faut une approbation humaine, une journalisation particulière ou une exécution conditionnelle.

## Écrire un outil que Claude utilise bien

Compare les deux définitions.

::: example Avant, après
**Avant.** `search(q)` : « Recherche dans la base. » Claude l'appelle pour tout, avec des phrases entières, et reçoit 200 lignes brutes.

**Après.** `search_incidents(service, since, severity?, limit=20)` : « Cherche les incidents passés d'un service. À appeler quand l'utilisateur décrit un symptôme et qu'un ancien incident peut aider. Ne contient pas les incidents ouverts : pour eux, utiliser `list_open_incidents`. Renvoie l'id, le titre, la cause et la date, du plus récent au plus ancien. »
:::

| Élément | Bonne pratique | Pourquoi |
|---|---|---|
| Nom | Choisis un nom précis, comme `get_policy`, avec un préfixe par service : `github_list_prs` | Claude ne confond pas deux outils quand la liste s'allonge |
| Description | Écris au moins trois ou quatre phrases : quand l'appeler, quand ne pas l'appeler, ce qu'il renvoie | C'est ce qui compte le plus. La condition d'appel départage mieux deux outils qu'un simple résumé |
| Paramètres | Décris-les un par un, liste les valeurs permises dans un `enum`, ne rends obligatoire que le nécessaire | Les appels invalides deviennent plus rares. Le réglage `strict: true`, expliqué plus bas, va plus loin : il impose le schéma |
| Exemples | Ajoute des `input_examples` pour un format délicat | Un exemple est moins ambigu qu'une phrase, pour 100 à 200 tokens |
| Résultat | Renvoie seulement les champs utiles, avec un nombre de lignes limité, une pagination et des valeurs sans ambiguïté | Un résultat reste dans le contexte tant que rien ne l'efface, et Claude peut le prendre au mot |
| Périmètre | Préfère un accès étroit à un export complet | `get_policy(claim_id)` coûte moins et expose moins que `get_all_policies()` |

Deux outils aux descriptions voisines favorisent les erreurs de choix. Fusionne-les, ou écris dans chaque description ce qui les sépare. Des opérations voisines et sans danger peuvent aussi partager un seul outil, avec un paramètre `action`. Une action irréversible garde le sien, pour que ton code puisse la bloquer.

### Renvoyer des valeurs sans ambiguïté

Un outil peut répondre juste et tromper quand même. Un port de commerce donne à Claude l'outil `get_container(id)` pour prévenir les transporteurs.

```json
{"arrivee": "03/04/2026 14:00", "poids": 24, "frais": 850}
```

Claude annonce une arrivée le 4 mars, alors que le navire arrive le 3 avril : il a lu le mois en premier. Rien dans ce résultat ne permettait de trancher entre les deux dates, et les autres champs ont le même défaut.

| Champ | Ce qui reste ambigu | Valeur sans ambiguïté |
|---|---|---|
| `arrivee` | Jour ou mois en premier ? Quelle heure locale ? | `"2026-04-03T14:00+02:00"` |
| `poids` | Tonnes, ou milliers de livres ? | `"poids_kg": 24000` |
| `frais` | Euros ou dollars ? Taxes comprises ? | `"frais_ht": {"montant": 850, "devise": "EUR"}` |

Applique la même règle partout : écris les dates en AAAA-MM-JJ, les heures avec leur fuseau, les montants avec leur devise, les mesures avec leur unité. Mets l'unité dans le nom du champ ou juste à côté, pour que Claude lise les deux ensemble.

::: key Ton outil, ou le document d'un autre ?
Si la valeur ambiguë sort de **ton** outil, corrige l'outil. Tu le fais une fois, et tous les agents qui l'appellent en profitent. Ajouter « les dates sont au format jour/mois » dans la consigne laisse le défaut en place pour le prochain agent. Si la valeur vient d'un **document extérieur** que tu ne maîtrises pas, écris la convention de lecture dans la consigne : voir [les prompts](#/m/prompts).
:::

## Choisir l'outil, tenir le format

`tool_choice` règle la liberté de choix de Claude :

| Valeur | Effet |
|---|---|
| `auto` | Claude décide (défaut quand la requête a des outils) |
| `any` | Claude appelle au moins un outil, celui qu'il veut |
| `tool` avec un `name` | Claude appelle cet outil précis |
| `none` | Claude n'appelle aucun outil |

::: trap Forcer un outil n'est plus possible partout
Fable et Mythos 5.1 et 5.2, Opus 5.5 et 5.6, Sonnet 5.5 et 5.6 refusent `any` et `tool` par une erreur 400. Les autres modèles, comme Haiku 5.5, Opus 5 ou Sonnet 5, les acceptent, mais pas avec un budget de thinking fixé à la main (`thinking: enabled`). Avec `auto`, l'appel n'est pas **garanti**. Nomme l'outil dans la consigne, vérifie dans ton code qu'il a été appelé, et relance sinon. Si tu forçais un outil seulement pour obtenir du JSON, utilise un schéma de sortie : voir [l'API Messages](#/m/messages-api).
:::

Changer `tool_choice` d'une requête à l'autre garde le cache des outils et du system prompt, mais perd celui des messages.

`strict: true` sur un outil contraint ses arguments au schéma (*strict tool use*). Il n'y a plus de champ manquant ni de type faux, à condition que `stop_reason` vaille `tool_use`. C'est une garantie de **forme**, et le mode strict n'accepte qu'une partie de JSON Schema. Un `customer_id` bien formé peut quand même être celui d'un autre client, donc la vérification métier reste dans ton code. Vérifie aussi que l'appel attendu est là : sur les modèles plus récents que la génération 5.5, un appel qui ne respecte pas le schéma peut manquer dans la réponse, sans aucune erreur.

## Appels parallèles

Claude peut demander plusieurs outils dans la même réponse (*parallel tool calls*), par exemple les événements, les logs et les métriques d'un pod. Tu gagnes deux fois : les lectures se font en même temps, et, pour trois lectures, deux allers-retours avec Claude disparaissent.

```stack
title: Trois lectures demandées ensemble : 4 secondes au lieu de 10
caption: Le temps va de gauche à droite. En rose, un passage par Claude, 1 seconde par hypothèse. En turquoise, une lecture par ton code, 2 secondes.
row "Une par une : 10 secondes"
seg "" 1 claude
seg "événements" 2 code
seg "" 1 claude
seg "logs" 2 code
seg "" 1 claude
seg "métriques" 2 code
seg "" 1 claude
row "Ensemble : 4 secondes"
seg "" 1 claude
seg "les trois à la fois" 2 code
seg "" 1 claude
seg "gagné" 6 plain "6 secondes"
```

La première moitié du gain n'existe que si **ton code** exécute réellement les lectures en parallèle. Les outils qui écrivent demandent plus de prudence : exécute l'une après l'autre deux modifications de la même ressource. Pour limiter Claude à un appel par réponse, ajoute `disable_parallel_tool_use: true` dans `tool_choice`.

## Quand un outil échoue

Ne lève pas d'exception hors de la boucle, et ne renvoie pas un résultat vide. Renvoie un `tool_result` avec `is_error: true` et un texte utile à quelqu'un qui doit corriger :

```python
{
    "type": "tool_result",
    "tool_use_id": bloc.id,
    "is_error": True,
    "content": "Namespace 'prod-eu' introuvable. Namespaces accessibles : prod-eu-1, prod-eu-2.",
}
```

Si l'outil répond seulement `Error 404`, Claude risque de réessayer au hasard. Avec le texte ci-dessus, il a de quoi corriger au tour suivant. Dis aussi quand il ne faut **pas** insister : « Accès refusé par la politique, ne pas réessayer ». Un résultat vide sans explication est le pire cas : Claude peut comprendre « il n'y a rien » et bâtir une réponse fausse. Si la recherche a marché sans rien trouver, dis-le aussi : « 0 incident sur 30 jours ».

Une donnée **périmée** est aussi un échec. Un outil de change renvoie un taux vieux de neuf jours, avec sa date dans un champ : Claude peut ne pas remarquer cette date. Fixe dans le code l'âge maximal accepté, et renvoie `is_error: true` au-delà : « Taux du 3 mars, plus vieux que la limite d'un jour. Ne pas l'utiliser comme taux actuel ».

::: trap Le message d'erreur est du contenu lu par Claude
Il entre dans le contexte. N'y mets ni pile d'appels complète, ni secret, ni chaîne de connexion. De plus, tout résultat qui vient de l'extérieur (page web, ticket, e-mail) peut contenir des instructions hostiles : voir [injection et menaces](#/m/injection-menaces).
:::

## Où s'exécute l'outil

| Famille | Exemples | Qui exécute | Ce que tu gères |
|---|---|---|---|
| Tes propres outils (*custom tools*) | `get_order`, `create_refund` | Ton code | Le schéma, l'exécution et les droits |
| Outils définis par Anthropic, exécutés chez toi | Bash, éditeur de texte, mémoire, computer use (pilotage d'un écran), browser use (pilotage d'un navigateur) | Ton code | L'exécution et la sandbox, car le schéma est fourni |
| Outils serveur (*server tools*) | Recherche web, lecture d'URL (web fetch), exécution de code, tool search | La plateforme, côté serveur | La déclaration, et la reprise après une pause. Tu n'as aucun `tool_result` à renvoyer |

Les deux premières familles sont des *client tools* : ton code les exécute et renvoie un `tool_result`.

**Bash ou outil dédié ?** Bash donne à Claude une grande liberté avec une seule définition. Mais ton harness ne reçoit qu'une chaîne de caractères : il distingue mal un `kubectl get` d'un `kubectl delete` caché dans un script. Un outil dédié (`restart_deployment(name)`) reçoit des arguments typés : tu peux l'autoriser, l'afficher, le journaliser et le lancer en parallèle. Commence par Bash dans une sandbox, puis crée un outil dédié pour chaque action à approuver ou à tracer. Un bon critère est la **réversibilité** : une action qu'on ne peut pas annuler mérite son propre outil.

Avec les outils serveur, une seule requête peut contenir plusieurs recherches : l'API fait tourner sa propre boucle. Si cette boucle atteint sa limite d'itérations (10 par défaut, plus dans un batch), `stop_reason` vaut `pause_turn`. Renvoie alors la réponse telle quelle en message `assistant`, avec les mêmes outils, **sans** ajouter « Continue ». Si elle contient un `container` (le conteneur où le code s'exécute), renvoie aussi son identifiant, sinon les fichiers déjà créés sont perdus. Borne le nombre de reprises. Si la réponse mêle un de tes outils et un outil serveur encore sans résultat, ton message `user` suivant ne doit contenir que des blocs `tool_result`.

Un outil serveur a aussi des effets sur la conformité. L'exécution de code tourne chez Anthropic, dans un conteneur dont les données sont conservées jusqu'à 30 jours. Elle n'est donc pas compatible avec la zero data retention, l'accord où Anthropic ne conserve pas les entrées et sorties après la réponse. Le programmatic tool calling (expliqué plus bas) ne l'est pas non plus, puisqu'il s'appuie sur elle. Les versions récentes de la recherche web et de web fetch s'en servent aussi par défaut : le réglage qui l'évite est dans [la conformité](#/m/conformite). Vérifie enfin la disponibilité : l'exécution de code n'existe ni sur Amazon Bedrock, ni sur Google Cloud géré par Google, ni sur Foundry hébergé sur Azure. Tool search, lui, y est proposé.

## Les outils lents et les longues chaînes

**Outil asynchrone.** Une suite de tests dure quatre minutes. En mode normal, la conversation attend le résultat, et l'utilisateur aussi. Avec les **async tools**, tu réponds tout de suite que l'appel est en cours, et Claude avance sur autre chose.

```seq
title: Outil asynchrone : l'appel reste ouvert et Claude continue
caption: run_tests lance les tests, write_doc est un autre outil. « status running » dit que l'appel est en cours. Le résultat final porte le même identifiant d'appel (tool_use_id).
actor a "Claude" claude
actor c "Ton code" code
actor t "Suite de tests" ext
a -> c "tool_use run_tests"
c -> t "lancer"
c --> a "tool_result, status running"
a -> c "tool_use write_doc"
note a "travail utile pendant 4 min" ok
t --> c "3 tests en échec"
c --> a "résultat final, même tool_use_id"
```

Il faut un modèle récent : Opus 4.8, Sonnet 5, Haiku 5.5, Fable 5, Mythos 5 ou une version plus récente. Seuls tes propres outils peuvent être asynchrones, ni Bash ni les outils serveur, et pas dans un batch. Tu déclares aussi l'outil `wait` dès la première requête : Claude l'appelle quand il n'a plus rien à faire en attendant. Ta boucle change donc : elle ne s'arrête plus à `end_turn` tant qu'un appel est ouvert. L'API ne fixe aucun délai à cette attente, donc ton code doit en fixer un. Tu dois l'écrire toi-même, car le tool runner ne gère pas les outils asynchrones. Pour un outil qui répond en quelques secondes, reste au résultat ordinaire.

**Programmatic tool calling.** « Quels employés dépassent leur budget, parmi les 60 du service ? » demande 60 appels. En temps normal, chaque résultat entre en entier dans le contexte, pour une ligne utile. Avec le programmatic tool calling, Claude écrit un script, qui tourne dans un conteneur et appelle tes outils. Ton code les exécute toujours, mais les résultats vont au script, pas au contexte. Seule la sortie finale revient à Claude.

Tu choisis les outils concernés avec le champ `allowed_callers`. Ce champ guide Claude sans rien bloquer : garde tes contrôles dans le harness. Trois règles comptent :

- un outil appelé par script ne peut pas être en `strict: true` ;
- chaque résultat doit arriver en 4 minutes environ, sinon l'appel expire ;
- ton message ne contient que des `tool_result`, et la requête reprend l'identifiant du `container`, sinon l'API la rejette.

```stack
title: 60 appels : par script, Claude ne lit que la synthèse
caption: Hypothèses : 1 500 tokens par résultat, 1 300 en tout pour le script que Claude écrit et la synthèse qu'il lit. Ces 1 300 tokens sont en rose, tout à gauche de la seconde barre.
row "Appels classiques : 90 000 tokens dans le contexte"
seg "60 résultats bruts" 90 danger
row "Par script : environ 1 300 tokens dans le contexte"
seg "" 1.3 claude
seg "résultats lus par le script, hors du contexte" 88.7 ok
```

Le script devient intéressant quand les appels sont nombreux et que Claude n'a pas besoin de lire chaque résultat. Il convient mal à deux ou trois petits appels, ou à une suite où chaque étape demande un jugement sur le résultat précédent.

**Tool search.** Au-delà de 30 à 50 outils visibles, Claude choisit moins bien, et les définitions remplissent le contexte. Avec tool search, les définitions que tu marques `defer_loading: true` ne sont chargées qu'au moment où Claude les cherche. Le seuil et l'arbitrage sont dans [découverte progressive](#/m/decouverte-progressive).

## Le poids des outils dans le contexte

Quand un agent tourne longtemps, ce sont souvent les résultats d'outils qui remplissent sa fenêtre : un `kubectl get -o yaml` de 8 000 tokens au tour 3 est relu à tous les tours suivants.

```stack
title: Filtrer dans l'outil libère bien plus de place que raccourcir les définitions
caption: Exemple : contexte d'un agent d'exploitation au tour 25, en milliers de tokens.
row "Outils qui renvoient tout : 120 000 tokens"
seg "définitions, system prompt" 15 claude "15"
seg "échanges" 15 human "15"
seg "anciens résultats d'outils" 90 danger "90"
row "Outils qui filtrent : 50 000 tokens"
seg "définitions, system prompt" 15 claude "15"
seg "échanges" 15 human "15"
seg "résultats filtrés" 20 data "20"
seg "libéré" 70 plain "70"
```

Identifie ce qui gonfle avant de choisir le mécanisme. Les réglages sont dans [contexte et mémoire](#/m/contexte-memoire).

| Ce qui pose problème | Mécanisme | Effet sur le [cache](#/m/prompt-caching) |
|---|---|---|
| Résultats trop longs | Filtrer dans l'outil, avant l'envoi | Aucun |
| Vieux résultats devenus inutiles | **Context editing** (en bêta) : l'API les efface | Réécrit à partir du point effacé |
| Fenêtre bientôt pleine | **Compaction** (en bêta) : l'historique est remplacé par un résumé | Messages réécrits, détails perdus |
| Savoir à garder entre deux sessions | **Memory tool** : Claude lit et écrit des fichiers | Aucun |
| Catalogue de définitions trop gros | **Tool search** : définitions chargées à la demande | Préservé, elles s'ajoutent à la suite |
| Changement de mode en cours de route, comme un passage en lecture seule | Consigne en fin de conversation et refus dans le harness | Préservé |

La dernière ligne mérite une précision. Ajouter, retirer ou modifier un outil dans `tools` invalide tout le cache. Sur les modèles à preserved thinking (Haiku 5.5, Opus 5.5, Sonnet 5.5 et Fable 5.1, par exemple), l'API peut aussi rejeter les blocs `thinking` déjà produits, par une erreur 400. Pour passer en lecture seule, garde donc `tools` identique et ajoute à la fin une consigne `role: "system"` (ou `user`, si ton modèle refuse ce rôle dans la conversation). Surtout, **refuse l'appel dans le harness** avec un `is_error` explicite. Un bloc `tool_removal` (en bêta), placé dans un message `system`, retire aussi un outil sans perdre le cache, sur les modèles qui acceptent ce message.

## Revoir une liste d'outils au moindre privilège

Un énoncé te montre un agent et ses outils, et te demande la configuration minimale, celle du moindre privilège (*least privilege*). Prends les outils un par un et pose ces questions dans l'ordre.

```flow
title: Retirer d'abord, réduire ensuite, protéger seulement ce qui reste
caption: Idempotence : le même appel envoyé deux fois n'agit qu'une fois.
dir: TB
node q1 "La tâche a-t-elle besoin de cet outil ?" plain
node ret "Retirer" ok
node q2 "Un accès plus étroit suffit-il ?" plain
node red "Réduire ou remplacer\nlecture seule, champs, périmètre" ok
node q3 "L'effet est-il irréversible ?" plain
node gate "Garder avec garde-fous\nplafond, approbation, idempotence" human
node keep "Garder et journaliser" code
q1 -> ret "non"
q1 -> q2 "oui"
q2 -> red "oui"
q2 -> q3 "non"
red -> q3 "puis"
q3 -> gate "oui"
q3 -> keep "non"
```

::: example Un agent de support, ligne par ligne
L'agent doit donner l'état d'une commande et rembourser les petits litiges.

| Outil trouvé | Verdict | Configuration retenue |
|---|---|---|
| `run_sql(query)` | Remplacer | `get_order(order_id)`, filtré sur le client de la session par le code |
| `admin_api(method, path, body)` | Retirer | Rien : la tâche n'en a pas besoin |
| `create_refund(customer_id, amount)` | Réduire et protéger | `create_refund(order_id, amount)` : le code prend le client dans la session, fixe un plafond et demande un accord humain au-delà |
| `get_all_policies()` | Remplacer | `get_policy(topic)`, qui coûte moins de tokens et expose moins de données |
:::

Regarde ce qu'est devenu le `customer_id` de `create_refund`. Un paramètre que ton code connaît déjà (client, tenant, compte) ne doit **pas** être un argument rempli par Claude. Ton harness l'injecte depuis la session authentifiée. Une prompt injection (des instructions hostiles glissées dans un contenu lu par Claude) ne peut pas détourner un paramètre que Claude ne remplit pas. L'application complète est dans [outils et moindre privilège](#/m/outils-moindre-privilege).

::: case L'agent qui insiste quarante fois
**Situation.** Un agent d'astreinte diagnostique des alertes. Depuis une semaine, une session sur vingt dure 40 tours, coûte quinze fois la moyenne et finit en `model_context_window_exceeded`. Les traces montrent le même appel `query_metrics` répété avec de petites variantes, et toujours le même résultat : `Error: query failed`. L'équipe propose de passer à un modèle plus puissant.

**Ce qu'on élimine.** Le modèle n'est pas en cause : devant une erreur sans explication, il essaie autrement, comme on l'attend. La fenêtre se remplit parce que les essais s'accumulent, donc une fenêtre plus grande ne ferait que retarder la fin.

**Cause racine.** Depuis une mise à jour, le backend de métriques refuse les plages de plus de 7 jours. L'outil cache ce détail et renvoie un message générique. Claude ne peut pas deviner la contrainte.

**Décision.** On fait trois changements, dans cet ordre. L'outil renvoie `is_error: true` avec « Plage maximale : 7 jours. Demandé : 30 jours ». La contrainte entre dans la description et le schéma. Le harness limite le nombre de tours, coupe après trois échecs identiques et prévient l'astreinte.

**Ce qu'on n'a pas fait.** Ajouter « ne répète pas une requête en échec » dans le prompt aurait masqué le symptôme : l'agent aurait abandonné le diagnostic au lieu de réussir sa requête. Un modèle plus puissant aurait coûté plus cher et buté sur la même erreur.
:::

## Pièges d'examen

- **« Ajouter une consigne au prompt »** pour interdire une action garantit moins que « retirer l'outil » ou « refuser dans le harness » : Claude peut ne pas suivre la consigne.
- **`strict: true` présenté comme une sécurité.** Il contraint la forme, pas l'autorisation ni l'intention.
- **« Lancer tous les outils en parallèle »** est faux pour des écritures qui dépendent l'une de l'autre.
- **« Augmenter le nombre de tours »** quand l'agent tourne en rond traite le symptôme. Regarde d'abord ce que l'outil lui répond.
- **`allowed_callers` présenté comme un verrou.** Il guide Claude, mais un appel qui ne le respecte pas reste possible. Le contrôle se place dans le harness.
- **Un outil générique (`run_sql`, `http_request`)** paraît flexible. En production, il est difficile à filtrer, à approuver et à auditer action par action.
- **« Compacter l'historique »** ne réduit pas les définitions d'outils, et **tool search** ne réduit pas les résultats. Repère d'abord ce qui prend le plus de place.
- **« Retirer un outil de `tools` au tour 30 »** casse le cache. Le refus côté harness donne la garantie sans ce coût.

## Fiche de révision

| À savoir | Valeur ou règle |
|---|---|
| Qui exécute | Ton code pour les *client tools* (les tiens, Bash, mémoire, computer use). La plateforme pour les *server tools* |
| Continuer la boucle | Quand `stop_reason` vaut `tool_use` ou `pause_turn` (outil serveur en pause : renvoie la réponse, et l'identifiant du `container`) |
| Ne rien exécuter | Quand `stop_reason` vaut autre chose que `tool_use`, comme `max_tokens`, `refusal` ou `schema_enforcement_failed` |
| Renvoyer les résultats | Mets-les tous dans un seul message `user`, un par `tool_use_id`, avant tout texte |
| Description | Elle dit quand appeler l'outil, quand ne pas l'appeler et ce qu'il renvoie |
| Valeurs renvoyées | Écris les dates en AAAA-MM-JJ, avec fuseau, devise et unité. Si ton outil est ambigu, corrige l'outil, pas la consigne |
| Erreur | Renvoie `is_error: true` avec un texte qui permet de corriger |
| `strict: true` | Il garantit la forme des arguments si `stop_reason` vaut `tool_use`, pas le droit d'agir |
| Outil forcé | Refusé (400) par Fable et Mythos 5.1 et 5.2, Opus 5.5 et 5.6, Sonnet 5.5 et 5.6. Accepté par les autres, comme Haiku 5.5 |
| Appels parallèles | Ils conviennent aux lectures indépendantes, pas aux écritures liées |
| Async tools | Réponds `status: "running"`, déclare l'outil `wait` et écris la boucle à la main. Seulement pour tes propres outils |
| Programmatic tool calling | Il convient à beaucoup d'appels dont Claude n'a pas à lire chaque résultat. Pas de `strict: true`, résultat attendu en 4 minutes, identifiant du `container` obligatoire |
| Paramètre connu du code | Le harness l'injecte, Claude ne le remplit jamais |
| Revue d'outils | Retire, réduis ou remplace, puis protège l'irréversible |
| Contexte qui gonfle | Filtre dans l'outil, puis choisis context editing, compaction, memory tool ou tool search selon la cause |
| Limites | Le harness limite les tours, les échecs identiques et le budget |

**Le réflexe** : avant d'améliorer un outil, demande si l'agent en a besoin. Avant d'accuser le modèle, lis ce que l'outil lui a répondu.
