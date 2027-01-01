---
id: config-entreprise
title: Déployer Claude Code dans une organisation
summary: Imposer une politique que personne ne contourne par accident, choisir où passe le trafic vers le modèle, mesurer l'usage, cadrer la CI et l'Agent SDK, et gouverner ce que les équipes partagent.
intro: "Dans une entreprise, certaines règles de Claude Code doivent s'appliquer à tous les postes sans que chacun puisse les retirer."
minutes: 50
objectives: [A7.2, D8.4]
sources:
  - title: Set up Claude Code for your organization (Claude Code Docs)
    url: https://code.claude.com/docs/en/admin-setup
  - title: Deploy managed settings (Claude Code Docs)
    url: https://code.claude.com/docs/en/managed-settings
  - title: Configure server-managed settings (Claude Code Docs)
    url: https://code.claude.com/docs/en/server-managed-settings
  - title: Configure permissions (Claude Code Docs)
    url: https://code.claude.com/docs/en/permissions
  - title: Managed MCP (Claude Code Docs)
    url: https://code.claude.com/docs/en/managed-mcp
  - title: Require Bash sandboxing for your organization (Claude Code Docs)
    url: https://code.claude.com/docs/en/sandbox-admin-config
  - title: Bash sandboxing overview (Claude Code Docs)
    url: https://code.claude.com/docs/en/sandboxing
  - title: Bash sandboxing reference (Claude Code Docs)
    url: https://code.claude.com/docs/en/sandbox-reference
  - title: Claude Agent SDK, types publiés des settings (npm)
    url: https://www.npmjs.com/package/@anthropic-ai/claude-agent-sdk
  - title: LLM gateway (Claude Code Docs)
    url: https://code.claude.com/docs/en/llm-gateway
  - title: Enterprise deployment overview (Claude Code Docs)
    url: https://code.claude.com/docs/en/third-party-integrations
  - title: Monitoring usage (Claude Code Docs)
    url: https://code.claude.com/docs/en/monitoring-usage
  - title: Manage costs effectively (Claude Code Docs)
    url: https://code.claude.com/docs/en/costs
---

## En une minute

- Les **managed settings** sont la politique que l'organisation impose à Claude Code. Ils passent devant les réglages de l'utilisateur, du projet et de la ligne de commande.
- Ils arrivent par trois canaux : la console d'administration de claude.ai (**server-managed**), le **MDM** (*mobile device management*, l'outil qui configure ton parc de machines) ou un **fichier** sur la machine. Par défaut, **un seul** s'applique : le premier, dans cet ordre, qui livre au moins un réglage.
- Un développeur peut ajouter ses entrées à une liste de ta politique, comme les commandes permises. Pour l'en empêcher, ajoute le **verrou** de cette liste, un réglage nommé `allowManaged…Only`.
- Une règle de permission compare le texte d'une commande. La **sandbox** limite ce que la commande peut faire. Une **gateway** contrôle le trafic vers le modèle. Combiner ces contrôles, c'est la défense en profondeur (*defense in depth*).
- La politique de la console n'atteint pas une CI qui utilise la clé API d'une autre organisation. Mets alors un **fichier dans l'image du runner**.
- Une Skill, un prompt ou un MCP server partagé a besoin d'un propriétaire, de conditions d'entrée et d'une date de retrait.

