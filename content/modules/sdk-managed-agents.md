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
- L'**Agent SDK** est Claude Code sous forme de bibliothèque. Tu profites de ses outils, ses permissions, ses hooks et ses sessions, mais c'est toi qui héberges le processus.
- Dans le SDK, `allowedTools` **pré-approuve**, `tools` **restreint**. Les confondre est une erreur fréquente.
- **Managed Agents**, dans sa forme courante, fait tourner la boucle chez Anthropic. Il sépare la configuration versionnée (**agent**), la sandbox (**environment**) et l'exécution (**session**). Tu échanges avec lui des événements (**events**).
- Le service hébergé est en **bêta**, n'existe pas sur toutes les plateformes cloud et garde un état côté serveur, ce qui compte pour la conformité.

## Quatre niveaux, une seule question : qui fait tourner la boucle

Prenons un besoin concret : lire un ticket, chercher dans les logs, proposer un correctif. Le modèle appellera plusieurs outils. Quelqu'un doit exécuter chaque appel, renvoyer le résultat et recommencer. C'est le rôle du **runtime**. Tu as quatre choix, et Managed Agents existe sous trois formes.

Un runtime a trois responsabilités : faire tourner la boucle, exécuter les outils et garder l'historique. Voici qui les porte dans chaque cas. En gras, ce qui tourne chez Anthropic.

| Runtime | Boucle | Outils | Historique |
|---|---|---|---|
| Boucle sur la Messages API | ton code | ton code | ta base |
| Tool Runner | SDK client, dans ton processus | tes fonctions | la mémoire du processus |
| Agent SDK | harness, dans tes pods | shell et fichiers, chez toi | le disque du pod |
| Managed Agents, serveur auto-hébergé | ton serveur | tes workers | ta base PostgreSQL |
| Managed Agents hébergé, environnement `self_hosted` | **Anthropic** | tes machines | **Anthropic** |
| Managed Agents hébergé, environnement `cloud` | **Anthropic** | **Anthropic**, en conteneur | **Anthropic** |

L'appel au modèle part toujours. Avec Managed Agents hébergé, la recherche web, la lecture d'URL et les connexions aux serveurs MCP partent aussi d'Anthropic, même en `self_hosted`.

Le choix dépend aussi des outils fournis et de la façon de faire valider un appel par un humain. Managed Agents fournit un conteneur par session, pour le shell et les fichiers. Dans les trois autres cas, c'est à toi d'isoler les commandes que tu exécutes.

| Runtime | Outils fournis | Validation humaine | Quand le choisir |
|---|---|---|---|
| Boucle sur la Messages API | Recherche web, lecture d'URL et code, exécutés par Anthropic selon la plateforme. Bash, éditeur de texte et mémoire, à exécuter toi-même | Où tu veux dans ta boucle | Tu veux contrôler chaque appel au modèle |
| Tool Runner | Les mêmes | Dans la fonction de l'outil | Tu as quelques fonctions métier |
| Agent SDK | Shell, fichiers, web, sous-agents | Avec `canUseTool`, des hooks ou des règles | L'agent manipule des fichiers et un shell chez toi |
| Managed Agents | Shell, fichiers, web | Avec l'événement `user.tool_confirmation` | La tâche est longue, et tu ne veux pas gérer d'infrastructure |

```flow
title: Prendre le runtime le plus simple qui suffit
dir: TB
node q0 "Le travail est-il\nune suite d'étapes connue ?" plain
node wf "Workflow en code\nappels Messages API" ok
node q1 "Faut-il un shell\net des fichiers ?" plain
node tr "Tool Runner\nou boucle manuelle" ok
node q2 "Boucle et historique chez Anthropic\nautorisés et disponibles ?" plain
node ma "Managed Agents" claude
node sdk "Agent SDK\ndans tes conteneurs" code
q0 -> wf "oui"
q0 -> q1 "non"
q1 -> tr "non"
q1 -> q2 "oui"
q2 -> ma "oui"
q2 -> sdk "non"
```

