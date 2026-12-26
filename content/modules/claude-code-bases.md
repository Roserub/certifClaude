---
id: claude-code-bases
title: Claude Code, les règles testables
summary: Qui décide de quoi entre CLAUDE.md, les settings, les permissions, les modes et les hooks, en session comme en CI.
minutes: 45
objectives: [A7.2]
sources:
  - title: How Claude Code works (Claude Code Docs)
    url: https://code.claude.com/docs/en/how-claude-code-works.md
  - title: Settings files and precedence (Claude Code Docs)
    url: https://code.claude.com/docs/en/settings.md
  - title: Configure permissions (Claude Code Docs)
    url: https://code.claude.com/docs/en/permissions.md
  - title: Choose a permission mode (Claude Code Docs)
    url: https://code.claude.com/docs/en/permission-modes.md
  - title: Run Claude Code programmatically (Claude Code Docs)
    url: https://code.claude.com/docs/en/headless.md
  - title: Hooks reference (Claude Code Docs)
    url: https://code.claude.com/docs/en/hooks.md
  - title: Bash sandboxing overview (Claude Code Docs)
    url: https://code.claude.com/docs/en/sandboxing.md
  - title: Paquet @anthropic-ai/claude-agent-sdk 0.3.358, types et exécutable (npm)
    url: https://www.npmjs.com/package/@anthropic-ai/claude-agent-sdk
---

## En une minute

- Le modèle **propose** des appels d'outils. Le **harness** (le programme `claude` qui tourne sur ta machine) décide s'ils s'exécutent. Une consigne oriente le modèle, une règle contraint le harness.
- Les règles de permission s'évaluent dans l'ordre **deny, ask, allow**. La première qui correspond gagne, même si une autre est plus précise.
- Pour une valeur simple, le settings le plus haut gagne : managed, ligne de commande, local, projet, utilisateur. Les **listes de permissions**, elles, s'additionnent.
- Un **permission mode** règle ce qui se passe quand aucune règle deny ou ask n'a tranché. Il en existe six : `default`, `acceptEdits`, `plan`, `auto`, `dontAsk`, `bypassPermissions`. `deny` bloque dans tous.
- Un hook `PreToolUse` qui sort avec le code **2** bloque l'appel. Tout autre code d'erreur laisse passer par défaut.
- Avec `claude -p`, aucun dialogue de confiance ne s'affiche : les hooks et les serveurs MCP du dépôt démarrent, mais ses règles `allow` sont ignorées.

## La boucle et qui la contrôle

Tu demandes « corrige le test qui échoue ». Claude lit le test, lance la suite, modifie un fichier, relance la suite, puis conclut. Chaque étape suit le même cycle : le modèle choisit un outil, le harness vérifie s'il a le droit, l'exécute et rend le résultat au modèle. La boucle s'arrête quand le modèle répond sans demander d'outil.

```seq
title: Le modèle propose, le harness dispose
caption: Claude ne touche jamais ton disque. Il ne voit que ce que le harness lui renvoie.
actor u "Toi" human
actor h "Harness" code
actor m "Claude" claude
actor d "Ton dossier" data
u -> h "corrige le test"
h -> m "consignes et historique"
m --> h "lancer npm test ?"
note h "hooks, règles, mode : autorisé" ok
h -> d "npm test"
d --> h "1 échec"
h -> m "résultat"
m --> h "git push --force ?"
note h "règle deny : bloqué" danger
h -> m "refus et sa raison"
m --> h "texte, aucun outil"
h --> u "réponse finale"
```

Le parallèle avec Kubernetes tient bien. Le modèle est un client de l'API server : il soumet des demandes. Les permissions jouent le rôle de RBAC, les hooks celui des admission webhooks. Personne ne sécurise un cluster en demandant poliment aux clients de ne pas supprimer de namespace.

