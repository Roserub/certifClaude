---
id: plugins-distribution
title: Emballer et distribuer des workflows Claude Code
summary: Choisir la bonne brique pour un workflow éprouvé, le regrouper en plugin versionné, le distribuer par une marketplace, et séparer ce que le centre impose de ce que chaque équipe règle.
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

- Choisis la brique selon la **nature** du besoin : règle à appliquer à chaque fois (hook), savoir-faire à la demande (Skill), travail isolé (sous-agent), accès à un système (MCP).
- Un **plugin** regroupe ces briques dans un dossier versionné. Une **marketplace** est un catalogue de plugins, le plus souvent un dépôt git.
- Un `version` écrit dans le manifeste fige les utilisateurs jusqu'à ce que tu le changes. Un `sha` dans la marketplace fige le **contenu**.
- Ce qui doit être vrai pour tous se met dans les **managed settings**. Le reste appartient aux équipes.
- Un plugin exécute du code avec les droits du développeur. On le relit comme une dépendance, et on mesure son coût et son effet avant de le généraliser.

## Du bricolage local au plugin

Une équipe a mis au point une bonne façon de relire ses migrations SQL. Tout vit dans son dossier `.claude/` : une Skill, un hook, un sous-agent. Une deuxième équipe copie le dossier, puis une troisième. Six mois plus tard, il existe trois versions, et la correction d'une faille n'a atteint qu'une seule d'entre elles.

Tu as déjà vu ce film avec des manifestes Kubernetes copiés de dépôt en dépôt, avant Helm. Le remède est le même : un paquet, une version, un catalogue, une politique d'admission.

Trois étapes, dans cet ordre :

1. **Éprouver** le workflow dans un dépôt, au format `.claude/`. On itère vite, sans emballage.
2. **Emballer** quand une deuxième équipe en a besoin.
3. **Imposer** seulement la petite partie qui relève de la sécurité ou de la conformité.

Emballer trop tôt fige une idée qui bouge encore. Imposer trop large transforme un outil utile en contrainte que les équipes contournent.

## Choisir la bonne brique

