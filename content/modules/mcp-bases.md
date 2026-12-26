---
id: mcp-bases
title: MCP, le protocole de A à Z
summary: Comprendre qui parle à qui dans MCP, ce qui circule, comment on s'authentifie et où Claude s'y branche.
minutes: 40
objectives: [A3.6, D2.3]
sources:
  - title: Spécification MCP 2026-07-28, changements majeurs
    url: https://modelcontextprotocol.io/specification/2026-07-28/changelog
  - title: Architecture de MCP
    url: https://modelcontextprotocol.io/docs/2026-07-28/learn/architecture
  - title: Autorisation dans MCP
    url: https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization
  - title: MCP connector (Claude Docs)
    url: https://platform.claude.com/docs/en/agents-and-tools/mcp-connector
  - title: MCP dans Claude Code
    url: https://code.claude.com/docs/en/mcp
---

## En une minute

- MCP (Model Context Protocol) est un **contrat commun** entre une application d'IA et des systèmes externes. Tu écris un serveur une fois, et toute application compatible sait l'utiliser.
- Trois rôles : l'**hôte** (Claude Code, ton application), le **client** (un par serveur, à l'intérieur de l'hôte) et le **serveur** (celui qui expose les capacités).
- Un serveur offre trois primitives : des **tools** que le modèle appelle, des **resources** que l'application lit, des **prompts** que l'utilisateur choisit.
- Deux transports : **stdio** pour un processus local, **HTTP streamable** pour un service distant. L'autorisation OAuth ne concerne que le second.
- Depuis la révision **2026-07-28**, le protocole est **sans état** : plus de poignée de main, plus de session. Chaque requête se suffit à elle-même.

## Le problème que MCP résout

Tu as quatre applications qui utilisent Claude : un chatbot, Claude Code, un agent de support, un outil interne. Tu as dix systèmes à leur ouvrir : GitHub, Jira, une base clients, un wiki. Sans contrat commun, chaque application écrit son propre branchement vers chaque système. Cela fait 4 × 10 = **40 intégrations**, chacune avec son schéma d'outil, son authentification et ses erreurs.

Avec MCP, chaque système expose un serveur, et chaque application embarque un client. Cela fait 10 + 4 = **14 composants**. Ajouter une cinquième application ne demande plus qu'un client.

Le parallèle le plus juste pour toi est CSI ou CNI dans Kubernetes : l'orchestrateur ne connaît pas chaque baie de stockage, il connaît une interface. MCP joue ce rôle entre un hôte d'IA et le reste du système d'information.

```stack
title: Un contrat commun évite 26 développements sur 40
caption: Quatre applications, dix systèmes. L'écart se creuse à chaque application ajoutée.
row "Sans MCP"
seg "40 intégrations" 40 danger "4 applications x 10 systèmes"
row "Avec MCP"
seg "14 composants" 14 ok "10 serveurs + 4 clients"
seg "évités" 26 plain "26"
```

