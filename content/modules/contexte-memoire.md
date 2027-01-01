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
- Dans une boucle d'agent, Claude relit toute la conversation à chaque **tour** (*turn*), c'est-à-dire ici à chaque appel au modèle. Si chaque tour ajoute le même nombre de tokens, le total envoyé (l'**entrée cumulée**) croît à peu près comme le **carré** du nombre de tours : deux fois plus de tours, presque quatre fois plus de tokens.
- Quatre gestes allègent la fenêtre. Avant l'entrée d'un contenu : **réduire à la source** (filtrer) ou **isoler** (faire lire un subagent). Après : **résumer** les vieux tours (compaction, premier choix pour une conversation longue) ou **effacer** de vieux résultats d'outils (context editing). La **memory tool** répond à un autre besoin : garder un fait d'une session à l'autre.
- Traite l'historique comme **append-only** (ajout seul) : tu ajoutes à la fin et tu ne réécris rien. Sinon, tu perds le cache et, sur les modèles récents, le raisonnement que Claude avait conservé.

## Ce qui remplit la fenêtre

Un agent de support démarre avec 10 000 tokens. Au tour 40, il en porte 127 000, et ses réponses deviennent vagues. Personne n'a écrit 117 000 tokens de consignes : ce sont surtout des résultats d'outils, empilés un par un.

```stack
title: Ce sont les résultats d'outils qui remplissent la fenêtre
caption: Chiffres d'illustration, en milliers de tokens. La barre entière est une fenêtre de 200 000 tokens. « Fixe » : définitions d'outils et system prompt.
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

Trois points à connaître :

- **Le thinking compte.** Sur les modèles récents (Opus depuis 4.5, Sonnet depuis 4.6, Haiku 5.5, les modèles Fable), les blocs de thinking des tours passés restent par défaut dans le contexte. Tu les as payés en sortie, et tu les paies de nouveau en entrée à chaque tour.
- **Le cache ne libère rien.** Un préfixe (le début du prompt) lu depuis le cache occupe la même place. [Le prompt caching](#/m/prompt-caching) change le prix, pas la taille.
- **Le dépassement se manifeste de deux façons.** Si l'entrée seule dépasse la fenêtre, l'API répond une erreur 400 (`prompt is too long`). Si l'entrée tient mais que la génération atteint la limite, la réponse s'arrête, depuis Claude 4.5, avec `stop_reason: "model_context_window_exceeded"`. Dans les deux cas, allège la conversation : renvoyer la même requête ne règle rien. L'erreur 413 (`request_too_large`) est différente : la requête pèse trop d'octets.

La plupart des modèles actuels ont une fenêtre d'un million de tokens. Haiku 4.5 et Opus 4.5, plus anciens, en ont 200 000.

### Pourquoi la qualité baisse avant la limite

L'attention du modèle se répartit sur tous les tokens présents. Une consigne donnée au tour 3 pèse moins quand 100 000 tokens de logs la suivent : c'est le context rot. Trois signes peuvent le révéler dans les traces : l'agent relance une recherche déjà faite, oublie une contrainte du début, ou s'appuie sur un résultat périmé.

::: key
La question utile n'est pas « est-ce que ça tient ? » mais « quel est le plus petit ensemble de tokens qui permet de bien décider au prochain tour ? ».
:::

## Le budget : tokens fois volume

Reprends cette boucle de 40 tours, avec 3 000 tokens ajoutés à chaque fois. Le premier tour envoie 10 000 tokens, le deuxième 13 000, et le dernier 10 000 + 39 × 3 000 = 127 000. L'**entrée cumulée** est la somme des 40 envois : 40 fois 10 000, plus 3 000 fois (0 + 1 + ... + 39), soit 400 000 + 2 340 000 = **2 740 000 tokens**.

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

Multiplie ensuite par le nombre de tâches : 5 000 tâches comme celle de la première barre font 13,7 milliards de tokens d'entrée.

Le cache baisse le prix de ces tokens, pas leur nombre. Sur cette boucle, chacun des 127 000 tokens finaux n'est nouveau qu'une fois. Les 2 613 000 autres sont des relectures : elles se font depuis le cache, s'il est activé et n'a pas expiré. Une coupe qui oblige à le réécrire peut coûter plus qu'elle n'économise. Voir [le coût d'une flotte](#/m/cout).

## Réduire à la source

Le token le moins cher est celui qui n'entre jamais. Un outil qui renvoie 50 champs quand l'agent en lit 4 est la première chose à corriger. Un `kubectl get -o yaml` de 8 000 tokens, lu au tour 3, est relu à tous les tours suivants.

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
- **Grand catalogue d'outils.** Trois cents définitions pèsent des dizaines de milliers de tokens à chaque tour, et Claude choisit moins bien au-delà de 30 à 50 outils. Avec le **tool search**, tu ajoutes un outil de recherche et tu marques les outils rares `defer_loading: true`. Leur définition reste hors du contexte jusqu'à ce que Claude les cherche. Elle s'ajoute alors à la suite des messages, donc le cache reste valable. La documentation conseille le tool search à partir de 10 outils ou de 10 000 tokens de définitions. Voir [la découverte progressive](#/m/decouverte-progressive).

### Mesurer avant de couper

L'appel d'API `count_tokens` donne la taille d'une requête sans l'envoyer au modèle. Il est gratuit, a ses propres rate limits et rend une **estimation** proche. Quatre étapes :

1. **Compter** la requête entière, puis retirer un bloc à la fois et recompter. La différence est le poids du bloc.
2. **Multiplier** chaque poids par le nombre d'appels qui le portent.
3. **Réduire un seul poste**, le plus lourd.
4. **Rejouer l'eval** (tes tests de qualité) et recompter. Une coupe n'est une économie que si la qualité tient.

| Requête comptée (exemple) | Total compté | Poids du bloc qu'on vient de retirer |
|---|---|---|
| Requête entière | 46 000 | rien n'est encore retiré |
| Sans l'historique | 32 000 | l'historique pèse 14 000 |
| Sans l'historique ni les documents | 8 000 | **les documents pèsent 24 000** |
| Sans l'historique, les documents ni les outils | 2 000 | les outils pèsent 6 000 |

À 200 000 appels par mois, les documents pèsent 4,8 milliards de tokens. L'équipe passe donc de 24 à 8 extraits de documents, de 1 000 tokens chacun, et garde ce réglage seulement si l'eval ne baisse pas.

`count_tokens` refuse une requête qui contient le MCP connector ou un server tool (un outil exécuté par Anthropic, comme la recherche web), sauf exception. Dans ce cas, envoie une vraie requête et lis le champ `usage` de la réponse.

## Effacer ou résumer : ce qui reste dans la fenêtre

Quand le contenu est déjà entré, le context editing l'efface selon une règle, et la compaction le résume. Voici ce que chacun laisse de la fenêtre du tour 40.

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
- `clear_thinking_20251015` retire les anciens blocs de thinking. Si tu utilises les deux stratégies, place celle-ci en premier dans `edits`.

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

Sans réglage, l'effacement commence à 100 000 tokens d'entrée et garde les résultats des 3 derniers tool calls. Chaque effacement change le contenu au milieu de l'historique, donc invalide le cache à partir de ce point. Efface donc **rarement et beaucoup** : `clear_at_least` fixe le minimum à libérer, et l'API n'efface rien si elle ne peut pas l'atteindre. Si l'agent a encore besoin de certains résultats, protège-les avec `exclude_tools`, ou fais-lui noter l'essentiel avec la memory tool.

::: trap Le context editing n'est pas d'abord un outil d'économie
Il sert surtout à garder un contexte propre. Dans un test publié par Anthropic, sur un modèle antérieur, il a augmenté de 73 % le coût d'une session courte et n'a rien changé sur une longue, où la compaction a économisé 32 %. Si l'énoncé parle seulement de facture, regarde d'abord le cache et la taille des résultats.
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
| Peut garder les derniers tours mot pour mot | Oui, avec leur thinking | Oui, avec une pause après le résumé (`pause_after_compaction`), mais sur les modèles récents leur thinking est perdu |
| Peut tourner en arrière-plan | Oui | Non : la requête qui franchit le seuil attend le résumé |
| À choisir quand | Tu veux choisir le moment, ne pas faire attendre l'utilisateur, ou garder le raisonnement récent | Tu veux ajouter un seul paramètre, sans code de plus |

La documentation recommande la forme on demand là où elle est disponible. Une même requête ne peut pas porter `compaction` et `context_management` : celle qui demande le résumé n'active donc pas le context editing. Si tu gardes des tours après le résumé, renvoie-les sans aucun changement, avec les mêmes `system` et `tools`. Sinon, l'API peut refuser leur thinking (voir plus loin le thinking conservé).

```seq
title: En arrière-plan, personne n'attend que le résumé soit écrit
caption: Compaction on demand. Ton harness est ton code autour du modèle. Le bloc compaction est le résumé des tours 1 à 30, signé par l'API. Il arrive après la réponse du tour 31, sans la retarder.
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

1. **Garder seulement le texte de la réponse.** Avec la forme à seuil, le résumé est un bloc `compaction` dans `response.content`. Si tu n'ajoutes que le texte à l'historique, le résumé disparaît. Ajoute donc `response.content` en entier.
2. **Écrire des `instructions` trop courtes.** Ce paramètre contient tes consignes de résumé, et elles **remplacent** celles d'Anthropic. Liste ce qui doit survivre : objectif, décisions prises, fichiers modifiés, contraintes, prochaines étapes. Ajoute « n'appelle aucun outil » : si Claude appelle un outil au lieu d'écrire, tu n'as pas de résumé.
3. **Oublier les consignes données en route.** Un message `role: "system"` envoyé au tour 12 cesse de s'appliquer si la compaction on demand résume ce tour. Renvoie-le juste après le prochain message `user`.
4. **Compter sur une image ou un document résumé.** Le résumé est du texte. Les images et les fichiers des tours remplacés ont disparu : renvoie ceux qui servent encore.
5. **Fixer un `max_tokens` trop bas.** Il plafonne aussi le résumé, et un résumé manqué n'affiche aucune erreur. Avec la forme on demand, la réponse a le code 200, mais elle est vide : vérifie que `stop_reason` vaut `"compaction"` avant de remplacer l'historique. Avec la forme à seuil, le bloc `compaction` arrive avec un `content` nul : garde alors les messages d'origine. Sur Opus 5.6, prévois au moins 16 000 tokens, et au moins 64 000 à l'effort `xhigh` ou `max`.

Le résumé est une génération facturée. Les champs `input_tokens` et `output_tokens` de `usage` ne la comptent pas : pour suivre le coût, additionne toutes les entrées de `usage.iterations`.

### Où placer le seuil

La documentation ne donne pas de formule. Voici une règle prudente, qui garde de la place pour ce qui peut arriver avant la prochaine compaction :

```text
seuil au plus = fenêtre - max_tokens - plus gros résultat d'outil - marge
              = 1 000 000 - 16 000 - 30 000 - 10 000
              = 944 000
```

La marge couvre au moins la longueur du résumé. Ce calcul donne un **maximum** : le context rot et le prix conseillent souvent bien moins. Si le résumé s'écrit en arrière-plan, retire aussi la place des tours qui arrivent pendant ce temps. Avec la forme on demand, la conversation à résumer doit elle-même tenir dans la fenêtre.

À l'inverse, un seuil trop bas multiplie les résumés. Or, pour chacun, Claude relit toute la conversation, puis écrit le résumé au prix de la sortie.

### Le prompt de résumé se teste

Un mauvais résumé ne déclenche aucune erreur : l'agent continue, avec une contrainte en moins. Teste tes `instructions` comme n'importe quel prompt, sur de **vraies conversations longues**. Dans chacune, relève à la main ce qui doit survivre. Fais résumer, puis compte ce qui manque.

Corrige ensuite les `instructions` dans cet ordre :

1. **Ne rien perdre.** Complète-les jusqu'à ce que chaque contrainte survive, même si le résumé est trop long. Une contrainte perdue ne revient pas.
2. **Raccourcir.** Retire alors le superflu, et recompte les contraintes après chaque coupe.

Prends l'agent d'une agence de voyages. Au tour 4, une cliente signale une allergie aux crustacés. Au tour 70, après une compaction, l'agent lui réserve un plateau de fruits de mer. L'équipe relève 120 contraintes dans 30 conversations réelles (chiffres d'exemple).

| Version des `instructions` | Contraintes gardées | Longueur moyenne du résumé |
|---|---|---|
| « Résume la conversation » | 97 sur 120 | 800 tokens |
| On ajoute « recopie mot pour mot santé, budget, dates et refus du client » | 120 sur 120 | 2 600 tokens |
| On ajoute « laisse de côté les horaires déjà remplacés et les politesses » | 120 sur 120 | 1 400 tokens |

Le résumé le plus court est ici le plus dangereux. La troisième version part en production, après un contrôle sur des conversations qui n'ont pas servi au réglage.

L'agent peut encore ignorer une contrainte présente dans le résumé. Termine par un **test de bout en bout**. Donne une information au tour 5, déclenche la compaction, puis confie à l'agent une tâche qui en dépend, comme réserver ce dîner. Compare son taux de réussite avec et sans compaction. S'il baisse avec la compaction, corrige les `instructions`, garde plus de tours récents, ou écris l'information en mémoire.

::: deep Un cas où le seuil par défaut coûte cher
Le prix de Haiku 5.5 change quand le prompt dépasse 100 000 tokens, ceux du cache compris. Au-delà, tous les tokens de la requête coûtent cinq fois plus, en entrée comme en sortie. Avec un seuil laissé à 150 000, un agent peut y rester longtemps. Place alors le seuil sous cette limite, avec une marge égale à ce qu'un gros tour peut ajouter.
:::

Dans le simulateur, regarde une fenêtre se remplir sans mécanisme, avec context editing, puis avec compaction.

::: lab context
:::

## Se souvenir : memory tool

Effacer et résumer agissent **dans** une session. La suivante repart de zéro. La **memory tool** donne à Claude un dossier `/memories` qu'il peut lire et écrire d'une session à l'autre.

L'outil est exécuté **chez toi**. (Managed Agents, les agents hébergés par Anthropic, a son propre équivalent : les *memory stores*.) Tu déclares `{"type": "memory_20250818", "name": "memory"}`. Claude émet des commandes (`view`, `create`, `str_replace`, `insert`, `delete`, `rename`), et ton code les applique au stockage de ton choix. L'API ajoute d'elle-même une consigne qui demande de consulter le dossier avant de commencer.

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

Pour une tâche qui s'étale sur plusieurs sessions, organise toi-même la mémoire. La première session crée un journal d'avancement et une liste de travaux. Chaque session commence par les lire et finit par les mettre à jour. Un travail passe à « fait » une fois vérifié, pas une fois le code écrit.

Comme ton code exécute ces commandes, la sécurité est à ta charge :

- **Isoler les tenants** (*tenant isolation*)**.** Ne sers jamais le dossier d'un client à un autre. Ton code déduit le dossier de l'identité authentifiée, pas d'un argument choisi par le modèle.
- **Bloquer le path traversal**, un chemin qui remonte hors du dossier permis, comme `/memories/../../secrets.env`. Calcule le chemin réel, et refuse tout ce qui sort du dossier de ce client.
- **Se méfier du contenu.** Une instruction malveillante écrite en mémoire revient à chaque session. C'est l'empoisonnement de la mémoire (*memory poisoning*), expliqué dans [l'injection et les menaces](#/m/injection-menaces).
- **Limiter la taille et la durée de vie** des fichiers, et ne pas y stocker de secrets.

**Entretenir les faits.** Une mémoire qui ne fait que grossir finit par se contredire. Range un fait par note, avec sa date et sa source. Quand un contrat change, **remplace** la note au moment d'écrire, au lieu d'en ajouter une seconde à côté. Fixe aussi une durée de validité. Passé ce délai, vérifie la note à la source, ou retire-la. Au démarrage, charge seulement un index d'une ligne par note, et laisse l'agent ouvrir celles que la tâche demande.

## Isoler : subagents

Prends une recherche dans 60 fichiers : 90 000 tokens de lectures, pour un résumé de 300 tokens. Confie-la à un **subagent** : il fait ses lectures dans sa propre fenêtre et ne renvoie que le résumé. C'est l'isolation du contexte (*context isolation*) : la fenêtre du parent reste légère. Les lectures se paient quand même, mais elles ne reviennent pas à chaque tour du parent.

Cette isolation a deux limites. En général, le subagent démarre sans rien savoir de la conversation, donc sa consigne doit être complète. (Dans Claude Code, un *fork* fait exception : il hérite de tout l'historique.) Ensuite, si le parent a besoin des détails pour bien juger, le résumé ne suffit pas. Voir [les multi-agents](#/m/multi-agents).

## Changer une consigne sans casser l'historique

Un agent tourne depuis 60 tours. L'opérateur, c'est-à-dire l'équipe qui exploite l'agent, veut ajouter une règle. Modifier le champ `system`, placé avant tous les messages, fait perdre leur cache : tout l'historique se relit au prix fort. Ajoute plutôt un message `{"role": "system", "content": "..."}` à la suite (*mid-conversation system message*). Le préfixe ne bouge pas, et la consigne a l'autorité de l'opérateur, qu'un texte glissé dans un message `user` n'aurait pas.

Ce message se place en général juste après un message `user`, résultats d'outils compris, et jamais en premier. Mal placé, ou envoyé à un modèle qui ne l'accepte pas (Sonnet 5, Haiku 4.5 et Opus 4.7, par exemple), il provoque une erreur 400. Quatre cas méritent une précaution :

- **Le texte d'un tiers.** Ne le mets jamais dans un message `system` : il recevrait l'autorité de l'opérateur.
- **Un rappel d'un seul tour.** Ajoute l'option `clear_at: "next_user_message"` (bêta) : Claude cesse de lire le rappel dès le message `user` suivant, même si ce message ne contient qu'un résultat d'outil. Laisse le rappel dans l'historique, car le retirer serait une retouche.
- **Un outil à ajouter ou à retirer.** Sur un modèle récent, place un bloc `tool_addition` ou `tool_removal` (bêta) dans un message `system`, au lieu de modifier `tools`.
- **Une interdiction.** Si l'agent doit passer en lecture seule au tour 25, ne compte pas sur la consigne. Garde `tools` identique, et **refuse l'écriture dans le harness**, avec un message d'erreur `is_error`.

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

Supprimer un secret ou une donnée personnelle reste une bonne raison de retoucher. Retire alors aussi tous les blocs de thinking qui suivent, car ils peuvent répéter ce texte.

Si tu changes de **modèle** en cours de route, garde l'historique tel quel : l'API ignore, sans erreur, les blocs de thinking que le nouveau modèle ne sait pas lire. La méthode est dans [l'exécution durable](#/m/execution-durable).

| Ce qui change dans la conversation | Effet sur le cache | Effet sur le thinking conservé |
|---|---|---|
| Des messages sont ajoutés à la fin | intact | reste valide |
| L'API efface (context editing) ou résume (compaction à seuil) | à réécrire à partir du point modifié | celui qui reste dans la fenêtre est valide |
| Ton code demande un résumé (compaction on demand) | à réécrire à partir du résumé | valide si les tours gardés, `system` et `tools` n'ont pas changé |
| **Ton code** raccourcit d'anciens `tool_result` | perdu à partir de ce point | invalide à partir de ce point |
| Ton code ne garde que les N derniers messages (fenêtre glissante) | perdu pour les messages | invalide |
| Ton code change la date écrite dans `system` | perdu à partir de `system` | invalide |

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
| Un outil renvoie 40 000 tokens | Filtre, pagination, ou fichier lu avec l'exécution de code | Rien, si l'agent peut demander la suite |
| Les vieux résultats d'outils sont périmés, les décisions restent utiles | Context editing | Le contenu effacé, récupérable par un nouvel appel |
| La session doit durer au-delà de la fenêtre | Compaction | Les détails absents du résumé |
| Un fait doit survivre à la session | Memory tool | Rien, mais tu gères le stockage et la sécurité |
| Une recherche volumineuse aboutit à un résumé court | Subagent | Les détails intermédiaires |
| 300 outils sont déclarés, 5 sont utiles | Tool search | Un peu de temps, pour l'étape de recherche |
| Une règle change en cours de route | Message `role: "system"` ajouté à la fin | Rien |
| Le même préfixe est payé plein tarif à chaque appel | [Prompt caching](#/m/prompt-caching) | Rien, mais la place reste occupée |

Ces mécanismes se combinent. Un agent qui tourne des heures peut limiter ses résultats d'outils, effacer à un seuil haut, résumer à un seuil plus haut encore, et noter en mémoire ce qui doit survivre.

### L'effort agit aussi sur le contexte

Un `effort` élevé produit plus de thinking et plus de tool calls, donc une fenêtre qui se remplit plus vite. Pour un agent long, règle l'effort d'après la difficulté des tours : par exemple bas pour lire et trier, plus haut pour planifier ou trancher. Mesure sur tes evals où la qualité décroche. Changer l'effort de la requête en pleine session peut invalider le cache des messages. Les modèles récents, dont Opus 5.6, acceptent un effort **par message** (*per-message effort*, bêta), qui laisse le préfixe intact. Voir [le modèle et l'effort](#/m/choix-modele-effort).

::: case L'agent d'astreinte qui oublie la consigne
**Situation.** Un agent enquête sur des incidents de production. Au début, l'opérateur écrit : « Ne redémarre aucun service sans accord. » Les sessions font 80 tours, avec des lectures de logs de 15 000 tokens. Vers le tour 50, l'agent relance des requêtes déjà faites. Une fois, il a redémarré un service sans demander. La fenêtre d'un million de tokens est remplie à 60 %. Le cache fournit 93 % des tokens d'entrée.

**Ce qu'on élimine.** La limite de la fenêtre n'est pas atteinte, donc un modèle avec plus de place ne règle rien. Le cache fonctionne bien. L'effort suffit, car l'agent a bien raisonné pendant 40 tours.

**Le diagnostic.** C'est du context rot : des centaines de milliers de tokens de logs périmés noient une consigne du début.

**Décision.**
1. L'outil de logs prend un filtre et une plage horaire, et renvoie 200 lignes au plus en indiquant le total.
2. Le context editing efface les vieux résultats de cet outil, avec un seuil haut et un `clear_at_least` élevé, pour que les réécritures de cache restent rares.
3. L'agent note ses hypothèses éliminées dans un journal en mémoire.
4. Le redémarrage passe par un outil que le harness bloque sans approbation humaine.

**Ce qu'on n'a pas fait.** Garder les 20 derniers messages aurait effacé la consigne elle-même et invalidé le thinking conservé. Répéter la règle à chaque tour aurait traité le symptôme. Aucune de ces deux options n'aurait **garanti** l'absence de redémarrage : seul le blocage par le harness le fait.
:::

## Pièges d'examen

- **« Prendre un modèle avec une plus grande fenêtre »** quand la qualité baisse bien avant la limite. Le problème est le bruit, pas la place.
- **« Utiliser la compaction pour retenir une préférence entre deux sessions »** : un résumé reste dans sa conversation. C'est le rôle de la memory tool.
- **« Compacter »** quand un détail exact sert encore plus tard, comme un numéro de contrat : le résumé peut le perdre. Écris-le en mémoire.
- **« Répéter la consigne critique dans le prompt »** quand elle se perd : nettoie le contexte, et fais bloquer l'action par ton code.
- **« Charger les définitions à la demande »** quand ce sont les résultats d'outils qui remplissent la fenêtre. Repère d'abord ce qui prend la place.
- **« Retirer un outil de `tools` au tour 30 »** casse le cache. Le refus dans le harness donne la garantie sans ce coût.

## Fiche de révision

| À savoir | Valeur ou règle |
|---|---|
| Entrée plus grande que la fenêtre | L'API répond 400 (`prompt is too long`). Si la requête pèse trop d'octets, c'est 413 (`request_too_large`) |
| Limite atteinte en générant | La réponse s'arrête avec `stop_reason: "model_context_window_exceeded"`. Allège la conversation |
| Entrée cumulée d'une boucle | Elle croît à peu près comme le carré du nombre de tours : deux fois plus de tours, presque quatre fois plus de tokens |
| Mesurer avec `count_tokens` | Retire un bloc à la fois et recompte. Réduis le plus lourd, puis rejoue l'eval |
| Context editing | L'API efface de vieux résultats d'outils, sans résumer. Choisis un seuil haut et de gros lots. Protège avec `exclude_tools` ce qui servira encore |
| Compaction | Un résumé remplace les vieux tours. Premier choix pour une conversation longue, mais les détails absents du résumé sont perdus |
| Compaction on demand ou à seuil | On demand, tu choisis le moment. À seuil, un paramètre suffit, mais une requête attend le résumé, et tu dois renvoyer `response.content` complet |
| Seuil de compaction | Au plus : fenêtre − `max_tokens` − plus gros résultat d'outil − marge. Vise souvent bien moins |
| `instructions` de compaction | Elles remplacent les consignes de résumé par défaut. Vérifie d'abord qu'aucune contrainte ne se perd, puis raccourcis. Teste avec une tâche qui dépend d'une vieille information |
| Memory tool | Claude garde des fichiers dans `/memories` d'une session à l'autre, et ton code exécute l'outil. Date chaque fait, et remplace l'ancienne note |
| Nouvelle consigne en route | Ajoute un message `role: "system"` à la fin, juste après un message `user`. Mal placé, ou refusé par le modèle, il donne une erreur 400 |
| Preserved thinking (modèles 5.5 et 5.6, Fable 5.1 et 5.2) | L'API vérifie que le passé n'a pas bougé. Si tu retouches `system`, `tools` ou un ancien message : erreur 400 ou raisonnement périmé |
| Effacement et compaction faits par l'API | Le thinking conservé reste valable. Avec la forme on demand, renvoie les tours gardés sans changement, avec les mêmes `system` et `tools` |

**Le réflexe** : un résultat trop gros se réduit à la source, un résultat périmé s'efface, une conversation trop longue se résume, et ce qui doit servir demain s'écrit en mémoire.