**Tool Runner ou boucle manuelle.** Le Tool Runner appelle tes fonctions et renvoie leurs résultats jusqu'à la réponse finale. Dès qu'un humain doit valider des appels, la documentation conseille d'écrire la boucle toi-même. Le module [tool use](#/m/tool-use) montre cette boucle. Si tu gardes le Tool Runner, mets le contrôle **dans la fonction** : sans accord, elle rend *user declined* au lieu d'agir. Cela marche dans tous les SDK. En TypeScript, C#, PHP, Java et Ruby, tu peux aussi refuser depuis la boucle, en ajoutant toi-même le `tool_result`. En Python et en Go, ce refus n'empêche pas la fonction de s'exécuter.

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
    // un success sans structured_output est un échec
    if (m.subtype === "success" && !m.is_error && m.structured_output)
      enregistrer(m.session_id, m.structured_output);
    else alerter(m.subtype, m.is_error);   // error_max_turns, error_max_budget_usd, …
  }
}
```

`query()` renvoie un flux de messages. Un message de type `result` clôt la boucle, mais quelques événements système peuvent le suivre : lis le flux jusqu'au bout. Son `subtype` distingue une réussite d'un arrêt par limite de tours, par budget, par erreur d'exécution, ou par échec répété du schéma de sortie. Vérifie aussi `is_error` : quand l'API est injoignable ou refuse la requête, `subtype` vaut encore `success` et seul `is_error` passe à `true`. Un service qui ignore l'un de ces champs prend une panne pour un résultat. Lis enfin `stop_reason` : `max_tokens` signale une réponse coupée, `refusal` un refus du modèle. Après un `result` en erreur, la boucle `for await` lève aussi une exception : entoure-la d'un `try`.

### Les options qui piègent

| Option | Ce qu'on croit | Ce qu'elle fait |
|---|---|---|
| `allowedTools` | Elle limite l'agent à ces outils | Elle les approuve d'avance, et les autres restent disponibles |
| `tools` | C'est un synonyme de la précédente | Elle fixe les outils intégrés disponibles. `[]` les retire tous |
| `disallowedTools` | Elle refuse l'appel | Avec un nom, comme `Bash`, elle retire l'outil du contexte. Avec un motif, comme `Bash(rm *)`, elle refuse seulement ces appels |
| `settingSources` absent | Aucun fichier n'est chargé | **Tous** le sont : utilisateur, projet et local, hooks compris |
| `env` | Elle s'ajoute à l'environnement | En TypeScript, elle **remplace** tout l'environnement du processus. En Python, elle s'y ajoute |
| `systemPrompt` | Elle s'ajoute au prompt de Claude Code | Un texte le remplace, et sans l'option tu n'as qu'un prompt minimal. Pour ajouter : `preset: "claude_code"` et `append` |
| `permissionMode` absent | Le mode le plus prudent | Le `defaultMode` d'un fichier chargé, sinon `default`. Écris donc le mode |

`settingSources` est la plus dangereuse à oublier. Un service multi-tenant qui l'omet charge le `.claude/settings.json` du dépôt analysé, avec ses hooks. Du code du client s'exécute alors dans ton service. Avec `settingSources: []`, ces fichiers ne sont plus lus. D'autres entrées passent quand même : la politique gérée de l'organisation, la configuration globale `~/.claude.json`, l'auto memory, qu'on coupe avec `CLAUDE_CODE_DISABLE_AUTO_MEMORY=1`, et, avec une connexion claude.ai, ses connecteurs MCP, qu'on coupe avec `strictMcpConfig: true`. Dans un hôte partagé, donne aussi à chaque tenant son `CLAUDE_CONFIG_DIR` et son `cwd`. À l'inverse, si tu veux le `CLAUDE.md` du projet, il faut inclure `"project"`.

`Grep` et `Glob` ont une autre particularité. Sous macOS, Linux et WSL, ils sont absents par défaut : Claude cherche avec `grep` et `find` dans `Bash`. Ils reviennent si tu les nommes dans `tools` ou `allowedTools`.

### Permissions et hooks dans le SDK

L'ordre est celui de [Claude Code](#/m/claude-code-bases). Les [six modes](#/m/claude-code-bases) sont les mêmes aussi, à une différence près : là où le terminal afficherait une demande, le SDK appelle ta fonction `canUseTool`.

```flow
title: Le chemin d'un appel, et l'option qui agit à chaque étape
caption: Le hook voit chaque appel. canUseTool ne voit que ce qui n'a pas été tranché avant lui.
dir: TB
node t "L'outil est-il\ndans tools ?" code
node n1 "Absent\nClaude ne le voit pas" danger
node h "Refusé par le hook PreToolUse\nou par une règle deny ?" code
node n2 "Refusé" danger
node d "Une règle ask\ncorrespond-elle ?" plain
node c1 "canUseTool\nta fonction décide" human
node m "Approuvé par permissionMode\nou par allowedTools ?" plain
node ok "Exécuté" ok
node c2 "canUseTool\nou refus en dontAsk" human
t -> n1 "non"
t -> h "oui"
h -> n2 "oui"
h -> d "non"
d -> c1 "oui"
d -> m "non"
m -> ok "oui"
m -> c2 "non"
```

`canUseTool` n'est donc **pas** un journal de tous les appels : un outil pré-approuvé n'y passe jamais. Pour tout voir, utilise un hook `PreToolUse` sans `matcher`. L'exemple suivant, avec `matcher: "Bash"`, ne journalise que les commandes shell. Si tu n'as pas défini `canUseTool`, un appel qui demanderait une approbation est refusé.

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
| Continuer la plus récente du dossier | `continue: true`, à éviter sur un hôte partagé |
| Essayer une variante sans toucher à l'original | `resume` et `forkSession: true` |
| Reprendre à un point donné | `resumeSessionAt` |
| Survivre à la perte du pod | `sessionStore`, qui copie la session vers un stockage externe (interface alpha) |
| Ne rien écrire sur le disque | `persistSession: false`, qui interdit toute reprise |

Une session contient la **conversation**, pas les fichiers. Reprendre une session sur un autre nœud sans le répertoire de travail donne un agent qui se souvient d'avoir modifié un fichier qui n'existe plus. Le module [exécution durable](#/m/execution-durable) traite ce cas.

Un **fork** a la même limite : `forkSession` duplique la conversation, pas les fichiers. Trois forks lancés dans le même dossier s'écrasent les uns les autres. Pour comparer trois pistes depuis un même point, fais trois forks **et** trois copies du répertoire, par exemple trois worktrees. La session d'origine reste intacte.

### Héberger

Le SDK lance Claude Code en sous-processus, **un par session**. Tout le dimensionnement en découle.

| Question | Conséquence |
|---|---|
| Combien de sessions par hôte ? | La mémoire décide. Point de départ de la doc : 1 Gio de RAM, 5 Gio de disque et 1 CPU par agent, à mesurer sur tes sessions réelles |
| Que devient l'état ? | Il vit sur le disque local et disparaît avec le conteneur : `sessionStore` pour la conversation, un volume pour les fichiers |
| Qui arrête une session trop longue ? | Personne par défaut : fixe `maxTurns` et ton propre délai |
| Comment isoler les clients ? | Un conteneur par client, sans secret de production monté |
| Comment réduire l'attente du premier message ? | En TypeScript, `startup()` prépare le processus d'avance |

En Kubernetes, cela donne un pod ou un Job par session, un volume pour le travail et une NetworkPolicy qui n'ouvre que l'API et les dépendances. L'option `sandbox` isole en plus les commandes Bash, sans remplacer le conteneur. Une fonction serverless limitée à 30 secondes convient mal.

## Managed Agents

Avec Managed Agents, tu n'héberges plus la boucle. Tu décris un agent, Anthropic l'exécute, et tu échanges des événements. Cette section décrit le service hébergé. La variante où tu héberges le serveur vient à la fin.

```flow
title: Managed Agents : ce qui vit chez Anthropic, ce qui peut vivre chez toi
caption: Le conteneur exécute le shell et les fichiers. Il ne voit jamais le secret du vault, ajouté seulement à la sortie.
dir: TB
node app "Ton application" code
group anth "Anthropic" claude
node mem "Memory store" data
node ses "Session\nboucle, historique,\nagent en version 7" claude
node vau "Vault" data
end
node env "Environment\nconteneur cloud ou self_hosted" code
node ext "Web, serveurs MCP" ext
app <-> ses "events"
mem --> env "monté en fichiers"
ses <-> env "shell, fichiers"
ses -> ext "requêtes"
vau --> ext "secret ajouté"
```

- **Agent** : il réunit le modèle, le system prompt, les outils, les serveurs MCP et les Skills. Il se crée **une fois**, comme un Deployment. Chaque modification crée une version immuable, et une session garde la version avec laquelle elle a démarré. Tu peux donc fixer une version, en comparer deux, ou faire un rollback.
- **Environment** : le modèle de conteneur, `cloud` ou `self_hosted`. En `cloud`, le réseau est `unrestricted` ou `limited` (refus par défaut et liste d'hôtes).
- **Session** : une exécution, avec son historique. Statuts : `running`, `idle`, `rescheduling`, `terminated`.
- **Events** : tu envoies `user.message`, tu reçois `agent.message`, `agent.tool_use`, `session.status_idle`.

::: trap `agents.create()` dans le chemin de requête
C'est l'erreur à éviter en premier (*anti-pattern*). Les agents inutilisés s'accumulent, chaque requête attend une création, et le versionnement ne sert plus à rien. Crée l'agent au déploiement, range son identifiant dans la configuration, et n'appelle que `sessions.create()` dans le code applicatif.
:::

### Suivre une session sans se bloquer

```seq
title: Le premier idle attend ta réponse, le second clôt le tour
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

