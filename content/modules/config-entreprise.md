---
id: config-entreprise
title: Déployer Claude Code dans une organisation
summary: Imposer une politique que personne ne contourne par accident, choisir où passe le trafic vers le modèle, mesurer l'usage, cadrer la CI et l'Agent SDK, et gouverner ce que les équipes partagent.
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

- Les **managed settings** sont la politique de l'organisation. Ils passent devant les réglages de l'utilisateur, du projet et de la ligne de commande.
- Ils arrivent par trois canaux : la console d'administration de claude.ai (**server-managed**), le **MDM** (*mobile device management*, l'outil qui configure ton parc de machines) ou un **fichier** sur la machine. Par défaut, **un seul** s'applique : le premier, dans cet ordre, qui livre au moins une clé.
- Un développeur peut ajouter ses entrées à une liste gérée. Pour l'en empêcher, il faut un **verrou** `allowManaged…Only`.
- Une règle de permission compare le texte d'une commande. La **sandbox** limite ce que la commande peut faire une fois lancée. Une **gateway** contrôle le trafic vers le modèle. On les combine : c'est la défense en profondeur (*defense in depth*).
- La politique de la console n'atteint pas une CI qui utilise une clé d'une autre organisation. Un **fichier dans l'image du runner** l'atteint.
- Une Skill, un prompt ou un serveur MCP partagé a besoin d'un propriétaire, de conditions d'entrée et d'une date de retrait.

Ce module suppose connus les settings, les permission modes et les hooks, vus dans [les bases de Claude Code](#/m/claude-code-bases). Ici, tu passes du poste d'une personne à un parc entier. « La console » désigne partout celle de claude.ai. La **Claude Console**, qui crée les clés API, est un autre produit.

## D'où vient la politique

Prends 300 développeurs. Tu veux que personne n'utilise `bypassPermissions`, le mode qui approuve presque tout sans demander (les règles `deny` s'y appliquent encore), et que `.env` ne soit jamais lu. Un `.claude/settings.json` par dépôt ne suffit pas : il manquera toujours un dépôt. Il te faut l'équivalent d'un admission controller : une politique définie au centre et évaluée sur chaque machine.

| Canal | Où il vit | Mise à jour | Son point fort | Sa limite |
|---|---|---|---|---|
| Server-managed | Console claude.ai, page **Managed settings** (offres Team et Enterprise) | Au démarrage, puis chaque heure | Il n'y a rien à installer, et les sessions cloud sont couvertes | Il n'atteint que les sessions connectées à ton organisation |
| MDM | Préférences gérées de macOS, registre `HKLM` de Windows | Au démarrage, puis toutes les 30 minutes | Il faut des droits administrateur pour le modifier, et il s'applique quel que soit le fournisseur du modèle | Il n'atteint pas les sessions cloud hébergées par Anthropic |
| Fichier | `managed-settings.json` dans un dossier système (`/etc/claude-code/` sous Linux) | Dès que le fichier change | Il se place dans une image de runner ou de poste | Un administrateur local peut le modifier |

Sous Windows, le registre `HKCU` peut aussi porter une politique, mais l'utilisateur peut y écrire : ce n'est pas un contrôle.

