---
id: contexte-memoire
title: Contexte et mémoire d'un agent long
summary: Savoir ce qui remplit la fenêtre, puis choisir entre réduire à la source, effacer, résumer, isoler ou écrire en mémoire.
minutes: 45
objectives: [A2.4, A2.6, D1.4]
sources:
  - title: Context windows (Claude Docs)
    url: https://platform.claude.com/docs/en/build-with-claude/context-windows
  - title: Context editing (Claude Docs)
    url: https://platform.claude.com/docs/en/build-with-claude/context-editing
  - title: Compaction overview (Claude Docs)
    url: https://platform.claude.com/docs/en/build-with-claude/compaction
  - title: Compaction on demand (Claude Docs)
    url: https://platform.claude.com/docs/en/build-with-claude/compaction-on-demand
  - title: Memory tool (Claude Docs)
    url: https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool
  - title: Effective context engineering for AI agents (Anthropic)
    url: https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents
---

## En une minute

- La **fenêtre de contexte** (*context window*) contient **tout** : outils, system prompt, messages, résultats d'outils, images, thinking et la réponse en cours.
- Plus elle se remplit, plus la précision baisse. C'est le **context rot**. Avoir de la place ne veut pas dire qu'il faut l'occuper.
- Dans une boucle d'agent, tu renvoies tout à chaque **tour** (*turn*), c'est-à-dire à chaque appel au modèle. Les tokens cumulés croissent à peu près comme le **carré** du nombre de tours.
- Quatre gestes allègent la fenêtre, dans cet ordre : **réduire à la source**, **isoler** dans un sous-agent, **effacer** (context editing), **résumer** (compaction). La **memory tool** répond à un autre besoin : garder un fait d'une session à l'autre.
- L'historique est **append-only** : tu ajoutes à la fin et tu ne réécris rien. Sinon, tu perds le cache et le raisonnement que Claude avait conservé.

## Ce qui remplit la fenêtre

Un agent de support démarre avec 10 000 tokens. Au tour 40, il en porte 127 000, et ses réponses deviennent vagues. Personne n'a écrit 117 000 tokens de consignes : ce sont surtout des résultats d'outils, empilés un par un.

```stack
title: Ce sont les résultats d'outils qui remplissent la fenêtre
caption: Chiffres d'illustration, en milliers de tokens. La barre entière est une fenêtre de 200 000 tokens. « Fixe » : définitions d'outils et system prompt. Au tour 2, le 5 représente les premiers textes échangés. Dans une fenêtre d'un million, le tour 40 occuperait 13 %.
row "Tour 2 : 13 000 tokens"
seg "8" 8 claude "fixe"
seg "5" 5 code "textes"
seg "187" 187 plain "libre"
row "Tour 20 : 67 000 tokens"
seg "8" 8 claude "fixe"
seg "43" 43 danger "résultats d'outils"
seg "16" 16 code "thinking et textes"
seg "133" 133 plain "libre"
row "Tour 40 : 127 000 tokens"
seg "8" 8 claude "fixe"
seg "88" 88 danger "résultats d'outils"
seg "31" 31 code "thinking et textes"
seg "73" 73 plain "libre"
```

Trois points souvent mal connus :

