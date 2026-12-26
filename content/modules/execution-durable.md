---
id: execution-durable
title: Exécution durable d'un agent
summary: Faire survivre un agent long à un crash, à un déploiement, à une attente humaine et à un changement de modèle, sans perdre le travail ni répéter les effets.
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
  - title: Memory tool (Claude Docs)
    url: https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool.md
---

## En une minute

- Une **exécution durable** reprend après une interruption au lieu de recommencer. Il faut pour cela sauver l'état **hors du processus**, à chaque étape.
- L'état a plusieurs parties : conversation, fichiers, effets déjà produits, configuration. Une reprise qui en oublie une donne un agent qui se trompe avec assurance.
- La conversation se restaure. **Un effet externe ne se restaure pas** : un e-mail parti est parti. D'où l'idempotence et la vérification de l'état réel avant d'agir.
- Une conversation démarrée garde son modèle, son `system` et ses `tools`. La nouvelle configuration va aux nouvelles conversations.
- Changer de modèle en route ne casse pas la requête, mais peut faire perdre le raisonnement passé, car les blocs de thinking sont liés au modèle, et parfois au compte.

## Un agent est un pod, pas un Deployment

Un agent migre 60 dépôts. Au 23e, le nœud est drainé et le pod meurt. Kubernetes en relance un autre. Que sait-il ? Rien. S'il recommence, il ouvre 22 pull requests en double. S'il saute au 24e, il laisse le 23e à moitié modifié.

```stack
title: Un crash au 23e dépôt sur 60 : ce qu'il faut refaire selon la méthode
row "Rien de sauvé"
seg "22 refaits" 22 danger "et autant de doublons"
seg "38 à faire" 38 data "dont le 23e, à moitié modifié"
row "Checkpoint tous les 15 dépôts"
seg "15 acquis" 15 ok
seg "7 refaits" 7 danger
seg "38 à faire" 38 data "dont le 23e, à moitié modifié"
row "Journal écrit à chaque étape"
seg "22 acquis" 22 ok
seg "38 à faire" 38 data "le 23e est signalé, donc vérifié d'abord"
```

La règle de Kubernetes s'applique : un pod est jetable, donc l'état vit ailleurs. Un agent a simplement plus de sortes d'état qu'un service web.

| État | Où il vit par défaut | Ce qu'il faut pour survivre |
|---|---|---|
| **Conversation** | Mémoire ou disque du pod | Journal externe, écrit à chaque étape |
| **Fichiers de travail** | Disque du pod | Volume persistant, ou commits poussés sur une branche |
| **Effets externes** (PR, paiement, e-mail) | Systèmes distants | Clé d'idempotence, identifiants enregistrés |
| **Avancement** | Nulle part, ou dans le texte de la conversation | Une table ou un fichier d'avancement structuré |
| **Configuration** (modèle, prompt, outils) | Image ou ConfigMap | Version enregistrée avec la session |
| **Compteurs** (budget, tours) | Mémoire du pod | Stockés aussi : dans l'Agent SDK, `maxBudgetUsd` ne compte que l'appel en cours, donc chaque reprise repart avec un plafond neuf |

## Trois moyens de sauver l'état

**Checkpoint** : une photo de l'état à un moment sûr. À la reprise, on charge la dernière photo. Simple, mais le travail entre deux photos est perdu ou refait.

**Event sourcing** : un journal en ajout seul. Chaque fait est une ligne : message reçu, outil demandé, résultat obtenu. L'état courant se **recalcule** en relisant le journal. On gagne l'audit et la possibilité de repartir de n'importe quel point. La conversation d'un agent a déjà cette forme, puisque l'API Messages reçoit tout l'historique à chaque tour.

**Moteur de workflow durable** : un service, comme Temporal, qui enregistre le résultat de chaque étape et relance le code après un crash. Le code du workflow est rejoué, mais les étapes déjà faites renvoient leur résultat enregistré. Conséquence : ce code doit être **déterministe**. Un appel à Claude ne l'est pas, donc il se place dans une **activité**, une étape dont le résultat est enregistré. Même chose pour chaque appel d'outil.

| Besoin | Choix |
|---|---|
| Tâche de quelques minutes, sans effet externe | Rien : relancer depuis le début |
| Agent sur un dépôt, quelques heures | Session persistée, plus commits réguliers |
| Audit complet, retour à un point donné | Journal d'événements |
| Nombreuses étapes, attentes de plusieurs jours, compensations | Moteur de workflow, l'agent étant une ou plusieurs activités |
| Pas d'équipe pour exploiter tout cela | Managed Agents, si la [surface](#/m/surfaces-runtimes) le permet |

