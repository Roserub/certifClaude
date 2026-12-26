---
id: tool-use
title: Les outils et la boucle d'agent
summary: Comprendre qui fait quoi entre Claude et ton code, écrire des outils que Claude utilise bien, et garder la boucle sûre, rapide et économe.
minutes: 40
objectives: [A3.1, D1.4]
sources:
  - title: Tool use with Claude (Claude Docs)
    url: https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview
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

- Claude **n'exécute rien**. Il émet une demande structurée (`tool_use`), ton code décide, exécute et renvoie un `tool_result`. Toute la sécurité se joue dans cet intervalle.
- Un agent est une **boucle** : appeler Claude, exécuter les outils demandés, ajouter les résultats à `messages`, recommencer tant que `stop_reason` vaut `tool_use`.
- La **description** d'un outil fait partie du prompt. Elle doit dire quand l'appeler, pas seulement ce qu'il fait.
- Une erreur d'outil se renvoie avec `is_error: true` et un message qui dit **comment corriger**.
- Chaque outil coûte trois fois : en tokens de définition, en tokens de résultats et en surface d'attaque. Le premier geste d'une revue est d'en **retirer**.

## Qui fait quoi

Tu demandes « Pourquoi le pod checkout redémarre ? ». Claude ne voit pas ton cluster. Il répond : « appelle `get_pod_events` avec `{"pod": "checkout-7d9"}` ». C'est un texte structuré, rien de plus. Ton code (on dit aussi le **harness**) lit cette demande, vérifie qu'elle est permise, interroge l'API Kubernetes et renvoie le résultat. Claude lit, et décide de la suite.

```seq
title: Claude demande, ton code décide et exécute
actor u "Utilisateur" human
actor c "Ton code" code
actor a "Claude" claude
actor k "Cluster" ext
u -> c "ce pod redémarre"
c -> a "messages + tools"
a --> c "tool_use get_pod_events"
note c "valider, autoriser" danger
c -> k "appel réel"
k --> c "OOMKilled, limite 256Mi"
c -> a "messages + tool_result"
a --> c "texte, end_turn"
c --> u "mémoire trop basse"
```

Le parallèle avec Kubernetes est solide : Claude est un client qui soumet une requête, ton harness est l'API server avec ses admission controllers. Un client peut demander n'importe quoi. C'est le serveur qui décide.

::: key
Tout ce qui doit être garanti se place entre `tool_use` et l'exécution : autorisation, validation, plafond, approbation, journal. Une consigne dans le prompt réduit la fréquence d'une erreur. Un contrôle dans le harness la rend impossible.
:::

## La boucle, dans le détail

```python
messages = [{"role": "user", "content": question}]

for _ in range(MAX_TOURS):                       # borne dure, hors du modèle
    r = client.messages.create(model=MODELE, max_tokens=16000,
                               tools=TOOLS, messages=messages)
    if r.stop_reason == "end_turn":
        return texte(r)
    if r.stop_reason not in ("tool_use", "pause_turn"):
        raise ArretInattendu(r.stop_reason)      # tronqué ou refusé : ne rien exécuter

    messages.append({"role": "assistant", "content": r.content})   # bloc entier
    if r.stop_reason == "pause_turn":
        continue                                 # outil serveur en cours : on relance

    resultats = [executer(b) for b in r.content if b.type == "tool_use"]
    messages.append({"role": "user", "content": resultats})        # un seul message

raise BudgetDeToursEpuise()
```

Avance pas à pas dans le simulateur et regarde le tableau `messages` grandir à chaque tour : tout ce qui s'y ajoute sera relu, et payé, à l'appel suivant.

::: lab agent-loop
:::

Cinq règles de couplage, que l'examen aime déguiser en « bug mystérieux » :

1. Chaque `tool_use` reçoit un `tool_result` avec le **même identifiant** (`tool_use_id`). Un appel laissé sans réponse fait rejeter la requête suivante.
2. Tous les résultats d'un même tour vont dans **un seul** message `user`.
3. Dans ce message, les `tool_result` passent **avant** tout texte.
4. Le message `assistant` est renvoyé **entier**, blocs `thinking` compris.
5. On n'exécute un outil que si `stop_reason` vaut `tool_use`. Avec `max_tokens` ou `refusal`, l'appel peut être tronqué tout en restant un JSON valide.

