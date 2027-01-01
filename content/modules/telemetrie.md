---
id: telemetrie
title: Télémétrie et instrumentation
summary: Rendre chaque décision d'un agent reconstituable après coup, sans copier les données des utilisateurs dans ton outil d'observabilité.
intro: "La télémétrie, ce sont les traces que ton système enregistre : elles permettent de comprendre après coup ce qu'un agent a fait, et pourquoi."
minutes: 40
objectives: [D3.1, A3.4]
sources:
  - title: OpenTelemetry tracing for the Claude API (Claude Docs)
    url: https://platform.claude.com/docs/en/manage-claude/opentelemetry
  - title: Usage and Cost Analytics API (Claude Docs)
    url: https://platform.claude.com/docs/en/manage-claude/usage-cost-analytics-api
  - title: Cache diagnostics (Claude Docs)
    url: https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics
  - title: Thinking (Claude Docs)
    url: https://platform.claude.com/docs/en/build-with-claude/thinking
  - title: Observability with OpenTelemetry (Agent SDK)
    url: https://code.claude.com/docs/en/agent-sdk/observability
  - title: Monitoring (Claude Code)
    url: https://code.claude.com/docs/en/monitoring-usage
  - title: API and data retention (Claude Docs)
    url: https://platform.claude.com/docs/en/manage-claude/api-and-data-retention
  - title: Semantic conventions for generative AI (OpenTelemetry)
    url: https://github.com/open-telemetry/semantic-conventions-genai
---

## En une minute

