---
id: patterns
title: "Workflow, agent ou Skill : choisir le patron"
summary: Décider qui choisit la prochaine étape, ton code ou Claude, puis réviser ce choix avec les chiffres de production.
intro: "Un workflow suit un chemin écrit d'avance, un agent choisit son chemin, une Skill est un mode d'emploi que Claude charge au besoin."
minutes: 40
objectives: [A1.3, D1.3]
sources:
  - title: Building effective agents (Anthropic)
    url: https://www.anthropic.com/engineering/building-effective-agents
  - title: "Multi-agent systems: when to use them (Claude)"
    url: https://claude.com/resources/articles/building-multi-agent-systems-when-and-how-to-use-them
  - title: Agent Skills overview (Claude Docs)
    url: https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview
  - title: Tool use with Claude (Claude Docs)
    url: https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview
---

## En une minute

- Un **patron** (*pattern*) est une façon connue d'assembler des appels à Claude. Une question départage les patrons : **qui décide de la prochaine étape ?** C'est ton code dans un **workflow**, et Claude dans un **agent**.
- Pars du plus simple qui marche : un seul appel avec les bons documents et outils, puis un workflow, puis un agent.
- Le workflow apporte la **prévisibilité**. L'agent apporte la **souplesse**, mais en général chaque demande coûte plus cher, prend plus de temps et varie davantage d'une exécution à l'autre.
- Une **Skill** n'entre pas dans ce choix : c'est un savoir-faire écrit dans un dossier, que chacun de ces patrons peut charger.
- En production, on change de patron sur trois mesures : le **coût par tâche réussie**, le **taux de réussite** et la **variance** (l'écart d'une exécution à l'autre).

## Le point de départ : un Augmented LLM

Un LLM (*large language model*) est un grand modèle de langage, comme Claude. Un **Augmented LLM** est ce modèle avec ce qu'il lui faut à portée de main : par exemple une recherche de documents, des outils à appeler, une mémoire à lire et à écrire. C'est la brique de tous les patrons. Souvent, un seul appel bien préparé suffit.

```flow
title: Un Augmented LLM, c'est Claude avec une recherche, des outils et une mémoire à portée
caption: Claude s'en sert quand la demande l'exige. Tous les autres patrons sont construits avec cette brique.
dir: TB
node q "Demande" plain
node c "Claude" claude
node r "Recherche\ndocuments utiles" data
node o "Outils\nAPI, calcul, base" code
node m "Mémoire\nfaits conservés" data
node a "Réponse" ok
q -> c
c <-> r "interroge"
c <-> o "appelle"
c <-> m "lit, écrit"
c -> a
```

Si Claude demande un de tes outils, ton code l'exécute et lui rend le résultat dans un second appel. C'est toujours un Augmented LLM. En revanche, quand Claude enchaîne les actions jusqu'à un objectif, c'est déjà un agent.

Exemple : classer un ticket et proposer une réponse. Un seul appel, avec les trois articles d'aide les plus proches et deux exemples de bonnes réponses, fait le travail. Un agent ajouterait ici des allers-retours, du coût et des occasions d'échouer, sans rien apporter.

Anthropic conseille de commencer par la solution la plus simple et de n'ajouter de la complexité que si elle améliore un résultat mesuré. Applique cette règle à l'examen : si deux options atteignent l'objectif, prends la plus simple.

## Workflow ou agent : qui tient le volant

Voici d'abord un workflow.

```python
# Workflow : la suite des étapes est écrite dans TON code
faits   = extraire(contrat)                 # appel 1 à Claude
if not faits.toutes_parties_identifiees:    # contrôle en code, entre deux appels
    return renvoyer_au_juriste(contrat)
risques = analyser(faits)                   # appel 2
return rediger_note(risques)                # appel 3
```

Voici maintenant un agent. Chaque passage dans sa boucle est un **tour** (*turn*).

```python
# Agent : Claude choisit l'outil suivant, ton code tient la boucle et le plafond de tours
for tour in range(MAX_TOURS):
    r = client.messages.create(model="claude-opus-5-6", max_tokens=16000,
                               tools=outils, messages=messages)
    if r.stop_reason == "end_turn":
        return r
    if r.stop_reason != "tool_use":          # max_tokens, refus, pause_turn... : à traiter
        raise ArretAnormal(r.stop_reason)
    messages.append({"role": "assistant", "content": r.content})
    messages.append({"role": "user", "content": executer(r.content)})
raise PlafondDeTours()
```

```flow
title: Dans un workflow le chemin est tracé, dans un agent il se découvre
caption: À gauche, ton code enchaîne trois étapes fixes. À droite, Claude choisit l'action suivante à chaque tour.
dir: TB
group w "Workflow" code
node w1 "Claude\nextrait" claude
node w2 "Claude\nanalyse" claude
node w3 "Claude\nrédige" claude
end
group g "Agent" claude
node g1 "Claude\nquelle action maintenant ?" claude
node g2 "Un outil\nlequel, combien de fois ?" code
node g3 "Fin\nClaude s'arrête" plain
end
w1 -> w2 "ton code"
w2 -> w3 "ton code"
g1 <-> g2 "action, résultat"
g1 --> g3 "objectif atteint"
```

Un workflow se dessine avant l'exécution. Tu peux borner son coût d'avance, tester chaque étape seule, et un auditeur peut lire le parcours. Un agent sait réagir à un cas que tu n'avais pas prévu, mais il peut aussi partir dans une mauvaise direction.

::: note Un agent reste borné par ton code
Claude choisit les étapes, mais ton code fixe la liste d'outils, les droits, les plafonds (tours, budget, durée) et le **critère d'arrêt** (*stopping criterion*), la condition qui met fin à la boucle. Un agent sans plafond de tours est un `while true` avec une carte bancaire.
:::

## Les cinq workflows, un par un

Anthropic décrit cinq workflows. Pour chacun, retiens le dessin, le **signe** qui l'annonce dans un énoncé, et son risque propre.

### 1. Prompt chaining : des étapes en série

Chaque appel travaille sur la sortie du précédent. Entre deux appels, un **gate** (un contrôle qui laisse passer ou arrête) vérifie le résultat intermédiaire. Place-le d'abord après l'étape la plus risquée.

```flow
title: Prompt chaining : le gate arrête l'erreur avant qu'elle se propage
caption: Le gate est un contrôle écrit en code, placé entre deux appels à Claude.
dir: LR
node a "Claude\nextrait les faits" claude
node g "Gate\ntout y est ?" code
node b "Claude\nanalyse" claude
node c "Claude\nrédige" claude
node x "Juriste\nreprend le dossier" human
a -> g
g -> b "oui"
b -> c
g --> x "non"
```

**Signe** : la tâche se découpe toujours de la même façon, en sous-tâches fixées d'avance. **Risque** : sans gate, une erreur du premier appel se propage à toute la suite. Écris ce gate en code chaque fois que c'est possible : toutes les parties sont-elles nommées, le total correspond-il, le JSON est-il complet ? La chaîne est en général plus lente qu'un appel unique, mais plus juste, car chaque appel a une tâche plus simple.

### 2. Routing : classer, puis aiguiller

Un premier appel, ou une simple règle, classe la demande. Chaque catégorie a son traitement.

```flow
title: Routing : un bon routeur sait dire « je ne sais pas »
caption: En pointillé, la sortie de secours. Teste le routeur à part, sur des demandes dont tu connais la bonne catégorie.
dir: TB
node q "Demande" plain
node r "Routeur\npetit modèle ou règle" code
node a "Prompt remboursement\npetit modèle" claude
node b "Prompt technique\ngrand modèle" claude
node c "Clarifier\nou passer la main" human
q -> r
r -> a "remboursement"
r -> b "panne"
r --> c "incertain"
```

**Signe** : des catégories nettes, à traiter différemment. On y gagne en qualité (un prompt par métier) ou en coût (les questions simples vont au petit modèle). **Risque** : un mauvais aiguillage condamne la suite. Si chaque demande mal aiguillée échoue, un routeur juste à 90 % plafonne tout le système à 90 %, quelle que soit la qualité des branches.

### 3. Parallelization : plusieurs appels en même temps

Deux variantes portent ce nom, et on les confond facilement. Le **sectioning** donne à chaque appel un morceau **différent**. Le **voting** donne à chaque appel le **même** travail.

```flow
title: Le sectioning partage le travail, le voting croise les avis
caption: Le sectioning assemble des morceaux différents. Le voting tranche entre plusieurs avis sur le même objet.
dir: TB
group s "Sectioning : un morceau chacun" claude
node s0 "Trois chapitres" plain
node s3 "Chap. 3" claude
node s2 "Chap. 2" claude
node s1 "Chap. 1" claude
node sf "Assembler" code
end
group v "Voting : le même travail pour tous" claude
node v0 "Un même code" plain
node v3 "Avis 3" claude
node v2 "Avis 2" claude
node v1 "Avis 1" claude
node vf "Voter" code
end
s0 -> s3
s0 -> s2
s0 -> s1
s3 -> sf
s2 -> sf
s1 -> sf
v0 -> v3
v0 -> v2
v0 -> v1
v3 -> vf
v2 -> vf
v1 -> vf
```

**Signe du sectioning** : des parties indépendantes, connues d'avance. Tu gagnes du temps, et chaque appel se concentre sur une seule partie. Autre usage courant : un appel répond pendant qu'un second vérifie que la demande est acceptable. **Signe du voting** : une erreur coûte cher et un seul avis ne suffit pas.

La règle de vote dépend de l'erreur que tu redoutes. Prends trois avis sur le même code. Si une seule alerte suffit à bloquer, tu rates moins de failles, mais tu reçois plus de fausses alertes (*false positives*). S'il faut deux alertes sur trois, tu reçois moins de fausses alertes, mais une faille vue par un seul avis passe. **Risque** : le même modèle avec le même prompt peut se tromper trois fois au même endroit. Varie l'angle de chaque lecture.

### 4. Orchestrator-workers : le découpage se décide en route

Un Claude **orchestrateur** lit la demande, la découpe, confie chaque morceau à un **worker** (un autre appel à Claude, ou un subagent), puis fait la synthèse. C'est le plus souple des cinq workflows : ton code fixe les trois temps (découper, traiter, réunir), et Claude choisit les morceaux.

```flow
title: Orchestrator-workers : personne ne connaît le nombre de morceaux d'avance
caption: En pointillé, les workers dont le nombre dépend de ce que l'orchestrateur découvre dans le code.
dir: TB
node q "Modifier l'API de paiement" plain
node o "Orchestrateur\nlit le code, puis découpe" claude
node a "Worker\nfichier trouvé 1" claude
node b "Worker\nfichier trouvé 2" claude
node c "Worker n\ncombien ?" plain
node s "Orchestrateur\nsynthèse" claude
q -> o
o -> a
o -> b
o --> c
a -> s
b -> s
c --> s
```

**Signe** : le nombre et la nature des sous-tâches dépendent de ce qu'on découvre. C'est ce qui distingue ce patron de la parallelization. Si ton **code** connaît les morceaux d'avance, c'est de la parallelization. Si **Claude** les trouve, c'est un orchestrateur. **Risque** : deux workers font le même travail, ou un morceau n'est confié à personne et rien ne le signale. Le [module multi-agents](#/m/multi-agents) détaille ce patron.

### 5. Evaluator-optimizer : produire, critiquer, recommencer

Un appel produit, un autre juge selon des critères écrits, et la critique nourrit l'essai suivant.

```flow
title: Evaluator-optimizer : on sort de la boucle par le succès ou par la limite d'essais
caption: Les contrôles exacts passent avant l'évaluateur, car ils coûtent moins cher. Un essai qu'ils refusent compte aussi dans la limite.
dir: TB
node s "Tâche et critères" plain
node g "Claude génère" claude
node t "Contrôles exacts\nschéma, tests, longueur" code
node e "Claude évalue\nselon des critères écrits" claude
node ok "Livrer" ok
node x "Passer la main\navec le dernier essai" human
s -> g
g <-> t "essai, ou erreur précise"
t -> e "contrôles passés"
e -> ok "critères remplis"
e --> g "critique, essai suivant"
e -> x "limite d'essais"
```

**Signe** : tu sais écrire les critères, Claude sait formuler une critique utile, et cette critique fait monter la qualité de façon mesurable. Une traduction littéraire s'y prête, tout comme une recherche où l'évaluateur décide s'il faut chercher encore. **Risque** : la boucle tourne pour rien. Si le deuxième essai n'est pas meilleur que le premier, elle ne produit que des factures. Garde l'évaluateur séparé du générateur, car un modèle qui part d'un contexte neuf voit souvent mieux les défauts qu'un modèle qui se relit. La conception du juge est traitée dans [le module LLM-as-judge](#/m/juge-llm).

Ces cinq patrons se combinent. Un routeur peut envoyer vers une chaîne, dont une étape est un voting.

## L'agent, et quand il se justifie

Un **agent** reçoit un objectif, puis boucle : Claude choisit une action, le code autour de lui l'exécute, l'environnement répond, et Claude choisit l'action suivante.

```flow
title: À chaque tour, l'agent agit puis lit un retour réel
caption: Le contrôle est dans la case « Ton code », hors du modèle. C'est ton code qui arrête la boucle au plafond.
dir: TB
node h "Personne\ndonne l'objectif, répond" human
node c "Claude\nchoisit la prochaine action" claude
node t "Ton code\ndroits, tours, budget" code
node e "Environnement\ntests, base, fichiers" ext
node f "Terminé\nrésultat vérifié" ok
node x "Arrêt\nplafond atteint" danger
h <-> c "objectif, question"
c -> f "objectif rempli"
c <-> t "action, retour"
t <-> e "exécute, observe"
t --> x "tours ou budget épuisés"
```

Trois signes réunis justifient un agent :

1. **Le chemin est imprévisible.** Le nombre et l'ordre des étapes dépendent de ce qu'on découvre.
2. **L'environnement répond.** Chaque action donne un retour réel, que l'article d'Anthropic appelle *ground truth from the environment* : un test passe, une requête renvoie des lignes.
3. **L'erreur est supportable.** Elle se détecte, se corrige, ou reste enfermée dans une sandbox.

Les agents de code réunissent les trois. À l'opposé, un agent qui envoie des courriers juridiques n'a ni retour réel, ni erreur supportable. Rien ne lui dit qu'il a tort, et le courrier est déjà parti.

Un agent coûte plus cher qu'un workflow, et il est exposé à l'**accumulation des erreurs** (*compounding errors*). Un petit risque d'erreur à chaque étape devient un grand risque sur toute la tâche.

```stack
title: À 95 % de réussite par étape, une tâche longue échoue le plus souvent
caption: En rouge, la part des tâches qui échouent. Le calcul multiplie 0,95 par lui-même à chaque étape. Il suppose que rien ne corrige les erreurs en route.
row "1 étape"
seg "tâche réussie" 95 ok "95 %"
seg "5 %" 5 danger
row "5 étapes"
seg "tâche réussie" 77 ok "77 %"
seg "échec" 23 danger "23 %"
row "20 étapes"
seg "tâche réussie" 36 ok "36 %"
seg "échec" 64 danger "64 %"
```

Pour tenir sur la durée, un agent doit voir ses erreurs et les corriger. Un environnement qui répond est donc le plus important des trois signes. Soigne aussi la description de ses outils autant qu'une interface pour humains : un outil ambigu peut provoquer la même erreur à chaque tour.

## Où se placent les Skills

Une **Skill** est un dossier avec un fichier `SKILL.md` : une procédure, et si besoin des scripts et des documents types. Au départ, seuls son nom et sa description occupent le contexte. Le reste se charge quand la tâche l'appelle. Dans Claude Code et l'Agent SDK, ce dossier est sur la machine où tourne l'agent. Avec la Messages API, tu publies d'abord ta Skill par l'API. Claude la lit ensuite dans l'outil d'exécution de code (*code execution tool*), que ta requête doit activer. Fin 2026, cette seconde voie manque sur certaines plateformes cloud, dont Amazon Bedrock.

Une Skill ne dit pas qui décide de la prochaine étape. Elle apporte un **savoir-faire** à celui qui décide. Compare-la aux autres façons d'ajouter une capacité :

| Tu veux ajouter | Prends | Parce que |
|---|---|---|
| Une façon de faire, réutilisée par plusieurs équipes | Une **Skill** | Elle se versionne, se partage et se charge à la demande |
| Une action sur un système, avec des droits | Un **outil** (ou un MCP server) | Le code contrôle les arguments et les accès |
| Un travail volumineux dont seul le résultat compte | Un **subagent** | Il a son propre contexte et ne rend que sa réponse finale |
| Un ordre d'étapes obligatoire | Un **workflow** en code | Claude ne peut pas sauter une étape |

::: trap Une Skill n'impose rien
Une Skill peut écrire « fais valider par la conformité ». Claude suivra le plus souvent cette consigne, sans garantie. Si l'étape est obligatoire, elle doit exister dans le code ou dans les droits de l'outil. La Skill guide, le code impose.
:::

Une erreur fréquente consiste à créer un agent par métier (facturation, livraison, technique) avec un routeur devant. Si ces agents lisent les mêmes données et sont souvent appelés ensemble, essaie d'abord un seul agent avec une Skill par métier : il n'y a plus d'aiguillage à rater, ni de contexte perdu quand un agent passe la main à un autre (*handoff*). Sépare les agents quand un seul aurait trop d'outils, ou des consignes qui se contredisent.

### Une Skill par domaine, un propriétaire par Skill

Découper par domaine change aussi **qui met à jour quoi**. Prends un transporteur dont l'assistant suit trois procédures : la douane, les matières dangereuses et les litiges. Dans un seul grand system prompt, chaque changement de règle passe par l'équipe de l'application, et peut dérégler les deux autres procédures. Avec trois Skills, chaque service tient la sienne.

```flow
title: Quand la douane change sa règle, le reste ne bouge pas
caption: Seule la Skill de la douane change de version. Le code de l'application reste le même.
dir: TB
node d "Service douane\npublie la version 7" human
node m "Service sécurité\nne change rien" human
node l "Service litiges\nne change rien" human
node sd "Skill douane\nversion 6, puis 7" ok
node sm "Skill matières dangereuses\nversion 3" data
node sl "Skill litiges\nversion 11" data
node a "Assistant\nmême code" claude
d -> sd
m -> sm
l -> sl
sd -> a
sm -> a
sl -> a
```

En production, l'application utilise une **pinned version** : une version précise de la Skill, écrite dans sa configuration. Sur l'API, c'est l'identifiant exact d'une version publiée. Le service douane publie la version 7, la fait relire, puis la teste seule et avec les deux autres Skills. L'identifiant ne change dans la configuration qu'après ces tests. Sans pinned version, l'API prend la dernière version : une publication peut changer aussitôt le comportement de l'agent, sans test.

## Ce que chaque choix délègue

Chaque patron trace une **limite de délégation** (*delegation boundary*), c'est-à-dire la ligne entre ce que Claude décide et ce que tu as fixé. Elle détermine où peut se glisser une erreur, et ce que tu pourras expliquer à un auditeur.

| Patron | Claude décide | Ton code décide | Gouvernance : pour pouvoir rendre des comptes |
|---|---|---|---|
| Augmented LLM | Le contenu de la réponse, l'usage des outils fournis | Quand appeler Claude, avec quels documents et quels outils | Il suffit de relire l'entrée et la sortie de l'appel |
| Workflow | Le contenu de chaque étape | L'ordre des étapes, les contrôles, les branches | Le parcours est connu d'avance, et chaque étape se teste et se trace |
| Orchestrator-workers | Le découpage et la synthèse | Les workers disponibles, leurs droits, les plafonds | Il faut garder une trace du découpage choisi |
| Agent | Les étapes, l'outil à appeler, le moment où l'objectif lui semble atteint | Les outils permis, les droits, les plafonds | Il faut la trace complète et une eval du résultat final |
| Une Skill, ajoutée au patron | Quand la charger, comment l'appliquer | Quelles Skills existent, leur version | Il faut un propriétaire, une revue et une pinned version |

Cette limite fixe aussi où un **contrôle** peut s'insérer, et ce qu'une **personne** peut approuver. Un point d'arrêt ne se pose qu'à un endroit que ton code connaît.

| Patron | Où un contrôle s'insère | Ce qu'une personne peut approuver |
|---|---|---|
| Augmented LLM | Sur la réponse, avant qu'elle serve | La réponse |
| Workflow | Entre deux étapes, n'importe lesquelles | Le résultat d'une étape précise, avant la suivante |
| Orchestrator-workers | Sur le découpage, puis sur ce que rendent les workers | Le découpage, avant de lancer les workers |
| Agent | Avant chaque tool call (appel d'outil), et sur le résultat final | Une action sensible, ou le résultat final |
| Une Skill, ajoutée au patron | À la publication d'une version | La procédure écrite, pas un dossier en cours |

Dans un agent, aucune étape n'est connue d'avance : tu peux exiger un accord avant l'outil `rembourser`, pas « avant l'étape 4 ». Si l'énoncé impose une approbation avant l'étape 4, choisis donc un patron où l'étape 4 existe dans ton code. La façon de présenter la demande est dans [la validation humaine](#/m/hitl).

Le choix joue enfin sur la **réutilisation**. Une Skill, un outil ou une description de subagent se partagent entre équipes et se versionnent comme une image de conteneur. Une chaîne de prompts codée dans un service se partage mal. Quand un énoncé insiste sur « dix équipes » et « une seule source de vérité », pense Skill ou MCP server commun, avec un propriétaire. Pour un « processus réglementé », cherche ce que la règle impose. Si c'est l'**ordre des étapes**, prends un workflow. Si c'est une **procédure écrite**, versionnée, relue et approuvée, prends une Skill. Les deux se combinent : le code tient l'ordre, et la Skill porte la méthode de chaque étape.

```flow
title: Quatre questions, posées dans cet ordre, donnent un premier choix de patron
caption: On s'arrête dès qu'une réponse mène à un patron. La production dira s'il faut en changer.
dir: TB
node a "Un appel bien outillé\natteint-il l'objectif ?" plain
node a1 "Augmented LLM" ok
node b "Connais-tu les étapes\navant l'exécution ?" plain
node w "Un workflow fixe\nprompt chaining, routing,\nparallelization,\nevaluator-optimizer" code
node c "Claude peut-il vérifier\nce qu'il fait ?" plain
node h "Humain aux commandes\nClaude assiste" human
node d "Des sous-tâches\nindépendantes et lourdes ?" plain
node ag "Un agent\navec plafonds et Skills" claude
node o "Orchestrator-workers" claude
a -> a1 "oui"
a -> b "non"
b -> w "oui"
b -> c "non"
c -> h "non"
c -> d "oui"
d -> ag "non"
d -> o "oui"
```

## Changer de patron avec des données

Le choix initial est une hypothèse. La production la confirme ou la dément. Trois mesures aident à trancher.

**Le coût par tâche réussie** (*cost per successful task*). Compte tout ce qu'un échec entraîne, y compris la reprise humaine.

::: example Workflow ou agent : le calcul
On compare les deux sur 1 000 demandes. Reprendre un échec à la main coûte 6 €.

| | Workflow | Agent |
|---|---|---|
| Coût par demande | 0,04 € | 0,22 € |
| Taux de réussite | 82 % | 91 % |
| Appels à Claude | 40 € | 220 € |
| Reprises humaines | 180 échecs × 6 € = 1 080 € | 90 échecs × 6 € = 540 € |
| **Total** | **1 120 €** | **760 €** |

L'agent coûte 5,5 fois plus en tokens et revient moins cher. Par demande, il coûte 0,18 € de plus (0,22 − 0,04). Il évite 9 échecs sur 100 (91 % − 82 %). Éviter un échec revient donc à 0,18 ÷ 0,09 = **2 €** : si une reprise coûte moins, garde le workflow.
:::

**Le taux de réussite par tranche** (*slice*), c'est-à-dire par type de cas. Une moyenne de 82 % peut cacher 97 % sur les cas courants et 30 % sur les cas atypiques. Si un contrôle détecte les échecs, essaie l'**hybride** : le workflow traite tout, et un agent reprend ce qui échoue.

```flow
title: L'hybride : l'agent ne voit que ce que le workflow n'a pas su faire
caption: Tout repose sur le contrôle. S'il laisse passer un échec, l'agent n'est pas appelé. Ici, on suppose que l'agent rattrape un échec sur deux.
dir: TB
node q "1 000 demandes" plain
node w "Workflow\nchemin courant" code
node k "Contrôle exact\nréussi ou non ?" code
node ok "Terminé" ok
node a "Agent\nplafonds de tours et de coût" claude
node h "Reprise humaine" human
q -> w
w -> k
k -> ok "820 réussies"
k -> a "180 échecs"
a -> ok "90 rattrapées"
a -> h "90 restantes"
```

```stack
title: Le coût total baisse quand l'agent ne traite que les échecs
caption: Pour 1 000 demandes, avec une reprise humaine à 6 €. En rose, les appels à Claude : 40 €, 220 €, puis 80 €. On suppose que l'agent rattrape un échec sur deux, à 0,22 € par demande.
row "Workflow seul : 1 120 €"
seg "" 40 claude
seg "reprises humaines" 1080 human "1 080 €"
row "Agent seul : 760 €"
seg "Claude" 220 claude "220 €"
seg "reprises humaines" 540 human "540 €"
seg "économisé" 360 plain
row "Hybride : 620 €"
seg "" 80 claude
seg "reprises humaines" 540 human "540 €"
seg "économisé" 500 plain
```

**La variance** (*variance*), ici la dispersion d'une exécution à l'autre. Regarde l'écart entre le cas médian et le p95 (la valeur que 95 % des cas ne dépassent pas), en coût, en durée et en nombre de tours. Un agent à 0,22 € en moyenne qui atteint parfois 9 € pose un problème de budget et de SLA, même si sa moyenne est bonne. Relance aussi dix fois la même demande : si les résultats diffèrent, un seul essai par cas ne suffit pas pour mesurer le taux de réussite.

| Ce que montrent les données | Ce que ça suggère |
|---|---|
| Dans 90 % des cas, l'agent suit la même trajectoire (*trajectory*) : les mêmes outils, dans le même ordre | Écrire cette séquence en workflow, garder l'agent pour le reste |
| Le workflow gagne une branche `if` par semaine et le taux d'exceptions monte | Confier à un agent la partie dont les étapes varient |
| Le coût et la durée sont très dispersés, et les cas longs ne réussissent pas mieux | Baisser les plafonds, ou revenir au workflow |
| La plupart des échecs viennent d'un routeur qui s'est trompé de branche | Corriger le routeur, ou le supprimer au profit d'un agent avec Skills |
| Les demandes en échec suivent le chemin prévu, et presque toutes échouent à la même étape | Garder le workflow, réparer cette étape et lui donner son propre jeu de tests |
| Un auditeur exige un parcours identique à chaque fois | Choisir le workflow, quel que soit le taux de réussite de l'agent |
| Le nouveau modèle réussit sans l'étape de contrôle ajoutée pour l'ancien | Retirer cette étape, après mesure |

Quand tu changes de modèle, une partie de ton code compense encore une **faiblesse de l'ancien** : un découpage forcé, un rappel, une relecture. Retire ce qui ne sert plus, après mesure. Garde quand même une étape en code dans quatre cas :

- la même entrée doit toujours donner la même sortie ;
- l'étape porte une contrainte que tu sais nommer (droit d'accès, durée, taille du contexte) ;
- une personne doit décider ;
- le parcours doit être prévisible.

La bascule se fait comme tout déploiement risqué. Rejoue d'abord des cas réels sur le nouveau patron. Fais-le ensuite tourner en **shadow mode** : il répond, personne n'utilise sa réponse. Donne-lui enfin une petite part du trafic (*canary*), par exemple 5 %, avec un seuil de rollback écrit d'avance. Le nombre de cas nécessaires est traité dans [le module expériences](#/m/experiences).

### Un agent dans une seule étape

L'hybride vu plus haut appelle l'agent **après** le workflow, sur ses échecs. Tu peux aussi loger l'agent **dans** le workflow. Le signe qui l'annonce : toutes les étapes sont fixes, sauf une. Prends une banque qui traite les débits contestés. Recevoir, contrôler, décider et notifier se font toujours pareil. L'enquête, elle, change à chaque dossier.

```flow
title: L'agent n'occupe qu'une étape, et toutes les autres sont fixes
caption: L'agent enquête en lecture seule. Le code garde l'ordre, et une personne décide.
dir: TB
node r "Recevoir\nnuméro, montant, date" code
node a "Enquêter : un agent\n12 tours, 0,50 €, lecture seule" claude
node k "Contrôler en code\nchaque preuve existe ?" code
node d "Décider\nun analyste" human
node n "Notifier le client" code
node h "Enquête à la main\navec les pistes trouvées" human
r -> a "dossier"
a -> k "cause et preuves"
k -> d "conforme"
d -> n
a --> h "plafond atteint"
k --> h "non conforme"
```

L'étape confiée à l'agent a un **contrat**, comme un appel à un service externe :

| Clause | Dans l'exemple |
|---|---|
| Entrée, fournie par le code | Le compte, l'opération, la période. L'agent ne choisit pas le client |
| Outils | Trois outils de lecture : relevés, commerçant, messages. Aucun ne rembourse |
| Plafonds | 12 tours et 0,50 € par dossier. Dans l'Agent SDK en Python : `max_turns` et `max_budget_usd` (en dollars). Le SDK estime la dépense après chaque réponse, donc un léger dépassement reste possible |
| Critère d'arrêt | Une cause avec au moins une preuve, ou « cause inconnue » |
| Forme de la sortie | Un JSON à trois champs, imposés par un schéma : `cause`, `preuves`, `confiance` |

Au retour, le code vérifie ce qui se vérifie : chaque preuve citée existe, le montant correspond. Si un plafond est atteint, une branche **prévue** envoie le dossier à l'enquête manuelle, avec les pistes déjà trouvées. Sans cette branche, une enquête incomplète passerait pour un résultat.

Pourquoi ne pas confier tout le processus à l'agent ? Les étapes fixes perdraient leur ordre garanti, leur coût prévisible et l'accord d'une personne. L'agent pourrait notifier le client avant la décision. Ici, une enquête ratée reste enfermée dans une étape qui n'a que le droit de lire.

## Choisir le harness, le framework et les standards

Le **harness** est tout le code autour du modèle : la boucle, l'exécution des outils, les droits, la gestion du contexte, les reprises après une erreur. Tu peux l'écrire ou l'adopter.

| Option | Tu écris | Prends-la quand |
|---|---|---|
| Appels directs à la Messages API | La boucle entière | Le workflow est simple, ou tu veux tout contrôler |
| Tool runner des SDK (bêta) | Les outils | La boucle est courte et tourne dans ton service |
| Claude Agent SDK | La configuration, les hooks | L'agent travaille sur des fichiers et des commandes, chez toi |
| Managed Agents (bêta) | La définition de l'agent | Tu veux déléguer aussi la boucle, les sessions et, si tu le souhaites, la sandbox |
| Framework tiers | Un graphe ou une configuration | L'équipe le maîtrise, ou il faut plusieurs fournisseurs de modèles |

Le choix de la surface (où tu appelles Claude) et du runtime (ce qui fait tourner l'agent) a son propre [module](#/m/surfaces-runtimes). Ici, retiens trois critères pour choisir un harness commun à plusieurs équipes.

- **La transparence.** Tu dois pouvoir lire la requête exacte envoyée au modèle, et sa réponse brute. Sinon, tu diagnostiques à l'aveugle.
- **Le coût de sortie** : ce que tu devrais refaire pour quitter ce harness. Il mesure ta dépendance (*lock-in*). Des outils exposés en MCP, des Skills et des evals se réutilisent ailleurs. Une logique métier écrite dans les abstractions d'un framework est à refaire.
- **Le standard commun.** Dès que plusieurs équipes construisent des agents, fixe des formats : MCP pour les outils, Skills pour les procédures, JSON Schema pour les sorties, OpenTelemetry pour les traces. Laisse chaque équipe libre du reste. C'est ce que tu fais avec Kubernetes : une interface stable, des implémentations qui changent.

### Évaluer un framework tiers

Un framework fait gagner du temps au début : la boucle, les connecteurs et les patrons courants sont souvent prêts. Ses coûts arrivent plus tard.

| Coût | Ce que tu observes |
|---|---|
| Des **couches qui cachent** les prompts et les réponses | Le prompt envoyé peut différer de celui que tu as écrit : consigne ajoutée, historique résumé ou coupé. Une mauvaise réponse devient difficile à expliquer |
| Un **retard sur l'API** | Un nouveau champ, un nouveau type de bloc ou un en-tête de bêta peut être refusé, ou retiré sans erreur |
| Une **complexité trop facile à ajouter** | Ajouter un agent prend une ligne, même quand un appel suffisait |

Les blocs de thinking, où Claude raisonne avant de répondre, montrent bien ce retard. Quand ton code rend un résultat d'outil, il doit renvoyer aussi tous les blocs de thinking du tour, sans les modifier. Si le framework en retire une partie, l'API renvoie une erreur 400. S'il les retire tous, Claude perd son raisonnement, parfois sans erreur : la qualité baisse et rien ne le signale.

Fais donc un essai d'une demi-journée **avant** d'adopter :

1. Affiche la requête exacte d'un tour avec outil, et compare-la à ce que tu as écrit.
2. Fais passer un champ récent et un en-tête de bêta, puis vérifie qu'ils arrivent à l'API.
3. Enchaîne deux tours avec outil, sur une demande assez difficile pour que Claude réfléchisse. Vérifie que les blocs de thinking repartent intacts.

Si un de ces essais échoue et que le framework ne laisse pas appeler l'API directement, réserve-le aux prototypes. Anthropic conseille de commencer par l'API directe, et de comprendre le code sous le framework que tu adoptes.

::: case L'agent de rapprochement qui coûte trop cher
**Situation.** Une équipe finance a remplacé un script par un agent qui rapproche les paiements et les factures. Taux de réussite : 94 %, contre 88 % pour le script. Coût moyen : 0,35 € par paiement, avec un p95 à 4 €. Volume : 50 000 paiements par mois. Les auditeurs demandent pourquoi deux paiements identiques ont suivi des parcours différents. Les traces montrent que 91 % des exécutions appellent les quatre mêmes outils dans le même ordre.

**Ce qu'on élimine.** Un modèle moins cher réduirait la facture, mais laisserait la variance et la question des auditeurs. Ajouter « suis toujours les mêmes étapes » au prompt n'impose rien. Revenir au script ferait perdre les six points de réussite, qui viennent des cas atypiques.

**Décision.** Écrire la séquence des quatre outils en workflow, avec un seul appel à Claude pour lire les libellés ambigus et un contrôle exact sur les montants. Les paiements qui ne passent pas le contrôle, environ 9 %, partent vers l'agent, limité à 15 tours et 1 € par cas. Ce que l'agent ne résout pas va à un comptable.

**Ce qu'on vérifie avant de basculer.** On rejoue un mois de paiements. Les deux versions sont comparées sur le taux de réussite, le coût par rapprochement réussi et le p95, tranche par tranche.

**Ce qu'on n'a pas fait.** On n'a pas traité « l'agent » comme une erreur. Il a servi à découvrir la séquence, et il garde la partie qu'on ne sait pas écrire d'avance.
:::

## Pièges d'examen

- **« Un système multi-agent »** pour une tâche dont les étapes sont connues : un workflow suffit.
- **« Un workflow plus détaillé »** pour un problème dont les étapes dépendent de ce qu'on trouve : tu écriras des branches sans fin. Un agent convient mieux, si ses actions se vérifient.
- **Le coût par appel comme seul critère.** Compte aussi le prix des échecs.
- **La Skill comme garantie.** Une étape obligatoire se met dans le code.
- **« Adopter un framework »** comme remède à une mauvaise qualité. Un framework change la plomberie, il ne corrige ni le prompt ni les outils.

## Fiche de révision

| Tu lis dans l'énoncé | Tu penses |
|---|---|
| Une seule tâche, avec les documents fournis | Augmented LLM : un appel bien préparé |
| Les étapes sont fixes, avec un contrôle entre elles | Prompt chaining, avec un gate (ce contrôle) |
| Des catégories nettes se traitent différemment | Routing : classer, puis aiguiller. Évalue le routeur à part |
| Les morceaux sont indépendants et connus d'avance | Parallelization (sectioning) : un appel par morceau |
| Rater une faille coûte cher, un seul avis ne suffit pas | Parallelization (voting) : plusieurs appels, même travail |
| On ignore le nombre de sous-tâches | Orchestrator-workers : Claude découpe |
| Les critères sont clairs et la critique améliore l'essai | Evaluator-optimizer, avec une limite d'essais |
| Le chemin est imprévisible et chaque action se vérifie | Agent, avec des plafonds de tours et de budget |
| Un savoir-faire se partage entre équipes | Skill versionnée, avec un propriétaire |
| Les règles d'un seul domaine changent souvent | Une Skill par domaine, mise à jour par son service |
| Un processus est réglementé | Workflow si la règle impose l'ordre. Skill à pinned version (figée) si elle impose une procédure écrite |
| Les échecs se concentrent sur les cas atypiques | Hybride : le workflow, puis un agent qui reprend les échecs |
| Toutes les étapes sont fixes, sauf une | Workflow, avec un agent dans cette étape, borné par un contrat |
| Une personne approuve avant une étape précise | Un patron où ton code connaît cette étape, comme un workflow |

**Le réflexe** : demande qui décide de la prochaine étape, puis si quelqu'un peut vérifier qu'elle est bonne. Ces deux réponses donnent le patron.
