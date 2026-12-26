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
- Une **description d'outil est du code** : la modifier change le comportement de l'agent, même si le schéma reste identique.
- On change par **ajout**, jamais par remplacement : la nouvelle version vit à côté de l'ancienne, et une allowlist n'en montre qu'une à chaque agent.
- L'unité de déploiement est la **conversation**, pas la requête. Une conversation finit sur la version où elle a commencé.
- Un rollback n'existe que si l'ancienne version de **tout** (prompt, outils, modèle) est encore en service.

## Ce qui change quand MCP passe en production

Sur ton poste, un serveur MCP est un processus lancé par Claude Code avec tes droits. En production, il devient un service partagé, appelé par des agents qui agissent pour des centaines de personnes. Trois questions apparaissent : **comment on l'atteint**, **qui a le droit**, et **comment on le change** pendant qu'on s'en sert.

```flow
title: Chaque étage refuse ce qui le regarde, sans compter sur le suivant
caption: Le chemin d'un appel MCP en production.
dir: TB
node a "Agent\nallowlist d'outils" claude
node g "Gateway MCP\nroutage, quotas, journal" code
node s "Serveur MCP, 3 réplicas\nvérifie audience et scopes" code
node b "API métier\nses propres droits" data
node i "Fournisseur d'identité" ext
node o "Collecteur OpenTelemetry" plain
a -> g "tools/call + token"
g -> s "routé par en-tête"
s -> b "autre token, droits minimaux"
i --> s "clés de vérification"
g --> o "trace"
s --> o "trace"
```

### Le serveur lui-même

Tu sais déjà déployer un service HTTP. Voici ce qui est propre à MCP :

- **Pas de session.** Depuis la révision 2026-07-28, n'importe quel réplica traite n'importe quelle requête. L'état métier passe par une référence explicite en argument. Le détail est dans [les bases de MCP](#/m/mcp-bases).
- **Un flux coupé perd la requête.** Il n'y a plus de reprise par `Last-Event-ID`. Le client renvoie un nouvel appel. Laisse donc un délai d'arrêt suffisant aux pods, et rends les écritures **idempotentes** : une clé fournie en argument permet de reconnaître un appel déjà traité.
- **Pas de tampon sur le chemin.** Un proxy qui met les réponses SSE en tampon bloque les notifications de progression. Le serveur envoie `X-Accel-Buffering: no`.
- **`Origin` vérifié.** Le serveur refuse par un 403 un en-tête `Origin` invalide, pour bloquer le DNS rebinding, une attaque où une page web fait passer ses requêtes pour locales.

## Atteindre un serveur privé

Avec le MCP connector, ou avec Managed Agents hébergé par Anthropic, la connexion part de l'infrastructure d'Anthropic. Un serveur dans ton VPC est invisible pour elle.

Vérifie d'abord que le connector est possible. Il demande trois choses :

- une plateforme qui le propose, donc ni Amazon Bedrock ni Vertex AI ;
- un serveur joignable en **HTTP**, et non lancé en stdio sur un poste ;
- aucune exigence de **zero data retention** (ZDR), l'engagement de ne garder aucune donnée, car le connector n'y est pas éligible.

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

| Solution | Comment | Quand la choisir | Ce que tu gardes à charge |
|---|---|---|---|
| **Exposition publique** protégée | URL HTTPS, OAuth, plages d'adresses filtrées | Le serveur peut avoir un point d'entrée public | Surface d'attaque sur Internet |
| **Tunnel MCP** | Un connecteur sortant part de ton réseau | Aucun port entrant n'est autorisé | Une pile de tunnel à exploiter, ses certificats et son token de connexion |
| **Client MCP chez toi** | Ton code appelle le serveur et passe les outils à Claude | Bedrock ou Vertex AI, ZDR exigé, ou serveur stdio | La boucle d'outils et la gestion des tokens d'accès |

### Le tunnel, pas à pas

Le tunnel sépare deux directions qu'on confond souvent. La **connexion** est sortante : le composant `cloudflared`, installé chez toi, ouvre le lien vers l'extérieur. Les **requêtes**, elles, voyagent ensuite vers ton réseau à travers ce lien.