`status_idle` ne veut pas dire « fini ». Un client qui quitte au premier `idle` abandonne une session bloquée. Devant un agent arrêté, pose deux questions : attend-il quelque chose, et peut-on le reprendre ?

| État | Ce que cela veut dire | Que faire |
|---|---|---|
| `idle`, `requires_action` | Un appel attend ton accord, ou le résultat d'un outil personnalisé. Il vient parfois d'un sous-agent | Réponds à chaque appel listé dans `stop_reason` |
| `idle`, `end_turn` | Le tour est fini, ou tu l'as interrompu | Envoie un `user.message` s'il reste du travail |
| `idle`, `budget_reached` | Le plafond de la session est atteint. L'historique et le conteneur sont gardés | Relève le plafond ou retire-le, et la session repart seule. Un `user.message` serait refusé |
| `idle`, `retries_exhausted` | Le tour a échoué sur une erreur | Lis `session.error`, corrige la cause, puis envoie un message |
| `rescheduling` | Une erreur passagère | Rien : la nouvelle tentative est automatique |
| `terminated` | Une erreur irrécupérable, ou une session archivée | C'est **définitif** : ouvre une nouvelle session |
| Agent SDK, `error_max_turns` ou `error_max_budget_usd` | L'exécution a atteint ta limite. La conversation est gardée | Rappelle `query()` avec `resume` et une limite plus haute |