- **Le thinking compte.** Sur les modèles récents (Opus depuis 4.5, Sonnet depuis 4.6, Haiku 5.5, les Fable), les blocs de thinking des tours passés restent dans le contexte. Tu les as payés en sortie, et tu les paies de nouveau en entrée à chaque tour.
- **Le cache ne libère rien.** Un préfixe lu depuis le cache occupe la même place. [Le prompt caching](#/m/prompt-caching) change le prix, pas la taille.
- **Le dépassement se manifeste de deux façons.** Si l'entrée seule est trop grande, l'API répond une erreur 400. Si l'entrée tient mais que la génération atteint la limite, la réponse s'arrête avec `stop_reason: "model_context_window_exceeded"`. Avant Claude 4.5, l'erreur 400 arrive plus tôt : dès que l'entrée, plus `max_tokens` (le plafond de la réponse), dépasse la fenêtre. Dans tous les cas, renvoyer la même requête ne sert à rien.

La plupart des modèles actuels ont une fenêtre d'un million de tokens. Les plus anciens, comme Haiku 4.5, en ont 200 000.

### Pourquoi la qualité baisse avant la limite

L'attention du modèle se répartit sur tous les tokens présents. Une consigne donnée au tour 3 pèse moins quand 100 000 tokens de logs la suivent : c'est le context rot. Trois signes le révèlent dans les traces : l'agent relance une recherche déjà faite, oublie une contrainte du début, ou s'appuie sur un résultat périmé alors qu'un plus récent existe.

::: key
La question utile n'est pas « est-ce que ça tient ? » mais « quel est le plus petit ensemble de tokens qui permet de bien décider au prochain tour ? ».
:::

## Le budget : tokens fois volume

Prends la boucle précédente : 10 000 tokens au départ, 3 000 ajoutés par tour, 40 tours. La taille finale est de 127 000 tokens. Le total **envoyé** est la somme de tous les tours : 40 fois 10 000, plus 3 000 fois (0 + 1 + ... + 39), soit 400 000 + 2 340 000 = **2 740 000 tokens**.

```stack
title: Pour réduire l'entrée cumulée, ajoute moins à chaque tour ou fais moins de tours
caption: La barre est le total des tokens d'entrée envoyés sur toute la tâche, avec 10 000 tokens au départ. La taille finale est ce que porte le dernier tour.
row "40 tours, 3 000 tokens ajoutés par tour : 2,74 millions"
seg "Entrée cumulée" 2740 danger "taille finale : 127 000"
row "La même boucle, avec un system prompt plus court de 500 tokens : 2,72 millions"
seg "Entrée cumulée" 2720 danger "taille finale : 126 500"
seg "" 20 plain
row "40 tours, 1 000 tokens ajoutés par tour : 1,18 million"
seg "Entrée cumulée" 1180 ok "taille finale : 49 000"
seg "évité" 1560 plain
row "20 tours, 3 000 tokens ajoutés par tour : 0,77 million"
seg "Entrée cumulée" 770 ok "taille finale : 67 000"
seg "évité" 1970 plain
```

Multiplie ensuite par le nombre de tâches. À 5 000 tâches par jour, la première barre donne 13,7 milliards de tokens d'entrée. C'est ce produit que tu compares au budget.

Le cache baisse le prix de ces tokens, pas leur nombre. Sur cette boucle, 2 613 000 des 2 740 000 tokens ont déjà été envoyés au tour précédent, donc ils se lisent depuis le cache. Une économie de contexte qui casse le cache peut donc coûter plus cher que ce qu'elle économise. Le modèle de coût complet est dans [le coût d'une flotte](#/m/cout).

## Réduire à la source

Le token le moins cher est celui qui n'entre jamais. Un outil qui renvoie 50 champs quand l'agent en lit 3 est la première chose à corriger.

- **Outils étroits.** Propose `get_order_status(id)` au lieu de `get_all_orders()`. Ajoute des paramètres : nombre de lignes, champs voulus, plage de dates, page.
- **Limite posée dans ton code.** Tronque le résultat avant de le renvoyer, et dis-le : « 40 lignes sur 3 200, affine le filtre ou demande la page suivante ». Une coupe silencieuse fait croire à l'agent qu'il a tout vu.
- **Fichier plutôt que texte.** Un CSV de 1 800 lignes collé dans le prompt pèse des dizaines de milliers de tokens à chaque tour. Dépose-le dans une sandbox avec l'exécution de code (*code execution*) : seul le résultat du calcul entre dans le contexte.
- **Programmatic tool calling.** Claude écrit un script qui enchaîne les appels. Les résultats intermédiaires restent dans la sandbox, hors du contexte.
- **Grand catalogue d'outils.** Trois cents définitions pèsent des dizaines de milliers de tokens à chaque tour, et l'agent choisit moins bien. Avec le **tool search**, tu marques les outils rares `defer_loading: true` : leur définition reste hors du contexte, Claude cherche dans le catalogue et charge les trois à cinq utiles. La définition chargée s'ajoute à la suite des messages, donc le cache reste valable. La documentation conseille le tool search à partir de 10 outils ou de 10 000 tokens de définitions. Le détail est dans [la découverte progressive](#/m/decouverte-progressive).

### Mesurer avant de couper

Le bloc le plus visible n'est pas toujours le plus lourd. L'appel d'API `count_tokens` donne la taille d'une requête sans l'envoyer au modèle. Il est gratuit, a ses propres rate limits et rend une **estimation** proche. Procède en quatre temps :

1. **Compter** la requête entière, puis retirer un bloc à la fois et recompter. La différence est le poids du bloc.
2. **Multiplier** chaque poids par le nombre d'appels qui le portent.
3. **Réduire un seul poste**, le plus lourd.
4. **Rejouer l'eval** et recompter. Une coupe n'est une économie que si la qualité tient.

| Requête comptée (exemple) | Tokens | Poids trouvé |
|---|---|---|
| Entière | 46 000 | point de départ |
| Sans l'historique | 32 000 | historique : 14 000 |
| Sans l'historique ni les documents | 8 000 | **documents : 24 000** |
| Sans les outils non plus | 2 000 | outils : 6 000 |

À 200 000 appels par mois, les documents pèsent 4,8 milliards de tokens. L'équipe passe donc de 24 à 8 extraits de documents, de 1 000 tokens chacun, et garde ce réglage seulement si l'eval ne baisse pas. Pendant la mesure, retire l'historique avant les outils : ses appels d'outils n'ont plus de sens sans leurs définitions.

`count_tokens` refuse une requête qui contient un serveur MCP ou presque n'importe quel outil serveur, comme la recherche web. Lis alors `usage` dans une vraie réponse.

## Effacer ou résumer : ce qui reste dans la fenêtre

Quand le contenu est déjà entré, deux mécanismes le réduisent. L'un efface selon une règle, l'autre résume. Reprends la fenêtre du tour 40 et regarde ce que chacun laisse.

```stack
title: Effacer garde le raisonnement mot pour mot, résumer libère davantage
caption: Chiffres d'illustration. « Fixe » : définitions d'outils et system prompt. Ce qui est récent reste mot pour mot dans les deux cas.
row "Avant, au tour 40 : 127 000 tokens"
seg "Fixe" 8 claude
seg "Résultats d'outils" 88 danger
seg "Thinking et textes" 31 code
row "Context editing : les vieux résultats d'outils sont effacés"
seg "Fixe" 8 claude
seg "Résultats récents" 13 danger
seg "Thinking et textes" 31 code
seg "libéré" 75 plain "75 000 tokens"
row "Compaction : les vieux tours deviennent un résumé"
seg "Fixe" 8 claude
seg "Résumé" 12 ok
seg "Tours récents" 14 code
seg "libéré" 93 plain "93 000 tokens"
```

## Effacer : context editing

Le **context editing** (bêta) est appliqué **par l'API**, côté serveur, avant que le prompt n'atteigne Claude. Ton application continue d'envoyer l'historique complet, et rien n'est résumé. Il existe deux stratégies :

- `clear_tool_uses_20250919` remplace les plus anciens résultats d'outils par un court texte. L'agent sait qu'il a fait l'appel et peut le refaire.
- `clear_thinking_20251015` retire les anciens blocs de thinking.

```python
r = client.beta.messages.create(
    model="claude-opus-5-6",
    max_tokens=16000,
    betas=["context-management-2025-06-27"],
    tools=TOOLS,
    messages=historique,                          # toujours complet et inchangé
    context_management={"edits": [{
        "type": "clear_tool_uses_20250919",
        "trigger": {"type": "input_tokens", "value": 120000},     # quand agir
        "keep": {"type": "tool_uses", "value": 5},                # les plus récents
        "clear_at_least": {"type": "input_tokens", "value": 40000},
        "exclude_tools": ["lire_contrat"],                        # jamais effacé
    }]},
)
print(r.context_management.applied_edits)
```

Sans réglage, l'effacement commence à 100 000 tokens d'entrée et garde les 3 derniers appels d'outils. Chaque effacement change le contenu au milieu de l'historique, donc invalide le cache à partir de ce point. Effacer 2 000 tokens à chaque tour revient à réécrire le cache à chaque tour. Efface donc **rarement et beaucoup** : `clear_at_least` fixe le minimum à libérer, et l'API n'efface rien si elle ne peut pas l'atteindre. Protège avec `exclude_tools` les résultats dont l'agent aura encore besoin. Si la memory tool est active, l'API prévient en général Claude avant d'effacer, pour qu'il prenne des notes. Elle ne le fait pas sur Opus 5.6 ni Sonnet 5.6.

::: trap Le context editing n'est pas un outil d'économie
Son but est de faire de la place et de garder le contexte propre. Dans les mesures publiées par Anthropic, il a nettement augmenté le coût d'une session courte, à cause des réécritures de cache, et n'a rien économisé sur une longue. Si l'énoncé parle seulement de facture, regarde d'abord le cache et la taille des résultats.
:::

## Résumer : compaction

La **compaction** (bêta) remplace les tours anciens par un résumé que Claude écrit côté serveur. La conversation peut alors continuer au-delà de la limite de la fenêtre. Tu perds les détails que le résumé n'a pas gardés.

Il existe deux formes :

| | Compaction **on demand** (à la demande) | Compaction **à seuil** (*at a token threshold*) |
|---|---|---|
| Qui décide du moment | Toi, avec une requête dédiée | L'API, quand l'entrée atteint le seuil (150 000 tokens par défaut, 50 000 au minimum) |
| Paramètre | `compaction: {"type": "summarize"}` | Stratégie `compact_20260112` dans `context_management` |
| Ce que tu renvoies ensuite | Le bloc `compaction` en tête, à la place des messages résumés | La réponse entière, ajoutée comme d'habitude |
| Peut garder les derniers tours mot pour mot | Oui, avec leur thinking | Oui, si tu demandes une pause après le résumé, mais sans leur thinking |
| Peut tourner en arrière-plan | Oui | Non : la requête qui franchit le seuil attend le résumé |
| À choisir quand | Tu veux maîtriser le moment ou ne pas faire attendre l'utilisateur | Tu veux ajouter un seul paramètre, sans code de plus |

La documentation recommande la forme on demand là où elle est disponible. Les deux formes ne se mélangent pas : une même requête ne peut pas porter `compaction` et `context_management`. La forme on demand exclut donc aussi le context editing dans cette requête.

```seq
title: En arrière-plan, personne n'attend que le résumé soit écrit
caption: Compaction on demand. Le bloc compaction est le résumé des tours 1 à 30, signé par l'API. Il arrive après la réponse du tour 31, sans la retarder.
actor u "Utilisateur" human
actor h "Ton harness" code
actor c "Claude API" claude
h -> c "résume les tours 1 à 30"
u -> h "message du tour 31"
h -> c "tours 1 à 30, puis tour 31"
c --> h "réponse du tour 31"
h --> u "réponse, sans attente"
c --> h "bloc compaction signé"
note h "le bloc remplace les tours 1 à 30" ok
u -> h "message du tour 32"
h -> c "bloc, tour 31, tour 32"
```

Cinq erreurs reviennent en production :

1. **Garder seulement le texte de la réponse.** Avec la forme à seuil, le résumé est un bloc `compaction` dans `response.content`. Si tu n'ajoutes que le texte à l'historique, le résumé disparaît. Ajoute `response.content` en entier.
2. **Écrire des `instructions` trop courtes.** Elles **remplacent** le prompt de résumé par défaut. Liste ce qui doit survivre : objectif, décisions prises, fichiers modifiés, contraintes, prochaines étapes. Ajoute « n'appelle aucun outil » : un appel d'outil à la place du texte, et il n'y a pas de résumé.
3. **Oublier les consignes données en route.** Un message `role: "system"` envoyé au tour 12 cesse de s'appliquer si la compaction on demand résume ce tour. Renvoie-le juste après le prochain message `user`.
4. **Compter sur une image ou un document résumé.** Le résumé est du texte. Les images et les fichiers des tours remplacés ont disparu : renvoie ceux qui servent encore.
5. **Fixer un `max_tokens` trop bas.** Il plafonne aussi le résumé, et un résumé manqué n'affiche aucune erreur. Avec la forme on demand, la réponse porte le code 200, mais son contenu est vide : vérifie `stop_reason` avant de remplacer l'historique. Sur Opus 5.6, prévois au moins 16 000 tokens, et au moins 64 000 à l'effort `xhigh` ou `max`.

Le résumé est lui-même une génération facturée. Ses tokens apparaissent dans `usage.iterations`, pas dans les champs `input_tokens` et `output_tokens` au premier niveau de `usage`. Un suivi de coût qui l'ignore est faux.

### Où placer le seuil

Le seuil garde de la place pour tout ce qui peut arriver avant la prochaine compaction :

```text
seuil  =  fenêtre  -  max_tokens  -  plus gros résultat d'outil  -  marge
          200 000  -   16 000     -          30 000              -  10 000   =   144 000
```

Ce calcul donne un **maximum**, pas une cible. Dans une fenêtre d'un million, il rendrait 944 000, alors que le context rot et le prix conseillent souvent bien moins. Avec un résumé en arrière-plan, retire aussi la place des tours qui arrivent pendant qu'il s'écrit. Avec la forme on demand, la conversation à résumer doit elle-même tenir dans la fenêtre.

À l'inverse, un seuil trop bas répète souvent la passe de résumé. Or elle relit toute la conversation, puis écrit le résumé au prix de la sortie.

### Le prompt de résumé se teste

Un mauvais résumé ne déclenche aucune erreur : l'agent continue, avec une contrainte en moins. Teste donc tes `instructions` comme n'importe quel prompt, sur de **vraies conversations longues**. Dans chacune, relève à la main ce qui doit survivre. Fais résumer, puis compte ce qui manque.

Corrige ensuite le prompt dans cet ordre :

1. **Ne rien perdre.** Complète les instructions jusqu'à ce que chaque contrainte survive, même si le résumé est trop long.
2. **Raccourcir.** Retire alors le superflu, et recompte les contraintes après chaque coupe.

Un résumé trop long coûte des tokens, alors qu'une contrainte perdue ne revient pas.

Prends une agence de voyages dont l'agent prépare des circuits. Au tour 4, une cliente signale une allergie aux crustacés. Au tour 70, après une compaction, l'agent lui réserve un plateau de fruits de mer. L'équipe reprend 30 conversations réelles et y relève 120 contraintes (chiffres d'exemple).