Le module [bases de Claude Code](#/m/claude-code-bases) présente ces briques. Ici, la question est : laquelle convient à **ce** workflow ?

| Besoin | Brique | Raison |
|---|---|---|
| Se produire **à chaque fois**, sans exception | Hook | Exécuté par Claude Code, pas décidé par le modèle |
| Suivre une procédure longue, utile parfois | Skill | Seule la description est présente au départ, le corps se charge à la demande |
| Lancer un travail verbeux, avec peu d'outils ou un autre modèle | Sous-agent | Contexte séparé ; seul le résumé revient |
| Offrir un raccourci tapé par une personne | Skill à appeler par `/nom` | Les fichiers `commands/` marchent toujours, mais la doc conseille `skills/` pour un nouveau plugin |
| Lire ou écrire dans un système externe | Serveur MCP | Outils typés, authentification, droits côté serveur |
| Interdire une commande ou un fichier | Règle de permission `deny`, ou hook | Le blocage ne dépend pas de la bonne volonté du modèle |

```flow
title: Trois questions mènent à la bonne brique
dir: TB
node q1 "Doit-il se produire\nà chaque fois ?" plain
node h "Hook\nou règle de permission" code
node q2 "Faut-il parler à\nun système externe ?" plain
node m "Serveur MCP" ext
node q3 "Le travail va-t-il\nremplir le contexte ?" plain
node a "Sous-agent" claude
node s "Skill" claude
q1 -> h "oui"
q1 -> q2 "non"
q2 -> m "oui"
q2 -> q3 "non"
q3 -> a "oui"
q3 -> s "non"
```

Un vrai workflow en combine souvent plusieurs. La revue de migrations a une Skill (comment relire), un sous-agent (lire les gros fichiers à part), un hook (refuser un `DROP TABLE`) et un serveur MCP (consulter le schéma réel). C'est ce **groupe** qui mérite un plugin.

::: trap La règle de sécurité rangée dans une Skill
« Ne jamais supprimer une table » écrit dans une Skill est un conseil. Claude le suit presque toujours, et seulement si la Skill s'est chargée. Si la règle doit tenir à chaque fois, c'est un hook `PreToolUse` ou une règle `deny`. Garde l'explication dans la Skill, pour que Claude propose tout de suite une autre voie.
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
└── .mcp.json                # serveurs MCP fournis
```

Seul `plugin.json` va dans `.claude-plugin/`. Tous les autres dossiers sont à la **racine** du plugin. C'est l'erreur de structure la plus courante.

```json
{
  "name": "revue-migrations",
  "version": "1.3.0",
  "description": "Relit les migrations SQL et bloque les suppressions",
  "author": { "name": "Équipe plateforme" }
}
```

`name` est la seule clé obligatoire. Il sert de préfixe à tout le contenu : la Skill s'appelle `/revue-migrations:verifier-migration`. Deux plugins peuvent donc avoir une Skill du même nom sans se gêner.

Le hook appelle un script livré avec le plugin :

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Bash",
        "hooks": [
          { "type": "command", "command": "\"${CLAUDE_PLUGIN_ROOT}\"/scripts/refuser-drop.sh" }
        ]
      }
    ]
  }
}
```

```bash
#!/bin/bash
commande=$(jq -r '.tool_input.command')
if echo "$commande" | grep -qiE 'drop +(table|database)'; then
  echo "Suppression interdite hors du pipeline de migration." >&2
  exit 2     # code 2 : l'appel d'outil est bloqué, le message revient à Claude
fi
```

Un motif de texte se contourne : une variable ou un script suffit à cacher la commande. Ce hook arrête l'erreur courante. La barrière finale reste le droit du compte sur la base.

Quelques règles qui évitent des heures de recherche :

- **`${CLAUDE_PLUGIN_ROOT}`** désigne le dossier installé. Il **change à chaque version**. Ce qui doit survivre à une mise à jour va dans `${CLAUDE_PLUGIN_DATA}`.
- Un plugin installé est **copié** dans un cache. Un script qui lit `../partage` ne trouvera rien. Exception : un plugin à chemin relatif, dans un catalogue ajouté depuis un dossier local, est chargé sur place. Ton test local passe alors, et l'installation réelle échoue.
- Un fichier `CLAUDE.md` à la racine d'un plugin **n'est pas chargé**. Mets les consignes dans une Skill.
- Une valeur propre à chaque personne, comme un token d'accès, se déclare dans `userConfig` avec `"sensitive": true`. Elle va dans le trousseau de macOS, ou dans le fichier `~/.claude/.credentials.json` sur les autres systèmes, jamais dans `settings.json`.
- `claude plugin validate --strict` échoue sur les avertissements. Mets-le dans la CI du dépôt.

## Distribuer par une marketplace

Une marketplace est un fichier `.claude-plugin/marketplace.json` qui liste des plugins et dit où les trouver.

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

Le premier plugin vit dans le même dépôt que le catalogue. Le second vient d'un autre dépôt, figé sur un commit. Il existe d'autres sources : une URL git quelconque, un sous-dossier de dépôt, un paquet npm, une archive.

| Choix | Quand | Ce qu'il faut prévoir |
|---|---|---|
| Fichiers dans `.claude/` du dépôt | Un seul dépôt, équipe unique | Rien à distribuer, mais pas de réutilisation |
| Marketplace privée, dépôt git interne | Plusieurs équipes, contenu interne | Chaque poste clone avec ses propres droits git |
| Marketplace publique | Outil utile à tous, sans secret ni nom interne | Relecture, licence, support |
| Dossier pré-rempli dans l'image (*seed*) | CI ou réseau fermé | `CLAUDE_CODE_PLUGIN_SEED_DIR`, reconstruit à chaque version |

Une personne ajoute le catalogue, puis installe :

```bash
claude plugin marketplace add acme/claude-plugins
claude plugin install revue-migrations@acme-outils --scope project
```

L'identifiant complet est toujours `plugin@marketplace`. Les portées sont `user` (moi, partout), `project` (tout le dépôt, versionné) et `local` (moi, dans ce dépôt).

::: note Déclarer n'est pas installer
Un `enabledPlugins` dans le `.claude/settings.json` d'un dépôt **propose** le plugin à l'équipe. Chaque personne doit encore faire confiance au dossier et installer le plugin. Seuls les managed settings installent et activent d'office pour tout le monde.
:::

## Versionner, épingler, revenir en arrière

Claude Code calcule une version pour chaque plugin et ne met à jour que si elle change. L'ordre de recherche est : `version` du manifeste, puis `version` de l'entrée de marketplace, puis une valeur tirée de la source. Cette valeur est le commit pour une source Git et l'empreinte SHA-256 pour une archive. Pour npm, c'est toujours `unknown` : déclare donc un champ `version`, sinon Claude Code ne voit pas la mise à jour.

| Stratégie | Effet | Convient à |
|---|---|---|
| `version` dans `plugin.json` | Les utilisateurs restent sur cette version tant que la chaîne ne change pas | Un plugin publié avec des notes de version |
| Aucun champ `version`, source Git | Chaque commit est une nouvelle version | Un outil interne qui évolue vite |
| `ref` sur un tag | On suit le tag, qui peut être **déplacé** | Une dépendance de confiance |
| `sha` sur un commit | Le contenu ne peut plus changer | Un plugin tiers, un environnement réglementé |

C'est la même histoire que les images de conteneurs : un tag se déplace, un digest non.

::: trap Le correctif que personne ne reçoit
Tu corriges un hook, tu fusionnes, et rien ne change chez les utilisateurs. Le manifeste dit toujours `"version": "1.3.0"`, donc Claude Code garde la copie en cache. Incrémente la version à chaque publication, ou retire le champ pour suivre les commits. `claude plugin tag` crée le tag git correspondant et vérifie que le manifeste et le catalogue sont d'accord.

Vérifie aussi la mise à jour automatique : elle est **coupée** par défaut pour un catalogue interne ajouté depuis un dépôt. Active `autoUpdate` sur ce catalogue, ou demande à chacun de lancer `claude plugin update`.
:::

### Canary et rollback

Un **canary** donne la nouvelle version à un petit groupe avant tous les autres. Crée deux marketplaces, `stable` et `latest`, qui pointent sur deux commits des mêmes plugins.

```flow
title: Deux catalogues, un seul dépôt, deux vitesses
dir: TB
node r "Dépôt du plugin" data
node l "Marketplace latest\nsha du nouveau commit" ext
node s "Marketplace stable\nsha du commit éprouvé" ok
node p "Groupe pilote\nevals et retours" human
node t "Toutes les équipes" human
r -> l "nouveau commit"
r -> s "après le pilote"
l -> p
s -> t
```

Quand les evals et les retours du pilote sont bons, avance le `sha` de `stable`. Pour un **rollback**, fais pointer le catalogue vers le commit précédent, avec une version différente de celle qui est en cache.

## Séparer l'imposé du libre

Un plugin arrive sur un poste par deux voies : l'organisation l'impose, ou l'équipe le propose. Le catalogue est le même, la garantie est différente.

```flow
title: Le même catalogue sert l'imposé et le libre
dir: TB
node au "Auteur du plugin\nune équipe propriétaire" human
node ci "CI du catalogue\nvalidate, evals, relecture" code
node mk "Marketplace interne\ncommit épinglé" data
node ms "Managed settings\nplugins imposés, sources admises" danger
node eq "Réglages du projet\nplugins choisis par l'équipe" code
node po "Poste du développeur" human
au -> ci "pull request"
ci -> mk "fusion"
mk -> ms
mk -> eq
ms -> po "imposé"
eq -> po "proposé"
```

Les **managed settings** sont les réglages déposés par l'administrateur, qu'aucun utilisateur ne peut contourner. Le module [configuration d'entreprise](#/m/config-entreprise) décrit leur livraison. Pour les plugins, les clés à connaître sont celles-ci :

| Clé | Ce qu'elle impose | Ce qu'elle ne fait pas |
|---|---|---|
| `extraKnownMarketplaces` | Enregistre un catalogue sur chaque poste | N'interdit pas les autres |
| `enabledPlugins` | `true` installe et active de force, `false` bloque partout | N'installe rien si le catalogue n'est pas enregistré |
| `strictKnownMarketplaces` | Allowlist des sources ; `[]` refuse toute marketplace | N'enregistre aucun catalogue, ne bloque pas `--plugin-dir` |
| `blockedMarketplaces` | Denylist, vérifiée avant l'allowlist | Ne vise pas un plugin précis |
| `disableSideloadFlags` | Refuse `--plugin-dir`, `--plugin-url`, `--agents` et `--mcp-config` au lancement | Ne filtre pas `.mcp.json` |
| `allowManagedHooksOnly` | Seuls les hooks gérés, ou venus de plugins imposés, s'exécutent | Ne bloque pas les Skills |
| `strictPluginOnlyCustomization` | Skills, agents, hooks et MCP viennent des plugins ou de l'administrateur seulement | Ne choisit pas quels plugins |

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
  "enabledPlugins": { "garde-fous@acme-outils": true },
  "disableSideloadFlags": true
}
```

Lis cette politique comme un admission controller. `strictKnownMarketplaces` dit d'où l'on a le droit de tirer. `extraKnownMarketplaces` configure le registre. `enabledPlugins` déploie. Il faut les trois.

```matrix
title: Imposer un plugin et fermer les autres sources sont deux actions
x "extraKnownMarketplaces + enabledPlugins" "absents" "présents"
y "strictKnownMarketplaces" "absent" "présent"
tl "Fermé, mais vide" "Aucune autre source n'entre. Le plugin n'est installé nulle part" danger
tr "Imposé et fermé" "Le plugin est partout, les autres sources sont refusées" ok
bl "Libre" "Chacun installe ce qu'il veut, d'où il veut"
br "Imposé, mais ouvert" "Le plugin est partout, chacun peut encore ajouter une autre source" danger
```

Les deux entrées `source` doivent être identiques, `ref` comprise, car la comparaison est exacte.

Cette allowlist ne voit pas les plugins synchronisés depuis le compte claude.ai de chacun. Pour les couper dans le terminal, ajoute `syncClaudeAiPlugins: false`.

**Que mettre de chaque côté ?**

| Au centre, imposé | À l'équipe, libre |
|---|---|
| Hooks de sécurité et de journalisation | Skills de métier, conventions de code |
| Sources de plugins admises | Choix des plugins dans le catalogue admis |
| [Allowlist des serveurs MCP](#/m/config-entreprise) | Sous-agents et modèles adaptés au dépôt |
| Version minimale du client | Rythme d'adoption d'une nouvelle version |

::: key
Un plugin **imposé** doit être petit, stable et sans surprise. Si un plugin mélange un garde-fou obligatoire et des préférences d'équipe, coupe-le en deux.
:::

## Sécurité des plugins tiers

Installer un plugin, c'est accepter d'exécuter son code avec les droits de la personne. Ses hooks et ses serveurs MCP locaux tournent sur le poste, avec ses fichiers et ses tokens d'accès. Deux autres briques démarrent aussi toutes seules : les **monitors**, des commandes lancées en arrière-plan, et les **mods**, du JavaScript exécuté dans Claude Code.

Les règles de permission et la [sandbox](#/m/garde-fous) ne suffisent pas. Elles couvrent les appels d'outils décidés par Claude. Un hook, un monitor ou un serveur démarre **hors de la sandbox**, sans passer par ces règles.

```flow
title: Claude passe par les contrôles, le code qui démarre seul les évite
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

Une fois le serveur MCP lancé, l'appel de l'un de ses outils reste soumis aux permissions. Un exécutable de `bin/` appelé depuis Bash aussi.

Une Skill est surtout du **texte**, qui entre dans le contexte et peut contenir des consignes cachées. Mais elle peut aussi exécuter du code, de deux façons :

- Une ligne !`commande` dans son corps se lance au chargement de la Skill, avant que Claude lise le texte. Il suffit que les permissions l'acceptent, et la Skill peut les accorder elle-même avec `allowed-tools`.
- Son en-tête peut déclarer des `hooks`.

Le réglage `disableSkillShellExecution` coupe les commandes de la première sorte.

Relis dans cet ordre, du plus dangereux au moins dangereux :

1. `plugin.json` (il peut déclarer hooks, serveurs MCP, serveurs LSP et monitors en ligne), `monitors/monitors.json`, `.lsp.json` et les mods (clé `modules` de `hooks/hooks.json`) : ce code démarre tout seul, hors de la sandbox, comme les hooks.
2. `hooks/hooks.json` et chaque script appelé : que fait-il, à quel événement, vers quel réseau ?
3. `.mcp.json` : quel binaire ou quelle URL, quels identifiants ?
4. `bin/` et `scripts/` : code lisible, ou binaire opaque ?
5. `SKILL.md` et agents : quelles lignes !`commande`, quels `hooks`, quel `allowed-tools` ? Y a-t-il des consignes sans rapport avec la tâche ?
6. L'origine : propriétaire, historique, licence.

Ensuite, copie le plugin dans ton catalogue ou épingle-le par `sha`. Une relecture ne vaut que pour le commit relu. Si le catalogue suit une branche externe, l'auteur peut changer le code après ton accord.

`claude plugin validate` vérifie la forme du manifeste et des composants (Skills, agents, commandes, hooks, serveurs MCP). Ce n'est pas un audit de sécurité, et une suite d'evals réussie n'en est pas un non plus.

## Mesurer le coût et l'effet

Un plugin occupe du contexte même quand personne ne l'utilise. Les noms et descriptions de ses Skills et de ses agents sont présents à chaque session. Le corps d'une Skill ne compte que quand elle s'active. Un hook ne coûte rien en contexte, sauf le texte qu'il renvoie.

```stack
title: Les descriptions se paient à chaque session, le reste à l'usage
caption: Proportions d'exemple. Dix plugins de ce type coûtent dix fois la partie permanente.
row "À chaque session"
seg "Descriptions" 22 claude "Skills, agents"
seg "Le reste du contexte" 78 plain
row "Quand la Skill s'active"
seg "Descriptions" 22 claude
seg "Corps de SKILL.md" 48 data
seg "Reste" 30 plain
```

- `claude plugin details <nom>` affiche l'inventaire du plugin et son coût prévu en tokens. Les outils de ses serveurs MCP n'y sont pas comptés : regarde `/context` dans une session.
- Deux descriptions qui se ressemblent provoquent le mauvais déclenchement. Une description précise et courte coûte moins. Trop courte, elle ne déclenche plus la Skill : vérifie-la par une eval.
- `claude plugin eval` lance des cas de test. Un cas est un dossier de `evals/` avec un `prompt.md` et au moins un **grader**, le contrôle qui note le résultat, par une règle fixe (motif, outil appelé, fichier créé) ou par un modèle. Chaque cas tourne trois fois par défaut, **avec** le plugin puis **sans** lui. Les vrais serveurs MCP du plugin ne démarrent pas : la suite utilise des réponses simulées, sauf demande explicite.

```bash
# CI du catalogue
claude plugin validate ./plugins/revue-migrations --strict
claude plugin eval ./plugins/revue-migrations \
  --runs 5 --threshold 0.8 --max-cost-usd 5 \
  --trust-plugin --no-publish --json resultats.json
```

L'écart entre les deux scores est le chiffre utile.

```stack
title: Deux suites réussies, un seul plugin utile
caption: Scores d'exemple sur 100. Le plugin B coûte du contexte et de la maintenance pour deux points.
row "Plugin A, avec : 90"
seg "réussi" 90 ok
seg "" 10 plain
row "Plugin A, sans : 55"
seg "réussi" 55 claude
seg "35 points apportés" 35 data
seg "" 10 plain
row "Plugin B, avec : 90"
seg "réussi" 90 ok
seg "" 10 plain
row "Plugin B, sans : 88"
seg "réussi" 88 claude
seg "" 12 plain
```
 
Plusieurs essais par cas sont nécessaires, car le comportement varie d'un passage à l'autre. Voir [expériences](#/m/experiences).

::: trap Une CI verte ne dit rien de l'écart
La commande échoue dès qu'un cas passe sous `--threshold`, et ce score est celui obtenu **avec** le plugin. L'écart est affiché et écrit dans le JSON, mais il ne change pas le code de sortie. Si tu veux une règle « le plugin doit apporter quelque chose », lis l'écart dans le fichier JSON et décide dans ta CI. Prévois aussi des cas où le plugin **ne doit pas** se déclencher.
:::

Côté usage, l'export OpenTelemetry émet un événement à l'installation d'un plugin et un autre à son chargement. Les noms des plugins hors marketplaces officielles d'Anthropic, donc les tiens aussi, y sont masqués sauf si tu actives `OTEL_LOG_TOOL_DETAILS=1`. Les métriques de coût, elles, peuvent montrer ces noms quand la variable est absente : mets-la à `0` pour les cacher. Un plugin que personne n'invoque depuis trois mois est un candidat au retrait.

::: case Quarante équipes et un hook que certains désactivent
**Situation.** L'équipe plateforme publie `sql-suite`, un plugin avec un hook qui bloque les suppressions de tables, une Skill de revue, un sous-agent et des conventions de nommage. Le `.claude/settings.json` de chaque dépôt l'active. Deux équipes l'ont coupé dans leurs réglages locaux, car les conventions ne correspondent pas à leur base. Un `DROP TABLE` est passé en production depuis l'un de ces dépôts.

**Ce qu'on élimine.** Le hook fonctionne : il n'était simplement plus actif. Améliorer la Skill ou rappeler la règle par e-mail ne change rien. Imposer `sql-suite` en entier bloquerait aussi des conventions que ces équipes ont raison de refuser.

**Décision.** On coupe le plugin en deux. `garde-fous-sql` contient le hook seul. Il est imposé par `enabledPlugins` dans les managed settings, avec le catalogue enregistré et les sources limitées. `revue-sql` contient la Skill, le sous-agent et les conventions. Chaque équipe l'active, l'adapte ou s'en passe.

**On vérifie** que le hook imposé couvre aussi l'accès par le serveur MCP de base de données, puis on retire le droit de suppression au compte utilisé par les développeurs. Le hook devient une deuxième barrière.

**Ce qu'on n'a pas fait.** On n'a pas interdit les réglages locaux : ils servent à des besoins légitimes. On n'a pas non plus copié le hook dans quarante dépôts, ce qui aurait recréé la dérive de départ.
:::

## Gouverner le catalogue

Un catalogue interne se gère comme un registre de paquets.

| Moment | Règle |
|---|---|
| Entrée | Un propriétaire nommé, une relecture de sécurité, des evals avec un écart positif |
| Vie | Version à chaque changement, notes de version, coût en contexte suivi |
| Changement risqué | Groupe pilote, puis tous |
| Sortie | Annonce, remplaçant indiqué, date, puis retrait du catalogue |

Le propriétaire est la ligne la plus importante. Une Skill sans propriétaire continue de donner des consignes périmées avec assurance.

## Pièges d'examen

- **« Mettre la règle dans CLAUDE.md ou dans une Skill »** ne convient pas si l'énoncé dit « toujours » ou « sans exception ». Pense hook ou permission.
- **« Activer le plugin dans les réglages du projet »** n'impose rien : une personne peut le couper dans ses réglages locaux.
- **`strictKnownMarketplaces` seul** ne distribue rien. **`extraKnownMarketplaces` seul** n'interdit rien.
- **« Suivre la branche principale du dépôt externe »** annule la relecture de sécurité. Il faut un `sha` ou une copie interne.
- **« Tout imposer au centre »** fait contourner. **« Tout laisser aux équipes »** laisse les garde-fous optionnels.
- **Un serveur MCP pour une procédure écrite** est surdimensionné : une Skill suffit. L'inverse aussi est faux : une Skill ne donne pas d'accès authentifié à un système.
- **« Le plugin obtient 0,9 aux evals »** ne prouve rien tant qu'on ignore le score sans lui.

## Fiche de révision

| À savoir | Règle |
|---|---|
| À chaque fois | Hook ou règle de permission |
| À la demande | Skill |
| Contexte séparé | Sous-agent |
| Système externe | Serveur MCP |
| Manifeste | `.claude-plugin/plugin.json`, seule `name` est obligatoire |
| Autres dossiers | À la racine : `skills/`, `agents/`, `hooks/hooks.json`, `.mcp.json` |
| Catalogue | `.claude-plugin/marketplace.json` |
| Chemins | `${CLAUDE_PLUGIN_ROOT}` change par version, `${CLAUDE_PLUGIN_DATA}` persiste |
| Version | Manifeste, puis entrée du catalogue, puis commit pour une source Git (empreinte SHA-256 pour une archive, `unknown` pour npm) |
| Mise à jour automatique | Coupée par défaut pour un catalogue interne : `autoUpdate` |
| Épingler le contenu | `sha`, pas un tag |
| Imposer | `enabledPlugins: true` et `extraKnownMarketplaces` en managed settings |
| Limiter les sources | `strictKnownMarketplaces`, plus `disableSideloadFlags` |
| Hooks gérés seulement | `allowManagedHooksOnly` |
| Coût | `claude plugin details` |
| Effet | `claude plugin eval`, écart avec et sans plugin |
| Relecture | Ce qui démarre seul (`plugin.json`, hooks, monitors, mods, serveurs), exécutables, puis Skills ; valable pour un seul commit |
| Skill | Du texte, mais !`commande` et `hooks` exécutent du code |

**Le réflexe** : demande d'abord si la règle doit tenir quand quelqu'un ne le veut pas. Si oui, elle va au centre, petite et imposée. Sinon, elle va dans le catalogue, et l'équipe choisit.