Une session qui a fini son travail est donc `idle`, pas `terminated`. Tant qu'un sous-agent travaille, elle reste `running`.

Avant de relever une limite, lis les derniers tours : un agent qui tourne en rond brûlera aussi la nouvelle. Le plafond d'une session Managed Agents se compare au coût total déjà consommé. Une session arrêtée à 20,30 $ sur 20 $ ne repart pas avec 20,25 $, mais repart avec 30 $. Dans l'Agent SDK, `maxBudgetUsd` ne compte que l'appel en cours : additionne toi-même les reprises.

Le flux SSE **ne rejoue rien**. Après une coupure, ouvre un nouveau flux, relis l'historique avec `events.list()`, puis dédoublonne par identifiant d'événement.

### Permissions et secrets

Chaque outil porte une **permission policy** : `always_allow`, `always_ask` ou `auto` (le serveur évalue l'appel et l'exécute, le refuse ou te le soumet). La politique par défaut dépend de l'outil : `always_allow` pour les outils intégrés et tes outils personnalisés, `always_ask` pour les outils MCP. Sans réglage, `bash` s'exécute donc sans te demander. La doc conseille `auto` pour la plupart des outils. Sur Amazon Bedrock, ces valeurs par défaut sont différentes : écris donc toi-même la politique de chaque outil sensible.

