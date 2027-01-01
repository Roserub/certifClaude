---
id: mcp-production
title: MCP en production
summary: Exposer un MCP server partagé sans trou de sécurité, le surveiller, et préparer une plateforme de secours qui marche vraiment.
intro: "Sur ton poste, un MCP server n'a qu'un client : toi. En production, des centaines de personnes passent par lui. Il faut un chemin, des droits et des yeux."
minutes: 25
objectives: [D2.3]
sources:
  - title: HTTP streamable, spécification MCP 2026-07-28
    url: https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http
  - title: Architecture des tunnels MCP (Claude Docs)
    url: https://platform.claude.com/docs/en/agents-and-tools/mcp-tunnels/concepts
  - title: Sécurité des tunnels MCP (Claude Docs)
    url: https://platform.claude.com/docs/en/agents-and-tools/mcp-tunnels/security
  - title: MCP connector (Claude Docs)
    url: https://platform.claude.com/docs/en/agents-and-tools/mcp-connector
  - title: Contrôler les MCP servers d'une organisation (Claude Code)
    url: https://code.claude.com/docs/en/managed-mcp
---

## En une minute

- Un MCP server de production est un service HTTP **sans état** (*stateless*), qui vérifie lui-même les tokens d'accès et trace chaque appel.
- Un **tunnel** donne un chemin réseau vers un serveur privé. Il ne donne aucune autorisation : le chemin et les droits se règlent séparément.
- Trois **allowlists** se complètent : les serveurs sur le poste, les outils dans l'agent, les hôtes sur le réseau. Sans réglage, elles laissent tout passer : à toi de tout refuser, puis d'autoriser au cas par cas.
- Le signal le plus trompeur est un **silence** : un outil qui n'est plus appelé, sans aucune erreur.
- Une plateforme de secours ne vaut que si elle offre **toutes les fonctions** que ton agent utilise, et si des tests le prouvent.

## Ce qui change quand MCP passe en production

