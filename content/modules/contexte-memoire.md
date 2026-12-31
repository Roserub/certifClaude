---
id: contexte-memoire
title: Contexte et mémoire d'un agent long
summary: Savoir ce qui remplit la fenêtre, puis choisir entre réduire à la source, effacer, résumer, isoler ou écrire en mémoire.
intro: "La context window est tout ce que Claude a sous les yeux à un instant donné. Elle est grande mais pas infinie."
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
  - title: Compaction at a token threshold (Claude Docs)
    url: https://platform.claude.com/docs/en/build-with-claude/compaction-threshold
  - title: Mid-conversation system messages (Claude Docs)
    url: https://platform.claude.com/docs/en/build-with-claude/mid-conversation-system-messages
  - title: Prefix checks on thinking blocks (Claude Docs)
    url: https://platform.claude.com/docs/en/build-with-claude/preserved-thinking/prefix-checks
  - title: Memory tool (Claude Docs)
    url: https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool
  - title: Effective context engineering for AI agents (Anthropic)
    url: https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents
---

## En une minute

- La **context window** contient **tout** : définitions d'outils, system prompt, messages, résultats d'outils, images, thinking et la réponse en cours.
- Plus elle se remplit, plus la précision baisse. C'est le **context rot**. Avoir de la place ne veut pas dire qu'il faut l'occuper.
- Dans une boucle d'agent, Claude relit toute la conversation à chaque **tour** (*turn*), c'est-à-dire ici à chaque appel au modèle. Si chaque tour ajoute autant de tokens, l'entrée cumulée croît à peu près comme le **carré** du nombre de tours.
- Quatre gestes allègent la fenêtre. Essaie-les dans cet ordre : **réduire à la source**, **isoler** dans un subagent, **effacer** (context editing), **résumer** (compaction). La **memory tool** répond à un autre besoin : garder un fait d'une session à l'autre.
- Traite l'historique comme **append-only** (ajout seul) : tu ajoutes à la fin et tu ne réécris rien. Sinon, tu perds le cache et, sur les modèles récents, le raisonnement que Claude avait conservé.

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

