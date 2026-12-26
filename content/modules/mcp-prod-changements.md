---
id: mcp-prod-changements
title: MCP en production et gestion du changement
summary: Exposer des serveurs MCP sans trou de sécurité, puis changer outils, prompts et plateformes sans casser les agents.
intro: "Un serveur MCP en production est une porte ouverte sur tes systèmes, et d'autres en dépendent. On la sécurise et on la change avec prudence."
minutes: 45
objectives: [D2.3, A4.7]
sources:
  - title: HTTP streamable, spécification MCP 2026-07-28
    url: https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http
  - title: Versions et compatibilité MCP
    url: https://modelcontextprotocol.io/specification/2026-07-28/basic/versioning
  - title: Architecture des tunnels MCP (Claude Docs)
    url: https://platform.claude.com/docs/en/agents-and-tools/mcp-tunnels/concepts
  - title: Sécurité des tunnels MCP (Claude Docs)
    url: https://platform.claude.com/docs/en/agents-and-tools/mcp-tunnels/security
  - title: MCP connector, figer la liste d'outils (Claude Docs)
    url: https://platform.claude.com/docs/en/agents-and-tools/mcp-connector
  - title: Contrôler les serveurs MCP d'une organisation (Claude Code)
    url: https://code.claude.com/docs/en/managed-mcp
---

## En une minute

- Un serveur MCP de production est un service HTTP **sans état** (*stateless*), qui vérifie lui-même les tokens d'accès et trace chaque appel.
- Un **tunnel** donne un chemin réseau vers un serveur privé. Il ne donne aucune autorisation : le chemin et les droits se règlent séparément.
- Une **description d'outil se traite comme du code** : la modifier change le comportement de l'agent, même si le schéma de ses arguments reste identique.
- Un changement qui casse les appels (*breaking change*) passe par un **ajout**, pas par un remplacement : la nouvelle version de l'outil cohabite avec l'ancienne, et une allowlist n'en montre qu'une à chaque agent.
- On déploie par **conversation**, pas par requête. Une conversation finit sur la version où elle a commencé.
- Un rollback n'existe que si l'ancienne version de **tout** (prompt, outils, modèle) est encore en service.

## Ce qui change quand MCP passe en production

Sur ton poste, un serveur MCP est un processus lancé par Claude Code avec tes droits. En production, il devient un service partagé, appelé par des agents qui agissent pour des centaines de personnes. Trois questions apparaissent : **comment l'atteindre**, **qui a le droit de l'appeler**, et **comment le modifier** pendant qu'il sert.

```flow
title: Chaque étage contrôle sa part, sans compter sur le suivant
caption: Le chemin d'un appel MCP en production. L'audience est le destinataire du token, les scopes sont les actions qu'il permet. En pointillé, les échanges annexes.
dir: TB
node a "Agent\nallowlist d'outils" claude
node g "Gateway MCP\nroutage, quotas, journal" code
node s "Serveur MCP, 3 réplicas\nvérifie audience et scopes" code
node b "API métier\nses propres droits" data
node i "Fournisseur d'identité" ext
node o "Collecteur OpenTelemetry" plain
a -> g "appel d'outil + token"
g -> s "routage par en-tête"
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
- **`Origin` vérifié.** Cet en-tête dit de quel site vient la requête d'un navigateur. S'il est présent et n'est pas permis, le serveur répond par une erreur 403. Il bloque ainsi le **DNS rebinding**, une attaque où une page web fait passer ses requêtes pour locales.

## Atteindre un serveur privé

Le **MCP connector** est la fonction de l'API Messages qui appelle elle-même les outils d'un serveur MCP. Avec lui, ou avec Managed Agents hébergé par Anthropic, la connexion part de l'infrastructure d'Anthropic, qui n'atteint pas directement un serveur placé dans ton réseau privé.

Vérifie d'abord que le connector, encore en bêta, est possible. Il demande trois choses :

- une plateforme qui le propose dans l'API Messages, donc ni Amazon Bedrock ni Vertex AI géré par Google (renommé Agent Platform, puis Gemini platform) ;
- un serveur **distant**, appelé à une adresse en `https://`, et non un serveur stdio, lancé sur un poste et joint par son entrée et sa sortie standard. Si le serveur est privé, l'exposition publique ou le tunnel fournit cette adresse ;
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
| **Exposition publique** | Une URL HTTPS n'accepte que les adresses de sortie publiées par Anthropic | Un point d'entrée exposé, et un filtre qui ne prouve pas qui appelle : tous les clients d'Anthropic partagent ces adresses. Sur Claude Platform on AWS et quelques autres clouds, certains appels viennent d'adresses non publiées |
| **Tunnel MCP** | La connexion part de ton réseau, sans port entrant | Les conteneurs du tunnel, ses certificats et ses tokens |
| **Client MCP chez toi** | Ton code appelle le serveur et passe les outils à Claude | La boucle d'outils et la gestion des tokens d'accès |

