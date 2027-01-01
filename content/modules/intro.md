---
id: intro
title: Introduction
summary: "Le minimum avant de commencer : ce qu'est une IA, ce qu'est Claude, ce qu'est le contexte, et les mots qui reviennent dans les questions."
intro: "Dix minutes pour poser les mots. Rien ici n'est à l'examen tel quel, mais tout le reste s'appuie dessus."
minutes: 10
horsExamen: true
objectives: []
sources:
  - title: Glossary (Claude Docs)
    url: https://platform.claude.com/docs/en/about-claude/glossary
  - title: Models overview (Claude Docs)
    url: https://platform.claude.com/docs/en/models/overview
  - title: Context windows (Claude Docs)
    url: https://platform.claude.com/docs/en/build-with-claude/context-windows
  - title: Tool use with Claude (Claude Docs)
    url: https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview
  - title: Building effective agents (Anthropic)
    url: https://www.anthropic.com/engineering/building-effective-agents
---

## En une minute

- Un **LLM** (Large Language Model) est un programme qui écrit la suite d'un texte, un token à la fois. **Claude** en est un, créé par Anthropic.
- Il répond avec ce qu'il a appris à l'entraînement et ce que tu lui mets sous les yeux : le **contexte**.
- Il peut se tromper avec beaucoup d'assurance. On appelle cela une **hallucination**.
- Pour le faire répondre sur tes documents, on cherche les bons passages et on les ajoute au contexte : c'est le **RAG**.
- Avec des **outils** et une boucle, le modèle devient un **agent**. Il faut alors le tester et l'encadrer.

## Une IA, un LLM : de quoi parle-t-on ?

**IA** (intelligence artificielle) est un mot très large. Il désigne tout programme qui fait une tâche qui semblait demander de l'intelligence : reconnaître un visage, recommander un film, jouer aux échecs.

Le **machine learning** (apprentissage automatique) est une façon de fabriquer ces programmes. Au lieu d'écrire les règles à la main, on montre des milliers d'exemples, et le programme en tire les règles lui-même. Un filtre anti-spam apprend ainsi à partir de mails déjà triés.

Un **LLM** (*Large Language Model*, grand modèle de langage) est un programme de machine learning entraîné sur une énorme quantité de texte. Il reçoit du texte et il en écrit. Claude est un LLM. Dans la suite du cours, « le modèle » désigne un LLM.

```flow
title: Trois mots emboîtés, du plus large au plus précis
caption: Tout LLM est du machine learning, et tout machine learning est de l'IA. L'inverse est faux.
dir: TB
node a "IA\nfaire une tâche qui demande de l'intelligence" plain
node m "Machine learning\napprendre à partir d'exemples" data
node l "LLM\nlire et écrire du texte" claude
a -> m "dont"
m -> l "dont"
```

## Comment un LLM écrit

Un LLM ne rédige pas sa réponse d'un bloc. Il lit ton texte, devine le morceau suivant le plus plausible, l'ajoute, puis recommence, jusqu'à la fin de la réponse.

