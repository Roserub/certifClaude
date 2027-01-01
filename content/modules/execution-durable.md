---
id: execution-durable
title: Exécution durable d'un agent
summary: Faire survivre un agent long à un crash, à un déploiement, à une attente humaine et à un changement de modèle, sans perdre le travail ni refaire deux fois la même action.
intro: "Un agent qui travaille des heures finira par être interrompu. L'exécution durable lui permet de reprendre là où il était."
minutes: 40
objectives: [D1.2]
sources:
  - title: Run Claude Code programmatically (Claude Code Docs)
    url: https://code.claude.com/docs/en/headless.md
  - title: Paquet @anthropic-ai/claude-agent-sdk 0.3.358, types et exécutable (npm)
    url: https://www.npmjs.com/package/@anthropic-ai/claude-agent-sdk
  - title: Hosting the Agent SDK (Claude Code Docs)
    url: https://code.claude.com/docs/en/agent-sdk/hosting.md
  - title: Persist sessions to external storage (Claude Code Docs)
    url: https://code.claude.com/docs/en/agent-sdk/session-storage.md
  - title: File checkpointing (Claude Code Docs)
    url: https://code.claude.com/docs/en/agent-sdk/file-checkpointing.md
  - title: Self-hosted Claude Managed Agents (Claude Docs)
    url: https://platform.claude.com/docs/en/managed-agents/self-hosted.md
  - title: Effective harnesses for long-running agents (Anthropic Engineering)
    url: https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents
  - title: Preserved thinking (Claude Docs)
    url: https://platform.claude.com/docs/en/build-with-claude/preserved-thinking.md
  - title: Compaction at a token threshold (Claude Docs)
    url: https://platform.claude.com/docs/en/build-with-claude/compaction-threshold.md
  - title: Paquet leaderelection de client-go (Kubernetes)
    url: https://pkg.go.dev/k8s.io/client-go/tools/leaderelection
  - title: Workflow Definition (documentation de Temporal)
    url: https://docs.temporal.io/workflow-definition
  - title: Memory tool (Claude Docs)
    url: https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool.md
---

## En une minute

- Une **exécution durable** (*durable execution*) reprend après une interruption au lieu de recommencer. Il faut pour cela sauver l'état **hors du processus**, à chaque étape.
- L'état a plusieurs parties : la conversation, les fichiers, l'avancement, les actions déjà faites à l'extérieur, la configuration, les compteurs. Si la reprise en oublie une, l'agent se trompe avec assurance.
- La conversation se restaure. **Un effet externe ne revient pas en arrière tout seul** : un e-mail parti est parti. L'agent vérifie donc l'état réel avant d'agir, et ses outils sont **idempotents** : les appeler deux fois produit un seul effet.
- Une conversation démarrée garde son modèle, ses consignes (`system`) et ses outils (`tools`). La nouvelle configuration sert aux nouvelles conversations.
- Changer de modèle en route garde la conversation, mais peut faire perdre le raisonnement passé. Ce raisonnement est rangé dans des blocs de **thinking**, liés au modèle et parfois au compte.

## Un agent est un pod, pas un Deployment

Un agent, lancé dans un pod, migre la CI de 60 dépôts et ouvre une pull request (PR) par dépôt. Au 23e, Kubernetes vide le nœud et le pod meurt. Un autre pod démarre. Que sait-il du travail déjà fait ? Rien. S'il recommence, il ouvre 22 PR en double. S'il saute au 24e dépôt, il laisse le 23e à moitié modifié.

```stack
title: Après un crash au 23e dépôt, seul un journal écrit à chaque étape évite de refaire
caption: Chaque barre représente les 60 dépôts à migrer.
row "Rien n'est sauvé"
seg "22 refaits" 22 danger "et autant de doublons"
seg "38 à faire" 38 data "dont le 23e, à moitié modifié"
row "Checkpoint tous les 15 dépôts"
seg "15 acquis" 15 ok
seg "7 refaits" 7 danger
seg "38 à faire" 38 data "dont le 23e, à moitié modifié"
row "Journal écrit à chaque étape"
seg "22 acquis" 22 ok
seg "38 à faire" 38 data "le 23e est noté en cours, donc vérifié d'abord"
```

La règle de Kubernetes s'applique : un pod est jetable, donc ce qui doit survivre se range ailleurs. Pour un agent, la liste est plus longue.