| Version des `instructions` | Contraintes gardées | Longueur moyenne du résumé |
|---|---|---|
| « Résume la conversation » | 97 sur 120 | 800 tokens |
| On ajoute « recopie mot pour mot santé, budget, dates et refus du client » | 120 sur 120 | 2 600 tokens |
| On ajoute « laisse de côté les horaires déjà remplacés et les politesses » | 120 sur 120 | 1 400 tokens |

La première version donne le résumé le plus court, et c'est la plus dangereuse. La troisième part en production, après un contrôle sur des conversations qui n'ont pas servi au réglage.

Une contrainte présente dans le résumé peut encore être ignorée. Termine donc par un **test de bout en bout** : donne une information au tour 5, déclenche la compaction, puis confie à l'agent une tâche qui en dépend, comme réserver ce dîner. Compare son taux de réussite avec et sans compaction. S'il baisse avec la compaction, corrige les `instructions`, garde plus de tours récents, ou écris l'information en mémoire.

::: deep Un cas où le seuil par défaut coûte cher
Le prix de Haiku 5.5 change quand le prompt dépasse 100 000 tokens, cache compris : au-delà, chaque token de la requête coûte cinq fois plus. Avec un seuil laissé à 150 000, un agent peut passer de longs moments dans la zone chère. Place alors le seuil sous cette limite, avec une marge égale à ce qu'un gros tour peut ajouter. Ce tarif peut évoluer : vérifie la page des prix.
:::

