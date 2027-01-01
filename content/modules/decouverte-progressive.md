---
id: decouverte-progressive
title: Découverte progressive ou tout charger
summary: Décider ce que Claude voit dès le départ et ce qu'il va chercher, en comptant les tokens, le cache et le risque de ne pas trouver.
intro: "Chaque outil ou document chargé prend de la place dans le contexte. La découverte progressive ne charge que ce qui sert, au moment où ça sert."
minutes: 40
objectives: [A3.7, D1.4, A2.5]
sources:
  - title: Tool search tool (Claude Docs)
    url: https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-search-tool
  - title: Agent Skills, niveaux de chargement (Claude Docs)
    url: https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview
  - title: Bonnes pratiques pour les clients MCP
    url: https://modelcontextprotocol.io/docs/2026-07-28/develop/clients/client-best-practices
  - title: Skills (Claude Code Docs)
    url: https://code.claude.com/docs/en/skills
  - title: Pricing (Claude Docs)
    url: https://platform.claude.com/docs/en/about-claude/pricing
  - title: MCP connector (Claude Docs)
    url: https://platform.claude.com/docs/en/agents-and-tools/mcp-connector
---

## En une minute

- La **découverte progressive** (*progressive disclosure*) ne charge un contenu que quand la tâche le demande. Un contenu chargé d'office (*upfront*) se paie **à chaque requête**, prend de la place et gêne Claude quand il choisit un outil. Un contenu différé (*deferred*) peut **ne pas être trouvé**.
- **Charge d'office** ce qui sert presque toujours, ce qui est petit, et tout ce qui doit s'appliquer à coup sûr. **Diffère** ce qui est gros et rare.
- Quatre mécanismes appliquent cette idée à des contenus différents : **tool search** (définitions d'outils), **Skills** (procédures), **agentic search** (fichiers que Claude cherche lui-même) et **exécution de code** (*code execution*, pour les résultats d'outils).
- `defer_loading`, le champ qui diffère un outil, garde le cache intact : l'outil découvert s'ajoute **à la fin** de la conversation.
- Avant de différer une capacité, demande-toi si elle doit **exister**. Claude peut trouver et appeler un outil caché.

## Le problème, avec des chiffres

Tu branches cinq MCP servers courants sur un agent : GitHub, Slack, Sentry, Grafana et Splunk. Selon la documentation d'Anthropic, cela peut faire environ **55 000 tokens de définitions d'outils**, avant que l'utilisateur ait écrit un mot.

```stack
title: Ici, la découverte progressive libère 47 000 tokens
caption: Exemple sur une fenêtre de 200 000 tokens (1 k = 1 000). Les mêmes outils sont disponibles dans les deux cas. La baisse de 55 k à 8 k suit celle qu'annonce Anthropic, plus de 85 % en général.
row "Tout charger : 55 k d'outils, 5 k de system prompt"
seg "pris" 60 danger "60 k"
seg "libre" 140 ok "140 k"
row "Découverte progressive : 8 k d'outils, 5 k de system prompt"
seg "pris" 13 danger "13 k"
seg "libre" 187 ok "187 k, dont 47 k libérés"
```

Trois problèmes s'additionnent :