### Le tunnel, pas à pas

Un tunnel a deux directions qu'on confond souvent. La **connexion** est sortante. Sur Claude Platform, le composant `cloudflared`, installé chez toi, ouvre le lien vers l'*edge* du tunnel, un relais du réseau de Cloudflare. Dans Claude Enterprise, c'est `tunnel-client` qui ouvre la connexion vers Anthropic. Les **requêtes** voyagent ensuite dans l'autre sens, d'Anthropic vers ton réseau.

```seq
title: Le tunnel ouvre un chemin, le serveur décide qui passe
caption: Sur Claude Platform. Ton bout du tunnel réunit cloudflared, qui ouvre le lien, et un proxy, qui déchiffre. Entre Anthropic et ton réseau, tout passe par un relais de Cloudflare qui ne peut pas lire le contenu.
actor a "Anthropic" claude
actor p "Ton bout du tunnel" code
actor s "Serveur MCP privé" data
p -> a "ouvre la connexion sortante"
note p "aucun port entrant ouvert" ok
a -> p "requête MCP chiffrée"
note p "déchiffre, puis vérifie que l'adresse visée est permise"
p -> s "routage par nom d'hôte"
note s "vérifie le token OAuth" ok
s --> a "réponse par le même chemin"
```

Sur Claude Platform, un second chiffrement TLS, dit interne, relie Anthropic à ton proxy. L'edge ne lit ni les requêtes ni les réponses, car toi seul détiens la clé privée du certificat. Il voit quand même des métadonnées, comme ton adresse de sortie, les horaires et les volumes. Le proxy choisit le serveur d'après le nom d'hôte et n'appelle que des adresses d'une plage permise. Garde cette plage aussi étroite que possible : c'est la première défense du proxy contre une **SSRF** (*server-side request forgery*), une requête détournée vers une adresse interne.

Fin 2026, il existe deux offres de tunnels, qui ne se remplacent pas. Celle de Claude Enterprise s'active sur demande et sert aux connecteurs de claude.ai. Celle de Claude Platform sert à l'API Messages et à Managed Agents. Elle est en *research preview*, donc sans engagement de disponibilité ni de support, et n'existe que sur l'API Claude, pas chez les fournisseurs de cloud. Vérifie ce statut avant tout engagement.

::: trap « Le tunnel est chiffré, donc le serveur est protégé »
Le tunnel règle le chemin. Il ne dit pas qui appelle, ni si cette personne en a le droit. La documentation d'Anthropic demande d'ailleurs OAuth sur **chaque** serveur placé derrière un tunnel : cette vérification permet d'autoriser utilisateur par utilisateur. La retirer revient à supprimer l'authentification d'une API parce qu'elle est derrière un VPN.
:::

## Qui a le droit : trois allowlists

Chaque allowlist filtre autre chose : des serveurs, des outils ou des hôtes.

| Étage | Ce qu'il filtre | Où le régler |
|---|---|---|
| **Poste de développeur** | Les serveurs que Claude Code peut charger | `allowedMcpServers`, la liste, et `allowManagedMcpServersOnly`, qui empêche chacun de l'élargir. Les deux vont dans les managed settings |
| **Agent** | Les outils visibles par le modèle | Le bloc `mcp_toolset`, qui règle les outils d'un serveur : `default_config: {"enabled": false}`, puis `enabled: true` dans `configs` pour chaque outil voulu |
| **Réseau** | Les hôtes joignables | La politique de sortie réseau (*egress*), ou `allowed_hosts` dans un environnement Managed Agents en réseau `limited` |

