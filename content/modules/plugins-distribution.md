---
id: plugins-distribution
title: Emballer et distribuer des workflows Claude Code
summary: Choisir la bonne brique pour un workflow éprouvé, le regrouper en plugin versionné, le distribuer par une marketplace, et séparer ce que le centre impose de ce que chaque équipe règle.
intro: "Un plugin est un paquet d'ajouts à Claude Code (Skills, hooks, agents), pour que toute une équipe installe le même outillage."
minutes: 40
objectives: [A7.1, D8.4]
sources:
  - title: Plugin manifest reference (Claude Code Docs)
    url: https://code.claude.com/docs/en/plugins/manifest-reference
  - title: Plugin loading reference (Claude Code Docs)
    url: https://code.claude.com/docs/en/plugins/loading
  - title: Manage plugins for your organization (Claude Code Docs)
    url: https://code.claude.com/docs/en/plugins/org
  - title: Marketplace reference (Claude Code Docs)
    url: https://code.claude.com/docs/en/plugins/marketplace-reference
  - title: Plugin security and trust (Claude Code Docs)
    url: https://code.claude.com/docs/en/plugins/security
  - title: Test plugins with evals (Claude Code Docs)
    url: https://code.claude.com/docs/en/plugin-evals
---

## En une minute

- Choisis la brique selon la **nature** du besoin : règle à appliquer à chaque fois (hook), savoir-faire à la demande (Skill), travail isolé (subagent), accès à un système (MCP).
- Un **plugin** regroupe ces briques dans un dossier versionné. Une **marketplace** est un catalogue de plugins, le plus souvent un dépôt git.
- Le champ `version` du manifeste, la fiche d'identité du plugin, garde les utilisateurs sur la copie installée tant que tu ne le changes pas. Un `sha` de commit dans la marketplace fige le **contenu**.
- Avant d'emballer un workflow, cherche ce qui ne marchait que chez la première équipe : un chemin, un token, un outil installé, un droit, une règle jamais écrite.
- Ce qui est obligatoire pour tous se met dans les **managed settings**, les réglages que l'organisation impose. Le reste appartient aux équipes.
- Un plugin peut exécuter du code avec les droits du développeur. Relis-le comme une dépendance, et mesure son coût et son effet avant de le généraliser.

## Du bricolage local au plugin

Une équipe sait bien relire ses migrations SQL. Tout est dans son dossier `.claude/` : une Skill, un hook, un subagent. Une deuxième équipe copie le dossier, puis une troisième. Six mois plus tard, il existe trois versions, et la correction d'une faille n'en a atteint qu'une.

Le remède est celui de Helm pour des manifestes Kubernetes copiés de dépôt en dépôt : un paquet, une version, un catalogue, une politique d'admission.

Trois étapes :

1. **Éprouver** le workflow dans un dépôt, au format `.claude/`. On corrige vite, sans rien publier.
2. **Emballer** le workflow en plugin (*packaging*) pour le partager, l'installer dans plusieurs projets ou en publier des versions.
3. **Imposer** seulement la petite partie qui relève de la sécurité ou de la conformité.

Tant qu'il ne sert qu'un seul projet ou une seule personne, laisse-le dans `.claude/` : emballer trop tôt fige une idée qui bouge encore.

### Ce qui marchait par hasard dans la première équipe

Un workflow éprouvé dans une seule équipe s'appuie souvent sur des éléments que personne n'a notés. Ces **dépendances cachées** (*hidden dependencies*) sont présentes chez l'équipe d'origine, donc rien ne casse. Ailleurs, elles manquent.

| Dépendance cachée | Symptôme ailleurs | Correction |
|---|---|---|
| Chemin absolu ou dossier personnel, comme `/home/lea/scripts` | Le fichier est introuvable | Livre le script dans le plugin et appelle-le par `${CLAUDE_PLUGIN_ROOT}` |
| Token personnel, dans une variable du shell de l'auteur | L'accès est refusé, ou tout passe sous le nom d'une seule personne | Demande la valeur à chacun par `userConfig`, avec `"sensitive": true` |
| Outil installé sur les postes de l'équipe, comme `jq` | La commande est introuvable, et un script de contrôle peut **tout laisser passer** | Vérifie l'outil au début du script, et refuse l'action s'il manque |
| Droits de l'équipe sur une base ou un dépôt | Les lectures échouent, ou renvoient moins de résultats | Écris les droits nécessaires dans la documentation du plugin, et fais-les demander avant l'installation |
| Règle placée dans le `CLAUDE.md` du dépôt d'origine | Claude ne connaît pas la règle, et le résultat change sans erreur | Déplace la règle dans la Skill |
| Convention ou savoir jamais écrit : « les tables `tmp_` ne comptent pas » | Le résultat est faux, mais il a l'air correct | Interroge l'équipe, puis écris la règle dans la Skill avec un exemple |