Sur ton poste, un MCP server est un processus lancé par Claude Code avec tes droits. En production, il devient un service partagé, appelé par des agents qui agissent pour des centaines de personnes. Trois questions apparaissent : **comment l'atteindre**, **qui a le droit de l'appeler**, et **comment voir** qu'il va mal. (Le modifier pendant qu'il sert est un sujet à part : voir [changer sans casser](#/m/changements).)

```flow
title: Chaque étage contrôle sa part, sans compter sur le suivant
caption: Le chemin d'un appel MCP en production. L'audience est le destinataire du token, les scopes sont les actions qu'il permet. En pointillé, les échanges annexes.
dir: TB
node a "Agent\nallowlist d'outils" claude
node g "Gateway MCP\nrouting, quotas, journal" code
node s "MCP server, 3 réplicas\nvérifie audience et scopes" code
node b "API métier\nses propres droits" data
node i "Fournisseur d'identité" ext
node o "Collecteur OpenTelemetry" plain
a -> g "tool call + token"
g -> s "routing par en-tête"
s -> b "autre token, droits minimaux"
i --> s "clés de vérification"
g --> o "trace"
s --> o "trace"
```

### Le serveur lui-même

Tu sais déjà déployer un service HTTP. Voici ce que MCP y ajoute :

- **Pas de session.** Depuis sa révision 2026-07-28, le protocole MCP n'a plus de session, donc n'importe quel réplica traite n'importe quelle requête. Un état métier, comme un dossier en cours, se désigne par un identifiant passé en argument. Un serveur qui accepte encore des clients plus anciens peut garder des sessions pour eux : dans les révisions précédentes, elles étaient facultatives. Voir [les bases de MCP](#/m/mcp-bases).
- **Un flux coupé perd la requête.** L'en-tête `Last-Event-ID`, qui servait à reprendre un flux SSE (*server-sent events*), n'existe plus dans cette révision. Le client doit envoyer un nouvel appel. Laisse donc aux pods le temps de finir avant de s'arrêter, et rends les écritures **idempotentes** : une clé fournie en argument permet de reconnaître un appel déjà traité.
- **Pas de tampon sur le chemin.** Un proxy qui met les réponses SSE en tampon retarde les notifications de progression. Fais envoyer par le serveur l'en-tête `X-Accel-Buffering: no`, que nginx respecte par défaut.
- **`Origin` vérifié.** Cet en-tête dit de quel site vient la requête d'un navigateur. Si ce site n'est pas dans ta liste, le serveur répond par une erreur 403. Il bloque ainsi le **DNS rebinding**, une attaque où une page web fait passer ses requêtes pour locales.

## Atteindre un serveur privé

Le **MCP connector** est la fonction de l'API Messages qui appelle elle-même les outils d'un MCP server. Avec lui, ou avec Managed Agents hébergé par Anthropic, la connexion part de l'infrastructure d'Anthropic, qui n'atteint pas directement un serveur placé dans ton réseau privé.

Vérifie d'abord que le connector, encore en bêta, est possible. Il demande trois choses :

- une plateforme qui le propose dans l'API Messages, donc ni Amazon Bedrock ni Vertex AI géré par Google (que Google appelle maintenant Agent Platform) ;
- un serveur **distant**, appelé à une adresse en `https://`. Un serveur stdio ne convient pas : il tourne sur un poste et parle par son entrée et sa sortie standard. Si ton serveur est privé, l'exposition publique ou le tunnel fournit l'adresse ;
- aucune exigence de **zero data retention** (ZDR). C'est l'engagement d'Anthropic de ne plus conserver tes prompts ni les réponses une fois la réponse renvoyée, sauf obligation légale ou lutte contre les abus. Cet engagement ne couvre pas le connector.

Selon les réponses, trois chemins s'ouvrent.

```flow
title: Trois chemins vers un serveur privé, et OAuth au bout de chacun
caption: Le MCP connector est possible si la plateforme le propose, si le serveur est distant (pas en stdio) et si tu n'exiges pas de zero data retention.
dir: TB
node q1 "Le MCP connector est-il possible ?" plain
node c "Client MCP chez toi\nton code appelle le serveur" code
node q2 "Un point d'entrée public est-il permis ?" plain
node p "Exposition publique\nadresses filtrées" ext
node t "Tunnel MCP\nconnexion sortante" claude
node o "Le serveur vérifie le token OAuth" ok
q1 -> c "non"
q1 -> q2 "oui"
q2 -> p "oui"
q2 -> t "non"
c -> o
p -> o
t -> o
```

| Solution | Comment elle marche | Ce qui reste à ta charge |
|---|---|---|
| **Exposition publique** | Ton URL HTTPS n'accepte que les adresses IP de sortie publiées par Anthropic | Protéger un point d'entrée exposé. Le filtre ne prouve pas qui appelle, car tous les clients d'Anthropic partagent ces adresses. Sur quelques clouds, des appels viennent aussi d'adresses non publiées |
| **Tunnel MCP** | La connexion part de ton réseau, sans port entrant | Faire tourner les conteneurs du tunnel, renouveler ses certificats et ses tokens |
| **Client MCP chez toi** | Ton code appelle le serveur et passe les outils à Claude | Écrire la boucle d'outils et gérer les tokens d'accès |

### Le tunnel, pas à pas

Un tunnel a deux directions qu'on confond souvent. La **connexion** est sortante. Sur Claude Platform, le composant `cloudflared`, installé chez toi, ouvre le lien vers l'*edge* du tunnel, un relais du réseau de Cloudflare. Dans Claude Enterprise, c'est `tunnel-client` qui ouvre la connexion vers Anthropic. Les **requêtes** voyagent ensuite dans l'autre sens, d'Anthropic vers ton réseau.

```seq
title: Le tunnel ouvre un chemin, le serveur décide qui passe
caption: Sur Claude Platform. Ton bout du tunnel réunit cloudflared, qui ouvre le lien, et un proxy, qui déchiffre. Entre Anthropic et ton réseau, tout passe par un relais de Cloudflare qui ne peut pas lire le contenu.
actor a "Anthropic" claude
actor p "Ton bout du tunnel" code
actor s "MCP server privé" data
p -> a "ouvre la connexion sortante"
note p "aucun port entrant ouvert" ok
a -> p "requête MCP chiffrée"
note p "déchiffre, puis vérifie que l'adresse visée est permise"
p -> s "routing par nom d'hôte"
note s "vérifie le token OAuth" ok
s --> a "réponse par le même chemin"
```

Sur Claude Platform, un second chiffrement TLS, dit interne, relie Anthropic à ton proxy. Le relais de Cloudflare ne lit ni les requêtes ni les réponses, car toi seul détiens la clé privée du certificat. Il voit quand même des métadonnées, comme ton adresse de sortie, les horaires et les volumes. Le proxy choisit le serveur d'après le nom d'hôte et n'appelle que des adresses d'une plage permise. Garde cette plage aussi étroite que possible : c'est la première défense du proxy contre une **SSRF** (*server-side request forgery*), une requête détournée vers une adresse interne.

Fin 2026, il existe deux offres de tunnels, qui ne se remplacent pas. Celle de Claude Enterprise s'active sur demande et sert aux connecteurs de claude.ai. Celle de Claude Platform sert à l'API Messages et à Managed Agents. Elle est en *research preview*, donc sans engagement de disponibilité ni de support, et n'existe que sur l'API Claude, pas chez les fournisseurs de cloud. Vérifie ce statut avant tout engagement.

::: trap « Le tunnel est chiffré, donc le serveur est protégé »
Le tunnel règle le chemin. Il ne dit pas qui appelle, ni si cette personne en a le droit. La documentation d'Anthropic demande d'ailleurs OAuth sur **chaque** serveur placé derrière un tunnel : cette vérification permet d'autoriser utilisateur par utilisateur. La retirer revient à supprimer l'authentification d'une API parce qu'elle est derrière un VPN.
:::

## Qui a le droit : trois allowlists

Chaque allowlist filtre autre chose : des serveurs, des outils ou des hôtes.

```flow
title: Un appel passe trois filtres, et chacun regarde autre chose
caption: Un outil ajouté par le fournisseur s'arrête au deuxième filtre, si la liste refuse tout par défaut.
dir: TB
node d "Un agent veut appeler un outil" claude
node q1 "Ce serveur est-il permis ?\npar son URL ou sa commande" plain
node q2 "Cet outil est-il permis ?\npar son nom exact" plain
node q3 "Cet hôte est-il joignable ?\npar la politique réseau" plain
node ok "L'appel part\nle serveur vérifie encore le token" ok
node non "Refusé" danger
d -> q1
q1 -> q2 "oui"
q2 -> q3 "oui"
q3 -> ok "oui"
q1 -> non "non"
q2 -> non "non"
q3 -> non "non"
```

| Étage | Ce qu'il filtre | Où le régler |
|---|---|---|
| **Poste de développeur** | Les serveurs que Claude Code peut charger | `allowedMcpServers`, la liste, et `allowManagedMcpServersOnly`, qui empêche chacun de l'élargir. Les deux vont dans les managed settings, les réglages imposés par l'entreprise |
| **Agent** | Les outils visibles par le modèle | Le bloc `mcp_toolset`, qui règle les outils d'un serveur : `default_config: {"enabled": false}`, puis `enabled: true` dans `configs` pour chaque outil voulu |
| **Réseau** | Les hôtes joignables | La politique de sortie réseau (*egress*), ou `allowed_hosts` dans un environnement Managed Agents en réseau `limited` |

Dans Claude Code, identifie un serveur par `serverUrl` ou `serverCommand`. Une entrée `serverName` n'est **pas un contrôle de sécurité** : le nom est une étiquette choisie par l'utilisateur, qui peut appeler « github » n'importe quel serveur. Il existe aussi une denylist, `deniedMcpServers`, qui l'emporte sur l'allowlist. Certains serveurs ne passent pas par l'allowlist, comme ceux que l'organisation fournit elle-même avec `managedMcpServers`. La mise en place est dans [la configuration d'entreprise](#/m/config-entreprise).

Dans Managed Agents hébergé par Anthropic, un environnement créé par l'API sans réglage réseau est en `unrestricted` : presque tout Internet lui est ouvert. La liste `allowed_hosts` ne sert qu'en mode `limited`. Ajoutes-y l'hôte de chaque MCP server, ou active `allow_mcp_servers`. Sinon, la création de la session échoue avec une erreur 400.

L'allowlist d'outils protège aussi d'un changement facile à manquer. Un serveur tiers se met à jour et ajoute `delete_project`. Avec la configuration par défaut, **tous les outils sont actifs**, donc ton agent vient de gagner un pouvoir de suppression sans aucun déploiement de ta part. Dans Managed Agents hébergé par Anthropic, chaque appel MCP demande par défaut une approbation (`always_ask`), mais le modèle voit quand même l'outil.

::: key
Refuse tout par défaut, puis autorise chaque outil par son nom exact. Un outil ajouté par un fournisseur reste ainsi invisible jusqu'à ta revue.
:::

Un détail à tester : le MCP connector **accepte un nom d'outil inconnu** dans `configs`, puisque les outils d'un serveur peuvent changer. Une faute de frappe dans l'allowlist ne produit donc aucune erreur : l'outil manque, et l'agent travaille sans lui. Au démarrage, compare la liste attendue à la liste reçue.

## Voir ce qui se passe

Un appel MCP traverse l'agent, la gateway, le serveur et l'API métier. Transmets l'identifiant de trace d'un bout à l'autre (*context propagation*), dans la clé standard `traceparent`. MCP lui réserve une place dans `_meta`, les métadonnées de la requête. Tu obtiens une seule trace, de la question posée à la requête SQL.

Pour chaque appel, enregistre l'identité appelante, la version de l'agent, le nom **et la version** de l'outil, la durée, la taille du résultat et `isError`, le champ par lequel l'outil signale un échec. Masque les arguments sensibles. Dans Claude Code, `OTEL_LOG_TOOL_DETAILS=1` (désactivé par défaut) ajoute les noms de serveurs et d'outils MCP aux événements d'outils, mais aussi les **arguments** des appels et les commandes Bash. Filtre-les dans ton collecteur avant de les stocker.

Cinq signaux à surveiller :

| Signal | Ce qu'il révèle souvent |
|---|---|
| Le taux de `isError` monte sur un seul outil | Le schéma ou les droits ont changé côté serveur |
| Les appels à un outil tombent à zéro, sans erreur | L'outil a été renommé ou retiré, ou sa description est devenue floue |
| La taille moyenne du résultat double | La pagination a disparu, et chaque appel remplit davantage le contexte |
| Des erreurs 401 apparaissent partout au même instant | Une clé a été remplacée, ou la gateway ne lit pas le bon en-tête |
| Le cache est réécrit en entier à chaque tour, sans lecture | La liste d'outils, ou le system prompt, change pendant les conversations |

Le deuxième signal est le plus trompeur : rien n'échoue. Mets une alerte sur la **disparition** des appels à un outil habituel, pas seulement sur ses échecs. La mise en place est dans [la télémétrie](#/m/telemetrie).

## Gateway, routing et parité entre plateformes

Deux gateways différentes portent le même nom. La **gateway MCP** se place devant tes serveurs d'outils. La **gateway LLM** se place devant l'API du modèle, pour centraliser clés, budgets, journaux et choix de plateforme.

Côté MCP, les en-têtes `Mcp-Method` et `Mcp-Name` permettent de router et de limiter par outil sans lire le corps de la requête. Mais un client pourrait y écrire autre chose que dans le corps. Depuis la révision 2026-07-28, le serveur doit rejeter une telle requête, ce que les révisions plus anciennes n'exigent pas. Fais donc vérifier `MCP-Protocol-Version` par ta gateway, et refuse une version absente ou plus ancienne.

Côté modèle, une gateway doit laisser passer ce qu'elle ne connaît pas : en-têtes bêta, nouveaux champs, nouveaux types de blocs. En 2026, par exemple, une version majeure des SDK s'est mise à envoyer la clé d'API dans `Authorization` au lieu de `X-Api-Key`. Une gateway qui ne lit que l'ancien en-tête renvoie une erreur 401 à chaque application qui passe à cette version.

Basculer vers une autre plateforme n'est sûr que si elle offre **toutes les fonctions que ton agent utilise** : c'est la parité (*feature parity*). Voici l'état fin 2026, à revérifier avant chaque décision.

| Fonction | API Claude et Claude Platform on AWS | Amazon Bedrock | Vertex AI, géré par Google | Foundry |
|---|---|---|---|---|
| Messages, outils, prompt caching avec des breakpoints que tu places | oui | oui | oui | oui |
| Tool search | oui | oui, sauf avec Converse, l'API propre à Bedrock | oui | oui |
| MCP connector (API Messages) | bêta | non | non | bêta |
| Code execution, Skills par l'API | oui | non | non | oui, si Claude est hébergé par Anthropic et non sur Azure |
| Managed Agents | bêta | bêta, où les outils MCP passent par un service AWS, AgentCore Gateway | non | non |
| Message Batches (traitement par lots) | oui | non, mais Bedrock a son propre service de lots | non, mais Google a son propre service de lots | non |

Une autre offre manque au tableau : Claude sur Google Cloud **géré par Anthropic**. Elle a tout ce que l'offre gérée par Google n'a pas dans ce tableau : la code execution, les Skills, Message Batches et, en bêta, le MCP connector et Managed Agents. Demande donc qui gère la plateforme, pas seulement quel cloud la facture.

Une seule fonction indispensable absente suffit à écarter une plateforme. Si ton agent dépend du MCP connector, Bedrock n'est pas un fallback valide, sauf si ton code contient son propre client MCP. À chaque changement, fais tourner le **même jeu de tests sur chaque plateforme**, avec les vrais outils.

::: case Le serveur des plannings, derrière un pare-feu
**Situation.** Un hôpital veut que son agent, bâti sur l'API Claude avec le MCP connector, lise les plannings des soignants. Le MCP server est dans le réseau de l'hôpital, où aucun port entrant ne peut être ouvert. Un chef de service ne doit voir que son équipe. L'équipe réseau propose un tunnel, « donc plus besoin de tokens, tout est chiffré ».

**Ce qu'on élimine.** Une URL publique filtrée par adresses demande un point d'entrée, ce que le réseau interdit. Un client MCP écrit par l'hôpital marcherait, mais il oblige à refaire la boucle d'outils sans rien apporter ici : rien n'empêche d'utiliser le connector.

**Cause du désaccord.** L'équipe réseau confond le chemin et le droit de passer. Le tunnel amène la requête jusqu'au serveur. Il ne dit pas quel chef de service la demande.

**Décision.** Le tunnel donne le chemin, et le serveur vérifie un token OAuth propre à chaque utilisateur, avec son audience et ses scopes. L'agent ne voit que deux outils de lecture, activés par leur nom. Une alerte se déclenche si l'outil des plannings n'est plus appelé pendant une matinée. Et comme les tunnels de Claude Platform sont en research preview, l'équipe écrit d'avance le plan de secours : un client MCP dans son propre code.

**Ce qu'on n'a pas fait.** Mettre un seul compte de service qui voit tous les plannings, en demandant à Claude de filtrer par équipe. Le filtre serait une consigne, pas un contrôle.
:::

## Pièges d'examen

- **« Basculer sur une autre plateforme en cas de panne »** suppose une parité testée. Cherche dans l'énoncé la fonction absente.
- **« Filtrer les serveurs par leur nom »** ne contrôle rien. Filtre par URL ou par commande.
- **« Ouvrir un port entrant pour Anthropic »** est exclu si l'énoncé l'interdit. Choisis le tunnel, et garde OAuth derrière.
- **« Le tunnel est chiffré, donc l'accès est contrôlé »** confond le chemin et le droit. OAuth reste sur chaque serveur.
- **« Aucune erreur, donc tout va bien »** oublie l'outil que plus personne n'appelle.

## Fiche de révision

| À savoir | Règle |
|---|---|
| MCP server en production | Il ne garde aucune session, ses écritures se rejouent sans doublon (idempotentes), et il vérifie lui-même le token |
| MCP connector possible ? | Il faut une plateforme qui l'offre (ni Bedrock ni Vertex AI géré par Google), un serveur distant en `https://` et aucune exigence ZDR |
| Tunnel MCP | Il ouvre une connexion sortante, chiffrée jusqu'à ton proxy. Il ne remplace pas OAuth |
| Allowlists | Désigne les serveurs par URL ou commande, refuse les outils par défaut, limite les hôtes joignables |
| Nom d'outil inconnu dans `configs` | Le MCP connector l'accepte sans erreur, donc vérifie la liste au démarrage |
| En-têtes MCP | Ta gateway route les appels avec `Mcp-Method` et `Mcp-Name`, après avoir refusé toute `MCP-Protocol-Version` absente ou ancienne |
| Fallback de plateforme | Il ne vaut que si des tests prouvent que l'autre plateforme offre toutes les fonctions utilisées (parité) |
| Trace d'un appel | Identité, version de l'agent, nom et version de l'outil, durée, taille, `isError` |
| Alerte à ne pas oublier | Elle sonne quand un outil habituel n'est plus appelé |

**Le réflexe** : pour chaque appel MCP, demande par quel chemin il passe, qui l'autorise, et qui s'apercevrait de son absence.