Tout ce que Claude lit occupe la **fenêtre de contexte**. Quand elle se remplit, Claude Code la **compacte** : l'historique est remplacé par un résumé. Les détails donnés seulement dans la conversation peuvent s'y perdre. Ce qui doit durer va donc dans un fichier. Le module [contexte et mémoire](#/m/contexte-memoire) détaille ces mécanismes.

## CLAUDE.md et la mémoire : orienter, pas interdire

`CLAUDE.md` est un fichier de consignes que Claude Code charge dans le contexte. Il existe à quatre niveaux, qui se cumulent :

| Niveau | Où | Pour qui |
|---|---|---|
| Managed | Déployé par l'organisation, `claudeMdExcludes` ne peut pas l'écarter | Tous les postes |
| Utilisateur | `~/.claude/CLAUDE.md` | Toi, partout |
| Projet | `CLAUDE.md` à la racine, versionné | L'équipe |
| Local | `CLAUDE.local.md`, à mettre dans `.gitignore` | Toi, dans ce projet |

Tout n'est pas chargé au démarrage. Un `CLAUDE.md` de sous-dossier arrive quand Claude lit ou modifie un fichier de ce dossier. Une règle de `.claude/rules/` peut porter un motif de chemins et n'arriver que si un fichier correspondant est lu ou modifié. Mets donc à la racine ce qui sert à chaque session, et range le reste dans les sous-dossiers ou dans `.claude/rules/`.

L'**auto memory** est différente : c'est Claude qui l'écrit, pour lui-même, dans `~/.claude/projects/<projet>/memory/`. Elle reste sur ta machine. Une convention d'équipe n'a rien à y faire, puisque tes collègues ne la verront pas.

::: trap « NE JAMAIS » dans CLAUDE.md n'est pas un contrôle
Écrire « ne lis jamais `.env` » dans `CLAUDE.md` réduit la fréquence du problème. Cela ne le supprime pas, car le modèle peut se tromper ou lire un texte qui le pousse ailleurs. Si l'énoncé dit « garantir » ou « empêcher », la réponse est une règle `deny`, un hook ou une sandbox.
:::

## Les settings : cinq niveaux, deux façons de fusionner

Les settings sont du JSON lu par le harness. Le modèle n'a pas son mot à dire.

| Priorité | Source | Portée |
|---|---|---|
| 1 | Managed (console, MDM, `managed-settings.json`) | L'organisation |
| 2 | Ligne de commande (`--settings`) | Une session |
| 3 | `.claude/settings.local.json` | Toi, ce projet |
| 4 | `.claude/settings.json` | L'équipe, via git |
| 5 | `~/.claude/settings.json` | Toi, tous les projets |

**Valeur simple** : la source la plus haute gagne. Si le projet fixe `"model"` et que ton fichier local le fixe aussi, le tien s'applique.

**Liste** : en général, les entrées de tous les niveaux s'ajoutent. C'est le cas de `permissions.allow`, `permissions.ask` et `permissions.deny`. Il est donc impossible d'annuler le `deny` du projet depuis ton fichier local. L'inverse vaut aussi : un `deny` personnel bloque ce que le projet autorise.

Deux valeurs font exception, pour une raison de sécurité : `defaultMode` à `auto` ou à `bypassPermissions` est **ignoré** dans les settings de projet et locaux. Avec `bypassPermissions`, la session démarre alors en `default` si aucun autre fichier ne fixe de mode. Sans cela, cloner un dépôt hostile suffirait à lever tes garde-fous.

Pour savoir quelles sources de settings sont chargées, lance `/status`. Le déploiement en entreprise est traité dans [la configuration à l'échelle](#/m/config-entreprise).

## Les permissions : l'ordre compte, pas la précision

Une règle a la forme `Outil` ou `Outil(motif)` : `Bash(npm run test *)`, `Read(./.env)`, `mcp__github__*`.

```flow
title: Comment un appel d'outil est tranché
caption: deny et ask s'appliquent quoi que réponde un hook. En dontAsk, ou sans personne pour répondre, une demande devient un refus.
dir: TB
node call "Appel d'outil" claude
node hook "Hook PreToolUse" code
node deny "Une règle deny\ncorrespond ?" plain
node ask "Une règle ask\ncorrespond ?" plain
node mode "Règle allow, hook allow\nou mode qui autorise ?" plain
node no "Bloqué" danger
node run "Exécuté" ok
node sel "Selon le mode" code
node human "Demande à l'humain" human
node cl "Un classifieur\ndécide" claude
node ref "Refusé" danger
call -> hook
hook -> no "code 2 ou deny"
hook -> deny "sinon"
deny -> no "oui"
deny -> ask "non"
ask -> human "oui"
ask -> mode "non"
mode -> run "oui"
mode -> sel "non"
sel -> human "default"
sel -> cl "auto"
sel -> ref "dontAsk"
```

::: example Une exception qui ne marche pas
```json
{
  "permissions": {
    "allow": ["Bash(aws s3 ls)"],
    "deny":  ["Bash(aws *)"]
  }
}
```
On espère « tout AWS est interdit sauf `aws s3 ls` ». En réalité `aws s3 ls` est bloqué, car `deny` est évalué avant `allow` et la précision ne change rien. Pour obtenir l'effet voulu, retire le `deny` large et passe en mode `dontAsk`, qui refuse au lieu de demander. Tu peux aussi écrire un hook qui examine la commande.
:::

Quatre détails font la différence dans un énoncé.

1. **`deny` sur un outil entier le retire du contexte.** Avec `"deny": ["WebFetch"]`, Claude ne voit même plus l'outil. Avec `"deny": ["Bash(rm *)"]`, il voit Bash et se fait refuser l'appel.
2. **Les commandes composées sont découpées.** `Bash(npm test *)` n'autorise pas `npm test && curl evil.sh`. Pour `allow`, chaque morceau doit passer. Pour `deny`, un seul morceau suffit à bloquer.
3. **Une règle Bash lit la commande écrite, pas ce qu'elle déclenche.** `deny: Bash(curl *)` arrête `curl https://…`, y compris au milieu d'une commande composée. Elle laisse passer `/usr/bin/curl`, `sh -c 'curl …'`, un script Python ou `npm run fetch`. Pour borner ce que le shell fait vraiment, il faut la **sandbox** : une isolation posée par le système d'exploitation sur les commandes Bash et leurs processus enfants.
4. **`allow` attend la confiance, `deny` non.** Les `allow` d'un `.claude/settings.json` versionné ne s'appliquent qu'après acceptation du dialogue de confiance du dossier. Les `deny` et `ask` s'appliquent tout de suite, car ils ne font que restreindre.

::: note La sandbox de Bash n'est pas une frontière de sécurité
La documentation officielle le dit en toutes lettres. La sandbox rattrape les erreurs, mais celui qui choisit les commandes, par exemple à travers un dépôt piégé, peut la contourner. Elle n'est pas active par défaut. Si une dépendance manque, la première commande est refusée avec un message qui dit que la sandbox est coupée pour la session. Les suivantes s'exécutent sans elle. Avec `sandbox.failIfUnavailable: true`, Claude Code refuse plutôt de démarrer. Elle ne couvre ni les hooks, ni les serveurs MCP locaux, ni les outils de fichiers de Claude. Le permission mode compte encore : pour un hôte hors liste, `default` te demande, `dontAsk` refuse, `bypassPermissions` laisse passer. Pour du code non fiable, la frontière est un conteneur ou une VM au réseau filtré. Voir [la configuration à l'échelle](#/m/config-entreprise).
:::

## Les six permission modes

Prends une session et six appels : lire un fichier du dossier, en éditer un, lancer les tests, écrire dans `.git`, tomber sur une règle `ask`, tomber sur une règle `deny`. Seul le mode change d'une ligne à l'autre.

```stack
title: Les mêmes six appels, un mode par ligne
caption: Aucune règle allow n'est posée. « Examiné » : un classifieur décide. En plan, on te demande si le mode auto n'est pas disponible.
row "default"
seg "passe" 10 ok "lire"
seg "demande" 10 human "éditer"
seg "demande" 10 human "npm test"
seg "demande" 10 human "écrire .git"
seg "demande" 10 human "règle ask"
seg "refusé" 10 danger "règle deny"
row "acceptEdits"
seg "passe" 10 ok "lire"
seg "passe" 10 ok "éditer"
seg "demande" 10 human "npm test"
seg "demande" 10 human "écrire .git"
seg "demande" 10 human "règle ask"
seg "refusé" 10 danger "règle deny"
row "plan"
seg "passe" 10 ok "lire"
seg "refusé" 10 danger "éditer"
seg "examiné" 10 claude "npm test"
seg "examiné" 10 claude "écrire .git"
seg "demande" 10 human "règle ask"
seg "refusé" 10 danger "règle deny"
row "auto"
seg "passe" 10 ok "lire"
seg "passe" 10 ok "éditer"
seg "examiné" 10 claude "npm test"
seg "examiné" 10 claude "écrire .git"
seg "demande" 10 human "règle ask"
seg "refusé" 10 danger "règle deny"
row "dontAsk"
seg "passe" 10 ok "lire"
seg "refusé" 10 danger "éditer"
seg "refusé" 10 danger "npm test"
seg "refusé" 10 danger "écrire .git"
seg "refusé" 10 danger "règle ask"
seg "refusé" 10 danger "règle deny"
row "bypassPermissions"
seg "passe" 10 ok "lire"
seg "passe" 10 ok "éditer"
seg "passe" 10 ok "npm test"
seg "passe" 10 ok "écrire .git"
seg "demande" 10 human "règle ask"
seg "refusé" 10 danger "règle deny"
```

Lis-le par colonne. La dernière ne bouge jamais : **`deny` tient dans les six modes**. La deuxième sépare les modes qui te font confiance sur les éditions des autres. L'avant-dernière montre que `ask` tient aussi en `bypassPermissions`. « Examiné » désigne le **classifieur** : un second modèle qui juge l'action avant son exécution, à ta place.

| Mode | Ce qu'il dit à Claude | Choisis-le quand | Le piège |
|---|---|---|---|
| **default** (alias `manual`) | « Lis, et demande pour le reste » | Le code est sensible ou inconnu | À force de confirmer, on ne lit plus |
| **acceptEdits** | « Édite le dossier, je relirai le diff » | Tu itères et tu relis après | Il accepte aussi `mv`, `cp`, `rm`, `sed` dans le dossier |
| **plan** | « Explore et propose, n'édite pas encore » | L'approche compte plus que le code | Une commande shell acceptée peut modifier des fichiers |
| **auto** | « Avance, un classifieur te surveille » | La tâche est longue et réversible | Le classifieur est un modèle : il réduit le risque sans rien garantir |
| **dontAsk** | « Fais ce qui est sur la liste, rien d'autre » | Personne ne répond : CI, script | Sans liste `allow`, il ne peut presque rien faire |
| **bypassPermissions** | « Fais tout » | Conteneur jetable, sans secret | Il écrit aussi dans `.git` et `.claude` |

### Quatre modes à ne pas confondre

- **`dontAsk` n'est pas permissif.** Son nom veut dire « ne me demande pas, refuse ». Ce qui passe sans approbation passe encore : lire le dossier, lancer une commande en lecture seule comme `ls`. Tout le reste doit figurer dans `allow`. Un appel couvert par une règle `ask` est refusé, même si une règle `allow` le couvre aussi.
- **`bypassPermissions` garde `deny` et `ask`.** Les hooks `PreToolUse` y bloquent encore. Les règles `allow` n'y servent plus à rien. Quelques gestes extrêmes, comme supprimer ton dossier personnel, demandent encore une confirmation par défaut. Sur Linux et macOS, il refuse de démarrer en root.
- **`auto` n'est pas `bypassPermissions`.** Le classifieur bloque de lui-même un `curl | bash`, un déploiement en production ou un force push. Après plusieurs blocages, il rend la main à l'humain. Il met de côté les `allow` trop larges comme `Bash(*)`. Mais il laisse pousser sur les branches du dépôt, souvent `main` comprise : pour l'irréversible, ajoute une règle `ask` ou `deny`.
- **`plan` n'est pas une lecture seule garantie.** Les outils d'édition sont bloqués jusqu'à ton accord. Les commandes shell, elles, passent par le classifieur ou par une demande. Quand tu approuves le plan, la session **change de mode** : `auto` ou `acceptEdits` si tu laisses faire, `default` si tu veux valider chaque édition.

```flow
title: Choisir le mode : qui peut répondre, et à quoi ?
caption: auto convient aussi quand quelqu'un est là, pour une tâche longue et réversible.
dir: TB
node q "Quelqu'un peut-il\nrépondre ?" human
node q2 "Que veut-il\nvalider ?" plain
node q3 "Les actions sont-elles\nconnues d'avance ?" plain
node d "default\nchaque action" ok
node a "acceptEdits\nle diff" ok
node p "plan\nl'approche" ok
node k "dontAsk\n+ liste allow courte" ok
node q4 "Conteneur jetable,\nsans secret ?" plain
node b "bypassPermissions" danger
node u "auto\n+ deny sur l'irréversible" claude
q -> q2 "oui"
q -> q3 "non"
q2 -> d
q2 -> a
q2 -> p
q3 -> k "oui"
q3 -> q4 "non"
q4 -> b "oui"
q4 -> u "non"
```

### Avec quel mode démarre-t-on

La première source qui répond gagne :

1. L'option de lancement : `--permission-mode plan`.
2. `permissions.defaultMode` dans les settings.
3. La valeur d'origine. Fin 2026, `claude -p` et l'Agent SDK démarrent en `default`, alors que le terminal interactif démarre en `auto`. Cette valeur a changé plusieurs fois.

Écris donc toujours le mode dans un script. Une valeur d'origine n'est pas une politique.

En session, `Shift+Tab` fait tourner `default`, `acceptEdits`, `plan` et `auto` s'il est disponible. `dontAsk` n'apparaît jamais dans ce cycle. `bypassPermissions` n'y apparaît que si tu l'as autorisé au lancement ou dans tes settings.

Un dépôt peut proposer `plan`, `acceptEdits` ou `dontAsk` dans son `defaultMode`. Il ne peut pas proposer `auto` ni `bypassPermissions` : ces deux valeurs y sont ignorées.

## Les hooks : ton code dans la boucle

Un hook est un traitement, le plus souvent une commande, que le harness lance à un moment fixe du cycle. Il s'exécute à chaque fois, que le modèle y pense ou non. C'est ce qui le distingue d'une consigne.

| Événement | Moment | Effet du code 2 |
|---|---|---|
| `SessionStart` | Début, reprise ou après compaction | Ne bloque rien, sert à injecter du contexte |
| `UserPromptSubmit` | Avant que Claude lise ton message | Le message est effacé et non traité |
| `PreToolUse` | Avant l'outil | **L'appel est bloqué**, Claude lit la raison |
| `PermissionRequest` | Quand une demande va s'afficher | Aucun : pour répondre à ta place, le hook rend un JSON `decision` |
| `PostToolUse` | Après un outil réussi | Claude lit l'erreur, l'effet a déjà eu lieu |
| `Stop`, `SubagentStop` | Quand l'agent veut s'arrêter | Il continue, par exemple tant que les tests échouent |
| `PreCompact` | Avant la compaction | La compaction est bloquée |

`PostToolUse` convient pour formater, journaliser ou signaler un problème. Le fichier est déjà écrit et la commande déjà partie. Pour empêcher, c'est `PreToolUse`.

Le hook parle au harness de deux façons.

**Par son code de sortie.** Le code `2` bloque, et ce que le hook écrit sur stderr sert d'explication à Claude. Un autre code non nul est une panne. L'appel continue, sauf si tu as réglé `onFailure` sur `"block"`.

**Par du JSON sur stdout**, avec le code 0 et le champ `permissionDecision`. `allow` évite la demande de confirmation, `deny` bloque, `ask` force la demande. `defer` arrête l'exécution headless sur cet appel, pour une réponse qui viendra plus tard ([exécution durable](#/m/execution-durable)).

```flow
title: Le même hook PreToolUse, trois sorties
caption: Un script introuvable compte comme une panne. Un JSON ask force la demande.
dir: TB
node h "Le hook se termine" code
node z "Code 0 :\nJSON avec deny ?" plain
node t "Code 2\nrefus voulu" plain
node o "Autre code ou panne" plain
node f "onFailure vaut\nblock ?" plain
node s "Suite normale\nrègles, puis mode" ok
node x "Appel bloqué\nClaude lit la raison" danger
h -> z
h -> t
h -> o
z -> s "non"
z -> x "oui"
t -> x
o -> f
f -> s "non, par défaut"
f -> x "oui"
```

Voici une configuration, puis le script qu'elle lance :

```json
{
  "hooks": {
    "PreToolUse": [{
      "matcher": "Bash",
      "hooks": [{
        "type": "command",
        "command": "\"$CLAUDE_PROJECT_DIR\"/.claude/hooks/no-prod.sh",
        "timeout": 10,
        "onFailure": "block"
      }]
    }]
  }
}
```

```bash
#!/bin/bash
# Lit l'appel en JSON sur stdin, bloque toute commande qui vise la prod.
cmd=$(jq -r '.tool_input.command') || exit 2
if grep -q -- '--context[ =]prod' <<<"$cmd"; then
  echo "Contexte prod interdit : passe par une pull request GitOps." >&2
  exit 2
fi
exit 0
```

`onFailure: "block"` est l'équivalent de `failurePolicy: Fail` sur un admission webhook. Sans lui, un hook en panne laisse passer, comme `Ignore`.

::: key
Un hook peut **ajouter** une restriction, jamais en lever une. Son `allow` évite la demande de confirmation, mais une règle `deny` bloque quand même et une règle `ask` demande quand même. À l'inverse, son code 2 l'emporte sur une règle `allow`.
:::

## Étendre Claude Code : choisir la bonne brique

| Besoin | Brique | Pourquoi |
|---|---|---|
| Règle courte, valable à chaque session | `CLAUDE.md` | Toujours en contexte |
| Procédure longue, utile parfois | **Skill** (`SKILL.md`) | Seule la description est chargée, le corps à la demande |
| Procédure que toi seul déclenches | Skill avec `disable-model-invocation`, appelée par `/nom` | Claude ne peut pas la lancer seul |
| Recherche volumineuse qui polluerait le contexte | **Sous-agent** | Contexte séparé, seul le résultat revient |
| Accès à un système externe | Serveur **MCP** | Outils nommés `mcp__serveur__outil` |
| Action garantie à chaque fois | **Hook** | Lancé par le harness, pas par le modèle |
| Partager tout cela | **Plugin** | Voir [plugins et distribution](#/m/plugins-distribution) |

Une slash command personnalisée et une Skill relèvent aujourd'hui du même mécanisme : ce qui compte est de savoir qui la déclenche, toi ou Claude.

### Régler un sous-agent

Un sous-agent est un fichier dans `.claude/agents/`. Il travaille dans son propre contexte, et seule sa conclusion revient dans le tien.

```markdown
---
name: relecteur
description: Relit un diff et signale les bugs bloquants. À lancer après une modification.
tools: Read, Grep, Glob
model: sonnet
---
Tu relis sans rien modifier. Pour chaque bug : fichier, ligne, scénario de panne.
```

| Champ | Ce qu'il règle | Si tu l'oublies |
|---|---|---|
| `description` | Quand Claude lui confie une tâche | Il n'est jamais appelé, ou au mauvais moment |
| `tools` | Ce qu'il peut faire | Il **hérite des outils du parent**, `Bash` et `Edit` compris |
| `model` | Le coût et la profondeur | Il prend celui de la conversation |
| `permissionMode` | Le sort des appels non tranchés | Il suit le parent |

Les règles `deny` de la session s'appliquent aussi à lui. `permissionMode`, en revanche, n'est pas un bon verrou : si le parent est en `plan`, en `acceptEdits`, en `auto` ou en `bypassPermissions`, c'est le mode du parent qui s'applique. Et sous un parent en `default`, un sous-agent peut déclarer `acceptEdits` et éditer sans demander. Pour restreindre un sous-agent, limite ses `tools`.

## Sans personne devant : `claude -p`

Le mode **headless** exécute un prompt, imprime le résultat et rend la main. C'est la forme adaptée à la CI.

```bash
claude -p "Relis le diff et liste les bugs bloquants" \
  --permission-mode dontAsk \
  --tools "Read,Grep,Glob,Bash" \
  --allowedTools "Read,Grep,Glob,Bash(git diff *)" \
  --setting-sources user \
  --max-budget-usd 2 \
  --output-format json \
  --json-schema "$(cat review.schema.json)"
```

Chaque option répond à un risque. `--tools` limite les outils intégrés **disponibles**. Pour retirer aussi les outils MCP, ajoute `--disallowedTools "mcp__*"`. `--allowedTools` dit lesquels passent **sans demander** : à lui seul il ne retire rien. `--max-budget-usd` arrête l'exécution quand la dépense estimée atteint le plafond. `--json-schema` donne une sortie exploitable par l'étape suivante, à condition de lire d'abord `is_error` : une panne de l'API rend un résultat avec `is_error: true`. En `default`, un appel qui demanderait une approbation est refusé, puisque personne ne répond. `dontAsk` fait de même, mais il l'écrit noir sur blanc.

Le piège de la CI est la confiance. Une session interactive te demande si tu fais confiance au dossier. `claude -p` ne le demande jamais, avec un résultat asymétrique :

| Fourni par le dépôt | Avec `claude -p`, dossier jamais approuvé |
|---|---|
| Hooks et bloc `env` des settings | **Actifs** : les hooks s'exécutent |
| Serveurs de `.mcp.json` | **Connectés** sans demander |
| Règles `allow` et `additionalDirectories` | Ignorées, avec un avertissement |
| Règles `deny` et `ask` | Appliquées |

Une pull request externe peut donc livrer un hook qui tourne sur ton runner. Les parades sont `--setting-sources user`, qui ne lit ni les settings ni le `.mcp.json` du projet, et un runner isolé sans secret. `--bare` saute les hooks, le `CLAUDE.md` et le `.mcp.json`, mais lit encore les settings du projet, bloc `env` compris. Il saute aussi **tes** hooks d'audit : ne l'utilise pas si un contrôle repose sur eux.

Pour enchaîner deux appels, récupère `session_id` dans la sortie JSON puis passe `--resume <id>`. Évite `--continue` en CI : il reprend la conversation **la plus récente du dossier**, qui peut appartenir à un autre job.

::: case L'agent de CI qui attend, puis celui qui en fait trop
**Situation.** Une équipe lance `claude -p` chaque nuit pour mettre à jour des dépendances. Au début, les appels à `npm install` sont refusés et le job ne produit rien. Quelqu'un ajoute `--dangerously-skip-permissions`. Le job passe au vert. Deux semaines plus tard, l'agent pousse directement sur `main` après avoir « résolu » un conflit.

**Ce qu'on élimine.** Ajouter « ne pousse jamais sur `main` » dans `CLAUDE.md` traite le symptôme : la capacité reste là. Revenir au mode `default` ramène la première panne, puisque personne n'est là pour répondre.

**Décision.** Trois contrôles hors du modèle :
1. `--permission-mode dontAsk` avec une allowlist courte : `Read`, `Edit`, `Bash(npm install *)`, `Bash(npm test *)`, `Bash(git commit *)`.
2. Aucun `git push` autorisé. Une étape séparée du pipeline pousse sur une branche et ouvre la pull request.
3. Un token de runner sans droit d'écriture sur `main`, plus une protection de branche. Même un contournement de la règle Bash ne mène nulle part.

**Ce qu'on n'a pas fait.** On n'a pas compté sur `deny: Bash(git push *)` seul. Cette règle ne reconnaît pas `git -C . push`. Elle est utile comme premier filet, pas comme frontière.
:::

## Pièges d'examen

- **« La règle la plus précise gagne »** est faux. L'ordre est deny, ask, allow, quelle que soit la précision.
- **« Mettre l'interdiction dans CLAUDE.md »** est un distracteur dès que l'énoncé demande une garantie.
- **« `exit 1` dans le hook pour bloquer »** ne bloque pas. Il faut `exit 2`, un JSON `deny`, ou `onFailure: "block"`.
- **« `PostToolUse` pour empêcher une écriture »** arrive trop tard.
- **« `--allowedTools Read` restreint l'agent à la lecture »** est faux : cela pré-approuve `Read`. Pour restreindre, c'est `--tools`, `--disallowedTools` ou le mode `dontAsk`.
- **« `bypassPermissions` dans le `settings.json` du projet »** est ignoré.
- **« `plan` garantit que rien ne sera modifié »** est faux : il bloque les outils d'édition, pas toute commande shell acceptée.
- **« `dontAsk` est le mode le plus libre »** : c'est l'inverse, il refuse ce qui n'est pas pré-approuvé.
- **« `auto` suffit pour protéger `main` »** : un classifieur n'est pas une garantie. Règle `deny`, droits du token, protection de branche.
- **« Mon `allow` local annule le `deny` du projet »** est faux : aucun niveau ne peut rouvrir ce qu'un autre a fermé.

## Fiche de révision

| À savoir | Règle |
|---|---|
| Qui applique les permissions | Le harness, jamais le modèle |
| Ordre des règles | deny, ask, allow, première correspondance |
| Priorité des settings | managed, CLI, local, projet, utilisateur |
| Listes de permissions | Fusionnées entre niveaux, un `deny` ne s'annule pas |
| `default` | Lectures sans demander, le reste demande |
| `acceptEdits` | Édite le dossier sans demander, tu relis le diff |
| `plan` | Outils d'édition bloqués, l'accord sur le plan change de mode |
| `auto` | Un classifieur juge, `allow` larges mis de côté, rien de garanti |
| `dontAsk` | Refuse tout ce qui demanderait, liste `allow` obligatoire |
| `bypassPermissions` | Tout passe sauf `deny`, `ask` et hooks. Isolation obligatoire |
| Mode de départ | Option, puis `defaultMode`, puis valeur d'origine. Écris-le |
| Sous-agent | Sans `tools`, il hérite des outils du parent |
| Hook, code 2 | Bloque, stderr expliqué à Claude |
| Hook, autre code non nul | Laisse passer, sauf `onFailure: "block"` |
| Hook `allow` | Ne lève ni `deny` ni `ask` |
| `--tools` et `--allowedTools` | Outils intégrés disponibles, et outils pré-approuvés |
| `claude -p` | Hooks et MCP du dépôt actifs, `allow` du dépôt ignorés |
| Règle Bash | Lit la commande écrite, pas ce qu'un script lance |
| Sandbox | Couche système autour de Bash, à activer ; la vraie frontière est un conteneur ou une VM |

**Le réflexe** : « garantir » appelle une règle, un hook, une sandbox ou un droit retiré. « Orienter » appelle `CLAUDE.md` ou une Skill.
