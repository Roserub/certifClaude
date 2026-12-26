---
id: config-entreprise
title: Déployer Claude Code dans une organisation
summary: Imposer une politique que personne ne contourne par accident, choisir où passe le trafic vers le modèle, mesurer l'usage, cadrer la CI et l'Agent SDK, et gouverner ce que les équipes partagent.
minutes: 45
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
- Trois canaux de livraison : la console (**server-managed**), le **MDM**, un **fichier** sur la machine. Par défaut, **un seul** s'applique : le plus haut qui livre au moins une clé.
- Les listes se complètent entre niveaux. Pour qu'un développeur ne puisse pas élargir une liste, il faut un **verrou** `allowManaged…Only`.
- Une règle de permission compare du texte. La **sandbox** agit sous la commande. Une **gateway** agit sur le trafic. On les empile.
- La politique de la console n'atteint pas une CI qui utilise une clé d'une autre organisation. Le **fichier dans l'image du runner**, si.
- Une Skill, un prompt ou un serveur MCP partagé a besoin d'un propriétaire, d'une barre d'entrée et d'une date de sortie.

Ce module suppose connus les settings, les permission modes et les hooks, vus dans [les bases de Claude Code](#/m/claude-code-bases). Ici, tu passes du poste d'une personne à une flotte.

## D'où vient la politique

Prends 300 développeurs. Tu veux que personne n'utilise `bypassPermissions` et que `.env` ne soit jamais lu. Une consigne dans un wiki ne suffit pas, un `.claude/settings.json` par dépôt non plus : il manquera toujours un dépôt. Il te faut l'équivalent d'un admission controller : une politique posée par le centre, évaluée sur chaque machine.

| Canal | Où il vit | Mise à jour | Son point fort | Sa limite |
|---|---|---|---|---|
| Server-managed | Console claude.ai, **Managed settings** (offres Team et Enterprise) | Au démarrage, puis chaque heure | Rien à installer, couvre aussi les sessions cloud | N'atteint que les sessions connectées à ton organisation |
| MDM | Préférences gérées macOS, registre `HKLM` sous Windows | Par ton outil de gestion de parc | Protégé par les droits administrateur, vaut pour tout fournisseur | N'atteint pas les sessions cloud hébergées par Anthropic |
| Fichier | `managed-settings.json` dans un dossier système (`/etc/claude-code/` sous Linux) | Dès que le fichier change | Se glisse dans une image de runner ou de poste | Un administrateur local peut le modifier |

Sous Windows, une politique peut aussi vivre dans le registre `HKCU`. L'utilisateur peut y écrire : c'est une valeur par défaut commode, pas un contrôle.

```flow
title: Un seul canal géré gagne, le développeur ne fait que compléter
caption: Comportement par défaut. Le rang 1 non vide écarte les rangs 2 et 3.
dir: TB
node srv "Server-managed\nconsole" ext
node mdm "MDM\nplist ou HKLM" code
node file "Fichier\nmanaged-settings.json" code
node pick "Premier canal qui livre\nau moins une clé" danger
node dev "Réglages du développeur\nutilisateur, projet, local" human
node eff "Configuration effective\nde la session" ok
srv -> pick "rang 1"
mdm -> pick "rang 2"
file -> pick "rang 3"
pick -> eff "gagne sur les valeurs"
dev -> eff "complète les listes"
```

::: trap Une clé anodine qui éteint tout le reste
Le MDM livre quarante règles depuis un an. Un collègue ajoute dans la console une seule clé, la version minimale du client. Dès la synchronisation suivante, la console devient le premier canal non vide et les quarante règles du MDM cessent de s'appliquer. Aucun avertissement ne s'affiche.
:::

```stack
title: Une clé dans la console éteint quarante règles du MDM
caption: Le même poste à trois moments. La console passe toujours avant le MDM.
row "Hier"
seg "Console" 10 plain "vide"
seg "MDM" 10 ok "40 règles appliquées"
row "Aujourd'hui, sans fusion"
seg "Console" 10 ok "1 clé appliquée"
seg "MDM" 10 danger "40 règles ignorées"
row "Aujourd'hui, avec fusion"
seg "Console" 10 ok "1 clé appliquée"
seg "MDM" 10 ok "40 règles appliquées"
```

Le remède : choisir un canal unique, ou mettre `managedSourcesBehavior` à `"merge"` dans le canal le plus haut. Les listes s'additionnent alors et le verrou le plus strict gagne. Une exception à connaître : une allowlist de restriction, comme `allowedMcpServers`, vient entière du canal le plus haut qui la définit. Additionner deux listes d'autorisations élargirait la politique.

Quelques clés de sécurité échappent à la règle du premier canal et sont lues dans **tous** les canaux gérés, même sans fusion : le verrou des domaines de la sandbox, `allowManagedMcpServersOnly`, `deniedMcpServers`, `maxEffortLevel`, `forceRemoteSettingsRefresh` et les variables du bloc `env`. Les règles `permissions.deny`, elles, n'en font pas partie.

Pour diagnostiquer, deux commandes sur la machine concernée. `/status` nomme le canal retenu et les canaux écartés. `claude doctor` liste les entrées invalides et dit si la récupération distante a échoué.

### Ce que la console ne voit pas

La politique de la console est un contrôle **côté client**, pas une frontière de sécurité. Le client la télécharge s'il parle à `api.anthropic.com` avec un identifiant de ton organisation. Elle manque donc dans trois cas fréquents :

- la session passe par Bedrock, Vertex, Foundry ou une `ANTHROPIC_BASE_URL` personnalisée ;
- la session utilise une clé API de la **Claude Console**, qui appartient à une autre organisation que ton offre Team ou Enterprise, ou un identifiant fourni par `apiKeyHelper` ou par fédération, qui ne déclenche pas la récupération ;
- la récupération échoue et la machine n'a pas de copie en cache de moins de 24 heures.

Pour une CI, deux corrections existent : déposer un fichier géré dans l'image du runner, ou remplacer la clé par un token OAuth de ton organisation, créé avec `claude setup-token`. Le fichier est plus robuste : il s'applique quel que soit l'identifiant du job, alors que `--bare` ne lit pas ce token.

```seq
title: Console injoignable, rien en cache : la clé locale décide du démarrage
actor f "Politique du poste\nMDM ou fichier" data
actor c "Claude Code" code
actor s "Serveur de politique" ext
c -> f "lit la politique locale"
f --> c "forceRemoteSettingsRefresh ?"
c -> s "demande la politique distante"
s --> c "échec réseau"
note c "Clé absente : la session peut démarrer sans politique distante" danger
note c "Clé à true : Claude Code s'arrête" ok
```

`forceRemoteSettingsRefresh: true` rend le démarrage **fail closed** : pas de politique fraîche, pas de session. Sans elle, le client continue sur sa copie en cache. Si la copie manque, une personne connectée avec un compte Team ou Enterprise est en général déjà bloquée, mais une session par clé ou par token peut partir sans politique. Pose cette clé par MDM ou par fichier, sinon elle n'est pas là au moment où elle compte. Le prix est clair : si `api.anthropic.com` est injoignable, plus aucune de ces sessions ne démarre. Une session qui ne consulte jamais la console, comme sur Bedrock, n'est pas concernée par cette clé.

::: key
Postes gérés : MDM. Sessions cloud et postes non gérés : console. Runners de CI : fichier dans l'image. Parcs sur un cloud tiers : MDM ou fichier. Si tu combines, décide explicitement comment les canaux se composent.
:::

## Ce que le développeur peut encore changer

Un réglage géré l'emporte sur une **valeur simple**. Sur une **liste**, les niveaux s'additionnent, sauf pour quelques listes de modèles comme `availableModels`. C'est une source d'erreur fréquente : tu livres `permissions.allow` avec dix commandes sûres, un développeur en ajoute une onzième chez lui, et elle marche.

| Tu veux | La liste seule ne suffit pas | Le verrou |
|---|---|---|
| Seules nos règles de permission comptent | `permissions.allow`, `permissions.deny` | `allowManagedPermissionRulesOnly` |
| Seuls nos hooks tournent | `hooks` | `allowManagedHooksOnly` |
| Seuls nos serveurs MCP approuvés se connectent | `allowedMcpServers` | `allowManagedMcpServersOnly` |
| Seuls nos domaines sont joignables depuis Bash | `sandbox.network.allowedDomains` | `sandbox.network.allowManagedDomainsOnly` |

Deux effets de bord. `allowManagedPermissionRulesOnly` écarte les règles des fichiers du développeur, y compris ses `deny` utiles : recopie les bonnes au centre. Il ignore aussi l'option `--allowedTools`. Un job de CI qui comptait sur elle perd son allowlist : place-la dans le fichier géré du runner.

Une brèche reste ouverte quand la sandbox est active. Les règles `WebFetch(domain:...)` et `Edit` du développeur élargissent encore ce que les commandes peuvent joindre et écrire. `allowManagedDomainsOnly` ferme la partie réseau.

Certaines clés gérées ne sont que des **valeurs de départ**. `model` se change avec `/model`, `permissions.defaultMode` se change en session. Pour limiter vraiment, ajoute la clé qui ferme : `availableModels` avec `enforceAvailableModels` pour les modèles, `maxEffortLevel` pour l'effort, les deux clés ci-dessous pour les modes.

### Imposer ou interdire un permission mode

| Contexte | Mode de départ | À interdire | Raison |
|---|---|---|---|
| Poste de développement | `default` ou `acceptEdits` | `bypassPermissions` | Le poste porte les identifiants de la personne |
| Dépôt réglementé | `plan` ou `default` | `bypassPermissions` et `auto` | On veut une décision humaine, pas celle d'un classifieur |
| CI | `dontAsk` et une allowlist courte | `bypassPermissions` | Personne ne répond, le refus doit être la règle |
| Conteneur jetable, sans secret | `bypassPermissions` toléré | Rien de plus | L'isolation porte le risque |

`permissions.disableBypassPermissionsMode: "disable"` retire `bypassPermissions` et neutralise l'option `--dangerously-skip-permissions`. `permissions.disableAutoMode: "disable"` retire `auto`. `defaultMode`, lui, choisit d'où l'on part, pas où l'on a le droit d'aller. Sans lui, un terminal récent démarre en `auto`, et `claude -p` en `default`.

::: note Ce qui se passe quand on demande un mode interdit
La session **démarre quand même**, dans un autre mode. Si `bypassPermissions` est interdit, elle prend celui de `permissions.defaultMode`, sinon le mode de départ intégré, qui est `default` avec `claude -p`. Si c'est `auto` qui est interdit, elle démarre en `default`. Aucune erreur n'arrête le job (vérifié sur Claude Code 2.1.358). En CI, la suite est trompeuse en `default` : personne ne répond, les appels à approuver sont refusés, et le job peut finir au vert sans avoir rien fait. Pour contrôler l'interdiction, lis le champ `permissionMode` du message `system/init` dans la sortie `stream-json`. Pour que le job travaille, donne-lui `dontAsk` et ses règles `allow`.
:::

### Hooks gérés

Un hook géré sert à deux choses : **bloquer** avant l'action (`PreToolUse`, code de sortie 2) et **tracer** après (`PostToolUse`). Un utilisateur ne peut pas l'éteindre avec son propre `disableAllHooks`.

`allowManagedHooksOnly` va plus loin : les hooks des utilisateurs et des dépôts ne tournent plus. Tu fermes ainsi la porte d'un dépôt cloné qui apporte un script exécutable. Tu casses aussi les automatisations locales, comme le formatage après édition. Prévois une voie : les hooks d'un plugin imposé par l'organisation continuent de tourner, comme expliqué dans [emballer et distribuer](#/m/plugins-distribution). Méfie-toi enfin de `claude --bare`, qui saute les hooks : un audit qui repose sur eux ne doit pas passer par cette option.

## Empiler les contrôles

Un fichier peut sortir de la machine par quatre chemins : la commande `curl`, la même cachée dans `sh -c`, un script Python qui ouvre une socket, un serveur MCP local. Le dessin suit ces quatre chemins à travers quatre contrôles.

```stack
title: La même fuite écrite de quatre façons, face à quatre contrôles
caption: Chaque ligne suppose le contrôle posé seul. Plus il agit bas dans le système, moins la forme de l'appel compte.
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

Alors pourquoi garder les trois premières lignes ? Parce qu'elles servent à autre chose que le réseau. La règle `deny` protège un fichier ou une commande précise et explique le refus au modèle. Le hook trace et vérifie une condition métier. La sandbox limite aussi les écritures. Un cinquième contrôle agit hors de la machine : les **droits du token**. Un token en lecture seule ne peut rien écrire, même si tout le reste a cédé.

### La sandbox comme condition de démarrage

La sandbox de Bash n'est **pas active par défaut**. Et si une dépendance manque, Claude Code refuse la première commande, avec un message qui dit que la sandbox est coupée pour la session. Il exécute ensuite les suivantes sans elle. Trois clés changent cela :

- `sandbox.enabled: true` l'active ;
- `sandbox.failIfUnavailable: true` refuse de démarrer si elle ne peut pas fonctionner ;
- `sandbox.allowUnsandboxedCommands: false` retire à Claude la possibilité de relancer une commande hors sandbox.

Pour le réseau, ajoute `sandbox.network.allowManagedDomainsOnly: true`. Sans ce verrou, c'est le permission mode qui tranche pour un hôte hors liste : question en `default`, refus en `dontAsk`, passage sans question en `bypassPermissions`.

::: trap La sandbox de Bash n'est pas une frontière de sécurité
La documentation officielle le dit en toutes lettres. Celui qui choisit les commandes, par exemple à travers un dépôt piégé, peut la contourner. Elle ne couvre ni les hooks, ni les serveurs MCP locaux, ni les outils de fichiers et web de Claude. Un développeur peut encore ajouter des `excludedCommands`, et un domaine autorisé peut recevoir des données. Elle rattrape les erreurs et réduit les dégâts. Pour du code hostile, la frontière est un conteneur ou une VM, avec une sortie réseau filtrée.
:::

Teste sur chaque système avant de généraliser. Sous Windows natif, la sandbox de Bash n'existe pas : avec `failIfUnavailable`, Claude Code n'y démarre plus et il faut passer par WSL2.

### Contrôler les serveurs MCP

| Besoin | Mécanisme |
|---|---|
| Un ensemble fixe, rien d'autre | Fichier `managed-mcp.json` déposé sur la machine |
| Des serveurs distants fournis à tous, en plus des leurs | `managedMcpServers` |
| Un catalogue approuvé où chacun pioche | `allowedMcpServers` et `allowManagedMcpServersOnly: true` |
| Bloquer un serveur précis, vite | `deniedMcpServers`, qui l'emporte toujours sur l'allowlist |

`managed-mcp.json` ne peut pas être livré par la console. Et une entrée peut viser `serverUrl`, `serverCommand` ou `serverName`.

::: trap Filtrer par nom
`{ "serverName": "github" }` n'identifie rien : le nom est une étiquette choisie par l'utilisateur. N'importe qui appelle son serveur « github ». Filtre par `serverUrl` pour un serveur distant et par `serverCommand` (commande et arguments exacts) pour un serveur local. C'est la même erreur qu'autoriser une image par son tag affiché plutôt que par son registre et son digest.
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
Lis les paires : chaque liste a son verrou. Sans `allowManagedMcpServersOnly`, un développeur ajouterait sa propre entrée à l'allowlist.
:::

## Router vers le modèle

Claude Code peut appeler l'API d'Anthropic, Amazon Bedrock, Google Cloud (Vertex) ou Microsoft Foundry. Le choix suit d'abord une contrainte : où tes contrats, ta conformité et ta facturation existent déjà. `CLAUDE_CODE_USE_BEDROCK`, `CLAUDE_CODE_USE_VERTEX` et `CLAUDE_CODE_USE_FOUNDRY` sélectionnent le fournisseur.

Une **LLM gateway** est un service que tu opères entre les postes et le fournisseur. Les postes portent une identité de gateway, jamais la clé du fournisseur.

```flow
title: Les postes ont une identité, seule la gateway a les clés
dir: TB
node dev "Poste\nidentité personnelle" human
node ci "Runner de CI\nidentité de service" code
node gw "LLM gateway\nclés, budgets, audit" code
node ant "API Anthropic" ext
node bed "Bedrock" ext
node ver "Vertex ou Foundry" ext
dev -> gw
ci -> gw
gw -> ant
gw -> bed
gw -> ver
```

| Tu gagnes | Tu paies |
|---|---|
| Une seule clé fournisseur, gardée côté serveur | Un service critique de plus, avec sa disponibilité |
| Budgets, quotas et audit par personne ou équipe | De la latence ajoutée |
| Un changement de fournisseur sans toucher les postes | Une mise à jour à chaque nouvel en-tête ou capacité de l'API |

Une gateway sans besoin d'audit central, de budget ou de plusieurs fournisseurs est une panne de plus à gérer. La console ou ton cloud donnent déjà des limites de dépense.

**Rendre la route obligatoire.** Définir `ANTHROPIC_BASE_URL` dans le profil shell propose un chemin. Pour l'imposer, le même canal géré doit contenir les deux :

```json
{
  "allowedProviders": ["customEndpoint"],
  "env": { "ANTHROPIC_BASE_URL": "https://claude-gw.acme.example" }
}
```

Une session réglée sur un fournisseur absent de la liste est refusée au démarrage. Livre cette clé par MDM ou par fichier. Une liste posée seulement dans la console ne touche pas une session déjà configurée vers un autre fournisseur, puisque cette session ne consulte pas la console.

Sur un cloud tiers, **épingle les versions de modèle** (`ANTHROPIC_DEFAULT_OPUS_MODEL` et ses équivalents). Sinon l'alias suit la valeur par défaut du client, qui peut viser un modèle pas encore activé dans ton compte. C'est toi qui dois décider du jour de la bascule, avec les evals décrites dans [migrer de modèle](#/m/migration-modele).

Dernier point : ces réglages ne lient que Claude Code. Un script qui appelle l'API directement les ignore. Pour cela, il faut agir sur les clés et sur le réseau de sortie.

## Voir l'usage et le coût

| Tu passes par | Dépense | Plafond | Détail par personne |
|---|---|---|---|
| Team ou Enterprise | Rapport de dépense | Limites dans les réglages d'organisation | Export CSV, API d'analytics sur Enterprise |
| Claude Console | Page de coût | Limites d'organisation et de workspace | Claude Code Analytics API |
| Bedrock, Vertex, Foundry | Facturation du cloud | Budgets du cloud | **OpenTelemetry** ou gateway |

La dernière ligne revient en examen. Les tableaux de bord d'Anthropic ne couvrent pas l'usage via un cloud tiers. **OpenTelemetry** fonctionne partout et alimente ta propre observabilité.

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

Tu reçois des métriques comme `claude_code.token.usage`, `claude_code.cost.usage` ou `claude_code.commit.count`, et des événements comme `claude_code.tool_result`. Trois précautions :

- **Le coût est une estimation**, calculée au tarif public. `modelPricing` permet d'y mettre tes tarifs négociés. La facture reste la référence.
- **Le contenu est masqué par défaut.** `OTEL_LOG_USER_PROMPTS` ajoute le texte des prompts et, si tu ne règles rien d'autre, celui des réponses. `OTEL_LOG_ASSISTANT_RESPONSES` à `0` garde les réponses masquées. `OTEL_LOG_TOOL_DETAILS` ajoute les commandes et les paramètres des outils. N'active que ce que tu as le droit de conserver, et relis [la conformité](#/m/conformite).
- **Un dépôt ne peut pas détourner la télémétrie** : il ne peut ni l'activer, ni choisir sa destination. Il peut encore couper un signal avec la valeur `none`, sauf si les managed settings fixent cette variable. C'est donc bien au centre de la configurer.

Mesure l'adoption et le résultat, pas le volume seul. Beaucoup de tokens peut signaler une équipe productive ou des sessions jamais vidées.

## Headless et CI

Un runner n'a personne pour répondre, exécute du code qu'il n'a pas écrit et porte des secrets. La règle : décider avant le lancement tout ce qu'une personne déciderait pendant.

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
| L'agent attend une réponse ou improvise | `dontAsk` et une allowlist courte |
| Le dépôt apporte ses hooks et ses serveurs MCP | `--setting-sources user`, ou `--bare` |
| Boucle coûteuse | `--max-budget-usd` et le délai maximal du job |
| Secret exfiltré par une pull request externe | Job sans secret, token en lecture, second job pour publier |
| Quelqu'un ajoute `--dangerously-skip-permissions` au workflow | `managed-settings.json` dans l'image du runner |

Les quatre premières lignes se règlent dans le workflow, donc un auteur de workflow peut les défaire. La cinquième vit dans l'image, hors de sa portée. Le découpage en deux jobs est détaillé dans [sans surveillance](#/m/sans-surveillance).

### La même politique dans l'Agent SDK

```ts
import { query } from "@anthropic-ai/claude-agent-sdk";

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
```

Quatre lectures d'examen :

- `settingSources: []` coupe les réglages utilisateur, projet et local. Il **ne coupe pas** les managed settings : la politique de la machine s'applique aussi à ton service. `~/.claude.json` et l'auto memory restent lus aussi. Ce n'est donc **pas une isolation entre clients** : donne à chaque client son propre système de fichiers, et ajoute `CLAUDE_CODE_DISABLE_AUTO_MEMORY=1`.
- L'option omise charge tout, hooks du dépôt compris. Si tu as besoin du `CLAUDE.md`, ajoute `"project"` en connaissance de cause.
- `allowedTools` approuve d'avance, `tools` limite ce qui existe. Le premier sans le second laisse Bash visible.
- `bypassPermissions` va de pair avec `allowDangerouslySkipPermissions: true`. Si tu lis l'un ou l'autre en revue de code, demande où est l'isolation.

## Gouverner ce qui est partagé

Un prompt copié dans douze dépôts devient douze prompts. Une Skill sans propriétaire donne des consignes périmées avec assurance. Un serveur MCP partagé est pire : il agit. L'exigence doit suivre la **capacité d'agir**, pas la taille du fichier.

| Objet | Barre de qualité | Barre de sûreté | Contrôle à la sortie |
|---|---|---|---|
| Prompt ou `CLAUDE.md` commun | Un cas d'usage, des exemples testés, une version | Aucun secret, aucune règle qui devrait être un hook | Retiré du dépôt source |
| Skill | Evals avec et sans la Skill | Relecture des scripts embarqués | Retirée de la marketplace **et** désinstallée des postes |
| Serveur MCP | Outils nommés sans ambiguïté, erreurs exploitables | Lecture seule d'abord, moindre privilège, identité par personne, journal | Entrée dans `deniedMcpServers` |

Le cycle est le même pour les trois :

1. **Entrée.** Un propriétaire nommé, joignable, et une revue par quelqu'un d'autre.
2. **Pilote.** Une équipe, deux semaines, un critère de succès écrit avant.
3. **Généralisation.** Version épinglée, notes de version, rollback testé.
4. **Revue périodique.** Usage lu dans la télémétrie, evals rejouées au changement de modèle. Sans propriétaire ou sans usage, l'objet sort.
5. **Dépréciation.** Annonce, remplaçant, date, puis blocage technique. Une annonce sans blocage ne finit jamais.

Retirer un plugin de la marketplace ne suffit pas : la copie déjà installée continue de tourner. Mets `forceRemoveDeletedPlugins` à `true` dans `marketplace.json` pour que Claude Code la désinstalle des postes.

```matrix
title: Imposer, borner, proposer ou laisser libre
x "Variation légitime entre équipes" "faible" "forte"
y "Gravité d'un écart" "faible" "forte"
tl "Imposer" "Secrets, bypass, sources MCP, route vers le modèle" danger
tr "Borner" "Le centre fixe la limite, l'équipe choisit dedans" claude
bl "Proposer un défaut" "Modèle de départ, format des commits" ok
br "Laisser libre" "Skills métier, sous-agents, style de travail" plain
```

La case en haut à droite est la plus utile. Exemple : le centre fixe le catalogue MCP approuvé, chaque équipe active ce dont elle a besoin. Tout imposer pousse les gens vers des outils que tu ne vois plus.

La politique elle-même se déploie comme du code : dans git, relue, d'abord sur un groupe pilote. Sur une offre Enterprise, la console accepte une configuration par groupe. Attention, elles **ne fusionnent pas** : un membre en reçoit une seule, la mieux classée. Une interdiction commune doit donc figurer dans chacune, et dans la configuration générale qui sert aux autres.

::: case La règle qui valait partout, sauf en CI
**Situation.** Une entreprise de 300 développeurs interdit `bypassPermissions` depuis la console claude.ai. Sur les postes, `/status` confirme la politique. Un audit trouve pourtant quatorze workflows de CI qui tournent avec `--dangerously-skip-permissions`. Les runners utilisent une clé API de la Claude Console.

**Ce qu'on élimine.** Corriger les quatorze workflows traite le symptôme : un quinzième arrivera. Ajouter l'interdiction dans `CLAUDE.md` compte sur le modèle. Activer `forceRemoteSettingsRefresh` semble logique, mais ne change rien : le problème n'est pas une récupération en panne. La clé du runner appartient à une autre organisation, donc cette politique ne lui est jamais destinée.

**Décision.** On dépose `managed-settings.json` dans l'image des runners, avec `disableBypassPermissionsMode`, les règles `deny` et la sandbox. Un test de l'image demande le mode interdit et **vérifie que `system/init` annonce `default`**. Les workflows passent à `dontAsk` avec leur allowlist, sinon ils ne feraient plus rien. Le token des runners perd l'écriture sur la branche principale.

**Ce qu'on n'a pas fait.** On n'a pas remplacé la console par le fichier partout : elle reste le bon canal pour les sessions cloud. On n'a pas non plus supprimé Claude de la CI, puisque le risque venait du mode, pas de l'usage.
:::

## Pièges d'examen

- **« On ajoute la clé dans la console, le MDM complètera »** : par défaut, le premier canal non vide éteint les autres.
- **« Notre allowlist gérée limite les développeurs »** : pas sans le verrou `allowManaged…Only`.
- **« `defaultMode` interdit les autres modes »** : il choisit le départ. Interdire demande `disableBypassPermissionsMode` ou `disableAutoMode`.
- **« Interdire `bypassPermissions` fait échouer le job »** : il démarre dans un autre mode, `default` le plus souvent, et ses appels à approuver sont refusés.
- **« Un `deny` sur `curl` bloque la sortie réseau »** : il filtre un texte. Pour le réseau, pense sandbox avec domaines gérés, puis pare-feu.
- **« La sandbox suffit pour du code hostile »** : non. Conteneur ou VM.
- **« Autoriser le serveur MCP par son nom »** : c'est une étiquette. URL ou commande.
- **« `settingSources: []` contourne la politique de l'entreprise »** : les managed settings s'appliquent toujours.
- **« Le tableau de bord d'Anthropic montrera l'usage Bedrock »** : non, il faut OpenTelemetry ou une gateway.
- **« Une gateway pour tout le monde, par principe »** : elle se justifie par un besoin d'audit, de budget ou de routage. Sinon c'est un point de panne.
- **« Le `CLAUDE.md` géré fait respecter la règle »** : il oriente. Une garantie vient d'une permission, d'un hook, de la sandbox ou d'un droit.

## Fiche de révision

| À savoir | Règle |
|---|---|
| Priorité des canaux | Console, MDM, fichier ; un seul s'applique par défaut |
| Combiner les canaux | `managedSourcesBehavior: "merge"` dans le plus haut |
| Vérifier | `/status` pour le canal retenu, `claude doctor` pour les rejets |
| Démarrage fail closed | `forceRemoteSettingsRefresh`, posé par MDM ou fichier |
| Console et CI | Une clé d'une autre organisation ne reçoit pas la politique |
| Verrouiller une liste | `allowManagedPermissionRulesOnly`, `allowManagedHooksOnly`, `allowManagedMcpServersOnly`, `allowManagedDomainsOnly` |
| Interdire `bypassPermissions` | `disableBypassPermissionsMode` ; la session retombe sur `defaultMode`, sinon sur le mode de départ intégré (`default` en headless) |
| Interdire `auto` | `disableAutoMode` ; une session qui devait démarrer en `auto` démarre en `default` |
| Valeur de départ seulement | `model`, `defaultMode`, `effortLevel` |
| Sandbox obligatoire | `enabled`, `failIfUnavailable`, `allowUnsandboxedCommands: false` |
| Hors sandbox | Hooks, serveurs MCP locaux, outils fichiers et web |
| Vraie frontière | Conteneur ou VM avec sortie réseau filtrée |
| MCP exclusif | `managed-mcp.json`, impossible par la console |
| MCP bloqué | `deniedMcpServers` gagne toujours ; viser l'URL ou la commande |
| Route obligatoire | `allowedProviders` et l'URL dans le `env` du même canal, par MDM ou fichier |
| Cloud tiers | Épingler les modèles, mesurer par OpenTelemetry |
| Contenu des prompts et des réponses | Absent de la télémétrie par défaut |
| CI | `dontAsk`, allowlist, réglages du dépôt ignorés, budget, politique dans l'image |
| SDK | `settingSources: []` coupe les réglages utilisateur, projet et local. Managed settings, `~/.claude.json` et auto memory restent lus : ce n'est pas une isolation entre clients |
| Sous-agent | Sans `tools`, il hérite de tous les outils ouverts aux sous-agents, MCP compris. Quelques-uns, comme `AskUserQuestion`, sont toujours retirés |
| Objet partagé | Propriétaire, evals, revue, version, date de sortie, désinstallation |
| Configurations par groupe | Une seule par membre, sans fusion |
