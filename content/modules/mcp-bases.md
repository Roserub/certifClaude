---
id: mcp-bases
title: MCP, le protocole de A à Z
summary: Comprendre qui parle à qui dans MCP, ce qui circule, comment on s'authentifie et où Claude s'y branche.
intro: "MCP est une prise standard pour brancher des outils et des données à une application d'IA, sans réécrire l'intégration à chaque fois."
minutes: 40
objectives: [A3.6, D2.3]
sources:
  - title: Spécification MCP 2026-07-28, changements majeurs
    url: https://modelcontextprotocol.io/specification/2026-07-28/changelog
  - title: Architecture de MCP
    url: https://modelcontextprotocol.io/docs/2026-07-28/learn/architecture
  - title: Autorisation dans MCP
    url: https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization
  - title: Bonnes pratiques de sécurité MCP, détournement de référence
    url: https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/security_best_practices
  - title: MCP connector (Claude Docs)
    url: https://platform.claude.com/docs/en/agents-and-tools/mcp-connector
  - title: MCP dans Claude Code
    url: https://code.claude.com/docs/en/mcp
---

## En une minute

- MCP (Model Context Protocol) est un **contrat commun** entre une application d'IA et des systèmes externes. Tu écris un serveur une fois, et toute application compatible sait l'utiliser.
- Il y a trois rôles : l'**hôte** (*host* : Claude Code, ton application), le **client** (un par serveur, à l'intérieur de l'hôte) et le **serveur** (celui qui expose les capacités).
- Un serveur offre trois types de capacités, les primitives (*primitives*) : des **tools** (outils) que le modèle appelle, des **resources** (données) que l'application lit, des **prompts** (demandes toutes prêtes) que l'utilisateur choisit.
- La spécification définit deux transports standard : **stdio** (l'entrée et la sortie standard) pour un processus local, **HTTP streamable** pour un service distant. L'autorisation OAuth ne concerne que le second.
- Depuis la révision **2026-07-28**, le protocole est **sans état** (*stateless*) : il n'y a plus de message d'ouverture (*handshake*) ni de session. Chaque requête se suffit à elle-même.

## Le problème que MCP résout

Tu as quatre applications qui utilisent Claude : un chatbot, Claude Code, un agent de support, un outil interne. Tu as dix systèmes à leur ouvrir : GitHub, Jira, une base clients, un wiki. Sans contrat commun, chaque application écrit sa propre intégration de chaque système. Cela fait 4 × 10 = **40 intégrations**, chacune avec son schéma d'outil, son authentification et ses erreurs.

Avec MCP, chaque système expose un serveur, et chaque application embarque un client. Cela fait 10 + 4 = **14 composants**. Ajouter une cinquième application ne demande plus qu'un client.

Le parallèle le plus juste pour toi est CSI ou CNI dans Kubernetes : l'orchestrateur ne connaît pas chaque baie de stockage, il connaît une interface. MCP joue ce rôle entre un hôte d'IA et le reste du système d'information.

```stack
title: Un contrat commun évite 26 développements sur 40
caption: Quatre applications, dix systèmes. L'écart se creuse à chaque application ajoutée.
row "Sans MCP"
seg "40 intégrations" 40 danger "4 applications × 10 systèmes"
row "Avec MCP"
seg "14 composants" 14 ok "10 serveurs + 4 clients"
seg "développements évités" 26 plain "26"
```

Le gain vient donc de la **réutilisation**. Si une seule application appelle un seul système, MCP ajoute un composant sans rien simplifier. Le module [choisir le mode de connexion](#/m/connexions) détaille ce choix.

::: key
MCP standardise la **connexion**. Il ne décide ni comment le modèle raisonne, ni ce qu'il a le droit de faire : ces deux points restent à ta charge.
:::

## Hôte, client, serveur

L'**hôte** est l'application que l'utilisateur voit. Il garde la conversation, appelle Claude, applique les permissions et décide quoi montrer. Pour chaque serveur, il crée un **client** dédié. Le **serveur** ne voit que les requêtes qu'on lui envoie. La conversation entière reste chez l'hôte, et un serveur ne voit pas ce que font les autres.

```flow
title: Claude demande un outil, et l'hôte l'appelle par le client de chaque serveur
caption: Claude ne parle jamais directement à un serveur. tool_use porte sa demande, tool_result la réponse, tools/call l'appel MCP.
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

Ce découpage a une conséquence de sécurité. L'hôte est en général le **seul endroit** qui voit à la fois la demande du modèle, l'identité de l'utilisateur et tous les serveurs. C'est donc là que se placent les validations humaines et les listes d'outils permis (allowlists). C'est là aussi que tu empêches le texte renvoyé par un serveur de déclencher une action dangereuse sur un autre.

Pour Claude, un outil MCP est un outil comme un autre : un nom, une description, un schéma JSON. Tout ce que tu sais du [tool use](#/m/tool-use) s'applique, y compris le fait que la **description** guide le choix de l'outil.

## Les primitives

### Ce que le serveur expose

Le serveur expose trois **primitives** : tool, resource et prompt. Une question les départage : **qui déclenche ?** Le tableau donne l'usage prévu par la spécification.

| Primitive | Qui déclenche | Exemple sur une base clients | Méthodes |
|---|---|---|---|
| **Tool** | Le modèle, quand il en a besoin | `crm_search_customers`, `crm_update_status` | `tools/list`, `tools/call` |
| **Resource** | L'application, qui lit la donnée à son adresse (URI) et l'ajoute au contexte | `crm://schema/customers` | `resources/list`, `resources/read` |
| **Prompt** | L'utilisateur, qui choisit une demande toute prête, par exemple avec une commande `/` | « Préparer le bilan d'un client » | `prompts/list`, `prompts/get` |

Une action qui modifie quelque chose (*side effect*) s'expose comme un tool. Une donnée stable que l'application veut fournir d'office, comme le schéma de la base, est une bonne resource : elle évite un aller-retour du modèle. Un prompt sert à distribuer une façon de faire validée par l'équipe.

Un tool peut porter des **annotations** : lecture seule (`readOnlyHint`), destructeur (`destructiveHint`), sans danger à répéter (`idempotentHint`), en contact avec des systèmes extérieurs (`openWorldHint`). Quand le serveur est de confiance, elles aident l'hôte à décider s'il demande une confirmation. Ce sont des **indications déclarées par le serveur**, pas des garanties : un serveur malveillant peut annoncer `readOnlyHint: true` sur un tool qui supprime. Sans annotation, les valeurs par défaut sont prudentes : le tool est présumé écrire, détruire et toucher l'extérieur.

Un tool peut aussi déclarer un `outputSchema`, le schéma JSON de son résultat. Le serveur doit alors renvoyer dans `structuredContent` un résultat conforme à ce schéma. La spécification recommande au client de le **valider**.

### Ce que le client expose

Un serveur a parfois besoin de demander quelque chose au client. Trois mécanismes existent, et leur statut a changé en 2026.

| Capacité du client | Ce qu'elle permet au serveur | Statut dans la révision 2026-07-28 |
|---|---|---|
| **Elicitation** | Demander une information ou une confirmation à l'utilisateur, dans un formulaire ou sur une page web | Active |
| **Sampling** | Faire générer un texte par le modèle de l'hôte | Déprécié : ton serveur appelle lui-même l'API d'un fournisseur de modèles |
| **Roots** | Connaître les dossiers dans lesquels travailler | Déprécié : donne ces dossiers en argument d'outil, dans l'URI d'une resource ou dans la configuration du serveur |

Une fonction dépréciée marche encore, en général pendant au moins douze mois avant son retrait. Ne l'utilise plus dans un nouveau serveur. L'envoi de logs par le protocole (*logging*) est déprécié lui aussi : écris sur `stderr` en stdio, ou utilise OpenTelemetry.

L'elicitation par URL sert aux données sensibles. L'utilisateur saisit son mot de passe ou son numéro de carte sur une page du service, et le secret ne traverse ni le client ni le contexte du modèle.

## Le cycle d'une requête, sans état

Les messages MCP sont du **JSON-RPC 2.0** : un objet JSON avec une méthode, des paramètres et un numéro. Jusqu'à la révision 2025-11-25 incluse, un client ouvrait une session : message `initialize`, réponse, puis `notifications/initialized`. En HTTP, le serveur pouvait aussi attribuer un identifiant `Mcp-Session-Id`, que le client répétait dans chaque appel. Avec cet identifiant, un serveur à plusieurs réplicas devait partager l'état de la session, ou garder chaque client sur le même pod.

La révision 2026-07-28 a retiré cette session. Chaque requête porte dans son champ `_meta` la **version du protocole** et les **capacités du client**, c'est-à-dire ce qu'il sait faire. N'importe quel réplica peut répondre, si ton serveur ne garde rien lui-même en mémoire.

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

La **découverte** passe par la méthode `server/discover`, que tout serveur doit fournir. Elle renvoie les versions, les capacités et l'identité du serveur. Le client peut l'appeler d'abord, ou envoyer directement sa requête et traiter l'erreur `UnsupportedProtocolVersionError`, qui liste les versions acceptées.

La liste des outils a une durée de vie. Dans la réponse à `tools/list`, `ttlMs` dit combien de temps la garder, et `cacheScope` dit si un cache partagé peut la stocker. Si le serveur le propose, le client peut aussi être prévenu d'un changement : il ouvre un flux `subscriptions/listen` et reçoit `notifications/tools/list_changed`.

### Quand le serveur a besoin d'une réponse

Depuis cette révision, le serveur ne peut plus envoyer lui-même une requête au client. Il répond donc « il me manque ceci », et le client **renvoie la requête d'origine** avec ce qui manquait. La spécification appelle cet échange **multi round-trip request** (MRTR).

```seq
title: Le serveur demande une confirmation sans garder de session
caption: input_required : il manque une réponse. requestState : l'état du serveur, que le client lui renvoie tel quel.
actor u "Utilisateur" human
actor c "Client" code
actor s "MCP server" ext
c -> s "tools/call, id 1"
s --> c "input_required + requestState"
note s "ne garde rien\nen mémoire" ok
c -> u "affiche le formulaire"
u --> c "confirme"
c -> s "même appel, id 2, réponse + requestState"
s --> c "résultat complet"
```

`requestState` transporte l'état que le serveur aurait gardé en mémoire. Comme cet état passe par le client, le serveur doit le traiter comme une **entrée non fiable**. Dès que cet état influence un droit ou une action, le serveur le signe, ou le chiffre avec un contrôle d'intégrité. Il y inscrit l'utilisateur, la requête d'origine et une expiration courte. Avant l'expiration, ce même état peut encore être renvoyé deux fois. Si l'action ne doit avoir lieu qu'une fois, comme un remboursement, le serveur le vérifie dans sa propre base.

::: deep Compatibilité entre l'ancien et le nouveau
La spécification appelle **modern** les versions à partir de 2026-07-28, et **legacy** celles qui utilisent `initialize`.

| Client | Serveur | Résultat |
|---|---|---|
| *Modern* seulement | *Legacy* seulement | L'appel échoue |
| *Legacy* seulement | *Modern* seulement | L'appel échoue : un ancien client ne sait pas s'adapter |
| Compatible avec les deux (*dual-era*) | *Modern* ou *legacy* | L'appel réussit : le client détecte la version du serveur |
| *Modern* ou *legacy* | Compatible avec les deux | L'appel réussit |

Pendant une transition, rends donc **ton serveur** compatible avec les deux avant d'imposer la mise à jour des clients.
:::

## Les deux transports

| | stdio | HTTP streamable |
|---|---|---|
| Où tourne le serveur | Dans un sous-processus de l'hôte, sur la même machine | Sur le réseau, avec un seul *endpoint* qui accepte `POST` |
| Nombre de clients | En général un seul | En général beaucoup |
| Identité | Celle de l'utilisateur qui lance le processus | Celle que porte l'access token, le laissez-passer joint à chaque requête, si le serveur en exige un |
| Secrets | Dans des variables d'environnement | Dans un en-tête, `Authorization` avec OAuth |
| Usage | Outils installés sur ton poste, fichiers locaux | Service partagé par une équipe, production |
| Piège | Écrire un log sur `stdout` casse le protocole | Un proxy qui met la réponse en tampon retarde le flux. L'en-tête de réponse `X-Accel-Buffering: no` l'évite avec nginx |

En HTTP, le serveur répond soit par un objet JSON, soit par un flux **SSE** (Server-Sent Events, une réponse envoyée par morceaux). Ce flux ne sert qu'à cette requête : il porte la progression, puis le résultat. S'il est coupé, la requête est perdue : le client en envoie une **nouvelle**. Or l'outil a pu agir avant la coupure. Un outil qui écrit doit donc être idempotent : appelé deux fois, il n'agit qu'une fois.

Le client copie aussi la version, la méthode et le nom de l'outil dans les en-têtes `MCP-Protocol-Version`, `Mcp-Method` et `Mcp-Name`. Ta **gateway**, le point de passage commun devant tes serveurs, peut router, limiter ou journaliser par outil **sans ouvrir le corps**. Le serveur doit rejeter une requête dont l'en-tête contredit le corps, sinon un attaquant annoncerait un outil autorisé et en appellerait un autre. Les versions plus anciennes n'imposent pas ce contrôle : une gateway qui filtre sur ces en-têtes doit donc refuser une requête sans version, ou d'une version trop ancienne.

::: trap « HTTP+SSE » et « HTTP streamable » ne sont pas la même chose
Le vieux transport **HTTP+SSE** (deux *endpoints*, un flux permanent) est déprécié. **HTTP streamable** utilise encore SSE, mais seulement pour diffuser la réponse d'une requête. Un énoncé qui propose de construire un nouveau serveur en « SSE » propose l'ancien.
:::

## L'autorisation

Dans MCP, l'autorisation est facultative, et la spécification ne la décrit que pour HTTP. Un serveur stdio lit ses identifiants dans l'environnement. Dans cette section, « token » désigne un **access token** OAuth. Il n'a aucun rapport avec les tokens que lit le modèle.

Pour un serveur HTTP protégé, MCP reprend OAuth 2.1, où chacun a un rôle précis. Le MCP server est un **resource server** : dans ce rôle, il vérifie des tokens, il n'en émet pas. Le client MCP est un client OAuth. L'**authorization server**, souvent ton fournisseur d'identité, connecte l'utilisateur et émet le token. Le client protège l'échange par **PKCE** : un code d'autorisation intercepté ne sert à rien sans le secret à usage unique que le client a gardé.

```seq
title: Le serveur renvoie vers l'authorization server, puis vérifie le token
caption: PKCE protège l'échange contre l'interception. Audience : le service visé par le token. Scopes : les droits accordés.
actor c "Client MCP" code
actor s "MCP server" ext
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
2. **Le token passthrough est interdit.** Le serveur ne transmet jamais à une API en aval le token reçu du client. Il obtient son propre token pour cette API. Sinon, l'API ne sait plus qui l'appelle, et un token volé ouvre deux services.
3. **401 et 403 n'ont pas le même remède.** Un 401 signale un token absent, expiré ou invalide : le client renouvelle son token ou se reconnecte. Un 403 avec `insufficient_scope` signale des droits trop étroits. Un **scope** est un droit nommé, comme `tickets:read`. Le client redemande une autorisation avec le scope qui manque, en plus de ceux déjà accordés.
4. **Les scopes sont minimaux au départ**, et on les élargit quand une opération le demande.

Un client déjà enregistré auprès de l'authorization server garde son identifiant. Quand le client et l'authorization server ne se connaissent pas, la méthode recommandée est le **Client ID Metadata Document** : l'identifiant du client est l'adresse HTTPS d'un document qui le décrit. L'enregistrement dynamique (*Dynamic Client Registration*, DCR) est déprécié. Il reste utile avec les authorization servers qui ne connaissent pas encore ces documents.

## Où MCP se branche chez Claude

Le protocole est le même partout. Seul change **qui joue le client**, donc d'où part la connexion et où se trouve le secret.

```matrix
title: L'endroit où tourne le client décide des serveurs qu'il atteint
caption: Managed Agents est montré dans sa version hébergée par Anthropic. Si tu héberges le service toi-même, la connexion part de ton réseau.
x "Où tourne le client" "chez toi" "chez Anthropic"
y "Qui gère le token" "ton code" "le produit"
tl "Claude Code" "Il atteint les serveurs du poste et du réseau interne" code
tr "Managed Agents" "Le service atteint un serveur public, ou un serveur privé par un tunnel" claude
bl "Agent SDK ou ton client MCP" "Il atteint tout ce que ton réseau atteint" code
br "MCP connector" "Il atteint un serveur public, ou un serveur privé par un tunnel" claude
```

| Surface | Qui est le client | Serveurs acceptés | Où se trouve l'identifiant |
|---|---|---|---|
| **Claude Code** | Le CLI, sur le poste | stdio, HTTP, WebSocket, et l'ancien SSE | Dans le trousseau (*keychain*) ou un fichier protégé du poste, ou dans une variable d'environnement |
| **MCP connector** de la Messages API (bêta) | L'infrastructure d'Anthropic | Un serveur HTTP public, ou privé avec un tunnel. **Tools seulement** | Tu passes `authorization_token` à chaque requête et tu le renouvelles |
| **Agent SDK** | Ton processus | stdio, HTTP, SSE, ou un serveur créé dans ton code (`createSdkMcpServer` en TypeScript) | Dans ton environnement ou tes en-têtes |
| **Managed Agents** | L'infrastructure d'Anthropic, ou la tienne si tu héberges le service | Un serveur HTTP public, ou privé avec un tunnel, déclaré sur l'agent | Dans un **vault** (coffre à identifiants) attaché à la session. Il renouvelle le token OAuth si tu lui as confié un *refresh token* |
| **Ton propre client** | Ton code, avec un SDK MCP | Tous ceux que ton réseau atteint, et stdio. Prompts et resources compris | Dans ton propre coffre à secrets |

```python
response = client.beta.messages.create(
    model="claude-opus-5-6",
    max_tokens=8000,
    betas=["mcp-client-2026-11-21"],               # nom daté : vérifie la version en cours
    mcp_servers=[{
        "type": "url", "name": "crm",
        "url": "https://mcp.exemple.com/mcp",
        "authorization_token": token_oauth,
    }],
    tools=[{
        "type": "mcp_toolset", "mcp_server_name": "crm",
        "default_config": {"enabled": False},       # aucun outil par défaut
        "configs": {"crm_search_customers": {"enabled": True}},  # allowlist
    }],
    messages=[{"role": "user", "content": question}],
)
```

Chaque serveur de `mcp_servers` doit être référencé par exactement un `mcp_toolset`. Sans `default_config`, tous les outils du serveur sont actifs.

Trois limites peuvent écarter le connector :

- **Le réseau.** Il n'atteint ni un serveur **stdio**, ni un serveur **privé** sans tunnel. Pour le connector, les tunnels MCP sont en *research preview*, un accès anticipé qui se demande. Seule l'API Claude les propose.
- **Les données.** Il n'est couvert ni par la *zero data retention* (**ZDR**, aucune conservation des données), ni par le mode HIPAA des données de santé américaines.
- **La plateforme.** Il n'existe ni sur Amazon Bedrock, ni dans l'offre Google Cloud gérée par Google.

Si l'une de ces limites te bloque, ton code devient le client, et Claude ne voit que des outils ordinaires. Managed Agents, lui, est en bêta sur Bedrock, où il reçoit ses outils MCP par une gateway d'AWS.

### Dans Claude Code

`claude mcp add --transport http <nom> <url>` ajoute un serveur. Son **scope**, sans rapport avec ceux d'OAuth, dit qui voit ce serveur :

- `local` (par défaut) : toi, dans ce projet ;
- `project` : l'équipe, dans un fichier `.mcp.json` versionné avec le dépôt ;
- `user` : toi, dans tous tes projets.

Si le même nom existe dans plusieurs de ces scopes, l'ordre de priorité est local, puis project, puis user. En session interactive, un serveur de `.mcp.json` demande par défaut une **approbation** avant de démarrer, car un dépôt cloné pourrait sinon lancer un programme sur ton poste. Avec `claude -p` (le mode *headless*) ou l'Agent SDK, personne ne peut répondre, et ces serveurs se chargent **sans demander**. En CI, démarre donc avec `--strict-mcp-config` et ta propre liste dans `--mcp-config` : Claude Code ignore alors celle du dépôt. Pour imposer une liste de serveurs à toute l'entreprise, vois [la configuration à l'échelle](#/m/config-entreprise).

::: case Le serveur qui oublie ses clients quand on passe à trois pods
**Situation.** Un MCP server interne, qui prépare des paniers de commande, marche en test avec un seul pod. En production, un Deployment à trois réplicas derrière un Service renvoie « session inconnue » sur environ deux appels sur trois. Avec un seul réplica, l'erreur disparaît. Les clients utilisent une version récente du protocole ou une ancienne, selon les équipes.

**Ce qu'on élimine.** Un appel réussit quand il retombe sur le pod qui a créé la session, et deux pods sur trois ne la connaissent pas. Cela suffit à expliquer deux échecs sur trois : ni l'authentification ni la charge ne sont en cause.

**Décision.** On rend le serveur sans état, au sens de la révision 2026-07-28 : il n'ouvre plus de session et traite chaque requête seule. Le panier qu'il gardait en mémoire passe dans une base partagée. Une **référence explicite** (*handle*) le désigne : un outil crée le panier et renvoie `panier_id`, que les outils suivants prennent en argument. Le serveur accepte aussi les clients plus anciens le temps de leur mise à jour.

**Ce qu'on n'a pas fait.** L'affinité de session sur l'ingress (*sticky sessions*) aurait masqué le symptôme. Les paniers auraient encore disparu à chaque déploiement, à chaque éviction et à chaque réduction du nombre de pods.
:::

```flow
title: Quand l'état sort du pod, n'importe quel réplica peut répondre
dir: TB
group a "Avant : état en mémoire" danger
node sa "Service" plain
node a1 "Pod 1\nconnaît la session" ok
node a2 "Pods 2 et 3\nsession inconnue" danger
end
group b "Après" ok
node sb "Service" plain
node b1 "N'importe quel pod\nreçoit panier_id" ok
node b2 "Base partagée\nles paniers" data
end
sa -> a1 "1 appel sur 3"
sa -> a2 "2 appels sur 3"
sb -> b1
b1 -> b2
```

### Une référence n'est pas un droit d'accès

`panier_id` passe par le modèle, par le client et souvent par des logs. Il **désigne** un panier. Il ne prouve pas que celui qui le présente en est le propriétaire. Sans contrôle, un identifiant copié dans une conversation ouvre le panier de quelqu'un d'autre. La spécification appelle cette attaque *state handle hijacking*, le détournement de référence. Ton serveur applique donc quatre règles :

| Règle | Ce qu'elle empêche |
|---|---|
| Enregistrer le panier avec son propriétaire, lu dans l'access token vérifié et non dans un argument | Se déclarer propriétaire à la place d'un autre |
| Comparer ce propriétaire à l'utilisateur du token, **à chaque appel** | Utiliser un identifiant copié |
| Tirer l'identifiant au hasard, par exemple un UUIDv4, plutôt que 1042 puis 1043 | Deviner le panier d'un autre |
| Le faire expirer, et l'annoncer dans la description de l'outil qui crée le panier | Se servir longtemps d'un identifiant qui a fui |

La deuxième règle est la principale. Les deux dernières réduisent le risque, mais elles n'arrêtent pas un identifiant copié il y a une minute. Si l'identifiant est inconnu ou expiré, l'outil renvoie un résultat avec `isError: true` qui le dit, et Claude peut créer un nouveau panier. Sur un serveur sans authentification, il n'y a aucun utilisateur à comparer : la référence y vaut une clé d'accès, et seuls le hasard et l'expiration la protègent.

## Quand un appel échoue

Trois sortes d'erreurs reviennent souvent, et elles ne se traitent pas au même endroit.

| Erreur | Forme | Qui la traite |
|---|---|---|
| L'outil a échoué (*tool execution error*) : client introuvable, date invalide | Un résultat ordinaire, avec `isError: true` et un message | **Le modèle**, qui lit le message et corrige son appel |
| Le protocole a échoué (*protocol error*) : méthode inconnue, version non prise en charge | Une erreur JSON-RPC | **Ton code client** |
| L'accès est refusé | Un code HTTP 401 ou 403 | **Ton code client**, qui renouvelle le token ou demande le scope qui manque |

Un message d'erreur d'outil s'adresse donc au modèle. « Erreur 400 » ne l'aide pas. « Date attendue au format AAAA-MM-JJ, reçu 25/12/26 » lui dit comment réussir au second essai.

## Pièges d'examen

- **« Ajouter un MCP server »** n'est pas la réponse automatique. Une seule application et une seule API ne justifient pas un protocole de plus.
- **« Le MCP server est sûr parce qu'il est authentifié »** confond deux choses. OAuth contrôle qui a le droit d'appeler. Le contenu renvoyé par le serveur reste une donnée non fiable qui peut porter une [injection](#/m/injection-menaces).
- **« Se fier à `readOnlyHint` »** délègue ta sécurité au serveur. Utilise une allowlist d'outils et des identifiants en lecture seule.
- **« Transmettre le token de l'utilisateur à l'API en aval »** est le token passthrough, interdit par la spécification.
- **« Activer les sticky sessions »** masque le symptôme. Sors plutôt l'état de la mémoire du serveur.
- **« L'identifiant est impossible à deviner, donc il suffit »** oublie qu'un identifiant se copie. Compare le propriétaire de l'état à l'utilisateur du token.
- Si l'énoncé dit **serveur derrière un pare-feu** et **connector**, il manque un chemin réseau : tunnel, ou client dans ton réseau. Voir [MCP en production](#/m/mcp-production).
- Si l'énoncé demande des **prompts** ou des **resources** par la Messages API, le connector ne suffit pas : il ne transporte que les tools.

## Fiche de révision

| À savoir | Valeur ou règle |
|---|---|
| Rôles | L'hôte est l'application. Il crée un client pour chaque serveur |
| Format des messages | JSON-RPC 2.0 |
| Tool, resource, prompt | Le modèle appelle un tool, l'application lit une resource, l'utilisateur choisit un prompt |
| Le serveur interroge l'utilisateur | C'est l'elicitation (toujours active), par formulaire ou par URL |
| Dépréciés en 2026-07-28 | Évite sampling, roots, logging et l'enregistrement dynamique OAuth |
| État | Le protocole n'en garde aucun. Le serveur crée une référence, que Claude redonne en argument d'outil |
| Référence (`panier_id`) | Elle désigne un panier, sans donner de droit. À chaque appel, le serveur compare son propriétaire à l'utilisateur du token |
| Découverte | `server/discover` dit ce que le serveur sait faire, `tools/list` donne ses outils |
| Il manque une information | Le serveur répond `input_required`. Le client refait l'appel, avec la réponse et `requestState` |
| stdio | Serveur local, en général pour un seul client. Mets les secrets dans des variables d'environnement et les logs sur `stderr` |
| HTTP streamable | Serveur distant, un seul *endpoint*, OAuth. La gateway filtre par outil grâce aux en-têtes `Mcp-Method` et `Mcp-Name` |
| OAuth | Le serveur vérifie les tokens (resource server). Il refuse un token émis pour un autre service et ne transmet jamais celui du client |
| 401 et 403 | 401 : renouvelle le token ou reconnecte-toi. 403 : demande le scope (droit) qui manque |
| MCP connector | L'API appelle un serveur HTTP public ou derrière un tunnel, tools seulement. Hors ZDR, absent de Bedrock et de l'offre gérée par Google |
| Managed Agents | Déclare le serveur sur l'agent, et mets ses identifiants dans un vault (coffre) |
| Claude Code | Trois scopes : local, project (`.mcp.json`), user. Sans session interactive, `.mcp.json` se charge sans demander d'accord |

**Le réflexe** : devant un problème MCP, demande d'abord **qui est le client**. Tu sauras d'où part la connexion, où se trouve le secret et quel contrôle tu peux ajouter.
