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

- Une boucle d'agent (*agentic loop*) a trois propriétaires possibles : **ton code** (Messages API, tool runner), **un harness que tu héberges** (Agent SDK) ou **Anthropic** (Managed Agents).
- L'**Agent SDK** est Claude Code sous forme de bibliothèque. Tu profites de ses outils, de ses permissions, de ses hooks et de ses sessions, mais c'est toi qui héberges le processus.
- Dans l'Agent SDK, l'option `allowedTools` **pré-approuve** des outils, l'option `tools` les **restreint**. Les confondre est une erreur fréquente.
- **Managed Agents**, dans sa forme courante, fait tourner la boucle chez Anthropic. Il sépare la configuration versionnée (**agent**), la sandbox (**environment**) et l'exécution (**session**). Tu échanges des événements (**events**) avec ce service.
- Le service hébergé est en **bêta**, n'existe pas sur toutes les plateformes cloud et garde l'historique côté serveur, ce qui compte pour la conformité.

## Quatre niveaux, une seule question : qui fait tourner la boucle

Prenons un besoin concret : lire un ticket, chercher dans les logs, proposer un correctif. Le modèle appellera plusieurs outils. Un programme doit exécuter chaque appel, renvoyer le résultat et recommencer. C'est le rôle du **runtime**. Tu as quatre choix, et le quatrième, Managed Agents, existe sous trois formes.

Un runtime a trois responsabilités : faire tourner la boucle, exécuter les outils et garder l'historique. Voici qui les porte dans chaque cas. Le gras signale ce qui tourne chez Anthropic.

| Runtime | Boucle | Outils | Historique |
|---|---|---|---|
| Boucle sur la Messages API | ton code | ton code | ta base |
| Tool runner (aide fournie par les SDK de l'API) | le SDK, dans ton processus | tes fonctions | la mémoire du processus |
| Agent SDK | harness, dans tes pods | shell et fichiers, chez toi | le disque du pod |
| Managed Agents, serveur auto-hébergé | ton serveur | tes workers | ta base PostgreSQL |
| Managed Agents hébergé, environnement `self_hosted` | **Anthropic** | tes machines | **Anthropic** |
| Managed Agents hébergé, environnement `cloud` | **Anthropic** | **Anthropic**, en conteneur | **Anthropic** |

Dans tous les cas, l'appel au modèle sort de chez toi. Avec Managed Agents hébergé, la recherche web, la lecture d'URL et les connexions aux serveurs MCP partent de chez Anthropic, même en `self_hosted`.

Le choix dépend aussi des outils fournis et de la façon de faire valider un appel par un humain. Managed Agents fournit un conteneur par session, pour le shell et les fichiers. Dans les trois autres cas, c'est à toi d'isoler les commandes que tu exécutes.

| Runtime | Outils fournis | Validation humaine | Quand le choisir |
|---|---|---|---|
| Boucle sur la Messages API | Exécutés par Anthropic, selon la plateforme : recherche web, lecture d'URL, exécution de code. À exécuter toi-même : Bash, éditeur de texte, mémoire | Où tu veux dans ta boucle | Tu veux contrôler chaque appel au modèle |
| Tool runner | Les mêmes | Dans la fonction de l'outil | Tu as quelques fonctions métier |
| Agent SDK | Shell, fichiers, web, sous-agents | Avec `canUseTool`, des hooks ou des règles | L'agent manipule des fichiers et un shell chez toi |
| Managed Agents | Shell, fichiers, web | Avec l'événement `user.tool_confirmation` | La tâche est longue, et tu ne veux pas gérer d'infrastructure |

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

**Tool runner ou boucle manuelle.** Le tool runner appelle tes fonctions et renvoie leurs résultats jusqu'à la réponse finale. Dès qu'un humain doit valider des appels (*human-in-the-loop*), la documentation conseille d'écrire la boucle toi-même. Le module [tool use](#/m/tool-use) montre cette boucle. Si tu gardes le tool runner, mets le contrôle **dans la fonction** : sans accord, elle renvoie *user declined* (refusé par l'utilisateur) au lieu d'agir. Ce contrôle marche dans tous les SDK. En TypeScript, C#, PHP, Java et Ruby, tu peux aussi refuser depuis la boucle, en ajoutant toi-même le `tool_result`. En Python et en Go, ce second refus n'empêche pas la fonction de s'exécuter.