Les **vaults** gardent les identifiants hors de la sandbox. Le token d'un serveur MCP n'entre pas dans le conteneur : Anthropic se connecte au serveur et ajoute le token à ce moment-là. Pour une clé d'API classique, le conteneur ne voit qu'un marqueur, remplacé à la sortie et seulement vers les hôtes autorisés. L'agent injector de HashiCorp Vault dépose le secret dans le pod. Ici, le secret reste dans le proxy de sortie, comme avec une egress gateway qui ajoute l'en-tête d'authentification. Même une **prompt injection** réussie (un texte lu par l'agent qui lui dicte des ordres) ne lit pas la clé. Elle peut en revanche s'en servir vers ces hôtes : garde la liste courte. Limite à retenir : la substitution des variables d'environnement n'existe pas en `self_hosted`, puisque la sortie réseau est alors la tienne.

### Outcomes, mémoire, agents multiples, planification

| Capacité | Ce que c'est | À retenir |
|---|---|---|
| **Outcome** | Une tâche avec une **rubric**, sa grille de critères. Un **grader** séparé note, puis l'agent corrige | Écris des critères vérifiables un par un. Le cycle tourne 3 fois par défaut, 20 au plus |
| **Memory store** | Des documents montés dans `/mnt/memory/` et conservés entre sessions, avec leurs versions | Il s'attache à la création de la session. Mets une référence partagée en `read_only`, et n'y range aucun secret |
| **Multiagent** | Un coordinateur délègue à des agents déclarés, qui ont chacun leur contexte | Ils partagent le **même système de fichiers** |
| **Scheduled deployment** | Un cron qui crée une session à chaque déclenchement | Un déclenchement manqué pendant une pause n'est pas rattrapé |
| **Session budget** | Un plafond en dollars, fixé à la création de la session ou dans le scheduled deployment | Au plafond, la session se met en pause et peut reprendre |

Une exécution planifiée n'a personne devant elle. Si un outil est en `always_ask`, la session attend sans fin. Trois solutions courantes : un webhook qui déclenche la réponse, `always_allow` si l'outil est sans danger, ou le retrait de l'outil. Voir [agents sans surveillance](#/m/sans-surveillance).

### Limites et statut

Managed Agents est en bêta : l'interface peut changer, et le SDK ajoute l'en-tête requis. Il est offert sur l'API Claude, sur Claude Platform on AWS, sur l'offre Google Cloud gérée par Anthropic et sur Amazon Bedrock. Sur Bedrock, AWS opère le service : les outils tournent dans une sandbox de **ton** compte AWS ou sur tes machines, les serveurs MCP passent par une gateway AWS, et la mémoire par des outils au lieu d'un dossier. Il y manque la recherche web intégrée, les vaults, les outcomes, les budgets, la planification et les webhooks. Fin 2026, il n'existe ni sur Vertex AI (renommé Gemini platform) ni sur Microsoft Foundry. L'historique vit côté serveur jusqu'à ce que tu l'effaces : ce service n'est éligible ni au zero data retention, ni à la couverture HIPAA.

**Héberger le serveur soi-même.** Une autre distribution te laisse exécuter le serveur Managed Agents, sa base PostgreSQL et ses workers dans ton infrastructure, avec l'inférence de ton choix : API Claude, Bedrock, Vertex AI, Foundry ou ta gateway. L'API et ses objets restent les mêmes. L'historique vit chez toi, et l'astreinte aussi. Fin 2026, l'accès se demande à Anthropic. Ne confonds pas avec l'environnement `self_hosted`, qui ne déplace que les outils. Le module [surfaces et runtimes](#/m/surfaces-runtimes) compare ces formes sous contrainte.

::: case Un assistant d'analyse de dépôts pour 300 clients
**Situation.** Une plateforme lance un agent sur le dépôt Git de chaque client. La première version utilise l'Agent SDK dans un seul conteneur, avec `allowedTools: ["Read","Grep"]` et sans `settingSources`. Un audit constate que l'agent a exécuté un script et que des transcriptions de deux clients sont dans le même dossier.

**Ce qu'on élimine.** Renforcer le system prompt (« n'exécute rien ») ne retire aucune capacité. Remplacer `allowedTools` par une liste plus courte ne change rien non plus, puisque cette option ne restreint pas.

