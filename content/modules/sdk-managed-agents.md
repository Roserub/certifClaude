---
id: sdk-managed-agents
title: Agent SDK et Managed Agents
summary: Quatre façons de faire tourner une boucle d'agent, selon qui l'exécute, où tournent les outils et qui garde l'état.
minutes: 40
objectives: [A1.6, A7.2]
sources:
  - title: Agent SDK overview (Claude Code Docs)
    url: https://code.claude.com/docs/en/agent-sdk/overview.md
  - title: Agent SDK reference, TypeScript (Claude Code Docs)
    url: https://code.claude.com/docs/en/agent-sdk/typescript.md
  - title: Paquet @anthropic-ai/claude-agent-sdk 0.3.358, types et exécutable (npm)
    url: https://www.npmjs.com/package/@anthropic-ai/claude-agent-sdk
  - title: Hosting the Agent SDK (Claude Code Docs)
    url: https://code.claude.com/docs/en/agent-sdk/hosting.md
  - title: Run Claude Code programmatically (Claude Code Docs)
    url: https://code.claude.com/docs/en/headless.md
  - title: Permission policies, Managed Agents (Claude Docs)
    url: https://platform.claude.com/docs/en/managed-agents/permission-policies.md
  - title: Self-hosted Claude Managed Agents (Claude Docs)
    url: https://platform.claude.com/docs/en/managed-agents/self-hosted.md
---

## En une minute

- Une boucle d'agent a trois propriétaires possibles : **ton code** (Messages API, Tool Runner), **un harness que tu héberges** (Agent SDK) ou **Anthropic** (Managed Agents).
- L'**Agent SDK** est Claude Code sous forme de bibliothèque. Tu reçois ses outils, ses permissions, ses hooks et ses sessions, et tu héberges le processus.
- Dans le SDK, `allowedTools` **pré-approuve**, `tools` **restreint**. C'est l'erreur de configuration la plus courante.
- **Managed Agents**, dans sa forme courante, fait tourner la boucle chez Anthropic. Il sépare la configuration (**agent**, versionnée), la sandbox (**environment**) et l'exécution (**session**), et te parle par **events**.
- Le service hébergé est en **bêta**, n'existe pas sur toutes les plateformes cloud et garde un état côté serveur, ce qui compte pour la conformité.

## Quatre niveaux, une seule question : qui fait tourner la boucle

Prenons un besoin concret : lire un ticket, chercher dans les logs, proposer un correctif. Le modèle appellera plusieurs outils. Quelqu'un doit exécuter chaque appel, renvoyer le résultat et recommencer. Ce quelqu'un est le **runtime**.

```stack
title: Trois responsabilités, six façons de les répartir
caption: Les cases « Anthropic » tournent chez Anthropic, toutes les autres dans ton infrastructure. L'appel au modèle, lui, part toujours. La recherche web, la lecture d'URL et les connexions aux serveurs MCP partent d'Anthropic, même avec un environnement self_hosted.
row "Boucle écrite sur la Messages API"
seg "Ton code" 10 code "boucle"
seg "Ton code" 10 code "outils"
seg "Ta base" 10 code "historique"
row "Tool Runner"
seg "SDK client" 10 code "boucle, dans ton processus"
seg "Tes fonctions" 10 code "outils"
seg "Ta mémoire" 10 code "historique"
row "Agent SDK"
seg "Harness" 10 code "boucle, dans tes pods"
seg "Outils fournis" 10 code "shell et fichiers, chez toi"
seg "Disque du pod" 10 code "historique"
row "Managed Agents, serveur auto-hébergé"
seg "Serveur chez toi" 10 code "boucle"
seg "Tes workers" 10 code "outils"
seg "Ta base PostgreSQL" 10 code "historique"
row "Managed Agents hébergé, environnement self_hosted"
seg "Anthropic" 10 claude "boucle"
seg "Tes machines" 10 code "outils shell, fichiers et personnalisés"
seg "Anthropic" 10 claude "historique"
row "Managed Agents hébergé, environnement cloud"
seg "Anthropic" 10 claude "boucle"
seg "Anthropic" 10 claude "outils, en conteneur"
seg "Anthropic" 10 claude "historique"
```