```flow
title: Un seul canal géré s'applique, le développeur complète ses listes
caption: Comportement par défaut. Si la console livre une clé, le MDM et le fichier sont écartés.
dir: TB
node srv "Server-managed\nconsole" ext
node mdm "MDM\nplist ou HKLM" code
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
Le MDM livre quarante règles de permission depuis un an. Un collègue ajoute une seule clé dans la console : la version minimale de Claude Code. Dès la synchronisation suivante, la console devient le premier canal non vide, et les quarante règles du MDM cessent de s'appliquer. Claude Code n'affiche aucun avertissement : il faut lancer `/status` pour le voir.
:::

Il y a deux remèdes : choisir un canal unique, ou fusionner les canaux en mettant `managedSourcesBehavior` à `"merge"` dans le canal le plus haut. Les listes s'additionnent alors, et le verrou le plus strict gagne. Une exception est à connaître : les allowlists qui restreignent, comme `allowedMcpServers` (les serveurs MCP permis), ne s'additionnent pas. Chacune vient entière du canal le plus haut qui la définit.

Quelques clés échappent à la règle du premier canal. Claude Code les lit dans **tous** les canaux gérés, même sans fusion. C'est le cas du verrou des domaines de la sandbox, de `allowManagedMcpServersOnly`, `deniedMcpServers`, `maxEffortLevel`, `forceRemoteSettingsRefresh` et des variables du bloc `env`. Ce n'est pas le cas des règles `permissions.deny`.

Pour diagnostiquer, lance deux commandes sur la machine concernée. `/status` nomme le canal retenu et les canaux écartés. `claude doctor` liste les entrées invalides et dit si la récupération de la politique distante a échoué.

### Ce que la console ne voit pas

La politique de la console est un contrôle **côté client**, pas une frontière de sécurité (*security boundary*). C'est Claude Code qui la télécharge, s'il parle à `api.anthropic.com` avec un identifiant de ton organisation. Elle manque donc dans quatre cas fréquents :

- la session passe par Bedrock, Vertex AI (renommé Agent Platform, puis Gemini platform), Foundry, Claude Platform on AWS ou une `ANTHROPIC_BASE_URL` personnalisée ;
- la session utilise une clé API de la Claude Console : cette clé appartient à une autre organisation que ton offre Team ou Enterprise ;
- l'identifiant vient d'un script `apiKeyHelper` ou d'une fédération d'identité, qui ne déclenchent pas le téléchargement ;
- le téléchargement échoue, et la machine n'a pas de copie en cache de moins de 24 heures.

Pour une CI, deux corrections existent : déposer un fichier géré dans l'image du runner, ou remplacer la clé par un token OAuth de ton organisation, créé avec `claude setup-token`. Le fichier est plus robuste, car il s'applique quel que soit l'identifiant du job. Le token, lui, est ignoré par l'option `--bare`, le démarrage minimal de Claude Code.

```seq
title: Console injoignable, rien en cache : un réglage local décide du démarrage
actor f "Politique du poste\nMDM ou fichier" data
actor c "Claude Code" code
actor s "Serveur de politique" ext
c -> f "lit la politique locale"
f --> c "forceRemoteSettingsRefresh"
c -> s "demande la politique distante"
s --> c "échec réseau"
note c "Réglage absent : la session peut démarrer sans politique distante" danger
note c "Réglage à true : Claude Code s'arrête" ok
```

`forceRemoteSettingsRefresh: true` rend le démarrage **fail closed** : sans politique fraîche, la session ne démarre pas. Sans ce réglage, Claude Code continue avec sa copie en cache. Si la copie manque, une personne connectée avec un compte Team ou Enterprise est en général déjà bloquée, mais une session ouverte avec une clé ou un token peut partir sans politique. Livre ce réglage par MDM ou par fichier, pour qu'il soit déjà là au premier démarrage. En contrepartie, si `api.anthropic.com` est injoignable, plus aucune session qui consulte la console ne démarre.

::: key
Choisis le MDM pour les postes gérés, la console pour les sessions cloud et les postes non gérés, un fichier dans l'image pour les runners de CI. Si le trafic passe par un cloud tiers, prends le MDM ou le fichier. Si tu utilises plusieurs canaux, décide explicitement s'ils fusionnent.
:::

## Ce que le développeur peut encore changer

Quand un réglage contient une **valeur simple**, la valeur gérée l'emporte. Quelques clés de sécurité font exception, dans un seul sens : une valeur plus stricte du développeur compte encore, comme un `maxEffortLevel` plus bas. Quand un réglage contient une **liste**, les entrées de la politique, du projet et de l'utilisateur s'additionnent, sauf pour quelques listes de modèles comme `availableModels`. L'erreur est fréquente : tu livres `permissions.allow` avec dix commandes sûres, un développeur en ajoute une onzième dans ses réglages, et elle passe.

| Tu veux | Liste à livrer | Verrou à ajouter |
|---|---|---|
| Seules nos règles de permission comptent | `permissions.allow`, `permissions.deny` | `allowManagedPermissionRulesOnly` |
| Seuls nos hooks tournent | `hooks` | `allowManagedHooksOnly` |
| Seuls nos serveurs MCP approuvés se connectent | `allowedMcpServers` | `allowManagedMcpServersOnly` |
| Seuls nos domaines sont joignables depuis Bash | `sandbox.network.allowedDomains` | `sandbox.network.allowManagedDomainsOnly` |

`allowManagedPermissionRulesOnly` a deux effets de bord. Il écarte les règles écrites dans les fichiers du développeur et du dépôt, y compris leurs `deny` utiles : recopie celles-ci dans la politique. Il ignore aussi l'option `--allowedTools` (mais pas `--disallowedTools`, qui ne peut que restreindre). Un job de CI qui comptait sur elle perd son allowlist : place-la dans le fichier géré du runner.

Une brèche reste ouverte quand la sandbox est active. Les règles d'autorisation `WebFetch(domain:...)` et `Edit` du développeur élargissent encore ce que les commandes peuvent joindre et écrire. `allowManagedDomainsOnly` ferme la partie réseau. Rien ne ferme la partie écriture pour les règles `Edit` de ses réglages personnels.

Certains réglages gérés ne sont que des **valeurs de départ**. `model` se change avec `/model`, et `permissions.defaultMode` se change en cours de session. Pour limiter vraiment le choix, ajoute `availableModels` et `enforceAvailableModels` pour les modèles, `maxEffortLevel` pour l'effort, et les deux clés de la section suivante pour les modes.

### Imposer ou interdire un permission mode

| Contexte | Mode de départ | À interdire | Raison |
|---|---|---|---|
| Poste de développement | `default` ou `acceptEdits` | `bypassPermissions` | Le poste porte les identifiants de la personne |
| Dépôt réglementé | `plan` ou `default` | `bypassPermissions` et `auto` | Une personne doit approuver, pas le modèle qui juge les actions en mode `auto` |
| CI | `dontAsk` et une allowlist courte | `bypassPermissions` | Personne ne répond : tout ce qui n'est pas prévu doit être refusé |
| Conteneur jetable, sans secret | `bypassPermissions` toléré | Aucun | Le conteneur limite les dégâts |

`permissions.disableBypassPermissionsMode: "disable"` retire `bypassPermissions` et neutralise l'option `--dangerously-skip-permissions`. `permissions.disableAutoMode: "disable"` retire `auto`. `defaultMode` choisit seulement le mode de départ : il n'interdit pas d'en changer. S'il est absent, un terminal récent démarre en `auto` quand ce mode est disponible, et `claude -p` en `default`.

::: note Ce qui se passe quand on demande un mode interdit
La session **démarre quand même**, dans un autre mode. Si `bypassPermissions` est interdit, elle prend le mode de `permissions.defaultMode`. S'il n'est pas défini, elle prend le mode de départ intégré, qui est `default` avec `claude -p`. Si c'est `auto` qui est interdit, elle démarre en `default`. Aucune erreur n'arrête le job (vérifié sur Claude Code 2.1.358). En CI, le résultat est trompeur : en `default`, personne n'approuve, les appels sont refusés, et le job peut finir au vert sans avoir rien fait. Pour contrôler l'interdiction, lis le champ `permissionMode` du message `system/init` dans la sortie `stream-json`. Pour que le job travaille, donne-lui `dontAsk` et ses règles `allow`.
:::

### Hooks gérés

Un hook géré sert surtout à **bloquer** une action avant qu'elle ait lieu (`PreToolUse`, code de sortie 2) ou à la **tracer** après coup (`PostToolUse`). Un utilisateur ne peut pas le désactiver avec son propre `disableAllHooks`.

`allowManagedHooksOnly` va plus loin : les hooks des utilisateurs et des dépôts ne tournent plus. Un dépôt cloné ne peut donc plus lancer son propre script sur le poste par ce moyen. Restent les hooks gérés et ceux qu'une application enregistre par l'Agent SDK. Mais les automatisations locales, comme le formatage après édition, cessent aussi. Pour les garder, place-les dans un plugin imposé par l'organisation : ses hooks continuent de tourner, comme expliqué dans [emballer et distribuer](#/m/plugins-distribution). Méfie-toi enfin de `claude --bare`, qui ne lance pas les hooks : un job dont l'audit repose sur eux ne doit pas utiliser cette option.

## Empiler les contrôles

Un fichier peut sortir de la machine par quatre chemins : la commande `curl`, la même cachée dans `sh -c`, un script Python qui ouvre une socket, un serveur MCP local. Le schéma teste ces quatre chemins contre quatre contrôles.

```stack
title: La même fuite tentée de quatre façons, face à quatre contrôles
caption: Chaque ligne suppose un contrôle posé seul. Plus il agit bas dans le système, moins la forme de l'appel compte.
row "Règle deny sur curl"
seg "arrêté" 10 ok "curl"
seg "passe" 10 danger "sh -c curl"
seg "passe" 10 danger "script Python"
seg "passe" 10 danger "serveur MCP"
row "Hook géré qui cherche curl"
seg "arrêté" 10 ok "curl"
seg "arrêté" 10 ok "sh -c curl"
seg "passe" 10 danger "script Python"
seg "passe" 10 danger "serveur MCP"
row "Sandbox, domaines gérés"
seg "arrêté" 10 ok "curl"
seg "arrêté" 10 ok "sh -c curl"
seg "arrêté" 10 ok "script Python"
seg "passe" 10 danger "serveur MCP"
row "Conteneur, réseau filtré"
seg "arrêté" 10 ok "curl"
seg "arrêté" 10 ok "sh -c curl"
seg "arrêté" 10 ok "script Python"
seg "arrêté" 10 ok "serveur MCP"
```

Garde quand même les trois premiers contrôles : ils ne servent pas qu'au réseau. La règle `deny` interdit aux outils de Claude un fichier, ou une commande telle qu'il l'écrit, et lui explique le refus. Seule, elle n'arrête ni un script ni un serveur MCP qui ouvre ce fichier. Le hook journalise et vérifie une condition métier. La sandbox limite aussi les écritures. Un cinquième contrôle agit hors de la machine : les **droits du token** d'accès au dépôt. Un token en lecture seule ne peut rien écrire, même si tout le reste a cédé.

### La sandbox comme condition de démarrage

La sandbox de Bash n'est **pas active par défaut**. Et si une dépendance manque, comme `bubblewrap` sous Linux, Claude Code exécute les commandes sans elle : seul `/status` affiche « Sandbox not running ». Trois clés changent cela :

- `sandbox.enabled: true` l'active ;
- `sandbox.failIfUnavailable: true` refuse de démarrer si elle ne peut pas fonctionner ;
- `sandbox.allowUnsandboxedCommands: false` retire à Claude la possibilité de relancer une commande hors sandbox.

Pour le réseau, ajoute `sandbox.network.allowManagedDomainsOnly: true`. Sans ce verrou, c'est le permission mode qui décide pour un hôte hors liste : Claude Code pose la question en `default`, refuse en `dontAsk` et laisse passer en `bypassPermissions`.

::: trap La sandbox de Bash n'est pas une frontière de sécurité
La documentation officielle le dit en toutes lettres. Un dépôt piégé, qui influence les commandes, peut la contourner. Elle ne couvre ni les hooks, ni les serveurs MCP locaux, ni les outils de fichiers et web de Claude. Un développeur peut encore ajouter des `excludedCommands`, et un domaine autorisé peut recevoir des données. Pour du code hostile, la frontière est un conteneur ou une VM, avec une sortie réseau filtrée.
:::

Teste sur chaque système avant de généraliser. Sous Windows natif, la sandbox de Bash n'existe pas : avec `failIfUnavailable`, Claude Code n'y démarre plus et il faut passer par WSL2.

### Contrôler les serveurs MCP

| Besoin | Mécanisme |
|---|---|
| Imposer un ensemble fixe de serveurs | Fichier `managed-mcp.json` déposé sur la machine |
| Fournir des serveurs distants à tous, en plus des leurs | `managedMcpServers` |
| Approuver un catalogue où chacun choisit | `allowedMcpServers` et `allowManagedMcpServersOnly: true` |
| Bloquer vite un serveur précis | `deniedMcpServers`, qui l'emporte toujours sur l'allowlist |

`managed-mcp.json` ne peut pas être livré par la console. Dans les deux listes, une entrée désigne un serveur par `serverUrl`, `serverCommand` ou `serverName`.

::: trap Filtrer par nom
`{ "serverName": "github" }` n'identifie rien : le nom est une étiquette choisie par l'utilisateur. N'importe qui appelle son serveur « github ». Filtre par `serverUrl` pour un serveur distant et par `serverCommand` (commande et arguments exacts) pour un serveur local. C'est comme autoriser une image par son tag plutôt que par son registre et son digest.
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
Chaque liste de cet exemple a son verrou, sinon un développeur pourrait la compléter. Rien ne verrouille en revanche ses règles `Edit`, qui élargissent les écritures de la sandbox, ni ses `excludedCommands`.
:::

## Router vers le modèle

Claude Code peut appeler l'API d'Anthropic, Amazon Bedrock, Google Cloud (Vertex AI), Microsoft Foundry ou Claude Platform on AWS. Regarde d'abord où tes contrats, ta conformité et ta facturation sont déjà en place. Des variables comme `CLAUDE_CODE_USE_BEDROCK`, `CLAUDE_CODE_USE_VERTEX` ou `CLAUDE_CODE_USE_FOUNDRY` sélectionnent le fournisseur.

Une **LLM gateway** est un service que tu opères entre les postes et le fournisseur. Chaque poste s'identifie auprès d'elle et ne détient jamais la clé du fournisseur.

```flow
title: Les postes ont une identité, seule la gateway a les clés
dir: TB
node dev "Poste\nidentité personnelle" human
node ci "Runner de CI\nidentité de service" code
node gw "LLM gateway\nclés, budgets, audit" code
node ant "API Anthropic" ext
node bed "Bedrock" ext
node ver "Vertex AI ou Foundry" ext
dev -> gw
ci -> gw
gw -> ant
gw -> bed
gw -> ver
```

| Tu gagnes | Tu paies |
|---|---|
| Une seule clé fournisseur, gardée côté serveur | Un service critique de plus à garder disponible |
| Des budgets, des quotas et un audit par personne ou par équipe | De la latence ajoutée à chaque appel |
| Un changement de fournisseur sans toucher aux postes | Une mise à jour quand l'API ajoute un en-tête ou une fonction |

Si tu n'as besoin ni d'audit central, ni de budgets, ni de plusieurs fournisseurs, une gateway n'est qu'un point de panne de plus (*single point of failure*). La console ou ton cloud donnent déjà des limites de dépense.

**Rendre la route obligatoire.** Définir `ANTHROPIC_BASE_URL` dans le profil shell propose un chemin sans l'imposer. Pour l'imposer, livre dans le même canal géré la liste des fournisseurs permis et l'adresse de la gateway :

```json
{
  "allowedProviders": ["customEndpoint"],
  "env": { "ANTHROPIC_BASE_URL": "https://claude-gw.acme.example" }
}
```

Une session réglée sur un fournisseur absent de la liste est refusée au démarrage. Livre ces deux clés par MDM ou par fichier. Si elles ne sont que dans la console, elles n'atteignent pas une session déjà réglée sur Bedrock, par exemple, puisque cette session ne consulte pas la console.

Sur un cloud tiers, **épingle les versions de modèle** (`ANTHROPIC_DEFAULT_OPUS_MODEL` et ses équivalents). Sinon, un alias comme `opus` suit la valeur par défaut de Claude Code, qui peut viser un modèle pas encore activé dans ton compte. Décide toi-même du jour de la bascule, avec les evals de [migrer de modèle](#/m/migration-modele).

Dernier point : ces réglages ne s'appliquent qu'à Claude Code. Un script qui appelle l'API directement les ignore. Pour le contrôler lui aussi, agis sur les clés et sur le réseau de sortie.

## Voir l'usage et le coût

| Tu passes par | Dépense | Plafond | Détail par personne |
|---|---|---|---|
| Team ou Enterprise | Rapport de dépense | Limites dans les réglages d'organisation | Export CSV, API d'analytics sur Enterprise |
| Claude Console | Page de coût | Limites d'organisation et de workspace | Tableau de bord Claude Code de la Console, Claude Code Analytics API |
| Bedrock, Vertex AI, Foundry | Facturation du cloud | Budgets du cloud | **OpenTelemetry** ou gateway |

Les tableaux de bord d'Anthropic ne couvrent pas l'usage qui passe par un cloud tiers. **OpenTelemetry**, le standard ouvert des métriques, des logs et des traces, fonctionne avec tous les fournisseurs et alimente tes propres outils.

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

**Ventiler par équipe.** Ces données ne connaissent pas ton organigramme. Ajoute-le toi-même avec `OTEL_RESOURCE_ATTRIBUTES`, dans le bloc `env` des managed settings de **chaque groupe** : une configuration par groupe dans la console Enterprise, ou un profil MDM différent. Fixée là, l'étiquette passe devant celle que le développeur mettrait dans ses réglages.

```json
{ "env": { "OTEL_RESOURCE_ATTRIBUTES": "department=paiements,team.id=checkout" } }
```

Chaque clé devient un label sur chaque série de métriques. Quarante équipes, c'est sans danger ; un numéro de ticket ferait exploser le stockage. Une valeur ne contient ni espace ni virgule.

**Suivre les décisions de permission.** L'événement `claude_code.tool_decision` dit si un appel d'outil a été accepté ou refusé (`decision`), et d'où vient la décision (`source` : une configuration, un hook ou la personne). Lu par équipe, il corrige ta politique. Si l'équipe checkout approuve à la main 300 fois par semaine le même `npm test`, il manque une règle `allow`. Si les refus de source `config` montent en CI, l'allowlist du job est trop courte. L'événement ne nomme pas la règle qui a refusé, et la plupart des lectures ou écritures bloquées par une règle `deny` n'en envoient pas.

Prends trois précautions :

- **Le coût est une estimation**, calculée au tarif public. Le réglage `modelPricing` y applique tes tarifs négociés. La facture reste la référence.
- **Le contenu est masqué par défaut.** `OTEL_LOG_USER_PROMPTS` ajoute le texte des prompts et, si tu ne règles rien d'autre, celui des réponses. `OTEL_LOG_ASSISTANT_RESPONSES` à `0` garde les réponses masquées. `OTEL_LOG_TOOL_DETAILS` ajoute les commandes et les paramètres des outils. Laisse tout cela éteint par défaut. Pour l'activer, il te faut une base légale (*legal basis*, la raison que la loi admet pour traiter ces données), un accès limité à quelques personnes nommées et une conservation courte, quelques jours par exemple. Le détail est dans [la conformité](#/m/conformite).
- **Un dépôt ne peut pas détourner la télémétrie** : il ne peut ni l'activer, ni choisir sa destination. Il peut encore couper un signal avec la valeur `none`, sauf si les managed settings fixent cette variable. C'est donc bien au centre de la configurer.

Ne juge pas une équipe sur son seul volume. Une forte consommation de tokens peut venir d'une équipe productive, ou de sessions dont personne ne vide jamais le contexte.

## Headless et CI

Sur un runner, personne ne répond aux questions, le code vient parfois d'inconnus et des secrets sont à portée. Décide donc avant le lancement tout ce qu'une personne déciderait pendant la session.

```bash
claude -p "Relis le diff de cette branche. Rends les défauts bloquants." \
  --setting-sources user \
  --tools "Read,Grep,Glob,Bash" \
  --allowedTools "Read" "Grep" "Glob" "Bash(git diff *)" \
  --permission-mode dontAsk \
  --max-budget-usd 2 \
  --output-format json