Ce module suppose connus les settings, les permission modes et les hooks, vus dans [les bases de Claude Code](#/m/claude-code-bases). « La console » désigne partout celle de claude.ai. La **Claude Console**, qui crée les clés API, est un autre produit.

## D'où vient la politique

Prends 300 développeurs. Claude ne doit jamais lire `.env`, et personne ne doit utiliser `bypassPermissions`, le mode qui approuve presque tout sans demander. Un `.claude/settings.json` par dépôt ne suffit pas : il en manquera toujours un. Il te faut l'équivalent d'un admission controller : une politique définie au centre, appliquée sur chaque machine.

| Canal | Où il vit | Mise à jour | Son point fort | Sa limite |
|---|---|---|---|---|
| Server-managed | Console claude.ai, page **Managed settings** (offres Team et Enterprise) | Au démarrage, puis chaque heure | Il n'y a rien à installer, et les sessions cloud de tes développeurs reçoivent aussi la politique | Il n'atteint que les sessions connectées à ton organisation |
| MDM | Préférences gérées de macOS, registre `HKLM` de Windows | Au démarrage, puis toutes les 30 minutes | Il faut des droits administrateur pour le modifier, et il s'applique quel que soit le fournisseur du modèle | Il n'atteint pas les sessions cloud hébergées par Anthropic |
| Fichier | `managed-settings.json` dans un dossier système (`/etc/claude-code/` sous Linux) | Au démarrage, puis dès que le fichier change | Il se place dans une image de runner ou de poste | Un administrateur local peut le modifier, et il n'atteint pas les sessions cloud hébergées par Anthropic |

Sous Windows, le registre `HKCU` peut aussi porter une politique, mais l'utilisateur peut y écrire : ce n'est pas un contrôle.

```flow
title: Un seul canal géré s'applique, et le développeur complète ses listes
caption: Claude Code lit les canaux dans l'ordre des rangs. Si la console livre une seule clé de réglage, le MDM et le fichier sont écartés, à quelques clés près.
dir: TB
node srv "Server-managed\nconsole claude.ai" ext
node mdm "MDM\nmacOS ou Windows" code
node file "Fichier\nmanaged-settings.json" code
node pick "Premier canal qui livre\nau moins une clé" claude
node dev "Réglages du développeur\nutilisateur, projet, local" human
node eff "Configuration effective\nde la session" ok
srv -> pick "rang 1"
mdm -> pick "rang 2"
file -> pick "rang 3"
pick -> eff "fixe les valeurs"
dev -> eff "complète les listes"
```

::: trap Une clé anodine qui désactive tout le reste
Le MDM livre quarante règles de permission depuis un an. Un collègue ajoute une seule clé dans la console : la version minimale de Claude Code. Dès la synchronisation suivante, la console devient le premier canal non vide, et les quarante règles cessent de s'appliquer, sans avertissement.
:::

Il y a deux remèdes : choisir un canal unique, ou fusionner les canaux en mettant `managedSourcesBehavior` à `"merge"` dans le premier canal qui livre un réglage. La plupart des listes s'additionnent alors, et le verrou le plus strict gagne. La liste des MCP servers permis (`allowedMcpServers`) et celle des modèles permis (`availableModels`) ne s'additionnent pas : Claude Code prend en entier celle du premier canal.

Quelques clés échappent à la règle du premier canal : Claude Code les lit dans **tous** les canaux gérés, même sans fusion. Par exemple, `deniedMcpServers` (les MCP servers interdits), `maxEffortLevel` (l'effort maximal permis) et la plupart des variables du bloc `env`. Les règles `permissions.deny` n'en font pas partie.

Pour diagnostiquer, `/status` nomme le canal retenu et les canaux écartés. `claude doctor` liste les entrées invalides et dit si le téléchargement de la politique de la console a échoué.

### Ce que la console ne voit pas

La politique de la console est un contrôle **côté client**, pas une frontière de sécurité (*security boundary*). C'est Claude Code qui la télécharge, s'il parle à `api.anthropic.com` avec un identifiant de ton organisation. Elle manque donc dans quatre cas fréquents :

- la session passe par Bedrock, Vertex AI (renommé Agent Platform), Foundry, Claude Platform on AWS ou une adresse personnalisée (`ANTHROPIC_BASE_URL`) ;
- la session utilise une clé API de la Claude Console : cette clé appartient à une autre organisation que ton offre Team ou Enterprise ;
- l'identifiant vient d'un script `apiKeyHelper` ou d'une fédération d'identité, qui ne déclenchent pas le téléchargement ;
- le téléchargement échoue, et la machine n'a pas de copie en cache de moins de 24 heures.

Pour une CI, deux corrections existent : déposer un fichier géré dans l'image du runner, ou remplacer la clé par un token OAuth de ton organisation, créé avec `claude setup-token`. Le fichier est plus robuste, car il ne dépend pas de l'identifiant du job. Le token, lui, est ignoré par l'option `--bare`, le démarrage minimal de Claude Code. Si tu utilises les deux, la console redevient le premier canal et écarte le fichier, sauf si tu demandes la fusion.

```seq
title: Console injoignable, rien en cache : un réglage du poste décide du démarrage
caption: Ce réglage s'appelle forceRemoteSettingsRefresh. Il ne concerne que les sessions qui consultent la console.
actor f "Poste\nMDM ou fichier" data
actor c "Claude Code" code
actor s "Console\nclaude.ai" ext
c -> f "lit la politique locale"
f --> c "réglage présent ou absent"
c -> s "demande la politique"
s --> c "échec réseau"
note c "Réglage absent : la session peut démarrer sans politique distante" danger
note c "Réglage à true : la session ne démarre pas" ok
```

`forceRemoteSettingsRefresh: true` rend le démarrage **fail closed** : sans politique fraîche, la session ne démarre pas. Sans ce réglage, Claude Code continue avec sa copie en cache, si elle a moins de 24 heures. Sans copie valable, tout dépend de l'identifiant. Avec un compte Team ou Enterprise, la session est en général déjà bloquée. Avec une clé ou un token, elle peut démarrer sans politique. Livre ce réglage par MDM ou par fichier, pour qu'il soit déjà là au premier démarrage. En contrepartie, si `api.anthropic.com` est injoignable, plus aucune session qui consulte la console ne démarre.

::: key
Choisis le MDM pour les postes gérés, la console pour les sessions cloud et les postes non gérés, un fichier dans l'image pour les runners de CI. Si le trafic passe par un cloud tiers, prends le MDM ou le fichier.
:::

## Ce que le développeur peut encore changer

Quand un réglage contient une **valeur simple**, la valeur gérée l'emporte. Pour quelques clés de sécurité, une valeur plus stricte du développeur compte quand même, comme un `maxEffortLevel` plus bas. Quand un réglage contient une **liste**, les entrées de la politique, du projet et de l'utilisateur s'additionnent, sauf pour quelques listes de modèles comme `availableModels`. Le piège est là : tu livres `permissions.allow` avec dix commandes sûres, un développeur en ajoute une onzième dans ses réglages, et elle passe.

| Tu veux | Liste à livrer | Verrou à ajouter |
|---|---|---|
| Seules nos règles de permission comptent | `permissions.allow`, `permissions.deny` | `allowManagedPermissionRulesOnly` |
| Seuls nos hooks tournent | `hooks` | `allowManagedHooksOnly` |
| Seuls nos MCP servers approuvés se connectent | `allowedMcpServers` | `allowManagedMcpServersOnly` |
| Seuls nos domaines sont joignables depuis Bash | `sandbox.network.allowedDomains` | `sandbox.network.allowManagedDomainsOnly` |

`allowManagedPermissionRulesOnly` a deux effets de bord. Il écarte les règles écrites dans les fichiers du développeur et du dépôt, même leurs `deny` utiles : recopie ces interdictions dans la politique. Il ignore aussi l'option `--allowedTools`, mais pas `--disallowedTools`, qui ne peut que restreindre. Un job de CI qui comptait sur `--allowedTools` perd donc son allowlist : place-la dans le fichier géré du runner.

Ce verrou laisse une brèche dans la sandbox, qui limite les commandes Bash (voir plus bas). Une règle `WebFetch(domain:...)` du développeur ouvre encore un domaine à ces commandes, et une règle `Edit` leur ouvre un dossier en écriture. `allowManagedDomainsOnly` ferme la partie réseau. Pour l'écriture, aucun verrou n'empêche le développeur d'ajouter un dossier.

Certains réglages gérés ne sont que des **valeurs de départ** : on change `model`, `effortLevel` et `permissions.defaultMode` en cours de session. Pour limiter vraiment le choix, ajoute `availableModels` et `enforceAvailableModels` pour les modèles, `maxEffortLevel` pour l'effort, et les deux clés de la section suivante pour les modes.

### Imposer ou interdire un permission mode

| Contexte | Mode de départ | À interdire | Raison |
|---|---|---|---|
| Poste de développement | `default` (demander) ou `acceptEdits` (accepter les modifications de fichiers) | `bypassPermissions` | Le poste porte les identifiants de la personne |
| Dépôt réglementé | `plan` (proposer sans modifier) ou `default` | `bypassPermissions` et `auto` | Une personne doit approuver, pas le modèle qui juge les actions en mode `auto` |
| CI | `dontAsk` (refuser au lieu de demander) et une allowlist courte | `bypassPermissions` | Personne n'est là pour répondre |
| Conteneur jetable, sans secret | `bypassPermissions` toléré | Aucun | Le conteneur limite les dégâts |

`permissions.disableBypassPermissionsMode: "disable"` retire `bypassPermissions` et neutralise l'option `--dangerously-skip-permissions`. `permissions.disableAutoMode: "disable"` retire `auto`. Sans `defaultMode`, une session récente dans un terminal démarre en `auto` quand ce mode est disponible, et `claude -p` en `default`.

::: note Ce qui se passe quand on demande un mode interdit
La session **démarre quand même**, dans un autre mode, sans erreur (vérifié sur Claude Code 2.1.358). Si `bypassPermissions` est interdit, elle prend le mode de `permissions.defaultMode`, sinon le mode de départ intégré, qui est `default` avec `claude -p`. Si c'est `auto` qui est interdit, elle démarre en `default`.

En CI, le résultat est trompeur : en `default`, personne n'approuve, les appels qui demandent un accord sont refusés, et le job peut finir au vert sans avoir rien modifié. Donne-lui `dontAsk` et ses règles `allow`. Pour contrôler l'interdiction, lance le job avec `--output-format stream-json --verbose` et lis le champ `permissionMode` du message `system/init`.
:::

### Hooks gérés

Un hook géré sert surtout à **bloquer** une action avant qu'elle ait lieu (`PreToolUse`, code de sortie 2) ou à la **tracer** après coup (`PostToolUse`). Un utilisateur ne peut pas le désactiver avec son propre `disableAllHooks`.

`allowManagedHooksOnly` va plus loin : les hooks des utilisateurs et des dépôts ne tournent plus, donc un dépôt cloné ne peut plus lancer son script par ce moyen. Restent les hooks gérés et ceux qu'une application enregistre par l'Agent SDK. Mais les automatisations locales cessent aussi, comme le formatage après édition. Pour les garder, place-les dans un plugin imposé par l'organisation, dont les hooks continuent de tourner : voir [emballer et distribuer](#/m/plugins-distribution). Enfin, `claude --bare` ne lance pas les hooks : un job dont l'audit repose sur eux ne doit pas utiliser cette option.

## Empiler les contrôles

Prends quatre chemins par lesquels un fichier peut sortir de la machine : la commande `curl`, la même cachée dans `sh -c`, un script Python qui ouvre une socket, un MCP server local.

```stack
title: Plus un contrôle agit bas dans le système, moins il laisse de chemins à une fuite
caption: Chaque ligne suppose un contrôle posé seul. En vert, les chemins fermés. En rouge, ceux qui restent ouverts.
row "Règle deny sur curl : 1 chemin fermé sur 4"
seg "curl" 10 ok
seg "sh -c curl, script Python, MCP server" 30 danger
row "Hook géré qui cherche curl : 2 sur 4"
seg "curl, sh -c curl" 20 ok
seg "script Python, MCP server" 20 danger
row "Sandbox, domaines gérés : 3 sur 4"
seg "curl, sh -c curl, script Python" 30 ok
seg "MCP server" 10 danger
row "Conteneur, réseau filtré : 4 sur 4"
seg "les quatre chemins" 40 ok
```

Garde quand même les trois premiers contrôles : ils ne servent pas qu'au réseau. La règle `deny` interdit à Claude un fichier, ou une commande telle qu'il l'écrit. Seule, elle n'arrête ni un script ni un MCP server qui ouvre ce fichier. Le hook journalise et vérifie une condition métier. La sandbox limite aussi les écritures. Un cinquième contrôle agit hors de la machine : les **droits du token** d'accès au dépôt. En lecture seule, il ne peut rien écrire dans le dépôt distant, même si tout le reste a cédé.

### La sandbox comme condition de démarrage

La sandbox de Bash n'est **pas active par défaut**. Et si une dépendance manque, comme `bubblewrap` sous Linux, Claude Code exécute les commandes sans elle. La commande `/status` le signale, avec la ligne « Sandbox not running ». Trois clés changent ce comportement :

- `sandbox.enabled: true` l'active ;
- `sandbox.failIfUnavailable: true` empêche Claude Code de démarrer sur un poste ou un runner où elle ne peut pas fonctionner ;
- `sandbox.allowUnsandboxedCommands: false` retire à Claude la possibilité de relancer une commande hors sandbox.

Pour le réseau, ajoute `sandbox.network.allowManagedDomainsOnly: true`. Sans ce verrou, c'est le permission mode qui décide pour un hôte hors liste : Claude Code pose la question en `default`, refuse en `dontAsk` et laisse passer en `bypassPermissions`.

::: trap La sandbox de Bash n'est pas une frontière de sécurité
La documentation officielle le dit : un dépôt piégé, qui influence les commandes, peut la contourner. Elle ne couvre ni les hooks, ni les MCP servers locaux, ni les outils de fichiers et web de Claude. Un domaine autorisé peut aussi recevoir des données volées. Pour du code hostile, la frontière est un conteneur ou une VM, avec une sortie réseau filtrée.
:::

Sous Windows natif, la sandbox de Bash n'existe pas : avec `failIfUnavailable`, Claude Code n'y démarre plus, et il faut passer par WSL2.

### Contrôler les MCP servers

| Besoin | Mécanisme |
|---|---|
| Imposer un ensemble fixe de serveurs | Fichier `managed-mcp.json` déposé sur la machine |
| Fournir des serveurs distants à tous, en plus des leurs | `managedMcpServers` |
| Approuver un catalogue où chacun choisit | `allowedMcpServers` et `allowManagedMcpServersOnly: true` |
| Bloquer vite un serveur précis | `deniedMcpServers`, qui l'emporte toujours sur l'allowlist |

`managed-mcp.json` ne peut pas être livré par la console. Dans `allowedMcpServers` et `deniedMcpServers`, une entrée désigne un serveur par `serverUrl`, `serverCommand` ou `serverName`.

::: trap Filtrer par nom
`{ "serverName": "github" }` n'identifie rien, car l'utilisateur choisit ce nom : n'importe qui peut appeler son serveur « github ». C'est comme autoriser une image par son tag plutôt que par son registre et son digest. Filtre par `serverUrl` pour un serveur distant et par `serverCommand` (commande et arguments exacts) pour un serveur local.
:::

::: example Une politique de poste complète
```json
{
  "allowManagedPermissionRulesOnly": true,
  "permissions": {
    "allow": ["Bash(npm test *)", "Bash(git diff *)"],
    "ask": ["Bash(git push *)"],
    "deny": ["Read(./.env)", "Read(./.env.*)", "Read(./secrets/**)"],
    "disableBypassPermissionsMode": "disable"
  },
  "allowManagedMcpServersOnly": true,
  "allowedMcpServers": [
    { "serverUrl": "https://mcp.acme.example/*" }
  ],
  "sandbox": {
    "enabled": true,
    "failIfUnavailable": true,
    "allowUnsandboxedCommands": false,
    "network": {
      "allowManagedDomainsOnly": true,
      "allowedDomains": ["git.acme.example", "paquets.acme.example"]
    }
  }
}
```
Cette politique verrouille trois listes : les règles de permission, les MCP servers et les domaines. Le développeur peut encore élargir la sandbox, par exemple avec ses règles `Edit` ou avec `excludedCommands`, la liste des commandes exemptées.
:::

## Router vers le modèle

Claude Code peut appeler l'API d'Anthropic ou passer par un cloud : Amazon Bedrock, Claude Platform on AWS, Google Cloud (Vertex AI) ou Microsoft Foundry. Choisis le fournisseur où tes contrats, ta conformité et ta facturation sont déjà en place. Une variable comme `CLAUDE_CODE_USE_BEDROCK` ou `CLAUDE_CODE_USE_VERTEX` le sélectionne.

Une **LLM gateway** est un service que tu opères entre les postes et le fournisseur.

```flow
title: Les postes ont une identité, seule la gateway a les clés
caption: La gateway vérifie l'identité, puis appelle le fournisseur avec sa propre clé. Un poste ne détient jamais cette clé. En pointillé, les fournisseurs du modèle.
dir: TB
node dev "Poste\nidentité personnelle" human
node ci "Runner de CI\nidentité de service" code
node gw "LLM gateway\nclés, budgets, audit" code
node ant "API Anthropic" ext
node bed "Bedrock" ext
node ver "Vertex AI\nou Foundry" ext
dev -> gw
ci -> gw
gw -> ant
gw -> bed
gw -> ver
```

| Tu gagnes | Tu paies |
|---|---|
| Des clés de fournisseur gardées côté serveur | Un service critique de plus à garder disponible |
| Selon le produit, des budgets, des quotas et un audit par personne ou par équipe | De la latence ajoutée à chaque appel |
| Un changement de fournisseur sans toucher aux postes, si la gateway leur présente toujours le format de l'API d'Anthropic | Une mise à jour quand l'API ajoute un en-tête ou une fonction |

Si aucun de ces gains ne te sert, une gateway n'est qu'un point de panne de plus (*single point of failure*).

Anthropic fournit une gateway à héberger toi-même, **Claude apps gateway**. Le développeur s'y connecte avec le compte de l'entreprise (SSO), et chaque groupe reçoit ses managed settings, même si le modèle vient d'un cloud tiers. Elle ne convient pas à une CI, car la connexion s'approuve dans un navigateur.

**Rendre la route obligatoire.** Définir `ANTHROPIC_BASE_URL` dans le profil shell propose un chemin sans l'imposer. Pour l'imposer, livre dans le même canal géré la liste des fournisseurs permis (`customEndpoint` désigne ton adresse) et l'adresse de la gateway :

```json
{
  "allowedProviders": ["customEndpoint"],
  "env": { "ANTHROPIC_BASE_URL": "https://claude-gw.acme.example" }
}
```

Une session réglée sur un fournisseur absent de la liste est refusée au démarrage. Livre ces deux clés par MDM ou par fichier, car une session réglée sur Bedrock ne consulte pas la console.

Sur un cloud tiers, **épingle les versions de modèle** (*model pinning*) avec `ANTHROPIC_DEFAULT_OPUS_MODEL` et ses équivalents. Sinon, un alias comme `opus` suit la valeur par défaut de Claude Code, qui peut viser un modèle pas encore activé dans ton compte. Décide toi-même du jour de la bascule, avec les evals de [migrer de modèle](#/m/migration-modele).

Ces réglages ne s'appliquent qu'à Claude Code. Pour un script qui appelle l'API directement, agis sur les clés et sur le réseau de sortie.

## Voir l'usage et le coût

| Tu passes par | Dépense | Plafond | Détail par personne |
|---|---|---|---|
| Team ou Enterprise | Rapport de dépense | Limites dans les réglages d'organisation | Export CSV, API d'analytics sur Enterprise |
| Claude Console | Page de coût | Limites d'organisation et de workspace | Tableau de bord Claude Code de la Console, Claude Code Analytics API |
| Bedrock, Vertex AI, Foundry | Facturation du cloud | Contrôles de budget du cloud | **OpenTelemetry** ou gateway |

Les tableaux de bord d'Anthropic ne couvrent ni Bedrock, ni Vertex AI, ni Foundry. **OpenTelemetry**, le standard ouvert des métriques, des logs et des traces, fonctionne avec tous les fournisseurs.

```json
{
  "env": {
    "CLAUDE_CODE_ENABLE_TELEMETRY": "1",
    "OTEL_METRICS_EXPORTER": "otlp",
    "OTEL_LOGS_EXPORTER": "otlp",
    "OTEL_EXPORTER_OTLP_PROTOCOL": "http/protobuf",
    "OTEL_EXPORTER_OTLP_ENDPOINT": "https://otel.acme.example:4318"
  }
}
```

Tu reçois des métriques comme `claude_code.token.usage`, `claude_code.cost.usage` ou `claude_code.commit.count`, et des événements comme `claude_code.tool_result`.

**Ventiler par équipe.** Ces données ignorent ton organigramme. Ajoute-le avec `OTEL_RESOURCE_ATTRIBUTES`, dans le bloc `env` des managed settings de **chaque groupe** : une configuration par groupe dans la console Enterprise, ou un profil MDM différent. Fixée là, l'étiquette passe devant celle que le développeur mettrait dans ses réglages.

```json
{ "env": { "OTEL_RESOURCE_ATTRIBUTES": "department=paiements,team.id=checkout" } }
```

Par défaut, chaque clé devient un label sur chaque série de métriques : quarante équipes passent sans peine, un numéro de ticket ferait exploser le stockage.

**Ventiler par personne.** Avec un compte Claude, les données portent l'e-mail de la personne. Avec une clé API ou un cloud tiers, elles ne portent qu'un identifiant anonyme, `user.id` : ajoute l'identité dans la même variable, poste par poste (`enduser.id=…`), ou passe par une gateway qui identifie chacun.

**Suivre les décisions de permission.** L'événement `claude_code.tool_decision` dit si un tool call a été accepté ou refusé (`decision`), et d'où vient la décision (`source` : une configuration, un hook ou la personne). Lis-le par équipe pour corriger ta politique. Si l'équipe checkout approuve à la main 300 commandes Bash par semaine, il manque sans doute une règle `allow` (`OTEL_LOG_TOOL_DETAILS`, décrit plus bas, montre lesquelles). Si les refus de source `config` montent en CI, l'allowlist du job est trop courte. L'événement ne montre pas tous les refus : une lecture bloquée par une règle `deny` n'en produit en général pas.

Prends trois précautions :

- **Le coût est une estimation**, calculée au tarif public. Le réglage `modelPricing` y applique tes tarifs négociés. La facture reste la référence.
- **Le contenu est masqué par défaut.** `OTEL_LOG_USER_PROMPTS` ajoute le texte des prompts et, si tu ne règles rien d'autre, celui des réponses. `OTEL_LOG_ASSISTANT_RESPONSES` à `0` garde les réponses masquées. `OTEL_LOG_TOOL_DETAILS` ajoute les commandes et les paramètres des outils. Avant d'enregistrer ces contenus, prévois une base légale (*legal basis*, la raison que la loi admet pour traiter ces données), un accès limité à quelques personnes nommées et une conservation courte. Détail dans [la conformité](#/m/conformite).
- **Un dépôt ne peut ni activer la télémétrie, ni choisir sa destination.** Il peut encore couper un signal avec la valeur `none`, sauf si les managed settings fixent cette variable : règle-la donc au centre.

## Headless et CI

Sur un runner, Claude Code tourne en mode **headless** (`claude -p`) : personne ne répond à ses questions. Le code vient parfois d'inconnus, et des secrets sont à portée. Tout se décide donc avant le lancement.

```bash
claude -p "Relis le diff de cette branche. Rends les défauts bloquants." \
  --setting-sources user \
  --tools "Read,Grep,Glob,Bash" \
  --allowedTools "Read" "Grep" "Glob" "Bash(git diff *)" \
  --permission-mode dontAsk \
  --max-budget-usd 2 \
  --output-format json
```

| Risque en CI | Guardrail |
|---|---|
| L'agent tente une action que personne n'a prévue | `dontAsk` et une allowlist courte |
| Le dépôt apporte ses hooks et ses MCP servers | `--setting-sources user`, qui ignore les réglages du dépôt, ou `--bare`, qui lit encore les règles de permission et le bloc `env` du dépôt |
| L'agent tourne en boucle et la dépense monte | `--max-budget-usd`, un plafond calculé sur une estimation, et le délai maximal du job |
| Une pull request externe fait sortir un secret | Un premier job analyse avec un token en lecture et, pour seul secret, l'accès au modèle, dont `claude -p` a besoin. Un second publie |
| Quelqu'un ajoute `--dangerously-skip-permissions` au workflow | `permissions.disableBypassPermissionsMode: "disable"` dans le `managed-settings.json` de l'image du runner |

L'auteur d'un workflow peut défaire les quatre premiers guardrails du tableau. Le dernier, le fichier de l'image, lui échappe à deux conditions : l'auteur ne choisit pas l'image, et le job n'a ni droits root ni `sudo`. Le découpage en deux jobs est expliqué dans [sans surveillance](#/m/sans-surveillance).

### La même politique dans l'Agent SDK

```ts
import { query } from "@anthropic-ai/claude-agent-sdk";

const journaliser = async (input) => { console.error(input.tool_name); return {}; };

const revue = query({
  prompt: "Relis la branche et classe les défauts par gravité",
  options: {
    settingSources: [],                                 // ni réglages du dépôt, ni ceux de l'utilisateur
    permissionMode: "dontAsk",                          // refuse le reste
    tools: ["Read", "Grep", "Glob", "Agent"],           // ce qui existe
    allowedTools: ["Read", "Grep", "Glob", "Agent"],    // ce qui passe
    agents: {
      securite: {
        description: "Cherche les failles dans un diff",
        prompt: "Tu ne signales que des failles démontrables.",
        tools: ["Read", "Grep"],                        // sinon il hérite des outils de la session
        maxTurns: 15,
      },
    },
    hooks: { PreToolUse: [{ hooks: [journaliser] }] },  // journalise les tool calls
    maxBudgetUsd: 2,
  },
});
try {
  for await (const m of revue) {
    if (m.type !== "result") continue;
    if (m.subtype === "success" && !m.is_error) console.log(m.result);
    else { console.error("Échec :", m.subtype); process.exitCode = 1; }
  }
} catch (e) {
  // budget ou tours épuisés : après le résultat, query() lève aussi une exception
  console.error(e);
  process.exitCode = 1;
}
```

Retiens quatre points pour l'examen :

- `settingSources: []` écarte les réglages utilisateur, projet et local. Il **n'écarte pas** les managed settings : la politique de la machine s'applique aussi à ton service. Claude Code lit encore `~/.claude.json` et, par défaut, l'auto memory, les notes qu'il prend d'une session à l'autre. Ce n'est donc **pas une isolation entre clients** : donne à chaque client son propre système de fichiers, et ajoute `CLAUDE_CODE_DISABLE_AUTO_MEMORY=1`.
- Si tu omets `settingSources`, ces trois niveaux sont chargés, hooks du dépôt compris. Si tu as besoin du `CLAUDE.md`, ajoute `"project"` en connaissance de cause.
- `allowedTools` approuve des outils d'avance, alors que `tools` limite les outils intégrés qui existent. Le premier sans le second laisse Bash visible. Aucun des deux ne retire un outil MCP : utilise pour cela `disallowedTools` avec `mcp__*`.
- `permissionMode: "bypassPermissions"` ouvre ce mode dès le départ, et `allowDangerouslySkipPermissions: true` permet d'y passer en cours de session. Si une revue de code montre l'une de ces options, demande dans quel conteneur tourne l'agent.

## Gouverner ce qui est partagé

Un prompt copié dans douze dépôts devient douze prompts différents. Plus un objet partagé **peut agir**, comme un MCP server, plus les conditions doivent être strictes.

| Objet | Exigences de qualité | Exigences de sûreté | Au moment du retrait |
|---|---|---|---|
| Prompt ou `CLAUDE.md` commun | Un cas d'usage, des exemples testés, une version | Aucun secret, et aucune règle à garantir (sa place est dans un hook) | Il est retiré du dépôt source |
| Skill | Des evals avec et sans la Skill | Une relecture des scripts embarqués | Elle est retirée de la marketplace **et** désinstallée des postes |
| MCP server | Des noms d'outils sans ambiguïté, des messages d'erreur utiles | Lecture seule d'abord, moindre privilège (*least privilege*), identité par personne, journal d'audit | Il quitte l'allowlist gérée et entre dans `deniedMcpServers` |

Le cycle est le même pour les trois :

1. **Entrée.** L'objet a un propriétaire nommé et joignable. Quelqu'un d'autre le relit.
2. **Pilote.** Une équipe l'essaie deux semaines, avec un critère de succès écrit avant.
3. **Généralisation.** La version est épinglée, les changements sont notés, le rollback est testé.
4. **Revue périodique.** On lit la télémétrie, et on relance les evals à chaque changement de modèle. Un objet sans propriétaire ou sans usage est retiré.
5. **Dépréciation** (*deprecation*). On annonce une date et un remplaçant, puis on bloque techniquement, sinon l'ancien objet reste utilisé.

Un plugin retiré de la marketplace continue de tourner là où il est installé. Mets `forceRemoveDeletedPlugins` à `true` dans `marketplace.json` : une fois sa copie de la marketplace à jour, le poste le désinstalle au démarrage d'une session. Un plugin imposé par les managed settings se retire dans ces réglages.

**L'exception.** Une équipe a parfois une bonne raison de ne pas suivre la règle. Un refus la pousse vers un outil non déclaré. Un accord oral vide la règle de son sens. Écris donc une exception (*waiver*). Exemple : l'équipe mobile veut un MCP server dont la revue n'est pas finie.

- **Demandeur et raison** : l'équipe mobile, qui doit tester sur de vrais appareils.
- **Propriétaire** : une personne nommée, qui répond du risque.
- **Date de fin** : dans 30 jours, l'entrée quitte l'allowlist sans nouvelle décision.
- **Contrôle compensatoire** (*compensating control*), pour réduire le risque d'ici là : lecture seule, sur un projet de test.
- **Revue** : au bout de 15 jours, avec le journal des appels réels.

Sans date de fin, une exception devient une règle que personne n'a relue. Si dix équipes demandent la même, change la règle.

**Mesurer le résultat, pas seulement l'adoption.** L'adoption dit que l'outil sert, pas qu'il aide. Suis aussi les défauts échappés (*escaped defects*, trouvés après la mise en production), le délai de livraison (*lead time*) et le taux de rollback, et compare le groupe pilote à une équipe semblable. Exemple : 85 % des développeurs d'un pilote utilisent une Skill de revue. Le délai passe de 5 à 4 jours, mais les défauts échappés passent de 2 à 5 pour 100 changements. On corrige la Skill et on mesure de nouveau avant de généraliser.

```matrix
title: N'impose que ce qui est grave et identique pour toutes les équipes
caption: Un écart est une équipe qui ne suit pas la pratique commune. Borner, c'est laisser choisir dans une liste approuvée. Si tu imposes tout, les gens passent à des outils que tu ne vois plus.
x "Besoins différents selon l'équipe" "peu" "beaucoup"
y "Gravité d'un écart" "faible" "forte"
tl "Imposer" "Protection des secrets, modes interdits, route vers le modèle" danger
tr "Borner" "MCP servers approuvés, modèles permis" claude
bl "Proposer un défaut" "Modèle de départ, format des commits" ok
br "Laisser libre" "Skills métier, subagents, style de travail" plain
```

La politique se déploie comme du code : versionnée dans git, relue, puis essayée sur un groupe pilote. Sur une offre Enterprise, la console accepte une configuration par groupe. Ces configurations **ne fusionnent pas** : un membre en reçoit une seule, la mieux classée. Une interdiction commune doit donc figurer dans chacune, et dans la configuration générale.

::: case La règle qui valait partout, sauf en CI
**Situation.** Une entreprise de 300 développeurs interdit `bypassPermissions` depuis la console claude.ai. Sur les postes, `/status` confirme la politique. Un audit trouve pourtant quatorze workflows de CI qui tournent avec `--dangerously-skip-permissions`. Les runners utilisent une clé API de la Claude Console.

**Ce qu'on élimine.** Corriger les quatorze workflows n'empêche pas un quinzième. Écrite dans `CLAUDE.md`, l'interdiction ne serait qu'une consigne au modèle. Activer `forceRemoteSettingsRefresh` ne change rien : le téléchargement n'est pas en panne, la clé du runner appartient à une autre organisation.

**Décision.** On dépose `managed-settings.json` dans l'image des runners, avec `disableBypassPermissionsMode`, les règles `deny` et la sandbox. Un test de l'image demande le mode interdit et **vérifie que `system/init` annonce `default`**. Les workflows passent à `dontAsk` avec leur allowlist, sinon ils ne feraient plus rien. Le token des runners perd le droit d'écrire sur la branche principale.

**Ce qu'on n'a pas fait.** Remplacer la console partout : elle reste le bon canal pour les sessions cloud des développeurs.
:::

## Pièges d'examen

- **« On ajoute la clé dans la console, le MDM complétera »** : par défaut, le premier canal non vide écarte les autres.
- **« `defaultMode` interdit les autres modes »** : il choisit seulement le mode de départ.
- **« Interdire `bypassPermissions` fait échouer le job »** : le job démarre dans un autre mode, et peut finir au vert sans rien faire.
- **« Un `deny` sur `curl` bloque la sortie réseau »** : il faut la sandbox avec des domaines gérés, puis un pare-feu.
- **« Le `CLAUDE.md` géré fait respecter la règle »** : il oriente. Une garantie vient d'une règle de permission, d'un hook, de la sandbox ou des droits d'un token.

## Fiche de révision

| À savoir | Règle |
|---|---|
| Canaux gérés | Claude Code lit la console, puis le MDM, puis le fichier. Seul le premier qui livre un réglage s'applique, sauf s'il contient `managedSourcesBehavior: "merge"` |
| Vérifier | `/status` montre le canal retenu, `claude doctor` les entrées rejetées |
| Démarrage fail closed | `forceRemoteSettingsRefresh` empêche de démarrer sans politique fraîche. Livre-le par MDM ou par fichier |
| Politique d'une CI | Un fichier géré dans l'image du runner |
| Fermer une liste gérée | Ajoute son verrou `allowManaged…Only`, sinon le développeur la complète |
| Interdire un mode | Mets `disableBypassPermissionsMode` ou `disableAutoMode` à `"disable"` |
| Sandbox obligatoire | Active-la (`enabled`), refuse de démarrer sans elle (`failIfUnavailable`), interdis d'en sortir (`allowUnsandboxedCommands: false`) |
| Vraie frontière de sécurité | Un conteneur ou une VM avec une sortie réseau filtrée |
| Route obligatoire | Livre `allowedProviders` et l'adresse de la gateway, par MDM ou par fichier |
| Usage par équipe | OpenTelemetry, avec `OTEL_RESOURCE_ATTRIBUTES` fixé pour chaque groupe |
| Lancement en CI | Mode `dontAsk` (refuser sans demander), allowlist courte, réglages du dépôt ignorés, budget |
| Agent SDK | `settingSources: []` écarte les réglages du dépôt et de l'utilisateur, pas les managed settings |
| Subagent | Sans `tools`, il hérite des outils de la session ouverts aux subagents, MCP compris. Certains, comme `AskUserQuestion`, lui sont retirés |
| Preuve qu'un outil aide | Défauts échappés, délai de livraison, taux de rollback |
