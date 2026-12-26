---
id: mcp-prod-changements
title: MCP en production et gestion du changement
summary: Exposer des serveurs MCP sans trou de sécurité, puis changer outils, prompts et plateformes sans casser les agents.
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

- Un serveur MCP de production est un service HTTP **sans état**, qui vérifie lui-même les tokens d'accès et trace chaque appel.
- Un **tunnel** donne un chemin réseau vers un serveur privé. Il ne donne aucune autorisation : les deux se règlent séparément.
- Une **description d'outil se traite comme du code** : la modifier change le comportement de l'agent, même si le schéma de ses arguments reste identique.
- Un changement qui casse les appels passe par un **ajout**, pas par un remplacement : la nouvelle version de l'outil cohabite avec l'ancienne, et une allowlist n'en montre qu'une à chaque agent.
- L'unité de déploiement est la **conversation**, pas la requête. Une conversation finit sur la version où elle a commencé.
- Un rollback n'existe que si l'ancienne version de **tout** (prompt, outils, modèle) est encore en service.

## Ce qui change quand MCP passe en production

Sur ton poste, un serveur MCP est un processus lancé par Claude Code avec tes droits. En production, il devient un service partagé, appelé par des agents qui agissent pour des centaines de personnes. Trois questions apparaissent : **comment on l'atteint**, **qui a le droit de l'appeler**, et **comment on le modifie** pendant qu'on s'en sert.

```flow
title: Chaque étage contrôle sa part, sans compter sur le suivant
caption: Le chemin d'un appel MCP en production.
dir: TB
node a "Agent\nallowlist d'outils" claude
node g "Gateway MCP\nroutage, quotas, journal" code
node s "Serveur MCP, 3 réplicas\nvérifie audience et scopes" code
node b "API métier\nses propres droits" data
node i "Fournisseur d'identité" ext
node o "Collecteur OpenTelemetry" plain
a -> g "tools/call + token"
g -> s "routage par en-tête"
s -> b "autre token, droits minimaux"
i --> s "clés de vérification"
g --> o "trace"
s --> o "trace"
```

### Le serveur lui-même

Tu sais déjà déployer un service HTTP. Voici ce qui est propre à MCP :

