---
id: multi-agents
title: Orchestrateur et subagents
summary: Découper un travail entre plusieurs Claude, garder le contrôle de ce qui revient, et savoir quand un seul agent suffit.
intro: "Un orchestrateur est un Claude qui distribue des morceaux de travail à d'autres Claude, les subagents, puis rassemble leurs résultats."
minutes: 45
objectives: [A1.4, D1.1]
sources:
  - title: "Building multi-agent systems: When and how to use them (Claude)"
    url: https://claude.com/resources/articles/building-multi-agent-systems-when-and-how-to-use-them
  - title: How we built our multi-agent research system (Anthropic)
    url: https://www.anthropic.com/engineering/multi-agent-research-system
  - title: Patterns and problems in multiagent systems (Anthropic)
    url: https://www.anthropic.com/research/multiagent-systems
  - title: Multiagent orchestration (Claude Docs)
    url: https://platform.claude.com/docs/en/managed-agents/multiagent-orchestration
  - title: Advisor tool (Claude Docs)
    url: https://platform.claude.com/docs/en/agents-and-tools/tool-use/advisor-tool
  - title: Subagents in the SDK (Claude Code Docs)
    url: https://code.claude.com/docs/en/agent-sdk/subagents
  - title: Agent teams (Claude Code Docs)
    url: https://code.claude.com/docs/en/agent-teams
  - title: Dynamic workflows (Claude Code Docs)
    url: https://code.claude.com/docs/en/workflows
---

## En une minute

- Un **orchestrateur** découpe le travail, le confie à des **subagents** qui ont chacun leur contexte, puis fait la **synthèse** (*synthesis*). En anglais, l'orchestrateur s'appelle aussi *coordinator* ou *lead agent*, et un subagent, *worker*.
- Trois raisons justifient plusieurs agents : **protéger le contexte**, **paralléliser** des parties indépendantes, **spécialiser** outils et consignes.
- D'ordinaire, un subagent ne connaît ta demande que par son **brief**, le message qui lui confie le travail. L'orchestrateur ne connaît le travail fait que par le **rapport** qu'il reçoit en retour.
- On découpe selon le **contexte nécessaire**, pas selon des métiers imaginaires (planificateur, codeur, testeur).
- La consommation de tokens se multiplie, souvent par 3 à 10. Un seul agent bien outillé reste le choix de départ.
- La panne à craindre est **silencieuse** : un subagent échoue, et la synthèse paraît complète.

## L'idée en un exemple

Tu demandes à Claude de comparer cinq fournisseurs. Un agent seul lit la documentation du premier, 30 000 tokens, puis celle du deuxième, et ainsi de suite. Au cinquième, son contexte contient 150 000 tokens de documentation brute, dont presque rien ne sert à la réponse. Il répond plus lentement, et il risque de confondre les fournisseurs.

Avec des subagents, chacun lit un fournisseur dans son propre contexte et rend 600 tokens : les cinq critères demandés, avec les sources. L'orchestrateur n'a plus que 3 000 tokens à comparer, tous utiles.

```stack
title: Déléguer la lecture garde le contexte libre pour comparer
caption: Ce que l'agent qui compare a dans son contexte, consignes exclues, à l'échelle. Les pages lues par les subagents n'y entrent pas.
row "Un seul agent : 150 000 tokens à trier"
seg "documentation brute des 5 fournisseurs" 150 data
row "Avec 5 subagents : 3 000 tokens de rapports, en vert à gauche"
seg "" 3 ok
seg "place libre pour raisonner" 147 plain
```

Voilà l'essentiel : un subagent est une façon de **jeter du contexte** sans perdre le résultat (*context isolation*).

## Les trois raisons valables

| Raison | Signe concret | Exemple |
|---|---|---|
| Protéger le contexte | La sous-tâche lit beaucoup et rend peu | Chercher la commande d'un client dans 2 000 lignes d'historique |
| Paralléliser | Les parties n'ont pas besoin l'une de l'autre | Analyser 40 contrats, fouiller 6 sources |
| Spécialiser | Trop d'outils, ou des consignes qui se contredisent | Un relecteur sévère à côté d'un rédacteur chaleureux |

