---
id: sdk-managed-agents
title: Agent SDK et Managed Agents
summary: Quatre façons de faire tourner une boucle d'agent, selon qui l'exécute, où tournent les outils et qui garde l'état.
intro: "Un agent, c'est Claude qui enchaîne des outils jusqu'au bout d'une tâche. Reste à décider qui héberge la boucle qui le fait tourner."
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
  - title: Track cost and usage, Agent SDK (Claude Code Docs)
    url: https://code.claude.com/docs/en/agent-sdk/cost-tracking.md
  - title: Session event stream, Managed Agents (Claude Docs)
    url: https://platform.claude.com/docs/en/managed-agents/events-and-streaming.md
  - title: Session budgets, Managed Agents (Claude Docs)
    url: https://platform.claude.com/docs/en/managed-agents/budgets.md
  - title: Claude Managed Agents on Amazon Bedrock (Claude Docs)
    url: https://platform.claude.com/docs/en/managed-agents/amazon-bedrock.md
  - title: Permission policies, Managed Agents (Claude Docs)
    url: https://platform.claude.com/docs/en/managed-agents/permission-policies.md
  - title: Self-hosted Claude Managed Agents (Claude Docs)
    url: https://platform.claude.com/docs/en/managed-agents/self-hosted.md
---

## En une minute

- Une boucle d'agent (*agentic loop*) peut tourner à trois endroits : dans **ton code** (Messages API, tool runner), dans **Claude Code que tu héberges** (Agent SDK) ou chez **Anthropic** (Managed Agents).
- L'**Agent SDK** est Claude Code sous forme de bibliothèque. Tu profites de son *harness* (ce qui entoure le modèle : outils, permissions, hooks, sessions), mais c'est toi qui héberges le processus.
- Dans l'Agent SDK, l'option `allowedTools` **pré-approuve** des outils, l'option `tools` les **restreint**. Les confondre est une erreur fréquente.
- **Managed Agents**, dans sa forme hébergée, fait tourner la boucle chez Anthropic. Il sépare la configuration versionnée (**agent**), la sandbox (**environment**) et l'exécution (**session**). Tu échanges des événements (**events**) avec ce service.
- Managed Agents hébergé est en **bêta**, n'existe pas sur toutes les plateformes cloud et garde l'historique côté serveur, ce qui compte pour la conformité.

## Quatre niveaux, une seule question : qui fait tourner la boucle

Prenons un besoin concret : lire un ticket, chercher dans les logs, proposer un correctif. Le modèle appellera plusieurs outils. Le **runtime** est le programme qui exécute chaque appel, renvoie le résultat et recommence. Tu as quatre choix. Le quatrième, Managed Agents, existe sous trois formes : Anthropic héberge tout, tes machines exécutent les outils, ou tu héberges le service entier.

Un runtime a trois responsabilités : faire tourner la boucle, exécuter les outils et garder l'historique. Dans le tableau, le gras signale ce qui tourne chez Anthropic. Sur Amazon Bedrock, c'est AWS qui opère Managed Agents, avec des différences décrites en fin de module.

