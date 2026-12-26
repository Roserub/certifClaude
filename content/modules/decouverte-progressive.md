---
id: decouverte-progressive
title: Découverte progressive ou tout charger
summary: Décider ce que Claude voit dès le départ et ce qu'il va chercher, en comptant les tokens, le cache et le risque de passer à côté.
minutes: 40
objectives: [A3.7, D1.4, A2.5]
sources:
  - title: Tool search tool (Claude Docs)
    url: https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-search-tool
  - title: Agent Skills, niveaux de chargement (Claude Docs)
    url: https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview
  - title: Bonnes pratiques pour les clients MCP
    url: https://modelcontextprotocol.io/docs/2026-07-28/develop/clients/client-best-practices
  - title: MCP connector (Claude Docs)
    url: https://platform.claude.com/docs/en/agents-and-tools/mcp-connector
---

## En une minute

- Tout ce qui est chargé d'entrée se paie **à chaque requête**, prend de la place et brouille le choix du modèle. Tout ce qui est différé peut **ne pas être trouvé**.
- **Charge d'office** ce qui sert presque toujours, ce qui est petit, et tout ce qui doit s'appliquer à coup sûr. **Diffère** ce qui est gros et rare.
- Quatre mécanismes font la même chose sur des contenus différents : **tool search** (définitions d'outils), **Skills** (procédures), **recherche agentique** (fichiers), **exécution de code** (résultats intermédiaires).
- `defer_loading` garde le cache intact : l'outil découvert s'ajoute **à la fin**, pas en tête.
- Avant de différer une capacité, demande-toi si elle doit **exister**. Un outil caché reste appelable.

## Le problème, avec des chiffres

Tu branches cinq serveurs MCP courants sur un agent : GitHub, Slack, Sentry, Grafana et Splunk. La documentation d'Anthropic donne l'ordre de grandeur : environ **55 000 tokens de définitions d'outils**, avant que l'utilisateur ait écrit un mot.

```stack
title: La découverte rend 47 000 tokens avant le premier message
caption: Exemple sur une fenêtre de 200 000 tokens, mêmes capacités dans les deux cas. Le system prompt compte pour 5 k.
row "Tout charger : 60 k déjà pris"
seg "outils + system" 60 danger "55 k + 5 k"
seg "libre" 140 plain "140 k"
row "Découverte progressive : 13 k déjà pris"
seg "13 k" 13 ok
seg "rendus" 47 plain "47 k"
seg "libre" 140 plain "140 k"
```

Trois dégâts s'additionnent :

1. **Le coût et l'attente.** Ces tokens sont relus à chaque tour.
2. **La place.** L'historique et les documents ont moins d'espace, donc la compaction arrive plus tôt.
3. **La précision.** Au-delà de 30 à 50 outils visibles, Claude choisit moins bien. `search_issues`, `find_issues` et `query_events` se ressemblent, et il doit trancher sur des descriptions.

Le troisième dégât est celui qu'on oublie. Une fenêtre plus grande règle la place, pas la confusion.

::: key
La découverte progressive échange un **coût certain** (tout relire à chaque tour) contre un **risque** (ne pas trouver). Elle gagne quand le catalogue est gros et que chaque tâche n'en utilise qu'une petite part.
:::

## Décider : taille et fréquence

Deux questions suffisent pour la plupart des contenus. Est-ce gros ? Est-ce que presque chaque requête s'en sert ?

```matrix
title: Diffère ce qui est gros et rare, charge le reste
x "Part des requêtes qui l'utilisent" "faible" "forte"
y "Taille" "petite" "grande"
tl "Différer" "Tool search, Skill, fichier lu au besoin" ok
tr "Charger et mettre en cache" "Le corpus sert à chaque fois : payer la lecture en cache" claude
bl "Charger" "La recherche coûterait plus que le contenu"
br "Charger" "System prompt, outils de base" claude
```

Une troisième question peut renverser la réponse : **que se passe-t-il si Claude ne le charge pas ?** Une règle de sécurité, une obligation légale ou un format imposé doit être présent à chaque fois. Tu ne la mets pas derrière une recherche, même si elle est longue. Et si elle doit être garantie, elle devient un contrôle dans ton code.

| Contenu | Décision | Raison |
|---|---|---|
| 6 outils, tous utilisés dans chaque tâche | Charger | Rien à économiser, un aller-retour à perdre |
| 140 outils, 3 ou 4 par tâche | Différer, garder 3 à 5 outils fréquents | Le gros du catalogue est inutile à chaque instant |
| Contrat de 60 000 tokens interrogé cent fois dans l'heure | Charger, avec un breakpoint de cache | Chaque question en a besoin, et la relecture en cache coûte peu |
| 30 procédures internes, une utilisée par demande | Skills | Seules les descriptions restent présentes |
| Dépôt de 2 millions de tokens | Recherche agentique | Il ne tient dans aucune fenêtre |
| « Ne jamais donner de conseil médical » | System prompt, plus un garde-fou | Doit s'appliquer sans avoir été cherché |

Des seuils pour démarrer : tool search devient intéressant à partir d'une dizaine d'outils ou de **10 000 tokens** de définitions. Le guide des clients MCP propose de basculer quand les définitions dépassent 1 à 5 % de la fenêtre.

## Tool search : différer les outils

Tu déclares **tous** les outils dans la requête, comme d'habitude. Tu marques ceux qui peuvent attendre avec `defer_loading: true`, et tu ajoutes l'outil de recherche. Claude ne voit au départ que l'outil de recherche et les outils non différés.

```seq
title: La définition arrive à la fin, au moment où Claude en a besoin
actor t "Ton code" code
actor a "API Claude" claude
actor c "Claude" claude
t -> a "requête : 140 définitions, 135 différées"
a -> c "5 outils + l'outil de recherche"
c -> a "cherche « ticket create »"
a --> c "3 définitions ajoutées à la fin"
note c "choisit crm_create_ticket"
c -> t "tool_use normal"
t --> a "tool_result, puis la suite"
```

```python
tools = [
    {"type": "tool_search_tool_bm25_20251119", "name": "tool_search_tool_bm25"},
    {**OUTIL_RECHERCHE_CLIENT},                       # fréquent : chargé d'office
    *[{**o, "defer_loading": True} for o in CATALOGUE],  # rares : trouvés au besoin
]
```

Pour un serveur MCP passé par le connector, le réglage se fait sur l'ensemble du serveur, avec des exceptions :

```json
{
  "type": "mcp_toolset",
  "mcp_server_name": "crm",
  "default_config": { "defer_loading": true },
  "configs": { "crm_search_customers": { "defer_loading": false } }
}
```

Ce qu'il faut savoir pour s'en servir :

- **Deux variantes.** Avec `regex`, Claude écrit un motif. Avec `bm25`, il écrit une requête en langage naturel. Les deux cherchent dans les noms, les descriptions et les arguments.
- **Cinq résultats par défaut.** Claude peut en demander plus.
- **Au moins un outil non différé.** Tout différer renvoie une erreur 400.
- **Ta propre recherche est possible.** Un outil à toi renvoie des blocs `tool_reference`, par exemple après une recherche par embeddings (par le sens plutôt que par les mots) ou un filtre sur les droits de l'utilisateur.
- **La recherche intégrée tourne chez Anthropic**, dans la même requête. Tu paies une étape de génération en plus. Une recherche maison ajoute un aller-retour complet avec ton code.
- **Pas partout.** Fin 2026, presque toutes les plateformes de la Messages API ont la recherche intégrée. Sur le service `bedrock-runtime` d'AWS, elle passe par InvokeModel, pas par Converse. Managed Agents ne la propose pas : réduis par allowlist et par sous-agents.

::: example Quand l'étape en plus coûte trop cher
Un assistant vocal doit commencer à répondre en moins de deux secondes. 90 % des demandes visent trois outils sur quarante. Différer les quarante impose une recherche à presque chaque appel, donc une attente que l'utilisateur entend. Charger ces trois outils et différer les trente-sept autres garde neuf réponses sur dix sans étape supplémentaire. La latence est ici la contrainte qui décide, pas le contexte.
:::

Dans Claude Code et l'Agent SDK, la recherche d'outils est active par défaut et diffère les outils MCP. `alwaysLoad: true` sur un serveur les garde présents.

::: trap `defer_loading` n'allège pas la requête HTTP
Tu envoies toujours toutes les définitions à chaque appel : l'API en a besoin pour chercher. Ce qui diminue est ce qui entre **dans le contexte du modèle**. Retirer une définition de `tools` pour « alléger » provoque une erreur dès que l'historique y fait référence.
:::

## Skills : différer les procédures

Une Skill est un dossier avec un fichier `SKILL.md`. Elle se charge en **trois niveaux**.

```flow
title: Une Skill se paie niveau par niveau
caption: Chaque niveau n'est payé que si le précédent a conduit jusqu'à lui.
dir: TB
node n1 "Niveau 1 : nom, description\ntoujours là, environ 100 tokens" claude
node n2 "Niveau 2 : SKILL.md\nlu quand la tâche correspond" ok
node n3 "Niveau 3 : fichiers joints\nlus un par un, au besoin" data
node s "Niveau 3 : scripts\nexécutés, seule la sortie entre" code
n1 -> n2 "la description correspond"
n2 -> n3 "le corps y renvoie"
n2 -> s "étape mécanique"
```

Prenons 40 procédures de 4 000 tokens. Toutes dans le system prompt, elles pèsent **160 000 tokens**. En Skills, il reste 40 descriptions d'environ 100 tokens, soit **4 000 tokens**, plus 4 000 pour celle qui sert.

```stack
title: Quarante procédures : 160 000 tokens, ou 8 000
row "Tout dans le system prompt"
seg "40 procédures complètes" 160 danger "160 k"
row "En Skills"
seg "8 k" 8 ok
seg "jamais lu pour cette demande" 152 plain "152 k"
```

Le niveau 3 apporte deux choses. Un script s'exécute **sans être lu**, donc son code ne coûte rien et son résultat est reproductible. Et une Skill peut porter une grande documentation découpée : `aws.md`, `gcp.md`, `azure.md`, dont un seul fichier sera ouvert.

Tout repose sur le niveau 1. Claude décide de charger la Skill **sur sa seule description**. Une description vague est l'équivalent d'un document mal indexé. Écris ce que la Skill fait **et quand l'utiliser**, avec les mots des utilisateurs : « Clôture mensuelle : rapprochement bancaire, écarts, provisions. À utiliser dès qu'on parle de fin de mois. »

::: example Skill, outil ou serveur MCP ?
Un **outil** donne une capacité d'agir : créer un ticket. Un **serveur MCP** distribue des outils à plusieurs applications. Une **Skill** apporte le savoir-faire : dans quel ordre, avec quels contrôles, selon la règle de l'entreprise. Les trois se combinent : la Skill « clôture mensuelle » dit comment utiliser les outils du serveur comptable.
:::

## Recherche agentique : différer les documents

Au lieu de coller des fichiers dans le prompt, tu donnes à Claude des **moyens de les trouver** : lister, chercher un motif, lire une plage de lignes. Le contexte garde des références légères (chemins, titres, identifiants), et le contenu n'entre que lorsqu'il sert.

Tu l'utilises chaque jour. Claude Code charge `CLAUDE.md` au démarrage, parce que ces règles valent pour toute la session. Il ne charge pas le dépôt : il cherche, ouvre trois fichiers et lit les lignes utiles. C'est une stratégie **mixte**, et c'est souvent la meilleure : un petit socle d'office, le reste au besoin.

La mémoire persistante suit la même règle. Un index court est lu au début, et chaque note détaillée s'ouvre quand une tâche la concerne. Voir [contexte et mémoire](#/m/contexte-memoire).

Le prix à payer est du temps. Chaque recherche est un tour de plus. Sur un corpus où une recherche classique trouve le bon passage du premier coup, un [RAG](#/m/rag) répond plus vite.

## Exécution de code : différer les résultats

Les trois premiers mécanismes allègent l'**entrée**. Celui-ci réduit les **résultats d'outils**, qui finissent souvent par dominer le contexte d'un agent.

Exemple : « trouve les erreurs de la dernière heure et ouvre un ticket par erreur distincte ». En appels directs, Claude reçoit des milliers de lignes de journal, les relit à chaque tour, puis demande les tickets un par un. Avec l'exécution de code, il écrit un script :

```typescript
const logs = await logging_getLogs({ level: "error", since: ilYaUneHeure });
const uniques = new Map(logs.entries.map((l) => [l.message, l]));
for (const [message, l] of uniques) {
  await ticketing_createIssue({ title: message, body: l.timestamp, priority: "high" });
}
console.log(`${uniques.size} tickets pour ${logs.entries.length} erreurs`);
```

```seq
title: Les gros résultats restent dans la sandbox
actor c "Claude" claude
actor b "Sandbox" code
actor l "Serveur de logs" data
actor t "Serveur de tickets" ext
c -> b "un script d'environ 200 tokens"
b -> l "getLogs"
l --> b "des milliers de lignes"
b -> b "regroupe par message"
b -> t "un appel par erreur distincte"
t --> b "tickets créés"
b --> c "une phrase de résumé"
```

Les lignes passent d'un serveur à l'autre **dans la sandbox**. Claude ne reçoit que la dernière phrase. Le guide MCP donne cet ordre de grandeur : plus de 100 000 tokens de résultats en appels directs, contre un script d'environ 200 tokens et une ligne de résumé.

Cette voie a un prix. Elle demande une **sandbox**, un environnement isolé sans réseau direct, et un intermédiaire dans l'hôte qui garde les identifiants et exécute les appels. Trois précautions :

- **Chaque appel reste soumis aux droits.** Approuver le script n'approuve pas chaque action qu'il lance. Une boucle qui envoie 400 mails doit rencontrer la même barrière qu'un envoi isolé.
- **La sortie d'un serveur est une entrée non fiable pour un autre.** Le modèle ne voit plus passer les données, donc il ne peut plus rien remarquer.
- **Un script interrompu laisse des effets partiels.** Il faut des écritures idempotentes et un compte rendu de ce qui est déjà fait.

Sur l'API Claude, cette idée s'appelle **programmatic tool calling**. Elle s'appuie sur l'outil code execution, et tu ouvres chaque outil au script avec `allowed_callers`. Ce champ guide Claude, il n'interdit rien : garde tes contrôles dans le code de l'outil. Un outil fourni par le **MCP connector** ne peut pas être appelé ainsi : passe par ton propre client MCP. Fin 2026, la fonction n'existe ni dans Managed Agents, ni sur Amazon Bedrock, ni sur Vertex AI opéré par Google, ni sur Foundry hébergé par Azure.

## Comparer les quatre

| | Ce qui est différé | Ce qui reste présent | Coût d'un accès | Échec typique |
|---|---|---|---|---|
| **Tool search** | Définitions d'outils | 3 à 5 outils et la recherche | Une étape de recherche | Mot absent des noms et descriptions |
| **Skills** | Procédures, références, scripts | Nom et description | Une lecture de fichier | Description trop vague, jamais déclenchée |
| **Recherche agentique** | Documents, code | Arborescence, chemins | Plusieurs tours | Cherche au mauvais endroit, s'arrête trop tôt |
| **Exécution de code** | Résultats intermédiaires | Script et résumé | Une sandbox | Erreur invisible dans des données jamais lues |

## L'effet sur le cache

Le cache est une [correspondance de préfixe](#/m/prompt-caching), et `tools` est rendu en premier. Ajouter ou retirer un outil dans la liste en cours de conversation fait donc tout relire au prix fort.

La découverte progressive évite ce piège parce qu'elle **ajoute à la fin**. Un outil différé ne figure pas dans le préfixe. Quand Claude le trouve, sa définition entre dans la conversation, après tout ce qui est déjà en cache. Une Skill se comporte de même.

| Action | Effet sur le cache |
|---|---|
| Claude découvre un outil déclaré avec `defer_loading` | Préfixe intact |
| Claude ouvre une Skill ou lit un fichier | Préfixe intact |
| Ton code ajoute un outil ordinaire dans `tools` au tour 12 | Tout est perdu |
| Ton code retire un outil pour « nettoyer » | Tout est perdu |
| `cache_control` posé sur un outil différé | Erreur 400 : pose-le sur un outil non différé |

Concrètement, range la requête du plus stable au plus variable, et ferme chaque couche stable par un breakpoint :

```python
tools = [RECHERCHE_OUTILS, OUTIL_A, OUTIL_B, *DIFFERES]    # ordre fixe, trié une fois
system = [{"type": "text", "text": REGLES + CATEGORIES,     # règles et catégories d'outils
           "cache_control": {"type": "ephemeral"}}]         # ferme tools + system
messages = [*historique, {"role": "user", "content": demande}]  # date, client, question
```

La liste des catégories (« Jira, Slack, paie ») est stable : elle va avant le breakpoint. La date et le nom du client changent : ils vont après. Une procédure longue ne va dans aucune des deux couches, elle devient une Skill. Les découvertes s'ajoutent ensuite dans l'historique, sans toucher aux couches du dessus.

Quand c'est **ton application** qui décide, par exemple parce que l'utilisateur vient d'obtenir un droit, tool search n'est pas le bon mécanisme. Un message `system` ajouté à la fin peut porter un bloc `tool_addition` ou `tool_removal` (bêta). Retiens la distinction : tool search sert à **découvrir**, ces blocs servent à **contrôler**.

::: example Le cache change-t-il la décision ? Le calcul
Un agent fait 20 tours. On compte en tokens d'entrée équivalents, avec une écriture à 1,25 et une lecture à 0,1, pour les seules définitions d'outils.

- **55 000 tokens, sans cache** : 20 × 55 000 = **1 100 000**.
- **55 000 tokens, avec cache** : 68 750 pour l'écriture, puis 19 × 5 500 = 104 500. Total **173 250**.
- **8 000 tokens par découverte, avec cache** : 10 000, puis 19 × 800 = 15 200. Total **25 200**, plus une ou deux étapes de recherche.

Le cache divise déjà la facture par six. Si ton seul problème est le **prix**, commence par lui. S'il te manque de la **place** ou de la **précision**, le cache n'y change rien : les 55 000 tokens sont toujours devant les yeux du modèle.
:::

## Le risque de ne pas trouver

C'est le défaut propre à la découverte, et il est **silencieux**. Une recherche sans résultat renvoie une liste vide, pas une erreur. L'agent répond alors poliment qu'il ne sait pas faire, alors que l'outil existe.

| Ce qui se passe | Comment le voir dans les traces | Correction |
|---|---|---|
| Claude ne cherche pas | Aucun appel à l'outil de recherche | Une ligne dans le system prompt : « tu peux chercher des outils pour Jira, Slack et la paie » |
| La recherche ne renvoie rien | Liste vide | Ajouter à la description les mots des utilisateurs, préfixer les noms par service |
| Elle renvoie le mauvais outil | Le bon est absent des cinq premiers | Fusionner les quasi-doublons, préciser les frontières |
| La Skill n'est jamais ouverte | Zéro lecture en un mois | Réécrire la description, avec les cas de déclenchement |
| Tout va bien, mais c'est lent | Recherche à chaque conversation pour le même outil | Le passer en chargement d'office |

Mesure la découverte **séparément** du reste, comme l'étape de recherche d'un RAG. Prends 50 demandes réelles, note l'outil attendu, et compte combien de fois il apparaît dans les résultats. Si ce rappel est de 80 %, aucune amélioration du prompt ne fera dépasser 80 % de réussite.

Quand beaucoup d'équipes publient des outils, fais de cette mesure une **condition de publication**. L'équipe fournit quelques demandes réelles avec son outil, et la CI vérifie qu'il sort dans les premiers résultats, au milieu de **tout** le catalogue. Le test voit aussi l'outil nouveau qui en cache un ancien. Une équipe centrale qui réécrit les descriptions à la main ne suit pas la croissance.

## Capability bloat : quand différer cache le vrai problème

Le **capability bloat** (l'excès de capacités) est l'accumulation de capacités « au cas où ». Chaque équipe ajoute un serveur, personne n'en retire. Tool search rend cette accumulation supportable pour le contexte, et c'est son danger : on cesse de la voir.

Un outil différé reste **appelable**. Une injection dans un document peut pousser Claude à le chercher puis à l'utiliser. Le catalogue caché fait donc partie de la surface d'attaque. Applique toujours cet ordre :

1. **Retirer** ce qui ne sert pas. Les journaux le disent : zéro appel en 90 jours.
2. **Fusionner** les quasi-doublons. Un `search_issues` avec un paramètre `status` remplace trois outils.
3. **Cloisonner** par rôle. Un sous-agent facturation n'a que les outils de facturation.
4. **Différer** ce qui reste légitime et rare.

::: case L'agent d'exploitation et ses 140 outils
**Situation.** Un agent d'astreinte est relié à neuf serveurs MCP, soit 140 outils et environ 98 000 tokens de définitions. Sur une fenêtre de 200 000 tokens, la compaction se déclenche au milieu des incidents. Dans 22 % des cas, il prend le mauvais outil. Le cache fonctionne et le taux de lecture est bon.

**Ce qu'on élimine.** Le prix n'est pas la contrainte, puisque le cache joue déjà. Un modèle avec une fenêtre plus grande donnerait de la place, mais laisserait 140 outils en concurrence. Allonger le system prompt avec un guide de choix aggraverait les deux problèmes.

**Décision.** D'abord l'inventaire : 61 outils n'ont jamais été appelés, et 14 font double emploi. On les retire de l'allowlist, il en reste 65. Les 5 plus fréquents sont chargés d'office, les 60 autres sont différés. Le system prompt cite les catégories disponibles. Les définitions visibles tombent à environ 4 000 tokens, plus 2 000 pour les outils découverts dans un incident type.

**Comment on valide.** Sur 80 incidents rejoués, on mesure le rappel de la recherche, le choix du bon outil et le temps de résolution. Le rappel initial est de 84 %. Dix descriptions réécrites avec le vocabulaire des alertes le portent à 97 %.

**Ce qu'on n'a pas fait.** Différer les 140 outils sans tri aurait soulagé le contexte en gardant les doublons, donc une partie des erreurs, et 61 capacités sans usage à la portée d'une injection.
:::

```stack
title: Trier d'abord, différer ensuite
caption: Les 140 outils du cas. Plus de la moitié disparaît avant que la découverte entre en jeu.
row "Au départ : tous visibles, tous appelables"
seg "140 outils en concurrence" 140 danger
row "Après le tri"
seg "jamais appelés : retirés" 61 plain "61"
seg "doublons" 14 plain "14"
seg "différés : trouvés au besoin" 60 ok "60"
seg "5" 5 claude
```

Les cinq derniers outils, à droite, sont les seuls que Claude voit d'office.

## Nommer la contrainte avant le remède

```flow
title: Chaque contrainte a son remède
dir: TB
node q "Qu'est-ce qui gêne\nvraiment ?" plain
node p "Le prix\nou l'attente à la lecture" data
node l "La place\nou le choix de l'outil" data
node r "Le risque\nd'une action non voulue" data
node a "Cache\ntout reste visible" claude
node b "Découverte\nmoins de choix visibles" ok
node c "Retrait\nla capacité n'existe plus" danger
q -> p
q -> l
q -> r
p -> a
l -> b
r -> c
```

Un énoncé donne souvent le symptôme d'une colonne et propose le remède d'une autre. Un cache qui fonctionne n'aide pas un agent qui choisit mal. Une découverte réussie ne protège pas d'un outil destructeur.

## Pièges d'examen

- **« Passer à une fenêtre plus grande »** répond au manque de place, pas aux erreurs de choix entre outils semblables.
- **« Activer le cache »** réduit le prix de 55 000 tokens de définitions. Il ne libère aucune place.
- **« Tout différer pour économiser »** échoue sur un petit catalogue : l'étape de recherche coûte plus que les définitions.
- **« Mettre la règle de conformité dans une Skill »** la rend facultative. Une règle permanente reste dans le system prompt, et une garantie va dans le code.
- **« Modifier la liste `tools` à chaque tour selon la question »** est l'imitation manuelle de tool search, sans la protection du cache.
- **« Les outils différés sont hors de portée »** est faux. Pour interdire, on retire.
- Si l'énoncé dit **« l'agent affirme ne pas pouvoir »** après le passage en découverte, cherche un défaut de description avant un défaut de modèle.

## Fiche de révision

| À savoir | Valeur ou règle |
|---|---|
| Charger d'office | Petit, ou utilisé presque toujours, ou obligatoire |
| Différer | Gros **et** rare |
| Seuil tool search | Dès 10 outils ou 10 000 tokens de définitions |
| Baisse de précision | Au-delà de 30 à 50 outils visibles |
| Garder non différés | Les 3 à 5 outils les plus fréquents, et l'outil de recherche |
| Résultats de recherche | 5 par défaut. Liste vide si rien, pas d'erreur |
| `defer_loading` | Réduit le contexte, pas la requête envoyée |
| Cache | L'outil découvert s'ajoute à la fin. Pas de `cache_control` sur un outil différé |
| Skill, trois niveaux | Description, puis `SKILL.md`, puis fichiers et scripts |
| Script d'une Skill | Exécuté sans être lu, seule la sortie entre |
| Exécution de code | Garde les gros résultats hors du contexte. Sandbox et droits par appel |
| Découvrir ou contrôler | Tool search, ou `tool_addition` et `tool_removal` |
| Mesure propre | Rappel de la découverte sur des demandes réelles |
| Ordre contre le bloat | Retirer, fusionner, cloisonner, différer |

**Le réflexe** : nomme la contrainte. Prix, pense cache. Place ou précision, pense découverte. Sécurité, retire la capacité.