| Ce qu'il faut garder | Où c'est par défaut | Comment le faire survivre |
|---|---|---|
| **Conversation** | Dans la mémoire ou sur le disque du pod | Un journal externe, écrit à chaque étape |
| **Fichiers de travail** | Sur le disque du pod | Un volume persistant, ou des commits poussés sur une branche |
| **Effets externes** (pull request, paiement, e-mail) | Dans les systèmes distants | Une idempotency key, la même à chaque tentative, et l'identifiant de chaque objet créé |
| **Avancement** | Nulle part, ou dans le texte de la conversation | Une table ou un fichier d'avancement structuré |
| **Configuration** (modèle, prompt, outils) | Dans l'image ou une ConfigMap | La version utilisée, enregistrée avec la session |
| **Compteurs** (budget, nombre de tours) | Dans la mémoire du pod | Une base externe. Dans l'Agent SDK, le plafond de dépense `maxBudgetUsd` ne compte que l'appel en cours : chaque reprise repart de zéro |

## Trois moyens de sauver l'état

**Checkpoint** (point de reprise) : une photo de l'état à un moment sûr. À la reprise, on charge la dernière photo. C'est simple, mais le travail fait depuis cette photo est perdu ou refait.

**Event sourcing** (journal d'événements) : on ajoute des lignes à un journal, sans jamais en modifier. Chaque fait est une ligne : message reçu, outil demandé, résultat obtenu. L'état courant se **recalcule** en relisant le journal. On y gagne une trace complète pour l'audit, et le retour possible à n'importe quel point. La conversation d'un agent a déjà cette forme : chaque tour ajoute des messages à la fin, sans toucher aux anciens.

**Moteur de workflow durable** (*durable workflow engine*) : un service qui enregistre le résultat de chaque étape et relance ton code après un crash. Temporal, par exemple, rejoue le code du workflow depuis le début (*replay*). Les étapes déjà faites renvoient alors leur résultat enregistré.

Ce code doit donc être **déterministe** : avec les mêmes entrées, il prend toujours les mêmes décisions. Claude, lui, peut répondre autrement à la même question. Place donc chaque appel à Claude, et chaque tool call, dans une **activité** (*activity*) : une étape dont le moteur enregistre le résultat. Le moteur relance une activité qui échoue : son effet doit rester idempotent.

Un déploiement pose un autre problème. Si tu changes l'ordre des étapes dans le code, le rejeu des exécutions en cours peut échouer. Garde alors les deux versions du code jusqu'à la fin de ces exécutions (*workflow versioning*).

| Besoin | Choix |
|---|---|
| Une tâche de quelques minutes, sans effet externe | Rien à sauver : on relance depuis le début |
| Un agent qui travaille quelques heures sur un dépôt | Une session enregistrée hors du pod, plus des commits réguliers |
| Un audit complet, ou le retour à un point donné | Un journal d'événements |
| De nombreuses étapes, des attentes de plusieurs jours, des **compensations** (actions qui défont une étape déjà faite) | Un moteur de workflow, où l'agent est une ou plusieurs activités |
| Aucune équipe pour exploiter tout cela | Managed Agents, si ta [plateforme](#/m/surfaces-runtimes) le propose |

::: note Le parallèle GitOps
Git tient l'état voulu, le contrôleur observe l'état réel et réduit l'écart. Un agent durable suit la même boucle : il relit l'objectif, **observe ce qui existe vraiment**, fait l'étape manquante et la note.
:::

```flow
title: Reprendre, c'est relire puis comparer avant d'agir
caption: Après un crash, l'agent repart toujours du haut, jamais directement de l'action. PR : pull request.
dir: TB
node cr "Démarrage ou reprise" plain
node j "1. Relire le journal\nobjectif et étapes faites" data
node o "2. Observer le réel\nla PR existe-t-elle ?" ext
node f "3a. Faire l'étape\navec une idempotency key" code
node g "3b. Ne pas refaire\nretrouver l'identifiant" ok
node n "4. Noter le résultat\net l'identifiant" data
cr -> j
j -> o
o -> f "non"
o -> g "oui"
f -> n
g -> n
n -> o "étape suivante"
```

## La fenêtre dangereuse : entre l'effet et la note

À quel moment de la boucle faut-il écrire dans le journal ? Une première fois après la réponse du modèle, **avant** d'exécuter l'outil. Une seconde fois après le résultat.

```python
def etape(session):
    rep = client.messages.create(
        model=session.modele,              # version épinglée dans la session
        system=session.system,             # texte d'origine, sans le reconstruire
        tools=session.tools,
        messages=journal.relire(session.id),  # l'historique exact, dans l'ordre
        max_tokens=16000,
    )
    if rep.stop_reason != "tool_use":
        return autre_fin(session, rep)     # fini, tronqué, refusé ou en pause : à traiter à part
    journal.ajouter(session.id, "assistant", rep.content)      # 1. avant tout effet

    resultats = []
    for appel in (b for b in rep.content if b.type == "tool_use"):
        cle = cle_metier(session.tache, appel.name, appel.input)  # 2. même intention, même clé
        resultats.append(executer(appel, idempotency_key=cle))    # un tool_result, même en échec
    journal.ajouter(session.id, "user", resultats)             # 3. avant le tour suivant
```

Pourquoi enregistrer la réponse d'abord ? Si le pod meurt juste après cette écriture (le 1 du code), la reprise relit la demande et la traite. Sans cette écriture, elle rappelle le modèle, qui peut formuler une **autre** demande, avec un autre identifiant. Plus rien ne dit alors que la première action a eu lieu.

```seq
title: Face à une demande sans résultat, le pod 2 vérifie avant d'agir
caption: La clé K désigne l'action voulue. Elle reste la même à chaque tentative. PR : pull request.
actor a "Agent, pod 1" code
actor j "Journal" data
actor g "API Git" ext
actor b "Agent, pod 2" code
a -> j "demande : ouvrir la PR"
a -> g "créer la PR, clé K"
note a "le pod meurt" danger
b -> j "relire"
j --> b "demande sans résultat"
b -> g "PR avec la clé K ?"
g --> b "oui, numéro 512"
b -> j "résultat : PR 512"
```

Le journal montre une demande **sans résultat**. Ton code ne sait pas si l'action a eu lieu. Il a trois réactions possibles :

- **Interroger** le système distant avec la clé, puis enregistrer ce qu'il répond. C'est la bonne réaction quand l'API le permet.
- **Rejouer** l'appel avec la même clé, si le système distant reconnaît les doublons et les ignore.
- **Suspendre et demander** à un humain, si l'action est irréversible et que le code ne peut pas vérifier.

L'historique doit aussi rester valide : l'API exige un `tool_result` (un résultat) pour chaque `tool_use` (une demande d'outil) que ton code doit exécuter. Si tu ne retrouves pas le résultat, renvoie `is_error: true` avec un texte clair, comme « interrompu, état inconnu, vérifie avant de recommencer ».

L'**idempotency key** doit décrire l'intention, par exemple « migration-ci, dépôt facturation ». Un UUID tiré au hasard à chaque tentative n'évite aucun doublon, car la clé change à chaque fois. Le module [fiabilité](#/m/fiabilite) détaille ces clés.

### Un seul pod par session

Un pod qu'on croyait mort peut être seulement lent. Deux pods travaillent alors sur la même session, et le journal mêle deux suites de décisions. Pour l'éviter, un pod prend un **bail** (*lease*) avant de reprendre : un droit exclusif, limité dans le temps. Les contrôleurs Kubernetes élisent leur leader de cette façon.

Le bail ne suffit pas, car le pod lent ne sait pas que le sien a expiré. Ajoute donc à chaque bail un numéro de version qui augmente (*fencing token*) : le journal refuse les écritures faites avec un ancien numéro. Un service externe, lui, ne vérifie en général pas ce numéro : garde l'idempotency key pour lui.

```seq
title: Le pod lent se réveille, et le journal refuse son écriture
caption: Le bail est un droit exclusif et temporaire. Sa version augmente à chaque prise.
actor a "Pod 1" code
actor j "Journal" data
actor b "Pod 2" code
a -> j "prend le bail, version 7"
note a "ralenti cinq minutes" danger
b -> j "bail expiré : prend la version 8"
j --> b "historique"
b -> j "écrit avec la version 8"
a -> j "écrit avec la version 7"
j --> a "refusé, bail expiré"
note a "s'arrête sans agir" ok
```

### S'arrêter proprement

Un arrêt annoncé se prépare (*graceful shutdown*). Quand il reçoit `SIGTERM`, ton agent n'appelle plus le modèle, termine ou annule l'outil en cours, écrit dans le journal, rend son bail et s'arrête. Règle `terminationGracePeriodSeconds` (30 secondes par défaut) sur la durée réelle de l'outil le plus long. Un pod tué pour dépassement de mémoire (`OOMKilled`), lui, ne reçoit aucun préavis.

Avec `claude -p`, qui lance Claude Code sans terminal interactif (*headless*), un `SIGTERM` tue la commande Bash en cours et laisse le tour inachevé, sans résultat. Pour clore le tour proprement, envoie d'abord `SIGINT`, ou appelle `interrupt()` dans l'Agent SDK. Par défaut, la reprise ne relance pas un tour inachevé : c'est ton prochain prompt qui conduit la suite.

## Reprendre avec l'Agent SDK et Managed Agents

| | Agent SDK | Managed Agents |
|---|---|---|
| Conversation | Un fichier local, repris avec `resume: sessionId` | Conservée côté serveur : l'identifiant de la session suffit. Si tu héberges ce serveur toi-même, il lui faut une base PostgreSQL |
| Perte du disque | Conversation perdue, sauf si l'option `sessionStore` la copie vers ton stockage | Sans effet sur la conversation, gardée par le serveur |
| Fichiers | À toi de les garder : volume ou branche Git | Dans la sandbox de la session, l'espace isolé où l'agent travaille. Chez Anthropic, la sandbox est gardée 30 jours après sa création, pas plus. Avant ce délai, pousse les fichiers utiles dans Git ou exporte-les |
| Configuration | Par défaut, le system prompt est enregistré au premier appel. Les outils et les options sont ceux que tu redonnes à la reprise | Le modèle et le system prompt sont figés à la création de la session. Seuls les outils et les MCP servers peuvent changer ensuite, quand la session est au repos |
| Ton application tombe | L'agent s'arrête avec elle | La session continue. Au retour, rouvre le flux d'événements, puis relis `events.list()` pour voir ceux que tu as manqués, sans traiter deux fois le même |
| Effets externes | À toi de les vérifier | À toi de les vérifier, surtout ceux de tes custom tools |

Trois précisions sur l'Agent SDK :

- **`sessionStore` ne copie que la conversation**, ni les fichiers de travail, ni les fichiers mémoire. Le SDK écrit d'abord en local, puis copie les messages par lots. Si un lot échoue trois fois, ou si la copie met trop longtemps, le SDK l'abandonne et la session continue. Un message système `mirror_error` le signale : pose une alerte dessus. À la reprise, relance l'agent dans le **même répertoire de travail**, car la session est rangée sous ce chemin.
- **`enableFileCheckpointing` copie les fichiers avant de les modifier, et `rewindFiles()` les remet dans l'état où ils étaient lors d'un de tes prompts.** Ces copies restent sur le disque local : elles servent à annuler des éditions, pas à survivre à la perte du pod. Elles couvrent les fichiers que l'agent principal édite avec `Write`, `Edit` ou `NotebookEdit`. Un fichier modifié seulement par une commande Bash ou par un subagent n'est pas suivi. Cette option ne se combine pas avec `sessionStore` : le SDK renvoie une erreur au démarrage.
- **Un hook `SessionStart`, ton code lancé à l'ouverture d'une session, se déclenche aussi à la reprise.** S'il crée une branche ou envoie une notification, il doit pouvoir s'exécuter deux fois sans dégât.

Avec Managed Agents, un **custom tool**, un outil que tu as défini, s'exécute dans **ton** application. Si elle meurt pendant l'appel, la session attend toujours la réponse, et l'appel garde le même identifiant. Envoie donc cet identifiant comme idempotency key au service que tu appelles : rejouer l'appel ne créera pas de doublon, si ce service reconnaît la clé. Et enregistre le résultat avant de l'envoyer à la session.

### Tester la reprise avant la production

Lance l'agent sur une vraie tâche, puis tue-le avec `SIGKILL` **au milieu d'un tool call**. Relance-le sur un **autre nœud, au disque vide**, dans le même répertoire de travail. Contrôle ensuite quatre choses :

1. **La conversation** : l'agent connaît une décision prise avant la coupure.
2. **Les fichiers de travail** : ses dernières modifications sont là.
3. **L'avancement et la mémoire** : il reprend à la bonne étape, avec ses notes.
4. **Les effets externes** : l'action interrompue existe une seule fois.

Le piège est de relancer sur le même disque : la reprise réussit, mais ne prouve rien, car les fichiers locaux sont encore là.

### Attendre un humain pendant deux jours

Ne garde pas un pod en vie pour attendre une approbation. Enregistre la demande, arrête le processus, et reprends quand la réponse arrive. Avec l'Agent SDK ou `claude -p`, cela se fait en trois temps :

1. **Suspendre.** Un hook `PreToolUse`, du code lancé avant chaque outil, répond `defer` (« plus tard »). L'exécution se termine sur cet appel, avec `stop_reason: "tool_deferred"`. Lis ce champ, car `subtype` vaut quand même `success`, comme si la tâche était finie.
2. **Attendre.** Le fichier de session doit survivre au pod. Claude Code l'efface par défaut au bout de 30 jours.
3. **Reprendre** la session avec les mêmes hooks et les mêmes outils, **sans nouveau prompt**. Le hook se déclenche encore, et cette fois il autorise ou refuse l'appel.

Avec Managed Agents, la session passe au repos (`idle`) quand elle n'a plus rien d'autre à faire, et signale qu'elle attend une réponse (`requires_action`). Dans les deux systèmes, **revérifie les faits** à la reprise : le montant ou le stock ont pu changer.

## Survivre à un changement de version

Tu déploies un nouveau prompt pendant que 200 conversations sont en cours. C'est aussi une interruption.

### À quoi un bloc de thinking est lié

Un bloc de **thinking** contient le raisonnement de Claude et porte une signature. Sur les modèles récents, cette signature peut le lier à trois choses.

| Lié à | Ce qui rompt le lien | Ce qui se passe |
|---|---|---|
| **Modèle** | Passer à un modèle qui ne sait pas lire ces blocs | La requête est acceptée, et l'API écarte les blocs sans erreur |
| **Compte** | Rejouer la conversation depuis une autre organisation ou un autre cloud, si les deux comptes ne sont pas reliés | La requête est acceptée, et l'API écarte les blocs sans erreur |
| **Préfixe** (`system`, `tools`, messages précédents) | Modifier un élément placé avant le bloc | L'API renvoie une erreur 400, ou écarte les blocs, ou les laisse passer, selon le modèle et le réglage |

Le lien au compte ne concerne que Fable 5.2, Mythos 5.2, Opus 5.6, Sonnet 5.6, Sonnet 5.5 et Haiku 5.5. Dans Claude Code et l'Agent SDK, reprendre une conversation née dans une autre organisation peut renvoyer une erreur 403.

Quand le préfixe a changé, la réaction par défaut dépend du modèle appelé :

| Modèle | Réaction par défaut (le traitement par lots fait exception) |
|---|---|
| Fable 5.2, Mythos 5.2, Mythos 5.1, Opus 5.6, Sonnet 5.6 | Erreur 400 |
| Fable 5.1, Opus 5.5, Sonnet 5.5, Haiku 5.5 | Soit une erreur 400, soit aucune erreur : le modèle lit alors un raisonnement qui ne correspond plus à la conversation |

Avec `prefix_mismatch_behavior: "drop_block"` (bêta), l'API écarte les blocs au lieu de renvoyer l'erreur.

```flow
title: Après un déploiement, une conversation en cours garde son ancienne configuration
caption: Le chemin rouge se prend sans le vouloir, quand le code relit le prompt dans la nouvelle configuration.
dir: TB
node s "Session à reprendre" data
node q "La configuration\na-t-elle changé ?" plain
node same "Reprendre\nrien à adapter" ok
node q2 "L'ancien modèle\nest-il encore servi ?" plain
node p "Garder l'ancienne version\nmodèle, system et tools" ok
node m "Changer le modèle seul\nhistorique intact" claude
node x "Nouveau system\nsur l'ancien historique" danger
node e "Erreur 400\nou raisonnement périmé" danger
s -> q
q -> same "non"
q -> q2 "oui"
q2 -> p "oui"
q2 -> m "non"
q --> x "erreur fréquente"
x -> e
```

Cinq règles évitent ces pertes :

- **Stocke les messages tels quels**, pas une version reconstruite. Un ORM, la couche qui range tes objets en base, peut supprimer, réordonner, fusionner ou découper des blocs, ou perdre leur signature. L'ordre des clés JSON ne déclenche pas l'erreur 400, mais il peut faire perdre le cache.
- **Range avec la session** l'identifiant exact du modèle, le `system` et les `tools` envoyés. Une date recalculée dans le prompt suffit à changer le préfixe et à perdre le [cache](#/m/prompt-caching).
- **Ajoute au lieu de modifier.** Une consigne nouvelle s'ajoute à la fin de l'historique, dans un message `system`. Place-le juste après un message `user`, y compris un message de résultats d'outils : ailleurs, l'API renvoie en général une erreur 400. Opus 4.8 et tous les modèles à partir de la version 5 acceptent ces messages, sauf Sonnet 5. Un outil s'ajoute ou se retire de la même façon, avec un bloc `tool_addition` ou `tool_removal` (bêta). C'est le moyen de retirer tout de suite un outil dangereux.
- **En changeant de modèle, garde l'historique intact.** N'enlève pas les blocs « par précaution » : le nouveau modèle sait peut-être les lire, et si tu reviens au premier, il les relit. Un modèle plus puissant ne les lit pas toujours. Vérifie aussi que le nouveau modèle accepte ton réglage `thinking` et les messages `system` de l'historique. Sinon, il renvoie une erreur 400.
- **Écris les décisions en clair.** Une décision notée dans un fichier d'avancement reste lisible, même si le thinking est perdu.

Claude Code, Managed Agents et l'Agent SDK gèrent cet historique pour toi. Par défaut, l'Agent SDK enregistre le system prompt au premier appel et le réutilise à la reprise, jusqu'à la compaction (le résumé de l'historique). Un nouveau system prompt donné avec `resume` reste donc sans effet d'ici là. Redonne quand même le même system prompt et les mêmes outils à chaque reprise : en mode *bare*, un démarrage allégé conseillé en CI, cet enregistrement est coupé par défaut.

### Trois stratégies de déploiement

| Stratégie | Quand la choisir | Ce qu'elle coûte |
|---|---|---|
| **Drainer** (*drain*) : les anciennes sessions finissent sur l'ancienne version | Par défaut, si attendre la fin des sessions est sans risque | Deux versions tournent en parallèle |
| **Basculer** à la fin d'une étape : ton code résume la conversation, puis en ouvre une nouvelle | La nouvelle version est urgente, ou le modèle sera bientôt retiré | Le résumé perd du détail, et le cache repart de zéro |
| **Changer à chaud** le modèle, avec l'historique intact | Le modèle est en panne, ou son retrait est imminent | Le raisonnement est parfois perdu, et le comportement est à retester |

La durée des sessions n'est pas le critère. Demande-toi plutôt ce que l'on risque à laisser l'ancienne version finir. Un assistant suit des sinistres dans des conversations de quatre jours, et le nouveau prompt améliore seulement le ton des courriers. On draine, car rien ne presse. Si le nouveau prompt corrige une règle d'indemnisation fausse, attendre quatre jours coûte de l'argent aux clients. On bascule alors chaque dossier à la fin de l'étape en cours.

Les outils aussi ont une version. Si `create_ticket` change de paramètres, l'ancienne session l'appelle encore avec les anciens. Accepte-les jusqu'à la fin de la dernière session, comme une API versionnée.

## Un travail plus long qu'une fenêtre

Un agent construit un portail interne de 80 fonctions. Ce travail de plusieurs jours (*long-running agent*) dépasse de loin une **context window**, c'est-à-dire tout ce que Claude peut lire et écrire en une fois. Chaque nouvelle session arrive sans souvenir, comme une équipe de nuit sans consignes.

La compaction résume une session trop pleine. Elle ne suffit pas, car elle ne dit ni ce qui manque, ni ce qui marche vraiment. Anthropic a observé plusieurs échecs, dont ces trois :

- **L'agent veut tout faire d'un coup.** La fenêtre se remplit au milieu d'une fonction. La session suivante trouve du code à moitié écrit et perd du temps à deviner.
- **L'agent déclare le projet fini trop tôt.** Il voit beaucoup de code dans le dépôt, et rien ne lui dit ce qui manque encore.
- **L'agent coche une fonction sans l'avoir testée** comme le ferait un utilisateur.

La parade tient en deux temps. Une première session, dite d'**initialisation** (*initializer*), a son propre prompt et prépare le terrain. Les sessions suivantes font toutes la même chose, une fonction à la fois.

| Ce que l'initialisation prépare | À quoi cela sert |
|---|---|
| La liste des 80 fonctions, toutes à `"passes": false`, en JSON, car Claude abîme moins souvent ce format qu'un fichier Markdown | Elle dit ce qui manque. Ensuite, une session n'a le droit de changer que le champ `passes`, après un test |
| Un fichier de progression | Chaque session y note ce qu'elle a fait et ce qui a échoué |
| Un script `init.sh` | Il démarre l'application, sans avoir à redécouvrir comment |
| Un premier commit Git | Il donne un état sain où revenir |

Chaque session de travail suit alors trois étapes :

1. **Contrôler le départ.** Elle lit le fichier de progression, l'historique Git et la liste. Elle lance `init.sh`, puis un test rapide de bout en bout. Si l'application est cassée, elle la répare d'abord.
2. **Faire une seule fonction**, la plus prioritaire de celles qui restent, et la tester de bout en bout.
3. **Rendre un état propre.** Le code pourrait être fusionné tel quel : il marche, sans bug majeur connu. Elle fait un commit au message clair, passe la fonction à `true` dans la liste et met à jour la progression.

Si une session meurt pendant la 24e fonction, 23 commits sont acquis : on perd au plus une fonction. Le code qui lance les sessions lit la liste pour décider de continuer : il ne se fie pas à un agent qui annonce « terminé ». Ta CI peut rejouer les tests des fonctions passées à `true`.

Choisis cette organisation quand le travail se découpe en unités vérifiables et ne tient pas dans une session. Pour une tâche d'une heure, elle coûte souvent trop cher.

### Dans une session de plusieurs heures

Avec l'API Messages, une conversation de six heures finit par remplir la fenêtre. L'API n'y fait rien d'elle-même : ton code organise trois gestes.

| Geste | À quel moment | À quoi il sert |
|---|---|---|
| **Noter** l'avancement hors de la conversation | À la fin de chaque étape vérifiée | Les notes survivent à tout le reste. N'attends pas un avertissement : Opus 5.6 et Sonnet 5.6 n'en reçoivent aucun avant un effacement |
| **Résumer** les vieux messages (*compaction*, à activer) | Dès 160 000 tokens, par exemple | C'est le moyen principal de faire durer une conversation. Mais un détail oublié par le résumé ne revient pas |
| **Effacer** les vieux résultats d'outils (*context editing*, à activer) | Dès 100 000 tokens, par exemple | C'est un complément, pour un agent qui lit beaucoup : le résumé arrive plus tard, et Claude peut redemander un résultat effacé |

La documentation conseille la compaction **à la demande** (*on demand*) : ton code envoie une requête qui demande le résumé. Avec la compaction **à seuil**, l'API résume seule à la taille choisie. Cette forme se règle dans `context_management`, comme l'effacement. Si tu actives aussi l'effacement, donne-lui un seuil plus bas : sinon le résumé passe d'abord, et il ne reste presque rien à effacer.

Après un résumé, l'agent relit ses notes, vérifie l'état réel, puis reprend à la première étape non faite. Les réglages sont détaillés dans [contexte et mémoire](#/m/contexte-memoire).

## Mémoire, état, conversation : ne pas les mélanger

| | Ce qu'on y range | Combien de temps cela sert | Où se trouve la version de référence |
|---|---|---|---|
| **Conversation** | Les messages et les résultats d'outils | Une session, résumée au fil du temps | Dans le journal |
| **État d'avancement** | Les étapes faites, les identifiants créés | Toute la tâche | Dans ta base, écrite par du code |
| **Mémoire** | Les préférences, les conventions, les leçons | Plusieurs sessions | Dans des fichiers relus au démarrage |

La **compaction** résume la conversation, donc un numéro de pull request peut y disparaître. Fais donc écrire l'avancement par le code qui exécute l'outil, sans compter sur le modèle pour y penser. Si l'agent tient lui-même un fichier de notes, demande-lui d'inscrire chaque action et l'identifiant obtenu **avant** l'action suivante. L'outil mémoire (*memory tool*) de l'API s'exécute dans ton application : c'est à toi de fournir un stockage durable.

::: case L'agent qui a ouvert deux fois les mêmes pull requests
**Situation.** Un agent bâti sur l'Agent SDK migre la CI de 180 dépôts. Il tourne dans un Job Kubernetes, sur des nœuds spot, moins chers, mais que le cloud reprend avec très peu de préavis. Après une reprise, 31 pull requests existent en double. Les conversations sont sur un volume persistant et `resume` fonctionne. Un ingénieur propose d'ajouter au prompt « vérifie que la PR n'existe pas déjà ». Un autre propose de quitter les nœuds spot.

**Ce qu'on élimine.** La consigne réduit le taux de doublons, sans garantie. Quitter les nœuds spot rend les interruptions plus rares, mais une mise à jour de nœud ou un dépassement de mémoire produira le même effet.

**La cause.** Entre la création de la PR et l'écriture du résultat, un crash laisse une demande sans résultat. À la reprise, l'agent recommence. La conversation est bien conservée, mais l'outil n'est pas idempotent.

**Décision.** L'outil `open_pr` reçoit une clé déduite du nom de la migration et du dépôt. Il cherche une branche `migration-ci/<dépôt>`. Si la pull request existe déjà, il la renvoie. Sinon, il la crée. Une table d'avancement, écrite par l'outil, liste les dépôts terminés. Le travail est découpé en **une session par dépôt** : une interruption coûte au plus un dépôt, et aucune conversation ne porte 180 dépôts.

**Ce qu'on n'a pas fait.** On n'a pas installé de moteur de workflow. Une file d'attente, une table et un outil idempotent suffisent à cette tâche. Le moteur deviendrait utile avec des approbations de plusieurs jours et des compensations entre étapes.
:::

## Pièges d'examen

- **« La session est enregistrée, donc l'agent est durable. »** Il manque les fichiers, les effets externes et la configuration.
- **« On rejoue l'appel au modèle, il redira la même chose. »** Non. Enregistre la réponse avant d'agir.
- **« Le checkpoint de fichiers annule la dernière action. »** Il restaure des fichiers, jamais un appel d'API.
- **« On retire les blocs de thinking avant de changer de modèle. »** Laisse l'historique tel quel, l'API écarte ce qu'elle ne peut pas lire.
- **« Réessayer règle l'erreur 400 après un déploiement. »** La même requête échouera encore. Reprends le `system` et les `tools` d'origine.
- **« Plus de contexte évite de perdre l'état. »** Une grande fenêtre ne survit pas à un crash.
- **« La compaction suffit pour un projet de plusieurs jours. »** Elle résume le passé, sans liste de ce qui manque ni test de ce qui marche.
- **« Le plafond de budget couvre toute la tâche. »** Pas s'il est posé par appel : une session reprise dix fois peut dépenser dix plafonds.
- **« La mémoire sert de base d'avancement. »** Elle est écrite par le modèle, donc une ligne peut manquer.

## Fiche de révision

| Problème | Mécanisme |
|---|---|
| Le pod est perdu | Un journal hors du pod, et une reprise par l'identifiant de session |
| Le crash tombe entre l'action et son écriture au journal | On interroge le service avec l'idempotency key avant de rejouer l'action |
| Un `tool_use` n'a pas de résultat | On vérifie l'état réel, puis on fournit un `tool_result` |
| Deux pods reprennent la même session | Un bail (droit exclusif et temporaire) numéroté. Le journal refuse toute écriture faite avec un ancien numéro |
| La reprise n'a jamais été testée | On tue l'agent pendant un outil, puis on le relance sur un disque vide |
| Un humain met des jours à répondre | On enregistre la demande (`defer`), on arrête le processus, on reprend à la réponse, on revérifie les faits |
| On déploie un nouveau prompt | Les anciennes sessions finissent sur l'ancienne version, si attendre est sans risque |
| On change de modèle | On garde l'historique intact, et on note les décisions en clair, car le thinking peut se perdre |
| Une erreur 400 suit la reprise | Le préfixe a changé : on renvoie le `system`, les `tools` et les messages d'origine |
| On passe à un autre compte ou cloud | Le thinking est perdu sur les modèles qui le lient au compte, et le cache repart de zéro |
| La compaction oublie des détails | L'avancement est noté hors de la conversation, à la fin de chaque étape |
| Le projet dépasse une context window | Une première session écrit la liste des fonctions en JSON. Chaque suivante teste l'application, fait une seule fonction, puis un commit |
| L'agent se dit fini trop tôt | Le code lit la liste : une fonction à `false` veut dire que ce n'est pas fini |
| On utilise un moteur de workflow | Son code est déterministe (mêmes entrées, mêmes décisions). Les appels au modèle et aux outils sont des activités, dont il garde le résultat |
| Le budget repart à zéro à chaque reprise | On cumule la dépense dans une base externe |

**Le réflexe** : pour chaque ligne du code de ton agent, demande « et si le processus meurt juste ici ? ». Si la réponse est « on ne sait pas », il manque une écriture ou une clé.