**Agent SDK ou `claude -p`.** Le moteur est le même. La commande `claude -p`, qui lance Claude Code sans interface, suffit dans un pipeline. L'Agent SDK sert quand un programme doit réagir en cours de route : approuver un appel, changer de mode, afficher la progression.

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
    canUseTool: async (name, input) =>                    // appelée quand il faut un accord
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

`query()` renvoie un flux de messages. Un message de type `result` clôt la boucle, mais quelques événements système peuvent le suivre : lis le flux jusqu'au bout. Dans ce message `result`, trois champs disent si tout va bien :

- `subtype` distingue une réussite d'un arrêt : limite de tours, budget, erreur d'exécution, ou sortie qui échoue plusieurs fois à respecter le schéma.
- `is_error` signale une panne que `subtype` ne montre pas. Quand l'API est injoignable ou refuse la requête, `subtype` vaut encore `success` et seul `is_error` passe à `true`.
- `stop_reason` vaut `max_tokens` pour une réponse coupée, `refusal` pour un refus du modèle.

Un service qui ignore l'un de ces champs prend une panne pour un résultat. Après un `result` en erreur, la boucle `for await` lève aussi une exception : entoure-la d'un `try`.

### Les options qui piègent

| Option | Ce qu'on croit | Ce qu'elle fait |
|---|---|---|
| `allowedTools` | Elle limite l'agent à ces outils | Elle les approuve d'avance, et les autres restent disponibles |
| `tools` | C'est un synonyme d'`allowedTools` | Elle fixe les outils intégrés disponibles. `[]` les retire tous |
| `disallowedTools` | Elle refuse l'appel | Avec un nom, comme `Bash`, elle retire l'outil du contexte. Avec un motif, comme `Bash(rm *)`, elle refuse seulement ces appels |
| `settingSources` absent | Aucun fichier n'est chargé | **Tous** le sont : utilisateur, projet et local, hooks compris |
| `env` | Elle s'ajoute à l'environnement | En TypeScript, elle **remplace** tout l'environnement du processus. En Python, elle s'y ajoute |
| `systemPrompt` | Elle s'ajoute au system prompt de Claude Code | Ton texte le remplace, et sans l'option tu n'as qu'un system prompt minimal. Pour garder celui de Claude Code et le compléter, écris `preset: "claude_code"` et ton texte dans `append` |
| `permissionMode` absent | Le mode le plus prudent s'applique | Le `defaultMode` d'un fichier chargé s'applique, sinon `default`. Écris donc le mode |

`settingSources` est la plus dangereuse à oublier. Un service multi-tenant (partagé entre plusieurs clients) qui l'omet charge le `.claude/settings.json` du dépôt analysé, avec ses hooks. Du code du client s'exécute alors dans ton service. Avec `settingSources: []`, ces fichiers ne sont plus lus. Quatre autres sources sont lues quand même :

- la politique gérée de l'organisation (*managed settings*) ;
- la configuration globale `~/.claude.json` ;
- l'auto memory, les notes que Claude Code prend d'une session à l'autre. Tu la coupes avec `CLAUDE_CODE_DISABLE_AUTO_MEMORY=1` ;
- les connecteurs MCP du compte claude.ai, si le SDK est connecté avec ce compte. Tu les coupes avec `strictMcpConfig: true`.

Sur un hôte partagé, donne aussi à chaque client son dossier de configuration (`CLAUDE_CONFIG_DIR`) et son dossier de travail (`cwd`). À l'inverse, si tu veux charger le `CLAUDE.md` du projet, ajoute `"project"` à `settingSources`.

`Grep` et `Glob` ont une autre particularité. Sous macOS, Linux et WSL (Linux dans Windows), ils sont absents par défaut : Claude cherche avec `grep` et `find` dans `Bash`. Ils reviennent si tu les nommes dans `tools` ou `allowedTools`.