| Runtime | Où tourne la boucle | Où s'exécutent les outils | Où est gardé l'historique |
|---|---|---|---|
| Boucle sur la Messages API | dans ton code | dans ton code | dans ta base |
| Tool runner (aide fournie par les SDK de l'API) | dans ton processus | dans tes fonctions | dans la mémoire du processus |
| Agent SDK | dans tes pods | dans tes pods | sur le disque du pod |
| Managed Agents, serveur auto-hébergé | sur ton serveur | sur tes workers | dans ta base PostgreSQL |
| Managed Agents hébergé, environnement `self_hosted` | **chez Anthropic** | sur tes machines | **chez Anthropic** |
| Managed Agents hébergé, environnement `cloud` | **chez Anthropic** | **chez Anthropic**, dans un conteneur | **chez Anthropic** |

Dans tous les cas, l'appel au modèle part chez un fournisseur : Anthropic ou une plateforme cloud. Avec Managed Agents hébergé, la recherche web, la lecture d'URL et les connexions aux MCP servers partent aussi des serveurs d'Anthropic, même en `self_hosted`.

Le choix dépend aussi des outils fournis et de la façon de faire valider un appel par un humain. Avec l'environnement `cloud`, chaque session a son propre conteneur, pour le shell et les fichiers. Ailleurs, tu isoles toi-même les commandes.

| Runtime | Outils fournis | Où un humain valide un appel | Quand le choisir |
|---|---|---|---|
| Boucle sur la Messages API | Certains tournent chez Anthropic, comme la recherche web, selon la plateforme. Pour d'autres, comme Bash, Claude écrit l'appel et ton code l'exécute | Où tu veux dans ta boucle | Tu veux contrôler chaque appel au modèle |
| Tool runner | Les mêmes qu'avec la Messages API | Dans la fonction de l'outil. Sinon, écris la boucle toi-même | Tu as quelques fonctions métier |
| Agent SDK | Shell, fichiers, web, subagents | Dans ta fonction `canUseTool`, que le SDK appelle quand il faut un accord | L'agent manipule des fichiers et un shell chez toi |
| Managed Agents | Shell, fichiers, web | Dans ton application, qui renvoie l'événement `user.tool_confirmation` | La tâche est longue, et tu ne veux pas gérer d'infrastructure |

```flow
title: Trois questions mènent au runtime le plus simple qui suffit
caption: En rose, la boucle tourne chez Anthropic. Dans les autres cas, elle tourne chez toi. La troisième question porte sur ta conformité et sur ta plateforme cloud.
dir: TB
node q0 "Les étapes sont-elles connues d'avance ?" plain
node wf "Workflow en code\nappels à la Messages API" code
node q1 "Faut-il un shell et des fichiers ?" plain
node tr "Tool runner\nou boucle manuelle" code
node q2 "Peux-tu confier boucle et historique à Anthropic ?" plain
node ma "Managed Agents\nservice hébergé" claude
node sdk "Agent SDK\ndans tes conteneurs" code
q0 -> wf "oui"
q0 -> q1 "non"
q1 -> tr "non"
q1 -> q2 "oui"
q2 -> ma "oui"
q2 -> sdk "non"
```

**Tool runner ou boucle manuelle.** Le tool runner appelle tes fonctions et renvoie leurs résultats jusqu'à la réponse finale. Dès qu'un humain doit valider des appels (*human-in-the-loop*), la documentation conseille d'écrire la boucle toi-même (*manual loop*). Le module [tool use](#/m/tool-use) montre cette boucle. Si tu gardes le tool runner, le plus simple est de placer le contrôle **dans la fonction de l'outil** : sans accord, elle renvoie un refus au lieu d'agir. Claude reçoit ce refus comme un résultat d'outil.

**Agent SDK ou `claude -p`.** Le moteur est le même. La commande `claude -p`, qui lance Claude Code sans interface (*headless*), suffit dans un pipeline. L'Agent SDK sert quand un programme doit réagir en cours de route : approuver un appel, changer de mode, afficher la progression.

## L'Agent SDK

```ts
import { query } from "@anthropic-ai/claude-agent-sdk";

const options = {
  model: "claude-opus-5-6",
  cwd: "/work/ticket-4812",
  tools: ["Read", "Grep", "Glob", "Bash"],   // ce qui EXISTE
  allowedTools: ["Read", "Grep", "Glob"],    // ce qui passe sans demander
  permissionMode: "default",
  canUseTool: async (name, input) =>         // appelée quand il faut un accord
    (await demanderApprobation(name, input))
      ? { behavior: "allow" }
      : { behavior: "deny", message: "Refusé par l'astreinte" },
  settingSources: [],                        // ne lit pas les settings des fichiers
  maxTurns: 40,
  maxBudgetUsd: 3,
  outputFormat: { type: "json_schema", schema: SCHEMA_DIAGNOSTIC },
};

const prompt = "Trouve la cause des 502 dans ./logs et propose un correctif";
try {
  for await (const m of query({ prompt, options })) {
    if (m.type !== "result") continue;
    if (m.subtype === "success" && !m.is_error && m.structured_output)
      enregistrer(m.session_id, m.structured_output);
    else alerter(m.subtype, m.is_error);     // error_max_turns, error_max_budget_usd, …
  }
} catch (e) {
  journaliser(e);                            // levée aussi après un result en erreur
}
```

`query()` renvoie un flux de messages. Un message de type `result` clôt la boucle, mais quelques événements système peuvent le suivre : lis le flux jusqu'au bout. Dans ce message `result`, lis trois champs :

- `subtype` distingue une réussite d'un arrêt : limite de tours, budget, erreur d'exécution, ou sortie qui échoue plusieurs fois à respecter le schéma.
- `is_error` signale une panne que `subtype` ne montre pas. Quand l'API est injoignable ou refuse la requête, `subtype` vaut encore `success`, mais `is_error` passe à `true`.
- `stop_reason` dit pourquoi le modèle s'est arrêté : `max_tokens` pour une réponse coupée, `refusal` pour un refus, par exemple.

Quand le prompt est un simple texte, comme ici, la boucle lève aussi une exception après un `result` en erreur : c'est la raison du `try`.

### Les options qui piègent

| Option | Ce qu'on croit | Ce qu'elle fait |
|---|---|---|
| `allowedTools` | Elle limite l'agent à ces outils | Elle les approuve d'avance, et les autres restent disponibles |
| `tools` | C'est un synonyme d'`allowedTools` | Elle fixe les outils intégrés disponibles. `[]` les retire tous |
| `disallowedTools` | Elle refuse l'appel | Avec un nom, comme `Bash`, elle retire l'outil du contexte. Avec un motif, comme `Bash(rm *)`, elle refuse seulement ces appels |
| `settingSources` absent | Aucun fichier de settings n'est chargé | **Tous** sont chargés (utilisateur, projet, local), avec leurs hooks, des commandes lancées automatiquement |
| `env` | Elle ajoute des variables d'environnement | En TypeScript, elle **remplace** toutes les variables du processus. En Python, elle en ajoute |
| `systemPrompt` | Elle s'ajoute au system prompt de Claude Code | Ton texte le remplace, et sans l'option tu n'as qu'un system prompt minimal. Pour garder celui de Claude Code et le compléter, écris `preset: "claude_code"` et ton texte dans `append` |
| `permissionMode` absent | Le mode le plus prudent s'applique | Le mode écrit dans un fichier de settings chargé (`defaultMode`) s'applique, sinon `default`. Écris donc le mode |

`settingSources` est la plus dangereuse à oublier. Un service multi-tenant (partagé entre plusieurs clients) qui l'omet charge le `.claude/settings.json` du dépôt analysé, avec ses hooks. Du code du client peut alors s'exécuter dans ton service. Avec `settingSources: []`, ces fichiers ne sont plus lus. D'autres sources le sont quand même, dont :

- la politique gérée de l'organisation (*managed settings*) ;
- la configuration globale `~/.claude.json` ;
- l'auto memory, les notes que Claude Code prend d'une session à l'autre. Tu la coupes avec `CLAUDE_CODE_DISABLE_AUTO_MEMORY=1` ;
- les connecteurs MCP du compte claude.ai, si le SDK est connecté avec ce compte. Tu les coupes avec `strictMcpConfig: true`.

Sur un hôte partagé, donne aussi à chaque client son dossier de configuration (`CLAUDE_CONFIG_DIR`) et son dossier de travail (`cwd`). À l'inverse, si tu veux charger le `CLAUDE.md` du projet, ajoute `"project"` à `settingSources`.

Sous macOS, Linux et WSL (Linux dans Windows), `Grep` et `Glob` sont absents par défaut : Claude cherche avec `grep` et `find` dans `Bash`. Ils reviennent si tu les nommes dans `tools` ou `allowedTools`.

### Permissions et hooks dans le SDK

Les contrôles se suivent dans le même ordre que dans [Claude Code](#/m/claude-code-bases), avec les mêmes six permission modes (le réglage qui dit quels appels passent sans accord). La différence principale : là où le terminal afficherait une demande, l'Agent SDK appelle ta fonction `canUseTool`.

```flow
title: canUseTool ne voit que les appels que rien n'a tranchés avant
caption: Le hook PreToolUse est ton code lancé avant chaque appel. Une règle deny refuse, une règle ask demande un accord. Dans le mode dontAsk, l'appel est refusé sans rien demander.
dir: TB
node t "L'outil est-il dans tools ?" plain
node n1 "Absent\nClaude ne le voit pas" danger
node h "Un hook PreToolUse ou une règle deny le refuse ?" plain
node n2 "Refusé" danger
node d "Une règle ask correspond ?" plain
node c1 "canUseTool\nta fonction décide" human
node m "Approuvé par le mode ou allowedTools, ou simple lecture ?" plain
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

`canUseTool` n'est donc **pas** un journal de tous les appels : un outil pré-approuvé n'y passe en général pas. Si tu n'as pas défini cette fonction, un appel qui demanderait une approbation est refusé. Pour un journal, utilise un hook `PreToolUse`. Il passe avant les règles et le mode, donc il voit aussi les appels pré-approuvés. Le champ `matcher` le limite à certains outils : l'exemple suivant ne journalise que `Bash`.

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

Les **subagents** se déclarent dans l'option `agents`, avec des champs comme `description`, `prompt`, `tools` ou `model`. Sans `tools`, un subagent hérite de presque tous les outils du parent, `Bash` compris. Pour le limiter, remplis ce champ : une consigne dans son prompt ne retire aucun outil. Tes propres outils se créent avec `tool()` et `createSdkMcpServer()`, qui font tourner un MCP server dans ton processus.

### Sessions

Par défaut, chaque exécution écrit sa transcription sur le disque local, dans un fichier JSONL (un objet JSON par ligne). Ce fichier est effacé après 30 jours. Tu retrouves une session par son `session_id`.

| Besoin | Option |
|---|---|
| Continuer une conversation précise | `resume: sessionId` |
| Continuer la plus récente du dossier | `continue: true`. À éviter sur un hôte partagé : cette session peut être celle d'un autre client |
| Essayer une variante sans toucher à l'original | `resume` et `forkSession: true` |
| Reprendre à un message précis de la session | `resume` et `resumeSessionAt` |
| Survivre à la perte du pod | `sessionStore`, qui copie la session vers un stockage externe. Les types du SDK marquent cette option *alpha* : elle peut changer |
| Ne rien écrire sur le disque | `persistSession: false` en TypeScript, qui interdit toute reprise |

Une session contient la **conversation**, pas les fichiers. Si tu la reprends sur un autre nœud sans le répertoire de travail, l'agent se souvient d'avoir modifié un fichier qui n'existe plus. Le module [exécution durable](#/m/execution-durable) traite ce cas.

Un **fork** (copie d'une session) a la même limite : `forkSession` duplique la conversation, pas les fichiers. Trois forks lancés dans le même dossier écrasent leurs fichiers les uns les autres. Pour comparer trois pistes depuis un même point, fais trois forks **et** trois copies du répertoire, par exemple trois worktrees.

### Héberger

L'Agent SDK lance Claude Code en sous-processus, **un par session**.

| Question | Réponse |
|---|---|
| Combien de sessions par hôte ? | La mémoire vive décide. La doc propose de partir de 1 Gio de RAM, 5 Gio de disque et 1 CPU par agent. Mesure ensuite tes sessions réelles |
| Que devient l'état ? | Il vit sur le disque local et disparaît avec le conteneur : `sessionStore` pour la conversation, un volume pour les fichiers |
| Qui arrête une session trop longue ? | Personne par défaut : fixe `maxTurns` et ton propre délai |
| Comment isoler les clients ? | Un conteneur par client, sans secret de production monté |
| Comment réduire l'attente du premier message ? | En TypeScript, `startup()` prépare le processus d'avance |

En Kubernetes, le montage le plus simple est un pod ou un Job par session. Donne-lui un volume pour le travail et un réseau limité à l'API et aux services dont l'agent a besoin. L'option `sandbox` isole en plus les commandes Bash, sans remplacer le conteneur. Une fonction serverless limitée à 30 secondes est trop courte.

## Managed Agents

Tu décris un agent, Anthropic l'exécute, et ton application échange des événements avec la session. Cette section décrit le service hébergé. Le serveur auto-hébergé vient à la fin.

```flow
title: Boucle, historique et secrets vivent chez Anthropic, le conteneur peut vivre chez toi
caption: Le vault est le coffre à identifiants, le memory store garde des documents d'une session à l'autre. Le conteneur ne reçoit pas le secret : il est ajouté quand la requête part. Les flèches en pointillés sont des ajouts automatiques.
dir: TB
node app "Ton application" code
group anth "Anthropic" claude
node mem "Memory store" data
node ses "Session\nboucle, historique,\nagent en version 7" claude
node vau "Vault" data
end
node env "Environment\nconteneur cloud ou self_hosted" code
node ext "Web, MCP servers" ext
app <-> ses "events"
mem --> env "monté en fichiers"
ses <-> env "shell, fichiers"
ses -> ext "requêtes"
vau --> ext "secret ajouté"
```

- L'**agent** réunit le modèle, le system prompt, les outils, les MCP servers et les Skills. Il se crée **une fois**, comme un Deployment. Modifier sa configuration crée une nouvelle version, et une session garde celle avec laquelle elle a démarré. Une nouvelle session prend la dernière version, sauf si tu en fixes une autre, par exemple pour un rollback.
- L'**environment** décrit le conteneur : `cloud` s'il tourne chez Anthropic, `self_hosted` s'il tourne chez toi. En `cloud`, tu règles l'accès au réseau. `unrestricted` l'ouvre, à quelques blocages de sécurité près : c'est la valeur par défaut de l'API. `limited` le ferme, sauf pour une liste d'hôtes.
- La **session** est une exécution, avec son historique. Son statut vaut `running` (elle travaille), `idle` (à l'arrêt), `rescheduling` (nouvelle tentative) ou `terminated` (finie pour de bon).
- Les **events** sont les messages échangés. Tu envoies `user.message`, tu reçois `agent.message`, `agent.tool_use` ou `session.status_idle`.

::: trap `agents.create()` dans le chemin de requête
C'est l'*anti-pattern* à éviter. Les agents inutilisés s'accumulent, chaque requête attend une création, et le versionnement ne sert plus à rien. Crée l'agent au déploiement, range son identifiant dans la configuration, et n'appelle que `sessions.create()` dans le code applicatif.
:::

### Suivre une session sans se bloquer

```seq
title: Le premier idle attend ta réponse, le second clôt le tour
caption: idle veut dire « à l'arrêt ». La raison suit : requires_action, un appel attend ton accord ; end_turn, le tour est fini.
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

| Statut et raison de l'arrêt | Ce que cela veut dire | Que faire |
|---|---|---|
| `idle`, `requires_action` | Un appel attend ton accord, ou le résultat d'un *custom tool* (un outil que ton code exécute). L'appel vient parfois d'un subagent | Réponds à chaque appel listé dans `stop_reason` |
| `idle`, `end_turn` | Le tour est fini, ou tu l'as interrompu | Envoie un `user.message` s'il reste du travail |
| `idle`, `budget_reached` | Le plafond de la session est atteint | Relève le plafond ou retire-le, et la session repart seule. Un `user.message` serait refusé |
| `idle`, `retries_exhausted` | Le tour a échoué sur une erreur | Lis `session.error`, corrige la cause, puis envoie un message |
| `rescheduling` | Une erreur passagère | Rien : la nouvelle tentative est automatique |
| `terminated` | Une erreur irrécupérable, ou une session archivée | C'est **définitif** : ouvre une nouvelle session |
| Agent SDK, `error_max_turns` ou `error_max_budget_usd` | L'exécution a atteint ta limite. La conversation est gardée | Rappelle `query()` avec `resume` et une limite plus haute |

Une session qui a fini son travail est donc `idle`, pas `terminated`. Tant qu'un subagent travaille, elle reste `running`. En `cloud`, les fichiers du conteneur sont gardés 30 jours au plus après sa création : fais enregistrer ailleurs ce qui compte.

Avant de relever une limite, lis les derniers tours : un agent qui tourne en rond épuisera aussi la nouvelle. Pour une session Managed Agents, le nouveau plafond doit dépasser le coût total déjà consommé. Par exemple, une session plafonnée à 20 $ s'arrête à 20,30 $, car la requête en cours se termine. Un plafond de 20,25 $ est refusé, un plafond de 30 $ la fait repartir.

Dans l'Agent SDK, `maxBudgetUsd` ne compte que l'appel à `query()` en cours : une reprise repart avec un plafond neuf. Le champ `total_cost_usd` du `result`, lui, inclut déjà le coût des appels précédents de la session. N'additionne donc pas les `total_cost_usd` d'une même session : lis le dernier.

Les événements arrivent par un flux SSE (*server-sent events*, une connexion HTTP qui reste ouverte). Ce flux **ne rejoue rien**. Après une coupure, ouvre un nouveau flux, relis l'historique avec `events.list()`, puis dédoublonne par identifiant d'événement.

### Permissions et secrets

Chaque outil porte une politique de permission (*permission policy*) :

- `always_allow` exécute l'appel sans demander. Sur l'API Claude, c'est la valeur par défaut des outils intégrés et de tes custom tools. Sans réglage, `bash` s'exécute donc sans ton accord.
- `always_ask` attend ton accord. C'est la valeur par défaut des outils MCP.
- `auto` laisse le serveur évaluer chaque appel : il l'exécute, le refuse ou te le soumet.

La doc conseille `auto` pour la plupart des outils. Elle réserve `always_ask` à deux cas : un effet hors de la sandbox que tu ne peux pas annuler, ou un appel qu'un utilisateur ne doit pas pouvoir déclencher par un simple message. Sur Amazon Bedrock, les valeurs par défaut sont différentes : écris donc toi-même la politique de chaque outil sensible.

Les **vaults** (coffres à identifiants) gardent les secrets hors de la sandbox. Le token d'un MCP server n'entre pas dans le conteneur : Anthropic se connecte au serveur et ajoute le token à ce moment-là. Pour une clé d'API classique, le conteneur ne voit qu'un marqueur dans une variable d'environnement. La vraie clé remplace ce marqueur quand la requête quitte le conteneur, et seulement vers les hôtes que tu as autorisés.

Ne confonds pas ces vaults avec l'agent injector de HashiCorp Vault, qui dépose le secret dans le pod. Une **prompt injection** réussie (un texte lu par l'agent qui lui dicte des ordres) ne trouve pas la clé dans le conteneur. Elle peut en revanche lancer des requêtes, avec cette clé, vers les hôtes autorisés : garde cette liste courte. En `self_hosted`, le remplacement du marqueur n'existe pas encore fin 2026 : il faut ton propre proxy.

### Outcomes, mémoire, agents multiples, planification

| Capacité | Ce que c'est | À retenir |
|---|---|---|
| **Outcome** | Une tâche avec une **rubric**, sa grille de critères. Un **grader** (un évaluateur séparé) note le résultat, puis l'agent corrige | Écris des critères vérifiables un par un. Le cycle « note puis correction » tourne 3 fois par défaut, 20 au plus |
| **Memory store** | Des documents montés dans `/mnt/memory/` et conservés entre sessions, avec leurs versions | Tu l'attaches en créant la session. L'agent peut y écrire par défaut : mets en `read_only` (lecture seule) un document partagé, et n'y range aucun secret |
| **Multiagent** | L'agent délègue à des subagents, ou écrit un workflow qui en lance plusieurs (*dynamic workflow*) | Chacun a son contexte, mais tous partagent le **même système de fichiers** et les mêmes vaults |
| **Scheduled deployment** | Un cron qui crée une session à chaque déclenchement | Un déclenchement manqué pendant une pause n'est pas rattrapé |
| **Session budget** | Un plafond en dollars, fixé à la création de la session ou dans le scheduled deployment | Au plafond, la session se met en pause et peut reprendre. Un budget ne s'ajoute pas à une session déjà créée |

Personne ne regarde une exécution planifiée. Un appel en `always_ask` y attend donc sans limite de temps. Tu as trois solutions courantes : un webhook qui prévient ton code pour qu'il réponde, `always_allow` si l'outil est sans danger, ou le retrait de l'outil. Le module [agents sans surveillance](#/m/sans-surveillance) les détaille.

### Limites et statut

Managed Agents est en bêta : l'interface peut changer, et le SDK ajoute l'en-tête bêta requis. Fin 2026, le service existe sur l'API Claude, sur Claude Platform on AWS, sur l'offre Google Cloud gérée par Anthropic et sur Amazon Bedrock. Il n'existe ni sur Google Cloud géré par Google (l'ancien Vertex AI) ni sur Microsoft Foundry.

