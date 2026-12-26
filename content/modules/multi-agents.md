---
id: multi-agents
title: Orchestrateur et sous-agents
summary: Découper un travail entre plusieurs Claude, garder le contrôle de ce qui revient, et savoir quand un seul agent suffit.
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
  - title: Subagents in the SDK (Claude Code Docs)
    url: https://code.claude.com/docs/en/agent-sdk/subagents
  - title: Agent teams (Claude Code Docs)
    url: https://code.claude.com/docs/en/agent-teams
  - title: Dynamic workflows (Claude Code Docs)
    url: https://code.claude.com/docs/en/workflows
---

## En une minute

- Un **orchestrateur** découpe le travail, le confie à des **sous-agents** qui ont chacun leur contexte, puis fait la **synthèse**. L'examen dit aussi supervisor (ou coordinator) pour le premier et worker pour les seconds.
- Trois raisons valables : **protéger le contexte**, **paralléliser** des parties indépendantes, **spécialiser** outils et consignes.
- Un sous-agent ne sait que ce que son **brief** lui dit. L'orchestrateur ne sait que ce que le **rapport** lui rend.
- On découpe selon le **contexte nécessaire**, pas selon des métiers imaginaires (planificateur, codeur, testeur).
- Les tokens se multiplient. Un seul agent bien outillé reste le choix de départ.
- La panne typique est **silencieuse** : un sous-agent échoue, et la synthèse paraît complète.

## L'idée en un exemple

Tu demandes à Claude de comparer cinq fournisseurs. Un agent seul lit la documentation du premier, 30 000 tokens, puis celle du deuxième, et ainsi de suite. Au cinquième, son contexte contient 150 000 tokens de documentation brute, dont presque rien ne sert à la réponse. Il va plus lentement, et il mélange les fournisseurs.

Avec des sous-agents, chacun lit un fournisseur dans son propre contexte et rend 600 tokens : les cinq critères demandés, avec les sources. L'orchestrateur compare 3 000 tokens propres.

```stack
title: Déléguer la lecture garde le contexte libre pour comparer
caption: Contexte de l'agent qui compare, largeurs approximatives. Les pages lues par les sous-agents n'y entrent jamais.
row "Un seul agent"
seg "consignes" 14 code
seg "documentation brute des 5 fournisseurs" 74 data "150 000 tokens"
seg "réflexion" 12 claude
row "Avec 5 sous-agents"
seg "consignes" 14 code
seg "5 rapports" 14 ok "3 000 tokens"
seg "place libre pour raisonner" 72 plain
```

Voilà l'essentiel : un sous-agent est une façon de **jeter du contexte** sans perdre le résultat.

## Les trois raisons valables

| Raison | Signe concret | Exemple |
|---|---|---|
| Protéger le contexte | La sous-tâche lit beaucoup et rend peu | Chercher la commande d'un client dans 2 000 lignes d'historique |
| Paralléliser | Les parties n'ont pas besoin l'une de l'autre | Analyser 40 contrats, fouiller 6 sources |
| Spécialiser | Trop d'outils, ou des consignes qui se contredisent | Un relecteur sévère à côté d'un rédacteur chaleureux |