```

| Risque en CI | Garde-fou |
|---|---|
| L'agent tente une action que personne n'a prévue | `dontAsk` et une allowlist courte |
| Le dépôt apporte ses hooks et ses serveurs MCP | `--setting-sources user`, ou `--bare`, qui lit encore les règles et le bloc `env` du dépôt |
| L'agent tourne en boucle et la dépense monte | `--max-budget-usd`, un plafond calculé sur une estimation, et le délai maximal du job |
| Une pull request externe fait sortir un secret | Un premier job analyse sans secret, avec un token en lecture. Un second publie |
| Quelqu'un ajoute `--dangerously-skip-permissions` au workflow | `managed-settings.json` dans l'image du runner |

Un auteur de workflow peut défaire les quatre premiers garde-fous. Le cinquième est dans l'image, hors de sa portée tant qu'il ne choisit pas l'image. Le découpage en deux jobs est détaillé dans [sans surveillance](#/m/sans-surveillance).

### La même politique dans l'Agent SDK

```ts
import { query } from "@anthropic-ai/claude-agent-sdk";

const journaliser = async (input) => { console.error(input.tool_name); return {}; };

const revue = query({
  prompt: "Relis la branche et classe les défauts par gravité",
  options: {
    settingSources: [],                                 // rien du dépôt ni du poste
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
    hooks: { PreToolUse: [{ hooks: [journaliser] }] },  // voit tous les appels
    maxBudgetUsd: 2,
  },
});
for await (const m of revue) if (m.type === "result") console.log(m.subtype);
```

Retiens quatre points pour l'examen :

- `settingSources: []` écarte les réglages utilisateur, projet et local. Il **n'écarte pas** les managed settings : la politique de la machine s'applique aussi à ton service. Claude Code lit aussi toujours `~/.claude.json` et l'auto memory, les notes qu'il prend d'une session à l'autre. Ce n'est donc **pas une isolation entre clients** : donne à chaque client son propre système de fichiers, et ajoute `CLAUDE_CODE_DISABLE_AUTO_MEMORY=1`.
- Si tu omets cette option, tout est chargé, hooks du dépôt compris. Si tu as besoin du `CLAUDE.md`, ajoute `"project"` en connaissance de cause.
- `allowedTools` approuve d'avance, `tools` limite les outils intégrés qui existent. Le premier sans le second laisse Bash visible. Aucun des deux ne retire un outil MCP : pour cela, il y a `disallowedTools` avec `mcp__*`.
- `bypassPermissions` va de pair avec `allowDangerouslySkipPermissions: true`. Si tu vois l'un ou l'autre en revue de code, demande où est l'isolation.

## Gouverner ce qui est partagé

Un prompt copié dans douze dépôts devient douze prompts différents. Une Skill sans propriétaire donne avec assurance des consignes périmées. Un serveur MCP partagé est plus risqué encore, car il agit. Plus un objet **peut agir**, plus les conditions doivent être strictes.

| Objet | Exigences de qualité | Exigences de sûreté | Au moment du retrait |
|---|---|---|---|
| Prompt ou `CLAUDE.md` commun | Un cas d'usage, des exemples testés, une version | Aucun secret, aucune règle qui devrait être un hook | Il est retiré du dépôt source |
| Skill | Des evals avec et sans la Skill | Une relecture des scripts embarqués | Elle est retirée de la marketplace **et** désinstallée des postes |
| Serveur MCP | Des noms d'outils sans ambiguïté, des messages d'erreur utiles | Lecture seule d'abord, moindre privilège (*least privilege*), identité par personne, journal d'audit | Il entre dans `deniedMcpServers` |

Le cycle est le même pour les trois :

1. **Entrée.** L'objet a un propriétaire nommé et joignable. Quelqu'un d'autre le relit.
2. **Pilote.** Une équipe l'essaie deux semaines, avec un critère de succès écrit avant.
3. **Généralisation.** La version est épinglée, les changements sont notés, le rollback est testé.
4. **Revue périodique.** On lit l'usage dans la télémétrie et on relance les evals à chaque changement de modèle. Un objet sans propriétaire ou sans usage est retiré.
5. **Dépréciation.** On annonce une date et un remplaçant, puis on bloque techniquement. Sans blocage, l'ancien objet reste utilisé.

Retirer un plugin de la marketplace ne suffit pas : la copie déjà installée continue de tourner. Mets `forceRemoveDeletedPlugins` à `true` dans `marketplace.json` pour que Claude Code la désinstalle des postes, une fois leur copie de la marketplace à jour.

**L'exception.** Une équipe a parfois une bonne raison de ne pas suivre la règle. Refuser toujours la pousse vers un outil non déclaré. Accepter à l'oral vide la règle de son sens. Écris donc une exception (*waiver*), avec six champs :

| Champ | Exemple |
|---|---|
| Demandeur | L'équipe mobile |
| Raison | Le serveur MCP de tests sur appareils n'a pas fini sa revue |
| Propriétaire | Une personne nommée, qui répond du risque |
| Date de fin | Dans 30 jours. Ce jour-là, l'entrée quitte l'allowlist sans nouvelle décision |
| Contrôle compensatoire (*compensating control*), qui réduit le risque pendant l'écart | Lecture seule, et un projet de test seulement |
| Revue | Au bout de 15 jours, avec les appels réels sous les yeux |

Une exception sans date de fin est une nouvelle règle que personne n'a relue. Si dix équipes demandent la même, c'est la règle qu'il faut changer.

**Mesurer le résultat, pas seulement l'adoption.** L'adoption dit que l'outil sert, pas qu'il aide. Suis à côté les défauts échappés (*escaped defects*, trouvés après la mise en production), le délai de livraison (*lead time*) et le taux de rollback, et compare le groupe pilote à une équipe semblable. Prends un pilote où 85 % des développeurs utilisent une Skill de revue : le délai passe de 5 à 4 jours, mais les défauts échappés passent de 2 à 5 pour cent changements. On ne généralise pas. On corrige la Skill, puis on mesure de nouveau.

```matrix
title: Imposer, borner, proposer ou laisser libre
x "Variation légitime entre équipes" "faible" "forte"
y "Gravité d'un écart" "faible" "forte"
tl "Imposer" "Protection des secrets, modes interdits, route vers le modèle" danger
tr "Borner" "Catalogue MCP approuvé, modèles permis : l'équipe choisit dedans" claude
bl "Proposer un défaut" "Modèle de départ, format des commits" ok
br "Laisser libre" "Skills métier, sous-agents, style de travail" plain
```

La case « Borner » est souvent la plus utile. Si tu imposes tout, les gens passent à des outils que tu ne vois plus.

La politique se déploie comme du code : versionnée dans git, relue, puis essayée sur un groupe pilote. Sur une offre Enterprise, la console accepte une configuration par groupe. Attention, ces configurations **ne fusionnent pas** : un membre en reçoit une seule, la mieux classée. Une interdiction commune doit donc figurer dans chacune, et dans la configuration générale qui sert aux autres.

::: case La règle qui valait partout, sauf en CI
**Situation.** Une entreprise de 300 développeurs interdit `bypassPermissions` depuis la console claude.ai. Sur les postes, `/status` confirme la politique. Un audit trouve pourtant quatorze workflows de CI qui tournent avec `--dangerously-skip-permissions`. Les runners utilisent une clé API de la Claude Console.

**Ce qu'on élimine.** Corriger les quatorze workflows traite le symptôme : un quinzième arrivera. Ajouter l'interdiction dans `CLAUDE.md` compte sur le modèle. Activer `forceRemoteSettingsRefresh` semble logique, mais ne change rien : le téléchargement n'est pas en panne. La clé du runner appartient à une autre organisation, donc cette politique ne lui est jamais envoyée.

**Décision.** On dépose `managed-settings.json` dans l'image des runners, avec `disableBypassPermissionsMode`, les règles `deny` et la sandbox. Un test de l'image demande le mode interdit et **vérifie que `system/init` annonce `default`**. Les workflows passent à `dontAsk` avec leur allowlist, sinon ils ne feraient plus rien. Le token des runners perd l'écriture sur la branche principale.

**Ce qu'on n'a pas fait.** On n'a pas remplacé la console par le fichier partout : elle reste le bon canal pour les sessions cloud.
:::

## Pièges d'examen

- **« On ajoute la clé dans la console, le MDM complètera »** : par défaut, le premier canal non vide écarte les autres.
- **« Notre allowlist gérée limite les développeurs »** : pas sans le verrou `allowManaged…Only`.
- **« `defaultMode` interdit les autres modes »** : il choisit seulement le mode de départ. Pour interdire, il faut `disableBypassPermissionsMode` ou `disableAutoMode`.
- **« Interdire `bypassPermissions` fait échouer le job »** : le job démarre dans un autre mode, `default` le plus souvent, et ses appels à approuver sont refusés.
- **« Un `deny` sur `curl` bloque la sortie réseau »** : il ne filtre qu'un texte. Pour le réseau, il faut la sandbox avec des domaines gérés, puis un pare-feu.
- **« `settingSources: []` contourne la politique de l'entreprise »** : les managed settings s'appliquent toujours.
- **« Le tableau de bord d'Anthropic montrera l'usage Bedrock »** : non, il faut OpenTelemetry ou une gateway.
- **« Le `CLAUDE.md` géré fait respecter la règle »** : il oriente. Une garantie vient d'une règle de permission, d'un hook, de la sandbox ou des droits d'un token.

## Fiche de révision

| À savoir | Règle |
|---|---|
| Priorité des canaux | La console passe avant le MDM, qui passe avant le fichier. Un seul s'applique par défaut |
| Fusionner les canaux | `managedSourcesBehavior: "merge"` dans le canal le plus haut |
| Vérifier | `/status` montre le canal retenu, `claude doctor` les entrées rejetées |
| Démarrage fail closed | `forceRemoteSettingsRefresh`, livré par MDM ou par fichier |
| Console et CI | Un job qui utilise une clé d'une autre organisation ne reçoit pas la politique |
| Verrouiller une liste | `allowManagedPermissionRulesOnly`, `allowManagedHooksOnly`, `allowManagedMcpServersOnly`, `allowManagedDomainsOnly` |
| Interdire `bypassPermissions` | `disableBypassPermissionsMode`. La session démarre alors dans le mode de `defaultMode`, sinon dans le mode de départ intégré (`default` en headless) |
| Interdire `auto` | `disableAutoMode`. Une session qui devait démarrer en `auto` démarre en `default` |
| Valeur de départ seulement | `model`, `defaultMode`, `effortLevel` |
| Sandbox obligatoire | `enabled`, `failIfUnavailable`, `allowUnsandboxedCommands: false` |
| Ce que la sandbox ne couvre pas | Les hooks, les serveurs MCP locaux, les outils fichiers et web |
| Vraie frontière de sécurité | Un conteneur ou une VM avec une sortie réseau filtrée |
| Ensemble fixe de serveurs MCP | `managed-mcp.json`, que la console ne peut pas livrer |
| Serveur MCP bloqué | `deniedMcpServers` l'emporte toujours. Vise l'URL ou la commande |
| Route obligatoire | `allowedProviders` et l'adresse de la gateway dans `env`, ensemble, par MDM ou par fichier |
| Cloud tiers | Épingle les modèles et mesure l'usage avec OpenTelemetry |
| Usage par équipe | `OTEL_RESOURCE_ATTRIBUTES` (`department`, `team.id`), fixé dans les managed settings de chaque groupe |
| Décisions de permission | Événement `claude_code.tool_decision` : `decision` et `source`, sans le nom de la règle |
| Contenu des prompts et des réponses | Il est absent de la télémétrie par défaut. L'activer demande une base légale, un accès limité et une conservation courte |
| CI | `dontAsk`, allowlist courte, réglages du dépôt ignorés, budget, politique dans l'image |
| SDK | `settingSources: []` écarte les réglages utilisateur, projet et local. Les managed settings, `~/.claude.json` et l'auto memory restent lus : ce n'est pas une isolation entre clients |
| Sous-agent | Sans `tools`, il hérite de tous les outils ouverts aux sous-agents, MCP compris. Quelques-uns, comme `AskUserQuestion`, sont toujours retirés |
| Objet partagé | Un propriétaire, des evals, une revue, une version, une date de retrait, une désinstallation |
| Exception | Demandeur, raison, propriétaire, date de fin, contrôle compensatoire, revue |
| Preuve que ça aide | Défauts échappés, délai de livraison et taux de rollback, à côté de l'adoption |
| Configurations par groupe | Un membre en reçoit une seule, sans fusion |