### Permissions et hooks dans le SDK

Les contrôles se suivent dans le même ordre que dans [Claude Code](#/m/claude-code-bases), avec les mêmes six modes de permission. Une seule chose change : là où le terminal afficherait une demande, l'Agent SDK appelle ta fonction `canUseTool`.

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
node m "permissionMode ou allowedTools l'approuve ?" plain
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

`canUseTool` n'est donc **pas** un journal de tous les appels : un outil pré-approuvé n'y passe jamais. Si tu n'as pas défini cette fonction, un appel qui demanderait une approbation est refusé. Pour voir tous les appels, utilise un hook `PreToolUse` sans `matcher`, le champ qui limite le hook à certains outils. L'exemple suivant, avec `matcher: "Bash"`, ne journalise que les commandes shell.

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

Les **sous-agents** (*subagents*) se déclarent dans l'option `agents`, avec les champs `description`, `prompt`, `tools`, `model` et `maxTurns`. Sans `tools`, un sous-agent hérite des outils du parent, `Bash` compris : ce champ le restreint, son prompt non. Tes propres outils se créent avec `tool()` et `createSdkMcpServer()`, qui font tourner un serveur MCP dans ton processus.

### Sessions

Chaque exécution écrit sa transcription sur le disque local, dans un fichier JSONL (un objet JSON par ligne). Le fichier est effacé après 30 jours par défaut. Tu retrouves une session par son `session_id`.

| Besoin | Option |
|---|---|
| Continuer une conversation précise | `resume: sessionId` |
| Continuer la plus récente du dossier | `continue: true`, à éviter sur un hôte partagé |
| Essayer une variante sans toucher à l'original | `resume` et `forkSession: true` |
| Reprendre à un point donné | `resumeSessionAt` |
| Survivre à la perte du pod | `sessionStore`, qui copie la session vers un stockage externe. Cette option est en alpha : elle peut changer |
| Ne rien écrire sur le disque | `persistSession: false`, qui interdit toute reprise |

Une session contient la **conversation**, pas les fichiers. Si tu la reprends sur un autre nœud sans le répertoire de travail, l'agent se souvient d'avoir modifié un fichier qui n'existe plus. Le module [exécution durable](#/m/execution-durable) traite ce cas.

Un **fork** (copie d'une session) a la même limite : `forkSession` duplique la conversation, pas les fichiers. Trois forks lancés dans le même dossier écrasent leurs fichiers les uns les autres. Pour comparer trois pistes depuis un même point, fais trois forks **et** trois copies du répertoire, par exemple trois worktrees. La session d'origine reste intacte.

### Héberger

L'Agent SDK lance Claude Code en sous-processus, **un par session**. Tout le dimensionnement en découle.

| Question | Conséquence |
|---|---|
| Combien de sessions par hôte ? | La mémoire vive décide. La doc propose de partir de 1 Gio de RAM, 5 Gio de disque et 1 CPU par agent. Mesure ensuite sur tes sessions réelles |
| Que devient l'état ? | Il vit sur le disque local et disparaît avec le conteneur : `sessionStore` pour la conversation, un volume pour les fichiers |
| Qui arrête une session trop longue ? | Personne par défaut : fixe `maxTurns` et ton propre délai |
| Comment isoler les clients ? | Un conteneur par client, sans secret de production monté |
| Comment réduire l'attente du premier message ? | En TypeScript, `startup()` prépare le processus d'avance |

En Kubernetes, cela donne un pod ou un Job par session, un volume pour le travail et une NetworkPolicy qui n'ouvre que l'API et les dépendances. L'option `sandbox` isole en plus les commandes Bash, sans remplacer le conteneur. Une fonction serverless limitée à 30 secondes convient mal : une session peut durer plus longtemps.

## Managed Agents

Avec Managed Agents, tu n'héberges plus la boucle. Tu décris un agent, Anthropic l'exécute, et ton application échange des événements avec la session. Cette section décrit le service hébergé. La variante où tu héberges le serveur vient à la fin.

```flow
title: Boucle, historique et secrets vivent chez Anthropic, le conteneur peut vivre chez toi
caption: Le vault est le coffre à identifiants, le memory store garde des documents d'une session à l'autre. Le conteneur ne voit jamais le secret, ajouté seulement à la sortie. Les flèches en pointillés sont des ajouts automatiques.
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

- L'**agent** réunit le modèle, le system prompt, les outils, les serveurs MCP et les Skills. Il se crée **une fois**, comme un Deployment. Chaque modification crée une version immuable, et une session garde la version avec laquelle elle a démarré. Tu peux donc fixer une version, en comparer deux, ou faire un rollback.
- L'**environment** décrit le conteneur : `cloud` s'il tourne chez Anthropic, `self_hosted` s'il tourne chez toi. En `cloud`, le réseau est soit ouvert (`unrestricted`), soit fermé sauf pour une liste d'hôtes (`limited`).
- La **session** est une exécution, avec son historique. Son statut vaut `running` (elle travaille), `idle` (à l'arrêt), `rescheduling` (nouvelle tentative) ou `terminated` (finie pour de bon).
- Les **events** sont les messages échangés. Tu envoies `user.message`, tu reçois `agent.message`, `agent.tool_use` ou `session.status_idle`.

::: trap `agents.create()` dans le chemin de requête
C'est l'erreur à éviter en premier (*anti-pattern*). Les agents inutilisés s'accumulent, chaque requête attend une création, et le versionnement ne sert plus à rien. Crée l'agent au déploiement, range son identifiant dans la configuration, et n'appelle que `sessions.create()` dans le code applicatif.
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

| État | Ce que cela veut dire | Que faire |
|---|---|---|
| `idle`, `requires_action` | Un appel attend ton accord, ou le résultat d'un outil personnalisé (*custom tool*, exécuté par ton code). L'appel vient parfois d'un sous-agent | Réponds à chaque appel listé dans `stop_reason` |
| `idle`, `end_turn` | Le tour est fini, ou tu l'as interrompu | Envoie un `user.message` s'il reste du travail |
| `idle`, `budget_reached` | Le plafond de la session est atteint. L'historique et le conteneur sont gardés | Relève le plafond ou retire-le, et la session repart seule. Un `user.message` serait refusé |
| `idle`, `retries_exhausted` | Le tour a échoué sur une erreur | Lis `session.error`, corrige la cause, puis envoie un message |
| `rescheduling` | Une erreur passagère | Rien : la nouvelle tentative est automatique |
| `terminated` | Une erreur irrécupérable, ou une session archivée | C'est **définitif** : ouvre une nouvelle session |
| Agent SDK, `error_max_turns` ou `error_max_budget_usd` | L'exécution a atteint ta limite. La conversation est gardée | Rappelle `query()` avec `resume` et une limite plus haute |

Une session qui a fini son travail est donc `idle`, pas `terminated`. Tant qu'un sous-agent travaille, elle reste `running`.

Avant de relever une limite, lis les derniers tours : un agent qui tourne en rond épuisera aussi la nouvelle. Le plafond d'une session Managed Agents se compare au coût total déjà consommé. Prenons une session plafonnée à 20 $ et arrêtée à 20,30 $. Un plafond relevé à 20,25 $ ne la fait pas repartir, un plafond de 30 $ oui. Dans l'Agent SDK, `maxBudgetUsd` ne compte que l'appel en cours : additionne toi-même le coût des reprises.

Les événements arrivent par un flux SSE (*server-sent events*, une connexion HTTP qui reste ouverte). Ce flux **ne rejoue rien**. Après une coupure, ouvre un nouveau flux, relis l'historique avec `events.list()`, puis dédoublonne par identifiant d'événement.

### Permissions et secrets

Chaque outil porte une politique de permission (*permission policy*). `always_allow` l'exécute sans demander, `always_ask` attend ton accord, et `auto` laisse le serveur évaluer chaque appel, puis l'exécuter, le refuser ou te le soumettre. La politique par défaut dépend de l'outil : `always_allow` pour les outils intégrés et tes outils personnalisés, `always_ask` pour les outils MCP. Sans réglage, `bash` s'exécute donc sans te demander. La doc conseille `auto` pour la plupart des outils. Sur Amazon Bedrock, ces valeurs par défaut sont différentes : écris donc toi-même la politique de chaque outil sensible.

Les **vaults** (coffres à identifiants) gardent les secrets hors de la sandbox. Le token d'un serveur MCP n'entre pas dans le conteneur : Anthropic se connecte au serveur et ajoute le token à ce moment-là. Pour une clé d'API classique, le conteneur ne voit qu'un marqueur dans une variable d'environnement. La vraie clé le remplace à la sortie, et seulement vers les hôtes autorisés.

Ne confonds pas avec l'agent injector de HashiCorp Vault, qui dépose le secret dans le pod. Ici, le secret reste dans le proxy de sortie, comme avec une egress gateway (passerelle de sortie) qui ajoute l'en-tête d'authentification. Même une **prompt injection** réussie (un texte lu par l'agent qui lui dicte des ordres) ne lit pas la clé. Elle peut en revanche s'en servir vers les hôtes autorisés : garde cette liste courte. En `self_hosted`, ce remplacement du marqueur n'existe pas, puisque la sortie réseau est alors la tienne.

### Outcomes, mémoire, agents multiples, planification

| Capacité | Ce que c'est | À retenir |
|---|---|---|
| **Outcome** | Une tâche avec une **rubric**, sa grille de critères. Un **grader** séparé note, puis l'agent corrige | Écris des critères vérifiables un par un. Le cycle tourne 3 fois par défaut, 20 au plus |
| **Memory store** | Des documents montés dans `/mnt/memory/` et conservés entre sessions, avec leurs versions | Il s'attache à la création de la session. Mets en `read_only` (lecture seule) un document partagé, et n'y range aucun secret |
| **Multiagent** | Un coordinateur délègue à des agents déclarés, qui ont chacun leur contexte | Ils partagent le **même système de fichiers** |
| **Scheduled deployment** | Un cron qui crée une session à chaque déclenchement | Un déclenchement manqué pendant une pause n'est pas rattrapé |
| **Session budget** | Un plafond en dollars, fixé à la création de la session ou dans le scheduled deployment | Au plafond, la session se met en pause et peut reprendre |

Personne ne regarde une exécution planifiée. Si un outil est en `always_ask`, la session attend sans fin. Tu as trois solutions courantes : un webhook qui déclenche la réponse, `always_allow` si l'outil est sans danger, ou le retrait de l'outil. Le module [agents sans surveillance](#/m/sans-surveillance) les détaille.

### Limites et statut

Managed Agents est en bêta : l'interface peut changer, et le SDK ajoute l'en-tête bêta requis. Fin 2026, le service existe sur l'API Claude, sur Claude Platform on AWS, sur l'offre Google Cloud gérée par Anthropic et sur Amazon Bedrock. Il n'existe ni sur Vertex AI (renommé Gemini platform) ni sur Microsoft Foundry.

Sur Bedrock, AWS opère le service. Les outils tournent dans une sandbox de **ton** compte AWS ou sur tes machines, les serveurs MCP passent par une gateway AWS, et la mémoire passe par des outils au lieu d'un dossier. Il y manque la recherche web intégrée, les vaults, les outcomes, les budgets, la planification et les webhooks.

L'historique vit côté serveur jusqu'à ce que tu l'effaces. Le service n'est donc éligible ni à la zero data retention (rien n'est conservé après la réponse), ni à la couverture HIPAA (la loi américaine sur les données de santé).

**Héberger le serveur soi-même.** Une autre distribution te laisse exécuter le serveur Managed Agents, sa base PostgreSQL et ses workers dans ton infrastructure, avec l'inférence de ton choix : API Claude, Bedrock, Vertex AI, Foundry ou ta gateway. L'API et ses objets restent les mêmes. L'historique vit chez toi, et l'astreinte aussi. Fin 2026, l'accès se demande à Anthropic. Ne confonds pas avec l'environnement `self_hosted`, qui ne déplace que les outils. Le module [surfaces et runtimes](#/m/surfaces-runtimes) compare ces formes sous contrainte.

::: case Un assistant d'analyse de dépôts pour 300 clients
**Situation.** Une plateforme lance un agent sur le dépôt Git de chaque client. La première version utilise l'Agent SDK dans un seul conteneur, avec `allowedTools: ["Read","Grep"]` et sans `settingSources`. Un audit constate que l'agent a exécuté un script et que des transcriptions de deux clients sont dans le même dossier.

**Ce qu'on élimine.** Renforcer le system prompt (« n'exécute rien ») ne retire aucune capacité. Remplacer `allowedTools` par une liste plus courte ne change rien non plus, puisque cette option ne restreint pas.

**Les deux causes.** Les hooks du dépôt client ont été chargés faute de `settingSources: []`, et l'un d'eux a lancé le script. `Bash` restait aussi disponible faute de `tools` : seule l'absence d'approbation l'empêchait d'agir.

**Décision.** L'équipe fixe `tools: ["Read","Grep","Glob"]` et `settingSources: []`, puis isole chaque client dans son propre conteneur, avec son propre répertoire de sessions. Elle évalue aussi Managed Agents : un conteneur par session, une session par client, un vault par client. Il y aurait moins de code à maintenir, mais certains clients imposent que leur code ne quitte pas leur cloud. Pour eux, l'équipe garde l'Agent SDK.

**Ce qu'on n'a pas fait.** L'équipe n'a pas réécrit de boucle sur la Messages API. Le contrôle aurait été le même, mais il aurait fallu refaire tout ce que le harness fournit déjà : édition de fichiers, compaction, sessions, permissions.
:::

## Pièges d'examen

- **« L'Agent SDK tourne chez Anthropic »** est faux. Seuls les appels au modèle partent. La boucle et les outils s'exécutent chez toi.
- **« Avec une sandbox `self_hosted`, tout reste chez nous »** est faux. Les outils shell et fichiers s'exécutent chez toi, mais la boucle, l'historique et les résultats d'outils passent par Anthropic. La recherche web et les connexions MCP partent aussi de chez Anthropic.
- **« Tout nouvel agent doit commencer par Managed Agents »** oublie la plateforme et la conformité. Vérifie d'abord si le service y est disponible.
- **« Modifier l'agent corrige les sessions en cours »** est faux. Elles gardent leur version. Sur une session `idle`, tu peux seulement changer les outils et les serveurs MCP.
- **« Limite atteinte, il faut tout relancer »** est faux. Une limite de tours ou de budget se relève et se reprend. Seul `terminated` impose une nouvelle session.
- **« `canUseTool` audite tous les appels »** est faux. Cette fonction ne reçoit que les appels que rien n'a tranchés avant elle.
- **« `subtype` vaut `success`, donc l'exécution a réussi »** est faux. Lis aussi `is_error`.
- **« Le session budget est comme un `max_tokens` »** est faux. Ce plafond est en dollars, porte sur toute la session et est vérifié avant chaque requête au modèle.

## Fiche de révision

| À savoir | Règle |
|---|---|
| Tool runner | La boucle tourne dans ton processus. Une validation humaine se place dans la fonction, ou dans une boucle manuelle |
| Agent SDK | C'est Claude Code en bibliothèque, et tu l'héberges |
| Restreindre les outils | `tools` ou `disallowedTools` |
| Pré-approuver des outils | `allowedTools` |
| Ignorer les réglages du dépôt | `settingSources: []` |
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
| Service hébergé | Il est en bêta, garde l'historique côté serveur, et n'existe ni sur Vertex AI ni sur Foundry |
| `self_hosted` ou serveur auto-hébergé | Le premier déplace les outils shell, fichiers et personnalisés, le second tout le service |

**Le réflexe** : demande-toi où tourne la boucle, où tournent les outils et où est gardé l'historique. Ces trois réponses éliminent en général deux runtimes sur quatre.