| | Boucle Messages API | Tool Runner | Agent SDK | Managed Agents |
|---|---|---|---|---|
| Outils fournis | Exécutés par Anthropic : recherche web, lecture d'URL, exécution de code. À exécuter toi-même : schémas bash, éditeur de texte, mémoire | Les mêmes | Bash, Read, Write, Edit, web, sous-agents | Bash, fichiers, web |
| Sandbox | À construire | À construire | À construire (conteneur, VM) | Fournie, ou la tienne |
| Validation humaine | Où tu veux | Dans la fonction de l'outil, ou passer à la boucle manuelle | `canUseTool`, hooks, règles | Événement `user.tool_confirmation` |
| Quand | Contrôle total, transport particulier | Quelques fonctions métier | Agent qui manipule fichiers et shell chez toi | Longues tâches asynchrones sans infra à gérer |

```flow
title: Prendre le runtime le plus simple qui suffit
dir: TB
node q0 "Le travail est-il\nune suite d'étapes connue ?" plain
node wf "Workflow en code\nappels Messages API" ok
node q1 "Faut-il un shell\net des fichiers ?" plain
node tr "Tool Runner\nou boucle manuelle" ok
node q2 "Boucle et état chez Anthropic\nautorisés et disponibles ?" plain
node ma "Managed Agents" claude
node sdk "Agent SDK\ndans tes conteneurs" code
q0 -> wf "oui"
q0 -> q1 "non"
q1 -> tr "non"
q1 -> q2 "oui"
q2 -> ma "oui"
q2 -> sdk "non"
```

**Tool Runner ou boucle manuelle.** Le Tool Runner appelle tes fonctions et renvoie leurs résultats jusqu'à la réponse finale. Dès qu'un humain doit valider des appels, la documentation conseille d'écrire la boucle toi-même. Le module [tool use](#/m/tool-use) montre cette boucle. Si tu gardes le Tool Runner, mets le contrôle **dans la fonction** (« si non approuvé, retourner *user declined* ») : cela marche dans tous les SDK. En TypeScript, C#, PHP, Java et Ruby, tu peux aussi refuser depuis la boucle, en ajoutant toi-même le `tool_result`. En Python et en Go, la fonction s'exécute quand même.

**Agent SDK ou `claude -p`.** C'est le même moteur. `claude -p` suffit dans un pipeline. Le SDK sert quand un programme doit réagir en cours de route : approuver un appel, changer de mode, afficher la progression.

## L'Agent SDK

```ts
import { query } from "@anthropic-ai/claude-agent-sdk";

for await (const m of query({
  prompt: "Trouve la cause des 502 dans ./logs et propose un correctif",
  options: {
    model: "claude-opus-5-6",
    cwd: "/work/ticket-4812",
    tools: ["Read", "Grep", "Glob", "Bash"],              // ce qui EXISTE
    allowedTools: ["Read", "Grep", "Glob"],               // ce qui passe sans demander
    permissionMode: "default",
    canUseTool: async (name, input) =>                    // ce qui demande un accord arrive ici
      (await demanderApprobation(name, input))
        ? { behavior: "allow" }
        : { behavior: "deny", message: "Refusé par l'astreinte" },
    settingSources: [],                                   // n'hérite d'aucun fichier local
    maxTurns: 40,
    maxBudgetUsd: 3,
    outputFormat: { type: "json_schema", schema: SCHEMA_DIAGNOSTIC },
  },
})) {
  if (m.type === "result") {
    if (m.subtype === "success" && !m.is_error)
      enregistrer(m.session_id, m.structured_output);
    else alerter(m.subtype, m.is_error);   // error_max_turns, error_max_budget_usd, …
  }
}
```

`query()` renvoie un flux de messages. Le dernier est de type `result`. Son `subtype` distingue une réussite d'un arrêt par limite de tours, par budget, par erreur d'exécution, ou par échec répété du schéma de sortie. Vérifie aussi `is_error` : quand l'API est injoignable ou refuse la requête, `subtype` vaut encore `success` et seul `is_error` passe à `true`. Un service qui ignore ces deux champs prend une panne pour un résultat. Après un `result` en erreur, la boucle `for await` lève aussi une exception : entoure-la d'un `try`.

### Les options qui piègent