Dans le simulateur, regarde une fenêtre se remplir sans mécanisme, avec context editing, puis avec compaction. Repère le moment où chacun se déclenche.

::: lab context
:::

## Se souvenir : memory tool

Effacer et résumer agissent **dans** une session. La suivante repart de zéro. La **memory tool** donne à Claude un dossier `/memories` qu'il peut lire et écrire d'une session à l'autre.

L'outil est exécuté **chez toi**. Tu déclares `{"type": "memory_20250818", "name": "memory"}`. Claude émet des commandes (`view`, `create`, `str_replace`, `insert`, `delete`, `rename`), et ton code les applique au stockage de ton choix. L'API ajoute d'elle-même une consigne qui demande de consulter le dossier avant de commencer.

```seq
title: Claude demande, ton code décide, et seule la mémoire passe d'une session à l'autre
caption: /memories est le dossier de la memory tool. Le tenant est l'entreprise cliente dont on isole les fichiers.
actor c "Claude" claude
actor h "Ton code" code
actor m "Stockage du tenant" data
note c "session du lundi" plain
c -> h "create /memories/journal.md"
h -> h "vérifie chemin et tenant"
h -> m "écrit le journal"
note c "session du mardi, contexte vide" plain
c -> h "view /memories"
h --> c "liste des fichiers"
c -> h "view /memories/journal.md"
h -> m "lit le journal"
m --> h "journal d'avancement"
h --> c "journal d'avancement"
note c "reprend au dernier point vérifié" ok
```