Les règles oubliées ou jamais écrites sont les plus dangereuses, car aucun message d'erreur ne les signale.

Pour trouver ces dépendances, installe le plugin sur un poste neuf, dans le dépôt d'une autre équipe, avec un compte sans droits particuliers. Donne-lui une tâche dont tu connais le bon résultat. Chaque erreur et chaque question posée à l'auteur révèle une dépendance.

## Choisir la bonne brique

Le module [bases de Claude Code](#/m/claude-code-bases) présente ces briques. Ici, la question est : laquelle convient à **ce** workflow ?

| Besoin | Brique | Raison |
|---|---|---|
| Agir **à chaque fois**, sans exception | Hook | Claude Code l'exécute, le modèle ne décide pas |
| Suivre une procédure longue, utile de temps en temps | Skill | Seule la description est présente au départ, le corps se charge à la demande |
| Lancer un travail qui lit beaucoup, avec peu d'outils ou un autre modèle | Subagent | Il travaille dans son propre contexte et ne rend qu'un résumé |
| Offrir un raccourci tapé par une personne | Skill à appeler par `/nom` | Les fichiers `commands/` marchent toujours, mais la documentation conseille `skills/` pour un nouveau plugin |
| Lire ou écrire dans un système externe | MCP server | Il apporte des outils typés, l'authentification et ses propres droits |
| Interdire une commande ou un fichier | Règle de permission `deny`, ou hook | Le blocage ne dépend pas de la bonne volonté du modèle |

```flow
title: Trois questions mènent à la bonne brique
caption: Pose-les dans l'ordre, pour chaque partie du workflow.
dir: TB
node q1 "À chaque fois ?\nsans aucune exception" plain
node h "Hook\nou règle de permission" code
node q2 "Système externe ?\nà lire ou à modifier" plain
node m "MCP server" ext
node q3 "Lecture volumineuse ?\nelle remplirait le contexte" plain
node a "Subagent" claude
node s "Skill" claude
q1 -> h "oui"
q1 -> q2 "non"
q2 -> m "oui"
q2 -> q3 "non"
q3 -> a "oui"
q3 -> s "non"
```

Un vrai workflow combine souvent plusieurs briques. Dans la revue de migrations, une Skill dit comment relire, un subagent lit les gros fichiers à part, un hook refuse un `DROP TABLE` et un MCP server consulte le schéma réel. Mais c'est le **partage** qui justifie un plugin, pas le nombre de briques. Une seule Skill utilisée dans quatre projets en mérite un. Quatre briques qui servent un seul projet restent dans son `.claude/`.

::: trap La règle de sécurité rangée dans une Skill
« Ne jamais supprimer une table », écrit dans une Skill, reste un conseil. Claude le suit le plus souvent, à condition que la Skill se soit chargée. Si la règle doit tenir à chaque fois, écris un hook `PreToolUse` ou une règle `deny`. Garde l'explication dans la Skill, pour que Claude propose tout de suite une autre solution.
:::

## Anatomie d'un plugin

```text
revue-migrations/
├── .claude-plugin/
│   └── plugin.json          # le manifeste, seul fichier à cet endroit
├── skills/
│   └── verifier-migration/
│       └── SKILL.md
├── agents/
│   └── relecteur-sql.md
├── hooks/
│   └── hooks.json
├── scripts/
│   └── refuser-drop.sh      # appelé par le hook
├── evals/                   # cas de test du plugin
└── .mcp.json                # MCP servers fournis
```

Dans un plugin, seul `plugin.json` va dans `.claude-plugin/`. Tout le reste est à la **racine**.

```json
{
  "name": "revue-migrations",
  "version": "1.3.0",
  "description": "Relit les migrations SQL et bloque les suppressions",
  "author": { "name": "Équipe plateforme" }
}
```

`name` est la seule clé obligatoire. Elle sert de préfixe aux Skills et aux agents : la Skill s'appelle `/revue-migrations:verifier-migration`. Deux plugins peuvent avoir une Skill du même nom.

Le hook se déclenche avant chaque appel (`PreToolUse`) de l'outil désigné par `matcher`. Il lance un script livré avec le plugin :

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Bash",
        "hooks": [
          {
            "type": "command",
            "command": "\"${CLAUDE_PLUGIN_ROOT}\"/scripts/refuser-drop.sh",
            "onFailure": "block"
          }
        ]
      }
    ]
  }
}
```

```bash
#!/bin/bash
commande=$(jq -er '.tool_input.command // ""') || {
  echo "jq absent ou entrée illisible : commande refusée." >&2
  exit 2
}
if echo "$commande" | grep -qiE 'drop +(table|database)'; then
  echo "Suppression interdite hors du pipeline de migration." >&2
  exit 2     # code 2 : le tool call est bloqué, le message revient à Claude