Les SDK fournissent un **tool runner** qui gère cette boucle. Prends-le par défaut. Écris la boucle toi-même quand il te faut une approbation humaine, une journalisation particulière ou une exécution conditionnelle.

## Écrire un outil que Claude utilise bien

Compare les deux définitions.

::: example Avant, après
**Avant.** `search(q)` : « Recherche dans la base. » Claude l'appelle pour tout, avec des phrases entières, et reçoit 200 lignes brutes.

**Après.** `search_incidents(service, since, severity?, limit=20)` : « Cherche les incidents passés d'un service. À appeler quand l'utilisateur décrit un symptôme et qu'un précédent peut aider. Ne contient pas les incidents ouverts : pour ceux-là, utiliser `list_open_incidents`. Renvoie id, titre, cause et date, du plus récent au plus ancien. »
:::

| Élément | Bonne pratique | Pourquoi |
|---|---|---|
| Nom | Précis : `get_policy`. Avec plusieurs services, un préfixe : `github_list_prs` | Deux outils ne se confondent pas quand la liste s'allonge |
| Description | Quand l'appeler, quand ne pas l'appeler, ce qui revient | C'est le facteur qui compte le plus. Les modèles récents suivent les consignes à la lettre : une condition claire déclenche mieux qu'un simple résumé |
| Paramètres | Décrits un par un, `enum` pour les valeurs fermées, `required` minimal | Rend les appels invalides plus rares. Avec `strict: true`, Claude ne peut plus en former |
| Exemples | `input_examples` pour un format délicat | Moins ambigu qu'une phrase, pour une centaine de tokens |
| Résultat | Champs utiles, limite, pagination, valeurs à lecture unique | Tout ce qui revient reste dans le contexte, et Claude le prend au mot |
| Périmètre | Accès étroit plutôt qu'export complet | `get_policy(claim_id)` bat `get_all_policies()` en coût et en risque |

Deux outils aux descriptions voisines créent des erreurs de choix. Fusionne-les, ou écris dans chacun la frontière avec l'autre.

### Renvoyer des valeurs qui n'ont qu'une lecture

Un outil peut répondre juste et tromper quand même. Un port de commerce donne à Claude l'outil `get_container(id)` pour prévenir les transporteurs.

```json
{"arrivee": "03/04/2026 14:00", "poids": 24, "frais": 850}
```

Claude annonce une arrivée le 4 mars. Le navire arrive le 3 avril. Rien dans ce résultat ne permettait de trancher, et chaque champ a le même défaut.

| Champ | Ce qui reste ouvert | Valeur à lecture unique |
|---|---|---|
| `arrivee` | Jour ou mois en premier ? Quelle heure locale ? | `"2026-04-03T14:00+02:00"` |
| `poids` | Tonnes, ou milliers de livres ? | `"poids_kg": 24000` |
| `frais` | Euros ou dollars ? Taxes comprises ? | `"frais_ht": {"montant": 850, "devise": "EUR"}` |

La règle tient en une ligne : date en AAAA-MM-JJ, heure avec son fuseau, montant avec sa devise, mesure avec son unité. Mets l'unité dans le nom du champ ou juste à côté, car Claude lit les deux ensemble.

::: key Ton outil, ou le document d'un autre ?
Si la valeur ambiguë sort de **ton** outil, corrige l'outil. Tu le fais une fois, et tous les prompts qui l'appellent en profitent. Ajouter « les dates sont au format jour/mois » dans la consigne laisse le défaut en place pour le prochain agent. Si la valeur vient d'un **document extérieur** que tu ne maîtrises pas, écris la convention de lecture dans la consigne : voir [les prompts](#/m/prompts).
:::

## Choisir l'outil, tenir le format

`tool_choice` règle la liberté de Claude :