```seq
title: Le tunnel ouvre un chemin, le serveur décide qui passe
actor a "Anthropic" claude
actor e "Edge du tunnel" ext
actor p "cloudflared et proxy, chez toi" code
actor s "Serveur MCP privé" data
p -> e "ouvre la connexion sortante"
note p "aucun port entrant ouvert" ok
a -> e "requête MCP chiffrée"
e -> p "transportée, illisible pour l'edge"
note p "fin du TLS interne : premier point lisible"
p -> s "routage par nom d'hôte"
note s "vérifie le token OAuth" ok
s --> a "réponse par le même chemin"
```

Un second TLS, dit interne, relie Anthropic à ton proxy. Le transporteur ne voit que du chiffré, parce que toi seul détiens la clé privée du certificat. Le proxy choisit le serveur d'après le nom d'hôte et n'accepte que des adresses d'une plage permise. Garde cette plage aussi étroite que possible : c'est elle qui bloque une **SSRF**, une requête détournée vers une adresse interne qu'elle ne devrait pas atteindre.

Le statut est instable : les tunnels sont disponibles dans Claude Enterprise et en research preview sur Claude Platform fin 2026. Vérifie-le avant de bâtir un engagement dessus. Sur Claude Platform, ils passent seulement par l'API Claude directe : ni Claude Platform on AWS ni l'offre Google Cloud ne les proposent.

::: trap « Le tunnel est chiffré, donc le serveur est protégé »
Le tunnel répond à « comment y aller ». Il ne répond pas à « qui appelle, et a-t-il le droit ». La documentation d'Anthropic demande d'ailleurs OAuth sur **chaque** serveur placé derrière un tunnel : c'est lui qui permet d'autoriser utilisateur par utilisateur. Retirer cette vérification est la même erreur que retirer l'authentification d'une API parce qu'elle est derrière un VPN.
:::

## Qui a le droit : trois allowlists

Une seule liste ne suffit pas, car elles filtrent des choses différentes.

| Étage | Ce qu'il filtre | Où le régler |
|---|---|---|
| **Poste de développeur** | Les serveurs que Claude Code peut charger | `allowedMcpServers` avec `allowManagedMcpServersOnly`, dans les managed settings |
| **Agent** | Les outils visibles par le modèle | `mcp_toolset` avec `default_config: {"enabled": false}`, puis chaque outil voulu |
| **Réseau** | Les hôtes joignables | Politique d'egress, ou `allowed_hosts` de l'environnement Managed Agents en réseau `limited` |