- **Le thinking compte.** Sur les modèles récents (Opus depuis 4.5, Sonnet depuis 4.6, Haiku 5.5, les Fable), les blocs de thinking des tours passés restent par défaut dans le contexte. Tu les as payés en sortie, et tu les paies de nouveau en entrée à chaque tour.
- **Le cache ne libère rien.** Un préfixe (le début du prompt) lu depuis le cache occupe la même place. [Le prompt caching](#/m/prompt-caching) change le prix, pas la taille.
- **Le dépassement se manifeste de deux façons.** Si l'entrée seule dépasse la fenêtre, l'API répond une erreur 400 (`prompt is too long`). Si l'entrée tient mais que la génération atteint la limite, la réponse s'arrête, depuis Claude 4.5, avec `stop_reason: "model_context_window_exceeded"`. Dans les deux cas, allège la conversation : renvoyer la même requête ne règle rien. L'erreur 413 (`request_too_large`) est différente : la requête pèse trop d'octets.

La plupart des modèles actuels ont une fenêtre d'un million de tokens. Haiku 4.5 et Opus 4.5, plus anciens, en ont 200 000.

### Pourquoi la qualité baisse avant la limite

L'attention du modèle se répartit sur tous les tokens présents. Une consigne donnée au tour 3 pèse moins quand 100 000 tokens de logs la suivent : c'est le context rot. Trois signes peuvent le révéler dans les traces : l'agent relance une recherche déjà faite, oublie une contrainte du début, ou s'appuie sur un résultat périmé.

::: key
La question utile n'est pas « est-ce que ça tient ? » mais « quel est le plus petit ensemble de tokens qui permet de bien décider au prochain tour ? ».
:::

## Le budget : tokens fois volume

Prends la boucle précédente : 10 000 tokens au départ, 3 000 ajoutés par tour, 40 tours. La taille finale est de 127 000 tokens. L'**entrée cumulée** est la somme de tous les tours : 40 fois 10 000, plus 3 000 fois (0 + 1 + ... + 39), soit 400 000 + 2 340 000 = **2 740 000 tokens**.

```stack
title: Pour réduire l'entrée cumulée, ajoute moins à chaque tour ou fais moins de tours
caption: La barre est le total des tokens d'entrée sur toute la tâche, avec 10 000 tokens au départ. La taille finale est ce que porte le dernier tour.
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

Multiplie ensuite par le nombre de tâches. À 5 000 tâches par jour, la première barre donne 13,7 milliards de tokens d'entrée.

Le cache baisse le prix de ces tokens, pas leur nombre. Sur cette boucle, 2 613 000 des 2 740 000 tokens étaient déjà là au tour précédent. Ils se lisent donc depuis le cache, s'il est activé et n'a pas expiré. Une économie de contexte qui casse le cache peut donc coûter plus cher que ce qu'elle économise. Voir [le coût d'une flotte](#/m/cout).

## Réduire à la source

Le token le moins cher est celui qui n'entre jamais. Un outil qui renvoie 50 champs quand l'agent en lit 3 est la première chose à corriger. Un `kubectl get -o yaml` de 8 000 tokens, lu au tour 3, est relu à tous les tours suivants.

```stack
title: Filtrer dans l'outil libère bien plus de place que raccourcir les définitions
caption: Exemple : contexte d'un agent d'exploitation au tour 25, en milliers de tokens.
row "Outils qui renvoient tout : 120 000 tokens"
seg "définitions, system prompt" 15 claude "15"
seg "échanges" 15 human "15"
seg "anciens résultats d'outils" 90 danger "90"
row "Outils qui filtrent : 50 000 tokens"
seg "définitions, system prompt" 15 claude "15"
seg "échanges" 15 human "15"
seg "résultats filtrés" 20 data "20"
seg "libéré" 70 plain "70"
```

- **Outils étroits.** Propose `get_order_status(id)` au lieu de `get_all_orders()`. Ajoute des paramètres : nombre de lignes, champs voulus, plage de dates, page.
- **Limite posée dans ton code.** Tronque le résultat avant de le renvoyer, et dis-le : « 40 lignes sur 3 200, affine le filtre ou demande la page suivante ». Une coupe silencieuse fait croire à l'agent qu'il a tout vu.
- **Fichier plutôt que texte.** Un CSV de 1 800 lignes collé dans le prompt pèse des dizaines de milliers de tokens à chaque tour. Dépose-le dans une sandbox avec l'exécution de code (*code execution*) : seuls le script de Claude et ce qu'il affiche entrent dans le contexte.
- **Programmatic tool calling.** Claude écrit un script qui enchaîne les tool calls. Les résultats intermédiaires restent dans la sandbox, hors du contexte.
- **Grand catalogue d'outils.** Trois cents définitions pèsent des dizaines de milliers de tokens à chaque tour, et Claude choisit moins bien au-delà de 30 à 50 outils. Avec le **tool search**, tu ajoutes un outil de recherche et tu marques les outils rares `defer_loading: true`. Leur définition reste hors du contexte : Claude cherche dans le catalogue et charge les quelques outils utiles. La définition chargée s'ajoute à la suite des messages, donc le cache reste valable. La documentation conseille le tool search à partir de 10 outils ou de 10 000 tokens de définitions. Voir [la découverte progressive](#/m/decouverte-progressive).

### Mesurer avant de couper

L'appel d'API `count_tokens` donne la taille d'une requête sans l'envoyer au modèle. Il est gratuit, a ses propres rate limits et rend une **estimation** proche. Quatre étapes :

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

À 200 000 appels par mois, les documents pèsent 4,8 milliards de tokens. L'équipe passe donc de 24 à 8 extraits de documents, de 1 000 tokens chacun, et garde ce réglage seulement si l'eval ne baisse pas.

`count_tokens` refuse une requête qui contient le connecteur MCP ou presque n'importe quel server tool, comme la recherche web. Lis alors `usage` dans une vraie réponse.

## Effacer ou résumer : ce qui reste dans la fenêtre

Quand le contenu est déjà entré, deux mécanismes le réduisent : l'un efface selon une règle, l'autre résume. Voici ce que chacun laisse de la fenêtre du tour 40.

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

- `clear_tool_uses_20250919` remplace les plus anciens résultats d'outils par un court texte. Par défaut, l'appel lui-même reste visible : Claude sait qu'il l'a fait et peut le refaire.
- `clear_thinking_20251015` retire les anciens blocs de thinking. Si tu combines les deux, place-la en premier dans `edits`.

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
        "clear_at_least": {"type": "input_tokens", "value": 40000},  # minimum à libérer
        "exclude_tools": ["lire_contrat"],                        # jamais effacé
    }]},
)
print(r.context_management.applied_edits)
```

Sans réglage, l'effacement commence à 100 000 tokens d'entrée et garde les 3 derniers tool calls. Chaque effacement change le contenu au milieu de l'historique, donc invalide le cache à partir de ce point. Efface donc **rarement et beaucoup** : `clear_at_least` fixe le minimum à libérer, et l'API n'efface rien si elle ne peut pas l'atteindre. Si l'agent a encore besoin de certains résultats, protège-les avec `exclude_tools`, ou fais-lui noter l'essentiel avec la memory tool.

::: trap Le context editing n'est pas d'abord un outil d'économie
Il sert surtout à garder un contexte propre, et chaque effacement réécrit le cache. Dans un test publié par Anthropic, sur un modèle antérieur, il a augmenté de 73 % le coût d'une session courte et n'a rien changé sur une longue, où la compaction a économisé 32 %. Si l'énoncé parle seulement de facture, regarde d'abord le cache et la taille des résultats.
:::

## Résumer : compaction

La **compaction** (bêta, depuis Claude 4.6) remplace les tours anciens par un résumé que Claude écrit côté serveur. La conversation peut alors continuer au-delà de la limite de la fenêtre. Tu perds les détails que le résumé n'a pas gardés.

Pour une conversation longue, c'est la stratégie que la documentation recommande en premier. Préfère le context editing quand seuls de vieux résultats d'outils gênent, et que le reste doit rester mot pour mot.

L'API Messages propose deux formes :

| | Compaction **on demand** (à la demande) | Compaction **à seuil** (*at a token threshold*) |
|---|---|---|
| Qui décide du moment | Toi, avec une requête dédiée | L'API, quand l'entrée atteint le seuil (150 000 tokens par défaut, 50 000 au minimum) |
| Paramètre | `compaction: {"type": "summarize"}` | Stratégie `compact_20260112` dans `context_management` |
| Ce que tu renvoies ensuite | Le bloc `compaction` en tête, à la place des messages résumés | La réponse entière, ajoutée comme d'habitude |
| Peut garder les derniers tours mot pour mot | Oui, avec leur thinking | Oui, si tu demandes une pause après le résumé (`pause_after_compaction`), mais sans leur thinking sur les modèles récents |
| Peut tourner en arrière-plan | Oui | Non : la requête qui franchit le seuil attend le résumé |
| À choisir quand | Tu veux choisir le moment, ne pas faire attendre l'utilisateur, ou garder le raisonnement récent | Tu veux ajouter un seul paramètre, sans code de plus |

La documentation recommande la forme on demand là où elle est disponible. Une même requête ne peut pas porter `compaction` et `context_management` : demander un résumé on demand exclut donc aussi le context editing. Si tu gardes des tours après le résumé, renvoie-les sans aucun changement, avec les mêmes `system` et `tools`. Sinon, leur thinking n'est plus valide.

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

Cinq erreurs à éviter :

1. **Garder seulement le texte de la réponse.** Avec la forme à seuil, le résumé est un bloc `compaction` dans `response.content`. Si tu n'ajoutes que le texte à l'historique, le résumé disparaît. Ajoute `response.content` en entier.
2. **Écrire des `instructions` trop courtes.** Elles **remplacent** le prompt de résumé par défaut. Liste ce qui doit survivre : objectif, décisions prises, fichiers modifiés, contraintes, prochaines étapes. Ajoute « n'appelle aucun outil » : si Claude appelle un outil au lieu d'écrire, tu n'as pas de résumé.
3. **Oublier les consignes données en route.** Un message `role: "system"` envoyé au tour 12 cesse de s'appliquer si la compaction on demand résume ce tour. Renvoie-le juste après le prochain message `user`.
4. **Compter sur une image ou un document résumé.** Le résumé est du texte. Les images et les fichiers des tours remplacés ont disparu : renvoie ceux qui servent encore.
5. **Fixer un `max_tokens` trop bas.** Il plafonne aussi le résumé, et un résumé manqué n'affiche aucune erreur. Avec la forme on demand, la réponse porte le code 200, mais son contenu est vide : vérifie que `stop_reason` vaut `"compaction"` avant de remplacer l'historique. Avec la forme à seuil, c'est le `content` du bloc `compaction` qui est nul : garde les messages d'origine. Sur Opus 5.6, prévois au moins 16 000 tokens, et au moins 64 000 à l'effort `xhigh` ou `max`.

Le résumé est une génération facturée. Les champs `input_tokens` et `output_tokens` de `usage` ne la comptent pas : pour suivre le coût, additionne toutes les entrées de `usage.iterations`.

### Où placer le seuil

La documentation ne donne pas de formule. Voici une règle prudente, qui garde de la place pour ce qui peut arriver avant la prochaine compaction :

```text
seuil au plus = fenêtre - max_tokens - plus gros résultat d'outil - marge
              = 1 000 000 - 16 000 - 30 000 - 10 000
              = 944 000
```

La marge couvre au moins la longueur du résumé. Ce calcul donne un **maximum**, pas une cible : le context rot et le prix conseillent souvent bien moins. Avec un résumé en arrière-plan, retire aussi la place des tours qui arrivent pendant qu'il s'écrit. Avec la forme on demand, la conversation à résumer doit elle-même tenir dans la fenêtre.

À l'inverse, un seuil trop bas multiplie les résumés. Or chacun relit toute la conversation, puis s'écrit au prix de la sortie.

### Le prompt de résumé se teste

Un mauvais résumé ne déclenche aucune erreur : l'agent continue, avec une contrainte en moins. Teste donc tes `instructions` comme n'importe quel prompt, sur de **vraies conversations longues**. Dans chacune, relève à la main ce qui doit survivre. Fais résumer, puis compte ce qui manque.

Corrige ensuite le prompt dans cet ordre :

1. **Ne rien perdre.** Complète les instructions jusqu'à ce que chaque contrainte survive, même si le résumé est trop long. Une contrainte perdue ne revient pas.
2. **Raccourcir.** Retire alors le superflu, et recompte les contraintes après chaque coupe.

Prends l'agent d'une agence de voyages. Au tour 4, une cliente signale une allergie aux crustacés. Au tour 70, après une compaction, il lui réserve un plateau de fruits de mer. L'équipe relève 120 contraintes dans 30 conversations réelles (chiffres d'exemple).