- Une trace d'agent suit une **tâche**, pas une requête HTTP. Chaque étape y est un **span**. Le span racine est la tâche, et ses enfants sont les appels au modèle et les outils.
- Deux sources se complètent. Le **SDK** d'Anthropic trace ce qui se passe chez toi. L'**API** trace ce qui se passe de son côté, par exemple les server tools (les outils qu'elle exécute elle-même) et les sessions Managed Agents.
- L'en-tête `traceparent` relie les spans d'une même tâche. S'il se perd en route, le subagent ouvre une trace orpheline (*orphan trace*), sans lien avec la tâche.
- Compte chaque token **une seule fois** : dans les spans, l'entrée inclut déjà le cache.
- Par défaut, n'exporte que des **métadonnées**. Le contenu des échanges s'active volontairement, avec un masquage, un accès restreint et une conservation courte.
- La zero data retention (ZDR) d'Anthropic ne couvre pas ton backend d'observabilité, l'outil qui stocke et affiche tes traces.

## Ce que ton APM ne voit pas

Un agent de support répond à un client en 14 secondes. Ton APM (*application performance monitoring*, la supervision de tes applications) affiche des appels sortants vers l'API, tous avec un statut 200. Pourtant l'agent a cherché trois fois le mauvais numéro de commande. Un outil a renvoyé une erreur, que Claude a contournée. Et la réponse finale invente une date de livraison.

Dans un microservice, le chemin est écrit dans le code : une trace te dit où le temps est passé. Dans un agent, **c'est le modèle qui choisit le chemin**, différent à chaque exécution. La trace doit donc répondre à d'autres questions :

- Quel outil Claude a-t-il choisi, avec quels arguments, et qu'a-t-il reçu ?
- Pourquoi la boucle s'est-elle arrêtée : réponse finie, limite de tokens, refusal, nombre maximal de tours ?
- Quels documents Claude avait-il reçus quand il a affirmé quelque chose ?
- Quelle version du prompt, des outils et du modèle était en service ?

## Anatomie d'une trace d'agent

```flow
title: Une tâche, une trace : le subagent est une branche, pas une trace à part
caption: Arbre simplifié. Chaque boîte est un span, et chaque flèche va d'un parent vers un enfant. Les numéros donnent l'ordre dans le temps. En rose, les appels au modèle. En violet, les outils.
dir: TB
node root "Tâche « remboursement »\nid de tâche, version du prompt" code
node m1 "1. Appel modèle\ntokens, stop_reason" claude
node t1 "2. Outil get_order\ndurée, erreur, taille du résultat" data
node sub "3. Outil « déléguer »\nlance le subagent" data
node m2 "4. Appel modèle\nréponse finale" claude
node sm "3a. Appel modèle\ndu subagent" claude
node st "3b. Outil search_policy\nid des documents" data
root -> m1
root -> t1
root -> sub
root -> m2
sub -> sm
sub -> st
```

Quatre familles de spans couvrent l'essentiel.

| Span | Attributs à poser | Question à laquelle ils répondent |
|---|---|---|
| Tâche | id de tâche et de conversation, tenant (l'entreprise cliente, sous un id opaque), version du prompt et des outils, issue finale | Quels clients sont touchés, et depuis quel déploiement ? |
| Appel modèle | modèle demandé **et** modèle qui a répondu, `stop_reason`, effort, tokens par type, `request_id`, numéro de tour | La réponse est-elle normale, coupée, refusée (refusal), ou écrite par un autre modèle (fallback) ? |
| Outil | nom, id d'appel, durée, succès, type d'erreur, taille du résultat | L'outil a-t-il échoué, ou Claude a-t-il mal lu un bon résultat ? |
| Recherche de documents (*retrieval*) | id et version des documents, scores, nombre de résultats | La bonne source était-elle disponible ? |

Deux oublis coûtent cher. Sans le `stop_reason`, une réponse coupée par `max_tokens` ressemble à une réponse complète. Sans la **taille du résultat d'outil**, tu ne vois pas un résultat vide ou tronqué, renvoyé avec un statut de succès, et Claude peut alors inventer ce qui manque.

### Les conventions sémantiques GenAI

OpenTelemetry définit un vocabulaire commun (*semantic conventions*), préfixé `gen_ai.`. Les SDK d'Anthropic et l'API l'utilisent. Un backend qui prend en charge ces conventions lit donc leurs spans sans table de correspondance.

| Attribut | Sens |
|---|---|
| `gen_ai.operation.name` | Type d'opération, par exemple `chat`, `invoke_agent`, `execute_tool` ou `retrieval` |
| `gen_ai.request.model`, `gen_ai.response.model` | Modèle demandé, modèle qui a répondu |
| `gen_ai.conversation.id` | Relie les appels d'une même conversation. Avec l'API Messages, tu fournis toi-même cet identifiant, par l'option `conversation_id` du SDK |
| `gen_ai.tool.name`, `gen_ai.tool.call.id` | Outil et appel précis |
| `gen_ai.usage.input_tokens`, `gen_ai.usage.output_tokens` | Tokens, cache **inclus** dans l'entrée |
| `gen_ai.usage.cache_read.input_tokens`, `gen_ai.usage.cache_write.input_tokens` | Part de l'entrée lue ou écrite dans le cache |
| `anthropic.message.stop_reason`, `anthropic.message.stop_details.category` | Raison de l'arrêt, et catégorie s'il s'agit d'un refusal. Ce préfixe est propre à Anthropic |
| `gen_ai.input.messages`, `gen_ai.output.messages` | Contenu des échanges, à activer toi-même (*opt-in*) |

Ces conventions ne sont pas encore stables. Ainsi, `gen_ai.usage.cache_write.input_tokens` a remplacé `gen_ai.usage.cache_creation.input_tokens`. Un tableau de bord qui cherche l'ancien nom affiche zéro écriture, sans erreur. Figer la version de ton SDK ne suffit pas, car l'API choisit elle-même les noms de ses attributs. Normalise-les dans ton collecteur (*collector*), le relais OpenTelemetry qui reçoit les spans et les transmet au backend.

## Deux points d'observation

Ni le SDK ni l'API ne voient tout.

| Ce que tu veux voir | Traces du SDK | Traces de l'API |
|---|---|---|
| Requête Messages, tokens | oui | oui |
| Chaque passage du modèle à l'intérieur d'une requête | non | oui |
| Server tools et outils du MCP connector | non | oui |
| Travail de l'agent dans une session Managed Agents | non | oui |
| Tes propres outils, lancés par le tool runner (la boucle d'outils du SDK) | oui | non |
| Appels faits sans le SDK d'Anthropic | non | oui |
| Appels passés par Bedrock, Foundry ou Google Cloud géré par Google (l'ancien Vertex AI) | oui | non |

Les traces de l'API existent sur l'API Claude, sur Claude Platform on AWS et sur Google Cloud géré par Anthropic. Les traces du SDK s'activent dans ton code. Pour celles de l'API, un administrateur ajoute une **destination** : l'adresse où l'API envoie ses spans, par OTLP (*OpenTelemetry Protocol*). Si les deux sont actives, une même requête produit deux spans du même nom, `anthropic.messages.create`, reliés par `traceparent`.

```stack
title: Une seule requête donne deux spans du même nom, donc des tokens à ne compter qu'une fois
caption: Les 14 premières secondes d'une tâche. En turquoise, les spans de ton processus. En rose, ceux de l'API. CLIENT est le côté qui appelle, SERVER celui qui répond.
row "Ton span de tâche, encore ouvert"
seg "14 s" 14 code
row "SDK : messages.create, CLIENT"
seg "10 s" 10 code
seg "" 4 plain
row "API : messages.create, SERVER"
seg "" 0.4 plain
seg "9,2 s" 9.2 claude
seg "" 4.4 plain
row "API : premier passage du modèle"
seg "" 0.4 plain
seg "3 s" 3 claude
seg "" 10.6 plain
row "API : server tool, recherche web"
seg "" 3.4 plain
seg "2,2 s" 2.2 claude
seg "" 8.4 plain
row "API : second passage du modèle"
seg "" 5.6 plain
seg "4 s" 4 claude
seg "" 4.4 plain
row "Ton outil, exécuté chez toi"
seg "" 10 plain
seg "4 s" 4 code
```

```python
from anthropic import Anthropic
from opentelemetry import trace
from opentelemetry.trace import StatusCode

tracer = trace.get_tracer("agent-support")
client = Anthropic()   # émet un span par requête dès qu'un tracer provider est enregistré

def run_task(task_id, messages):
    with tracer.start_as_current_span("invoke_agent support") as task:
        task.set_attribute("gen_ai.operation.name", "invoke_agent")
        task.set_attribute("app.task.id", task_id)
        task.set_attribute("app.prompt.version", PROMPT_VERSION)
        for turn in range(MAX_TURNS):
            r = client.messages.create(model=MODEL, max_tokens=16000,
                                       tools=TOOLS, messages=messages)
            messages.append({"role": "assistant", "content": r.content})
            if r.stop_reason == "pause_turn":
                continue   # un server tool n'a pas fini : relance la requête
            if r.stop_reason != "tool_use":
                task.set_attribute("app.outcome", r.stop_reason)  # end_turn, refusal, max_tokens…
                return r
            results = []
            for b in (b for b in r.content if b.type == "tool_use"):
                with tracer.start_as_current_span(f"execute_tool {b.name}") as s:
                    s.set_attribute("gen_ai.operation.name", "execute_tool")  # exigé par la convention
                    s.set_attribute("gen_ai.tool.name", b.name)
                    s.set_attribute("gen_ai.tool.call.id", b.id)
                    text, is_error = run_tool(b.name, b.input)
                    s.set_attribute("app.tool.result_chars", len(text))  # la taille, pas le texte
                    if is_error:
                        s.set_attribute("error.type", "tool_error")
                        s.set_status(StatusCode.ERROR)
                    results.append({"type": "tool_result", "tool_use_id": b.id,
                                    "content": text, "is_error": is_error})
            messages.append({"role": "user", "content": results})
        task.set_attribute("app.outcome", "turn_budget_exhausted")
```

La dernière ligne note que la boucle a épuisé son nombre de tours. Sans elle, aucun tableau de bord ne compte ces tâches abandonnées.

### Vider les tampons avant la fin du processus

Le `BatchSpanProcessor` d'OpenTelemetry garde les spans terminés dans un tampon (*buffer*, une zone d'attente en mémoire) et les envoie par lots : par défaut, toutes les 5 secondes, ou dès que 512 spans attendent. Si le processus disparaît entre deux envois, les derniers spans sont perdus **sans aucune erreur**. Vide donc le tampon (*flush*) avant de sortir. Dans le tableau, `provider` est ton *tracer provider*, l'objet d'OpenTelemetry qui crée les spans et les envoie.

| Où tourne ton code | Ce que tu fais |
|---|---|
| Job court, étape de CI | Appelle `provider.shutdown()` une seule fois, à la toute fin. En Python, OpenTelemetry le fait seul quand le programme se termine normalement |
| Pod que Kubernetes arrête | Intercepte `SIGTERM`, ferme les spans ouverts, puis appelle `shutdown()`. Tu as 30 secondes par défaut avant `SIGKILL`, qu'on ne peut pas intercepter |
| Fonction *serverless*, comme AWS Lambda | Appelle `provider.force_flush()` à la fin de **chaque** appel, car l'environnement est gelé ensuite. N'appelle pas `shutdown()` : l'appel suivant peut réutiliser le même provider |

```python
import signal, sys

# Sans cette ligne, le pod s'arrête sans que Python vide le tampon.
# sys.exit() ferme les spans que le thread principal a ouverts avec « with »,
# puis OpenTelemetry appelle shutdown() à la sortie du programme.
signal.signal(signal.SIGTERM, lambda *_: sys.exit(143))
```

`force_flush()` n'envoie que les spans **terminés**. Appelé à l'intérieur du span de tâche, il envoie les enfants et oublie la racine. Ferme donc le span de tâche avant de vider le tampon.

## Propager le contexte jusqu'aux subagents

Un orchestrateur lance trois subagents en parallèle. Si le contexte de trace (*trace context*, l'identifiant de la trace et du span parent) ne les suit pas, tu obtiens quatre traces sans lien, et l'erreur du troisième subagent n'est rattachée à rien. Le contexte se perd aux **frontières** : chaque fois que le travail passe d'un processus, d'un thread ou d'un service à un autre.

```seq
title: Le contexte se perd à la première frontière qui l'oublie
caption: Chaque flèche entre deux colonnes franchit une frontière. Le champ traceparent y transporte l'identifiant de la trace.
actor o "Orchestrateur" code
actor q "File de messages" data
actor w "Subagent" code
actor a "API Claude" claude
o -> o "ouvre le span de tâche"
o -> q "message + traceparent"
q -> w "message + traceparent"
w -> w "reprend le contexte"
w -> a "requête + traceparent"
a --> w "réponse, même trace"
note q,w "message sans traceparent : le subagent ouvre une trace orpheline" danger
```

| Frontière | Ce qui casse le contexte | Ce qu'il faut faire |
|---|---|---|
| Threads | Sans instrumentation, un pool de threads Python ou Java ne transmet pas le contexte courant | Copie le contexte, et lance la fonction avec cette copie |
| File de messages | Un message n'a pas d'en-têtes HTTP, et sans instrumentation rien n'y écrit le contexte | Mets `traceparent` dans les métadonnées du message, et relis-le à l'arrivée |
| Traitement différé, ou réunion de plusieurs branches (*fan-in*) | Le parent est déjà terminé, ou il y en a plusieurs | Relie les spans par un **span link**, un lien sans parenté |
| Appel HTTP vers l'API | Un client maison sans instrumentation n'ajoute pas l'en-tête. Le SDK d'Anthropic l'ajoute, mais avec le propagateur (*propagator*, le composant qui écrit le contexte) de ton application | Client maison : injecte `traceparent` toi-même. SDK : vérifie qu'un propagateur W3C est enregistré. Python en a un par défaut. En Go, c'est à toi de l'enregistrer |
| Agent SDK | Rien, si un span est actif : l'Agent SDK transmet le contexte au processus qu'il lance | Appelle `query()` depuis un span actif |

Deux détails propres à Claude :

- **Le drapeau d'échantillonnage compte.** Échantillonner (*sampling*), c'est ne garder qu'une partie des traces. Ton application note sa décision dans `traceparent`, par le drapeau `sampled`. S'il est à zéro, l'API n'émet aucun span pour cette requête. Si tu ne gardes que 10 % des traces, tirées au sort dès le départ (*head sampling*), tu perds donc aussi 90 % des spans de l'API. Pour garder tous les échecs, émets tout et trie dans le collecteur, une fois la trace finie (*tail sampling*). Les spans de l'API doivent alors arriver dans ce même collecteur.
- **Une session Managed Agents peut s'étaler sur plusieurs traces**, car une requête tardive peut ouvrir une nouvelle racine. Regroupe par `anthropic.session.id` pour toute la session, ou par `gen_ai.conversation.id` pour le fil d'un seul agent.

**Session longue, traces courtes.** Quand une conversation dure plusieurs jours, ne garde pas un span racine ouvert jusqu'à la fin. Un span n'est exporté qu'à sa fermeture : la racine manquerait dans ton outil pendant toute la session, et un pod redémarré la perdrait. Fais **une trace par demande de l'utilisateur**, fermée quand la réponse part. Pose le même identifiant de session sur chaque racine : un filtre sur cet identifiant reconstitue la session.

## Tokens, coût et cache

### Compter une seule fois

La consommation de tokens est répétée à plusieurs niveaux de l'arbre des spans, et une requête peut avoir un span du SDK **et** un span de l'API. Surtout, la convention OpenTelemetry et l'API ne définissent pas l'entrée de la même façon.

::: trap Deux définitions de « input tokens »
Dans la réponse de l'API Messages, `usage.input_tokens` **exclut** le cache. Dans les spans, `gen_ai.usage.input_tokens` **inclut** les lectures et les écritures de cache. Additionner les attributs de cache à cette valeur les compte deux fois.
:::

Prends une requête de 10 000 tokens, dont 9 000 lus depuis le cache. L'API renvoie `input_tokens` = 1 000 et `cache_read_input_tokens` = 9 000. Le span porte `gen_ai.usage.input_tokens` = 10 000.

```stack
title: Deux doubles comptages multiplient les tokens d'entrée affichés par presque quatre
caption: Tokens d'entrée de la même requête, vus par trois tableaux de bord. En rouge, les tokens comptés en trop : les lectures de cache, puis tout le total une seconde fois.
row "Calcul juste, l'entrée du span seule : 10 000"
seg "10 000" 10 ok
seg "" 28 plain
row "Lectures de cache ajoutées : 19 000"
seg "10 000" 10 ok
seg "+ 9 000" 9 danger
seg "" 19 plain
row "Puis spans du SDK et de l'API additionnés : 38 000"
seg "10 000" 10 ok
seg "+ 9 000" 9 danger
seg "+ 19 000" 19 danger
```

La règle tient en trois points :

- **Prends une seule source** par requête : les spans de l'API s'ils existent, sinon ceux du SDK.
- **Compte un seul niveau** de l'arbre. Côté SDK, c'est `anthropic.messages.create`. Côté API, ce sont `anthropic.model_request` (un passage du modèle) et `anthropic.session.outcome_evaluation` (l'évaluation du résultat d'une session Managed Agents). Les autres spans de l'API répètent ces tokens : ignore-les.
- **Élimine les doublons** par identifiant de trace et de span, car une destination peut recevoir deux fois le même span.

La compaction, qui résume un historique trop long, consomme aussi des tokens. Côté API, elle a ses propres spans `anthropic.model_request`, donc la règle la compte déjà. Côté SDK, ajoute les attributs `anthropic.usage.compaction.*`, absents de `gen_ai.usage.*`. Si tu les oublies, tu sous-estimes les longues conversations.

Pour estimer le coût des tokens, repars de cinq compteurs, chacun à son tarif :

- les tokens d'entrée hors cache (*uncached input*) ;
- les écritures de cache à 5 minutes, à 1,25 fois le prix d'entrée ;
- les écritures de cache à 1 heure, à 2 fois le prix d'entrée ;
- les lectures de cache, au dixième du prix d'entrée ou moins ;
- la sortie.

Les tokens de thinking sont facturés comme de la sortie, même quand tu ne les vois pas. Certains server tools, comme la recherche web, ont en plus leur propre prix.

Ce calcul reste une estimation : les spans sont livrés sans garantie (*best effort*) et peuvent se perdre. Pour la **facturation** ou la recherche d'une clé volée, sers-toi de la **Usage and Cost Analytics API**, encore en bêta. Elle compte aussi les requêtes sans span, et peut grouper les chiffres par clé. Ses données arrivent en général en moins de 4 heures. Sur Bedrock, Foundry ou Google Cloud géré par Google, pars de la facture du cloud.

### Métrique ou span

Tu connais le piège de la cardinalité (*cardinality*) dans Prometheus : trop de valeurs de labels, donc trop de séries.

| Besoin | Où le mettre |
|---|---|
| Coût par modèle, par fonctionnalité, par version de prompt | Un label de métrique, car il prend peu de valeurs |
| Coût par tenant | Un label, si les tenants sont peu nombreux. Sinon, des événements que tu additionnes ensuite |
| Coût par conversation ou par utilisateur | Un attribut de span ou d'événement, jamais un label |
| Lien entre un pic et un cas concret | Un exemplar : un identifiant de trace attaché à un point de la métrique |

Ce qui compte est le **produit** des labels, car chaque combinaison de valeurs crée une série. Une chaîne de 400 hôtels suit son coût par hôtel, pour 3 modèles et 5 fonctionnalités : 400 × 3 × 5 = 6 000 séries, c'est tenable. Avec 20 versions de prompt en plus, le même compteur passe à 120 000 séries. Un label « numéro de réservation », lui, grossit sans fin. Au-delà d'une centaine de combinaisons, la documentation de Prometheus conseille de chercher une autre solution. Ce n'est pas une limite technique : ce seuil te dit quand faire le calcul.

### Diagnostics de cache

Quand `cache_read_input_tokens` tombe à zéro, tu sais **que** le cache est perdu, pas **pourquoi**. L'objet `diagnostics` (*cache diagnostics*) compare ta requête à la précédente et nomme leur première différence. Envoie-le à **chaque** tour, avec `previous_message_id` à `null` au premier, puis l'`id` de la réponse précédente. Pour cette comparaison, l'API garde seulement une empreinte de ta requête (hashes et estimations de tokens), pas ton texte.

| `cache_miss_reason.type` | Cause typique |
|---|---|
| `model_changed` | Un routeur, un test A/B ou un fallback a choisi un autre modèle |
| `tools_changed` | Un outil a été ajouté ou retiré, ou bien l'ordre des outils ou des clés de leur schéma varie d'une requête à l'autre |
| `system_changed` | Une date ou un identifiant est injecté dans le system prompt |
| `messages_changed` | L'historique a été tronqué ou réécrit |
| `previous_message_not_found` | L'empreinte précédente n'existe pas : `diagnostics` oublié au tour d'avant, autre workspace, ou trop de temps écoulé |
| `unavailable` | Pas de diagnostic. Vérifie quand même `tool_choice`, `thinking`, `output_config` et les en-têtes bêta : un changement de l'un d'eux donne aussi cette valeur |

Lis toujours ce résultat à côté de `usage`. Trois réponses ne signalent aucune différence, mais n'ont pas le même sens :

- **`null` au premier tour** est normal : il n'y a rien à comparer.
- **`null` aux tours suivants, avec zéro lecture**, veut dire que le début de ta requête n'a pas changé, mais que sa copie en cache a **expiré**, ou qu'il est trop court pour le cache.
- **`{"cache_miss_reason": null}`** veut dire que la comparaison n'était pas finie. Ne conclus rien et regarde le tour suivant.

Cet objet existe dans l'API Messages, sur l'API Claude et sur Google Cloud géré par Anthropic. Les autres plateformes et Managed Agents ne l'ont pas. Le remède à chaque cause est dans [le prompt caching](#/m/prompt-caching).

## Tracer l'ancrage et le raisonnement

### L'ancrage

L'ancrage (*grounding*) relie chaque affirmation de la réponse à un document fourni. Un client conteste une réponse : « votre assistant m'a promis 60 jours de retour ». Pour trancher, il te faut les passages que Claude **a reçus** ce jour-là, pas ce que l'index contient aujourd'hui. Enregistre donc la requête de recherche, les identifiants des passages avec leur **version ou leur hash**, leurs scores, la liste des passages gardés par le reranking (le second tri), et les citations de la réponse. La requête de recherche reprend souvent les mots du client : dans ce cas, masque-la comme le reste du contenu.

```flow
title: L'identifiant du bon passage dit où l'ancrage a cassé
caption: On suit l'identifiant (id) du passage qui contient la bonne réponse. Trait plein : il est encore là. Pointillés : il a disparu, et l'étape fautive est au bout.
dir: TB
node a "Passages trouvés\nid, version, score" data
node b "Passages gardés\nid après reranking" data
node c "Réponse\nid cités" claude
node fa "Erreur de recherche" danger
node fb "Erreur de reranking" danger
node fc "Erreur de génération" danger
a -> b
b -> c
a --> fa "id absent"
b --> fb "id éliminé"
c --> fc "id reçu, non cité"
```

La méthode complète est dans [le diagnostic](#/m/diagnostic).

### Le raisonnement

Le raisonnement de Claude (*thinking*) ne revient jamais en clair. Un bloc `thinking` contient au mieux un **résumé**. Depuis Opus 4.7, son texte est même vide par défaut. Son champ `signature` contient le raisonnement complet, chiffré : renvoie-le tel quel au tour suivant, pour que Claude puisse le relire.

| Ce que tu fais | Ce que tu obtiens |
|---|---|
| Tu ne règles pas `display` | Sur un modèle récent, un bloc vide avec sa signature, et des tokens facturés |
| Tu règles `display: "summarized"` | Un résumé lisible, parfois absent, au même prix |
| Tu demandes à Claude d'écrire tout son raisonnement dans la réponse | Sur un modèle récent, un risque de refusal de catégorie `reasoning_extraction` |
| Tu demandes une courte justification avec les sources utilisées | Un texte utile à l'utilisateur, mais écrit après coup |

::: key
Un résumé de thinking est un **indice** pour orienter une enquête. Construis ta piste d'audit (*audit trail*) sur des faits observables : les tool calls, leurs résultats et les documents fournis.
:::

## Événements structurés

Un span décrit une durée. Un événement (*structured event*) décrit un fait daté qu'on veut compter et filtrer : un refusal, une décision de permission, un résultat d'évaluation, un clic sur « réponse inutile ». Donne-lui un nom stable, le `trace_id`, et des champs typés.

```json
{
  "event": "agent.tool_decision",
  "trace_id": "4bf92f3577b34da6a3ce929d0e0e4736",
  "tool_name": "refund_order",
  "decision": "reject",
  "decided_by": "policy_hook",
  "reason_code": "amount_above_limit",
  "prompt_version": "support-41",
  "tenant_id": "t_8841"
}
```

Choisis le `reason_code`, le motif de la décision, dans une liste fermée. Un texte libre comme « montant trop élevé pour ce client » ne se compte pas, et finit souvent par contenir une donnée personnelle.

## Capturer le contenu sans créer une fuite

Le contenu des prompts est ce qui aide le plus à déboguer, et ce qui expose le plus de données. OpenTelemetry recommande de ne pas le capturer par défaut, et décrit trois niveaux.

```flow
title: Le contenu prend un autre chemin que les métadonnées
caption: Le backend, ouvert à beaucoup de monde, ne garde qu'une référence vers le contenu, en pointillés. En vert, le contenu : masqué, puis gardé à part, peu de temps.
dir: TB
node app "Application" code
node col "Collecteur\nretire tout contenu oublié" code
node red "Masquage\ndonnées personnelles et secrets retirés" ok
node obs "Backend d'observabilité\nmétadonnées, accès large" data
node store "Coffre de contenu\nchiffré, 7 jours, accès restreint" ok
app -> col "métadonnées"
app -> red "échantillon de contenu"
col -> obs
red -> store
obs --> store "référence"
```

1. **Métadonnées seules**, par défaut. Les durées, les tokens, les statuts et les noms d'outils suffisent à la majorité des alertes.
2. **Contenu dans les spans.** C'est acceptable en préproduction, avec des données de test.
3. **Contenu dans un stockage séparé**, avec une simple référence dans le span. C'est le choix de production, car ce stockage a ses propres droits d'accès, son chiffrement et sa durée de conservation.

Fais le masquage (*redaction*) des données personnelles (PII) et des secrets le plus tôt possible, dans ton processus. Dans un collecteur distant, il est trop tard : le texte brut a déjà circulé sur le réseau et dans les tampons. Un collecteur qui supprime les attributs de contenu, comme `gen_ai.input.messages`, reste utile comme deuxième barrière, au cas où une équipe activerait le contenu par erreur.

::: trap « On est en ZDR, donc on peut tout logger »
La zero data retention limite ce qu'**Anthropic** conserve. Cet engagement d'Anthropic ne couvre pas les services tiers (*third-party integrations*) à qui tu envoies toi-même des traces, comme un outil d'observabilité hébergé : chacun garde tes données selon son propre contrat. Dès que tu exportes les prompts, tu recrées donc la rétention que l'accord voulait éviter.
:::

Sans garder le contenu, tu peux encore mesurer sa longueur, sa langue, un hash salé pour repérer les doublons, ou un score d'évaluation calculé avant de jeter le texte. Désigne toujours l'utilisateur par un identifiant opaque, jamais par une adresse e-mail. Les obligations légales sont dans [la conformité](#/m/conformite).

## Claude Code et l'Agent SDK

L'Agent SDK lance Claude Code comme sous-processus. C'est ce processus qui exporte les données, et tu le règles par des variables d'environnement. L'export OpenTelemetry est éteint tant que tu n'as pas posé `CLAUDE_CODE_ENABLE_TELEMETRY=1` **et** choisi un exporteur (*exporter*, le composant qui envoie les données) pour au moins un des trois signaux.

| Signal | Contenu | Activation |
|---|---|---|
| Métriques | Tokens, coût estimé, sessions, décisions sur les outils d'édition | `OTEL_METRICS_EXPORTER` |
| Événements (logs) | Prompt soumis, requête API, erreur, refusal, résultat et décision d'outil | `OTEL_LOGS_EXPORTER` |
| Traces (bêta) | Spans `claude_code.interaction`, `claude_code.llm_request`, `claude_code.tool` | `OTEL_TRACES_EXPORTER` et `CLAUDE_CODE_ENHANCED_TELEMETRY_BETA=1` |

Attention au comptage : ici, `input_tokens` **exclut** le cache, à l'inverse des spans de l'API Claude. L'entrée totale vaut `input_tokens` + `cache_read_tokens` + `cache_creation_tokens`.

Les spans d'un subagent se rangent sous le span de l'outil qui l'a lancé. Le span `claude_code.tool` a deux enfants : `claude_code.tool.blocked_on_user`, l'attente de la décision de permission, et `claude_code.tool.execution`, l'exécution elle-même. Tu sépares ainsi un outil lent d'une approbation humaine qui tarde.

Le contenu s'ajoute par des variables `OTEL_LOG_*`, toutes éteintes au départ. Elles ne sont **pas indépendantes** :

- `OTEL_LOG_USER_PROMPTS` exporte le texte des prompts, **et aussi les réponses de Claude**, sauf si tu poses `OTEL_LOG_ASSISTANT_RESPONSES=0`.
- `OTEL_LOG_TOOL_DETAILS` exporte les commandes, les arguments d'outils et, dans les événements, les noms des outils MCP. Un argument peut contenir un secret.
- `OTEL_LOG_TOOL_CONTENT` ajoute les sorties d'outils aux spans. Elle n'a donc d'effet que si les traces sont actives.
- `OTEL_LOG_RAW_API_BODIES` exporte le corps des requêtes et des réponses, historique compris, mais sans le thinking. Cette variable peut donc révéler tout ce que les autres révèlent.

**Pour un audit de sécurité**, l'événement `tool_decision` dit si un appel a été accepté ou refusé, et ce qui a tranché : la configuration, un hook ou l'utilisateur. Il a deux limites : il ne nomme pas la règle de permission qui a refusé, et la plupart des lectures ou écritures de fichiers bloquées par une règle d'interdiction n'en produisent aucun. Pour une piste plus complète, ajoute un hook `PreToolUse`, qui s'exécute même quand l'appel est ensuite refusé, et garde les logs du système cible (voir [l'identité et les secrets](#/m/identite-secrets)).

Cinq pièges d'exploitation :

- L'échec d'export est **silencieux** : l'agent continue et la télémétrie est perdue. Déclenche une alerte quand les données cessent d'arriver. Pour chercher la cause, `CLAUDE_CODE_OTEL_DIAG_STDERR=1` affiche les erreurs d'export.
- N'utilise pas l'exporteur `console` à travers l'Agent SDK : il écrit sur la sortie standard, qui sert de canal de messages.
- Un conteneur tué avant la fin perd le dernier lot. Ici, le tampon appartient au sous-processus : tu ne peux pas appeler `force_flush()` dessus. Réduis les intervalles d'export pour les tâches courtes.
- Par défaut, les attributs d'identité désignent la clé de ton service. Pour une piste par utilisateur final, ajoute `enduser.id` et `tenant.id` dans `OTEL_RESOURCE_ATTRIBUTES` à chaque appel.
- Les attributs de `OTEL_RESOURCE_ATTRIBUTES` deviennent aussi, par défaut, des labels sur chaque métrique. Avec beaucoup d'utilisateurs, la cardinalité explose. Pose alors `OTEL_METRICS_INCLUDE_RESOURCE_ATTRIBUTES=false` : l'export garde l'identité, mais n'en fait plus un label.

::: case Le subagent invisible
**Situation.** Une plateforme de recherche juridique lance un orchestrateur et quatre subagents, chacun dans un worker alimenté par une file de messages. Depuis deux semaines, une réponse sur vingt omet la jurisprudence. Toutes les requêtes API renvoient 200, et la latence est normale. Le client interdit de stocker le texte des dossiers.

**Ce qu'on élimine.** Activer la capture complète montrerait tout, mais violerait la contrainte. Ajouter des consignes au prompt de l'orchestrateur corrigerait une cause supposée. Garder plus longtemps les logs HTTP n'apporte rien : ils disent 200.

**Ce qu'on constate.** Les traces des subagents existent, sans parent. Personne ne peut dire quel subagent manquait à quelle réponse. Celui de la jurisprudence finit en `max_tokens` dans 5 % des cas, mais ce chiffre n'était relié à aucune tâche.

**Décision.** Mettre `traceparent` dans les métadonnées de chaque message, pour que les subagents rejoignent la trace de la tâche. Poser sur chaque span de subagent son `stop_reason`, ainsi que le nombre et les identifiants des jugements trouvés. Sur le span de synthèse, noter combien de subagents ont rendu un résultat complet. Ce ne sont que des métadonnées.

**Résultat.** Dans chaque réponse incomplète, un subagent a fini en `max_tokens` et l'orchestrateur a rédigé la synthèse quand même.

**Ce qu'on n'a pas fait.** On n'a pas demandé à Claude pourquoi il manquait des jugements : il ne pouvait pas le savoir.
:::

## Pièges d'examen

- **« Capturer tous les prompts et toutes les réponses »** est faux dès que l'énoncé pose une contrainte de confidentialité. Cherche l'option qui trace des métadonnées, des identifiants de documents et des codes de raison.
- **« La ZDR nous protège »** confond la rétention d'Anthropic avec celle de tes propres outils.
- **« Journaliser le raisonnement de Claude comme preuve d'audit »** : tu n'as qu'un résumé, qui ne prouve pas ce que l'agent a fait.
- Quand un énoncé dit « on ne sait pas quel agent a échoué », la réponse est la **propagation du contexte**, pas un volume de logs plus grand.
- Quand les coûts affichés dépassent la facture, pense **double comptage** (SDK et API, ou cache ajouté à une entrée qui l'inclut déjà).
- Un id de conversation dans un label de métrique est une erreur de conception, même si l'option paraît la plus précise.

## Fiche de révision

| À savoir | Valeur ou règle |
|---|---|
| Attributs indispensables | `stop_reason`, modèle qui a répondu, version du prompt, taille du résultat d'outil |
| SDK et API | Le SDK voit ton processus. L'API voit chaque passage du modèle, ses server tools et les sessions Managed Agents |
| Lien entre leurs spans | L'en-tête W3C `traceparent` les relie. Si son drapeau `sampled` est à zéro, l'API n'émet aucun span |
| Compter les tokens | Prends une seule source par requête (API ou SDK) et un seul niveau de l'arbre, sinon tu comptes double |
| Tokens d'entrée | Dans les spans du SDK et de l'API, ils incluent le cache. Dans le champ `usage` de la réponse et dans la télémétrie de Claude Code, ils l'excluent |
| Session Managed Agents | Elle peut s'étaler sur plusieurs traces. Regroupe par `anthropic.session.id` |
| Facturation | Usage and Cost Analytics API ou facture du cloud, pas les spans |
| Cache perdu | Envoie `diagnostics` à chaque tour pour connaître la cause |
| Ancrage | Pour savoir d'où vient une réponse, garde l'id et la version des passages, leurs scores et les citations |
| Contenu des échanges | Masque-le dans ton processus, puis stocke-le à part, peu de temps |
| ZDR (aucune conservation chez Anthropic) | Elle ne couvre pas ton backend d'observabilité, hébergé par toi ou par un tiers |
| Session de plusieurs jours | Une trace par demande, avec un identifiant de session commun |
| Processus court | Vide le tampon de spans avant la fin : `shutdown()` à la fin d'un job et sur `SIGTERM`, `force_flush()` à chaque appel serverless |
| Claude Code | L'export OpenTelemetry est éteint par défaut. Certaines variables `OTEL_LOG_*` exposent plus de contenu que leur nom ne le dit |

**Le réflexe** : avant d'ajouter des logs, cherche la question que l'enquêteur ne peut pas trancher aujourd'hui, puis pose l'attribut qui y répond.