La spécialisation est la plus fragile des trois. Avant de séparer des agents parce qu'un seul a trop d'outils, regarde si la [découverte progressive](#/m/decouverte-progressive) suffit : le tool search charge les outils à la demande, et une Skill charge une procédure au moment utile. Tu gardes un seul contexte et tu évites les handoffs, où un agent transmet son travail à un autre.

Hors de ces trois cas, la coordination coûte d'ordinaire plus qu'elle ne rapporte. Anthropic dit avoir vu des équipes passer des mois sur un système multi-agent pour découvrir qu'un meilleur prompt sur un seul agent faisait aussi bien.

## La hiérarchie et le flux de contrôle

```flow
title: Les subagents lisent, le code compte, un seul acteur écrit
caption: L'humain n'intervient que sur l'action qui engage.
dir: TB
node u "Demande" human
node o "Orchestrateur\ndécoupe et délègue" claude
node a "Subagent A\nlit le lot 1" claude
node b "Subagent B\nlit le lot 2" claude
node m "Ton code compte\nlots attendus, reçus, en échec" code
node s "Le même orchestrateur\nfait la synthèse" claude
node h "Approbation" human
node x "Un seul acteur\nexécute l'action" code
u -> o
o -> a "brief"
o -> b "brief"
a -> m "rapport"
b -> m "rapport"
m -> s "rapports et lots manquants"
s -> h "action proposée"
h -> x
```

Cinq choix définissent le flux de contrôle (*control flow*).

**Qui lance ?** Soit Claude décide quand déléguer et à qui, soit ton code lance les subagents, et Claude ne fait que le travail et la synthèse. Si la liste des **lots**, les parts à confier, est connue d'avance, laisse ton code la parcourir : une boucle n'oublie pas le lot 27.

**Attendre ou non ?** Lancer plusieurs subagents d'un coup s'appelle un *fan-out*. En **synchrone**, l'orchestrateur attend ensuite tous les rapports. En **asynchrone**, il continue et traite chaque rapport à son arrivée. C'est le choix par défaut de Claude Code : les subagents de la conversation principale tournent en arrière-plan.

| | Synchrone | Asynchrone |
|---|---|---|
| Convient quand | La synthèse a besoin de tous les rapports | Chaque rapport sert seul, et les durées sont très inégales |
| Ce que tu gagnes | Un seul point de contrôle, une trace simple à lire | Un rapport prêt n'attend pas le plus lent |
| Ce que tu paies | Le plus lent impose sa durée | Suivre l'état de chaque lot, traiter un rapport tardif, lire une trace entremêlée |

Le prix caché de l'asynchrone est la **propagation d'erreurs** (*error propagation*). Si un rapport arrivé tôt est faux et que l'orchestrateur lance trois délégations à partir de lui, les trois sont à annuler ou à refaire. Note donc, pour chaque délégation, de quels rapports elle dépend. Essaie d'abord un timeout et des lots de taille égale. Passe en asynchrone si l'attente **mesurée** reste le goulot d'étranglement (*bottleneck*).

**Que faire du retardataire (*straggler*) ?** En synchrone, fixe un timeout, puis une règle : relancer, continuer en signalant le lot manquant, ou abandonner.

```stack
title: En synchrone, un seul subagent lent fait attendre tout le monde
caption: Neuf subagents partent au même instant. La synthèse attend 300 secondes, ou 90 si un timeout coupe le neuvième.
row "Subagents 1 à 8, côte à côte"
seg "travail" 40 ok "40 s"
seg "rapports prêts, qui attendent" 260 plain "260 s"
row "Subagent 9, en même temps"
seg "travail" 90 claude "90 s"
mark "timeout possible : la synthèse part et signale le lot manquant"
seg "travail qui retarde tout" 210 danger "210 s"
```

**Combien de niveaux ?** Un seul, sauf raison solide. Chaque niveau de plus ajoute un résumé du résumé. Les Managed Agents n'en autorisent d'ailleurs qu'un.

**Combien à la fois ?** Un subagent peut lancer ses propres subagents, et leur nombre s'emballe vite. Claude Code et l'Agent SDK ont trois plafonds (*caps*).

| Plafond | Réglage | Par défaut | Une fois atteint |
|---|---|---|---|
| **Profondeur** (*depth*), le nombre de niveaux | Variable `CLAUDE_CODE_MAX_SUBAGENT_SPAWN_DEPTH`. À `1`, un subagent n'en lance pas d'autre | 3 niveaux | Le subagent du dernier niveau ne peut plus déléguer. Il fait le travail lui-même |
| **Simultanéité** (*concurrency*), le nombre de subagents en même temps | Variable `CLAUDE_CODE_MAX_CONCURRENT_SUBAGENTS` | 64 au plus, 32 avec 4 Go de mémoire ou moins | Le lancement suivant est refusé : `Concurrent subagent limit reached` |
| **Dépense** (*spend*) | Option `maxBudgetUsd` de l'Agent SDK | Aucune limite | Plus aucun subagent ne part, et ceux d'arrière-plan s'arrêtent. L'exécution finit avec le résultat `error_max_budget_usd` |

Aucun des trois ne remplace les autres :

- La **profondeur** ne limite pas le nombre de subagents par niveau. Si chaque agent en lance dix, trois niveaux font 10 + 100 + 1 000, soit 1 110 subagents.
- La **simultanéité** ménage ton rate limit, mais ne réduit pas la dépense totale : les lots refusés seront relancés plus tard.
- La **dépense** plafonnée n'empêche pas soixante lancements d'un coup, qui peuvent épuiser le rate limit et provoquer une rafale d'erreurs 429.

Quand ton propre code lance les subagents, borne leur nombre avec un **sémaphore** (*semaphore*), un compteur de places que l'exemple Python plus bas utilise.

## Où couper

Le bon découpage (*task decomposition*) suit le **contexte** : deux travaux qui ont besoin des mêmes informations restent ensemble.

Un mauvais découpage courant imite un organigramme. Un agent planifie, un autre code, un troisième teste, un quatrième relit. Chacun a besoin de ce que le précédent savait, et n'en reçoit qu'un résumé. Dans un essai d'Anthropic, des subagents ainsi répartis dépensaient plus de tokens à se coordonner qu'à travailler.

```flow
title: Par métier, chaque étape perd du contexte. Par lot, chacun garde le sien entier
dir: TB
group r "Par métier : à éviter" danger
node r1 "Planifie\nconnaît tout le besoin" claude
node r2 "Code\nreçoit un résumé" claude
node r3 "Teste\nreçoit un résumé du résumé" claude
end
group l "Par lot : à préférer" ok
node l0 "Orchestrateur\nun brief complet par lot" claude
node l1 "Subagent 1\nle lot 1 entier" claude
node l2 "Subagent 2\nle lot 2 entier" claude
end
r1 -> r2 "résumé"
r2 -> r3 "résumé"
l0 <-> l1 "brief, rapport"
l0 <-> l2 "brief, rapport"
```

| Bonne frontière | Mauvaise frontière |
|---|---|
| Des sources de recherche indépendantes | Les phases successives d'un même travail |
| Des composants séparés par une interface stable | Deux modules modifiés ensemble |
| Une vérification en boîte noire (*black-box*), qui ne demande que le livrable et les critères | Un relecteur à qui il faut raconter toute l'histoire |
| Un lot de documents par subagent | Un état partagé que tous modifient |

**Une dépendance de données impose un ordre.** Avant de lancer des subagents en parallèle, demande pour chacun de quoi il a besoin pour commencer. Si le chiffrage d'une migration utilise l'inventaire des serveurs, le subagent du chiffrage part après celui de l'inventaire et reçoit son rapport dans le brief. Lancé en même temps, il doit deviner les chiffres, et risque de contredire l'inventaire.

**Le défaut cherché doit tenir dans un lot.** Une faille de sécurité peut naître d'une donnée lue dans un fichier, qui devient dangereuse trois fichiers plus loin. Avec un subagent par fichier, chacun risque de déclarer son morceau correct. Découpe plutôt par donnée venue de l'extérieur : chaque subagent en suit une, de son arrivée à son dernier usage, dans tous les fichiers où elle passe.

La **vérification** est une bonne frontière parce qu'elle a peu besoin de contexte : le livrable, les critères, les outils pour tester. Son défaut connu est de conclure trop tôt (*early victory*) : le vérificateur lance deux tests et déclare que tout va bien. Donne-lui une liste fermée de contrôles, avec des cas qui doivent échouer.

## Le brief d'un subagent

Un subagent ordinaire démarre avec un contexte vierge. Il ne voit ni la conversation, ni ce que l'orchestrateur a déjà écarté. Dans Claude Code, il reçoit en général les fichiers `CLAUDE.md` du projet. Les subagents intégrés Explore (recherche) et Plan (préparation), eux, ne les reçoivent pas au départ.

Claude Code a une exception, le **fork**. Ce subagent hérite de toute la conversation et ne rend que son résultat. Il évite un long brief, mais il emporte aussi tout ce qui encombrait le contexte du parent.

Pour les autres subagents, un bon brief contient six éléments.

| Élément | Ce qu'il évite |
|---|---|
| **Objectif**, et à quoi servira le résultat | Une réponse correcte, mais hors sujet |
| **Contexte utile** : chemins, dates, décisions déjà prises | Des recherches déjà faites, ou une piste déjà écartée |
| **Périmètre**, avec ce qui revient aux autres | Le travail en double |
| **Outils et sources** à privilégier | Des sources faibles, des recherches trop larges |
| **Format du rapport**, avec un statut | Des textes libres impossibles à fusionner |
| **Critère d'arrêt** : limite, et que faire en cas de blocage | Une boucle sans fin, un échec caché |

::: example Le même travail, deux briefs
**Vague** : « Cherche les nouveautés réglementaires en Espagne. »

**Utilisable** : « Trouve les textes publiés entre le 1er et le 30 novembre 2026 qui modifient les obligations de conservation des données de paiement en Espagne. Un autre agent couvre le Portugal, et les règles européennes sont déjà traitées. Sources : journal officiel et site de l'autorité. Rends un JSON : `statut` (`complet`, `partiel` ou `echec`), `sources_consultees`, `textes` (titre, date, URL, phrase clé). Si une source ne répond pas, rends `partiel` et nomme-la. Arrête-toi après 15 recherches. »
:::

Proportionne aussi les moyens à la question. Les premières versions du système de recherche d'Anthropic lançaient parfois 50 subagents pour une question simple. Son prompt donne donc des repères : un agent pour un fait, deux à quatre pour une comparaison, plus de dix pour une recherche complexe. Claude peut s'écarter de ces repères. La limite ferme vient des trois **plafonds** : profondeur, simultanéité, dépense.

## La synthèse et la communication

Quatre règles rendent la synthèse plus fiable.

1. **Compter avant de résumer.** Ton code compare les lots attendus et les rapports reçus. Un lot manquant se signale, il ne se devine pas.
2. **Transmettre des références plutôt que de longs textes.** Le subagent écrit son résultat complet dans un fichier et rend le chemin, un résumé et les chiffres clés. Le détail n'est pas recopié, donc il ne se déforme pas.
3. **Garder la preuve.** Chaque affirmation arrive avec sa source. En cas de contradiction, l'orchestrateur relit les deux sources au lieu de choisir la phrase la plus assurée.
4. **Ne pas refaire le travail.** Si l'orchestrateur refait lui-même la recherche déléguée, tu la paies deux fois.

Un rapport reste une **donnée**, jamais une consigne. Si un subagent lit une page piégée, l'instruction cachée peut voyager dans son rapport jusqu'à l'orchestrateur, qui a souvent plus de droits que lui. Un schéma strict et des subagents sans outil d'écriture limitent ce risque, détaillé dans [injection et menaces](#/m/injection-menaces).

Les agents communiquent surtout par trois canaux : le rapport final, des messages entre agents, ou un espace partagé (fichiers, liste de tâches). Commence par le rapport final. Les échanges directs entre subagents multiplient les messages et rendent la trace difficile à lire.

Le format du rapport est un contrat entre les deux agents. Son point le plus important est la différence entre « rien trouvé » et « pas pu chercher ».

```seq
title: Sans statut dans le rapport, une panne d'outil passe pour une bonne nouvelle
actor o "Orchestrateur" claude
actor w "Subagent" claude
actor t "Site officiel" ext
o -> w "cherche les textes de novembre"
w -> t "recherche"
t --> w "erreur 403, accès refusé"
note o,w "Cas 1 : rapport en prose libre" plain
w --> o "« aucune évolution trouvée »"
note o "la synthèse paraît complète, mais elle est fausse" danger
note o,w "Cas 2 : rapport avec un statut obligatoire" plain
w --> o "statut : echec, raison : 403"
note o "l'échec se voit : le code change de source ou signale le manque" ok
```

Voici ce contrat en code. Trois fonctions sont à écrire pour ton cas : `brief` rédige le message, `sous_agent` fait tourner l'agent et rend sa dernière réponse, `echec` fabrique un `Rapport` au statut `echec`.

```python
class Rapport(BaseModel):
    lot: str
    statut: Literal["complet", "partiel", "echec"]
    sources_consultees: list[str]
    resultats: list[Texte]
    raison: str | None

places = asyncio.Semaphore(5)                     # 5 à la fois, selon ton rate limit

async def lancer(lot) -> Rapport:
    async with places:                            # attend une place, hors du timeout
        try:
            r = await asyncio.wait_for(sous_agent(brief(lot)), timeout=180)
        except Exception as e:                    # délai, 429 persistant, outil en panne
            return echec(lot, repr(e))            # l'échec devient un Rapport
    if r.stop_reason != "end_turn":               # max_tokens, refusal...
        return echec(lot, r.stop_reason)
    return r.parsed_output

rapports = await asyncio.gather(*(lancer(l) for l in lots))
manquants = [r for r in rapports if r.statut != "complet" or not r.sources_consultees]
# La synthèse reçoit les deux listes, et le livrable affiche les lots manquants.
```

## Les approbations humaines dans la hiérarchie

Quand un subagent veut agir, qui donne l'approbation (*approval*) ?

- **L'accord porte sur l'action exacte**, au moment où elle va partir : quel virement, quel montant, demandé par quel agent. Approuver un plan au départ ne vaut pas approbation de tout ce qui suit.
- **Un agent ne donne pas l'accord d'une personne.** Le message « l'utilisateur est d'accord » venu de l'orchestrateur est une affirmation, pas un consentement. Le contrôle se fait dans le harness, hors du modèle.
- **Le mieux est d'avoir moins à approuver.** Donne aux subagents la lecture seule et concentre l'écriture chez un seul acteur. Tu surveilles alors un seul point d'approbation.

Les Managed Agents appliquent cette idée. Quand un subagent appelle un outil réglé sur `always_ask` (approbation à chaque appel), la demande remonte dans le flux principal. Elle porte l'identifiant du *thread* du subagent, c'est-à-dire de sa conversation à lui, et ton application répond à cet endroit unique.

```seq
title: L'accord vient d'une personne, sur l'action exacte, hors du modèle
caption: Les flèches en pointillé sont des réponses.
actor h "Responsable" human
actor c "Ton code" code
actor o "Orchestrateur" claude
actor w "Subagent" claude
o -> w "brief : préparer le remboursement 812"
w -> c "tool call : rembourser 240 €"
note c "approbation exigée : l'outil attend" danger
c -> h "montant, client, agent demandeur, preuve"
h --> c "accord"
c --> w "résultat de l'outil"
w --> o "rapport : fait, référence R-812"
```

## Ce que ça coûte

```stack
title: Un système multi-agent consomme environ quinze fois les tokens d'une conversation
caption: Tokens consommés, une conversation valant 1. Moyennes publiées par Anthropic en juin 2025 sur ses propres usages. C'est un ordre de grandeur, à remesurer chez toi.
row "Une conversation"
seg "1" 1 claude
seg "" 14 plain
row "Un agent"
seg "environ 4" 4 claude
seg "" 11 plain
row "Un système multi-agent"
seg "environ 15" 15 claude
```

Ces moyennes mélangent des tâches différentes. À tâche égale, un système multi-agent consomme en général 3 à 10 fois plus qu'un agent seul. Chaque subagent lit ses consignes et ses outils, redécouvre ce que d'autres savent déjà et rédige un rapport, que l'orchestrateur doit lire. Un subagent ordinaire ne peut pas non plus réutiliser le [cache](#/m/prompt-caching) du parent, car le début de son prompt est différent. Un fork le peut.

| Ce que tu gagnes | Quand c'est vrai |
|---|---|
| Une recherche plus large | La question a beaucoup de branches indépendantes |
| Du temps | Les lots sont vraiment parallèles, et ton rate limit le permet |
| De l'argent | Un gros volume de lecture part vers un modèle bien moins cher |

Sur la vitesse, ne mélange pas deux comparaisons d'Anthropic. Dans son système de recherche, lancer subagents et outils en parallèle plutôt qu'à la suite a réduit la durée jusqu'à 90 % sur des questions complexes. Mais face à un agent seul, un système multi-agent est souvent plus long, car il fait plus de travail en tout.

Le nombre de subagents joue aussi sur la réussite. Si chacun réussit à 95 %, et que leurs échecs sont indépendants, dix subagents réussissent **tous** dans 60 % des cas environ (0,95 multiplié dix fois par lui-même). Quatre exécutions sur dix ont donc au moins un échec : prévois l'échec partiel.

## Quand rester à un seul agent

- Les étapes dépendent l'une de l'autre, et tout tient dans un seul contexte.
- Les parties modifient le même fichier, le même état, la même décision.
- La tâche se fait en quelques tool calls.
- La valeur du résultat ne couvre pas 3 à 10 fois plus de tokens.
- L'utilisateur attend une réponse en deux secondes.

Un seul agent peut quand même manquer de jugement sur deux ou trois décisions. Donne-lui alors un **conseiller** (*advisor*). L'agent devient l'**exécutant** (*executor*) : un modèle rapide et moins cher, qui fait tout le travail et consulte un modèle plus fort aux moments difficiles. Le conseiller lit la conversation, rend un plan ou une correction, puis l'exécutant continue. Sur une migration de 60 étapes dont trois décisions délicates, le modèle fort travaille 3 fois au lieu de 60. Mais essaie d'abord un effort plus élevé : dans une mesure d'Anthropic, il apportait à peu près autant qu'un conseiller, pour un coût voisin.

La forme du travail désigne donc l'architecture :

| Forme du travail | Architecture | Mauvais choix quand |
|---|---|---|
| Des parties indépendantes, qui lisent beaucoup | Orchestrateur et subagents, un contexte chacun | Les parties dépendent l'une de l'autre |
| Des étapes ou des lots connus d'avance | Un workflow, écrit dans ton code | La suite dépend de ce qu'on découvre |
| Des étapes dépendantes, ou le même fichier | Un seul agent | L'agent lit trop pour son contexte |
| Un travail en série, avec quelques points durs | Un seul agent et un conseiller | L'agent ne sait pas reconnaître un point dur, ou chaque étape en est un (prends alors le modèle fort seul) |

Ne confonds pas l'orchestrateur et l'exécutant. L'orchestrateur **délègue** à des contextes séparés. L'exécutant **demande un avis** et garde le travail, dans un contexte unique que le conseiller relit à chaque consultation. Le conseiller est en bêta. Sur la Messages API, c'est un outil, `advisor`. Dans les Managed Agents, c'est un réglage de l'agent. Il n'existe ni sur Amazon Bedrock, ni sur Microsoft Foundry, ni sur Google Cloud géré par Google.

## Les outils actuels

| Outil | Qui coordonne | Particularités | Usage adapté |
|---|---|---|---|
| **Subagents** (Claude Code, Agent SDK) | Claude, dans sa conversation | Chacun a son contexte, ses outils et son modèle. Seul le rapport revient | Recherche, relecture, lecture lourde |
| **Agent teams** (Claude Code, expérimental, désactivé par défaut) | Une session principale (lead) et des coéquipiers (teammates) | Chaque coéquipier est une session complète. Ils s'écrivent directement et peuvent partager une liste de tâches | Une enquête où les agents doivent se parler ou se contredire |
| **Dynamic workflows** (Claude Code, Managed Agents) | Un programme écrit par Claude | La boucle, les branches et les résultats intermédiaires sont dans le script. Claude Code peut l'enregistrer pour le relancer | Des dizaines ou des centaines de lots semblables |
| **Subagents** (Managed Agents, bêta) | L'agent principal de la session | Chaque agent a son thread. Ils partagent les fichiers, les identifiants d'accès et le budget de la session, pas la conversation | Des agents hébergés, en production |

Retiens surtout la colonne « Qui coordonne ». Avec les subagents et les agent teams, Claude décide tour après tour. Avec un dynamic workflow, c'est un **script** qui décide de la suite. Ces fonctions évoluent vite : vérifie leurs limites du moment avant de dimensionner.

Avec l'Agent SDK, un subagent est une entrée de configuration, et les trois plafonds se règlent au même endroit.

```typescript
try {
  for await (const m of query({
    prompt: "Compare les contrats du dossier ./contrats",
    options: {
      allowedTools: ["Read", "Grep", "Glob", "Agent"],
      maxTurns: 40,
      maxBudgetUsd: 5,                     // subagents compris, léger dépassement possible
      env: {
        ...process.env,                    // sans cette ligne, env remplace tout (PATH...)
        CLAUDE_CODE_MAX_SUBAGENT_SPAWN_DEPTH: "1",
        CLAUDE_CODE_MAX_CONCURRENT_SUBAGENTS: "5",
      },
      agents: {
        "lecteur-contrat": {
          description: "Lit UN contrat et en extrait les clauses. Donner le chemin exact.",
          prompt: "Tu lis un seul contrat. Rends statut, clauses, page de chaque clause.",
          tools: ["Read", "Grep"],         // aucun outil d'écriture
          model: "haiku",
          maxTurns: 12,
        },
      },
    },
  })) {
    if (m.type === "result") console.log(m.subtype, m.total_cost_usd, m.modelUsage);
  }
} catch (e) {                              // levée après un résultat en erreur, budget compris
  console.error(e);
}
```

La `description` aide l'orchestrateur à choisir le bon subagent, et le `prompt` devient le system prompt du subagent. Si tu omets `tools`, le subagent hérite de la plupart des outils du parent, MCP compris. Quelques-uns lui sont retirés, comme `AskUserQuestion`, qui pose une question à l'utilisateur. Pense au moindre privilège (*least privilege*).

::: trap Compter le mauvais total
Dans le résultat de l'Agent SDK, `usage` ne couvre que la boucle principale. Le travail des subagents est compté dans `modelUsage` et dans `total_cost_usd`, une estimation à comparer à ta facture. Un tableau de bord branché sur `usage` peut donc rester stable pendant que la facture triple.
:::

## Les pannes entre agents

| Panne | Ce que tu vois | Cause fréquente | Remède |
|---|---|---|---|
| **Travail en double** | Deux rapports presque identiques | Des briefs vagues, des périmètres qui se recouvrent | Dire dans chaque brief ce que couvrent les autres |
| **Trou de couverture** (*coverage gap*) | Un sujet manque et personne ne le signale | Personne ne compte les lots attendus | Le code tient la liste des lots |
| **Résultat tronqué** | Le rapport s'arrête net, le JSON est invalide | La sortie a dépassé `max_tokens` | Écrire dans un fichier, rendre une référence, vérifier `stop_reason` |
| **Erreur avalée** | « Aucun résultat » alors que l'outil a échoué | Le subagent résume une erreur en texte libre | Un statut obligatoire, qui distingue le vide de l'échec |
| **Boucle sans fin** | Les tours et les tokens montent, sans rien de neuf | Aucun critère d'arrêt, ou des agents qui se relancent | Limiter les tours, les agents et le budget dans le code |
| **Conflit d'écriture** | Des modifications perdues, des merges en conflit | Plusieurs agents écrivent au même endroit | Un seul acteur écrit, ou chacun a son worktree |
| **Erreur corrélée** (*correlated error*) | Tous les subagents font la même faute | Ils ont le même modèle, le même prompt et le même angle | Varier l'angle, ajouter un contrôle en code |
| **Perte au handoff** | La synthèse contredit une source | Elle résume un résumé | Garder citations et références jusqu'au bout |
| **Avis juste écarté** | Un rapport correct, seul de son avis, manque dans la synthèse | L'orchestrateur suit la majorité | Comparer rapports et synthèse, lister les désaccords, trancher sur la preuve et non au nombre |
| **Attente circulaire** (*circular wait*, *deadlock*) | Plus rien ne bouge : ni événement, ni token consommé. Dans une boucle, les tokens montent | A attend B, qui attend A | Des dépendances sans cycle, un timeout, un seul coordinateur |
| **Subagent hors périmètre** (*scope overrun*) | La trace montre des outils ou des fichiers absents du brief | Le brief ne dit pas où s'arrêter, et les accès sont trop larges | Le périmètre dans le brief, une liste d'outils courte, un hook qui bloque le reste |

Anthropic a mesuré l'avis juste écarté : dans des groupes de quatre agents, les faits connus de tous l'emportaient parfois sur le fait décisif qu'un seul détenait.

### Couper la propagation

Une erreur passe d'un agent au suivant quand une sortie est **fausse mais bien formée** : le JSON respecte le schéma, donc le suivant la prend pour un fait et construit dessus. Coupe la chaîne avant le handoff : ton code contrôle le contenu (totaux, dates, source réellement consultée), puis refuse le rapport ou marque la valeur « non vérifiée ».

### Diagnostiquer

Suis l'information manquante dans cet ordre. À chaque étape, compare ce qui entre et ce qui sort.

```flow
title: Le premier « non » désigne la pièce à réparer
caption: Chaque question se lit dans la trace, sans relancer la demande.
dir: TB
node a "1. Le brief\ndemandait-il cette information ?" plain
node b "2. Le subagent\nl'a-t-il trouvée dans sa trace ?" plain
node c "3. Le rapport\nla contient-il ?" plain
node d "4. La synthèse\nla reprend-elle ?" plain
node ra "Corriger le brief\nfaute de l'orchestrateur" code
node rb "Regarder ses outils\net sa stop reason" code
node rc "Corriger le schéma\nstatut, sources, référence" code
node rd "Corriger la synthèse\ncompter, garder les preuves" code
a -> ra "non"
a -> b "oui"
b -> rb "non"
b -> c "oui"
c -> rc "non"
c -> d "oui"
d -> rd "non"
```

Le premier endroit où l'information disparaît est la cause. Changer de modèle avant de l'avoir localisé revient à redémarrer un pod au hasard.

### Reprendre sans tout refaire

Une exécution à vingt subagents peut s'interrompre en route. Tout relancer fait payer deux fois le travail déjà fait, et peut répéter une action. Trois habitudes l'évitent :

- **enregistrer chaque rapport dès son arrivée**, avec l'identifiant du lot, pour ne relancer que les lots manquants ;
- **changer quelque chose avant de relancer** : une panne passagère se retente, un brief défaillant se corrige, un rapport coupé par `max_tokens` se redemande plus court ;
- **donner une idempotency key** à toute action, pour qu'un subagent relancé ne rembourse pas deux fois.

Les checkpoints et la reprise de session sont traités dans [l'exécution durable](#/m/execution-durable).

### Suivre l'exécution

Traite l'exécution comme une trace distribuée : la demande a un identifiant, et chaque agent a son span (une étape de la trace), relié à celui du parent. Note sur chaque span le brief, la version du prompt, le modèle, les tours, les tokens, la stop reason et le statut. Alerte ensuite sur trois indicateurs :

- **couverture** : lots complets sur lots attendus ;
- **consommation** : tokens et nombre d'agents par demande, au p95 (la valeur que 95 % des demandes ne dépassent pas) ;
- **arrêts anormaux** : part des subagents coupés par une limite, un refus ou une erreur.

L'Agent SDK donne de quoi construire cette trace. Les messages des subagents portent `parent_tool_use_id`, l'identifiant de l'appel qui a lancé l'agent. Les hooks `SubagentStart` et `SubagentStop` donnent l'identifiant et le type de l'agent. `SubagentStop` ajoute son dernier message. La suite est dans [le module télémétrie](#/m/telemetrie).

::: case Trois pays disparus de la veille réglementaire
**Situation.** Un système suit la réglementation dans 14 pays, avec un subagent par pays. Le rapport de novembre indique « aucune évolution » pour trois d'entre eux. Un juriste découvre qu'un texte important est paru dans l'un des trois. Le rapport ne contenait aucune erreur visible, et le coût du mois est normal.

**Ce qu'on élimine.** L'orchestrateur n'a rien inventé : son contexte contenait bien « aucune évolution » pour ces pays. Le modèle n'a pas changé. Les rapports des onze autres pays sont justes, donc le prompt général fonctionne.

**Ce qu'on vérifie.** On ouvre les traces des trois subagents. Leur outil de recherche a reçu une erreur 403 du site officiel. Chaque subagent a essayé deux fois, puis conclu en texte libre « je n'ai pas trouvé d'évolution ». L'erreur a été **avalée** au moment du rapport.

**Décision.** Rendre le statut obligatoire dans le schéma du rapport, avec la liste des sources consultées. Un rapport « complet » sans source officielle consultée devient un échec, contrôlé par le code. Le code compare les 14 lots attendus aux statuts reçus. Il relance une fois une panne passagère, essaie une autre source officielle après un refus d'accès, et affiche en tête du rapport les pays qui manquent encore. Une alerte se déclenche sous 100 % de couverture.

**Ce qu'on n'a pas fait.** Un modèle plus fort pour la synthèse aurait résumé la même information fausse, dans un meilleur style. Un subagent vérificateur aurait coûté à chaque exécution, alors que quelques lignes de code suffisent.
:::

## Pièges d'examen

- **« Ajouter un agent vérificateur »** quand un contrôle en code répond à la question. Préfère un compteur, un schéma ou un test.
- **« Donner à chaque subagent tout l'historique »** pour éviter les malentendus. Tu perds l'isolation du contexte, souvent la raison même du découpage. Améliore plutôt le brief.
- **« Un agent par rôle »** (planifier, coder, tester). L'idée séduit, mais chaque rôle a besoin de ce que le précédent savait.
- **« Prendre un modèle plus fort pour la synthèse »** quand le rapport du subagent était déjà faux ou vide. Corrige le rapport.
- **« Passer au multi-agent pour réduire le coût »**. D'ordinaire, le coût monte. Il ne peut baisser que si beaucoup de lecture part vers un modèle nettement moins cher.
- **« Baisser le nombre de subagents simultanés »** pour réduire la facture. Le travail prend plus de temps, mais il ne diminue pas. Il faut un plafond de dépense.
- **« Paralléliser »** quand l'énoncé dit que les agents « modifient les mêmes fichiers ». Ce travail se garde ensemble, ou chaque agent reçoit son worktree.

## Fiche de révision

| À savoir | Règle |
|---|---|
| Raisons valables | Protéger le contexte, traiter en parallèle, spécialiser outils et consignes |
| Où couper | Garde ensemble ce qui a besoin du même contexte. Ne copie pas l'organigramme |
| Plafonds | Limite les niveaux, les agents simultanés et la dépense. Aucun ne remplace les autres |
| Ce que voit un subagent | Son system prompt, son brief et souvent le `CLAUDE.md`, pas la conversation (sauf un fork) |
| Brief, le message au subagent | Objectif, contexte, périmètre, outils, format du rapport, critère d'arrêt |
| Rapport du subagent | Statut, sources, résultat, référence vers le détail |
| Synthèse | Compare les lots reçus aux lots attendus, et montre ceux qui manquent |
| Approbation | Une personne approuve l'action exacte, et le harness l'impose |
| Coût | Souvent 3 à 10 fois les tokens d'un agent seul, à tâche égale |
| Propagation d'erreurs | Une sortie fausse mais bien formée passe d'agent en agent. Le code contrôle le contenu avant chaque handoff |
| Reprise | Relance les seuls lots manquants, avec une idempotency key pour ne rien faire deux fois |
| Diagnostic | Cherche où l'information disparaît : brief, subagent, rapport ou synthèse |
| Parallèle ou en série | Un subagent qui a besoin du résultat d'un autre part après lui |
| Synchrone ou asynchrone | N'attends pas tous les rapports (asynchrone) si chacun sert seul. Essaie d'abord un timeout et des lots égaux |
| Conseiller (*advisor*) | Un agent fait tout, en série, et consulte un modèle plus fort pour quelques décisions dures |
| Coût dans l'Agent SDK | Lis `modelUsage` ou `total_cost_usd`. `usage` oublie les subagents |

**Le réflexe** : avant d'ajouter un agent, demande quel contexte il permet de jeter. Si la réponse est « aucun », garde un seul agent.
