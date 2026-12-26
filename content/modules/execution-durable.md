---
id: execution-durable
title: Exécution durable d'un agent
summary: Faire survivre un agent long à un crash, à un déploiement, à une attente humaine et à un changement de modèle, sans perdre le travail ni refaire deux fois la même action.
minutes: 40
objectives: [D1.2]
sources:
  - title: Run Claude Code programmatically (Claude Code Docs)
    url: https://code.claude.com/docs/en/headless.md
  - title: Paquet @anthropic-ai/claude-agent-sdk 0.3.358, types et exécutable (npm)
    url: https://www.npmjs.com/package/@anthropic-ai/claude-agent-sdk
  - title: Hosting the Agent SDK (Claude Code Docs)
    url: https://code.claude.com/docs/en/agent-sdk/hosting.md
  - title: File checkpointing (Claude Code Docs)
    url: https://code.claude.com/docs/en/agent-sdk/file-checkpointing.md
  - title: Self-hosted Claude Managed Agents (Claude Docs)
    url: https://platform.claude.com/docs/en/managed-agents/self-hosted.md
  - title: Effective harnesses for long-running agents (Anthropic Engineering)
    url: https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents
  - title: Preserved thinking (Claude Docs)
    url: https://platform.claude.com/docs/en/build-with-claude/preserved-thinking.md
  - title: Workflow Definition (documentation de Temporal)
    url: https://docs.temporal.io/workflow-definition
  - title: Memory tool (Claude Docs)
    url: https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool.md
---

## En une minute

- Une **exécution durable** (*durable execution*) reprend après une interruption au lieu de recommencer. Il faut pour cela sauver l'état **hors du processus**, à chaque étape.
- L'état a plusieurs parties : la conversation, les fichiers, les actions déjà faites à l'extérieur, la configuration. Si la reprise en oublie une, l'agent se trompe avec assurance.
- La conversation se restaure. **Un effet externe ne s'annule pas** : un e-mail parti est parti. L'agent vérifie donc l'état réel avant d'agir, et ses outils sont **idempotents** : les appeler deux fois produit un seul effet.
- Une conversation démarrée garde son modèle, son `system` et ses `tools`. La nouvelle configuration sert aux nouvelles conversations.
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

La règle de Kubernetes s'applique : un pod est jetable, donc l'état se range ailleurs. Un agent a simplement plus de sortes d'état qu'un service web.

| État | Où il est par défaut | Ce qu'il faut pour le garder |
|---|---|---|
| **Conversation** | Dans la mémoire ou sur le disque du pod | Un journal externe, écrit à chaque étape |
| **Fichiers de travail** | Sur le disque du pod | Un volume persistant, ou des commits poussés sur une branche |
| **Effets externes** (pull request, paiement, e-mail) | Dans les systèmes distants | Une clé d'idempotence, et l'identifiant de chaque objet créé |
| **Avancement** | Nulle part, ou dans le texte de la conversation | Une table ou un fichier d'avancement structuré |
| **Configuration** (modèle, prompt, outils) | Dans l'image ou une ConfigMap | La version utilisée, enregistrée avec la session |
| **Compteurs** (budget, tours) | Dans la mémoire du pod | Une base externe. Dans l'Agent SDK, `maxBudgetUsd` ne compte que l'appel en cours : chaque reprise repart donc avec un plafond neuf |

## Trois moyens de sauver l'état

**Checkpoint** (point de reprise) : une photo de l'état à un moment sûr. À la reprise, on charge la dernière photo. C'est simple, mais le travail fait depuis cette photo est perdu ou refait.