Pour une tâche qui s'étale sur plusieurs sessions, organise toi-même la mémoire. La première session crée un journal d'avancement et une liste de travaux. Chaque session commence par les lire et finit par les mettre à jour. Une ligne passe à « fait » après vérification, pas après écriture du code. Pour reprendre une session interrompue par une panne ou un déploiement, vois [l'exécution durable](#/m/execution-durable).

Comme ton code exécute ces commandes, la sécurité est à ta charge :

- **Isoler les tenants** (*tenant isolation*)**.** Le dossier d'un client ne doit jamais être servi à un autre. Le chemin réel vient de l'identité authentifiée, pas d'un argument choisi par le modèle.
- **Bloquer le path traversal**, un chemin qui remonte hors du dossier permis. Résous le chemin et refuse tout ce qui sort de `/memories`, comme `/memories/../../secrets.env`.
- **Se méfier du contenu.** Une instruction malveillante écrite en mémoire revient à chaque session. C'est l'empoisonnement de la mémoire (*memory poisoning*), expliqué dans [l'injection et les menaces](#/m/injection-menaces).
- **Limiter la taille et la durée de vie** des fichiers, et ne pas y stocker de secrets.

**Entretenir les faits.** Une mémoire qui ne fait que grossir finit par se contredire. Range un fait par note, avec sa date et sa source. Quand un contrat change, **remplace** la note au moment d'écrire, au lieu d'en ajouter une seconde à côté. Fixe aussi une durée de validité : une note que rien n'a confirmée depuis se vérifie à la source ou se retire. Au démarrage, charge seulement un index d'une ligne par note, et laisse l'agent ouvrir celles que la tâche demande. Écrire dans le prompt « préfère la note la plus récente » ne suffit pas : sans date, Claude ne sait pas laquelle c'est.

## Isoler : sous-agents

Une recherche dans 60 fichiers produit 90 000 tokens de lectures pour un résumé de 300 tokens. Confie-la à un **sous-agent** (*subagent*) : il fait ses lectures dans sa propre fenêtre et ne renvoie que le résumé. C'est l'isolation du contexte (*context isolation*) : la fenêtre du parent reste légère.

Cette isolation a deux limites. Le sous-agent démarre sans rien savoir de la conversation, donc sa consigne doit être complète. Et si le parent a besoin des détails pour bien juger, le résumé ne suffit pas. Le découpage est traité dans [les multi-agents](#/m/multi-agents).

## Changer une consigne sans casser l'historique

Un agent tourne depuis 60 tours. L'opérateur veut ajouter une règle. Modifier le champ `system`, placé avant tous les messages, fait relire tout l'historique au prix fort. Ajoute plutôt un message `{"role": "system", "content": "..."}` à la suite (*mid-conversation system message*). Le préfixe ne bouge pas, et la consigne a l'autorité de l'opérateur, qu'un texte glissé dans un message `user` n'aurait pas.

Ce message a ses règles. Il suit en général un tour `user` et ne peut pas être le premier. Un modèle qui ne le gère pas répond une erreur 400. Si le rappel ne vaut que pour un tour, l'option `clear_at: "next_user_message"` (bêta) le désactive au message suivant de l'utilisateur. Ne mets jamais le texte d'un tiers dans un message `system` : il recevrait l'autorité de l'opérateur. Pour ajouter ou retirer un **outil** en cours de route, le principe est le même : place un bloc `tool_addition` ou `tool_removal` (bêta) dans un message `system`, au lieu de modifier `tools`.

### Le thinking conservé impose un historique append-only

Sur les modèles récents, chaque bloc de thinking porte une signature liée à tout ce qui le précède : `system`, `tools` et messages. Au tour suivant, l'API vérifie que ce passé n'a pas bougé. C'est le **preserved thinking**. Pense à une chaîne de commits signés : réécrire un vieux commit invalide tous les suivants.

```stack
title: Retoucher le tour 10 abîme les trente tours qui suivent
caption: Une session de 40 tours. En vert, ce qui reste valable. En rouge, ce qu'il faut relire au prix fort. Ajouter à la fin ne coûte que l'ajout.
row "Le harness raccourcit un résultat du tour 10"
seg "Tours 1 à 9" 9 ok "intacts"
seg "Tour 10" 3 danger
seg "Tours 11 à 40" 30 danger "cache à réécrire, thinking invalide"
row "Le harness ajoute une consigne après le tour 40"
seg "Tours 1 à 40" 39 ok "lus depuis le cache, thinking valide"
seg "ajout" 3 code
```

Si ton harness retouche un ancien message, la requête est rejetée par une erreur 400 sur les modèles 5.6 et sur Fable 5.2. Elle peut l'être aussi sur les modèles 5.5 et sur Fable 5.1. L'option `prefix_mismatch_behavior: "drop_block"` (bêta) évite l'erreur : l'API retire les blocs concernés, et leur raisonnement est perdu.

Changer de **modèle** en cours de route demande une autre précaution. Garde l'historique tel quel, même si le nouveau modèle ne sait pas toujours lire les anciens blocs de thinking. La méthode est dans [l'exécution durable](#/m/execution-durable).

| Ce que fait le harness | Effet sur le cache | Effet sur le thinking conservé |
|---|---|---|
| Ajouter des messages à la fin | intact | intact |
| Context editing ou compaction **côté serveur** | réécrit à partir du point modifié | intact pour les blocs gardés |
| Tronquer d'anciens `tool_result` **côté client** | perdu à partir de ce point | invalide à partir de ce point |
| Fenêtre glissante (garder les N derniers messages) | perdu pour les messages | invalide |
| Changer la date écrite dans le `system` | perdu à partir du `system` | invalide |
| Insérer toi-même un rappel, puis le retirer au tour suivant | perdu à partir de ce point | invalide à partir de ce point |

::: key
Coupe les gros résultats **avant** leur premier envoi. Après, ne touche plus à rien côté client : laisse le serveur effacer ou résumer.
:::

## Quel mécanisme pour quel problème

```flow
title: Trois questions au plus mènent au bon mécanisme
dir: TB
node q "Ce contenu est-il déjà dans la fenêtre ?" plain
node q2 "Un résumé suffit-il à l'agent ?" plain
node b2 "Isoler\nsous-agent" ok
node a2 "Réduire à la source\nfiltre, pagination, fichier" ok
node q3 "Doit-il servir à la session suivante ?" plain
node e2 "Écrire\nmemory tool" ok
node q4 "S'agit-il de résultats d'outils périmés ?" plain
node c2 "Effacer\ncontext editing" ok
node d2 "Résumer\ncompaction" ok
q -> q2 "pas encore"
q2 -> b2 "oui"
q2 -> a2 "non"
q -> q3 "oui"
q3 -> e2 "oui"
q3 -> q4 "non"
q4 -> c2 "oui"
q4 -> d2 "non"
```

| Problème | Mécanisme | Ce que tu perds |
|---|---|---|
| Un outil renvoie 40 000 tokens | Filtre, pagination, fichier et exécution de code | Rien, si l'agent peut redemander |
| Les vieux résultats d'outils sont périmés, les décisions restent utiles | Context editing | Le contenu effacé, récupérable par un nouvel appel |
| La session doit durer au-delà de la fenêtre | Compaction | Les détails absents du résumé |
| Un fait doit survivre à la session | Memory tool | Rien, mais tu gères le stockage et la sécurité |
| Une recherche volumineuse aboutit à un résumé court | Sous-agent | Les détails intermédiaires |
| 300 outils sont déclarés, 5 sont utiles | Tool search | Du temps : une étape de recherche en plus |
| Une règle change en cours de route | Message `role: "system"` ajouté à la fin | Rien |
| Le même préfixe est payé plein tarif à chaque appel | [Prompt caching](#/m/prompt-caching) | Rien, mais la place reste occupée |

Ces mécanismes se combinent. Un agent qui tourne plusieurs heures utilise souvent des outils aux résultats limités, un seuil d'effacement haut, une compaction à seuil réglée plus haut encore, et une mémoire pour ce qui doit survivre au résumé.

### L'effort agit aussi sur le contexte

Un `effort` élevé produit plus de thinking et plus d'appels d'outils, donc une fenêtre qui se remplit plus vite. Pour un agent long, règle l'effort d'après la difficulté des tours : bas pour lire et trier, plus haut pour planifier ou trancher. Mesure sur tes evals où la qualité décroche. Changer l'effort de la requête en pleine session invalide le cache des messages. Les modèles récents, dont Opus 5.6, acceptent un effort **par message** (*per-message effort*, bêta), qui laisse le préfixe intact. Le choix du niveau est dans [le modèle et l'effort](#/m/choix-modele-effort).

::: case L'agent d'astreinte qui oublie la consigne
**Situation.** Un agent enquête sur des incidents de production. Au début, l'opérateur écrit : « Ne redémarre aucun service sans accord. » Les sessions font 80 tours, avec des lectures de logs de 15 000 tokens. Vers le tour 50, l'agent relance des requêtes déjà faites. Une fois, il a redémarré un service sans demander. La fenêtre est remplie à 60 %, et 93 % des tokens d'entrée sont lus depuis le cache.

**Ce qu'on élimine.** La limite de la fenêtre n'est pas atteinte, donc un modèle avec plus de place ne change rien. Le cache fonctionne. L'effort suffit, car l'agent raisonnait bien pendant 40 tours.

**Le diagnostic.** C'est du context rot : des centaines de milliers de tokens de logs périmés noient une consigne du début.

**Décision.**
1. L'outil de logs prend un filtre et une plage horaire, et renvoie 200 lignes au plus en indiquant le total.
2. Le context editing efface les vieux résultats de cet outil, avec un seuil haut et un `clear_at_least` élevé, pour que les réécritures de cache restent rares.
3. L'agent note ses hypothèses éliminées dans un journal en mémoire.
4. Le redémarrage passe par un outil que le harness bloque sans approbation humaine.

**Ce qu'on n'a pas fait.** Garder les 20 derniers messages aurait effacé la consigne elle-même et invalidé le thinking conservé. Répéter la règle à chaque tour aurait traité le symptôme. Aucune de ces options n'aurait **garanti** l'absence de redémarrage : seul le point 4 le fait.
:::

## Pièges d'examen

- **« Prendre un modèle avec une plus grande fenêtre »** quand la qualité baisse bien avant la limite. Le problème est le bruit, pas la place.

- **« Utiliser la compaction pour retenir une préférence entre deux sessions »** : un résumé reste dans sa conversation. C'est le rôle de la memory tool.

- **« Compacter »** quand un détail exact sert encore plus tard, comme un numéro de contrat : le résumé peut le perdre. Écris-le en mémoire.
- **« Répéter la consigne critique dans le prompt »** quand elle se perd : nettoie le contexte, et fais bloquer l'action par ton code.

## Fiche de révision

| À savoir | Valeur ou règle |
|---|---|
| Entrée trop grande | Erreur 400 |
| Limite atteinte en générant | `model_context_window_exceeded` |
| Entrée cumulée d'une boucle | Croît comme le carré du nombre de tours |
| Mesurer avec `count_tokens` | Retire un bloc à la fois, réduis le plus lourd, rejoue l'eval |
| Context editing | Efface côté serveur selon une règle, sans résumer. Règle un seuil haut et de gros lots |
| `exclude_tools` | Protège les résultats dont l'agent a encore besoin |
| Compaction on demand ou à seuil | À la demande, tu choisis le moment. À seuil, un paramètre suffit, mais une requête attend le résumé |
| À renvoyer après une compaction à seuil | `response.content` complet, bloc `compaction` compris |
| Seuil de compaction | Au plus : fenêtre − `max_tokens` − plus gros résultat d'outil − marge |
| `instructions` de compaction | Remplacent le prompt de résumé par défaut |
| Tester le prompt de résumé | Ne perds d'abord aucune contrainte, puis raccourcis. Finis par une tâche qui dépend d'une vieille information |
| Memory tool | Garde des fichiers d'une session à l'autre dans `/memories`. C'est ton code qui l'exécute |
| Mémoire qui se contredit | Date chaque fait, et remplace l'ancienne note au moment d'écrire |
| Nouvelle consigne | Ajoute un message `role: "system"` à la fin |
| Preserved thinking | Le passé (`system`, `tools`, messages) ne change plus, sinon erreur 400 ou raisonnement perdu |
| Effacement et compaction par l'API | Ne comptent pas comme une retouche du passé |


**Le réflexe** : un résultat trop gros se réduit à la source, un résultat périmé s'efface, une conversation trop longue se résume, et ce qui doit servir demain s'écrit en mémoire.