| Option | Ce qu'on croit | Ce qu'elle fait |
|---|---|---|
| `allowedTools` | Limite l'agent à ces outils | Les approuve d'avance, les autres restent disponibles |
| `tools` | Synonyme de la précédente | Fixe l'ensemble des outils intégrés disponibles, `[]` les retire tous |
| `disallowedTools` | Refuse l'appel | Avec un nom, comme `Bash`, retire l'outil du contexte. Avec un motif, comme `Bash(rm *)`, refuse seulement ces appels |
| `settingSources` absent | Aucun fichier chargé | **Tous** chargés : utilisateur, projet, local, hooks compris |
| `env` | S'ajoute à l'environnement | En TypeScript, **remplace** tout l'environnement du processus. En Python, s'y ajoute |
| `systemPrompt` | S'ajoute au prompt de Claude Code | Un texte le remplace, et sans l'option tu n'as qu'un prompt minimal. Pour ajouter : `preset: "claude_code"` et `append` |
| `permissionMode` absent | Le mode le plus prudent | Le `defaultMode` d'un fichier chargé, sinon `default` : écris-le |

`settingSources` mérite un arrêt. Un service multi-tenant qui l'oublie charge le `.claude/settings.json` du dépôt analysé, avec ses hooks. Du code du client s'exécute alors dans ton service. Avec `settingSources: []`, ces fichiers ne sont plus lus. D'autres entrées passent quand même : la politique gérée de l'organisation, la configuration globale `~/.claude.json`, et l'auto memory, qu'on coupe avec `CLAUDE_CODE_DISABLE_AUTO_MEMORY=1`. Dans un hôte partagé, donne aussi à chaque tenant son `CLAUDE_CONFIG_DIR` et son `cwd`. À l'inverse, si tu veux le `CLAUDE.md` du projet, il faut inclure `"project"`.

`Grep` et `Glob` surprennent aussi. Sous macOS, Linux et WSL, ils sont absents par défaut : Claude cherche avec `grep` et `find` dans `Bash`. Ils reviennent si tu les nommes dans `tools` ou `allowedTools`.

### Permissions et hooks dans le SDK

L'ordre est celui de [Claude Code](#/m/claude-code-bases). Les [six modes](#/m/claude-code-bases) sont les mêmes aussi, à une différence près : là où le terminal afficherait une demande, le SDK appelle ta fonction `canUseTool`.

```flow
title: Le chemin d'un appel, et l'option qui agit à chaque étape
caption: canUseTool est en bout de chaîne. Il ne voit pas ce qui a été tranché avant lui.
dir: TB
node t "tools\nl'outil existe-t-il ?" code
node h "Hook PreToolUse\nvoit chaque appel" code
node d "Règle deny,\npuis règle ask" plain
node m "allowedTools\nou permissionMode" plain
node c "canUseTool\nta fonction décide" human
node no "Refusé" danger
node ok "Exécuté" ok
t -> h "oui"
h -> d "laisse passer"
h -> no "deny"
d -> m "aucune"
d -> no "deny"
d -> c "ask"
m -> ok "approuvé"
m -> c "non tranché"
c -> ok "allow"
c -> no "deny"
```

`canUseTool` n'est donc **pas** un journal de tous les appels : un outil pré-approuvé n'y passe jamais. Pour tout voir, utilise un hook `PreToolUse`. Et si tu n'as pas défini `canUseTool`, un appel qui demanderait une approbation est refusé.

```ts
hooks: {
  PreToolUse: [{
    matcher: "Bash",
    onFailure: "block",              // hook en panne : l'appel est bloqué
    hooks: [async (input) => {
      if (input.hook_event_name !== "PreToolUse") return {};
      await audit(input.tool_use_id, input.tool_name, input.tool_input);
      return viseLaProd(input.tool_input)
        ? { hookSpecificOutput: { hookEventName: "PreToolUse",
              permissionDecision: "deny",
              permissionDecisionReason: "Lecture seule en production" } }
        : {};
    }],
  }],
}
```

Les **sous-agents** se déclarent dans `agents`, avec `description`, `prompt`, `tools`, `model`, `maxTurns`. Sans `tools`, un sous-agent hérite des outils du parent, `Bash` compris : c'est ce champ qui le restreint, pas son prompt. Les outils métier se créent avec `tool()` et `createSdkMcpServer()`, qui font tourner un serveur MCP dans ton processus.

### Sessions

Chaque exécution écrit une transcription JSONL sur le disque local, nettoyée après 30 jours par défaut. Tu la retrouves par son `session_id`.