| Valeur | Effet |
|---|---|
| `auto` | Claude décide (défaut) |
| `any` | Au moins un outil, au choix de Claude |
| `tool` avec un `name` | Cet outil précis |
| `none` | Aucun outil |

::: trap Forcer un outil n'est plus possible partout
Fable 5.1 et 5.2, Opus 5.5 et 5.6, Sonnet 5.5 et 5.6 refusent `any` et `tool` avec un 400. Haiku 5.5, Fable 5, Opus 5 et Sonnet 5 les acceptent. Avec `auto`, l'appel n'est jamais **garanti**. Nomme l'outil dans la consigne, vérifie dans ton code qu'il a été appelé, et relance sinon. Si tu forçais un outil seulement pour obtenir du JSON, utilise un schéma de sortie : voir [l'API Messages](#/m/messages-api).
:::

`strict: true` sur un outil contraint ses arguments au schéma : plus de champ manquant ni de type faux, à condition que `stop_reason` vaille `tool_use`. C'est une garantie de **forme**. Un `customer_id` bien formé peut quand même être celui d'un autre client. La vérification métier reste dans ton code.

## Appels parallèles

Claude peut demander plusieurs outils dans la même réponse, par exemple les événements, les logs et les métriques d'un pod. Tu gagnes deux fois : les lectures se recouvrent, et deux allers-retours avec le modèle disparaissent.

```stack
title: Trois lectures demandées ensemble : 4 secondes au lieu de 10
caption: Hypothèse : 2 secondes par lecture et 1 seconde par passage dans le modèle.
row "Une lecture par réponse : 10 s"
seg "Claude" 1 claude
seg "événements" 2 ext
seg "Claude" 1 claude
seg "logs" 2 ext
seg "Claude" 1 claude
seg "métriques" 2 ext
seg "Claude" 1 claude
row "Trois lectures dans la même réponse : 4 s"
seg "Claude" 1 claude
seg "les trois lectures" 2 ext
seg "Claude" 1 claude
seg "6 s gagnées" 6 plain
```

Le gain n'existe que si **ton code** les exécute réellement en parallèle. Les outils qui écrivent demandent plus de prudence : deux modifications de la même ressource se sérialisent. Pour limiter Claude à un appel par réponse, ajoute `disable_parallel_tool_use: true` dans `tool_choice`.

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

Avec `Error 404`, Claude réessaie au hasard. Avec le texte ci-dessus, il corrige au tour suivant. Dis aussi quand il ne faut **pas** insister : « Accès refusé par la politique, ne pas réessayer ». Un résultat vide sans explication est le pire cas : Claude le lit comme « il n'y a rien » et construit une réponse fausse dessus.

Une donnée **périmée** est aussi un échec. Un outil de change qui rend un taux vieux de neuf jours, avec la date dans un champ, compte sur Claude pour la remarquer. Fixe dans le code l'âge maximal accepté, et renvoie `is_error: true` au-delà : « Taux du 3 mars, plus vieux que la limite d'un jour. Ne pas l'utiliser comme taux actuel ».

::: trap Le message d'erreur est du contenu lu par Claude
Il entre dans le contexte. N'y mets ni trace complète, ni secret, ni chaîne de connexion. Et tout résultat qui vient de l'extérieur (page web, ticket, e-mail) peut contenir des instructions hostiles : voir [injection et menaces](#/m/injection-menaces).
:::

## Où s'exécute l'outil

| Famille | Exemples | Qui exécute | Ce que tu gères |
|---|---|---|---|
| Outils à toi | `get_order`, `create_refund` | Ton code | Schéma, exécution, droits |
| Outils client définis par Anthropic | bash, éditeur de texte, mémoire, computer use | Ton code | Exécution et sandbox. Le schéma est fourni |
| Outils serveur | web search, web fetch, code execution, tool search | Anthropic | La déclaration. Aucun `tool_result` à renvoyer |

**Bash ou outil dédié ?** Bash donne à Claude une grande liberté avec une seule définition. Mais ton harness ne reçoit qu'une chaîne de caractères : distinguer `kubectl get` d'un `kubectl delete` caché dans un script est un pari. Un outil dédié (`restart_deployment(name)`) est un point d'accroche typé, que tu peux autoriser, afficher, journaliser et lancer en parallèle. Commence large dans une sandbox, puis sors en outil dédié chaque action à approuver ou à tracer. Le critère principal est la **réversibilité**.

Avec les outils serveur, une seule requête peut contenir plusieurs recherches. Si la boucle interne atteint sa limite d'itérations, tu reçois `pause_turn`. Tu renvoies alors la réponse telle quelle en message `assistant`, avec les mêmes outils, **sans** ajouter « Continue ». Borne le nombre de reprises. Si la réponse mêle un de tes outils et un outil serveur encore sans résultat, ton message `user` suivant ne doit contenir que des blocs `tool_result`.

Un outil serveur change aussi la conformité. L'exécution de code tourne chez Anthropic, dans un conteneur dont les données sont conservées jusqu'à 30 jours. Elle n'est donc pas compatible avec le Zero Data Retention, et le programmatic tool calling non plus, puisqu'il s'appuie dessus. Les versions récentes de web search et de web fetch s'en servent aussi par défaut : le réglage qui l'évite est dans [la conformité](#/m/conformite). Renvoie l'identifiant du conteneur pour retrouver tes fichiers à la requête suivante. Vérifie aussi la disponibilité sur ta plateforme cloud, car certaines ne proposent pas ces outils.

## Les outils lents et les longues chaînes

**Outil asynchrone.** Une suite de tests dure quatre minutes. En mode normal, Claude attend, et l'utilisateur aussi. Avec les **async tools**, tu réponds tout de suite que l'appel est en cours, et Claude avance sur autre chose.

```seq
title: Outil asynchrone : l'appel reste ouvert et Claude continue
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

Tu déclares aussi l'outil `wait`, que Claude appelle quand il n'a plus rien à faire. Deux conséquences : la boucle ne s'arrête plus à `end_turn` tant qu'un appel est ouvert, et le tool runner (la boucle d'outils fournie par le SDK) ne convient pas. Pour un outil qui répond en quelques secondes, reste au résultat ordinaire.

**Programmatic tool calling.** « Trouve les dépassements de budget parmi 60 employés » demande 60 appels, dont Claude lit chaque résultat pour n'en garder qu'une ligne. Avec le programmatic tool calling, Claude écrit un script qui appelle tes outils dans un conteneur. Les résultats vont au script, pas au contexte. Seule la sortie finale revient à Claude. Tu l'autorises outil par outil, avec le champ `allowed_callers`.

```stack
title: 60 appels : par script, Claude ne lit que la synthèse
caption: Hypothèse : 1 500 tokens par résultat. Le petit segment de la seconde barre est ce qui passe par Claude : le script qu'il écrit et la synthèse qu'il lit.
row "Appels classiques : 90 000 tokens dans le contexte"
seg "60 résultats bruts" 90 danger
row "Par script : environ 1 300 tokens dans le contexte"
seg "" 1.3 claude
seg "résultats lus par le script, hors du contexte" 88.7 ok
```

C'est rentable quand les appels sont nombreux et les résultats intermédiaires jetables. C'est inutile pour deux ou trois petits appels, ou quand chaque étape demande un jugement sur le résultat précédent.

**Tool search.** Avec des centaines d'outils, les définitions noient le contexte et le choix se dégrade. Tool search ne charge que les définitions dont Claude a besoin, au moment où il les cherche. Le seuil et l'arbitrage sont dans [découverte progressive](#/m/decouverte-progressive).

## Le poids des outils dans le contexte

Un agent long meurt rarement d'une question trop longue. Il s'étouffe sous les résultats d'outils : un `kubectl get -o yaml` de 8 000 tokens au tour 3 est relu à tous les tours suivants.

```stack
title: Filtrer dans l'outil libère bien plus de place que raccourcir les définitions
caption: Contexte d'un agent d'exploitation au tour 25, en milliers de tokens. Chiffres illustratifs.
row "Outils qui renvoient tout : 120 000 tokens"
seg "définitions, system" 15 claude "15"
seg "échanges" 15 human "15"
seg "anciens résultats d'outils" 90 danger "90"
row "Outils avec choix des champs et limite : 50 000 tokens"
seg "définitions, system" 15 claude "15"
seg "échanges" 15 human "15"
seg "résultats" 20 data "20"
seg "libéré" 70 plain
```

Identifie ce qui gonfle avant de choisir le mécanisme. Les réglages sont dans [contexte et mémoire](#/m/contexte-memoire).

| Ce qui pose problème | Mécanisme | Effet sur le [cache](#/m/prompt-caching) |
|---|---|---|
| Résultats trop longs | Filtrer dans l'outil, avant l'envoi | Aucun |
| Vieux résultats devenus inutiles | **Context editing** : l'API les efface | Réécrit à partir du point effacé |
| Fenêtre bientôt pleine | **Compaction** : l'historique est remplacé par un résumé | Messages réécrits, détails perdus |
| Savoir à garder entre deux sessions | **Memory tool** : Claude lit et écrit des fichiers | Aucun |
| Catalogue de définitions trop gros | **Tool search** : définitions chargées à la demande | Préservé, elles s'ajoutent à la suite |
| Un mode change en cours de route | Consigne en fin de conversation et refus dans le harness | Préservé |

La dernière ligne mérite une précision. Ajouter, retirer ou retoucher un outil dans `tools` invalide tout le cache. Sur les modèles récents, les blocs `thinking` déjà produits peuvent aussi être rejetés avec un 400. Pour passer en « lecture seule », garde donc `tools` identique, ajoute une consigne `role: "system"` à la fin, et surtout **refuse l'appel dans le harness** avec un `is_error` explicite. Il existe aussi un retrait d'outil déclaré dans un message système (`tool_removal`, en bêta), qui préserve le cache.

## Revoir une liste d'outils au moindre privilège

La question d'examen type montre un agent et ses outils, puis demande la configuration minimale. Prends les outils un par un, dans cet ordre.

```flow
title: Retirer d'abord, réduire ensuite, protéger seulement ce qui reste
dir: TB
node q1 "La tâche a-t-elle\nbesoin de cet outil ?" plain
node ret "Retirer" ok
node q2 "Un accès plus étroit\nsuffit-il ?" plain
node red "Réduire ou remplacer\nlecture seule, champs, périmètre" ok
node q3 "L'effet est-il\nirréversible ?" plain
node gate "Garder avec garde-fous\nplafond, approbation, idempotence" human
node keep "Garder et journaliser" code
q1 -> ret "non"
q1 -> q2 "oui"
q2 -> red "oui"
q2 -> q3 "non"
red -> q3 "ce qui reste"
q3 -> gate "oui"
q3 -> keep "non"
```

::: example Un agent de support, ligne par ligne
La tâche : répondre sur l'état d'une commande et rembourser les petits litiges.

| Outil trouvé | Verdict | Configuration retenue |
|---|---|---|
| `run_sql(query)` | Remplacer | `get_order(order_id)`, filtré sur le client de la session par le code |
| `admin_api(method, path, body)` | Retirer | Aucun besoin dans la tâche |
| `create_refund(customer_id, amount)` | Réduire et protéger | `create_refund(order_id, amount)`, client issu de la session, plafond en code, humain au-delà |
| `get_all_policies()` | Remplacer | `get_policy(topic)`, moins de tokens et moins d'exposition |
:::

Regarde le `customer_id`. Un paramètre que ton code connaît déjà (client, tenant, compte) ne doit **pas** être un argument rempli par Claude. Ton harness l'injecte depuis la session authentifiée. Un paramètre que le modèle ne contrôle pas ne peut pas être détourné par une prompt injection (des instructions hostiles glissées dans un contenu lu par Claude). L'application complète est dans [outils et moindre privilège](#/m/outils-moindre-privilege).

::: case L'agent qui insiste quarante fois
**Situation.** Un agent d'astreinte diagnostique des alertes. Depuis une semaine, une session sur vingt dure 40 tours, coûte quinze fois la moyenne et finit en `model_context_window_exceeded`. Les traces montrent le même appel `query_metrics` répété avec de petites variantes, et toujours le même résultat : `Error: query failed`. L'équipe propose de passer au tier supérieur.

**Ce qu'on élimine.** Le modèle n'est pas en cause : il fait ce qu'on attend devant une erreur sans explication, il essaie autrement. La fenêtre pleine est un effet de l'accumulation, donc une fenêtre plus grande ne ferait que retarder la fin.

**Cause racine.** Depuis une mise à jour, le backend de métriques refuse les plages de plus de 7 jours. L'outil avale ce détail et renvoie un message générique. Claude ne peut pas deviner la contrainte.

**Décision.** Trois changements, dans cet ordre. L'outil renvoie `is_error: true` avec « Plage maximale : 7 jours. Demandé : 30 jours ». La contrainte entre dans la description et le schéma. Le harness borne les tours et coupe après trois échecs identiques, avec escalade à l'astreinte.

**Ce qu'on n'a pas fait.** Ajouter « ne répète pas une requête en échec » dans le prompt aurait masqué le symptôme : l'agent aurait abandonné le diagnostic au lieu de réussir sa requête. Changer de tier aurait payé plus cher la même impasse.
:::

## Pièges d'examen

- **« Ajouter une consigne au prompt »** pour interdire une action est presque toujours battu par « retirer l'outil » ou « refuser dans le harness ».
- **`strict: true` présenté comme une sécurité.** Il contraint la forme, pas l'autorisation ni l'intention.
- **« Lancer tous les outils en parallèle »** est faux pour des écritures dépendantes.
- **Augmenter le nombre de tours** quand l'agent tourne en rond traite le symptôme. Regarde d'abord ce que l'outil lui répond.
- **Un outil générique (`run_sql`, `http_request`)** paraît flexible. En production, il empêche de filtrer, d'approuver et d'auditer par action.
- **« Compacter l'historique »** ne réduit pas les définitions d'outils, et **tool search** ne réduit pas les résultats. Repère d'abord le poste qui pèse.
- **Retirer un outil de `tools` au tour 30** casse le cache. Le refus côté harness donne la garantie sans ce coût.

## Fiche de révision

| À savoir | Valeur ou règle |
|---|---|
| Qui exécute | Ton code, sauf les outils serveur |
| Continuer la boucle | `tool_use`, `pause_turn` |
| Ne rien exécuter | `max_tokens`, `refusal`, `schema_enforcement_failed` |
| Résultats | Un seul message `user`, `tool_result` avant le texte, tous les ID couverts |
| Description | Quand appeler, quand ne pas appeler, ce qui revient |
| Valeurs renvoyées | AAAA-MM-JJ, fuseau, devise, unité. Ambiguïté de ton outil : corrige l'outil, pas la consigne |
| Erreur | `is_error: true` avec un texte qui permet de corriger |
| `strict: true` | Forme des arguments si `stop_reason` vaut `tool_use`, pas leur légitimité |
| Outil forcé | Refusé (400) par Fable 5.1 et 5.2, Opus 5.5 et 5.6, Sonnet 5.5 et 5.6. Accepté par Haiku 5.5 et par Fable 5, Opus 5 et Sonnet 5 |
| Parallèle | Lectures indépendantes oui, écritures liées non |
| Async tools | `status: "running"`, outil `wait`, boucle écrite à la main |
| Programmatic tool calling | Beaucoup d'appels, résultats intermédiaires jetables |
| Paramètre connu du code | Injecté par le harness, jamais rempli par Claude |
| Revue d'outils | Retirer, réduire ou remplacer, puis protéger l'irréversible |
| Contexte qui gonfle | Filtrer dans l'outil, puis context editing, compaction, memory tool ou tool search selon la cause |
| Bornes | Tours, échecs identiques, budget : dans le harness |

**Le réflexe** : avant d'améliorer un outil, demande si l'agent en a besoin. Avant d'accuser le modèle, lis ce que l'outil lui a répondu.