::: note Le parallèle GitOps
Git tient l'état voulu, le contrôleur observe l'état réel et réduit l'écart. Un agent durable suit la même boucle : relire l'objectif, **observer ce qui existe vraiment**, faire l'étape manquante, noter. Un agent qui reprend en se fiant à son seul souvenir ressemble à un script de déploiement impératif relancé à l'aveugle.
:::

```flow
title: Reprendre, c'est relire puis comparer avant d'agir
caption: Après un crash, on rentre par le haut, jamais directement par l'action.
dir: TB
node cr "Démarrage ou reprise" danger
node j "1. Relire le journal\nobjectif, étapes faites" data
node o "2. Comparer au réel\nPR, branche, ticket" ext
node f "3. Faire l'étape\navec une clé stable" code
node g "3. Ne pas refaire\nretrouver l'identifiant" ok
node n "4. Noter le résultat\net l'identifiant" data
cr -> j
j -> o
o -> f "effet absent"
o -> g "effet déjà là"
f -> n
g -> n
n -> o "étape suivante"
```

## La fenêtre dangereuse : entre l'effet et la note

Où écrire dans la boucle ? Après la réponse du modèle, **avant** d'exécuter l'outil. Puis encore après le résultat.

```python
def etape(session):
    rep = client.messages.create(
        model=session.modele,              # version épinglée dans la session
        system=session.system,             # octets d'origine
        tools=session.tools,
        messages=session.messages,
        max_tokens=16000,
    )
    journal.ajouter(session.id, "assistant", rep.content)      # 1. avant tout effet

    resultats = []
    for appel in (b for b in rep.content if b.type == "tool_use"):
        cle = cle_metier(session.id, appel.name, appel.input)  # 2. clé stable
        resultats.append(executer(appel, idempotency_key=cle))
    journal.ajouter(session.id, "tool_results", resultats)     # 3. avant le tour suivant
```

Pourquoi enregistrer la réponse d'abord ? Si le pod meurt après l'étape 1, la reprise relit la demande et la traite. Sans cette écriture, elle rappelle le modèle, qui peut formuler une **autre** demande, avec un autre identifiant. La première action devient alors invisible.

```seq
title: Une demande sans résultat : le pod 2 vérifie avant d'agir
actor a "Agent, pod 1" code
actor j "Journal" data
actor g "API Git" ext
actor b "Agent, pod 2" code
a -> j "demande : ouvrir la PR"
a -> g "créer la PR, clé K"
note a "nœud drainé" danger
b -> j "relire"
j --> b "demande sans résultat"
b -> g "PR avec la clé K ?"
g --> b "oui, numéro 512"
b -> j "résultat : PR 512"
```

Le journal montre une demande **sans résultat**. L'agent ne sait pas si l'effet a eu lieu. Trois réactions possibles :

- **Interroger** le système distant par la clé, et enregistrer ce qu'on trouve. C'est la bonne réponse quand l'API le permet.
- **Rejouer** avec la même clé, si le système distant déduplique.
- **Suspendre et demander** à un humain, si l'effet est irréversible et invérifiable.

L'historique doit aussi rester valide : l'API exige un `tool_result` pour chaque `tool_use`. À défaut de mieux, on renvoie un résultat avec `is_error: true` et un texte clair, comme « interrompu, état inconnu, vérifie avant de recommencer ».