| Besoin | Option |
|---|---|
| Continuer une conversation précise | `resume: sessionId` |
| Continuer la plus récente du dossier | `continue: true`, risqué sur un hôte partagé |
| Essayer une variante sans toucher à l'original | `resume` et `forkSession: true` |
| Reprendre à un point donné | `resumeSessionAt` |
| Survivre à la perte du pod | `sessionStore`, copie vers un stockage externe (interface alpha) |
| Ne rien écrire | `persistSession: false`, donc pas de reprise |

Une session contient la **conversation**, pas les fichiers. Reprendre une session sur un autre nœud sans le répertoire de travail donne un agent qui se souvient d'avoir modifié un fichier qui n'existe plus. Le module [exécution durable](#/m/execution-durable) traite ce cas.

Même chose pour un **fork** : `forkSession` duplique la conversation, pas les fichiers. Trois forks lancés dans le même dossier s'écrasent les uns les autres. Pour comparer trois pistes depuis un même point, fais trois forks **et** trois copies du répertoire, par exemple trois worktrees. La session d'origine reste intacte.

### Héberger

Le SDK lance Claude Code en sous-processus, **un par session**. Tout le dimensionnement en découle.

| Question | Conséquence |
|---|---|
| Combien de sessions par hôte ? | La mémoire décide. Point de départ de la doc : 1 Gio de RAM et 1 CPU par agent, à mesurer sur tes sessions réelles |
| Que devient l'état ? | Il vit sur le disque local et disparaît avec le conteneur : `sessionStore` pour la conversation, un volume pour les fichiers |
| Qui arrête une session trop longue ? | Personne par défaut : fixe `maxTurns` et ton propre délai |
| Comment isoler les clients ? | Un conteneur par client, sans secret de production monté |
| Comment réduire l'attente du premier message ? | `startup()` prépare le processus d'avance |

En Kubernetes, cela donne un pod ou un Job par session, un volume pour le travail et une NetworkPolicy qui n'ouvre que l'API et les dépendances. L'option `sandbox` isole en plus les commandes Bash, sans remplacer le conteneur. Une fonction serverless limitée à 30 secondes convient mal.

## Managed Agents

Ici, tu n'héberges plus la boucle. Tu décris un agent, Anthropic l'exécute, et tu échanges des événements. Cette section décrit le service hébergé. La variante où tu héberges le serveur vient à la fin.

```flow
title: Managed Agents : ce qui vit chez Anthropic, ce qui peut vivre chez toi
caption: La boucle tourne chez Anthropic. Le conteneur exécute les outils shell et fichiers. Le web et les serveurs MCP sont appelés depuis Anthropic.
dir: TB
node app "Ton application" code
group anth "Anthropic" claude
node ag "Agent, version 7\nmodèle, prompt, outils, skills" data
node ses "Session\nboucle, historique, events" claude
node vau "Vault\nidentifiants" data
node mem "Memory store\nmémoire entre sessions" data
end
node env "Environment\nconteneur cloud ou self_hosted" code
app <-> ses "events"
ag --> ses "configuration figée"
vau --> ses "injecté à la sortie"
mem --> ses "monté en fichiers"
ses <-> env "appels d'outils"
```

- **Agent** : modèle, system prompt, outils, serveurs MCP, skills. Il se crée **une fois**, comme un Deployment. Chaque modification crée une version immuable, et une session garde la version avec laquelle elle a démarré. Tu peux donc épingler une version, comparer, faire un rollback.
- **Environment** : le modèle de conteneur, `cloud` ou `self_hosted`. En `cloud`, le réseau est `unrestricted` ou `limited` (refus par défaut et liste d'hôtes).
- **Session** : une exécution, avec son historique. Statuts : `running`, `idle`, `rescheduling`, `terminated`.
- **Events** : tu envoies `user.message`, tu reçois `agent.message`, `agent.tool_use`, `session.status_idle`.

::: trap `agents.create()` dans le chemin de requête
C'est l'anti-modèle numéro un. On accumule des agents orphelins, on paie la latence de création et on perd le versionnement. L'agent se crée au déploiement, son identifiant se range en configuration, et le code applicatif n'appelle que `sessions.create()`.
:::

### Suivre une session sans se bloquer

```seq
title: Le premier idle attend ta réponse, seul le second termine
actor app "Ton client" code
actor ma "Managed Agents" claude
actor h "Astreinte" human
app -> ma "ouvre le flux, puis user.message"
ma --> app "agent.tool_use, permission : ask"
ma --> app "status_idle, requires_action"
app -> h "approuver la commande ?"
h --> app "oui"
app -> ma "user.tool_confirmation : allow"
ma --> app "agent.message"
ma --> app "status_idle, end_turn"
```

`status_idle` ne veut pas dire « fini ». Lis `stop_reason` : `requires_action` signifie que la session t'attend, `end_turn` qu'elle a terminé, `budget_reached` qu'elle est en pause sur son plafond, `retries_exhausted` qu'elle a échoué. Un client qui quitte au premier `idle` abandonne une session bloquée.

Le flux SSE **ne rejoue rien**. Après une coupure, ouvre un nouveau flux, relis l'historique avec `events.list()`, puis dédoublonne par identifiant d'événement.

### Permissions et secrets

Chaque outil porte une **permission policy** : `always_allow`, `always_ask` ou `auto` (le serveur évalue l'appel et l'exécute, le refuse ou te le soumet). Les défauts diffèrent : `always_allow` pour les outils intégrés et tes outils custom, `always_ask` pour les outils MCP. Un `bash` laissé au défaut s'exécute donc sans te demander. La doc conseille `auto` pour la plupart des outils. Ces défauts peuvent différer sur une autre plateforme, comme Bedrock : écris la politique de chaque outil sensible.

Les **vaults** gardent les identifiants hors de la sandbox. Le token d'un serveur MCP n'entre pas dans le conteneur : Anthropic se connecte au serveur et ajoute le token à ce moment-là. Pour une clé d'API classique, le conteneur ne voit qu'un marqueur, remplacé à la sortie et seulement vers les hôtes autorisés. Compare avec l'agent injector de Vault, qui dépose le secret dans le pod : ici, le secret reste dans le proxy de sortie, comme avec une egress gateway qui ajoute l'en-tête d'authentification. Même une **prompt injection** réussie (un texte lu par l'agent qui lui dicte des ordres) ne lit pas la clé. Elle peut en revanche s'en servir vers ces hôtes : garde la liste courte. Limite à retenir : la substitution des variables d'environnement n'existe pas en `self_hosted`, puisque la sortie réseau est alors la tienne.

### Outcomes, mémoire, multiagent, planification

| Capacité | Ce que c'est | À retenir |
|---|---|---|
| **Outcome** | Une tâche avec une **rubric**, sa grille de critères. Un **grader** séparé note, l'agent corrige | Critères vérifiables un par un. 3 itérations par défaut, 20 au plus |
| **Memory store** | Documents montés dans `/mnt/memory/`, conservés entre sessions, avec historique des versions | S'attache à la création de la session. `read_only` pour une référence partagée. Jamais de secret |
| **Multiagent** | Un coordinateur délègue à des agents déclarés. Contextes séparés, **système de fichiers partagé** | Pas d'isolation des fichiers entre agents |
| **Scheduled deployment** | Un cron qui crée une session à chaque déclenchement | Un déclenchement manqué pendant une pause n'est pas rattrapé |
| **Session budget** | Plafond en dollars, posé à la création | La session se met en pause, elle ne meurt pas |

Une exécution planifiée n'a personne devant elle. Si un outil est en `always_ask`, la session attend sans fin. Trois issues : un webhook qui déclenche la réponse, `always_allow` si l'outil est sans danger, ou le retrait de l'outil. Voir [agents sans surveillance](#/m/sans-surveillance).

### Limites et statut

Managed Agents est en bêta : l'interface peut changer, et le SDK ajoute l'en-tête requis. Il est offert sur l'API Claude, sur Claude Platform on AWS, sur l'offre Google Cloud gérée par Anthropic et sur Amazon Bedrock. Sur Bedrock, AWS opère le service : les outils tournent dans une sandbox de **ton** compte AWS ou sur tes machines, et il manque la recherche web intégrée, les vaults, les outcomes, les budgets, la planification et les webhooks. Fin 2026, il n'existe ni sur Vertex AI ni sur Microsoft Foundry. L'historique vit côté serveur jusqu'à ce que tu l'effaces : ce service n'est éligible ni au zero data retention, ni à la couverture HIPAA.

**Héberger le serveur soi-même.** Une autre distribution te laisse exécuter le serveur Managed Agents, sa base PostgreSQL et ses workers dans ton infrastructure, avec l'inférence de ton choix : API Claude, Bedrock, Vertex AI, Foundry ou ta gateway. Tu gardes l'API et ses objets, et tu récupères l'historique avec l'astreinte. Fin 2026, l'accès se demande à Anthropic. Ne confonds pas avec l'environnement `self_hosted`, qui ne déplace que les outils. Le module [surfaces et runtimes](#/m/surfaces-runtimes) compare ces formes sous contrainte.

::: case Un assistant d'analyse de dépôts pour 300 clients
**Situation.** Une plateforme lance un agent sur le dépôt Git de chaque client. Première version avec l'Agent SDK : un seul service, un seul conteneur, `allowedTools: ["Read","Grep"]`, `settingSources` non renseigné. Un audit constate que l'agent a exécuté un script et que des transcriptions de deux clients sont dans le même dossier.

**Ce qu'on élimine.** Renforcer le system prompt (« n'exécute rien ») ne retire aucune capacité. Remplacer `allowedTools` par une liste plus courte ne change rien non plus, puisque cette option ne restreint pas.

**Les deux causes.** Les hooks du dépôt client ont été chargés faute de `settingSources: []`, et l'un d'eux a lancé le script. `Bash` restait aussi disponible faute de `tools` : seul le refus d'approbation le retenait.

**Décision.** Fixer `tools: ["Read","Grep","Glob"]` et `settingSources: []`, puis isoler chaque client dans son propre conteneur avec son propre répertoire de sessions. L'équipe évalue aussi Managed Agents : un conteneur par session, une session par client, un vault par client. C'est moins de code à maintenir, mais certains clients imposent que leur code ne quitte pas leur cloud. Pour eux, le SDK auto-hébergé reste.

**Ce qu'on n'a pas fait.** Réécrire une boucle sur la Messages API. Cela aurait donné le même contrôle, au prix de tout ce que le harness fournit déjà : édition de fichiers, compaction, sessions, permissions.
:::

## Pièges d'examen

- **« L'Agent SDK tourne chez Anthropic »** est faux. Seuls les appels au modèle partent. La boucle et les outils s'exécutent chez toi.
- **« Avec une sandbox `self_hosted`, tout reste chez nous »** est faux. Les outils shell et fichiers s'exécutent chez toi, mais la boucle, l'historique et les résultats d'outils passent par Anthropic. La recherche web et les connexions MCP en partent.
- **« Tout nouvel agent doit commencer par Managed Agents »** oublie la plateforme et la conformité. Vérifie d'abord si le service y est disponible.
- **« Modifier l'agent corrige les sessions en cours »** est faux. Elles gardent leur version.
- **« `canUseTool` audite tous les appels »** est faux. Il ne reçoit que ce qui n'a pas été tranché avant.
- **« `subtype` vaut `success`, donc c'est bon »** : lis aussi `is_error`.
- **« Le session budget est comme un `max_tokens` »** : non, c'est un plafond en dollars sur toute la session, vérifié avant chaque requête au modèle.

## Fiche de révision

| À savoir | Règle |
|---|---|
| Tool Runner | Boucle dans ton processus. Pour une validation humaine : boucle manuelle, ou contrôle dans la fonction |
| Agent SDK | Claude Code en bibliothèque, hébergé par toi |
| Restreindre | `tools`, `disallowedTools` |
| Pré-approuver | `allowedTools` |
| Isoler des fichiers du dépôt | `settingSources: []` |
| Fin de `query()` | Message `result`, lire `subtype` **et** `is_error` |
| Ordre de décision | `tools`, hook, `deny`, `ask`, mode ou `allowedTools`, `canUseTool` |
| Reprise | `resume`, variante avec `forkSession` |
| Objets Managed Agents | Agent (une fois), environment, session (chaque exécution), events |
| Agent modifié | Nouvelle version, les sessions en cours ne bougent pas |
| Politiques par défaut | Outils intégrés `always_allow`, MCP `always_ask` |
| `idle` | Lire `stop_reason` avant de conclure |
| Coupure du flux | Pas de relecture : `events.list()` puis dédoublonner |
| Secrets | Vault, jamais dans le prompt ni en mémoire |
| Statut du service hébergé | Bêta, état côté serveur, pas sur Vertex AI ni Foundry |
| `self_hosted` ou serveur auto-hébergé | Le premier déplace les outils shell, fichiers et personnalisés, le second tout le service |

**Le réflexe** : demande-toi où tourne la boucle, où tournent les outils et où dort l'historique. Ces trois réponses éliminent en général deux options sur quatre.