Le gain vient donc de la **réutilisation**. Si une seule application appelle un seul système, MCP ajoute un composant sans rien simplifier. Le module [choisir le mode de connexion](#/m/connexions) traite cet arbitrage en détail.

::: key
MCP standardise le **branchement**. Il ne décide ni comment le modèle raisonne, ni ce qu'il a le droit de faire : ces deux points restent à ta charge.
:::

## Hôte, client, serveur

L'**hôte** est l'application que l'utilisateur voit. Il détient la conversation, appelle Claude, applique les permissions et décide quoi montrer. Pour chaque serveur, il crée un **client** dédié. Le **serveur** ne voit que les requêtes de son client : il ne reçoit pas la conversation, et il ignore l'existence des autres serveurs.

```flow
title: Claude demande, l'hôte exécute, un client par serveur
caption: Claude ne parle jamais directement à un serveur. Les deux serveurs ne se voient pas.
dir: TB
node m "Claude\ndemande un outil" claude
group h "Hôte" code
node b "Ton application\nconversation, permissions" code
node c1 "Client 1" code
node c2 "Client 2" code
end
node s1 "Serveur fichiers\nlocal, stdio" data
node s2 "Serveur Sentry\ndistant, HTTP" ext
m <-> b "tool_use, tool_result"
b <-> c1
b <-> c2
c1 <-> s1 "tools/call"
c2 <-> s2 "tools/call"
```

Ce découpage a une conséquence de sécurité. L'hôte est le **seul endroit** qui voit à la fois la demande du modèle, l'identité de l'utilisateur et tous les serveurs. C'est donc là que se placent les validations humaines, les allowlists et les règles qui empêchent la sortie d'un serveur d'alimenter une action dangereuse sur un autre.

Pour Claude, un outil MCP est un outil comme un autre : un nom, une description, un schéma JSON. Tout ce que tu sais du [tool use](#/m/tool-use) s'applique, y compris le fait que la **description** guide le choix de l'outil.

## Les primitives

### Ce que le serveur expose

Une **primitive** est un type de capacité prévu par le protocole. Le serveur en expose trois : tool, resource et prompt. Une question les départage : **qui déclenche ?**

```flow
title: Celui qui déclenche désigne la primitive
dir: TB
node q "Qui décide\nque c'est le moment ?" plain
node m "Le modèle\nil en a besoin" claude
node a "L'application\nà chaque conversation" code
node u "L'utilisateur\nil choisit dans un menu" human
node t "Tool\nagir, chercher" claude
node r "Resource\ndonnée stable, lue par URI" code
node p "Prompt\nméthode prête à lancer" human
q -> m
q -> a
q -> u
m -> t
a -> r
u -> p
```

| Primitive | Qui déclenche | Exemple sur une base clients | Méthodes |
|---|---|---|---|
| **Tool** | Le modèle, quand il en a besoin | `crm_search_customers`, `crm_update_status` | `tools/list`, `tools/call` |
| **Resource** | L'application, qui lit une URI et l'ajoute au contexte | `crm://schema/customers` | `resources/list`, `resources/read` |
| **Prompt** | L'utilisateur, qui choisit un message prêt à l'emploi par son nom | « Préparer le bilan d'un client » | `prompts/list`, `prompts/get` |

Une action avec un effet de bord est toujours un tool. Une donnée stable que l'application veut fournir d'office, comme le schéma de la base, est une bonne resource : elle évite un aller-retour du modèle. Un prompt sert à distribuer une façon de faire validée par l'équipe.

Un tool peut porter des **annotations** : `readOnlyHint`, `destructiveHint`, `idempotentHint`, `openWorldHint`. Elles aident l'hôte (l'application, comme Claude Code) à décider s'il demande une confirmation. Ce sont des **indications déclarées par le serveur**, pas des garanties. Un serveur malveillant peut annoncer `readOnlyHint: true` sur un tool qui supprime.

Un tool peut aussi déclarer un `outputSchema`. Le résultat arrive alors dans `structuredContent`, au format annoncé, ce qui permet à du code de le traiter sans deviner.

### Ce que le client expose

Un serveur a parfois besoin de quelque chose en retour. Trois mécanismes existent, et leur statut a changé en 2026.

| Capacité du client | À quoi elle sert | Statut dans la révision 2026-07-28 |
|---|---|---|
| **Elicitation** | Demander une information ou une confirmation à l'utilisateur, par formulaire ou en l'envoyant vers une URL | Active |
| **Sampling** | Faire générer un texte par le modèle de l'hôte | Dépréciée : appelle directement l'API d'un fournisseur |
| **Roots** | Connaître les dossiers dans lesquels travailler | Dépréciée : passe-les en paramètre d'outil, en URI ou en configuration |

Une fonction dépréciée marche encore, avec une fenêtre d'au moins douze mois avant son retrait. Elle ne doit simplement plus être adoptée dans un nouveau serveur. La journalisation par le protocole suit le même chemin : écris sur `stderr` en stdio, ou émets de l'OpenTelemetry.

L'elicitation par URL sert aux données sensibles. L'utilisateur saisit son mot de passe ou son numéro de carte sur une page du service, et le secret ne traverse ni le client ni le contexte du modèle.

## Le cycle d'une requête, sans état

Les messages MCP sont du **JSON-RPC 2.0** : un objet JSON avec une méthode, des paramètres et un numéro. Jusqu'à la révision 2025-11-25, un client ouvrait une session : message `initialize`, réponse, puis `notifications/initialized`. En HTTP, le serveur pouvait aussi attribuer un identifiant `Mcp-Session-Id`, que le client répétait dans chaque appel. Un serveur à plusieurs réplicas devait partager cet état ou garder chaque client sur le même pod.

La révision 2026-07-28 a retiré tout cela. Chaque requête porte dans son champ `_meta` la **version du protocole** et les **capacités du client**. N'importe quel réplica peut répondre.

```json
{
  "jsonrpc": "2.0", "id": 3, "method": "tools/call",
  "params": {
    "name": "crm_search_customers",
    "arguments": { "query": "Dupont" },
    "_meta": {
      "io.modelcontextprotocol/protocolVersion": "2026-07-28",
      "io.modelcontextprotocol/clientInfo": { "name": "support-app", "version": "1.4.0" },
      "io.modelcontextprotocol/clientCapabilities": { "elicitation": {} }
    }
  }
}
```

La **découverte** passe par `server/discover`, que tout serveur doit fournir. Il répond avec ses versions, ses capacités et son identité. Le client peut l'appeler d'abord, ou envoyer directement sa requête et traiter l'erreur `UnsupportedProtocolVersion`, qui liste les versions acceptées.

Les listes ont une durée de vie. `tools/list` renvoie `ttlMs` et `cacheScope`, qui disent combien de temps garder la réponse et si un cache partagé peut la stocker. Pour être prévenu d'un changement, le client ouvre un flux `subscriptions/listen` et reçoit `notifications/tools/list_changed`.

### Quand le serveur a besoin d'une réponse

Sans session, le serveur ne peut plus rappeler le client. Il répond donc « il me manque ceci », et le client **renvoie la requête d'origine** avec le complément. C'est le motif **multi round-trip request** (MRTR).

```seq
title: Demander une confirmation sans garder de session
actor c "Client" code
actor s "Serveur MCP" ext
actor u "Utilisateur" human
c -> s "tools/call, id 1"
s --> c "input_required + requestState"
c -> u "affiche le formulaire"
u --> c "confirme"
c -> s "même appel, id 2, réponse + requestState"
s --> c "résultat complet"
note c,s "aucun état gardé côté serveur entre les deux"
```

`requestState` transporte l'état que le serveur aurait gardé en mémoire. Comme il passe par le client, le serveur doit le traiter comme une **entrée non fiable**. Il le signe, ou le chiffre avec un contrôle d'intégrité. Il le lie à l'utilisateur et à la requête d'origine, et lui donne une expiration courte. C'est la même précaution que pour un cookie de session signé.

::: deep Compatibilité entre l'ancien et le nouveau
La spécification appelle **modern** les versions à partir de 2026-07-28, et **legacy** celles qui utilisent `initialize`.

| Client | Serveur | Résultat |
|---|---|---|
| Moderne seul | Ancien seul | Échec |
| Ancien seul | Moderne seul | Échec, l'ancien client ne sait pas s'adapter |
| Bi-version | L'un ou l'autre | Fonctionne, le client détecte l'époque du serveur |
| L'un ou l'autre | Bi-version | Fonctionne |

Pendant une transition, la règle pratique est donc de rendre **ton serveur** bi-version avant de forcer la mise à jour des clients.
:::

## Les deux transports

| | stdio | HTTP streamable |
|---|---|---|
| Où tourne le serveur | Sous-processus de l'hôte, même machine | Service réseau, un seul point d'entrée qui accepte `POST` |
| Clients | Un seul | Beaucoup |
| Identité | Celle de l'utilisateur qui lance le processus | Access token dans chaque requête |
| Secrets | Variables d'environnement | En-tête `Authorization` |
| Pour qui | Outils de poste, accès aux fichiers locaux | Service partagé, équipe, production |
| Piège | Écrire un log sur `stdout` casse le protocole | Un proxy qui met la réponse en tampon bloque le flux |

En HTTP, le serveur répond soit par un objet JSON, soit par un flux **SSE** (Server-Sent Events, une réponse envoyée par morceaux) limité à cette requête, avec des notifications de progression puis le résultat. Si le flux casse, la requête est perdue : le client en envoie une **nouvelle**. Un outil qui écrit doit donc être idempotent.

Le client copie aussi la méthode et le nom de l'outil dans les en-têtes `Mcp-Method` et `Mcp-Name`. Ta **gateway**, le point de passage commun devant tes serveurs, peut router, limiter ou journaliser par outil **sans ouvrir le corps**. Le serveur doit rejeter une requête dont l'en-tête contredit le corps, sinon un attaquant annoncerait un outil autorisé et en appellerait un autre.

::: trap « HTTP+SSE » et « HTTP streamable » ne sont pas la même chose
Le vieux transport **HTTP+SSE** (deux points d'entrée, un flux permanent) est déprécié. **HTTP streamable** utilise encore SSE, mais seulement pour diffuser la réponse d'une requête. Un énoncé qui propose de construire un nouveau serveur en « SSE » propose l'ancien.
:::

## L'autorisation

Elle est facultative dans le protocole et ne s'applique qu'au transport HTTP. Un serveur stdio lit ses identifiants dans l'environnement. Dans cette section, « token » désigne un **access token** OAuth, le laissez-passer présenté à un service. Il n'a aucun rapport avec les tokens que lit le modèle.

Pour un serveur HTTP protégé, MCP reprend OAuth 2.1 avec une répartition nette. Le serveur MCP est un **resource server** : il vérifie des tokens, il n'en émet pas. Le client MCP est un client OAuth. L'**authorization server**, souvent ton fournisseur d'identité, connecte l'utilisateur et émet le token. Le client protège l'échange par **PKCE** : un code d'autorisation intercepté ne sert à rien sans le secret à usage unique que le client a gardé.

```seq
title: Le serveur renvoie vers l'authorization server, puis vérifie le token
actor c "Client MCP" code
actor s "Serveur MCP" ext
actor a "Authorization server" data
c -> s "requête sans token"
s --> c "401 + adresse des métadonnées"
c -> s "lit les métadonnées de la ressource"
s --> c "authorization server à utiliser"
c -> a "demande d'accès, PKCE, resource = ce serveur"
note a "l'utilisateur se connecte et donne son accord" human
a --> c "access token pour ce serveur"
c -> s "requête + access token"
note s "vérifie authenticité, expiration, audience, scopes" ok
```

Quatre règles à connaître :

1. **Le token vise une audience précise**, c'est-à-dire le service pour lequel il a été émis. Le client envoie le paramètre `resource`, et le serveur refuse tout token émis pour un autre service.
2. **Pas de token passthrough.** Le serveur ne transmet jamais à une API en aval le token reçu du client. Il obtient son propre token pour cette API. Sinon l'API ne sait plus qui l'appelle, et un token volé ouvre deux portes.
3. **401 et 403 n'ont pas le même remède.** 401 veut dire token absent ou invalide : on se reconnecte. 403 avec `insufficient_scope` veut dire droits trop étroits : on redemande une autorisation avec le **scope** indiqué, c'est-à-dire le droit nommé qui manque, en plus des scopes déjà accordés.
4. **Scopes minimaux au départ**, élargis quand une opération le demande.

Un client déjà enregistré auprès de l'authorization server garde son identifiant. Quand les deux ne se connaissent pas, la voie recommandée est le **Client ID Metadata Document** : l'identifiant du client est une URL HTTPS qui décrit ce client. L'enregistrement dynamique (DCR) est déprécié et gardé pour les anciens authorization servers.

## Où MCP se branche chez Claude

Le protocole est le même partout. Ce qui change est **qui joue le client**, donc d'où part le réseau et où vit le secret.

```matrix
title: Qui est le client, et qui garde le secret
x "Où tourne le client MCP" "chez toi" "chez Anthropic"
y "Qui range et renouvelle l'identifiant" "ton code" "le produit"
tl "Claude Code" "Trousseau du poste. Atteint le local et le réseau interne" code
tr "Managed Agents" "Vault attaché à la session. Il faut un chemin réseau public ou un tunnel" claude
bl "Agent SDK ou ton client MCP" "Ton coffre. Atteint tout ce que ton réseau atteint" code
br "MCP connector" "Token passé à chaque requête. Même contrainte de réseau" claude
```

| Surface | Qui est le client | Serveurs acceptés | Où vit l'identifiant |
|---|---|---|---|
| **Claude Code** | Le CLI, sur le poste | stdio, HTTP, WebSocket, et SSE pour l'ancien | Trousseau ou fichier protégé du poste après `/mcp`, ou variable d'environnement |
| **MCP connector** de la Messages API (bêta) | L'infrastructure d'Anthropic | HTTP, joignable publiquement ou par un tunnel (*research preview*), **tools seulement** | Tu passes `authorization_token` à chaque requête et tu le renouvelles |
| **Agent SDK** | Ton processus | stdio, HTTP, SSE, ou serveur dans le processus avec `createSdkMcpServer` | Ton environnement, tes en-têtes |
| **Managed Agents** | L'infrastructure d'Anthropic, ou la tienne si tu héberges le service | HTTP streamable, déclaré sur l'agent | Un **vault** attaché à la session, avec renouvellement OAuth automatique |
| **Ton propre client** | Ton code, avec les helpers MCP du SDK | Tous, avec prompts et resources | Ton coffre |

```python
response = client.beta.messages.create(
    model="claude-opus-5-6",
    max_tokens=2048,
    betas=["mcp-client-2026-11-21"],               # nom daté : vérifie le courant
    mcp_servers=[{
        "type": "url", "name": "crm",
        "url": "https://mcp.exemple.com/mcp",
        "authorization_token": token_oauth,
    }],
    tools=[{
        "type": "mcp_toolset", "mcp_server_name": "crm",
        "default_config": {"enabled": False},       # tout fermé
        "configs": {"crm_search_customers": {"enabled": True}},  # puis allowlist
    }],
    messages=[{"role": "user", "content": question}],
)
```

Chaque serveur de `mcp_servers` doit être référencé par exactement un `mcp_toolset`. Sans `default_config`, tous les outils du serveur sont actifs.

Trois limites du connector orientent souvent la bonne réponse : il n'atteint ni un serveur **stdio**, ni un serveur **privé** sans tunnel, il n'est pas couvert par la rétention zéro (**ZDR**), et il n'existe pas sur Amazon Bedrock ni sur Vertex AI opéré par Google. Dans ces cas, ton code devient le client, et Claude ne voit que des outils ordinaires. Ne confonds pas avec Managed Agents, qui existe en bêta sur Bedrock et y reçoit ses outils MCP par une gateway d'AWS.

### Dans Claude Code

`claude mcp add --transport http <nom> <url>` ajoute un serveur. Le **scope**, ici une simple portée sans rapport avec les scopes OAuth, dit qui le voit :

- `local` (par défaut) : toi, dans ce projet ;
- `project` : l'équipe, dans un fichier `.mcp.json` versionné avec le dépôt ;
- `user` : toi, dans tous tes projets.

En cas de doublon, l'ordre de priorité est local, puis project, puis user. En session interactive, un serveur de `.mcp.json` demande une **approbation** avant de démarrer, car un dépôt cloné pourrait sinon lancer un programme sur ton poste. Avec `claude -p` ou l'Agent SDK, personne ne peut répondre, et ces serveurs se chargent **sans demander**. En CI, démarre donc avec `--strict-mcp-config` et ta propre liste dans `--mcp-config`. Le verrouillage par l'entreprise est traité dans [la configuration à l'échelle](#/m/config-entreprise).

::: case Le serveur qui oublie ses clients quand on passe à trois pods
**Situation.** Un serveur MCP interne marche en test avec un seul pod. En production, un Deployment à trois réplicas derrière un Service renvoie « session inconnue » sur environ deux appels sur trois. Avec un seul réplica, l'erreur disparaît. Les clients utilisent une version récente du protocole ou une ancienne, selon les équipes.

**Ce qu'on élimine.** Le taux de deux sur trois suit le nombre de réplicas, donc ni l'authentification ni la charge ne sont en cause. Un appel réussit quand il retombe sur le pod qui a créé la session.

**Décision.** Rendre le serveur sans état, au sens de la révision 2026-07-28 : aucune session de protocole, chaque requête traitée seule. Le panier que le serveur gardait en mémoire devient une **référence explicite** : un outil le crée, renvoie `panier_id`, et les outils suivants prennent cet identifiant en argument. L'état vit dans une base partagée. Le serveur accepte aussi les clients plus anciens le temps de leur mise à jour.

**Ce qu'on n'a pas fait.** L'affinité de session sur l'ingress (*sticky sessions*) aurait masqué le symptôme. Les paniers auraient encore disparu à chaque déploiement, à chaque éviction et à chaque réduction du nombre de pods.
:::

```flow
title: Sortir l'état du pod pour que chaque réplica puisse répondre
dir: TB
group a "Avant : session en mémoire" danger
node sa "Service" plain
node a1 "Pod 1\nconnaît la session" ok
node a2 "Pods 2 et 3\nsession inconnue" danger
end
group b "Après : référence explicite" ok
node sb "Service" plain
node b1 "N'importe quel pod\nreçoit panier_id" ok
node b2 "Base partagée\nles paniers" data
end
sa -> a1 "1 appel sur 3"
sa -> a2 "2 appels sur 3"
sb -> b1
b1 -> b2
```

## Quand un appel échoue

Deux niveaux d'erreur coexistent, et ils ne se traitent pas au même endroit.

| Erreur | Forme | Qui la traite |
|---|---|---|
| L'outil a échoué : client introuvable, date invalide | Résultat normal avec `isError: true` et un message | **Le modèle**, qui lit le message et corrige son appel |
| Le protocole a échoué : méthode inconnue, version non prise en charge | Erreur JSON-RPC | **Ton code client** |
| L'accès est refusé | HTTP 401 ou 403 | Ton code client, avec une nouvelle autorisation |

Un message d'erreur d'outil s'adresse donc au modèle. « Erreur 400 » ne l'aide pas. « Date attendue au format AAAA-MM-JJ, reçu 25/12/26 » lui permet de réussir au second essai.

## Pièges d'examen

- **« Ajouter un serveur MCP »** n'est pas la réponse automatique. Une seule application et une seule API ne justifient pas un protocole de plus.
- **« Le serveur MCP est sûr parce qu'il est authentifié »** confond deux choses. OAuth contrôle qui a le droit d'appeler. Le contenu renvoyé par le serveur reste une donnée non fiable qui peut porter une [injection](#/m/injection-menaces).
- **« Se fier à `readOnlyHint` »** délègue ta sécurité au serveur. Utilise une allowlist d'outils et des identifiants en lecture seule.
- **« Transmettre le token de l'utilisateur à l'API en aval »** est le token passthrough, interdit par la spécification.
- **« Sticky sessions »** soigne un symptôme. Retire l'état du serveur.
- Si l'énoncé dit **serveur derrière un pare-feu** et **connector**, il manque un chemin réseau : tunnel, ou client dans ton réseau. Voir [MCP en production](#/m/mcp-prod-changements).
- Si l'énoncé demande des **prompts** ou des **resources** par la Messages API, le connector ne suffit pas : il ne transporte que les tools.

## Fiche de révision

| À savoir | Valeur ou règle |
|---|---|
| Rôles | Hôte (application), client (un par serveur), serveur |
| Messages | JSON-RPC 2.0 |
| Tool, resource, prompt | Déclenchés par le modèle, l'application, l'utilisateur |
| Capacité client active | Elicitation (formulaire ou URL) |
| Dépréciés en 2026-07-28 | Sampling, roots, logging, enregistrement dynamique OAuth |
| État | Aucun dans le protocole. Référence explicite en argument d'outil |
| Découverte | `server/discover`, puis `tools/list` avec `ttlMs` |
| Demande d'information du serveur | `input_required`, puis nouvel appel avec `requestState` |
| stdio | Local, un client, secrets dans l'environnement, logs sur `stderr` |
| HTTP streamable | Distant, un point d'entrée, OAuth, en-têtes `Mcp-Method` et `Mcp-Name` |
| OAuth | Serveur = resource server. Token lié à l'audience. Pas de passthrough |
| 401 ou 403 | Se reconnecter, ou élargir le scope |
| Connector API | HTTP public ou tunnel, tools seulement, hors ZDR, absent de Bedrock et de Vertex AI opéré par Google |
| Managed Agents | Serveur sur l'agent, identifiants dans un vault |
| Claude Code | Scopes local, project (`.mcp.json`, approuvé en session interactive seulement), user |

**Le réflexe** : devant un problème MCP, demande d'abord **qui est le client**. La réponse dit d'où part le réseau, où vit le secret et quel contrôle tu peux poser.