| Version des `instructions` | Contraintes gardées | Longueur moyenne du résumé |
|---|---|---|
| « Résume la conversation » | 97 sur 120 | 800 tokens |
| On ajoute « recopie mot pour mot santé, budget, dates et refus du client » | 120 sur 120 | 2 600 tokens |
| On ajoute « laisse de côté les horaires déjà remplacés et les politesses » | 120 sur 120 | 1 400 tokens |

Le résumé le plus court est le plus dangereux. La troisième part en production, après un contrôle sur des conversations qui n'ont pas servi au réglage.

Une contrainte présente dans le résumé peut encore être ignorée. Termine donc par un **test de bout en bout** : donne une information au tour 5, déclenche la compaction, puis confie à l'agent une tâche qui en dépend, comme réserver ce dîner. Compare son taux de réussite avec et sans compaction. S'il baisse avec la compaction, corrige les `instructions`, garde plus de tours récents, ou écris l'information en mémoire.

::: deep Un cas où le seuil par défaut coûte cher
Le prix de Haiku 5.5 change quand le prompt dépasse 100 000 tokens, cache compris : au-delà, chaque token de la requête coûte cinq fois plus, sortie comprise. Avec un seuil laissé à 150 000, un agent peut passer de longs moments dans la zone chère. Place alors le seuil sous cette limite, avec une marge égale à ce qu'un gros tour peut ajouter.
:::