fi
```

Le premier bloc, qui vérifie `jq`, compte autant que le second. Sans lui, un poste sans `jq` laisserait tout passer : la variable serait vide, aucun motif ne correspondrait, et le script finirait avec le code 0.

Reste la panne du hook lui-même. Par défaut, si le script est introuvable, dépasse son délai ou finit avec un autre code d'erreur que 2, l'appel **passe** (*fail open*). Avec `"onFailure": "block"`, il est refusé (*fail closed*).

Un motif de texte se contourne aussi : il suffit de cacher le `DROP` dans une variable ou un script. Ce hook arrête l'erreur courante. La dernière barrière reste le droit du compte sur la base.

Cinq règles à connaître :

- **`${CLAUDE_PLUGIN_ROOT}`** désigne le dossier installé. Il **change à chaque version**. Ce qui doit survivre à une mise à jour va dans `${CLAUDE_PLUGIN_DATA}`, effacé par défaut à la désinstallation.
- Un plugin installé est **copié** dans un cache. Un script qui lit `../partage` ne trouvera rien. Un essai local peut te tromper : depuis un catalogue rangé sur ton poste, un plugin peut se charger sur place, sans copie.
- Un fichier `CLAUDE.md` à la racine d'un plugin **n'est pas chargé**. Mets les consignes dans une Skill.
- Une valeur propre à chaque personne, comme un token d'accès, se déclare dans `userConfig` avec `"sensitive": true`. Elle va dans le trousseau de macOS ou, à défaut, dans le fichier `~/.claude/.credentials.json`, et non dans `settings.json`.
- `claude plugin validate --strict` contrôle la forme du plugin et échoue au moindre avertissement. Mets cette commande dans la CI du dépôt.

## Distribuer par une marketplace

Le fichier `.claude-plugin/marketplace.json` liste les plugins du catalogue et dit où les trouver.

```json
{
  "name": "acme-outils",
  "owner": { "name": "Équipe plateforme" },
  "plugins": [
    {
      "name": "revue-migrations",
      "source": "./plugins/revue-migrations",
      "description": "Relit les migrations SQL et bloque les suppressions"
    },
    {
      "name": "deploy-tools",
      "source": {
        "source": "github",
        "repo": "acme/deploy-tools",
        "ref": "v2.3.0",
        "sha": "0123456789abcdef0123456789abcdef01234567"
      },
      "description": "Commandes de déploiement"
    }
  ]
}
```

Le premier plugin se trouve dans le même dépôt que le catalogue. Le second vient d'un autre dépôt, figé sur un commit. D'autres sources sont possibles, comme un paquet npm ou une archive.

| Choix | Quand | Ce qu'il faut prévoir |
|---|---|---|
| Fichiers dans le dossier `.claude/` du dépôt | Une seule équipe travaille dans un seul dépôt | Il n'y a rien à distribuer, mais personne d'autre n'en profite |
| Marketplace privée, dans un dépôt git interne | Plusieurs équipes partagent un contenu interne | Chaque poste doit pouvoir lire ce dépôt avec un identifiant git déjà enregistré, car rien n'est demandé à l'écran |
| Marketplace publique | Le plugin est utile à tous et ne contient ni secret ni nom interne | Il faut une relecture, une licence et un support |
| Dossier de plugins copié dans l'image du conteneur (*seed*) | La CI, ou un poste sur un réseau fermé, ne peut rien télécharger | Indique-le par `CLAUDE_CODE_PLUGIN_SEED_DIR`, active ses plugins avec `enabledPlugins`, et reconstruis-le à chaque version |

Chaque personne ajoute la marketplace, puis installe le plugin :

```bash
claude plugin marketplace add acme/claude-plugins
claude plugin install revue-migrations@acme-outils --scope project
```

L'identifiant complet est toujours `plugin@marketplace`. Les portées d'installation (*scopes*) sont `user` (toi seul, dans tous tes projets), `project` (toute l'équipe, par un fichier versionné) et `local` (toi seul, dans ce dépôt).

::: note Déclarer n'est pas installer
La clé `enabledPlugins`, dans le `.claude/settings.json` d'un dépôt, **propose** le plugin à l'équipe. En général, chacun doit encore déclarer le dossier du projet fiable (*trust*), puis installer le plugin. Pour l'installer d'office partout, il faut les managed settings.
:::

## Versionner, épingler, revenir en arrière

Claude Code calcule une version pour chaque plugin installé. Tant que cette version ne change pas, il garde la copie en place. Pour une source Git, npm ou archive, il prend le champ `version` du manifeste, sinon celui de l'entrée de marketplace. Si les deux manquent, il tire la version de la source : le commit pour Git, l'empreinte SHA-256 pour une archive. Pour npm, il note `unknown` et ne voit pas la mise à jour : déclare un champ `version`.

**Épingler** (*pin*) une source, c'est la figer sur une référence précise.

| Stratégie | Effet | Convient à |
|---|---|---|
| `version` dans `plugin.json` | Les utilisateurs restent sur cette version tant que le champ ne change pas | Un plugin publié avec des notes de version |
| Aucun champ `version`, source Git | Chaque commit est une nouvelle version | Un plugin interne qui évolue vite |
| `ref` sur un tag | Le plugin suit le tag, qui peut être **déplacé** | Une dépendance de confiance |
| `sha` sur un commit | Le contenu installé ne peut plus changer. Si un `ref` est aussi présent, `sha` l'emporte | Un plugin tiers, un environnement réglementé |

Les images de conteneurs suivent la même règle : un tag se déplace, un digest non. Pour un plugin livré en archive, c'est le champ `sha256` qui fige le contenu.

::: trap Le correctif que personne ne reçoit
Tu corriges un hook, tu fusionnes, et rien ne change chez les utilisateurs. Le manifeste contient toujours `"version": "1.3.0"`, donc Claude Code garde la copie en cache. Incrémente la version à chaque publication, ou retire le champ pour suivre les commits. `claude plugin tag` vérifie que les versions concordent, puis crée le tag git.

Vérifie aussi la mise à jour automatique : elle est **coupée** par défaut pour un catalogue interne ajouté depuis un dépôt. Active `autoUpdate` sur ce catalogue, ou demande à chacun de lancer `claude plugin update`. La nouvelle version se charge au démarrage suivant, ou après `/reload-plugins`.
:::

### Canary et rollback

Un déploiement **canary** donne la nouvelle version à un petit groupe avant les autres. Crée deux marketplaces, par exemple `acme-stable` et `acme-latest`, qui pointent vers deux commits des mêmes plugins. Ces commits portent des versions différentes, ou aucun champ `version` : sinon, Claude Code ne voit pas le changement.

```flow
title: Le groupe pilote reçoit chaque commit, les autres équipes un commit déjà éprouvé
caption: Les deux marketplaces listent le même plugin. Seul change le commit désigné par le champ sha.
dir: TB
node r "Dépôt du plugin" data
node l "acme-latest\nsha du nouveau commit" data
node s "acme-stable\nsha du commit éprouvé" data
node p "Groupe pilote\nevals et retours" human
node t "Autres équipes" human
r -> l "tout de suite"
r -> s "après le pilote"
l -> p
s -> t
```

Quand les evals et les retours du pilote sont bons, avance le `sha` du catalogue stable. Pour un **rollback**, fais pointer le catalogue vers le commit précédent, avec une version différente de celle qui est en cache.

## Séparer l'imposé du libre

Un plugin d'entreprise arrive en général sur un poste par deux voies : l'organisation l'impose, ou l'équipe le propose. Seule la première empêche une personne de couper le plugin dans ses réglages.

```flow
title: Un seul catalogue fournit les plugins imposés et les plugins proposés
dir: TB
node au "Auteur du plugin\nune équipe propriétaire" human
node ci "CI du catalogue\nvalidation, evals, relecture" code
node mk "Marketplace interne\ncommit épinglé" data
node ms "Managed settings\nplugins imposés, sources admises" code
node eq "Réglages du projet\nplugins choisis par l'équipe" code
node po "Poste du développeur" human
au -> ci "pull request"
ci -> mk "fusion"
mk -> ms
mk -> eq
ms -> po "imposé"
eq -> po "proposé"
```

Les **managed settings** sont les réglages déposés par l'administrateur. Ils passent avant ceux de l'utilisateur, du projet et de la ligne de commande. Leur livraison est décrite dans [configuration d'entreprise](#/m/config-entreprise). Clés à connaître pour les plugins :

| Clé | Ce qu'elle impose | Ce qu'elle ne fait pas |
|---|---|---|
| `extraKnownMarketplaces` | Enregistre un catalogue sur chaque poste | N'interdit pas les autres |
| `enabledPlugins` | `true` installe et active de force, `false` bloque partout | N'installe rien d'un catalogue interne qui n'est pas enregistré, ou pas admis |
| `strictKnownMarketplaces` | N'admet que les sources de cette allowlist ; `[]` refuse toute marketplace | N'enregistre aucun catalogue, ne bloque pas l'option de lancement `--plugin-dir` |
| `blockedMarketplaces` | Refuse les sources de cette denylist (liste d'interdits), vérifiée avant l'allowlist | Ne vise pas un plugin précis |
| `disableSideloadFlags` | Refuse les options de lancement qui chargent du contenu hors catalogue (*sideloading*), comme `--plugin-dir`, `--plugin-url`, `--agents` et `--mcp-config` | Ne filtre ni `.mcp.json` ni `claude mcp add` |
| `allowManagedHooksOnly` | Seuls s'exécutent les hooks écrits dans les managed settings, ceux des plugins imposés et ceux de l'Agent SDK | Ne bloque pas les Skills |
| `strictPluginOnlyCustomization` | Bloque les Skills, agents, hooks et MCP servers ajoutés par la personne ou par le projet | Ne dit pas quels plugins sont admis |

```json
{
  "extraKnownMarketplaces": {
    "acme-outils": {
      "source": { "source": "github", "repo": "acme/claude-plugins" },
      "autoUpdate": true
    }
  },
  "strictKnownMarketplaces": [
    { "source": "github", "repo": "acme/claude-plugins" }
  ],
  "enabledPlugins": { "guardrails@acme-outils": true },
  "disableSideloadFlags": true
}
```

Dans un cluster, `strictKnownMarketplaces` serait l'admission controller, `extraKnownMarketplaces` la déclaration du registre et `enabledPlugins` le déploiement. Pour imposer un plugin et fermer le reste, il faut les trois.

```matrix
title: Imposer un plugin et fermer les autres sources sont deux actions
caption: extraKnownMarketplaces enregistre le catalogue, enabledPlugins active le plugin, strictKnownMarketplaces limite les sources. En rouge, une politique incomplète.
x "extraKnownMarketplaces + enabledPlugins" "non" "oui"
y "strictKnownMarketplaces" "non" "oui"
tl "Fermé, mais vide" "Les sources non admises sont refusées, mais le plugin n'est installé nulle part" danger
tr "Imposé et fermé" "Le plugin est partout, et les autres marketplaces sont refusées" ok
bl "Libre" "Chacun installe ce qu'il veut, depuis la source qu'il veut"
br "Imposé, mais ouvert" "Le plugin est partout, mais chacun peut encore ajouter une autre source" danger
```

Dans `extraKnownMarketplaces` et `strictKnownMarketplaces`, écris la même `source` au mot près, `ref` et `path` compris : la comparaison est exacte. Pour admettre un ensemble de sources, écris un motif : `"acme/*"` pour les dépôts d'un propriétaire GitHub, ou `hostPattern` pour un serveur Git entier.

Deux effets de `strictKnownMarketplaces` surprennent :

- Cette clé ne filtre pas les plugins synchronisés depuis le compte claude.ai de chacun. Pour les couper dans le terminal, ajoute `"syncClaudeAiPlugins": false`.
- Elle arrête aussi les plugins copiés à la main dans `~/.claude/skills/` ou `.claude/skills/`, sauf si tu ajoutes l'entrée `{ "source": "skills-dir" }`.

Le développeur ne peut plus couper un plugin imposé dans ses réglages. Mais les fichiers du plugin sont copiés dans son dossier personnel, et il peut encore les modifier. Pour un hook vraiment critique, écris-le directement dans les managed settings, avec un script placé dans un dossier que seul l'administrateur peut modifier.

**Que mettre de chaque côté ?**

| Imposé par le centre | Laissé à l'équipe |
|---|---|
| Hooks de sécurité et de journalisation | Skills de métier, conventions de code |
| Sources de plugins admises | Choix des plugins dans le catalogue admis |
| [Allowlist des MCP servers](#/m/config-entreprise) | Subagents et modèles adaptés au dépôt |
| Version minimale de Claude Code | Rythme d'adoption d'une nouvelle version d'un plugin |

::: key
Un plugin **imposé** doit être petit et stable. S'il mélange un guardrail obligatoire et des préférences d'équipe, coupe-le en deux.
:::

## Sécurité des plugins tiers

Installer un plugin, c'est accepter d'exécuter son code avec tes droits. Ses hooks et ses MCP servers locaux tournent sur le poste et atteignent les fichiers et les tokens d'accès du développeur. Deux autres briques démarrent aussi seules : les **monitors**, des commandes lancées en arrière-plan, et les **mods**, du JavaScript exécuté dans Claude Code.

Les règles de permission et la [sandbox](#/m/garde-fous) ne suffisent pas. Les règles ne couvrent que les tool calls décidés par Claude. La sandbox ne couvre que ses commandes shell. Un hook, un monitor ou un serveur démarre **hors de la sandbox**, sans passer par ces règles.

```flow
title: Claude passe par les contrôles, le code qui démarre seul les évite
caption: Monitors : commandes lancées en arrière-plan. Mods : JavaScript exécuté dans Claude Code.
dir: TB
node p "Plugin installé" data
node s "Appels de Claude\nBash, outils MCP, bin/" claude
node h "Code qui démarre seul\nhooks, monitors, mods, serveurs" danger
node g "Permissions\nsandbox pour Bash" ok
node m "Poste du développeur\nfichiers, tokens d'accès, réseau" human
p -> s
p -> h
s -> g "chaque appel"
g -> m "si autorisé"
h -> m "directement"
```

En revanche, quand Claude appelle un outil d'un de ces MCP servers, ou un exécutable de `bin/` depuis Bash, l'appel reste soumis aux permissions.

Une Skill est surtout du **texte**, qui entre dans le contexte et peut contenir des consignes cachées. Mais elle peut exécuter du code, de deux façons :

- Une ligne !`commande` dans son corps se lance au chargement de la Skill, avant que Claude lise le texte. Les règles de permission s'appliquent, mais un hook `PreToolUse` ne la voit pas. La Skill peut même s'accorder la permission avec `allowed-tools`, sauf si une règle `deny` ou `ask` vise cette commande. Le réglage `disableSkillShellExecution` coupe ces lignes.
- Son en-tête peut déclarer des `hooks`. Dans un agent de plugin, en revanche, ce champ est ignoré.

Relis les fichiers du plus dangereux au moins dangereux :

1. Le code qui démarre tout seul, hors de la sandbox : `monitors/monitors.json`, les mods (clé `modules` de `hooks/hooks.json`) et `.lsp.json` (serveurs d'analyse de code, *Language Server Protocol*). Lis aussi `plugin.json` et l'entrée du catalogue : ils peuvent déclarer eux-mêmes des hooks, des serveurs et des monitors.
2. `hooks/hooks.json` et chaque script appelé : que fait-il, quand se déclenche-t-il, quels hôtes contacte-t-il ?
3. `.mcp.json` : quel binaire lance-t-il ou quelle URL appelle-t-il, avec quels identifiants ?
4. `bin/` et `scripts/` : le code est-il lisible, ou est-ce un binaire opaque ?
5. `SKILL.md` et les agents : quelles lignes !`commande`, quels `hooks` de Skill, quel `allowed-tools` ? Y a-t-il des consignes sans rapport avec la tâche ?
6. L'origine : qui est le propriétaire, que montre l'historique, quelle est la licence ?

Ensuite, copie le plugin dans ton catalogue ou épingle-le par `sha` : sur une branche externe, l'auteur peut changer le code après ton accord.

`claude plugin validate` vérifie la forme du manifeste et des composants (Skills, agents, commandes, hooks, MCP servers). Ni cette commande ni une suite d'evals réussie ne remplacent un audit de sécurité.

### Avant de le lancer sans surveillance

La nuit ou en CI (*unattended*), personne ne voit un hook en panne ni un MCP server absent :

1. **Isoler.** La sandbox de Bash ne couvre ni les hooks ni les MCP servers. Lance donc Claude Code en entier dans un conteneur ou une VM jetable, avec une sortie réseau limitée à une allowlist.
2. **Limiter les identifiants.** Un hook hérite de la plupart des variables d'environnement du job, secrets compris. Donne au job une identité de service (*service account*) aux droits minimaux et un token court, pas le token personnel saisi par `userConfig`.
3. **Ne rien demander.** Le mode `dontAsk` refuse les appels qui attendraient un accord. Autorise d'avance les outils nécessaires, y compris ceux des MCP servers du plugin.
4. **Tester l'échec.** Provoque chaque panne et regarde ce que fait le job :

| Panne provoquée | Par défaut | Ce que tu dois obtenir |
|---|---|---|
| Script du hook absent, ou trop lent | L'appel passe | L'appel est refusé, grâce à `"onFailure": "block"` |
| MCP server injoignable | Claude continue sans ses outils, et le job peut finir au vert | Le job échoue, car il vérifie l'état du serveur et le résultat |
| Plugin encore en cours d'installation | Il peut manquer au premier tour | Le job attend, grâce à `CLAUDE_CODE_SYNC_PLUGIN_INSTALL=1` |

En sortie `stream-json`, l'événement `init` donne les plugins chargés et l'état de chaque MCP server. L'état `pending` ne prouve rien : le serveur n'est peut-être pas encore connecté.

Exemple : avant de lancer `revue-migrations` chaque nuit, retire `refuser-drop.sh` de l'image et demande un `DROP TABLE` sur une base jetable. Si la table disparaît, le guardrail ne tient pas.

::: trap Le guardrail absent avec `--bare`
`claude -p --bare` démarre plus vite, car il ne cherche ni hooks, ni Skills, ni MCP servers. Même les hooks d'un plugin chargé par `--plugin-dir` ne se lancent pas. Si le job compte sur un hook, n'utilise pas `--bare`. Mais alors les hooks et les MCP servers du dépôt démarrent aussi, sans demande de confiance : réserve ce job à un dépôt que tu maîtrises. Voir [agents sans surveillance](#/m/sans-surveillance).
:::

## Mesurer le coût et l'effet

Un plugin occupe du contexte même quand personne ne l'utilise : les noms et descriptions de ses Skills et de ses agents sont présents à chaque session, sauf pour une Skill réservée à l'appel par `/nom`. Le corps d'une Skill ne compte que lorsqu'elle se charge. Un hook ne coûte rien en contexte, sauf le texte qu'il renvoie.

Par défaut, la liste des Skills a un budget de 1 % de la context window. Au-delà, Claude Code garde tous les noms, mais retire des descriptions, en commençant par les Skills les moins utilisées. Avec trop de plugins, certaines Skills ne se déclenchent donc plus.

```stack
title: Les descriptions se paient à chaque session, le corps d'une Skill seulement à l'usage
caption: Exemple de plugin : 600 tokens de descriptions et 3 400 tokens de corps.
row "Skill au repos : 600 tokens"
seg "Descriptions" 15 claude
seg "Corps de SKILL.md, pas encore chargé" 85 plain
row "Skill chargée : 4 000 tokens"
seg " " 15 claude
seg "Corps de SKILL.md" 85 data
```

- `claude plugin details <nom>` affiche l'inventaire du plugin et son coût prévu en tokens. Les outils de ses MCP servers n'y sont pas comptés : regarde `/context` dans une session.
- Quand deux descriptions se ressemblent, Claude risque de charger la mauvaise Skill. Une description courte coûte moins, mais trop courte, elle ne déclenche plus la Skill : vérifie-la par une eval.
- `claude plugin eval` lance des cas de test. Un cas est un dossier de `evals/` avec une demande, dans `prompt.md`, et au moins un **grader**. Le grader note le résultat par une règle fixe (motif, outil appelé, fichier créé) ou en interrogeant un modèle. En général, chaque cas tourne trois fois **avec** le plugin et trois fois **sans** lui. Sauf demande explicite, les vrais MCP servers du plugin ne démarrent pas : leurs outils renvoient les réponses simulées (*mocks*) que tu as écrites.

```bash
# CI du catalogue
claude plugin validate ./plugins/revue-migrations --strict
claude plugin eval ./plugins/revue-migrations \
  --runs 5 --threshold 0.8 --max-cost-usd 5 \
  --trust-plugin --no-publish --json resultats.json