La spécialisation est la plus fragile des trois. Avant de séparer des agents parce qu'il y a trop d'outils, regarde si la [découverte progressive](#/m/decouverte-progressive) suffit : le tool search charge les outils à la demande, et une Skill charge la procédure. Tu gardes un seul contexte et tu évites les passations (handoffs), c'est-à-dire les moments où un agent transmet son travail à un autre.

Hors de ces trois cas, la coordination coûte d'ordinaire plus qu'elle ne rapporte. Anthropic dit avoir vu des équipes passer des mois sur un système multi-agent pour découvrir qu'un meilleur prompt sur un seul agent faisait aussi bien.

## La hiérarchie et le flux de contrôle

```flow
title: Les sous-agents lisent, le code compte, un seul acteur écrit
caption: L'humain n'intervient que sur l'action qui engage.
dir: TB
node u "Demande" human
node o "Orchestrateur\ndécoupe et délègue" claude
node a "Sous-agent A\nlit le lot 1" claude
node b "Sous-agent B\nlit le lot 2" claude
node c "Sous-agent C\nlit le lot 3" claude
node m "Contrôle du code\nattendus, reçus, statuts" code
node s "Le même orchestrateur\nsynthèse, trous signalés" claude
node h "Approbation" human
node x "Action\nun seul acteur écrit" code
u -> o
o -> a "brief"
o -> b "brief"
o -> c "brief"
a -> m
b -> m
c -> m
m -> s "rapports et trous"
s -> h "action proposée"
h -> x
```

Quatre choix définissent le flux de contrôle.

**Qui lance ?** Soit Claude décide quand déléguer et à qui, soit ton code lance les sous-agents et Claude ne fait que le travail et la synthèse. Si la liste des lots est connue, laisse ton code la parcourir : il n'oublie jamais le lot 27.

**Attendre ou non ?** En **synchrone**, l'orchestrateur attend tous les sous-agents. En **asynchrone**, il continue et traite les rapports à leur arrivée. C'est plus rapide, et plus dur à raisonner : un rapport tardif peut contredire une décision déjà prise.

**Que faire du retardataire ?** En synchrone, le plus lent fixe la durée de tous. Fixe un timeout, puis une règle : relancer, continuer en signalant le trou, ou abandonner. Sans règle, le système en invente une.

```stack
title: En synchrone, un seul sous-agent lent fait attendre tout le monde
caption: Neuf sous-agents lancés ensemble. Huit finissent en 40 secondes, le neuvième en prend 300.
row "Sans timeout : synthèse à 300 s"
seg "huit rapports" 40 ok "40 s"
seg "on attend le neuvième" 260 danger "260 s"
row "Avec un timeout de 90 s : synthèse à 90 s, un lot signalé manquant"
seg "huit rapports" 40 ok "40 s"
seg "attente" 50 data "50 s"
seg "temps rendu à l'utilisateur" 210 plain "210 s"
```

**Combien de niveaux ?** Un seul, sauf raison solide. Chaque niveau ajoute un résumé de résumé. Les Managed Agents n'autorisent d'ailleurs qu'un niveau de délégation, et refusent la configuration qui en demande deux. Claude Code en accepte trois par défaut : règle `CLAUDE_CODE_MAX_SUBAGENT_SPAWN_DEPTH` à `1` pour interdire l'imbrication.

## Où couper

Le bon découpage suit le **contexte** : deux travaux qui ont besoin des mêmes informations restent ensemble.

Le mauvais découpage le plus courant imite un organigramme. Un agent planifie, un autre code, un troisième teste, un quatrième relit. Chacun a besoin de ce que le précédent savait, et le reçoit sous forme de résumé. À chaque passation, un détail disparaît. Anthropic rapporte un essai où les sous-agents dépensaient plus de tokens à se coordonner qu'à travailler.

```flow
title: Couper par métier fait perdre du contexte, couper par lot n'en perd pas
dir: TB
group r "Par métier : à éviter" danger
node r1 "Planifie\nconnaît tout le besoin" claude
node r2 "Code\nreçoit un résumé" claude
node r3 "Teste\nrésumé du résumé" claude
end
group l "Par lot : à préférer" ok
node l0 "Orchestrateur\nun brief complet par lot" claude
node l1 "Lot 1" claude
node l2 "Lot 2" claude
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
| Une vérification « boîte noire », avec le livrable et les critères | Un relecteur à qui il faut raconter toute l'histoire |
| Un lot de documents par sous-agent | Un état partagé que tous modifient |

**Une dépendance de données impose un ordre.** Avant de lancer des sous-agents en parallèle, demande pour chacun de quoi il a besoin pour commencer. Si le chiffrage d'une migration utilise l'inventaire des serveurs, il part après l'inventaire et reçoit son rapport dans le brief. Lancé en même temps, il devine, puis contredit la source. Un relecteur ajouté à la fin détecte la contradiction sans en supprimer la cause.

**Le défaut cherché doit tenir dans un lot.** Une faille de sécurité naît souvent quand une donnée lue dans un fichier devient dangereuse trois fichiers plus loin. Un sous-agent par fichier déclare alors chaque morceau correct. Coupe par entrée externe : chaque sous-agent suit une donnée de son point d'arrivée jusqu'à son dernier usage, à travers les fichiers qu'elle traverse.

La **vérification** est une bonne frontière parce qu'elle a peu besoin de contexte : le livrable, les critères, les outils pour tester. Son défaut connu est la victoire précoce, quand le vérificateur lance deux tests et déclare que tout va bien. Donne-lui une liste fermée de contrôles, avec des cas qui doivent échouer.

## Le brief d'un sous-agent

Un sous-agent démarre avec une page blanche. Il ne voit ni la conversation, ni ce que l'orchestrateur a déjà écarté. Dans Claude Code, il reçoit en général les fichiers `CLAUDE.md` du projet, mais rien de ce qui vient d'être dit. Les sous-agents intégrés Explore et Plan démarrent même sans ces fichiers.

Claude Code a une exception, le **fork**. Ce sous-agent-là hérite de toute la conversation et ne rend que son résultat. Il évite un long brief, mais il emporte aussi tout le bruit du parent.

Pour les autres, un bon brief contient six éléments.

| Élément | Ce qu'il évite |
|---|---|
| **Objectif**, et à quoi servira le résultat | Une réponse juste à côté de la question |
| **Contexte utile** : chemins, dates, décisions déjà prises | La redécouverte, ou une piste déjà écartée |
| **Périmètre**, avec ce qui revient aux autres | Le travail en double |
| **Outils et sources** à privilégier | Des sources faibles, des recherches trop larges |
| **Format du rapport**, avec un statut | Une prose impossible à fusionner |
| **Arrêt** : effort, limite, que faire si ça bloque | La boucle, l'échec caché |

::: example Le même travail, deux briefs
**Vague** : « Cherche les nouveautés réglementaires en Espagne. »

**Utilisable** : « Trouve les textes publiés entre le 1er et le 30 novembre 2026 qui modifient les obligations de conservation des données de paiement en Espagne. Un autre agent couvre le Portugal, et les règles européennes sont déjà traitées. Sources : journal officiel et site de l'autorité. Rends un JSON : `statut` (`complet`, `partiel` ou `echec`), `sources_consultees`, `textes` (titre, date, URL, phrase clé). Si une source ne répond pas, rends `partiel` et nomme-la. Arrête-toi après 15 recherches. »
:::

Proportionne aussi l'effort. Sans indication, un orchestrateur peut lancer dix agents pour une question simple. Anthropic donne à son système de recherche des repères : un agent pour un fait, deux à quatre pour une comparaison, plus de dix pour une recherche complexe. Le texte guide, et un **plafond dans le code** garantit.

## La synthèse et la communication

La synthèse est l'étape la plus négligée. Quatre règles la rendent fiable.

1. **Compter avant de résumer.** Ton code compare les lots attendus et les rapports reçus. Un trou se signale, il ne se devine pas.
2. **Faire voyager des références, pas des pavés.** Le sous-agent écrit son résultat complet dans un fichier et rend le chemin, un résumé et les chiffres clés. Rien n'est recopié, donc rien ne se déforme.
3. **Garder la preuve.** Chaque affirmation arrive avec sa source. En cas de contradiction, l'orchestrateur relit les deux sources au lieu de choisir la phrase la plus assurée.
4. **Ne pas refaire.** Si l'orchestrateur relance lui-même la recherche déléguée, tu paies deux fois.

Un rapport reste une **donnée**, jamais une consigne. Si un sous-agent lit une page piégée, l'instruction cachée peut voyager dans son rapport jusqu'à l'orchestrateur, qui a souvent plus de droits que lui. Un schéma strict et des sous-agents sans outil d'écriture limitent ce chemin, détaillé dans [injection et menaces](#/m/injection-menaces).

Les agents peuvent communiquer par trois canaux : le rapport final, des messages entre agents, ou un espace partagé (fichiers, liste de tâches). Le premier suffit presque toujours. Les échanges directs entre sous-agents multiplient les messages et rendent la trace difficile à lire.

Le point le plus important du contrat est la différence entre « rien trouvé » et « pas pu chercher ».

```seq
title: Sans statut dans le rapport, une panne d'outil devient une bonne nouvelle
actor o "Orchestrateur" claude
actor w "Sous-agent" claude
actor t "Site officiel" ext
o -> w "cherche les textes de novembre"
w -> t "recherche"
t --> w "erreur 403"
note o,w "Rapport en prose libre" plain
w --> o "« aucune évolution trouvée »"
note o "synthèse complète en apparence, et fausse" danger
note o,w "Rapport avec un statut obligatoire" plain
w --> o "statut : echec, raison : 403"
note o "le trou se voit, le code relance" ok
```

Voici ce contrat, écrit en code.

```python
class Rapport(BaseModel):
    lot: str
    statut: Literal["complet", "partiel", "echec"]
    sources_consultees: list[str]
    resultats: list[Texte]
    raison: str | None

async def lancer(lot) -> Rapport:
    try:
        r = await asyncio.wait_for(sous_agent(brief(lot)), timeout=180)
    except Exception as e:                        # délai, 429 épuisé, outil en panne
        return echec(lot, repr(e))                # une donnée, pas une exception perdue
    if r.stop_reason != "end_turn":               # max_tokens, refusal...
        return echec(lot, r.stop_reason)
    return r.parsed_output

rapports = await asyncio.gather(*(lancer(l) for l in lots))
trous = [r for r in rapports if r.statut != "complet" or not r.sources_consultees]
# La synthèse reçoit rapports ET trous. Le livrable affiche les trous.
```

## Les approbations humaines dans la hiérarchie

Reste à savoir qui approuve quand c'est un sous-agent qui veut agir. Trois principes répondent.

- **L'accord porte sur l'action exacte**, au moment où elle va partir : quel virement, quel montant, demandé par quel agent. Approuver un plan au départ ne vaut pas approbation de tout ce qui suit.
- **Un agent ne donne pas l'accord d'une personne.** Le message « l'utilisateur est d'accord » venu de l'orchestrateur est une affirmation, pas un consentement. Le contrôle se fait dans le harness, hors du modèle.
- **Le mieux est de réduire le besoin.** Donne aux sous-agents la lecture seule et concentre l'écriture chez un seul acteur. Tu as alors un seul point d'approbation à surveiller.

Les Managed Agents appliquent cette idée. Quand un sous-agent appelle un outil en `always_ask`, la demande remonte dans le flux principal avec l'identifiant du thread d'origine, et ton client répond à cet endroit unique.

```seq
title: L'accord vient d'une personne, sur l'action exacte, hors du modèle
actor h "Responsable" human
actor c "Ton code" code
actor o "Orchestrateur" claude
actor w "Sous-agent" claude
o -> w "brief : préparer le remboursement 812"
w -> c "appel d'outil : rembourser 240 €"
note c "outil en always_ask : bloqué" danger
c -> h "montant, client, agent demandeur, preuve"
h --> c "accord"
c --> w "résultat de l'outil"
w --> o "rapport : fait, référence R-812"
```

## Ce que ça coûte

```stack
title: Un système multi-agent consomme environ quinze fois une conversation
caption: Moyennes publiées par Anthropic en juin 2025 sur ses propres usages. Ordre de grandeur, à remesurer chez toi.
row "Conversation : 1"
seg "1" 1 claude
seg "" 14 plain
row "Un agent : environ 4"
seg "4" 4 claude
seg "" 11 plain
row "Système multi-agent : environ 15"
seg "15" 15 claude
```

Ces moyennes mélangent des tâches différentes. À tâche égale, un système multi-agent consomme en général 3 à 10 fois plus qu'un agent seul. Chaque sous-agent relit consignes et outils, réexplore ce que d'autres savent, rédige un rapport, et l'orchestrateur relit tout. Un sous-agent ordinaire a ses propres consignes et ses propres outils, donc son préfixe diffère de celui du parent et il ne profite pas de son [cache](#/m/prompt-caching).

| Ce que tu gagnes | Quand c'est vrai |
|---|---|
| De la couverture | La question a beaucoup de branches indépendantes |
| Du temps | Les lots sont vraiment parallèles, et ton rate limit le permet |
| De l'argent | Un gros volume de lecture part vers un modèle bien moins cher |

Sur la vitesse, les sources d'Anthropic ne disent pas toutes la même chose, et c'est instructif. Son système de recherche a réduit la durée jusqu'à 90 % sur des questions complexes. Un autre article prévient que le temps total est souvent plus long qu'avec un seul agent. Les deux sont vrais selon le découpage : mesure sur ta tâche.

Le parallélisme a aussi un effet sur la réussite. Si chaque sous-agent réussit à 95 %, dix sous-agents réussissent **tous** dans 60 % des cas seulement. L'échec partiel devient le cas normal, donc prévois-le.

## Quand rester à un seul agent

- Les étapes dépendent l'une de l'autre, et tout tient dans un contexte.
- Les parties modifient le même fichier, le même état, la même décision.
- La tâche se fait en quelques appels d'outils.
- La valeur du résultat ne couvre pas un coût multiplié par cinq ou dix.
- L'utilisateur attend une réponse en deux secondes.

## Les outils actuels

| Outil | Qui coordonne | Particularités | Prends-le pour |
|---|---|---|---|
| **Sous-agents** (Claude Code, Agent SDK) | Claude, dans sa conversation | Contexte séparé, outils et modèle propres, seul le rapport revient | Recherche, relecture, lecture lourde |
| **Agent teams** (Claude Code, expérimental, désactivé par défaut) | Une session principale (lead) et des coéquipiers (teammates) | Sessions complètes, liste de tâches partagée avec dépendances, messages directs | Enquête ou chantier où les agents doivent se contredire ou se parler |
| **Dynamic workflows** (Claude Code, Managed Agents) | Un programme écrit par Claude | Boucle, branches et résultats intermédiaires dans le script, pas dans un contexte ; relançable | Des dizaines ou centaines de lots semblables |
| **Multiagent** des Managed Agents | Un coordinateur, dans une session | Un thread par agent, fichiers partagés mais pas la conversation, un budget commun | Agents hébergés, en production |

La colonne à retenir est la deuxième. Avec les sous-agents et les agent teams, Claude décide tour après tour. Avec un dynamic workflow, un **script** décide, donc le même enchaînement se rejoue. Ces fonctions évoluent vite, et les Managed Agents sont en bêta : vérifie les limites du moment avant de dimensionner.

Avec l'Agent SDK, un sous-agent est une entrée de configuration.

```typescript
for await (const m of query({
  prompt: "Compare les contrats du dossier ./contrats",
  options: {
    allowedTools: ["Read", "Grep", "Glob", "Agent"],
    maxTurns: 40,
    maxBudgetUsd: 5,                       // coupe tout, sous-agents compris
    agents: {
      "lecteur-contrat": {
        description: "Lit UN contrat et en extrait les clauses. Donner le chemin exact.",
        prompt: "Tu lis un seul contrat. Rends statut, clauses, page de chaque clause.",
        tools: ["Read", "Grep"],           // lecture seule : rien à approuver
        model: "haiku",
        maxTurns: 12,
      },
    },
  },
})) {
  if (m.type === "result") console.log(m.subtype, m.total_cost_usd, m.modelUsage);
}
```

La `description` sert à l'orchestrateur pour choisir, le `prompt` devient le system prompt du sous-agent. Si tu omets `tools`, le sous-agent hérite de presque tous les outils du parent, MCP compris. Seuls quelques-uns, comme `AskUserQuestion`, lui sont toujours retirés. Pense au moindre privilège.

::: trap Compter le mauvais total
Dans le résultat de l'Agent SDK, `usage` ne couvre que la boucle principale. Les tokens des sous-agents sont dans `modelUsage` et dans `total_cost_usd`. Un tableau de bord branché sur `usage` montre un coût stable pendant que la facture triple.
:::

## Les pannes entre agents

| Panne | Ce que tu vois | Cause fréquente | Remède |
|---|---|---|---|
| **Travail en double** | Deux rapports presque identiques | Briefs vagues, périmètres qui se touchent | Un découpage explicite, « l'autre agent couvre… » |
| **Trou de couverture** | Un sujet absent, personne ne le signale | Aucun compte des lots attendus | Liste des lots tenue par le code |
| **Résultat tronqué** | Rapport qui s'arrête net, JSON invalide | `max_tokens`, sortie trop longue | Écrire dans un fichier, rendre une référence, vérifier `stop_reason` |
| **Erreur avalée** | « Aucun résultat » alors que l'outil a échoué | Le sous-agent résume une erreur en prose | Statut obligatoire, vide différent d'échec |
| **Boucle, emballement** | Tours et tokens qui montent, rien de neuf | Pas de critère d'arrêt, relances mutuelles | Limites de tours, d'agents et de budget dans le code |
| **Conflit d'écriture** | Modifications perdues, merges cassés | Plusieurs agents écrivent au même endroit | Un seul écrivain, ou des worktrees isolés |
| **Erreur corrélée** | Tous les sous-agents se trompent pareil | Même modèle, même prompt, même angle | Varier l'angle, ajouter un contrôle exact |
| **Perte à la passation** | La synthèse contredit une source | Résumé de résumé | Citations et références jusqu'au bout |

### Diagnostiquer

Suis l'information manquante dans cet ordre. À chaque étape, compare ce qui entre et ce qui sort.

```flow
title: Le premier « non » désigne la pièce à réparer
caption: Chaque question se lit dans la trace, sans relancer la demande.
dir: TB
node a "1. Le brief\ndemandait-il cette information ?" plain
node b "2. Le sous-agent\nl'a-t-il trouvée dans sa trace ?" plain
node c "3. Le rapport\nla contient-il ?" plain
node d "4. La synthèse\nla reprend-elle ?" plain
node ra "Corriger le brief\nfaute de l'orchestrateur" code
node rb "Voir outils et arrêt\nerreur, max_tokens, limite" code
node rc "Corriger le schéma\nstatut, sources, référence" code
node rd "Corriger la synthèse\ncomptage, preuves" code
a -> ra "non"
a -> b "oui"
b -> rb "non"
b -> c "oui"
c -> rc "non"
c -> d "oui"
d -> rd "non"
```

Le premier endroit où l'information disparaît est la cause. Changer de modèle avant d'avoir localisé cet endroit revient à redémarrer un pod au hasard.

### Reprendre sans tout refaire

Une exécution à vingt sous-agents finira par s'interrompre. Relancer l'ensemble double la facture et peut répéter une action déjà faite. Trois habitudes l'évitent :

- **enregistrer chaque rapport dès son arrivée**, avec l'identifiant du lot, pour ne relancer que les lots manquants ;
- **changer quelque chose avant de relancer** : une panne passagère se retente, un brief défaillant se corrige, un `max_tokens` se règle en réduisant la sortie demandée ;
- **donner une clé d'idempotence** à toute action, pour qu'un sous-agent relancé ne rembourse pas deux fois.

Les checkpoints et la reprise de session sont traités dans [l'exécution durable](#/m/execution-durable).

### Rendre visible

Traite l'exécution comme une trace distribuée. Un identifiant pour la demande, un span par agent, un lien vers le parent. Sur chaque span : le brief, la version du prompt, le modèle, les tours, les tokens, la raison d'arrêt, le statut. Trois indicateurs suffisent ensuite pour alerter :

- **couverture** : lots complets sur lots attendus ;
- **tokens par demande**, avec le p95 (la valeur que 95 % des demandes ne dépassent pas), et nombre d'agents lancés ;
- **taux d'arrêts anormaux** par type de sous-agent.

L'Agent SDK fournit les attaches : les messages des sous-agents portent `parent_tool_use_id`, et les hooks `SubagentStart` et `SubagentStop` donnent l'identifiant et le type de l'agent. Seul `SubagentStop` ajoute son dernier message.

Ce dernier message n'est pas toujours le rapport. En mode `auto`, la plupart des sous-agents le rendent par un appel d'outil, `SubagentHandback`. Un hook `PostToolUse` sur cet appel le lit dans `tool_input.message`. La suite est dans [le module télémétrie](#/m/telemetrie).

::: case Trois pays disparus de la veille réglementaire
**Situation.** Un système suit la réglementation dans 14 pays, avec un sous-agent par pays. Le rapport de novembre indique « aucune évolution » pour trois d'entre eux. Un juriste découvre qu'un texte important est paru dans l'un des trois. Le rapport ne contenait aucune erreur visible, et le coût du mois est normal.

**Ce qu'on élimine.** L'orchestrateur n'a rien inventé : son contexte contenait bien « aucune évolution » pour ces pays. Le modèle n'a pas changé. Les onze autres pays sont justes, donc le prompt général fonctionne.

**Ce qu'on vérifie.** Les traces des trois sous-agents. Leur outil de recherche a renvoyé une erreur 403 sur le site officiel. Le sous-agent a essayé deux fois, puis conclu en prose « je n'ai pas trouvé d'évolution ». L'erreur a été **avalée** au moment du rapport.

**Décision.** Rendre le statut obligatoire dans le schéma du rapport, avec la liste des sources consultées. Un rapport « complet » sans source officielle consultée devient un échec, contrôlé par le code. Le code compare 14 lots attendus et les statuts reçus, relance les échecs une fois, et fait figurer les trous restants en tête du rapport. Une alerte se déclenche sous 100 % de couverture.

**Ce qu'on n'a pas fait.** Un modèle plus fort pour la synthèse aurait résumé la même fausse information, en mieux écrit. Un sous-agent vérificateur aurait doublé le coût alors qu'un compteur de quatre lignes suffit.
:::

## Pièges d'examen

- **« Ajouter un agent vérificateur »** quand un contrôle en code répond à la question. Préfère le compteur, le schéma, le test.
- **« Donner à chaque sous-agent tout l'historique »** pour éviter les malentendus. Tu perds l'isolation, qui était la raison du découpage. Améliore le brief.
- **« Un agent par rôle »** (planifier, coder, tester) : séduisant, et presque toujours une mauvaise frontière.
- **« Le modèle de synthèse est trop faible »** quand l'énoncé dit que le rapport du sous-agent était déjà faux ou vide.
- **Une approbation donnée par l'orchestrateur** à la place de la personne. Un message d'agent n'est jamais un consentement.
- **« Multi-agent pour réduire le coût »** : faux par défaut. Vrai seulement si beaucoup de lecture part vers un modèle nettement moins cher.
- Quand l'énoncé dit « modifient les mêmes fichiers », il décrit un travail à garder ensemble ou à isoler, pas à paralléliser tel quel.

## Fiche de révision

| À savoir | Règle |
|---|---|
| Raisons valables | Contexte à protéger, parties parallèles, spécialisation réelle |
| Où couper | Selon le contexte nécessaire, jamais selon l'organigramme |
| Ce que voit un sous-agent | Son system prompt, son brief et souvent le `CLAUDE.md`, pas la conversation (sauf un fork) |
| Ce que voit l'orchestrateur | Le rapport, pas le travail |
| Brief | Objectif, contexte, périmètre, outils, format, arrêt |
| Rapport | Statut, sources, résultat, référence vers le détail |
| Synthèse | Compter, comparer aux attendus, montrer les trous |
| Écriture | Un seul acteur écrit, les sous-agents lisent |
| Approbation | Sur l'action exacte, par une personne, imposée par le harness |
| Coût | Souvent 3 à 10 fois un agent seul |
| Dix sous-agents à 95 % | Tous réussissent dans 60 % des cas |
| Reprise | Relancer les seuls lots manquants, avec une clé d'idempotence |
| Diagnostic | Brief, sous-agent, rapport, synthèse : où l'information disparaît-elle ? |
| Parallèle ou en série | Un sous-agent qui a besoin du résultat d'un autre part après lui |
| Agent SDK | `modelUsage` et `total_cost_usd` incluent les sous-agents, `usage` non |
| Garde-fous | Plafonds de tours, d'agents et de budget dans le code |

**Le réflexe** : avant d'ajouter un agent, demande quel contexte il permet de jeter. Si la réponse est « aucun », garde un seul agent.