Dans Claude Code, identifie un serveur par `serverUrl` ou `serverCommand`. Une entrée `serverName` n'est **pas un contrôle de sécurité** : le nom est une étiquette choisie par l'utilisateur, qui peut appeler « github » n'importe quel serveur. La denylist l'emporte toujours sur l'allowlist. La mise en place complète est dans [la configuration d'entreprise](#/m/config-entreprise).

Dans Managed Agents, un environnement créé par l'API a le réseau `unrestricted` par défaut. La liste `allowed_hosts` ne filtre rien tant que tu n'as pas choisi `limited`.

Pour les outils, l'allowlist protège aussi d'un événement que personne ne surveille. Un serveur tiers se met à jour et ajoute `delete_project`. Avec la configuration par défaut, **tous les outils sont actifs**, donc ton agent vient de gagner un pouvoir de suppression sans aucun déploiement de ta part.

::: key
Refuse tout par défaut, puis autorise chaque outil par son nom exact. Un outil ajouté par un fournisseur doit rester invisible jusqu'à ta revue.
:::

Un détail à tester : l'API **accepte un nom d'outil inconnu** dans `configs`, puisque les outils d'un serveur peuvent changer. Une faute de frappe dans l'allowlist ne produit donc aucune erreur. L'outil manque, et l'agent se débrouille sans. Compare au démarrage la liste attendue et la liste reçue.

## Voir ce qui se passe

Un appel MCP traverse l'agent, la gateway, le serveur et l'API métier. Propage le contexte W3C `traceparent` d'un bout à l'autre : MCP réserve cette clé dans `_meta`. Tu obtiens une seule trace, de la question de l'utilisateur à la requête SQL.

Pour chaque appel, enregistre : l'identité appelante, la version de l'agent, le nom **et la version** de l'outil, la durée, la taille du résultat, et `isError`. Masque les arguments sensibles. Dans Claude Code, `OTEL_LOG_TOOL_DETAILS=1` ajoute les noms de serveurs et d'outils à la télémétrie. Attention, cette variable ajoute aussi les **arguments** des appels et les commandes Bash. Filtre-les dans ton collecteur avant de les stocker.

Les signaux qui préviennent d'une casse :

| Signal | Ce qu'il révèle souvent |
|---|---|
| Taux de `isError` qui monte sur un seul outil | Schéma ou droits modifiés en aval |
| Appels à un outil qui tombent à zéro sans erreur | Outil renommé, retiré, ou description devenue floue |
| Taille moyenne du résultat qui double | Pagination perdue, coût en contexte en hausse |
| Hausse de 401 au même instant partout | Rotation de clé, ou gateway qui ne lit plus le bon en-tête |
| Tout le préfixe réécrit en cache à chaque tour, sans lecture | Liste d'outils qui change pendant les conversations |

Le deuxième signal est le plus trompeur : aucune erreur, juste une absence. Mets une alerte sur la **disparition** d'un outil habituel, pas seulement sur ses échecs. La mise en place est dans [la télémétrie](#/m/telemetrie).

## Changer un outil sans casser les agents

### Pourquoi c'est différent d'une API classique

Une API a des clients écrits par des développeurs. Un outil a un client qui **lit la documentation à chaque appel** : le modèle. Deux conséquences opposées en découlent. Le modèle s'adapte à un champ de plus, là où un client typé échouerait. Mais il réagit aussi à des changements qu'aucun compilateur ne voit, comme une phrase de description.

| Changement | Risque | Que faire |
|---|---|---|
| Ajouter un paramètre **optionnel** | Faible | Déployer, avec des **evals** de sélection : des cas de test qui vérifient quel outil est choisi |
| Reformuler la description | Comportement modifié, aucune erreur | Traiter comme un changement de prompt : evals puis canary |
| Ajouter un paramètre **obligatoire** | Les appels existants échouent | Nouvelle version de l'outil |
| Renommer ou retirer un outil, un champ, une valeur d'`enum` | Consignes, allowlists, hooks et code cessent de correspondre | Nouvelle version, puis retrait différé |
| Changer le **sens** d'un champ (euros en centimes, date locale en UTC) | **Panne silencieuse** : le schéma reste valide | Nouveau nom de champ, jamais le même |

La dernière ligne est la pire. `montant: 1500` passe toutes les validations, et l'agent rembourse cent fois trop, ou cent fois trop peu. Mets l'unité dans le nom : `montant_centimes`.

### Séparer les environnements

Un agent de test branché par erreur sur le serveur de production écrit pour de vrai. Donne une identité différente à chaque environnement, et fais-la vérifier par **le serveur** : il lit l'environnement dans le token et refuse en 403 une identité de test sur la production. Une adresse différente dans la configuration ne suffit pas, puisque c'est elle qu'on copie par erreur.

### Ajouter, basculer, retirer

C'est le motif expand and contract que tu connais pour un schéma de base de données. La version vit dans le **nom de l'outil**, par exemple `create_ticket_v2`, et les deux versions cohabitent sur le même serveur pendant la bascule.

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

L'étape 2 est propre aux agents. Si tu montres `create_ticket` et `create_ticket_v2` ensemble, le modèle hésite, choisit au hasard et consomme du contexte pour deux. L'allowlist de l'agent sert d'aiguillage : l'agent version 7 voit v1, l'agent version 8 voit v2.

### Une conversation garde ses outils

Changer la liste d'outils au milieu d'une conversation a deux coûts. D'abord, `tools` est rendu en tête du prompt, donc **tout le cache est perdu** ([pourquoi](#/m/prompt-caching)). Ensuite, sur les modèles récents, les blocs de thinking déjà produits sont liés à l'historique et aux définitions d'outils qui les précédaient. Une seule description modifiée peut faire échouer la requête suivante avec une **erreur 400**.

Avec le MCP connector, un serveur distant peut provoquer cela sans te prévenir. L'API sait donc enregistrer la liste reçue dans un bloc `mcp_tool_listing`. Renvoie ce bloc tel quel et la liste reste la même pour toute la conversation. Tu peux aussi **figer** la liste toi-même :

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

Versionne ce fichier dans Git. Il devient un **lockfile**, comme celui d'un gestionnaire de paquets : une tâche planifiée compare la liste réelle à la liste figée et ouvre une demande de revue en cas d'écart. C'est aussi une défense contre un serveur tiers qui modifie une description pour y glisser une consigne. La fonction est en bêta et demande un en-tête daté.

## Versionner ce qui fait le comportement

Le comportement d'un agent dépend de cinq éléments : modèle, system prompt, outils, Skills, paramètres comme l'effort. Si tu ne versionnes que le code, tu ne sauras pas ce qui tournait mardi à 14 h.

- **Prompt** : un fichier dans Git, avec revue. Son identifiant de version part dans chaque trace.
- **Agent complet** : Managed Agents crée une version **immuable** à chaque modification. Une session en cours garde la sienne, et tu peux créer une session sur une version précise.
- **Skills** : référence une version précise en production. La valeur par défaut est `latest`, donc une Skill modifiée par une autre équipe change ton agent sans déploiement.
- **API** : `anthropic-version` date le contrat de l'API. Une nouvelle version **majeure** du SDK peut changer cette date, donc traite-la comme un déploiement.

```python
VERSION_STABLE, VERSION_CANARY = 7, 8

def version_pour(conversation_id: str, pourcent_canary: int) -> int:
    seau = int(hashlib.sha256(conversation_id.encode()).hexdigest(), 16) % 100
    return VERSION_CANARY if seau < pourcent_canary else VERSION_STABLE

session = client.beta.sessions.create(
    agent={"type": "agent", "id": AGENT_ID,
           "version": version_pour(conversation_id, 5)},   # 5 % des conversations
    environment_id=ENV_ID,
)
```

Pour du GitOps, `ant apply` décrit agents, environnements et Skills dans des fichiers. Ta CI affiche le plan sur la pull request, puis applique au merge. La commande s'arrête si elle détecte une modification faite hors du dépôt. Sur la pull request, `--dry-run` rend un code de succès même quand le plan est bloqué : lis le plan, pas seulement la couleur de la CI.

## Déployer progressivement

Chaque étape est un **gate** : une barrière que la nouvelle version franchit seulement si ses critères sont tenus.

```flow
title: Quatre gates avant 100 %
caption: Chaque gate attrape une classe d'erreurs que le précédent ne voit pas.
dir: TB
node c "Tests de contrat\ndiff : nom, description, schéma" code
node e "Evals hors ligne\nbon outil, bons arguments" claude
node s "Shadow\ntrafic réel, écritures simulées" data
node k "Canary 5 %, puis 25 %\npar conversation" ok
node f "100 %\nancienne version gardée" ok
node r "Rollback\nles nouvelles conversations reviennent" danger
c -> e
e -> s
s -> k
k -> f "critères tenus"
k -> r "seuil d'arrêt dépassé"
```

**Shadow mode.** La nouvelle version reçoit une copie du trafic réel, et ses réponses ne partent à personne. Le piège propre aux agents : une copie d'agent **agit**. Sans précaution, le shadow envoie un deuxième mail et crée un deuxième ticket. Remplace chaque outil d'écriture par un simulateur qui enregistre l'appel et renvoie un résultat plausible. Tu compares alors les **intentions** des deux versions. Compte aussi le prix : un shadow complet double la dépense pendant sa durée.

**Canary.** Une petite part du trafic utilise vraiment la nouvelle version. Attribue la version par conversation ou par utilisateur, jamais par requête. Une conversation qui alterne entre deux versions perd son cache, peut échouer en 400 et rend la comparaison illisible.

```stack
title: On répartit des conversations, pas des requêtes
caption: Quatre tours de conversation, avec un agent en version 7 et un canary en version 8.
row "Par requête, la conversation A alterne : cache perdu, risque de 400"
seg "tour 1 : v7" 25 code
seg "tour 2 : v8" 25 danger
seg "tour 3 : v7" 25 code
seg "tour 4 : v8" 25 danger
row "Par conversation, A reste en version 7"
seg "tour 1 : v7" 25 code
seg "tour 2 : v7" 25 code
seg "tour 3 : v7" 25 code
seg "tour 4 : v7" 25 code
row "Par conversation, B reste en version 8"
seg "tour 1 : v8" 25 ok
seg "tour 2 : v8" 25 ok
seg "tour 3 : v8" 25 ok
seg "tour 4 : v8" 25 ok
```

**Garde-fous d'arrêt.** Fixe-les avant de démarrer : taux de tâches réussies, taux de `isError`, refus, coût par tâche, latence p95. Un canary à 5 % sur 2 000 conversations par jour voit 100 cas par jour. Une panne qui touche 1 % des cas n'y apparaît qu'une fois par jour en moyenne : garde le palier plusieurs jours, ou augmente la part. Le calcul est dans [les expériences](#/m/experiences).

### Ce qui rend un rollback possible

Un **rollback** consiste à renvoyer les **nouvelles** conversations vers la version précédente. Cela échoue dans trois cas fréquents :

1. L'outil v1 a déjà été retiré du serveur. L'ancien agent repart sans son outil.
2. La nouvelle version a écrit dans un format que l'ancienne ne sait pas lire, dans une mémoire ou dans une base.
3. Personne ne sait quelle combinaison tournait, parce que prompt, outils et modèle changeaient séparément.

Le rollback se teste, comme une restauration de sauvegarde.

## Gateway, routage et parité entre plateformes

Deux gateways différentes portent le même nom. La **gateway MCP** se place devant tes serveurs d'outils. La **gateway LLM** se place devant l'API du modèle, pour centraliser clés, budgets, journaux et choix de plateforme.

Côté MCP, les en-têtes `Mcp-Method` et `Mcp-Name` permettent de router et de limiter par outil sans lire le corps. Vérifie aussi `MCP-Protocol-Version` : seules les versions qui imposent la cohérence entre en-têtes et corps rendent ces en-têtes fiables.

Côté modèle, une gateway doit laisser passer ce qu'elle ne connaît pas : en-têtes bêta, nouveaux champs, nouveaux types de blocs. Un exemple réel de 2026 : les SDK récents envoient la clé dans `Authorization` au lieu de `X-Api-Key`. Une gateway qui ne lit que l'ancien en-tête renvoie 401 à toutes les applications le jour de la montée de version.

Router vers une autre plateforme n'est sûr que si elle offre les **mêmes fonctions**. Voici un état fin 2026, à revérifier avant chaque décision.

| Fonction | API Claude et Claude Platform on AWS | Amazon Bedrock | Vertex AI (Google) | Foundry |
|---|---|---|---|---|
| Messages, outils, prompt caching | oui | oui | oui | oui |
| Tool search | oui | oui | oui | oui |
| MCP connector (API Messages) | bêta | non | non | bêta |
| Code execution, Skills par l'API | oui | non | non | selon l'hébergement |
| Message Batches | oui | non | non | non |

Une cinquième offre existe : Claude sur Google Cloud **opéré par Anthropic**. Elle a le MCP connector en bêta, la code execution, les Skills et les batches, que Vertex AI opéré par Google n'a pas. Demande donc qui opère la plateforme, pas seulement quel cloud la facture.

La ligne qui manque décide. Si ton agent dépend du MCP connector, Bedrock n'est pas un secours valide, sauf si ton code sait jouer le client MCP. Fais donc tourner le **même jeu de tests sur chaque plateforme** de fallback, avec les vrais outils, à chaque changement.

::: case La description améliorée qui a perdu les remboursements
**Situation.** Un agent de support utilise un serveur MCP tenu par l'équipe paiement. Un mardi, le taux de remboursements traités passe de 31 % à 4 %. Aucune erreur, latence normale, aucun déploiement côté agent, modèle inchangé. Les clients reçoivent une réponse polie qui les renvoie vers un formulaire.

**Ce qu'on élimine.** Un modèle inchangé et des réponses bien formées écartent une panne d'API. L'absence de `isError` écarte un refus de droits. Les traces montrent que `refund_order` n'est **plus appelé du tout**, alors que les autres outils le sont normalement.

**Cause.** L'équipe paiement a « clarifié » la description : « Crée un avoir comptable après validation du service financier ». Le schéma n'a pas bougé, donc ses tests de contrat sont passés. Le modèle, lui, a compris que cet outil ne le concernait plus.

**Décision.** Tout de suite, figer la liste d'outils sur la version précédente, ce qui rend le service sans attendre l'autre équipe. Ensuite, traiter la description comme une interface : diff bloquant en CI sur le nom, la description et le schéma, evals de sélection d'outil exécutées sur chaque diff, et alerte sur la chute des appels à un outil clé.

**Ce qu'on n'a pas fait.** Ajouter « utilise toujours `refund_order` » au system prompt aurait corrigé ce cas et masqué le suivant. Changer de modèle n'aurait rien réparé, puisque la cause est dans le texte de l'outil.
:::

## Tests de migration

Un changement d'outil, de prompt ou de plateforme passe par les mêmes contrôles, du moins cher au plus cher.

| Test | Question posée | Bloquant ? |
|---|---|---|
| **Contrat** | Nom, schéma et description ont-ils bougé ? | Oui, sans revue |
| **Rejeu** | Sur des conversations enregistrées, l'agent choisit-il le même outil avec les mêmes arguments ? | Oui, sous un seuil fixé |
| **Bout en bout** | L'état final du système de test est-il correct ? | Oui, sur le golden set |
| **Parité** | Même jeu, autre plateforme : mêmes résultats ? | Oui, avant d'en faire un fallback |
| **Rollback** | L'ancienne version repart-elle vraiment ? | Oui, à chaque version majeure |

Ne change qu'**un élément à la fois**. Modèle, prompt et outil modifiés ensemble donnent une régression impossible à attribuer.

### Quand c'est le modèle qui change

Un identifiant de modèle désigne une version figée : rien ne bouge tant que tu ne le changes pas, jusqu'à sa date de retrait. Les tests ci-dessus mènent à l'une de ces décisions :

| Ce que montrent les tests | Décision |
|---|---|
| Aucun gain attendu, aucun retrait proche | **Figer** la version, et noter la date de la prochaine revue |
| Mauvais outil choisi, format ou longueur différents | **Retoucher** prompts et descriptions, puis rejouer toute la suite |
| Qualité tenue, mais tokens, coût ou latence déplacés | **Refaire la baseline**, avec les seuils du canary et les alertes |
| Une tranche critique échoue, et il reste du temps | **Reporter**, avec une condition de reprise et une date |
| Le retrait est proche | Migrer vers une cible active, en réduisant le périmètre si une tranche échoue |

Un canary comparé à l'ancienne baseline de coût s'arrêterait à tort. Recalcule donc les seuils **avant** de l'ouvrir. La méthode complète est dans [la migration de modèle](#/m/migration-modele).

## Pièges d'examen

- **« Le schéma n'a pas changé, donc c'est compatible »** oublie la description et le sens des champs.
- **« Exposer v1 et v2 au même agent »** crée de l'ambiguïté. Les deux existent sur le serveur, l'agent n'en voit qu'une.
- **« Répartir les requêtes à 5 % »** : la bonne réponse répartit les **conversations** ou les utilisateurs.
- **« Le shadow mode est sans risque »** est faux si les outils d'écriture sont réels.
- **« Basculer sur une autre plateforme en cas de panne »** suppose une parité testée. Cherche dans l'énoncé la fonction absente.
- **« Filtrer les serveurs par leur nom »** ne contrôle rien. Filtre par URL ou par commande.
- **« Ouvrir un port entrant pour Anthropic »** quand l'énoncé l'interdit : pense tunnel, puis garde OAuth derrière.

## Fiche de révision

| À savoir | Règle |
|---|---|
| Serveur MCP en production | Sans état, idempotent, token vérifié par le serveur lui-même |
| MCP connector possible ? | Plateforme qui l'offre (ni Bedrock ni Vertex AI), serveur HTTP, aucune exigence ZDR |
| Tunnel MCP | Connexion sortante, chiffré jusqu'à ton proxy, ne remplace pas OAuth |
| Allowlist | Serveurs par URL ou commande, outils refusés par défaut, egress limité |
| Nom d'outil inconnu dans `configs` | Accepté sans erreur : à vérifier au démarrage |
| Description d'outil | Se teste et se relit comme un prompt |
| Changement cassant | Nouvel outil `_v2`, bascule par agent, retrait à zéro appel |
| Changement de sens ou d'unité | Nouveau nom de champ, toujours |
| Liste d'outils dans une conversation | Figée. Sinon cache perdu et risque de 400 |
| Skills en production | Version précise, pas `latest` |
| Shadow | Écritures simulées, dépense doublée |
| Canary | Attribution stable par conversation, seuils d'arrêt fixés avant |
| Rollback | Ancienne version de tout encore en service, et testé |
| Nouveau modèle | Figer, retoucher, refaire la baseline ou reporter, selon les tests et la date de retrait |
| En-têtes MCP | `Mcp-Method`, `Mcp-Name`, `MCP-Protocol-Version` pour router |
| Fallback de plateforme | Seulement avec parité de fonctions vérifiée par tests |

**Le réflexe** : comportement qui change sans erreur et sans déploiement chez toi, donc compare la liste d'outils d'aujourd'hui à celle d'hier.