Dans le simulateur, regarde une fenêtre se remplir sans mécanisme, avec context editing, puis avec compaction.

::: lab context
:::

## Se souvenir : memory tool

Effacer et résumer agissent **dans** une session. La suivante repart de zéro. La **memory tool** donne à Claude un dossier `/memories` qu'il peut lire et écrire d'une session à l'autre.

L'outil est exécuté **chez toi**. (Managed Agents a son propre équivalent, hébergé par Anthropic : les *memory stores*.) Tu déclares `{"type": "memory_20250818", "name": "memory"}`. Claude émet des commandes (`view`, `create`, `str_replace`, `insert`, `delete`, `rename`), et ton code les applique au stockage de ton choix. L'API ajoute d'elle-même une consigne qui demande de consulter le dossier avant de commencer.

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
note c "session du mardi, nouvelle fenêtre" plain
c -> h "view /memories"
h --> c "liste des fichiers"
c -> h "view /memories/journal.md"
h -> m "lit le journal"
m --> h "journal d'avancement"
h --> c "journal d'avancement"
note c "reprend au dernier point vérifié" ok
```

Pour une tâche qui s'étale sur plusieurs sessions, organise toi-même la mémoire. La première session crée un journal d'avancement et une liste de travaux. Chaque session commence par les lire et finit par les mettre à jour. Une ligne passe à « fait » après vérification, pas après écriture du code.

Comme ton code exécute ces commandes, la sécurité est à ta charge :

- **Isoler les tenants** (*tenant isolation*)**.** Le dossier d'un client ne doit jamais être servi à un autre. Le chemin réel vient de l'identité authentifiée, pas d'un argument choisi par le modèle.
- **Bloquer le path traversal**, un chemin qui remonte hors du dossier permis. Résous le chemin réel et refuse tout ce qui sort du dossier de ce client, comme `/memories/../../secrets.env`.
- **Se méfier du contenu.** Une instruction malveillante écrite en mémoire revient à chaque session. C'est l'empoisonnement de la mémoire (*memory poisoning*), expliqué dans [l'injection et les menaces](#/m/injection-menaces).
- **Limiter la taille et la durée de vie** des fichiers, et ne pas y stocker de secrets.

**Entretenir les faits.** Une mémoire qui ne fait que grossir finit par se contredire. Range un fait par note, avec sa date et sa source. Quand un contrat change, **remplace** la note au moment d'écrire, au lieu d'en ajouter une seconde à côté. Fixe aussi une durée de validité : passé ce délai, une note non confirmée se vérifie à la source ou se retire. Au démarrage, charge seulement un index d'une ligne par note, et laisse l'agent ouvrir celles que la tâche demande.

## Isoler : subagents

Prends une recherche dans 60 fichiers : 90 000 tokens de lectures, pour un résumé de 300 tokens. Confie-la à un **subagent** : il fait ses lectures dans sa propre fenêtre et ne renvoie que le résumé. C'est l'isolation du contexte (*context isolation*) : la fenêtre du parent reste légère. Les lectures se paient quand même, mais elles ne reviennent pas à chaque tour du parent.

Cette isolation a deux limites. En général, le subagent démarre sans rien savoir de la conversation, donc sa consigne doit être complète. (Dans Claude Code, un *fork* fait exception : il hérite de tout l'historique.) Et si le parent a besoin des détails pour bien juger, le résumé ne suffit pas. Voir [les multi-agents](#/m/multi-agents).

## Changer une consigne sans casser l'historique

Un agent tourne depuis 60 tours. L'opérateur, c'est-à-dire l'équipe qui exploite l'agent, veut ajouter une règle. Modifier le champ `system`, placé avant tous les messages, fait relire tout l'historique au prix fort. Ajoute plutôt un message `{"role": "system", "content": "..."}` à la suite (*mid-conversation system message*). Le préfixe ne bouge pas, et la consigne a l'autorité de l'opérateur, qu'un texte glissé dans un message `user` n'aurait pas.

Ce message se place en général juste après un message `user`, résultats d'outils compris, et jamais en premier. Mal placé, ou envoyé à un modèle qui ne l'accepte pas (Sonnet 5, Haiku 4.5 et Opus 4.7, par exemple), il provoque une erreur 400. Pour un rappel d'un seul tour, l'option `clear_at: "next_user_message"` (bêta) le désactive dès le message `user` suivant, même s'il ne contient qu'un résultat d'outil. Laisse-le ensuite dans l'historique : le retirer serait une retouche. Ne mets jamais le texte d'un tiers dans un message `system` : il recevrait l'autorité de l'opérateur. De même, pour ajouter ou retirer un **outil**, place un bloc `tool_addition` ou `tool_removal` (bêta) dans un message `system`, au lieu de modifier `tools`. Et si l'agent doit passer en lecture seule au tour 25, ne compte pas sur la consigne : garde `tools` identique, et **refuse l'écriture dans le harness** avec un `is_error` explicite.

### Le thinking conservé impose un historique append-only

Sur les modèles 5.5 et 5.6, et sur Fable 5.1 et 5.2, chaque bloc de thinking porte une signature liée à tout ce qui le précède : `system`, `tools` et messages. Quand tu renvoies ce bloc, l'API vérifie que ce passé n'a pas bougé. C'est le **preserved thinking**. Pense à une chaîne de commits signés : réécrire un vieux commit invalide tous les suivants.

```stack
title: Retoucher le tour 10 abîme les trente tours qui suivent
caption: Une session de 40 tours. En vert, ce qui reste valable. En rouge, ce qu'il faut relire au prix fort. Avec un ajout à la fin, seul l'ajout est à écrire dans le cache.
row "Le harness raccourcit un résultat du tour 10"
seg "Tours 1 à 9" 9 ok "intacts"
seg "Tour 10" 1 danger "raccourci"
seg "Tours 11 à 40" 30 danger "cache à réécrire, thinking invalide"
row "Le harness ajoute une consigne après le tour 40"
seg "Tours 1 à 40" 40 ok "lus depuis le cache, thinking valide"
seg "ajout" 1 code
```

Si ton harness retouche un ancien message, les modèles 5.6 et Fable 5.2 rejettent la requête par une erreur 400. Les modèles 5.5 et Fable 5.1 la rejettent aussi, ou bien l'acceptent sans rien dire, et Claude s'appuie alors sur un raisonnement périmé. L'option `prefix_mismatch_behavior: "drop_block"` (bêta) évite l'erreur : l'API retire les blocs concernés, et leur raisonnement est perdu.

Une retouche reste obligatoire dans un cas : un secret ou une donnée personnelle à supprimer. Retire alors aussi tous les blocs de thinking qui suivent, car ils peuvent répéter ce texte.

Changer de **modèle** en cours de route demande une autre précaution. Garde l'historique tel quel : l'API ignore, sans erreur, les blocs de thinking que le nouveau modèle ne sait pas lire. La méthode est dans [l'exécution durable](#/m/execution-durable).

| Ce que fait le harness | Effet sur le cache | Effet sur le thinking conservé |
|---|---|---|
| Ajouter des messages à la fin | intact | intact |
| Context editing ou compaction à seuil, par l'API | réécrit à partir du point modifié | intact |
| Compaction on demand | réécrit à partir du résumé | intact si les tours gardés, `system` et `tools` n'ont pas changé |
| Tronquer d'anciens `tool_result` **côté client** | perdu à partir de ce point | invalide à partir de ce point |
| Fenêtre glissante (garder les N derniers messages) | perdu pour les messages | invalide |
| Changer la date écrite dans le `system` | perdu à partir du `system` | invalide |

::: key
Coupe les gros résultats **avant** leur premier envoi. Après, ne retouche plus les anciens messages : laisse l'API effacer ou résumer.
:::

## Quel mécanisme pour quel problème

```flow
title: Pour un résultat ou un échange, trois questions au plus mènent au bon mécanisme
caption: Pour des définitions d'outils trop nombreuses, c'est le tool search. Pour une consigne qui change, c'est un message system ajouté à la fin.
dir: TB
node q "Ce résultat ou cet échange\nest-il déjà dans la fenêtre ?" plain
node q2 "Un filtre suffit-il\nà garder l'utile ?" plain
node b2 "Isoler\nsubagent" ok
node a2 "Réduire à la source\nfiltre, pagination, fichier" ok
node q3 "Doit-il servir\nà la session suivante ?" plain
node e2 "Écrire\nmemory tool" ok
node q4 "S'agit-il de résultats\nd'outils périmés ?" plain
node c2 "Effacer\ncontext editing" ok
node d2 "Résumer\ncompaction" ok
q -> q2 "pas encore"
q2 -> a2 "oui"
q2 -> b2 "non"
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
| Une recherche volumineuse aboutit à un résumé court | Subagent | Les détails intermédiaires |
| 300 outils sont déclarés, 5 sont utiles | Tool search | Du temps : une étape de recherche en plus |
| Une règle change en cours de route | Message `role: "system"` ajouté à la fin | Rien |
| Le même préfixe est payé plein tarif à chaque appel | [Prompt caching](#/m/prompt-caching) | Rien, mais la place reste occupée |

Ces mécanismes se combinent. Un agent qui tourne des heures peut réunir des outils aux résultats limités, un seuil d'effacement haut, un seuil de compaction plus haut encore, et une mémoire pour ce qui doit survivre au résumé.

### L'effort agit aussi sur le contexte

Un `effort` élevé produit plus de thinking et plus de tool calls, donc une fenêtre qui se remplit plus vite. Pour un agent long, règle l'effort d'après la difficulté des tours : par exemple bas pour lire et trier, plus haut pour planifier ou trancher. Mesure sur tes evals où la qualité décroche. Changer l'effort de la requête en pleine session peut invalider le cache des messages. Les modèles récents, dont Opus 5.6, acceptent un effort **par message** (*per-message effort*, bêta), qui laisse le préfixe intact. Voir [le modèle et l'effort](#/m/choix-modele-effort).

::: case L'agent d'astreinte qui oublie la consigne
**Situation.** Un agent enquête sur des incidents de production. Au début, l'opérateur écrit : « Ne redémarre aucun service sans accord. » Les sessions font 80 tours, avec des lectures de logs de 15 000 tokens. Vers le tour 50, l'agent relance des requêtes déjà faites. Une fois, il a redémarré un service sans demander. La fenêtre, d'un million de tokens, est remplie à 60 %, et 93 % des tokens d'entrée sont lus depuis le cache.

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
- **« Charger les définitions à la demande »** quand ce sont les résultats d'outils qui remplissent la fenêtre. Repère d'abord ce qui prend le plus de place.
- **« Retirer un outil de `tools` au tour 30 »** casse le cache. Le refus dans le harness donne la garantie sans ce coût.

## Fiche de révision

| À savoir | Valeur ou règle |
|---|---|
| Entrée plus grande que la fenêtre | Erreur 400 (`prompt is too long`). Trop d'octets : erreur 413 (`request_too_large`) |
| Limite atteinte en générant | `stop_reason: "model_context_window_exceeded"` |
| Entrée cumulée d'une boucle | Croît à peu près comme le carré du nombre de tours |
| Mesurer avec `count_tokens` | Retire un bloc à la fois, réduis le plus lourd, rejoue l'eval |
| Context editing | Efface côté serveur selon une règle, sans résumer. Règle un seuil haut et de gros lots, et protège avec `exclude_tools` ce qui servira encore |
| Compaction | Premier choix de la documentation pour une conversation longue. Les détails absents du résumé sont perdus |
| Compaction on demand ou à seuil | À la demande, tu choisis le moment. À seuil, un paramètre suffit, mais une requête attend le résumé, et tu renvoies `response.content` complet |
| Seuil de compaction | Règle prudente : au plus fenêtre − `max_tokens` − plus gros résultat d'outil − marge, et souvent bien moins |
| `instructions` de compaction | Remplacent le prompt de résumé par défaut. Ne perds d'abord aucune contrainte, puis raccourcis. Teste avec une tâche qui dépend d'une vieille information |
| Memory tool | Garde des fichiers d'une session à l'autre dans `/memories`. C'est ton code qui l'exécute. Date chaque fait, et remplace l'ancienne note au moment d'écrire |
| Nouvelle consigne | Ajoute un message `role: "system"` à la fin, juste après un message `user`. Mal placé, ou sur un modèle qui ne l'accepte pas : erreur 400 |
| Preserved thinking (modèles 5.5 et 5.6, Fable 5.1 et 5.2) | Le passé (`system`, `tools`, messages) ne change plus, sinon erreur 400 ou raisonnement périmé |
| Effacement et compaction par l'API | Ne comptent pas comme une retouche du passé. Avec la forme on demand, renvoie les tours gardés sans changement, avec les mêmes `system` et `tools` |

**Le réflexe** : un résultat trop gros se réduit à la source, un résultat périmé s'efface, une conversation trop longue se résume, et ce qui doit servir demain s'écrit en mémoire.