1. **Le coût et l'attente.** Ces tokens sont relus à chaque tour, à prix réduit s'ils sont en cache.
2. **La place.** L'historique et les documents ont moins d'espace, donc la compaction (le résumé automatique de l'historique) arrive plus tôt.
3. **La précision.** Au-delà de 30 à 50 outils visibles, Claude choisit moins bien. `search_issues`, `find_issues` et `query_events` se ressemblent, et seules leurs descriptions les départagent.

Une fenêtre plus grande donne de la place, mais Claude hésite toujours entre les mêmes outils.

::: key
La découverte progressive échange un **coût certain** (tout relire à chaque tour) contre un **risque** (ne pas trouver). Elle gagne quand le catalogue est gros et que chaque tâche n'en utilise qu'une petite part.
:::

## Décider : taille et fréquence

Deux questions suffisent pour la plupart des contenus. Est-ce gros ? Presque chaque requête s'en sert-elle ?

```matrix
title: Diffère ce qui est gros et rare, charge le reste
x "Part des requêtes qui l'utilisent" "faible" "forte"
y "Taille" "petite" "grande"
tl "Différer" "Tool search, Skill, fichier lu au besoin" ok
tr "Charger et mettre en cache" "Le contenu sert à chaque fois, et le cache réduit le prix de sa relecture" claude
bl "Charger" "Le chercher coûterait plus que le garder" claude
br "Charger" "System prompt, outils de base" claude
```

Une troisième question peut renverser la réponse : **que se passe-t-il si Claude ne charge pas ce contenu ?** Une règle de sécurité ou une obligation légale doit être présente à chaque fois. Ne la mets pas derrière une recherche, même si elle est longue. Et si son respect doit être garanti, fais-en un contrôle dans ton code.

| Contenu | Décision | Raison |
|---|---|---|
| 6 outils, tous utilisés dans chaque tâche | Charger | Une recherche ajouterait une étape et n'économiserait presque rien |
| 140 outils, 3 ou 4 par tâche | Différer, sauf les 3 à 5 outils les plus fréquents | À chaque tâche, presque tout le catalogue est inutile |
| Contrat de 60 000 tokens interrogé cent fois dans l'heure | Charger et mettre en cache | Chaque question en a besoin, et la relecture en cache coûte peu |
| 30 procédures internes, une utilisée par demande | Mettre en Skills | Claude garde les 30 descriptions en contexte, et n'ouvre que la procédure utile |
| Dépôt de 2 millions de tokens | Laisser Claude chercher | Les plus grandes fenêtres s'arrêtent à un million de tokens |
| « Ne jamais donner de conseil médical » | Écrire dans le system prompt, et contrôler dans le code (guardrail) | La règle doit s'appliquer sans que Claude la cherche |

**Tool search**, l'outil qui cherche les outils, devient intéressant à partir d'une dizaine d'outils, ou de **10 000 tokens** de définitions, ou quand Claude se trompe d'outil. Le guide des clients MCP compte autrement : il conseille de différer quand les définitions dépassent une part de la fenêtre, par exemple entre 1 et 5 %.

## Tool search : différer les outils

Tu déclares **tous** les outils dans la requête, comme d'habitude. Tu marques ceux qui peuvent attendre avec `defer_loading: true`, et tu ajoutes l'outil de recherche. Claude ne voit au départ que l'outil de recherche et les outils non différés.

```seq
title: La définition arrive à la fin de la conversation, quand Claude en a besoin
actor t "Ton code" code
actor a "API Claude" claude
actor c "Claude" claude
t -> a "requête : 140 définitions, 135 différées"
a -> c "5 définitions et l'outil de recherche"
c -> a "cherche « ticket create »"
a --> c "3 définitions ajoutées à la fin"
note c "choisit l'outil crm_create_ticket"
c -> t "appel de l'outil (tool_use)"
t --> a "résultat (tool_result)"
```

```python
tools = [
    {"type": "tool_search_tool_bm25_20251119", "name": "tool_search_tool_bm25"},
    {**OUTIL_CHERCHER_CLIENTS_CRM},                    # fréquent : chargé d'office
    *[{**o, "defer_loading": True} for o in CATALOGUE],  # rares : trouvés au besoin
]
```

Avec le *MCP connector*, c'est l'API qui appelle ton MCP server. Tu diffères alors tout le serveur d'un coup, puis tu notes les exceptions :

```json
{
  "type": "mcp_toolset",
  "mcp_server_name": "crm",
  "default_config": { "defer_loading": true },
  "configs": { "crm_search_customers": { "defer_loading": false } }
}
```

Ce qu'il faut savoir pour s'en servir :

- **Il existe deux variantes.** Avec `regex`, Claude écrit une expression régulière. Avec `bm25`, il écrit une requête en langage naturel. Les deux cherchent dans les noms, les descriptions et les arguments.
- **Une recherche rend au plus cinq résultats** par défaut. Claude peut fixer une autre limite dans sa recherche.
- **Ne diffère jamais l'outil de recherche.** Si tous les outils sont différés, l'API renvoie une erreur 400.
- **Ta propre recherche est possible.** Ton outil renvoie des blocs `tool_reference`, qui nomment les outils trouvés. Il peut chercher par embeddings (par le sens plutôt que par les mots) ou filtrer selon les droits de l'utilisateur.
- **La recherche intégrée s'exécute côté API**, dans la même requête. Tu paies une étape de génération en plus. Ta propre recherche ajoute un aller-retour complet avec ton code.
- **La recherche intégrée n'est pas disponible partout.** Elle demande un modèle Claude 4.5 ou plus récent. Fin 2026, elle manque à l'API Converse d'Amazon Bedrock (`bedrock-runtime`) et, selon la documentation de Claude Code, aux déploiements Foundry hébergés sur Azure. Managed Agents ne la propose pas non plus : réduis alors le catalogue avec une allowlist et des subagents.

::: example Quand l'étape en plus coûte trop cher
Un assistant vocal doit commencer à répondre en moins de deux secondes. 90 % des demandes visent trois outils sur quarante. Différer les quarante impose une recherche à presque chaque appel, donc un silence que l'utilisateur entend. Si l'on charge ces trois outils et que l'on diffère les trente-sept autres, neuf réponses sur dix se passent de recherche. La contrainte limitante (*binding constraint*) est ici la latence, pas le contexte.
:::

Dans Claude Code et l'Agent SDK, tool search est actif par défaut et diffère les outils MCP. Claude voit toujours le **nom** de chaque outil et les instructions du serveur, mais pas les définitions. Avec `alwaysLoad: true` dans la configuration d'un MCP server, tous ses outils sont chargés d'office. La variable `ENABLE_TOOL_SEARCH` change ce réglage : `false` charge tout, et `auto` ne diffère que si les définitions atteignent 10 % de la fenêtre.

::: trap `defer_loading` n'allège pas la requête HTTP
Tu envoies toujours toutes les définitions : l'API en a besoin pour chercher. Seul le contenu qui entre **dans le contexte du modèle** diminue. Si tu retires de `tools` un outil que Claude a déjà découvert, l'API renvoie une erreur 400.
:::

## Skills : différer les procédures

Une Skill est un dossier avec un fichier `SKILL.md`. Elle se charge en **trois niveaux**.

```flow
title: Une Skill se paie niveau par niveau
caption: Un niveau n'entre dans le contexte que si le précédent y a conduit.
dir: TB
node n1 "Niveau 1 : description\ntoujours là, environ 100 tokens" claude
node n2 "Niveau 2 : SKILL.md\nlu quand la tâche correspond" ok
node n3 "Niveau 3 : fichiers joints\nlus un par un, au besoin" data
node s "Niveau 3 : scripts\nexécutés sans être lus" code
n1 -> n2 "la description correspond"
n2 -> n3 "SKILL.md y renvoie"
n2 -> s "une étape lance un script"
```

Claude Code réserve par défaut **1 % de la context window** à la liste des Skills. Sur une fenêtre de 200 000 tokens, cela fait une vingtaine de descriptions de 100 tokens. Au-delà, les Skills les moins utilisées ne gardent que leur nom, et Claude sait moins bien quand les ouvrir. Retire les Skills inutiles, ou augmente cette part avec `skillListingBudgetFraction`.

Prenons 40 procédures de 4 000 tokens, sur une fenêtre d'un million. Dans le system prompt, elles pèsent **160 000 tokens**. En Skills, il reste 40 descriptions d'environ 100 tokens, plus la procédure que Claude ouvre.

```stack
title: Avec des Skills, tu ne paies que les descriptions et la procédure ouverte
caption: En milliers de tokens (k). La dernière barre agrandit les 8 k de la deuxième.
row "Tout dans le system prompt"
seg "40 procédures complètes" 160 danger "160 k"
row "En Skills"
seg "8 k" 8 ok
seg "procédures que Claude n'ouvre pas" 152 plain
row "Ces 8 k, vus de près"
seg "40 descriptions, toujours là" 4 claude "4 k"
seg "1 procédure ouverte" 4 ok "4 k"
```

Un script peut s'exécuter **sans être lu** : seule sa sortie coûte alors des tokens, et le calcul se fait de la même façon à chaque fois. Une Skill peut aussi contenir une grande documentation découpée en `aws.md`, `gcp.md` et `azure.md` : Claude n'ouvrira que le fichier utile.

Tout repose sur le niveau 1. Quand Claude décide seul d'ouvrir une Skill, il n'a que **son nom et sa description**. Une Skill mal décrite est comme un document mal indexé : personne ne la trouve. Écris ce que la Skill fait **et quand l'utiliser**, l'usage principal en premier, avec les mots des utilisateurs : « Clôture mensuelle : rapprochement bancaire, écarts, provisions. À utiliser dès qu'on parle de fin de mois. » Dans Claude Code, une personne peut aussi lancer la Skill par son nom. Avec `disable-model-invocation: true`, c'est même le seul moyen : Claude ne voit plus la description et ne lance plus la Skill de lui-même.

Une Skill demande un environnement où Claude peut lire des fichiers et lancer des commandes. Claude Code l'offre. Sur l'API Claude, tu l'obtiens en ajoutant l'outil **code execution** à la requête.

::: example Skill, outil ou MCP server ?
Un **outil** permet d'agir, par exemple de créer un ticket. Un **MCP server** distribue des outils à plusieurs applications. Une **Skill** apporte le savoir-faire : l'ordre des étapes, les contrôles, les règles de l'entreprise. Les trois se combinent : la Skill « clôture mensuelle » dit comment utiliser les outils du serveur comptable.
:::

## Agentic search : différer les documents

Avec l'agentic search, tu ne colles pas les fichiers dans le prompt. Tu donnes à Claude des **outils pour les trouver** : lister, chercher un motif, lire une plage de lignes. Le contexte garde des références légères (chemins, titres, identifiants), et le contenu n'entre que lorsqu'il sert. C'est le chargement au moment voulu (*just-in-time context*).

Claude Code en donne l'exemple. Il charge `CLAUDE.md` au démarrage, parce que ses règles valent pour toute la session. Il ne charge pas le dépôt : il cherche, ouvre trois fichiers et lit les lignes utiles. C'est une stratégie **hybride** (*hybrid strategy*) : un petit socle chargé d'office, le reste au besoin. Elle convient quand une petite partie du contenu sert à chaque fois et que le reste est gros et rare. Ne la confonds pas avec la hybrid search, qui combine recherche par mots et recherche par sens.

Une mémoire persistante peut suivre la même règle, comme dans Claude Code. Un index court est lu au début, et chaque note détaillée s'ouvre quand une tâche la concerne. Voir [contexte et mémoire](#/m/contexte-memoire).

En échange, chaque recherche ajoute un tour d'attente. Un [RAG](#/m/rag) cherche une seule fois dans un index, avant d'appeler Claude. S'il trouve le bon passage du premier coup, il répond en général plus vite.

## Exécution de code : différer les résultats

Les trois premiers mécanismes réduisent ce que tu donnes à Claude **au départ**. L'exécution de code réduit les **résultats d'outils**, qui peuvent finir par occuper presque tout le contexte d'un agent.

Exemple : « trouve les erreurs de la dernière heure et ouvre un ticket par erreur distincte ». Avec des appels directs, Claude reçoit des milliers de lignes de logs, les relit à chaque tour, puis demande un tool call par ticket. Avec l'exécution de code, il écrit un script :

```typescript
const logs = await logging_getLogs({ level: "error", since: ilYaUneHeure });
const uniques = new Map(logs.entries.map((l) => [l.message, l]));
for (const [message, l] of uniques) {
  await ticketing_createIssue({ title: message, body: l.timestamp, priority: "high" });
}
console.log(`${uniques.size} tickets pour ${logs.entries.length} erreurs`);
```

```seq
title: Les gros résultats restent dans la sandbox, Claude ne lit que le résumé
actor c "Claude" claude
actor b "Sandbox" code
actor l "Serveur de logs" ext
actor t "Serveur de tickets" ext
c -> b "un script d'environ 200 tokens"
b -> l "getLogs"
l --> b "des milliers de lignes"
b -> b "regroupe par message"
b -> t "un appel par erreur distincte"
t --> b "tickets créés"
b --> c "une phrase de résumé"
```

Les lignes de logs restent **dans la sandbox**. Claude ne reçoit que la phrase de résumé. Le guide MCP donne un ordre de grandeur. En appels directs, Claude lit plus de 100 000 tokens de résultats. Avec le code, il écrit environ 200 tokens de script et lit une ligne de résumé.

Cette méthode demande une **sandbox**, un environnement isolé sans accès direct au réseau. Quand le script appelle un outil, c'est ton application qui exécute l'appel et qui garde les identifiants. Prends aussi trois précautions :

- **Chaque appel reste soumis aux droits.** Approuver le script n'approuve pas chaque action qu'il lance. Une boucle qui envoie 400 e-mails doit passer le même contrôle qu'un envoi isolé.
- **La sortie d'un serveur est une entrée non fiable pour un autre.** Claude ne voit plus passer les données, donc il ne peut pas remarquer une anomalie.
- **Un script interrompu peut laisser le travail à moitié fait.** Prévois des écritures idempotentes (les rejouer ne crée pas de doublon) et une trace de ce qui est déjà fait.

Sur l'API Claude, cette idée s'appelle **programmatic tool calling**. Elle s'appuie sur l'outil code execution, et le champ `allowed_callers` dit quels outils le script peut appeler. Ce champ guide Claude, mais l'API ne bloque pas un appel direct : garde tes contrôles dans le code de l'outil. Un script ne peut pas appeler les outils du **MCP connector** : passe alors par ton propre client MCP. Il ne peut pas non plus appeler les outils déclarés avec `strict: true`, ni ceux qui pilotent un ordinateur ou un navigateur. Fin 2026, la fonction existe sur l'API Claude et sur les offres cloud opérées par Anthropic. Elle n'existe ni sur Amazon Bedrock, ni dans Managed Agents.

## Comparer les quatre

| | Ce qui est différé | Ce qui reste dans le contexte | Ce que coûte un accès | Échec typique |
|---|---|---|---|---|
| **Tool search** | Définitions d'outils | 3 à 5 outils fréquents et l'outil de recherche | Une étape de recherche | Le mot cherché n'est nulle part dans la définition de l'outil |
| **Skills** | Procédures, références, scripts | Nom et description | Une lecture de fichier | La description est vague, donc Claude n'ouvre jamais la Skill |
| **Agentic search** | Documents, code | Les chemins et les titres des fichiers | Plusieurs tours de recherche et de lecture | Claude cherche au mauvais endroit, ou s'arrête trop tôt |
| **Exécution de code** | Résultats d'outils intermédiaires | Le script et son résumé | L'écriture et l'exécution du script | Une erreur se cache dans des données que Claude n'a pas lues |

## L'effet sur le cache

Le cache est une [correspondance de préfixe](#/m/prompt-caching) : il ne sert que si le début de la requête, le préfixe, n'a pas changé. Or la liste `tools` ouvre la requête. Ajouter ou retirer un outil ordinaire en cours de conversation fait donc tout relire au prix fort.

La découverte progressive évite ce piège parce qu'elle **ajoute à la fin**. Quand Claude trouve un outil différé, sa définition entre dans la conversation, après tout ce qui est déjà en cache. Une Skill s'ajoute de la même façon.

| Action | Effet sur le cache |
|---|---|
| Claude découvre un outil déclaré avec `defer_loading` | Cache conservé |
| Claude ouvre une Skill ou lit un fichier | Cache conservé |
| Ton code ajoute ou modifie dans `tools` un outil différé que Claude n'a pas encore découvert | Cache conservé |
| Ton code ajoute un outil ordinaire dans `tools` au tour 12 | Tout le cache est perdu |
| Ton code retire un outil ordinaire pour « nettoyer » | Tout le cache est perdu |
| `cache_control` posé sur un outil différé | Erreur 400 : pose-le sur un outil non différé |

Sur les modèles récents (Fable 5.1 et 5.2, et tous les modèles 5.5 et 5.6), le cache n'est pas le seul enjeu. Les blocs de thinking, où Claude réfléchit avant de répondre, ne sont valides qu'avec ce qui les précédait, donc avec la même liste `tools`. Si tu changes un outil ordinaire puis renvoies ces blocs, l'API peut refuser la requête avec une **erreur 400**. C'est le comportement par défaut de Fable 5.2, d'Opus 5.6 et de Sonnet 5.6 sur l'API Claude.

Range la requête du plus stable au plus variable. Termine la partie stable par un **cache breakpoint**, le marqueur `cache_control` qui dit jusqu'où mettre en cache :

```python
tools = [RECHERCHE_OUTILS, OUTIL_A, OUTIL_B, *DIFFERES]    # ordre fixe, trié une fois
system = [{"type": "text", "text": REGLES + CATEGORIES,     # règles et catégories d'outils
           "cache_control": {"type": "ephemeral"}}]         # met en cache tools et system
messages = [*historique, {"role": "user", "content": demande}]  # date, client, question
```

Le system prompt cite les catégories d'outils que Claude peut chercher (« Jira, Slack, paie »). Cette liste est stable : elle va avant le breakpoint. La date et le nom du client changent : ils vont après. Une procédure longue et rare ne va ni avant ni après : elle devient une Skill.

Parfois, c'est **ton application** qui décide d'ajouter un outil, par exemple parce que l'utilisateur vient d'obtenir un droit. Tool search n'est alors pas le bon mécanisme. Ajoute à la fin un message `system` avec un bloc `tool_addition`, qui offre un outil, ou `tool_removal`, qui en retire un. L'outil à offrir plus tard est déclaré dès le départ dans `tools`, avec `defer_loading: true`. Sur l'API Claude, le bloc peut aussi contenir la définition d'un outil que tu ne connaissais pas au départ. Ces blocs, en bêta, servent à **contrôler**. Tool search sert à **découvrir**.

::: example Tout charger ou découvrir ? Le calcul complet
On compte en équivalent de tokens d'entrée ordinaires, sur Opus ou Sonnet 5.6. Un token écrit en cache pour cinq minutes compte pour 1,25, un token relu pour 0,05 et un token de sortie pour 5.

**Un agent d'exploitation** fait 20 tours. Il a 58 outils et en utilise 4, qu'il trouve en deux recherches.

- **Tout charger** : 55 000 tokens écrits en cache au premier tour (× 1,25 = 68 750), puis relus 19 fois (× 0,05 × 19 = 52 250).
- **Découvrir** : 8 000 tokens de définitions seulement, écrits (10 000), puis relus 19 fois (7 600).
- **Une recherche** : 100 tokens de requête en sortie (500), plus la relecture de 20 000 tokens de contexte (1 000). Comptons aussi une seconde, le temps que Claude démarre et écrive sa requête.

**Un agent d'accueil** fait 2 tours, utilise ses 8 outils à chaque demande et doit répondre en 2 secondes. Ses définitions pèsent 4 000 tokens, écrits une fois (5 000) et relus une fois (200). Avec la découverte, il finit par les charger toutes, plus 500 tokens pour l'outil de recherche. Son contexte n'est que de 5 000 tokens, donc une recherche y coûte 500 de sortie et 250 de relecture.

| | Exploitation | Accueil |
|---|---|---|
| Tout charger | **121 000** | **5 200** |
| Découvrir, sans les recherches | 17 600 | 5 850 |
| Deux recherches | 3 000 | 1 500 |
| Découvrir, au total | **20 600** | **7 350** |
| Délai en plus | 2 s, réparties sur 20 tours | 2 s, soit tout le délai permis |
| Choix | Découvrir | Charger |

**La règle.** La découverte gagne si deux conditions sont réunies. D'abord, les tokens qu'elle évite coûtent plus que ses recherches : l'agent d'exploitation évite 121 000 - 17 600 = 103 400, contre 3 000 de recherches. Le gain grandit avec le nombre de tours. Ensuite, l'étape en plus tient dans le délai. Pour l'agent d'accueil, deux recherches prendraient à elles seules les 2 secondes.

**Le cache d'abord, si le prix est ton seul problème.** Sans cache, l'agent d'exploitation paierait 20 × 55 000 = 1 100 000 : le cache divise déjà la facture par neuf. Mais si tu manques de **place** ou de **précision**, il n'y change rien, car les 55 000 tokens sont toujours dans le contexte. Refais le calcul avec ton modèle : un token relu compte pour 0,1 sur Haiku 5.5, et pour 0,025 sur Fable 5.2.
:::

## Le risque de ne pas trouver

C'est le défaut propre à la découverte, et il est **silencieux** (*silent failure*). Une recherche sans résultat renvoie une liste vide, pas une erreur. L'agent peut alors répondre qu'il ne sait pas faire, même si l'outil existe.

| Ce qui se passe | Comment le voir dans les traces | Correction |
|---|---|---|
| Claude ne cherche pas | Aucun appel à l'outil de recherche | Écrire dans le system prompt : « tu peux chercher des outils pour Jira, Slack et la paie » |
| La recherche ne renvoie rien | Le résultat est une liste vide | Ajouter à la description les mots des utilisateurs, et commencer le nom de l'outil par celui du service |
| La recherche renvoie le mauvais outil | Le bon outil n'est pas dans les cinq résultats | Fusionner les quasi-doublons, préciser à quoi sert chaque outil |
| La Skill n'est jamais ouverte | Aucune lecture en un mois | Réécrire la description, avec les cas de déclenchement |
| La réponse est juste, mais lente | Claude cherche le même outil à chaque conversation | Charger cet outil d'office |

Mesure la découverte **séparément** du reste, comme l'étape de recherche d'un RAG. Prends 50 demandes réelles, note l'outil attendu, et compte combien de fois il apparaît dans les résultats : c'est le **recall**. S'il est de 80 %, la recherche manque le bon outil dans un cas sur cinq. Améliorer le reste du prompt n'y changera presque rien : corrige d'abord les descriptions.

Quand beaucoup d'équipes publient des outils, fais de cette mesure une **condition de publication**. L'équipe fournit quelques demandes réelles avec son outil, et la CI vérifie qu'il sort dans les premiers résultats, au milieu de **tout** le catalogue. Le test repère aussi un nouvel outil qui prend la place d'un ancien. Une équipe centrale qui réécrirait les descriptions à la main ne suivrait pas la croissance du catalogue.

## Capability bloat : quand différer cache le vrai problème

Le **capability bloat** (l'excès de capacités) est l'accumulation d'outils et de droits « au cas où ». Chaque équipe ajoute un serveur, personne n'en retire. Avec tool search, cette accumulation ne pèse presque plus sur le contexte. Le danger est là : tu cesses de la voir.

Un outil différé reste **appelable**. Une injection dans un document peut pousser Claude à le chercher puis à l'utiliser. Il fait donc partie de la surface d'attaque (*attack surface*). Applique toujours cet ordre :

1. **Retirer** ce qui ne sert pas. Les logs le montrent, avec zéro appel en 90 jours.
2. **Fusionner** les quasi-doublons. Un `search_issues` avec un paramètre `status` remplace trois outils.
3. **Cloisonner** par rôle (*scoping*). Un subagent de facturation n'a que les outils de facturation.
4. **Différer** ce qui reste, s'il est utile mais rare.

::: case L'agent d'exploitation et ses 140 outils
**Situation.** Un agent d'astreinte est relié à neuf MCP servers, soit 140 outils et environ 98 000 tokens de définitions. Sur une fenêtre de 200 000 tokens, la compaction se déclenche au milieu des incidents. Dans 22 % des cas, l'agent prend le mauvais outil. Le cache fonctionne bien.

**Ce qu'on élimine.** Le prix n'est pas la contrainte, puisque le cache fonctionne. Un modèle avec une fenêtre plus grande donnerait de la place, mais laisserait 140 outils en concurrence. Un guide de choix dans le system prompt prendrait encore de la place.

**Décision.** L'inventaire vient d'abord : 61 outils n'ont jamais été appelés, et 14 font double emploi. On les retire de l'allowlist, la liste des outils permis. Il en reste 65. Les 5 plus fréquents sont chargés d'office, les 60 autres sont différés. Le system prompt cite les catégories disponibles. Les définitions visibles tombent à environ 4 000 tokens, plus 2 000 pour les outils découverts dans un incident type.

**Comment on valide.** Sur 100 incidents rejoués, on mesure le recall de la recherche, le choix du bon outil et le temps de résolution. Le recall initial est de 84 %. Dix descriptions réécrites avec le vocabulaire des alertes le portent à 97 %.

**Ce qu'on n'a pas fait.** Différer les 140 outils sans les trier aurait libéré le contexte. Mais les doublons auraient continué à causer des erreurs, et 61 outils sans usage seraient restés à la portée d'une injection.
:::

```stack
title: Le tri retire plus de la moitié des 140 outils, avant même de différer
caption: En pointillé, les outils retirés. En vert, les outils différés. En rose, les 5 outils chargés d'office.
row "Au départ : Claude voit tout"
seg "140 outils en concurrence" 140 danger
row "Après : 75 outils retirés, 60 différés, 5 chargés d'office"
seg "jamais appelés" 61 plain "61"
seg "doublons" 14 plain "14"
seg "trouvés au besoin" 60 ok "60"
seg "chargés d'office" 5 claude "5"
```

## Nommer la contrainte avant le remède

| Ce qui gêne vraiment | Remède | Ce qu'il ne règle pas |
|---|---|---|
| Le prix, ou l'attente avant la réponse | Mettre en cache | Tous les outils restent dans le contexte : Claude choisit toujours aussi mal |
| La place, ou le choix de l'outil | Différer | Un outil destructeur reste appelable |
| Le risque d'une action non voulue | Retirer l'outil | Si l'outil sert parfois, il faut le garder derrière une approbation |

À l'examen, un énoncé décrit souvent la gêne d'une ligne de ce tableau et propose le remède d'une autre ligne.

## Pièges d'examen

- **« Passer à une fenêtre plus grande »** répond au manque de place, pas aux erreurs de choix entre outils semblables.
- **« Activer le cache »** réduit le prix de 55 000 tokens de définitions. Il ne libère aucune place.
- **« Tout différer pour économiser »** est une erreur avec un petit catalogue très utilisé : chaque demande paierait une étape de recherche pour retrouver les mêmes outils.
- **« Mettre la règle de conformité dans une Skill »** la rend facultative. Une règle permanente reste dans le system prompt, et une garantie va dans le code.
- **« Modifier la liste `tools` à chaque tour selon la question »** imite tool search à la main, mais perd le cache à chaque tour.
- **« Les outils différés sont hors de portée »** est faux. Pour interdire, on retire.
- Si l'énoncé dit **« l'agent affirme ne pas pouvoir »** après le passage à tool search, soupçonne les descriptions avant le modèle.

## Fiche de révision

| À savoir | Valeur ou règle |
|---|---|
| Charger d'office | Ce qui est petit, utilisé presque toujours ou obligatoire |
| Différer | Ce qui est gros **et** rare |
| Activer tool search | Dès 10 outils ou 10 000 tokens de définitions, ou si Claude se trompe d'outil |
| Calcul | Découvrir est rentable si les tokens évités coûtent plus que les recherches, et si l'étape en plus tient dans le délai |
| Baisse de précision | Au-delà de 30 à 50 outils visibles, Claude choisit moins bien |
| Outils à ne pas différer | Les 3 à 5 outils les plus fréquents, et l'outil de recherche |
| Résultats de recherche | 5 outils au plus par défaut. Si rien ne correspond, la liste est vide, sans erreur |
| `defer_loading` | L'outil sort du contexte, mais tu l'envoies toujours dans la requête |
| Cache | Il tient, car l'outil découvert s'ajoute à la fin. Ne mets pas `cache_control` sur un outil différé : erreur 400 |
| Changer un outil ordinaire en route | Tu perds le cache. Sur un modèle récent, renvoyer les blocs de thinking peut donner une erreur 400 |
| Skill, trois niveaux | Claude voit le nom et la description, ouvre `SKILL.md` au besoin, puis les fichiers et scripts |
| Liste des Skills dans Claude Code | Elle dispose de 1 % de la fenêtre par défaut. Au-delà, les moins utilisées perdent leur description |
| Script d'une Skill | Exécuté sans être lu : seule sa sortie entre dans le contexte |
| Exécution de code | Un script traite les gros résultats hors du contexte. Chaque appel reste soumis aux droits |
| Qui change les outils | Claude en trouve avec tool search. Ton application en ajoute ou en retire avec `tool_addition` et `tool_removal` |
| Mesure à suivre | La part de demandes réelles où la recherche trouve le bon outil (recall) |
| Catalogue trop gros | Retire l'inutile, fusionne les doublons, cloisonne par rôle, puis diffère le reste |

**Le réflexe** : nomme d'abord la contrainte. Contre le prix, mets en cache. Pour la place ou la précision, diffère. Pour la sécurité, retire l'outil.