Dans Claude Code, identifie un serveur par `serverUrl` ou `serverCommand`. Une entrée `serverName` n'est **pas un contrôle de sécurité** : le nom est une étiquette choisie par l'utilisateur, qui peut appeler « github » n'importe quel serveur. Il existe aussi une denylist, `deniedMcpServers`, qui l'emporte sur l'allowlist. Certains serveurs ne passent pas par l'allowlist, comme ceux que l'organisation fournit elle-même avec `managedMcpServers`. La mise en place est dans [la configuration d'entreprise](#/m/config-entreprise).

Dans Managed Agents hébergé par Anthropic, un environnement créé par l'API sans réglage réseau est en `unrestricted` : presque tout Internet lui est ouvert. La liste `allowed_hosts` ne sert qu'en mode `limited`. Ajoutes-y l'hôte de chaque serveur MCP, ou active `allow_mcp_servers`. Sinon, la création de la session échoue avec une erreur 400.

Pour les outils, l'allowlist protège aussi d'un événement que personne ne surveille. Un serveur tiers se met à jour et ajoute `delete_project`. Avec la configuration par défaut, **tous les outils sont actifs**, donc ton agent vient de gagner un pouvoir de suppression sans aucun déploiement de ta part. Dans Managed Agents hébergé par Anthropic, chaque appel MCP demande par défaut une approbation (`always_ask`), mais l'outil est tout de même proposé au modèle.

::: key
Refuse tout par défaut, puis autorise chaque outil par son nom exact. Un outil ajouté par un fournisseur reste ainsi invisible jusqu'à ta revue.
:::

Un détail à tester : le MCP connector **accepte un nom d'outil inconnu** dans `configs`, puisque les outils d'un serveur peuvent changer. Une faute de frappe dans l'allowlist ne produit donc aucune erreur : l'outil manque, et l'agent travaille sans lui. Au démarrage, compare la liste attendue à la liste reçue.

## Voir ce qui se passe

Un appel MCP traverse l'agent, la gateway, le serveur et l'API métier. Transmets l'identifiant de trace d'un bout à l'autre (*context propagation*), dans la clé standard `traceparent`. MCP lui réserve une place dans `_meta`, les métadonnées de la requête. Tu obtiens une seule trace, de la question posée à la requête SQL.

Pour chaque appel, enregistre l'identité appelante, la version de l'agent, le nom **et la version** de l'outil, la durée, la taille du résultat et `isError`, le champ par lequel l'outil signale un échec. Masque les arguments sensibles. Dans Claude Code, `OTEL_LOG_TOOL_DETAILS=1` (désactivé par défaut) ajoute les noms de serveurs et d'outils MCP à la télémétrie, mais aussi les **arguments** des appels et les commandes Bash. Filtre-les dans ton collecteur avant de les stocker.

Cinq signaux à surveiller :

| Signal | Ce qu'il révèle souvent |
|---|---|
| Le taux de `isError` monte sur un seul outil | Le schéma ou les droits ont changé côté serveur |
| Les appels à un outil tombent à zéro, sans erreur | L'outil a été renommé ou retiré, ou sa description est devenue floue |
| La taille moyenne du résultat double | La pagination a disparu, et chaque appel remplit davantage le contexte |
| Des erreurs 401 apparaissent partout au même instant | Une clé a été remplacée, ou la gateway ne lit pas le bon en-tête |
| Le cache est réécrit en entier à chaque tour, sans lecture | La liste d'outils, ou le system prompt, change pendant les conversations |

Le deuxième signal est le plus trompeur : rien n'échoue. Mets une alerte sur la **disparition** des appels à un outil habituel, pas seulement sur ses échecs. La mise en place est dans [la télémétrie](#/m/telemetrie).

## Changer un outil sans casser les agents

### Pourquoi c'est différent d'une API classique

Une API a des clients écrits par des développeurs. Un outil a un client qui **relit la documentation à chaque requête** : le modèle. Il s'adapte donc à un champ de plus, là où un programme au typage strict peut échouer. Mais il réagit aussi à des changements qu'aucun compilateur ne voit, comme une phrase de description.

| Changement | Risque | Que faire |
|---|---|---|
| Ajouter un paramètre **optionnel** | Faible | Déployer, avec des **evals** de sélection : des cas de test qui vérifient quel outil est choisi |
| Reformuler la description | Le comportement change sans aucune erreur | La traiter comme un changement de prompt : evals, puis canary |
| Ajouter un paramètre **obligatoire** | Les appels faits d'après l'ancien schéma échouent : conversations en cours, listes figées, code | Nouvelle version de l'outil |
| Renommer ou retirer un outil, un champ, une valeur d'`enum` | Consignes, allowlists, hooks et code cessent de correspondre | Nouvelle version de l'outil, puis retrait de l'ancienne plus tard |
| Changer le **sens** d'un champ : des euros deviennent des centimes, une date locale passe en UTC | **Panne silencieuse** (*silent failure*) : le schéma reste valide | Donner un nouveau nom au champ |

La dernière ligne est la pire. `montant: 1500` passe toutes les validations, et l'agent rembourse cent fois trop, ou cent fois trop peu. Mets l'unité dans le nom : `montant_centimes`.

### Séparer les environnements

Un agent de test branché par erreur sur la production écrit pour de vrai. Donne une identité différente à chaque environnement, et fais-la vérifier par **le serveur** : il lit l'environnement dans le token et refuse, par une erreur 403, une identité de test sur la production. Une adresse différente dans la configuration ne suffit pas : elle se copie par erreur.

### Ajouter, basculer, retirer

C'est la méthode *expand and contract* des schémas de base de données. La version vit dans le **nom de l'outil**, par exemple `create_ticket_v2`, et les deux versions cohabitent sur le même serveur pendant la bascule.

```stack
title: Ajouter v2, basculer agent par agent, retirer v1 en dernier
caption: v1 et v2 sont deux versions d'un même outil. Le temps va de gauche à droite. Le serveur montre les deux, chaque agent n'en voit qu'une.
row "Le serveur expose"
seg "v1" 15 code
seg "v1 et v2" 65 data
seg "v2" 20 claude
row "L'agent support voit"
seg "v1" 35 code
seg "v2" 65 claude
row "L'agent facturation voit"
seg "v1" 55 code
seg "v2" 45 claude
row "Appels à v1"
seg "habituels" 35 code
seg "en baisse" 20 human
seg "aucun" 25 ok
seg "v1 retirée" 20 danger
```

1. **Ajouter** v2 à côté de v1.
2. **Isoler** : l'allowlist de chaque agent ne montre qu'une version.
3. **Basculer** un agent à la fois, après ses evals.
4. **Mesurer** les appels à v1. S'il en reste, cherche qui appelle : un agent oublié, un script, une conversation longue.
5. **Retirer** v1 après une période sans aucun appel, par exemple 30 jours.

L'étape 2 est propre aux agents. Si tu montres `create_ticket` et `create_ticket_v2` ensemble, le modèle peut choisir le mauvais, et les deux définitions occupent son contexte. C'est donc l'allowlist qui choisit : l'agent en version 7 voit v1, l'agent en version 8 voit v2.

### Une conversation garde ses outils

Changer la liste d'outils au milieu d'une conversation a deux coûts. D'abord, le champ `tools` est placé en tête du prompt, donc **tout le cache de la conversation est perdu** ([pourquoi](#/m/prompt-caching)). Ensuite, sur les modèles à thinking conservé (*preserved thinking*), comme Opus 5.6 et Sonnet 5.6, chaque bloc de thinking est lié à l'historique et aux définitions d'outils qui le précédaient. Une seule description modifiée peut faire échouer la requête suivante avec une **erreur 400**.

Pour offrir ou retirer un outil en cours de route, déclare tous les outils dès le départ, laisse `tools` intact et ajoute un message de rôle `system` avec un bloc `tool_addition` ou `tool_removal` (*mid-conversation tool changes*, en bêta). Le cache et le thinking restent valides.

Avec le MCP connector, un serveur distant peut changer sa liste sans te prévenir. L'en-tête bêta `mcp-client-2026-11-21` t'en protège : l'API place la liste reçue dans un bloc `mcp_tool_listing`, au début de sa réponse. Renvoie cette réponse telle quelle, avec le même en-tête, et la liste reste la même pour toute la conversation. Avec cet en-tête, tu peux aussi **figer** la liste (*pin*) toi-même, dans le champ `tools` du `mcp_toolset` :

```json
{
  "type": "mcp_toolset",
  "mcp_server_name": "crm",
  "default_config": { "enabled": false },
  "configs": { "crm_search_customers": { "enabled": true } },
  "tools": [
    {
      "name": "crm_search_customers",
      "description": "Cherche un client par nom ou par email.",
      "input_schema": {
        "type": "object",
        "properties": { "query": { "type": "string" } },
        "required": ["query"]
      }
    }
  ]
}
```

C'est le format de l'API Messages. Dans Managed Agents, `configs` est une liste d'objets qui portent chacun un `name`.

Garde cette configuration dans Git. Elle devient un **lockfile**, comme celui d'un gestionnaire de paquets : une tâche planifiée compare la liste réelle à la liste figée et ouvre une demande de revue en cas d'écart. C'est aussi une défense contre un serveur tiers qui modifie une description pour y glisser une consigne.

## Versionner ce qui fait le comportement

Le comportement d'un agent dépend de cinq éléments : modèle, system prompt, outils, Skills, paramètres comme l'effort. Si tu ne versionnes que le code, tu ne sauras pas ce qui tournait mardi à 14 h.

- **Prompt** : un fichier dans Git, avec revue. Son identifiant de version part dans chaque trace.
- **Agent complet** : Managed Agents crée une version **immuable** chaque fois que la configuration change. Une session en cours garde la sienne tant que tu ne la modifies pas. À la création, tu peux demander une version précise : sinon, la session prend la dernière.
- **Skills** de l'API : référence une version précise en production. La valeur par défaut est `latest`, donc une Skill modifiée par une autre équipe change ton agent sans déploiement.
- **API** : l'en-tête `anthropic-version` choisit, par une date, la version de l'API. Une version **majeure** du SDK peut changer cette date, donc traite-la comme un déploiement. La version 2 du SDK Python envoie `2026-10-21`. Avec cette version de l'API, une requête qui contient `temperature` reçoit une erreur 400, quel que soit le modèle.

```python
import hashlib
import anthropic

client = anthropic.Anthropic()
VERSION_STABLE, VERSION_CANARY = 7, 8

def version_pour(conversation_id: str, pourcent_canary: int) -> int:
    tirage = int(hashlib.sha256(conversation_id.encode()).hexdigest(), 16) % 100
    return VERSION_CANARY if tirage < pourcent_canary else VERSION_STABLE

# AGENT_ID, ENV_ID et conversation_id viennent de ton application
session = client.beta.sessions.create(
    agent={"type": "agent", "id": AGENT_ID,
           "version": version_pour(conversation_id, 5)},   # 5 % des conversations
    environment_id=ENV_ID,
)
```

En GitOps, la commande `ant apply` crée et met à jour agents, environnements et Skills à partir de fichiers. Ta CI affiche le plan sur la pull request, puis applique au merge. Sans l'option `--force`, la commande refuse d'appliquer si une ressource a été modifiée hors du dépôt. Sur la pull request, `--dry-run` rend un code de succès même quand le plan est bloqué : lis le plan, pas seulement la couleur de la CI.

## Déployer progressivement

Chaque étape est un **gate** : une barrière que la nouvelle version franchit seulement si ses critères sont tenus.

```flow
title: Une nouvelle version franchit quatre gates avant de servir tout le trafic
caption: Un gate bloque la version tant que ses critères ne sont pas tenus. Chacun attrape des erreurs que le précédent ne voit pas.
dir: TB
node c "Tests de contrat\nnom, description, schéma" code
node e "Evals hors ligne\nbon outil, bons arguments" claude
node s "Shadow mode\ntrafic réel, écritures simulées" data
node k "Canary\n5 %, puis 25 % des conversations" ok
node f "Tout le trafic\nancienne version gardée" ok
node r "Rollback\nnouvelles conversations sur l'ancienne version" danger
c -> e
e -> s
s -> k
k -> f "critères tenus"
k -> r "seuil d'arrêt dépassé"
```

**Shadow mode.** La nouvelle version reçoit une copie du trafic réel, et ses réponses ne partent à personne. Avec un agent, il y a un piège : la copie **agit**. Sans précaution, elle envoie un deuxième e-mail et crée un deuxième ticket. Remplace chaque outil d'écriture par un simulateur qui enregistre l'appel et renvoie un résultat plausible. Tu compares alors les **intentions** des deux versions. Prévois aussi le prix : copier tout le trafic double à peu près la dépense.

**Canary.** Une petite part du trafic utilise vraiment la nouvelle version. Attribue la version par conversation ou par utilisateur, jamais par requête. Une conversation qui alterne entre deux versions réécrit son cache à chaque bascule, risque une erreur 400 et rend la comparaison illisible. Choisis la version une seule fois, au premier message, et enregistre-la : un calcul refait à chaque tour ferait basculer des conversations en cours le jour où tu passes de 5 à 25 %.

```stack
title: Répartir par conversation évite de mélanger deux versions
caption: Deux conversations de quatre tours, A et B, de gauche à droite. La version 7 (v7) est stable, la version 8 (v8) est le canary.
row "Par requête, A alterne : cache réécrit, risque d'erreur 400"
seg "v7" 25 code
seg "v8" 25 claude
seg "v7" 25 code
seg "v8" 25 claude
row "Par conversation, A reste en v7"
seg "v7 aux quatre tours" 100 code
row "Par conversation, B reste en v8"
seg "v8 aux quatre tours" 100 claude
```

**Seuils d'arrêt.** Fixe-les avant de démarrer, pour le taux de tâches réussies, le taux de `isError`, les refus, le coût par tâche et la latence p95. Un canary à 5 % sur 2 000 conversations par jour voit 100 cas par jour. Une panne qui touche 1 % des cas n'y apparaît qu'une fois par jour en moyenne : garde le palier plusieurs jours, ou augmente la part. Le calcul est dans [les expériences](#/m/experiences).

### Ce qui rend un rollback possible

Un **rollback** consiste à renvoyer les **nouvelles** conversations vers la version précédente. Il échoue dans trois cas fréquents :

1. L'outil v1 a déjà été retiré du serveur, et l'ancien agent repart sans lui.
2. La nouvelle version a écrit dans un format que l'ancienne ne sait pas lire, dans une mémoire ou dans une base.
3. Personne ne sait quelle combinaison tournait, parce que prompt, outils et modèle changeaient séparément.

Le rollback se teste, comme une restauration de sauvegarde.

## Gateway, routage et parité entre plateformes

Deux gateways différentes portent le même nom. La **gateway MCP** se place devant tes serveurs d'outils. La **gateway LLM** se place devant l'API du modèle, pour centraliser clés, budgets, journaux et choix de plateforme.

Côté MCP, les en-têtes `Mcp-Method` et `Mcp-Name` permettent de router et de limiter par outil sans lire le corps. Si tu t'appuies sur eux, vérifie aussi `MCP-Protocol-Version`, et refuse une version absente ou antérieure à 2026-07-28 : c'est depuis cette révision que le serveur doit rejeter une requête dont les en-têtes contredisent le corps.

Côté modèle, une gateway doit laisser passer ce qu'elle ne connaît pas : en-têtes bêta, nouveaux champs, nouveaux types de blocs. En 2026, par exemple, une version majeure des SDK s'est mise à envoyer la clé d'API dans `Authorization` au lieu de `X-Api-Key`. Une gateway qui ne lit que l'ancien en-tête renvoie une erreur 401 à chaque application qui passe à cette version.

Basculer vers une autre plateforme n'est sûr que si elle offre **toutes les fonctions que ton agent utilise** : c'est la parité (*feature parity*). Voici l'état fin 2026, à revérifier avant chaque décision.

| Fonction | API Claude et Claude Platform on AWS | Amazon Bedrock | Vertex AI, géré par Google | Foundry |
|---|---|---|---|---|
| Messages, outils, prompt caching par breakpoints | oui | oui | oui | oui |
| Tool search | oui | oui, sauf avec l'API Converse | oui | oui |
| MCP connector (API Messages) | bêta | non | non | bêta |
| Code execution, Skills par l'API | oui | non | non | oui, si Claude est hébergé par Anthropic et non sur Azure |
| Managed Agents | bêta | bêta, où les outils MCP passent par un service AWS, AgentCore Gateway | non | non |
| Message Batches | oui | non, mais Bedrock a ses propres lots | non, mais Google a ses propres lots | non |

Une autre offre manque au tableau : Claude sur Google Cloud **géré par Anthropic**. Elle a tout ce que l'offre gérée par Google n'a pas dans ce tableau : la code execution, les Skills, Message Batches et, en bêta, le MCP connector et Managed Agents. Demande donc qui gère la plateforme, pas seulement quel cloud la facture.

Une seule fonction indispensable absente suffit à écarter une plateforme. Si ton agent dépend du MCP connector, Bedrock n'est pas un fallback valide, sauf si ton code sait être client MCP. À chaque changement, fais donc tourner le **même jeu de tests sur chaque plateforme**, avec les vrais outils.

::: case La description améliorée qui a perdu les remboursements
**Situation.** Un agent de support utilise un serveur MCP tenu par l'équipe paiement. Un mardi, le taux de remboursements traités passe de 31 % à 4 %. Il n'y a aucune erreur, la latence est normale, le modèle est le même et l'agent n'a pas été redéployé. Les clients reçoivent une réponse polie qui les renvoie vers un formulaire.

**Ce qu'on élimine.** Un modèle inchangé et des réponses bien formées écartent une panne d'API. L'absence de `isError` écarte un refus de droits. Les traces montrent que `refund_order` n'est **plus appelé du tout**, alors que les autres outils le sont normalement.

**Cause.** L'équipe paiement a « clarifié » la description : « Crée un avoir comptable après validation du service financier ». Le schéma n'a pas bougé, donc ses tests de contrat sont passés. Le modèle, lui, a compris que cet outil ne le concernait plus.

**Décision.** Tout de suite, l'équipe fige la liste d'outils sur la version précédente, ce qui rétablit le service sans attendre l'équipe paiement. Ensuite, elle traite la description comme une interface. La CI bloque tout écart de nom, de description ou de schéma, et lance les evals de sélection d'outil. Une alerte surveille la chute des appels à un outil clé.

**Ce qu'on n'a pas fait.** Ajouter « utilise toujours `refund_order` » au system prompt aurait corrigé ce cas et masqué le suivant. Changer de modèle n'aurait rien réparé, puisque la cause est dans le texte de l'outil.
:::

## Tests de migration

Un changement d'outil, de prompt ou de plateforme passe par les mêmes contrôles, du moins cher au plus cher.

| Test | Question posée | Bloquant ? |
|---|---|---|
| **Contrat** (*contract test*) | Le nom, le schéma ou la description ont-ils changé ? | Oui, jusqu'à ce qu'une revue accepte l'écart |
| **Rejeu** (*replay*) | Sur des conversations enregistrées, l'agent choisit-il le même outil avec les mêmes arguments ? | Oui, si le taux d'accord passe sous le seuil fixé |
| **Bout en bout** (*end-to-end*) | L'état final du système de test est-il correct ? | Oui, sur le golden set |
| **Parité** | Le même jeu de tests donne-t-il les mêmes résultats sur l'autre plateforme ? | Oui, avant d'en faire un fallback |
| **Rollback** | L'ancienne version repart-elle vraiment ? | Oui, à chaque version majeure |

Ne change qu'**un élément à la fois**. Si tu modifies ensemble le modèle, le prompt et un outil, tu ne sauras pas d'où vient une régression.

### Quand c'est le modèle qui change

Un identifiant de modèle désigne une version figée, sauf les alias courts d'anciens modèles, comme `claude-haiku-4-5`. Le modèle ne change donc pas sans toi, jusqu'à sa date de retrait. Les tests ci-dessus mènent à l'une de ces décisions :

| Ce que montrent les tests | Décision |
|---|---|
| Aucun gain n'est attendu, et aucun retrait n'est proche | **Figer** la version, et noter la date de la prochaine revue |
| L'agent choisit le mauvais outil, ou change de format ou de longueur | **Retoucher** prompts et descriptions, puis rejouer toute la suite |
| La qualité tient, mais les tokens, le coût ou la latence ont changé | **Refaire la baseline**, avec les seuils du canary et les alertes |
| Une tranche critique (*slice*, par exemple une langue) échoue, et il reste du temps | **Reporter**, avec une condition de reprise et une date |
| Le retrait est proche | **Migrer** vers un modèle encore maintenu, en réduisant le périmètre si une tranche échoue |

Un canary comparé à l'ancienne baseline de coût s'arrêterait à tort. Recalcule donc les seuils **avant** de l'ouvrir. La méthode complète est dans [la migration de modèle](#/m/migration-modele).

## Pièges d'examen

- **« Le schéma n'a pas changé, donc c'est compatible »** oublie la description et le sens des champs.
- **« Montrer v1 et v2 au même agent »** crée de l'ambiguïté. Le serveur a les deux, chaque agent n'en voit qu'une.
- **« Envoyer 5 % des requêtes au canary »** est faux : on répartit des **conversations** ou des utilisateurs.
- **« Le shadow mode est sans risque »** est faux si les outils d'écriture sont réels.
- **« Basculer sur une autre plateforme en cas de panne »** suppose une parité testée. Cherche dans l'énoncé la fonction absente.
- **« Filtrer les serveurs par leur nom »** ne contrôle rien. Filtre par URL ou par commande.
- **« Ouvrir un port entrant pour Anthropic »** est exclu si l'énoncé l'interdit. Choisis le tunnel, et garde OAuth derrière.

## Fiche de révision

| À savoir | Règle |
|---|---|
| Serveur MCP en production | Sans état, écritures idempotentes, vérifie lui-même le token |
| MCP connector possible ? | Il faut une plateforme qui l'offre (ni Bedrock ni Vertex AI géré par Google), un serveur distant en `https://` et aucune exigence ZDR |
| Tunnel MCP | Connexion sortante, chiffrée jusqu'à ton proxy. Il ne remplace pas OAuth |
| Allowlists | Désigne les serveurs par URL ou commande, refuse les outils par défaut, limite les hôtes joignables |
| Nom d'outil inconnu dans `configs` | Le MCP connector l'accepte sans erreur, donc vérifie la liste au démarrage |
| Changement qui casse les appels | Ajoute un outil `_v2`, bascule agent par agent, retire v1 quand plus rien ne l'appelle |
| Changement de sens ou d'unité | Le champ change toujours de nom |
| Liste d'outils dans une conversation | Fige-la, sinon le cache est perdu et la requête risque une erreur 400 |
| Skills en production | Fixe une version précise, pas `latest` |
| Shadow mode | Écritures simulées, dépense à peu près doublée |
| Canary | La version est tirée au premier message, puis enregistrée. Les seuils d'arrêt sont fixés avant |
| Rollback | Testé, avec l'ancienne version de chaque élément encore en service |
| Nouveau modèle | Figer, retoucher, refaire la baseline, reporter ou migrer, selon ce que montrent les tests |
| En-têtes MCP | On route avec `Mcp-Method` et `Mcp-Name`, après avoir vérifié `MCP-Protocol-Version` |
| Fallback de plateforme | Il ne vaut que si des tests prouvent la parité |

**Le réflexe** : si le comportement change sans erreur et sans déploiement chez toi, compare la liste d'outils d'aujourd'hui à celle d'hier.