**Les deux causes.** Les hooks du dépôt client ont été chargés faute de `settingSources: []`, et l'un d'eux a lancé le script. `Bash` restait aussi disponible faute de `tools` : seule l'absence d'approbation l'empêchait d'agir.

**Décision.** Fixer `tools: ["Read","Grep","Glob"]` et `settingSources: []`, puis isoler chaque client dans son propre conteneur avec son propre répertoire de sessions. L'équipe évalue aussi Managed Agents : un conteneur par session, une session par client, un vault par client. C'est moins de code à maintenir, mais certains clients imposent que leur code ne quitte pas leur cloud. Pour eux, l'équipe garde l'Agent SDK.

**Ce qu'on n'a pas fait.** Réécrire une boucle sur la Messages API. Cela aurait donné le même contrôle, au prix de tout ce que le harness fournit déjà : édition de fichiers, compaction, sessions, permissions.
:::

## Pièges d'examen

- **« L'Agent SDK tourne chez Anthropic »** est faux. Seuls les appels au modèle partent. La boucle et les outils s'exécutent chez toi.
- **« Avec une sandbox `self_hosted`, tout reste chez nous »** est faux. Les outils shell et fichiers s'exécutent chez toi, mais la boucle, l'historique et les résultats d'outils passent par Anthropic. La recherche web et les connexions MCP en partent.
- **« Tout nouvel agent doit commencer par Managed Agents »** oublie la plateforme et la conformité. Vérifie d'abord si le service y est disponible.
- **« Modifier l'agent corrige les sessions en cours »** est faux. Elles gardent leur version. Sur une session `idle`, tu peux seulement changer les outils et les serveurs MCP.
- **« Limite atteinte, il faut tout relancer »** est faux. Une limite de tours ou de budget se relève et se reprend. Seul `terminated` impose une nouvelle session.
- **« `canUseTool` audite tous les appels »** est faux. Il ne reçoit que ce qui n'a pas été tranché avant.
- **« `subtype` vaut `success`, donc c'est bon »** est faux. Lis aussi `is_error`.
- **« Le session budget est comme un `max_tokens` »** est faux. C'est un plafond en dollars sur toute la session, vérifié avant chaque requête au modèle.

## Fiche de révision

| À savoir | Règle |
|---|---|
| Tool Runner | La boucle tourne dans ton processus. Une validation humaine se place dans la fonction, ou dans une boucle manuelle |
| Agent SDK | C'est Claude Code en bibliothèque, et tu l'héberges |
| Restreindre les outils | `tools` ou `disallowedTools` |
| Pré-approuver des outils | `allowedTools` |
| Ignorer les settings du dépôt | `settingSources: []` |
| Fin de `query()` | Dans le message `result`, lis `subtype` **et** `is_error` |
| Ordre de décision | `tools`, hook, `deny`, `ask`, mode ou `allowedTools`, `canUseTool` |
| Reprise | `resume` continue la session, `forkSession` en crée une variante |
| Objets Managed Agents | L'agent se crée une fois, la session à chaque exécution. S'y ajoutent l'environment et les events |
| Agent modifié | Il reçoit une nouvelle version, et les sessions en cours gardent la leur |
| Politiques par défaut | `always_allow` pour les outils intégrés et personnalisés, `always_ask` pour les outils MCP |
| Statut `idle` | Lis `stop_reason` avant de conclure |
| Agent arrêté | Attente : réponds. Limite atteinte : relève-la et reprends. `terminated` : nouvelle session |
| Coupure du flux | Le flux ne rejoue rien : appelle `events.list()`, puis dédoublonne |
| Secrets | Ils vont dans un vault, jamais dans le prompt ni dans la mémoire |
| Statut du service hébergé | Il est en bêta, garde l'historique côté serveur, et n'existe ni sur Vertex AI ni sur Foundry |
| `self_hosted` ou serveur auto-hébergé | Le premier déplace les outils shell, fichiers et personnalisés, le second tout le service |

**Le réflexe** : demande-toi où tourne la boucle, où tournent les outils et où est gardé l'historique. Ces trois réponses éliminent en général deux options sur quatre.