- **Pas de session.** Depuis la révision 2026-07-28, le protocole n'a plus de session, donc n'importe quel réplica traite n'importe quelle requête. L'état métier passe par une référence explicite en argument. Un serveur qui accepte encore des clients plus anciens garde le comportement à session pour eux. Le détail est dans [les bases de MCP](#/m/mcp-bases).
- **Un flux coupé perd la requête.** L'en-tête `Last-Event-ID`, qui servait à reprendre un flux SSE (*server-sent events*), n'existe plus. Le client doit renvoyer un nouvel appel. Laisse donc un délai d'arrêt suffisant aux pods, et rends les écritures **idempotentes** : une clé fournie en argument permet de reconnaître un appel déjà traité.
- **Pas de tampon sur le chemin.** Un proxy qui met les réponses SSE en tampon retarde les notifications de progression. Le serveur envoie `X-Accel-Buffering: no`, un en-tête que nginx respecte.
- **`Origin` vérifié.** Le serveur refuse par un 403 un en-tête `Origin` invalide, pour bloquer le DNS rebinding, une attaque où une page web fait passer ses requêtes pour locales.

## Atteindre un serveur privé

Le **MCP connector** est la fonction de l'API Messages qui appelle elle-même les outils d'un serveur MCP. Avec lui, ou avec Managed Agents hébergé par Anthropic, la connexion part de l'infrastructure d'Anthropic, qui ne voit pas un serveur placé dans ton VPC.

Vérifie d'abord que le connector est possible. Il demande trois choses :

- une plateforme qui le propose dans l'API Messages, donc ni Amazon Bedrock ni Vertex AI géré par Google (renommé Gemini Enterprise Agent Platform, puis Gemini platform) ;
- un serveur joignable en **HTTP**, et non lancé en stdio, par l'entrée et la sortie standard d'un poste ;
- aucune exigence de **zero data retention** (ZDR), l'engagement d'Anthropic de ne plus conserver tes prompts ni les réponses une fois la réponse renvoyée, sauf obligation légale ou lutte contre les abus. Il ne couvre pas le connector.

Selon les réponses, trois chemins s'ouvrent.

```flow
title: Trois chemins vers un serveur privé, et OAuth au bout de chacun
dir: TB
node q1 "Le MCP connector\nest-il possible ?" plain
node c "Client MCP chez toi\nton code appelle le serveur" code
node q2 "Un point d'entrée public\nest-il permis ?" plain
node p "Exposition publique\nadresses filtrées" ext
node t "Tunnel MCP\nconnexion sortante" claude
node o "Le serveur vérifie\ntoken, audience, scopes" ok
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
| **Exposition publique** | Une URL HTTPS n'accepte que les adresses de sortie d'Anthropic | Un point d'entrée exposé, et un filtre qui ne prouve rien seul : tous les clients d'Anthropic partagent ces adresses |
| **Tunnel MCP** | La connexion part de ton réseau, sans port entrant | Les conteneurs du tunnel, ses certificats et son token de connexion |
| **Client MCP chez toi** | Ton code appelle le serveur et passe les outils à Claude | La boucle d'outils et la gestion des tokens d'accès |

### Le tunnel, pas à pas

Le tunnel sépare deux directions qu'on confond souvent. La **connexion** est sortante. Sur Claude Platform, le composant `cloudflared`, installé chez toi, ouvre le lien vers l'*edge* du tunnel, un relais du réseau de Cloudflare. Dans Claude Enterprise, c'est `tunnel-client` qui ouvre la connexion vers Anthropic. Les **requêtes** voyagent ensuite dans l'autre sens, d'Anthropic vers ton réseau, à travers ce lien.

```seq
title: Le tunnel ouvre un chemin, le serveur décide qui passe
caption: Sur Claude Platform. Les échanges entre Anthropic et ton proxy traversent l'edge, qui ne peut pas les lire.
actor a "Anthropic" claude
actor p "cloudflared et proxy, chez toi" code
actor s "Serveur MCP privé" data
p -> a "ouvre la connexion sortante"
note p "aucun port entrant ouvert" ok
a -> p "requête MCP chiffrée"
note p "déchiffre, puis vérifie que l'adresse visée est permise"
p -> s "routage par nom d'hôte"
note s "vérifie le token OAuth" ok
s --> a "réponse par le même chemin"
```

Un second chiffrement TLS, dit interne, relie Anthropic à ton proxy. L'edge ne lit ni les requêtes ni les réponses, parce que toi seul détiens la clé privée du certificat. Il voit quand même ton adresse de sortie, les horaires et les volumes. Le proxy choisit le serveur d'après le nom d'hôte et n'appelle que des adresses d'une plage permise. Garde cette plage aussi étroite que possible : elle bloque une **SSRF** (*server-side request forgery*), une requête détournée vers une adresse interne.

Fin 2026, les tunnels sont disponibles dans Claude Enterprise et en research preview, donc sans garantie de service, sur Claude Platform. Ce statut peut changer : vérifie-le avant tout engagement. Sur Claude Platform, ils passent seulement par l'API Claude directe : ni Claude Platform on AWS ni l'offre Google Cloud ne les proposent.

::: trap « Le tunnel est chiffré, donc le serveur est protégé »
Le tunnel règle le chemin. Il ne dit pas qui appelle, ni si cette personne en a le droit. La documentation d'Anthropic demande d'ailleurs OAuth sur **chaque** serveur placé derrière un tunnel : cette vérification permet d'autoriser utilisateur par utilisateur. La retirer revient à supprimer l'authentification d'une API parce qu'elle est derrière un VPN.
:::

## Qui a le droit : trois allowlists

Il faut trois listes, car chacune filtre autre chose : des serveurs, des outils ou des hôtes.

| Étage | Ce qu'il filtre | Où le régler |
|---|---|---|
| **Poste de développeur** | Les serveurs que Claude Code peut charger | `allowedMcpServers` avec `allowManagedMcpServersOnly`, dans les managed settings |
| **Agent** | Les outils visibles par le modèle | `mcp_toolset` avec `default_config: {"enabled": false}`, puis `enabled: true` dans `configs` pour chaque outil voulu |
| **Réseau** | Les hôtes joignables | La politique de sortie réseau (*egress*), ou `allowed_hosts` dans un environnement Managed Agents en réseau `limited` |

Dans Claude Code, identifie un serveur par `serverUrl` ou `serverCommand`. Une entrée `serverName` n'est **pas un contrôle de sécurité** : le nom est une étiquette choisie par l'utilisateur, qui peut appeler « github » n'importe quel serveur. Il existe aussi une denylist, `deniedMcpServers`, qui l'emporte sur l'allowlist. Les serveurs que l'organisation fournit elle-même (`managedMcpServers`) ne passent pas par l'allowlist. La mise en place complète est dans [la configuration d'entreprise](#/m/config-entreprise).

Dans Managed Agents, un environnement créé par l'API a le réseau `unrestricted` par défaut. La liste `allowed_hosts` ne sert qu'en mode `limited`. Ajoutes-y l'hôte de chaque serveur MCP, ou active `allow_mcp_servers`, sinon la création de la session échoue en 400.

Pour les outils, l'allowlist protège aussi d'un événement que personne ne surveille. Un serveur tiers se met à jour et ajoute `delete_project`. Avec la configuration par défaut, **tous les outils sont actifs**, donc ton agent vient de gagner un pouvoir de suppression sans aucun déploiement de ta part. Dans Managed Agents, chaque appel MCP demande par défaut une approbation (`always_ask`), mais l'outil est tout de même proposé au modèle.

::: key
Refuse tout par défaut, puis autorise chaque outil par son nom exact. Un outil ajouté par un fournisseur doit rester invisible jusqu'à ta revue.
:::

Un détail à tester : l'API **accepte un nom d'outil inconnu** dans `configs`, puisque les outils d'un serveur peuvent changer. Une faute de frappe dans l'allowlist ne produit donc aucune erreur : l'outil manque, et l'agent travaille sans lui. Au démarrage, compare la liste attendue à la liste reçue.

## Voir ce qui se passe

Un appel MCP traverse l'agent, la gateway, le serveur et l'API métier. Propage le contexte W3C `traceparent` d'un bout à l'autre : MCP réserve cette clé dans `_meta`, les métadonnées de la requête. Tu obtiens une seule trace, de la question de l'utilisateur à la requête SQL.

Pour chaque appel, enregistre : l'identité appelante, la version de l'agent, le nom **et la version** de l'outil, la durée, la taille du résultat, et `isError`. Masque les arguments sensibles. Dans Claude Code, `OTEL_LOG_TOOL_DETAILS=1` ajoute les noms de serveurs et d'outils à la télémétrie. Attention, cette variable ajoute aussi les **arguments** des appels et les commandes Bash. Filtre-les dans ton collecteur avant de les stocker.

Cinq signaux à surveiller :

| Signal | Ce qu'il révèle souvent |
|---|---|
| Le taux de `isError` monte sur un seul outil | Le schéma ou les droits ont changé côté serveur |
| Les appels à un outil tombent à zéro, sans erreur | L'outil a été renommé ou retiré, ou sa description est devenue floue |
| La taille moyenne du résultat double | La pagination a disparu, et chaque appel remplit davantage le contexte |
| Des erreurs 401 apparaissent partout au même instant | Une clé a été remplacée, ou la gateway ne lit plus le bon en-tête |
| Le cache est réécrit en entier à chaque tour, sans lecture | La liste d'outils change pendant les conversations |

Le deuxième signal est le plus trompeur, car rien n'échoue : un outil cesse seulement d'être appelé. Mets une alerte sur la **disparition** d'un outil habituel, pas seulement sur ses échecs. La mise en place est dans [la télémétrie](#/m/telemetrie).

## Changer un outil sans casser les agents

### Pourquoi c'est différent d'une API classique

Une API a des clients écrits par des développeurs. Un outil a un client qui **lit la documentation à chaque appel** : le modèle. Deux conséquences opposées en découlent. Le modèle s'adapte à un champ de plus, là où un programme au typage strict peut échouer. Mais il réagit aussi à des changements qu'aucun compilateur ne voit, comme une phrase de description.

| Changement | Risque | Que faire |
|---|---|---|
| Ajouter un paramètre **optionnel** | Faible | Déployer, avec des **evals** de sélection : des cas de test qui vérifient quel outil est choisi |
| Reformuler la description | Le comportement change sans aucune erreur | La traiter comme un changement de prompt : evals, puis canary |
| Ajouter un paramètre **obligatoire** | Les appels faits d'après l'ancien schéma échouent : conversations en cours, listes figées, code | Nouvelle version de l'outil |
| Renommer ou retirer un outil, un champ, une valeur d'`enum` | Consignes, allowlists, hooks et code cessent de correspondre | Nouvelle version, puis retrait plus tard |
| Changer le **sens** d'un champ : des euros deviennent des centimes, une date locale passe en UTC | **Panne silencieuse** : le schéma reste valide | Donner un nouveau nom au champ |

La dernière ligne est la pire. `montant: 1500` passe toutes les validations, et l'agent rembourse cent fois trop, ou cent fois trop peu. Mets l'unité dans le nom : `montant_centimes`.

### Séparer les environnements

Un agent de test branché par erreur sur le serveur de production écrit pour de vrai. Donne une identité différente à chaque environnement, et fais-la vérifier par **le serveur** : il lit l'environnement dans le token et refuse en 403 une identité de test sur la production. Une adresse différente dans la configuration ne suffit pas, puisque c'est elle qu'on copie par erreur.

### Ajouter, basculer, retirer

C'est la méthode *expand and contract*, que tu connais pour un schéma de base de données. La version vit dans le **nom de l'outil**, par exemple `create_ticket_v2`, et les deux versions cohabitent sur le même serveur pendant la bascule.

```stack
title: Ajouter v2, basculer agent par agent, retirer v1 en dernier
caption: Le temps va de gauche à droite. Le serveur montre deux versions, chaque agent n'en voit qu'une.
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
seg "en baisse" 55 code
seg "zéro, surveillé" 25 ok
seg "v1 retirée" 20 danger
```

1. **Ajouter** v2 à côté de v1.
2. **Isoler** : l'allowlist de chaque agent ne montre qu'une version.
3. **Basculer** un agent à la fois, après ses evals.
4. **Mesurer** les appels à v1. S'il en reste, cherche qui appelle : un agent oublié, un script, une conversation longue.
5. **Retirer** v1 après une période sans aucun appel, par exemple 30 jours.

L'étape 2 est propre aux agents. Si tu montres `create_ticket` et `create_ticket_v2` ensemble, le modèle hésite, se trompe parfois, et les deux définitions occupent son contexte. C'est donc l'allowlist qui choisit : l'agent en version 7 voit v1, l'agent en version 8 voit v2.

### Une conversation garde ses outils

Changer la liste d'outils au milieu d'une conversation a deux coûts. D'abord, `tools` est placé en tête du prompt, donc **tout le cache est perdu** ([pourquoi](#/m/prompt-caching)). Ensuite, sur les modèles récents, les blocs de thinking déjà produits sont liés à l'historique et aux définitions d'outils qui les précédaient. Une seule description modifiée peut faire échouer la requête suivante avec une **erreur 400**. Pour offrir ou retirer un outil en cours de route, laisse `tools` intact et envoie un message `system` avec un bloc `tool_addition` ou `tool_removal` (*mid-conversation tool changes*, en bêta) : le cache et le thinking restent valides.

Avec le MCP connector, un serveur distant peut provoquer cela sans te prévenir. Avec l'en-tête bêta `mcp-client-2026-11-21`, l'API enregistre donc la liste reçue dans un bloc `mcp_tool_listing`. Renvoie ce bloc tel quel, avec le même en-tête, et la liste reste la même pour toute la conversation. Tu peux aussi **figer** la liste (*pin*) toi-même :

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
- **Agent complet** : Managed Agents crée une version **immuable** à chaque modification. Une session en cours garde la sienne, et tu peux créer une session sur une version précise. Sans version, une nouvelle session prend la dernière.
- **Skills** : référence une version précise en production. La valeur par défaut est `latest`, donc une Skill modifiée par une autre équipe change ton agent sans déploiement.
- **API** : l'en-tête `anthropic-version` choisit, par une date, la version de l'API. Une version **majeure** du SDK peut changer cette date, donc traite-la comme un déploiement. La version 2 du SDK Python envoie `2026-10-21`, qui refuse `temperature` en 400.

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

En GitOps, `ant apply` crée et met à jour agents, environnements et Skills à partir de fichiers. Ta CI affiche le plan sur la pull request, puis applique au merge. La commande s'arrête si elle détecte une modification faite hors du dépôt. Sur la pull request, `--dry-run` rend un code de succès même quand le plan est bloqué : lis le plan, pas seulement la couleur de la CI.

## Déployer progressivement

Chaque étape est un **gate** : une barrière que la nouvelle version franchit seulement si ses critères sont tenus.

```flow
title: Quatre gates avant 100 %
caption: Chaque gate attrape une classe d'erreurs que le précédent ne voit pas.
dir: TB
node c "Tests de contrat\ndiff : nom, description, schéma" code
node e "Evals hors ligne\nbon outil, bons arguments" claude
node s "Shadow mode\ntrafic réel, écritures simulées" data
node k "Canary 5 %, puis 25 %\npar conversation" ok
node f "100 %\nancienne version gardée" ok
node r "Rollback\nnouvelles conversations sur l'ancienne version" danger
c -> e
e -> s
s -> k
k -> f "critères tenus"
k -> r "seuil d'arrêt dépassé"
```

**Shadow mode.** La nouvelle version reçoit une copie du trafic réel, et ses réponses ne partent à personne. Les agents y ajoutent un piège : la copie **agit**. Sans précaution, elle envoie un deuxième mail et crée un deuxième ticket. Remplace chaque outil d'écriture par un simulateur qui enregistre l'appel et renvoie un résultat plausible. Tu compares alors les **intentions** des deux versions. Prévois aussi le prix : copier tout le trafic double la dépense pendant l'essai.

**Canary.** Une petite part du trafic utilise vraiment la nouvelle version. Attribue la version par conversation ou par utilisateur, jamais par requête. Une conversation qui alterne entre deux versions perd son cache, peut échouer en 400 et rend la comparaison illisible. Choisis la version une seule fois, au premier message, et enregistre-la : un calcul refait à chaque tour ferait basculer des conversations en cours le jour où tu passes de 5 à 25 %.

```stack
title: On répartit des conversations, pas des requêtes
caption: Deux conversations de quatre tours, A et B, de gauche à droite. La version 7 (v7) est stable, la version 8 (v8) est le canary.
row "Par requête, A alterne : cache perdu, risque d'erreur 400"
seg "v7" 25 code
seg "v8" 25 claude
seg "v7" 25 code
seg "v8" 25 claude
row "Par conversation, A finit comme elle a commencé"
seg "v7 aux quatre tours" 100 code
row "Par conversation, B aussi"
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

Côté MCP, les en-têtes `Mcp-Method` et `Mcp-Name` permettent de router et de limiter par outil sans lire le corps. Vérifie aussi `MCP-Protocol-Version` : seules les versions qui imposent la cohérence entre en-têtes et corps rendent ces en-têtes fiables.

Côté modèle, une gateway doit laisser passer ce qu'elle ne connaît pas : en-têtes bêta, nouveaux champs, nouveaux types de blocs. Un exemple réel de 2026 : les SDK récents envoient la clé dans `Authorization` au lieu de `X-Api-Key`. Une gateway qui ne lit que l'ancien en-tête renvoie 401 à chaque application qui passe à cette version majeure.

Basculer vers une autre plateforme n'est sûr que si elle offre les **mêmes fonctions** : c'est la parité (*feature parity*). Voici l'état fin 2026, à revérifier avant chaque décision.

| Fonction | API Claude et Claude Platform on AWS | Amazon Bedrock | Vertex AI, géré par Google | Foundry |
|---|---|---|---|---|
| Messages, outils, prompt caching | oui | oui | oui | oui |
| Tool search | oui | oui, avec InvokeModel mais pas avec Converse | oui | oui |
| MCP connector (API Messages) | bêta | non | non | bêta |
| Code execution, Skills par l'API | oui | non | non | selon l'hébergement |
| Managed Agents | bêta | bêta, avec d'autres outils MCP | non | non |
| Message Batches | oui | non, mais Bedrock a ses propres lots | non, mais Google a ses propres lots | non |

Une autre offre manque au tableau : Claude sur Google Cloud **géré par Anthropic**. Elle a le MCP connector et Managed Agents en bêta, la code execution, les Skills et Message Batches, que l'offre gérée par Google n'a pas. Demande donc qui gère la plateforme, pas seulement quel cloud la facture.

Une seule fonction absente suffit à écarter une plateforme. Si ton agent dépend du MCP connector, Bedrock n'est pas un fallback valide, sauf si ton code sait être client MCP. Fais donc tourner le **même jeu de tests sur chaque plateforme** de fallback, avec les vrais outils, à chaque changement.

::: case La description améliorée qui a perdu les remboursements
**Situation.** Un agent de support utilise un serveur MCP tenu par l'équipe paiement. Un mardi, le taux de remboursements traités passe de 31 % à 4 %. Aucune erreur, latence normale, aucun déploiement côté agent, modèle inchangé. Les clients reçoivent une réponse polie qui les renvoie vers un formulaire.

**Ce qu'on élimine.** Un modèle inchangé et des réponses bien formées écartent une panne d'API. L'absence de `isError` écarte un refus de droits. Les traces montrent que `refund_order` n'est **plus appelé du tout**, alors que les autres outils le sont normalement.

**Cause.** L'équipe paiement a « clarifié » la description : « Crée un avoir comptable après validation du service financier ». Le schéma n'a pas bougé, donc ses tests de contrat sont passés. Le modèle, lui, a compris que cet outil ne le concernait plus.

**Décision.** Tout de suite, figer la liste d'outils sur la version précédente, ce qui rétablit le service sans attendre l'autre équipe. Ensuite, traiter la description comme une interface : diff bloquant en CI sur le nom, la description et le schéma, evals de sélection d'outil exécutées sur chaque diff, et alerte sur la chute des appels à un outil clé.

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

Ne change qu'**un élément à la fois**. Modèle, prompt et outil modifiés ensemble donnent une régression impossible à attribuer.

### Quand c'est le modèle qui change

Un identifiant de modèle désigne une version figée : rien ne bouge tant que tu ne le changes pas, jusqu'à sa date de retrait. Les tests ci-dessus mènent à l'une de ces décisions :

| Ce que montrent les tests | Décision |
|---|---|
| Aucun gain n'est attendu, et aucun retrait n'est proche | **Figer** la version, et noter la date de la prochaine revue |
| L'agent choisit le mauvais outil, ou change de format ou de longueur | **Retoucher** prompts et descriptions, puis rejouer toute la suite |
| La qualité tient, mais les tokens, le coût ou la latence ont changé | **Refaire la baseline**, avec les seuils du canary et les alertes |
| Une tranche critique échoue, et il reste du temps | **Reporter**, avec une condition de reprise et une date |
| Le retrait est proche | Migrer vers un modèle encore maintenu, en réduisant le périmètre si une tranche échoue |

Un canary comparé à l'ancienne baseline de coût s'arrêterait à tort. Recalcule donc les seuils **avant** de l'ouvrir. La méthode complète est dans [la migration de modèle](#/m/migration-modele).

## Pièges d'examen

- **« Le schéma n'a pas changé, donc c'est compatible »** oublie la description et le sens des champs.
- **« Exposer v1 et v2 au même agent »** crée de l'ambiguïté. Les deux existent sur le serveur, l'agent n'en voit qu'une.
- **« Envoyer 5 % des requêtes au canary »** est faux : on répartit des **conversations** ou des utilisateurs.
- **« Le shadow mode est sans risque »** est faux si les outils d'écriture sont réels.
- **« Basculer sur une autre plateforme en cas de panne »** suppose une parité testée. Cherche dans l'énoncé la fonction absente.
- **« Filtrer les serveurs par leur nom »** ne contrôle rien. Filtre par URL ou par commande.
- **« Ouvrir un port entrant pour Anthropic »** est exclu si l'énoncé l'interdit. Choisis le tunnel, et garde OAuth derrière.

## Fiche de révision

| À savoir | Règle |
|---|---|
| Serveur MCP en production | Il est sans état, ses écritures sont idempotentes, et il vérifie lui-même le token |
| MCP connector possible ? | Il faut une plateforme qui l'offre (ni Bedrock ni Vertex AI géré par Google), un serveur HTTP et aucune exigence ZDR |
| Tunnel MCP | La connexion est sortante et chiffrée jusqu'à ton proxy. Elle ne remplace pas OAuth |
| Allowlists | Désigne les serveurs par URL ou commande, refuse les outils par défaut, limite les hôtes joignables |
| Nom d'outil inconnu dans `configs` | L'API l'accepte sans erreur, donc vérifie la liste au démarrage |
| Description d'outil | Se teste et se relit comme un prompt |
| Changement qui casse les appels (*breaking change*) | Ajoute un outil `_v2`, bascule agent par agent, retire v1 quand plus rien ne l'appelle |
| Changement de sens ou d'unité | Le champ change toujours de nom |
| Liste d'outils dans une conversation | Fige-la, sinon le cache est perdu et la requête peut échouer en 400 |
| Skills en production | Fixe une version précise, pas `latest` |
| Shadow mode | Les écritures sont simulées, et la dépense double |
| Canary | La version est tirée au premier message et enregistrée, et les seuils d'arrêt sont fixés avant |
| Rollback | Il est testé, et l'ancienne version de chaque élément est encore en service |
| Nouveau modèle | Selon les tests et la date de retrait : figer, retoucher, refaire la baseline ou reporter |
| En-têtes MCP | On route avec `Mcp-Method` et `Mcp-Name`, après avoir vérifié `MCP-Protocol-Version` |
| Fallback de plateforme | Il n'est valable que si des tests prouvent la parité des fonctions |

**Le réflexe** : si le comportement change sans erreur et sans déploiement chez toi, compare la liste d'outils d'aujourd'hui à celle d'hier.