**Event sourcing** (journal d'événements) : on ajoute des lignes à un journal, sans jamais en modifier. Chaque fait est une ligne : message reçu, outil demandé, résultat obtenu. L'état courant se **recalcule** en relisant le journal. On y gagne une trace complète pour l'audit, et la possibilité de repartir de n'importe quel point. La conversation d'un agent a déjà cette forme, puisque l'API Messages reçoit tout l'historique à chaque tour.

**Moteur de workflow durable** (*durable workflow engine*) : un service, comme Temporal, qui enregistre le résultat de chaque étape et relance le code après un crash. Il rejoue alors le code du workflow depuis le début, mais les étapes déjà faites renvoient leur résultat enregistré. Ce code doit donc être **déterministe** : avec les mêmes entrées, il prend toujours les mêmes décisions. Un appel à Claude ne l'est pas. On le place dans une **activité** (*activity*), une étape dont le moteur enregistre le résultat. On fait de même pour chaque appel d'outil. Si tu modifies l'ordre des étapes dans ce code, le rejeu des exécutions en cours échoue aussi : le moteur demande alors de garder les deux versions du code.

| Besoin | Choix |
|---|---|
| Une tâche de quelques minutes, sans effet externe | Rien à sauver : on relance depuis le début |
| Un agent qui travaille quelques heures sur un dépôt | Une session enregistrée hors du pod, plus des commits réguliers |
| Un audit complet, ou le retour à un point donné | Un journal d'événements |
| De nombreuses étapes, des attentes de plusieurs jours, des **compensations** (actions qui défont une étape déjà faite) | Un moteur de workflow, où l'agent est une ou plusieurs activités |
| Aucune équipe pour exploiter tout cela | Managed Agents, si ta [plateforme](#/m/surfaces-runtimes) le propose |

::: note Le parallèle GitOps
Git tient l'état voulu, le contrôleur observe l'état réel et réduit l'écart. Un agent durable suit la même boucle : il relit l'objectif, **observe ce qui existe vraiment**, fait l'étape manquante et la note. Un agent qui reprend en se fiant à son seul souvenir ressemble à un script de déploiement relancé à l'aveugle.
:::

```flow
title: Reprendre, c'est relire puis comparer avant d'agir
caption: Après un crash, l'agent repart toujours du haut, jamais directement de l'action. PR : pull request.
dir: TB
node cr "Démarrage ou reprise" plain
node j "1. Relire le journal\nobjectif et étapes faites" data
node o "2. Observer le réel\nla PR existe-t-elle ?" ext
node f "3a. Faire l'étape\navec une clé d'idempotence" code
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
        messages=session.messages,
        max_tokens=16000,
    )
    if rep.stop_reason != "tool_use":
        return autre_fin(session, rep)     # fini, tronqué ou refusé : aucun outil à lancer
    journal.ajouter(session.id, "assistant", rep.content)      # 1. avant tout effet

    resultats = []
    for appel in (b for b in rep.content if b.type == "tool_use"):
        cle = cle_metier(session.id, appel.name, appel.input)  # 2. clé stable
        resultats.append(executer(appel, idempotency_key=cle))
    journal.ajouter(session.id, "tool_results", resultats)     # 3. avant le tour suivant
```

Pourquoi enregistrer la réponse d'abord ? Si le pod meurt après l'étape 1, la reprise relit la demande et la traite. Sans cette écriture, elle rappelle le modèle, qui peut formuler une **autre** demande, avec un autre identifiant. Plus rien ne dit alors que la première action a eu lieu.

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

Le journal montre une demande **sans résultat**. L'agent ne sait pas si l'action a eu lieu. Il a trois réactions possibles :

- **Interroger** le système distant avec la clé, puis enregistrer ce qu'il répond. C'est la bonne réaction quand l'API le permet.
- **Rejouer** l'appel avec la même clé, si le système distant reconnaît les doublons et les ignore.
- **Suspendre et demander** à un humain, si l'action est irréversible et qu'on ne peut pas vérifier.

L'historique doit aussi rester valide : l'API exige un `tool_result` pour chaque `tool_use`. Si tu ne retrouves pas le résultat, renvoie `is_error: true` avec un texte clair, comme « interrompu, état inconnu, vérifie avant de recommencer ».

La **clé d'idempotence** (*idempotency key*) doit décrire l'intention, par exemple « migration-ci, dépôt facturation ». Un UUID tiré au hasard à chaque tentative n'évite aucun doublon, car la clé change à chaque fois. Le module [fiabilité](#/m/fiabilite) détaille ces clés.

### Un seul pod par session

Un pod qu'on croyait mort peut être seulement lent. Deux pods travaillent alors sur la même session, et le journal mêle deux suites de décisions. Pour l'éviter, un pod prend un **bail** (*lease*) avant de reprendre : un droit exclusif, limité dans le temps. Les contrôleurs Kubernetes élisent leur leader de cette façon. Chaque bail porte un numéro de version (*fencing token*), et le journal refuse les écritures d'une version dépassée.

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

Un arrêt annoncé se prépare (*graceful shutdown*). Quand il reçoit `SIGTERM`, ton agent n'appelle plus le modèle, termine ou annule l'outil en cours, écrit dans le journal, rend son bail et s'arrête. Règle `terminationGracePeriodSeconds` sur la durée réelle de l'outil le plus long. Mais ce délai ne suffit pas à rendre l'agent durable : un pod tué pour dépassement de mémoire (`OOMKilled`) ne reçoit aucun préavis. Avec `claude -p`, qui lance Claude Code sans interface, un `SIGTERM` tue la commande Bash en cours et laisse le tour inachevé, sans résultat. Pour finir le tour proprement, envoie d'abord `SIGINT`, ou appelle `interrupt()` dans l'Agent SDK.

## Reprendre avec l'Agent SDK et Managed Agents

| | Agent SDK | Managed Agents |
|---|---|---|
| Conversation | Un fichier local, repris avec `resume: sessionId` | Conservée côté serveur : l'identifiant de la session suffit. Si tu héberges le serveur toi-même, donne-lui une base PostgreSQL : sans elle, un redémarrage efface tout |
| Perte du disque | `sessionStore` copie la conversation vers ton stockage | Ne concerne pas la conversation |
| Fichiers | À toi de les garder : volume ou branche Git | Dans le conteneur de la session, gardé 30 jours au plus après sa création. Pour les garder plus longtemps, il faut une branche Git ou un export |
| Configuration | Le system prompt est enregistré au premier appel. Les outils et les options sont ceux que tu redonnes à la reprise | Le modèle et le system prompt sont figés à la création. Seuls les outils et les serveurs MCP peuvent changer ensuite, quand la session est au repos |
| Ton application tombe | L'agent s'arrête avec elle | La session continue. Au retour, relis `events.list()` |
| Effets externes | À toi de les vérifier | À toi de les vérifier, surtout ceux de tes outils personnalisés |

Trois précisions sur le SDK.

- **`sessionStore` ne copie que la conversation**, ni les fichiers de travail, ni les fichiers mémoire. Le SDK écrit d'abord en local, puis copie par lots. Après trois échecs, ou un seul délai dépassé, le lot est abandonné et la session continue. Un message système `mirror_error` le signale : pose une alerte dessus. À la reprise, relance l'agent dans le **même répertoire de travail**, car la session est rangée sous ce chemin.
- **`enableFileCheckpointing` et `rewindFiles()` ne ramènent que des fichiers**, ceux que l'agent principal a édités avec `Write`, `Edit` ou `NotebookEdit`. Ils n'annulent ni les fichiers modifiés seulement par une commande Bash ou par un sous-agent, ni une action faite à l'extérieur. `enableFileCheckpointing` ne se combine pas avec `sessionStore` : le SDK renvoie une erreur au démarrage.
- **Un hook `SessionStart` se déclenche aussi à la reprise.** S'il crée une branche ou envoie une notification, il doit pouvoir s'exécuter deux fois sans dégât.

Avec Managed Agents, la dernière ligne du tableau est la plus oubliée. Un **outil personnalisé** (*custom tool*) s'exécute dans **ton** application. Si elle meurt pendant l'appel, la session attend toujours la réponse, et l'appel garde le même identifiant. Envoie donc cet identifiant comme clé d'idempotence au service que tu appelles : rejouer l'appel ne créera pas de doublon. Et enregistre le résultat avant de l'envoyer à la session.

### Attendre un humain pendant deux jours

Ne garde pas un pod en vie pour attendre une approbation. Enregistre la demande, arrête le processus, et reprends quand la réponse arrive. Avec l'Agent SDK ou `claude -p`, cela se fait en trois temps :

1. **Suspendre.** Un hook `PreToolUse`, du code lancé avant chaque outil, répond `defer` (« plus tard »). L'exécution se termine sur cet appel, avec `stop_reason: "tool_deferred"`. Lis ce champ, car le champ `subtype` vaut quand même `success` : à lui seul, il ferait croire que la tâche est finie.
2. **Attendre.** Le fichier de session doit survivre au pod. Claude Code l'efface par défaut au bout de 30 jours.
3. **Reprendre** la session, **sans nouveau prompt**. Le hook se déclenche encore, et cette fois il autorise ou refuse l'appel.

Avec Managed Agents, la session reste au repos (`idle`) et signale qu'elle attend une réponse (`requires_action`). Dans tous les cas, **revérifie les faits** à la reprise : le montant, le stock ou la branche ont pu changer depuis la demande.

## Survivre à un changement de version

Tu déploies un nouveau prompt pendant que 200 conversations sont en cours. C'est une interruption comme une autre, mais elle a ses propres pièges.

### À quoi un bloc de thinking est lié

Un bloc de **thinking** contient le raisonnement de Claude et porte une signature. Sur les modèles récents, cette signature peut le lier à trois choses.

| Lié à | Ce qui rompt le lien | Ce qui se passe |
|---|---|---|
| **Modèle** | Passer à un modèle qui ne sait pas lire ces blocs | La requête est acceptée, et l'API écarte les blocs sans erreur |
| **Compte** | Rejouer la conversation depuis une autre organisation ou un autre cloud, sans lien entre eux | La requête est acceptée, et l'API écarte les blocs sans erreur |
| **Préfixe** (`system`, `tools`, messages précédents) | Modifier un élément placé avant le bloc | L'API renvoie une erreur 400, ou écarte les blocs, ou les laisse passer, selon le modèle et le réglage |

Le lien au compte ne concerne que Fable 5.2, Mythos 5.2, Opus 5.6, Sonnet 5.6, Sonnet 5.5 et Haiku 5.5. Dans Claude Code et l'Agent SDK, reprendre une conversation née dans une autre organisation peut renvoyer une erreur 403.

Pour le préfixe, l'erreur 400 est le comportement par défaut de Fable 5.2, Mythos 5.2, Mythos 5.1, Opus 5.6 et Sonnet 5.6. Sur Fable 5.1, Opus 5.5, Sonnet 5.5 et Haiku 5.5, elle est seulement possible : sinon, le modèle lit un raisonnement qui ne correspond plus à la conversation. Avec `prefix_mismatch_behavior: "drop_block"` (bêta), l'API écarte les blocs au lieu de renvoyer l'erreur.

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
node e "Erreur 400\nou raisonnement perdu" danger
s -> q
q -> same "non"
q -> q2 "oui"
q2 -> p "oui"
q2 -> m "non"
q --> x "erreur fréquente"
x -> e
```

On en tire cinq règles :

- **Stocke les messages tels quels**, pas une version reconstruite. Un ORM, la couche qui range tes objets en base, peut supprimer, réordonner, fusionner ou découper des blocs, ou perdre leur signature. L'historique n'est alors plus le même. L'ordre des clés JSON ne déclenche pas l'erreur 400, mais il peut faire perdre le cache.
- **Range avec la session** l'identifiant exact du modèle, le `system` et les `tools` envoyés. Une date recalculée dans le prompt suffit à changer le préfixe, et le [cache](#/m/prompt-caching) est perdu aussi.
- **Ajoute au lieu de modifier.** Une consigne nouvelle pour une conversation en cours s'ajoute en fin d'historique, dans un message `system` placé juste après un message `user`, résultats d'outils compris. Mal placé, ce message provoque une erreur 400. Le modèle doit aussi l'accepter : c'est le cas d'Opus 4.8 et de la génération 5, sauf Sonnet 5.
- **En changeant de modèle, garde l'historique intact.** N'enlève pas les blocs « par précaution » : le nouveau modèle sait peut-être les lire, et si tu reviens au premier, il les relit. Un modèle plus puissant ne les lit pas toujours : la documentation donne le tableau des passages possibles. Vérifie aussi que le nouveau modèle accepte ton réglage `thinking` et les messages `system` de l'historique. Sinon, il renvoie une erreur 400.
- **Écris les décisions en clair.** Une décision notée dans un fichier d'avancement reste lisible, même si le thinking est perdu.

Claude Code, Managed Agents et l'Agent SDK gèrent cet historique pour toi. Par défaut, l'Agent SDK enregistre le system prompt au premier appel et le réutilise à la reprise, jusqu'à la compaction (le résumé de l'historique). Un nouveau system prompt donné avec `resume` reste donc sans effet d'ici là. En revanche, tu dois lui redonner les mêmes outils.

### Trois stratégies de déploiement

| Stratégie | Quand la choisir | Ce qu'elle coûte |
|---|---|---|
| **Drainer** (*drain*) : les anciennes sessions finissent sur l'ancienne version | Par défaut, dès qu'on peut attendre la fin des sessions sans risque | Deux versions tournent en parallèle |
| **Basculer** à la fin d'une étape : on résume, puis on ouvre une nouvelle conversation | La nouvelle version est urgente, ou le modèle sera bientôt retiré | On perd du détail, et le cache repart de zéro |
| **Changer à chaud** le modèle, avec l'historique intact | Le modèle est en panne, ou son retrait est imminent | Le raisonnement est parfois perdu, et le comportement est à retester |

La durée des sessions n'est pas le critère. Demande-toi plutôt ce que l'on risque à laisser l'ancienne version finir. Prends un assistant qui suit des dossiers de sinistre chez un assureur. Chaque conversation dure quatre jours, et le nouveau prompt améliore seulement le ton des courriers. On draine, car rien ne presse. Si le nouveau prompt corrige une règle d'indemnisation fausse, attendre quatre jours coûte de l'argent aux clients. On bascule alors chaque dossier à la fin de l'étape en cours.

Les outils aussi ont une version. Si `create_ticket` change de paramètres, l'ancienne session l'appelle encore avec les anciens. Accepte ces anciens paramètres jusqu'à la fin de la dernière session, comme une API versionnée.

## Un travail plus long qu'une fenêtre

Un agent doit construire un portail interne de 80 fonctions. Ce travail de longue durée (*long-running agent*) prend plusieurs jours et dépasse de loin une **fenêtre de contexte**, c'est-à-dire tout ce que Claude peut lire en une fois. Chaque nouvelle session arrive sans souvenir, comme une équipe de nuit à qui personne n'a laissé de consignes.

La compaction résume une session trop pleine. Elle ne suffit pas, car elle ne dit ni ce qui manque, ni ce qui marche vraiment. Anthropic a observé trois échecs :

- **L'agent veut tout faire d'un coup.** La fenêtre se remplit au milieu d'une fonction. La session suivante trouve du code à moitié écrit et perd du temps à deviner.
- **L'agent déclare le projet fini trop tôt.** Il voit beaucoup de code dans le dépôt, et rien ne lui dit ce qui manque encore.
- **L'agent coche une fonction sans l'avoir testée** comme le ferait un utilisateur.

La parade tient en deux temps. Une première session, dite d'**initialisation** (*initializer*), a son propre prompt et prépare le terrain. Les sessions suivantes font toutes la même chose, une fonction à la fois.

| Ce que l'initialisation prépare | À quoi cela sert |
|---|---|
| La liste des 80 fonctions, en JSON, toutes à `"passes": false` | Elle dit ce qui manque. Ensuite, une session n'a le droit de changer que le champ `passes`, après un test |
| Un fichier de progression | Chaque session y note ce qu'elle a fait et ce qui a échoué |
| Un script `init.sh` | Il démarre l'application, sans avoir à redécouvrir comment |
| Un premier commit Git | Il donne un état sain où revenir |

Chaque session de travail suit alors trois étapes :

1. **Contrôler le départ.** Elle lit le fichier de progression, l'historique Git et la liste. Elle lance `init.sh`, puis un test rapide de bout en bout. Si l'application est cassée, elle la répare d'abord.
2. **Faire une seule fonction**, la plus prioritaire de celles qui restent, et la tester de bout en bout.
3. **Rendre un état propre.** Le code pourrait être fusionné tel quel : il marche, sans bug majeur connu. Elle fait un commit au message clair, passe la ligne à `true` et met à jour la progression.

Si une session meurt pendant la 24e fonction, 23 commits sont acquis et 57 lignes restent à `false`. On perd au plus une fonction. Le code qui lance les sessions lit cette liste pour décider de continuer : il ne se fie pas à un agent qui annonce « terminé ». Pour plus de sûreté, ta CI rejoue les tests des lignes passées à `true`.

Choisis cette organisation quand le travail se découpe en unités vérifiables et ne tient pas dans une session. Pour une tâche d'une heure, elle coûte plus qu'elle ne rapporte.

## Mémoire, état, conversation : ne pas les mélanger

| | Ce qu'on y range | Combien de temps | Où se trouve la version de référence |
|---|---|---|---|
| **Conversation** | Les messages et les résultats d'outils | Une session, résumée au fil du temps | Dans le journal |
| **État d'avancement** | Les étapes faites, les identifiants créés | Toute la tâche | Dans ta base, écrite par du code |
| **Mémoire** | Les préférences, les conventions, les leçons | Plusieurs sessions | Dans des fichiers relus au démarrage |

La **compaction** résume la conversation, donc un numéro de pull request peut y disparaître. L'avancement ne doit pas dépendre de ce résumé. Fais-le écrire par le code qui exécute l'outil, sans compter sur le modèle pour y penser. Si l'agent tient lui-même un fichier de notes, demande-lui d'inscrire chaque action et l'identifiant obtenu **avant** l'action suivante. L'outil mémoire (*memory tool*) de l'API s'exécute dans ton application : c'est à toi de fournir un stockage durable. Voir [contexte et mémoire](#/m/contexte-memoire).

::: case L'agent qui a ouvert deux fois les mêmes pull requests
**Situation.** Un agent bâti sur l'Agent SDK migre la CI de 180 dépôts. Il tourne dans un Job Kubernetes, sur des nœuds spot, moins chers, mais que le cloud reprend avec très peu de préavis. Après une reprise, 31 pull requests existent en double. Les conversations sont sur un volume persistant et `resume` fonctionne. Un ingénieur propose d'ajouter au prompt « vérifie que la PR n'existe pas déjà ». Un autre propose de quitter les nœuds spot.

**Ce qu'on élimine.** La consigne réduit le taux de doublons, sans garantie. Quitter les nœuds spot rend les interruptions plus rares, mais une mise à jour de nœud ou un dépassement de mémoire produira le même effet. Augmenter la fréquence des sauvegardes réduit la fenêtre sans la fermer.

**La cause.** Entre la création de la PR et l'écriture du résultat, un crash laisse une demande sans réponse. À la reprise, l'agent recommence. La conversation est bien conservée, mais l'outil n'est pas idempotent.

**Décision.** L'outil `open_pr` reçoit une clé déduite du nom de la migration et du dépôt. Il cherche une branche `migration-ci/<dépôt>`. Si la pull request existe déjà, il la renvoie. Sinon, il la crée. Une table d'avancement, écrite par l'outil, liste les dépôts terminés. Le travail est découpé en **une session par dépôt** : une interruption coûte au plus un dépôt, et aucune conversation ne porte 180 dépôts.

**Ce qu'on n'a pas fait.** On n'a pas installé de moteur de workflow. Une file, une table et un outil idempotent suffisent à cette tâche. Le moteur deviendrait utile avec des approbations de plusieurs jours et des compensations entre étapes.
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
- **« La mémoire sert de base d'avancement. »** Elle est écrite par le modèle, donc incomplète par nature.

## Fiche de révision

| Problème | Mécanisme |
|---|---|
| Le pod est perdu | Un journal externe, et une reprise par l'identifiant de session |
| Le crash tombe entre l'action et sa note | Une clé d'idempotence, et on interroge avant de rejouer |
| Un `tool_use` n'a pas de résultat | On vérifie l'état réel, puis on fournit un `tool_result` |
| Deux pods reprennent la même session | Un bail avec un numéro de version |
| Un humain met des jours à répondre | On enregistre (`defer`), on arrête, on reprend, on revérifie |
| On déploie un nouveau prompt | Les anciennes sessions finissent sur l'ancienne version, si attendre est sans risque |
| On change de modèle | L'historique reste intact, et les décisions sont écrites en clair |
| Une erreur 400 suit la reprise | Le préfixe a changé : on renvoie le `system`, les `tools` et les messages d'origine |
| On passe à un autre compte ou cloud | Le thinking est perdu sur les modèles liés au compte, et le cache repart de zéro |
| La compaction efface des détails | L'avancement est tenu hors de la conversation |
| Le projet dépasse une fenêtre | Une session d'initialisation, une liste en JSON, puis par session : un test au départ, une seule fonction, un commit |
| L'agent se dit fini trop tôt | Le code lit la liste : une ligne à `false` veut dire que ce n'est pas fini |
| On utilise un moteur de workflow | Le code est déterministe, les appels au modèle et aux outils sont des activités |
| Le budget repart à zéro à chaque reprise | On cumule la dépense dans une base externe |

**Le réflexe** : pour chaque ligne de ton agent, demande « et si le processus meurt juste ici ? ». Si la réponse est « on ne sait pas », il manque une écriture ou une clé.