La **clé d'idempotence** doit décrire l'intention, par exemple « migration-ci, dépôt facturation ». Un UUID tiré à chaque tentative ne déduplique rien. Le module [fiabilité](#/m/fiabilite) détaille ces clés.

### Un seul exécutant à la fois

Un pod qu'on croyait mort peut être seulement lent. Deux exécutants reprennent alors la même session, et leurs journaux divergent. Prends un **bail** (lease) avant de reprendre, comme un contrôleur Kubernetes qui élit un leader. Le numéro de version fait le reste.

```seq
title: Le pod lent se réveille, et le journal refuse son écriture
actor a "Pod 1" code
actor j "Journal" data
actor b "Pod 2" code
a -> j "prend le bail, version 7"
note a "ralenti cinq minutes" danger
b -> j "bail expiré : prend la version 8"
j --> b "historique"
b -> j "écrit avec la version 8"
a -> j "écrit avec la version 7"
j --> a "refusé, bail périmé"
note a "s'arrête sans agir" ok
```

### Bien mourir

Un arrêt annoncé se prépare. Sur `SIGTERM`, l'agent n'appelle plus le modèle, termine ou annule l'outil en cours, écrit le journal, rend son bail et sort. Règle `terminationGracePeriodSeconds` sur la durée réelle de l'outil le plus long. Mais ne compte pas dessus pour la durabilité : un `OOMKilled` n'envoie pas de préavis. Quant à `claude -p`, un `SIGTERM` tue la commande en cours et laisse le tour inachevé, sans résultat.

## Reprendre avec l'Agent SDK et Managed Agents

| | Agent SDK | Managed Agents |
|---|---|---|
| Conversation | JSONL local, `resume: sessionId` | Conservée côté serveur, il suffit de l'identifiant. Si tu héberges le serveur toi-même, c'est ta base PostgreSQL qui la porte |
| Perte du disque | `sessionStore` copie vers ton stockage | Sans objet |
| Fichiers | À toi : volume ou branche Git | Conteneur de la session, gardé 30 jours au plus après sa création. Au-delà : une branche Git ou un export |
| Configuration | System prompt enregistré au premier appel. Outils et options : ceux que tu repasses | Modèle et system prompt figés à la création. Seuls les outils et les serveurs MCP peuvent changer en cours de session |
| Ton client tombe | L'agent tombe avec lui | La session continue, relis `events.list()` |
| Effets externes | À toi | À toi, y compris pour les outils custom |

Trois précisions sur le SDK.

- **`sessionStore` ne copie que la conversation**, ni les fichiers de travail, ni les fichiers mémoire. Il écrit d'abord en local, puis copie. Si la copie échoue trois fois, le lot est perdu et la session continue. Un message système `mirror_error` le signale : pose une alerte dessus.
- **`enableFileCheckpointing` et `rewindFiles()` ne ramènent que des fichiers**, ceux que l'agent principal a édités avec `Write`, `Edit` ou `NotebookEdit`. Ils n'annulent ni ce qu'une commande Bash a écrit, ni rien à l'extérieur. `enableFileCheckpointing` ne se combine pas avec `sessionStore` : le SDK renvoie une erreur au démarrage.
- **Un hook `SessionStart` se déclenche aussi à la reprise.** S'il crée une branche ou envoie une notification, il doit supporter d'être rejoué.

Avec Managed Agents, la dernière ligne du tableau est la plus oubliée. Un outil custom s'exécute dans **ton** application. Si elle meurt pendant l'appel, elle le retrouvera en attente au redémarrage. Enregistre l'identifiant de l'événement avant de commencer, et le résultat avant de l'envoyer.

### Attendre un humain pendant deux jours

Ne garde pas un pod en vie pour attendre une approbation. Enregistre la demande, arrête le processus, et reprends quand la réponse arrive. Avec l'Agent SDK ou `claude -p`, un hook `PreToolUse` peut répondre `defer` : l'exécution se termine sur cet appel, avec `stop_reason: "tool_deferred"`. Lis ce champ, car le `subtype` vaut quand même `success` : sinon tu prends une attente pour une fin. Avec Managed Agents, la session reste `idle` avec `requires_action`. À la reprise, **revérifie les faits** : le montant, le stock ou la branche ont pu changer depuis la demande.

## Survivre à un changement de version

Tu déploies un nouveau prompt pendant que 200 conversations tournent. C'est une interruption comme une autre, et elle a ses propres pièges.

### Ce qui est lié à quoi

Un bloc de **thinking** porte une signature. Sur les modèles récents, elle peut être liée à trois choses.

| Lien | Ce qui le rompt | Effet |
|---|---|---|
| **Modèle** | Passer à un modèle qui ne sait pas lire ces blocs | Requête acceptée, blocs écartés en silence |
| **Compte** | Rejouer depuis une autre organisation ou un autre cloud, sans lien entre eux | Requête acceptée, blocs écartés |
| **Préfixe** (`system`, `tools`, messages précédents) | Modifier un élément antérieur au bloc | Erreur 400 ou blocs écartés, selon le modèle et le réglage |

Le lien au compte ne concerne que Fable 5.2, Mythos 5.2, Opus 5.6, Sonnet 5.6, Sonnet 5.5 et Haiku 5.5. Dans Claude Code et l'Agent SDK, reprendre la conversation d'une autre organisation peut renvoyer une erreur 403.

Pour le préfixe, l'erreur 400 est le comportement par défaut de Fable 5.2, Mythos 5.2, Mythos 5.1, Opus 5.6 et Sonnet 5.6. Elle est possible sur Fable 5.1, Opus 5.5, Sonnet 5.5 et Haiku 5.5. Avec `prefix_mismatch_behavior: "drop_block"` (bêta), l'API écarte les blocs au lieu d'échouer.

```flow
title: Reprendre une conversation après un déploiement
caption: Le chemin rouge est celui qu'on prend sans le vouloir, quand le prompt est relu depuis la configuration.
dir: TB
node s "Session à reprendre" data
node q "La configuration\na-t-elle changé ?" plain
node same "Reprendre\nsystem, tools, historique d'origine" ok
node q2 "L'ancien modèle est-il\nencore servi ?" plain
node p "Garder la version\nenregistrée en session" ok
node m "Nouveau modèle\nhistorique intact" claude
node x "Nouveau system\nsur vieil historique" danger
node e "Erreur 400\nou raisonnement perdu" danger
s -> q
q -> same "non"
q -> q2 "oui"
q2 -> p "oui"
q2 -> m "non"
q --> x "jamais"
x -> e
```

Les règles en découlent :

- **Stocke les octets échangés**, pas une version reconstruite. Un ORM qui supprime, réordonne, fusionne ou découpe des blocs modifie l'historique. Perdre la signature aussi. L'ordre des clés JSON ne déclenche pas l'erreur 400, mais il peut faire perdre le cache.
- **Range avec la session** l'identifiant exact du modèle, le `system` et les `tools` envoyés. Une date régénérée dans le prompt suffit à changer le préfixe, et vide aussi le [cache](#/m/prompt-caching).
- **Ajoute au lieu de modifier.** Une consigne nouvelle pour une conversation en cours s'ajoute en fin d'historique, dans un message `system` placé juste après un message `user`, résultats d'outils compris. Mal placé, il renvoie une erreur 400. Le modèle doit accepter ces messages : c'est le cas d'Opus 4.8 et de la génération 5, sauf Sonnet 5.
- **En changeant de modèle, garde l'historique intact.** N'enlève pas les blocs « par précaution » : un modèle plus récent sait souvent lire ceux de l'ancien, et un retour au premier modèle les retrouve.
- **Écris les décisions en clair.** Une décision notée dans un fichier d'avancement survit à la perte du thinking. Un raisonnement caché n'y survit pas.

Claude Code et Managed Agents gèrent cet historique pour toi. L'Agent SDK aussi : il enregistre le system prompt au premier appel et le réutilise à la reprise, jusqu'à la compaction. Un nouveau texte passé avec `resume` reste donc sans effet d'ici là. Repasse-lui les mêmes outils.

### Trois stratégies de déploiement

| Stratégie | Quand | Coût |
|---|---|---|
| **Drainer** : les anciennes sessions finissent sur l'ancienne version | Par défaut, dès qu'on peut attendre la fin des sessions sans risque | Deux versions en parallèle |
| **Basculer** à une frontière : fin de tâche, résumé, nouvelle conversation | Sessions longues, modèle bientôt retiré | Perte de détail, cache vide |
| **Changer à chaud** le modèle, historique intact | Panne ou retrait imminent | Raisonnement parfois perdu, comportement à retester |

La durée des sessions n'est pas le critère. La question est : que risque-t-on à laisser l'ancienne version finir ? Prends un assistant qui suit des dossiers de sinistre chez un assureur. Chaque conversation dure quatre jours, et le nouveau prompt améliore seulement le ton des courriers. On draine, car rien ne presse. Si le nouveau prompt corrige une règle d'indemnisation fausse, attendre quatre jours coûte de l'argent aux clients. On bascule alors chaque dossier à la fin de l'étape en cours.

Les outils aussi ont une version. Si `create_ticket` change de paramètres, l'ancienne session appelle encore l'ancien schéma. Garde l'ancien contrat actif jusqu'au dernier client, comme une API versionnée.

## Mémoire, état, conversation : ne pas les mélanger

| | Contenu | Durée | Qui fait foi |
|---|---|---|---|
| **Conversation** | Messages et résultats | Une session, compactée au fil du temps | Le journal |
| **État d'avancement** | Étapes faites, identifiants créés | La tâche | Ta base, écrite par du code |
| **Mémoire** | Préférences, conventions, leçons | Plusieurs sessions | Des fichiers relus au démarrage |

La **compaction** résume la conversation, donc un identifiant de PR peut y disparaître. L'avancement ne doit pas dépendre d'elle. Fais-le écrire par le code qui exécute l'outil, pas par la bonne volonté du modèle. Si l'agent tient lui-même un fichier de notes, demande-lui d'inscrire chaque action et l'identifiant obtenu **avant** l'action suivante. L'outil mémoire de l'API est exécuté côté client : c'est à toi de fournir un stockage durable. Voir [contexte et mémoire](#/m/contexte-memoire).

::: case L'agent qui a ouvert deux fois les mêmes pull requests
**Situation.** Un agent bâti sur l'Agent SDK migre la CI de 180 dépôts. Il tourne dans un Job Kubernetes, sur des nœuds spot. Après une reprise, 31 pull requests existent en double. Les transcriptions sont sur un volume persistant et `resume` fonctionne. Un ingénieur propose d'ajouter au prompt « vérifie que la PR n'existe pas déjà ». Un autre propose de quitter les nœuds spot.

**Ce qu'on élimine.** La consigne réduit le taux de doublons, sans garantie. Quitter les nœuds spot raréfie les interruptions, mais une mise à jour de nœud ou un OOM produira le même effet. Augmenter la fréquence des sauvegardes réduit la fenêtre sans la fermer.

**La cause.** Entre la création de la PR et l'écriture du résultat, un crash laisse une demande sans réponse. À la reprise, l'agent recommence. La persistance de la conversation est bonne, c'est l'effet qui n'est pas idempotent.

**Décision.** L'outil `open_pr` reçoit une clé déduite du nom de la migration et du dépôt. Il cherche une branche `migration-ci/<dépôt>`, renvoie la PR existante si elle est là, et la crée sinon. Une table d'avancement, écrite par l'outil, liste les dépôts terminés. Le travail est découpé en **une session par dépôt** : une interruption coûte au plus un dépôt, et aucune conversation ne porte 180 dépôts.

**Ce qu'on n'a pas fait.** Installer un moteur de workflow. Une file, une table et un outil idempotent suffisent à cette tâche. Le moteur deviendrait utile avec des approbations de plusieurs jours et des compensations entre étapes.
:::

## Pièges d'examen

- **« La session est persistée, donc l'agent est durable. »** Il manque les fichiers, les effets et la configuration.
- **« On rejoue l'appel au modèle, il redira la même chose. »** Non. Enregistre la réponse avant d'agir.
- **« Le checkpoint de fichiers annule la dernière action. »** Il restaure des fichiers, jamais un appel d'API.
- **« On retire les blocs de thinking avant de changer de modèle. »** Laisse l'historique tel quel, l'API écarte ce qu'elle ne peut pas lire.
- **« Réessayer règle l'erreur 400 après un déploiement. »** La même requête échouera encore. Reprends le `system` et les `tools` d'origine.
- **« Plus de contexte évite de perdre l'état. »** Une grande fenêtre ne survit pas à un crash.
- **« Le plafond de budget couvre toute la tâche. »** Pas s'il est posé par appel : une session reprise dix fois peut dépenser dix plafonds.
- **« La mémoire sert de base d'avancement. »** Elle est écrite par le modèle, donc incomplète par nature.

## Fiche de révision

| Problème | Mécanisme |
|---|---|
| Pod perdu | Journal externe et reprise par identifiant de session |
| Crash entre effet et note | Clé d'idempotence, interroger avant de rejouer |
| `tool_use` sans résultat | Vérifier l'état réel, puis fournir un `tool_result` |
| Deux exécutants | Bail et numéro de version |
| Attente humaine longue | Enregistrer (`defer`), arrêter, reprendre, revérifier |
| Déploiement de prompt | Anciennes sessions sur l'ancienne version, si attendre leur fin est sans risque |
| Changement de modèle | Historique intact, décisions écrites en clair |
| Erreur 400 après reprise | Préfixe modifié : restaurer `system`, `tools`, messages |
| Bascule vers un autre compte ou cloud | Thinking perdu sur les modèles liés au compte, cache vide |
| Compaction | Avancement tenu hors de la conversation |
| Moteur de workflow | Code déterministe, appels au modèle et outils en activités |
| Budget | Compteur persistant, pas remis à zéro à la reprise |

**Le réflexe** : pour chaque ligne de ton agent, demande « et si le processus meurt juste ici ? ». Si la réponse est « on ne sait pas », il manque une écriture ou une clé.