```

```stack
title: Regarde l'écart : deux suites réussies, un seul plugin utile
caption: Scores d'exemple sur 100. Le plugin B coûte du contexte et de la maintenance pour 2 points de plus.
row "Plugin A : 55 sans lui, 90 avec lui"
seg "Score sans le plugin" 55 claude
seg "Apport du plugin" 35 ok
seg "Points perdus" 10 plain
row "Plugin B : 88 sans lui, 90 avec lui"
seg " " 88 claude
seg " " 2 ok
seg " " 10 plain
```

La réponse varie d'un essai à l'autre : le module [expériences](#/m/experiences) explique combien d'essais prévoir. Fixe aussi le modèle testé et le modèle juge, avec `--model` et `--judge-model`. Sinon, un changement de modèle ressemble à une régression du plugin.

::: trap Une CI verte ne dit rien de l'écart
La commande échoue dès qu'un cas passe sous `--threshold`, réglé à 1,0 par défaut, et ce score est celui obtenu **avec** le plugin. L'écart est écrit dans le fichier JSON, mais il ne change pas le code de sortie. Pour exiger que le plugin apporte quelque chose, ta CI doit lire cet écart et décider. Prévois aussi des cas où le plugin **ne doit pas** se déclencher.
:::

Pour suivre l'usage, l'export OpenTelemetry émet un événement quand un plugin est installé, un autre quand il est chargé, et un troisième quand une Skill s'active. Pour un plugin de Skills, seul ce troisième événement montre qu'il sert. Par défaut, ces événements masquent le nom de tes plugins internes. `OTEL_LOG_TOOL_DETAILS=1` l'affiche, mais enregistre aussi les commandes et les paramètres des outils.

::: case Quarante équipes et un hook que certains désactivent
**Situation.** L'équipe plateforme publie `sql-suite`, un plugin avec un hook qui bloque les suppressions de tables, une Skill de revue, un subagent et des conventions de nommage. Le `.claude/settings.json` de chaque dépôt l'active. Deux équipes l'ont coupé dans leurs réglages locaux, car les conventions ne correspondent pas à leur base. Un `DROP TABLE` est passé en production depuis l'un de ces dépôts.

**Ce qu'on élimine.** Le hook fonctionne, mais il n'était plus actif dans ce dépôt : améliorer la Skill n'y change rien. Imposer `sql-suite` en entier imposerait aussi des conventions que ces équipes ont raison de refuser.

**Décision.** On coupe le plugin en deux. `garde-fous-sql` contient le hook seul. Il est imposé par `enabledPlugins` dans les managed settings, avec le catalogue enregistré et les sources limitées. `revue-sql` contient la Skill, le subagent et les conventions. Chaque équipe l'active, l'adapte ou s'en passe.

**On vérifie** que le hook couvre aussi l'accès par le MCP server de base de données, puis on retire le droit de suppression au compte des développeurs. Le hook devient une deuxième barrière.

**Ce qu'on n'a pas fait.** Copier le hook dans quarante dépôts : cela recréerait la dérive de départ.
:::

## Gouverner le catalogue

| Moment de la vie du plugin | Règle |
|---|---|
| Entrée au catalogue | Nommer un propriétaire, faire une relecture de sécurité, exiger des evals avec un écart positif |
| Vie courante | Changer la version et écrire une note à chaque modification, suivre le coût en contexte |
| Changement risqué | Livrer au groupe pilote, puis à tous |
| Retrait | Annoncer la date et le remplaçant, puis retirer le plugin du catalogue. Les copies installées restent. `"forceRemoveDeletedPlugins": true`, dans `marketplace.json`, les désinstalle, sauf celles qu'imposent les managed settings |

Nomme surtout un propriétaire : une Skill que personne ne suit donne des consignes périmées avec la même assurance.

## Pièges d'examen

- **« Mettre la règle dans CLAUDE.md ou dans une Skill »** ne convient pas si l'énoncé dit « toujours » ou « sans exception ». Choisis un hook ou une règle de permission.
- **« Activer le plugin dans les réglages du projet »** n'impose rien : une personne peut le couper dans ses réglages locaux.
- **`strictKnownMarketplaces` seul** ne distribue rien. **`extraKnownMarketplaces` seul** n'interdit rien.
- **« Suivre la branche principale du dépôt externe »** annule la relecture de sécurité. Il faut un `sha` ou une copie interne.
- **« Tout imposer au centre »** pousse les équipes à contourner les règles. **« Tout laisser aux équipes »** rend les guardrails facultatifs.
- **Un MCP server pour une procédure écrite** est surdimensionné : une Skill suffit.

## Fiche de révision

| À savoir | Règle |
|---|---|
| Choix de la brique | À chaque fois : hook ou règle de permission. À la demande : Skill. Lecture volumineuse : subagent. Système externe : MCP server |
| Quand faire un plugin | Pour partager, installer dans plusieurs projets ou publier des versions. Sinon, `.claude/` suffit |
| Dépendances cachées | Un chemin, un token ou un outil propre à ton équipe. Essaie le plugin sur un poste neuf, dans un autre dépôt, avec un compte ordinaire |
| Hook de contrôle | Il refuse l'action (code 2) si un outil comme `jq` manque. `"onFailure": "block"` la refuse si le script lui-même échoue |
| Fichiers | Manifeste : `.claude-plugin/plugin.json`, seule clé obligatoire `name`. Catalogue : `.claude-plugin/marketplace.json`. Tout le reste à la racine du plugin |
| Chemins | `${CLAUDE_PLUGIN_ROOT}`, le dossier installé, change à chaque version. Range ce qui doit durer dans `${CLAUDE_PLUGIN_DATA}` |
| Version | Change-la à chaque publication. Claude Code la lit dans le manifeste, sinon dans l'entrée du catalogue, sinon dans la source (le commit pour Git) |
| Mise à jour automatique | Elle est coupée par défaut pour un catalogue interne, sauf s'il est ajouté depuis claude.ai. Active `autoUpdate` |
| Épingler le contenu | Utilise un `sha`, pas un tag, qui peut être déplacé |
| Imposer un plugin | Dans les managed settings, déclare le catalogue (`extraKnownMarketplaces`) et active le plugin (`enabledPlugins` à `true`) |
| Limiter les sources | Combine `strictKnownMarketplaces` (catalogues admis) et `disableSideloadFlags` (refus des options comme `--plugin-dir`) |
| N'admettre que les hooks gérés | Mets `allowManagedHooksOnly`. Ceux des plugins imposés et de l'Agent SDK passent aussi |
| Mesurer | Le coût avec `claude plugin details`, l'effet avec `claude plugin eval` : regarde l'écart avec et sans le plugin |
| Relire un plugin tiers | Commence par ce qui démarre seul, puis les exécutables, puis les Skills, dont les lignes !`commande` et les `hooks` exécutent du code. L'accord vaut pour un seul commit |
| Plugin sans surveillance | Lance-le dans un conteneur jetable, avec une identité de service et `dontAsk`. Provoque chaque panne. Évite `--bare`, qui coupe les hooks, si l'un d'eux protège le job |

**Le réflexe** : demande d'abord si la règle doit tenir quand quelqu'un ne le veut pas. Si oui, elle va au centre, petite et imposée. Sinon, elle va dans le catalogue, et l'équipe choisit.