Ces morceaux s'appellent des **tokens** : un mot, ou un bout de mot. Les tokens servent à mesurer la longueur d'un texte et à facturer. Ceux que le modèle lit sont les tokens d'entrée, ceux qu'il écrit sont les tokens de sortie. Plus la réponse est longue, plus tu attends (c'est la **latency**) et plus tu paies.

```flow
title: Le modèle ajoute un token, puis repart de tout le texte pour choisir le suivant
caption: C'est pour cette raison qu'une réponse s'affiche petit à petit (streaming).
dir: TB
node t "Ton texte\n« La capitale de la France est »" human
node m "Modèle\ndevine le token suivant" claude
node s "Token ajouté\n« Paris »" ok
t -> m
m -> s
s --> m "on recommence"
```

Deviner la suite la plus plausible n'est pas la même chose que dire la vérité. Quand l'information lui manque, le modèle peut produire une réponse fausse, précise et très assurée : une **hallucination**. Pour un fait important, on lui fournit la source, ou on vérifie.

## Claude, le modèle d'Anthropic

**Claude** est la famille de LLM créée par l'entreprise **Anthropic**. Elle existe en plusieurs tailles, appelées des **tiers** : Haiku (rapide et économique), Sonnet (équilibré), Opus et Fable (les plus capables). La leçon suivante les compare.

On utilise le même modèle par plusieurs portes :

```flow
title: Le même Claude, trois portes d'entrée
caption: Un SDK (Software Development Kit) est une bibliothèque qui appelle l'API à ta place, par exemple en Python.
dir: TB
node c "Claude\nle modèle" claude
node a "Application\nclaude.ai, pour discuter" human
node p "API\nton programme l'appelle" code
node k "Claude Code\nun agent qui code avec toi" data
c -> a
c -> p
c -> k
```

L'**API** (*Application Programming Interface*) est la porte pour les programmes : ton code envoie une requête, Claude renvoie une réponse. Les deux certifications parlent surtout de ce qu'on construit avec cette API, et de Claude Code.

## Le contexte : tout ce qu'il voit

Le **prompt** est ce que tu demandes. Le **system prompt** contient les consignes de départ, écrites par le développeur : le rôle, les règles, le format attendu. Le **contexte** est l'ensemble de ce que le modèle lit pour répondre : system prompt, conversation, documents joints, résultats d'outils.

La **context window** (fenêtre de contexte) est la taille maximale de ce contexte, comptée en tokens. La réponse y prend aussi de la place. Cette fenêtre est grande, mais pas infinie, et la remplir de choses inutiles rend les réponses moins précises.

```stack
title: La context window contient tout ce que le modèle lit et écrit
caption: Les proportions changent d'une requête à l'autre.
row "Une requête"
seg "system prompt" 15 human
seg "conversation" 20 data
seg "documents" 30 code
seg "réponse" 15 claude
seg "libre" 20 plain
```

Le modèle n'a **pas de mémoire** d'une requête à l'autre. En général, l'application renvoie donc toute la conversation à chaque message. Quand un outil « se souvient » de toi, c'est qu'il a enregistré des informations et qu'il les remet dans le contexte. Discuter avec Claude ne modifie pas le modèle.

```seq
title: À chaque message, l'application renvoie toute la conversation
actor u "Toi" human
actor a "Application" code
actor c "Claude" claude
u -> a "message 1"
a -> c "message 1"
c --> a "réponse 1"
u -> a "message 2"
a -> c "message 1, réponse 1, message 2"
c --> a "réponse 2"
```

Renvoyer le même début à chaque fois coûte cher. Le **prompt caching** permet de réutiliser ce début identique à prix réduit : une [leçon entière](#/m/prompt-caching) lui est consacrée.

## Quand il ne sait pas : le RAG

Le modèle a appris à partir de textes qui s'arrêtent à une date : le **knowledge cutoff**. Il ignore ce qui s'est passé ensuite. Il ne connaît pas non plus tes documents internes.

La réponse habituelle s'appelle **RAG** (*Retrieval-Augmented Generation*, génération augmentée par la recherche). Avant de répondre, on cherche dans tes documents les passages qui parlent du sujet, on les place dans le contexte, et le modèle répond à partir d'eux. Il peut alors indiquer d'où vient chaque information : ce sont les **citations**.

```flow
title: RAG, chercher d'abord et répondre ensuite
caption: Le modèle n'est pas réentraîné. On lui donne à lire, au moment de la question.
dir: TB
node q "Question" human
node r "Recherche\ndans tes documents" code
node c "Contexte\nquestion et passages trouvés" data
node m "Claude" claude
node a "Réponse\navec ses sources" ok
q -> r
r -> c
c -> m
m -> a
```

Pour chercher par le sens et pas seulement par les mots, on utilise souvent des **embeddings** : chaque texte devient une liste de nombres, et deux textes proches par le sens ont des listes proches.

::: example Sans RAG et avec RAG
Tu demandes : « Combien de jours de télétravail ai-je le droit de prendre ? ». Sans document, le modèle donne une règle plausible qui n'est pas la tienne. Avec le bon extrait du règlement dans le contexte, il répond avec ta règle et cite le passage.
:::

## Agir : les outils et les agents

Seul, un modèle ne fait qu'écrire. Le **tool use** (utilisation d'outils) lui permet d'agir. Tu lui décris des fonctions, et il demande d'en appeler une. En général, c'est ton programme qui l'exécute et qui lui renvoie le résultat.

Un **agent** est un modèle qui enchaîne ces appels en boucle : il regarde où il en est, choisit une action, lit le résultat, et recommence jusqu'à atteindre l'objectif. Un **workflow** suit au contraire un chemin écrit d'avance.

```flow
title: Un agent tourne en boucle jusqu'à ce que l'objectif soit atteint
caption: Le programme qui fait tourner cette boucle s'appelle le harness.
dir: TB
node g "Objectif" human
node m "Modèle\nchoisit la prochaine action" claude
node o "Outil\nchercher, lire, modifier" code
node f "Terminé\nréponse finale" ok
g -> m
m -> o "appelle"
o --> m "résultat"
m -> f "fini"
```

Trois autres mots reviennent souvent :

- **MCP** (*Model Context Protocol*) : une prise standard pour brancher un modèle sur des outils et des données, sans recoder le branchement à chaque fois.
- **Subagent** : un agent lancé par un autre pour une partie du travail, avec son propre contexte.
- **Skill** : un dossier d'instructions que l'agent charge seulement quand la tâche le demande.

## En production : vérifier et protéger

Un système qui marche sur trois essais n'est pas encore un système fiable. Quelques mots pour la suite :

- **Eval** : un test rejouable, avec des cas, des résultats attendus et un score. On le rejoue à chaque changement de modèle ou de prompt.
- **Guardrail** : un garde-fou autour du modèle, qui filtre, bloque ou limite.
- **Prompt injection** : un texte lu par le modèle (message, mail, page web) contient des ordres, souvent cachés, pour le détourner.
- **Human-in-the-loop** (HITL) : un humain valide avant une action qu'on ne peut pas annuler.
- **Trace** : le journal détaillé des appels, des outils et des réponses, qu'on lit quand quelque chose a mal tourné.
- **Rate limit** : le plafond de requêtes et de tokens par minute. Au-delà, l'API répond par une erreur 429.
- **Fallback** : la solution de secours quand le premier choix échoue. **Rollback** : le retour à la version précédente.

```flow
title: Des contrôles avant et après le modèle, et un humain pour l'irréversible
dir: TB
node u "Demande\nutilisateur ou document" human
node g "Guardrail d'entrée" danger
node m "Claude" claude
node d "Droits des outils\net contrôle de sortie" danger
node h "Humain\nsi irréversible" human
node a "Action ou réponse" ok
u -> g
g -> m
m -> d
d -> h "irréversible"
d -> a "réversible"
h -> a "validé"
```

## Fiche de révision

| Le mot | En clair |
|---|---|
| LLM | Modèle qui lit et écrit du texte, un token à la fois |
| Token | Mot ou bout de mot. Il sert à mesurer la taille d'un texte et son prix |
| Prompt, system prompt | Le prompt est la demande. Le system prompt donne les consignes de départ du développeur |
| Context window | Taille maximale de ce que le modèle lit et écrit dans une requête |
| Hallucination | Réponse fausse mais assurée |
| Knowledge cutoff | Date à laquelle s'arrêtent les connaissances du modèle |
| RAG | Chercher les bons passages dans des documents, puis répondre avec eux |
| Embedding | Liste de nombres qui représente le sens d'un texte |
| Tool use | Le modèle demande à ton programme d'appeler une fonction |
| Agent, workflow | Dans un agent, le modèle choisit le chemin. Dans un workflow, le chemin est écrit d'avance |
| Harness | Le programme qui fait tourner l'agent |
| MCP | Prise standard vers des outils et des données |
| Subagent, Skill | Un subagent est un agent lancé par un autre agent. Une Skill est un dossier d'instructions chargé à la demande |
| Hook | Une action que tu définis, souvent un script, lancée automatiquement à un moment précis |
| Plugin | Un paquet de Skills, de hooks et d'autres réglages à partager |
| Sandbox | Espace isolé où un agent peut agir sans abîmer le reste |
| Compaction | Résumer l'historique quand le contexte devient trop long |
| Streaming | La réponse arrive petit à petit au lieu d'un bloc |
| Refusal | Le modèle, ou un filtre, refuse de répondre |
| Eval, grader | Une eval est un test rejouable. Le grader est ce qui la note |
| Golden set | Jeu de cas de référence dont on connaît la bonne réponse |
| Guardrail, classifier | Un guardrail est un garde-fou. Un classifier est un filtre qui range un texte dans une catégorie |
| Gateway | Serveur par lequel passent tous tes appels à l'API |
| Workspace, tenant | Un workspace est un espace séparé dans ton compte. Un tenant est un client d'un service partagé |
| Canary | Essayer une nouveauté sur une petite part du trafic |

Un autre mot t'échappe pendant une question ? Le [glossaire](#/glossaire) les reprend.

::: case L'assistant qui invente une règle de remboursement
**Situation.** Un assistant de boutique répond à un client que les retours sont gratuits pendant 60 jours. La vraie règle est de 14 jours, et le modèle ne l'a jamais reçue.

**Ce qui s'est passé.** Sans l'information dans son contexte, le modèle a produit une réponse plausible : une hallucination.

**Décision.** Donner la règle au modèle (dans le system prompt, ou par RAG si les documents sont nombreux), lui demander de le dire quand il ne sait pas, et ajouter ce cas aux evals.
:::