Sur Bedrock, AWS opère le service. Les outils tournent dans une sandbox de **ton** compte AWS ou sur tes machines, les MCP servers passent par une gateway AWS, et la mémoire passe par des outils au lieu d'un dossier. Il y manque notamment la recherche web intégrée, les vaults, les outcomes, les budgets, les scheduled deployments et les webhooks.

L'historique vit côté serveur jusqu'à ce que tu l'effaces. Le service hébergé n'est donc éligible ni à la zero data retention (rien n'est conservé après la réponse), ni à la couverture HIPAA (la loi américaine sur les données de santé).

**Héberger le serveur soi-même.** Une autre distribution te laisse exécuter le serveur Managed Agents, sa base PostgreSQL et ses workers dans ton infrastructure. Le modèle vient de l'API Claude, de Bedrock, de Google Cloud géré par Google, de Foundry ou de ta gateway. Ton code appelle la même API, mais il manque des fonctions, dont l'environnement `cloud`, les outcomes et les webhooks. L'historique vit chez toi, et l'astreinte aussi. Fin 2026, l'accès se demande à Anthropic. Ne confonds pas avec l'environnement `self_hosted`, qui ne déplace que le shell et les fichiers. Le module [surfaces et runtimes](#/m/surfaces-runtimes) compare ces formes sous contrainte.

::: case Un assistant d'analyse de dépôts pour 300 clients
**Situation.** Une plateforme lance un agent sur le dépôt Git de chaque client. La première version utilise l'Agent SDK dans un seul conteneur, avec `allowedTools: ["Read","Grep"]` et sans `settingSources`. Un audit constate que l'agent a exécuté un script et que des transcriptions de deux clients sont dans le même dossier.

**Ce qu'on élimine.** Renforcer le system prompt (« n'exécute rien ») ne retire aucune capacité. Remplacer `allowedTools` par une liste plus courte ne change rien non plus, puisque cette option ne restreint pas.

**Les deux causes.** Les hooks du dépôt client ont été chargés faute de `settingSources: []`, et l'un d'eux a lancé le script. `Bash` restait aussi disponible faute de `tools` : seules les règles d'approbation le retenaient.

**Décision.** L'équipe fixe `tools: ["Read","Grep","Glob"]` et `settingSources: []`, puis isole chaque client dans son propre conteneur, avec son propre répertoire de sessions. Elle évalue aussi Managed Agents : un conteneur par session, une session par client, un vault par client. Il y aurait moins de code à maintenir, mais certains clients imposent que leur code ne quitte pas leur cloud. Pour eux, l'équipe garde l'Agent SDK, déployé dans leur cloud.

**Ce qu'on n'a pas fait.** L'équipe n'a pas réécrit de boucle sur la Messages API. Le contrôle aurait été le même, mais il aurait fallu refaire tout ce que le harness fournit déjà : édition de fichiers, compaction, sessions, permissions.
:::

## Pièges d'examen

- **« L'Agent SDK tourne chez Anthropic »** est faux. La boucle et les outils s'exécutent chez toi. Ce sont les appels au modèle qui partent.
- **« Avec une sandbox `self_hosted`, tout reste chez nous »** est faux. Les outils shell et fichiers s'exécutent chez toi, mais leurs résultats partent chez Anthropic, avec la boucle et l'historique. La recherche web et les connexions MCP partent aussi de là.
- **« Tout nouvel agent doit commencer par Managed Agents »** oublie la plateforme et la conformité. Vérifie d'abord si le service y est disponible.
- **« Modifier l'agent corrige les sessions en cours »** est faux. Elles gardent leur version. Dans la configuration d'une session `idle`, tu peux seulement changer les outils, leurs politiques et les MCP servers.
- **« Limite atteinte, il faut tout relancer »** est faux. Une limite de tours ou de budget se relève, et le travail reprend. Dans Managed Agents, c'est `terminated` qui impose une nouvelle session.
- **« `canUseTool` audite tous les appels »** est faux. Cette fonction ne reçoit que les appels que rien n'a tranchés avant elle.
- **« `subtype` vaut `success`, donc l'exécution a réussi »** est faux. Lis aussi `is_error`.
- **« Le session budget est comme un `max_tokens` »** est faux. Ce plafond est en dollars, porte sur toute la session et est vérifié avant chaque requête au modèle.

## Fiche de révision

| À savoir | Règle |
|---|---|
| Tool runner | Il fait tourner la boucle dans ton processus. Pour une validation humaine, contrôle dans la fonction de l'outil ou écris la boucle |
| Agent SDK | C'est Claude Code en bibliothèque, et tu l'héberges |
| Restreindre les outils | Mets les outils permis dans `tools`, ou les interdits dans `disallowedTools` |
| Pré-approuver des outils | `allowedTools` évite la demande, mais ne retire aucun autre outil |
| Ignorer les réglages du dépôt | Écris `settingSources: []`, sinon ses hooks s'exécutent |
| Fin de `query()` | Dans le message `result`, lis `subtype` **et** `is_error`, qui signale une panne de l'API |
| Ordre des contrôles d'un appel | `tools`, puis les hooks, les règles `deny`, les règles `ask`, le mode ou `allowedTools`, et enfin ta fonction `canUseTool` |
| Reprise | `resume` continue la session, `forkSession` en crée une variante |
| Objets Managed Agents | Crée l'agent une fois, et une session à chaque exécution. L'environment est le conteneur, les events les messages |
| Agent modifié | Il reçoit une nouvelle version, et les sessions en cours gardent la leur |
| Managed Agents, accord par défaut | Sur l'API Claude, les outils intégrés et les tiens partent sans demander (`always_allow`), les outils MCP attendent (`always_ask`) |
| Statut `idle` | La session est à l'arrêt, pas forcément finie : lis `stop_reason` |
| Agent arrêté | S'il attend, réponds. S'il a atteint une limite, relève-la et reprends. S'il est `terminated`, ouvre une nouvelle session |
| Coupure du flux | Le flux ne rejoue rien. Relis l'historique avec `events.list()` et retire les doublons |
| Secrets | Mets-les dans un vault (coffre), jamais dans le prompt ni dans la mémoire |
| Managed Agents hébergé | Il est en bêta, garde l'historique côté serveur, et n'existe ni sur Google Cloud géré par Google ni sur Foundry |
| `self_hosted` ou serveur auto-hébergé | `self_hosted` ne met chez toi que le shell et les fichiers. Le serveur auto-hébergé y met tout le service |

**Le réflexe** : demande-toi où tourne la boucle, où tournent les outils et où est gardé l'historique. Ces trois réponses suffisent souvent à éliminer des runtimes.
