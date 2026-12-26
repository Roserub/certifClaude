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

- La fenêtre de contexte contient **tout** : outils, system prompt, messages, résultats d'outils, images, thinking et la réponse en cours.
- Plus elle se remplit, plus la précision baisse. C'est le **context rot**. Avoir de la place ne veut pas dire qu'il faut l'occuper.
- Dans une boucle d'agent, tu renvoies tout à chaque tour. Les tokens cumulés croissent à peu près comme le **carré** du nombre de tours.
- Quatre gestes, dans cet ordre : **réduire à la source**, **isoler** dans un sous-agent, **effacer** (context editing), **résumer** (compaction). La **memory tool** sert à autre chose : survivre à la session.
- L'historique est **append-only** : on ajoute à la fin, on ne réécrit rien. Sinon tu perds le cache, et le raisonnement conservé avec.

## Ce qui remplit la fenêtre

Un agent de support démarre avec 10 000 tokens. Au tour 40, il en porte 127 000, et sa réponse devient vague. Personne n'a écrit 117 000 tokens de consignes. Ce sont les résultats d'outils, empilés un par un et jamais relus.

```stack
title: Ce sont les résultats d'outils qui remplissent la fenêtre
caption: Chiffres d'illustration, en milliers de tokens. La barre entière vaut 200, la fenêtre des modèles les plus anciens. Avec un million, la même session en occuperait 13 %. « Fixe » : définitions d'outils et system prompt. Le 5 du tour 2 : les premiers échanges.
row "Tour 2 : 13 000 tokens"
seg "8" 8 claude "fixe"
seg "5" 5 code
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

Trois précisions souvent mal connues :

- **Le thinking compte.** Sur les modèles récents (Opus depuis 4.5, Sonnet depuis 4.6, Haiku 5.5, les Fable), les blocs de thinking des tours passés restent dans le contexte. Tu les as payés en sortie, tu les repaies ensuite en entrée.
- **Le cache ne libère rien.** Un préfixe lu depuis le cache occupe la même place. [Le prompt caching](#/m/prompt-caching) change le prix, pas la taille.
- **Le dépassement se manifeste de deux façons.** Si l'entrée seule est trop grande, l'API répond une erreur 400. Si l'entrée tient mais que la génération atteint la limite, la réponse s'arrête avec `stop_reason: "model_context_window_exceeded"`. Aucun des deux ne se résout par une nouvelle tentative identique.

La plupart des modèles actuels ont une fenêtre d'un million de tokens. Les plus anciens, comme Haiku 4.5, en ont 200 000.

### Pourquoi la qualité baisse avant la limite

L'attention du modèle se répartit sur tous les tokens présents. Une consigne donnée au tour 3 pèse moins quand 100 000 tokens de logs la suivent. C'est le **context rot**. Trois signes dans les traces : l'agent relance une recherche déjà faite, oublie une contrainte du début, ou s'appuie sur un résultat périmé alors qu'un plus récent existe.

::: key
La question utile n'est pas « est-ce que ça tient ? » mais « quel est le plus petit ensemble de tokens qui permet de bien décider au prochain tour ? ».
:::

## Le budget : tokens fois volume

Prends la boucle précédente : 10 000 tokens au départ, 3 000 ajoutés par tour, 40 tours. La taille finale est de 127 000. Le total **envoyé** est la somme de tous les tours : 40 fois 10 000, plus 3 000 fois (0 + 1 + ... + 39), soit 400 000 + 2 340 000 = **2 740 000 tokens**.

```stack
title: Moins par tour ou moins de tours, voilà ce qui réduit l'entrée cumulée
caption: Tokens d'entrée envoyés sur toute la tâche, avec 10 000 tokens au départ.
row "40 tours, 3 000 tokens ajoutés par tour : 2,74 millions"
seg "Entrée cumulée" 2740 danger "taille finale : 127 000"
row "System prompt réduit de 500 tokens : 2,72 millions"
seg "Entrée cumulée" 2720 danger "taille finale : 126 500"
seg "" 20 plain
row "40 tours, 1 000 tokens ajoutés par tour : 1,18 million"
seg "Entrée cumulée" 1180 ok "taille finale : 49 000"
seg "évité" 1560 plain
row "20 tours, 3 000 tokens ajoutés par tour : 0,77 million"
seg "Entrée cumulée" 770 ok "taille finale : 67 000"
seg "évité" 1970 plain
```

Multiplie ensuite par le volume d'appels. À 5 000 tâches par jour, la première barre fait 13,7 milliards de tokens d'entrée quotidiens. C'est ce produit, et pas la taille d'un prompt isolé, que tu compares au budget.

Le cache ne réduit pas ces tokens, il les facture beaucoup moins cher. Sur cette boucle, 2 613 000 des 2 740 000 tokens sont de l'historique déjà vu, donc lisibles depuis le cache. D'où la règle : une économie de contexte qui casse le cache peut coûter plus cher que ce qu'elle économise. Le modèle de coût complet est dans [le coût d'une flotte](#/m/cout).

## Réduire à la source

Le token le moins cher est celui qui n'entre jamais. Un outil qui renvoie 50 champs quand l'agent en lit 3 est la première chose à corriger.

- **Outils étroits.** `get_order_status(id)` au lieu de `get_all_orders()`. Ajoute `limit`, `fields`, une plage de dates, une pagination.
- **Limite posée dans ton code.** Tronque le résultat avant de le renvoyer, et dis-le : « 40 lignes sur 3 200, affine le filtre ou demande la page suivante ». Une coupe silencieuse fait croire à l'agent qu'il a tout vu.
- **Fichier plutôt que texte.** Un CSV de 1 800 lignes collé dans le prompt pèse des dizaines de milliers de tokens à chaque tour. Monté dans une sandbox avec l'exécution de code, seul le résultat du calcul entre dans le contexte.
- **Programmatic tool calling.** Claude écrit un script qui enchaîne les appels. Les résultats intermédiaires restent dans le script.
- **Grand catalogue d'outils.** Trois cents définitions pèsent des dizaines de milliers de tokens, à chaque tour, et l'agent choisit moins bien. Avec le **tool search**, tu marques les outils rares `defer_loading: true` : leur définition reste hors du contexte, Claude cherche par mot-clé et charge les deux ou trois utiles. Ce chargement s'ajoute à la fin, donc le cache tient. Compte environ 10 000 tokens de définitions avant que la recherche se rembourse. Le détail est dans [la découverte progressive](#/m/decouverte-progressive).

## Effacer ou résumer : ce qui reste dans la fenêtre

Quand le contenu est déjà entré, deux mécanismes le réduisent. L'un efface par règle, l'autre résume. Prends la fenêtre du tour 40 et regarde ce que chacun laisse.

```stack
title: Effacer garde le raisonnement mot pour mot, résumer libère davantage
caption: Chiffres d'illustration, à partir de 127 000 tokens. « Récents » : les derniers tours, gardés tels quels.
row "Avant"
seg "Fixe" 8 claude
seg "Résultats d'outils" 88 danger
seg "Thinking et textes" 31 code
row "Context editing : les vieux résultats sont effacés"
seg "Fixe" 8 claude
seg "Récents" 13 danger
seg "Thinking et textes" 31 code
seg "libéré" 75 plain
row "Compaction : les vieux tours deviennent un résumé"
seg "Fixe" 8 claude
seg "Résumé" 12 ok
seg "Récents" 14 code
seg "libéré" 93 plain
```

## Effacer : context editing

Le **context editing** (bêta) est appliqué **par l'API**, côté serveur, avant que le prompt n'atteigne Claude. Ton application continue d'envoyer l'historique complet, et rien n'est résumé. Deux stratégies :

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

Sans réglage, l'effacement commence à 100 000 tokens d'entrée et garde les 3 derniers appels d'outils. `clear_at_least` mérite l'attention. Chaque effacement change le contenu au milieu de l'historique, donc invalide le cache à partir de ce point. Effacer 2 000 tokens à chaque tour revient à réécrire le cache à chaque tour. Efface **rarement et beaucoup**. Et protège avec `exclude_tools` les résultats dont l'agent aura encore besoin : certains modèles ne sont pas prévenus avant l'effacement.

::: trap Le context editing n'est pas un outil d'économie
Son but est de faire de la place et de garder le contexte propre. Dans les mesures publiées par Anthropic, l'activer sur une session courte a nettement augmenté le coût, à cause des réécritures de cache. Si l'énoncé parle seulement de facture, regarde d'abord le cache et la taille des résultats.
:::

## Résumer : compaction

La **compaction** (bêta) remplace les tours anciens par un résumé que Claude écrit côté serveur. La conversation peut alors dépasser la limite de la fenêtre. Tu perds les détails que le résumé n'a pas gardés.

Il existe deux formes :

| | Compaction **on demand** | Compaction **à un seuil de tokens** |
|---|---|---|
| Qui décide du moment | Toi, avec une requête dédiée | L'API, quand l'entrée atteint le seuil (150 000 tokens par défaut, 50 000 au minimum) |
| Paramètre | `compaction: {"type": "summarize"}` | Edit `compact_20260112` dans `context_management` |
| Ce que tu renvoies ensuite | Le bloc en tête, à la place des messages résumés | La réponse entière, ajoutée comme d'habitude |
| Garder les derniers tours mot à mot, avec leur thinking | Oui | Les tours oui, avec une pause après le résumé, mais pas leur thinking |
| En arrière-plan | Oui | Non : la requête qui franchit le seuil attend le résumé |
| À choisir quand | Tu veux maîtriser le moment ou ne pas faire attendre l'utilisateur | Tu veux un seul paramètre et pas de code |

La documentation recommande la forme on demand là où elle est disponible. Les deux formes ne se mélangent pas : une requête qui porte `compaction` refuse `context_management`, donc aussi le context editing.

```seq
title: En arrière-plan, personne n'attend que le résumé soit écrit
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
2. **Écrire des `instructions` trop courtes.** Elles **remplacent** le prompt de résumé par défaut. Liste ce qui doit survivre : objectif, décisions prises, fichiers modifiés, contraintes, prochaines étapes.
3. **Oublier les consignes données en route.** Un message `role: "system"` envoyé au tour 12 et avalé par le résumé on demand cesse de s'appliquer. Renvoie-le juste après le prochain message `user`.
4. **Compter sur une image ou un document résumé.** Le résumé est du texte. Les images et les fichiers des tours remplacés ont disparu : renvoie ceux qui servent encore.
5. **Fixer un `max_tokens` trop bas.** Il plafonne aussi le résumé. Avec la forme à seuil, un résumé coupé ou absent n'affiche aucune erreur. Sur Opus 5.6, prévois au moins 16 000 tokens, et au moins 64 000 à l'effort `xhigh` ou `max`.

Le résumé est lui-même une génération facturée. Ses tokens apparaissent dans `usage.iterations`, pas dans les compteurs du haut de `usage`. Un suivi de coût qui l'ignore est faux.

### Le prompt de résumé se teste

Un mauvais résumé ne déclenche aucune erreur. L'agent continue, avec une contrainte en moins. Teste donc tes `instructions` comme n'importe quel prompt, sur de **vraies conversations longues**. Dans chacune, relève à la main ce qui doit survivre. Fais résumer, puis compte ce qui manque.

Règle ensuite dans cet ordre :

1. **Ne rien perdre.** Complète les instructions jusqu'à ce que chaque contrainte survive, même si le résumé est trop long.
2. **Raccourcir.** Retire alors le superflu, et recompte les contraintes après chaque coupe.

L'ordre vient du prix des erreurs. Un résumé trop long coûte des tokens. Une contrainte perdue ne revient pas.

Prends une agence de voyages dont l'agent prépare des circuits. Au tour 4, une cliente signale une allergie aux crustacés. Au tour 70, après une compaction, l'agent lui réserve un plateau de fruits de mer. L'équipe reprend 30 conversations réelles et y relève 120 contraintes (chiffres d'exemple).

| Version des `instructions` | Contraintes gardées | Longueur moyenne |
|---|---|---|
| « Résume la conversation » | 97 sur 120 | 800 tokens |
| Plus : « recopie mot pour mot santé, budget, dates et refus du client » | 120 sur 120 | 2 600 tokens |
| Plus : « laisse de côté les horaires déjà remplacés et les politesses » | 120 sur 120 | 1 400 tokens |

La première version est la plus courte, et c'est la plus dangereuse. La troisième part en production, après un contrôle sur des conversations qui n'ont pas servi au réglage.

::: deep Un cas où le seuil par défaut coûte cher
Le prix de Haiku 5.5 change quand le prompt dépasse 100 000 tokens, cache compris : au-delà, chaque token de la requête coûte plusieurs fois plus. Avec un seuil laissé à 150 000, un agent peut passer de longs moments dans la zone chère. Place alors le seuil sous cette limite, en retirant la plus grosse croissance d'un tour. La règle générale reste valable ailleurs : le seuil de compaction se choisit d'après le prix, la qualité mesurée et la fenêtre, jamais d'après la fenêtre seule. Ce tarif peut évoluer, vérifie la page des prix.
:::

Regarde une fenêtre se remplir tour après tour. Compare sans rien, avec context editing, puis avec compaction, et repère le moment où chaque mécanisme se déclenche.

::: lab context
:::

## Se souvenir : memory tool

Effacer et résumer agissent **dans** une conversation. Si la session s'arrête, tout est perdu. La **memory tool** donne à Claude un dossier `/memories` qu'il peut lire et écrire d'une session à l'autre.

L'outil est exécuté **chez toi**. Tu déclares `{"type": "memory_20250818", "name": "memory"}`. Claude émet des commandes (`view`, `create`, `str_replace`, `insert`, `delete`, `rename`), et ton code les applique au stockage de ton choix. L'API ajoute d'elle-même une consigne qui demande de consulter le dossier avant de commencer.

```seq
title: Claude demande, ton code décide, et seule la mémoire passe d'une session à l'autre
actor c "Claude" claude
actor h "Ton code" code
actor m "Stockage du tenant" data
note c "session du lundi" plain
c -> h "create /memories/journal.md"
h -> h "vérifie chemin et tenant"
h -> m "écrit"
note c "session du mardi, contexte vide" plain
c -> h "view /memories"
h -> m "lit"
m --> h "journal d'avancement"
h --> c "journal d'avancement"
note c "reprend au dernier point vérifié" ok
```

Pour une tâche qui s'étale sur plusieurs sessions, prépare la mémoire au lieu d'espérer qu'elle se construise. La première session crée un journal d'avancement et une liste de travaux. Chaque session commence par les lire et finit par les mettre à jour. Une ligne passe à « fait » après vérification, pas après écriture du code. La reprise après panne est détaillée dans [l'exécution durable](#/m/execution-durable).

Comme c'est ton code qui exécute, la sécurité est à toi :

- **Isoler par tenant.** Le dossier d'un client ne doit jamais être servi à un autre. Le chemin réel vient de l'identité authentifiée, pas d'un argument choisi par le modèle.
- **Bloquer le path traversal.** Résous le chemin et refuse tout ce qui sort de `/memories`, comme `/memories/../../secrets.env`.
- **Se méfier du contenu.** Une instruction malveillante écrite en mémoire revient à chaque session. C'est une injection persistante, voir [l'injection et les menaces](#/m/injection-menaces).
- **Limiter la taille et la durée de vie** des fichiers, et ne pas y stocker de secrets.

**Entretenir les faits.** Une mémoire qui ne fait que grossir finit par se contredire. Range un fait par note, avec sa date et sa source. Quand un contrat change, **remplace** la note au moment d'écrire, au lieu d'en ajouter une seconde à côté. Une note que rien n'a confirmée depuis un délai fixé se vérifie à la source ou se retire. Au démarrage, charge seulement un index d'une ligne par note, et laisse l'agent ouvrir celles que la tâche demande. Écrire dans le prompt « préfère la note la plus récente » ne suffit pas : sans date, Claude ne sait pas laquelle c'est.

## Isoler : sous-agents

Une recherche dans 60 fichiers produit 90 000 tokens de lectures pour une conclusion de 300 tokens. Confie-la à un **sous-agent** : il a sa propre fenêtre, absorbe les lectures et renvoie la conclusion. Le parent reste léger.

Deux limites. Le sous-agent démarre sans rien savoir de la conversation, donc la consigne doit être complète. Et si le parent a besoin des détails pour bien juger, le résumé lui manque au pire moment. Le découpage est traité dans [les multi-agents](#/m/multi-agents).

## Changer une consigne sans casser l'historique

Un agent tourne depuis 60 tours. L'opérateur veut ajouter une règle. Modifier le `system` de tête relance le traitement de tout l'historique. Ajoute plutôt un message `{"role": "system", "content": "..."}` à la suite. Le préfixe ne bouge pas, et la consigne garde l'autorité de l'opérateur, ce qu'un texte glissé dans un message utilisateur n'a pas.

Ce message a ses règles : il suit un tour `user`, ne peut pas être le premier, et un modèle qui ne le gère pas répond une erreur 400. Pour un rappel qui ne vaut que pour un tour, la variante `clear_at: "next_user_message"` (bêta) l'éteint d'elle-même. N'y mets jamais le texte d'un tiers, puisqu'il recevrait l'autorité de l'opérateur. Ajouter ou retirer un **outil** en cours de route suit la même idée : des blocs `tool_addition` et `tool_removal` (bêta) dans un message system, au lieu de modifier `tools`.

### Le thinking conservé impose un historique append-only

Sur les modèles récents, chaque bloc de thinking porte une signature liée à tout ce qui le précède : `system`, `tools` et messages. Au tour suivant, l'API vérifie que ce passé n'a pas bougé. C'est le **preserved thinking**. Pense à une chaîne de commits signés : réécrire un vieux commit invalide tous les suivants.

```stack
title: Retoucher le tour 10 abîme les trente tours qui suivent
caption: Une session de 40 tours. Ajouter à la fin ne coûte que l'ajout.
row "Le harness raccourcit un résultat du tour 10"
seg "Tours 1 à 9" 9 ok "intacts"
seg "10" 3 danger
seg "Tours 11 à 40" 30 danger "cache à réécrire, thinking invalide"
row "Le harness ajoute une consigne après le tour 40"
seg "Tours 1 à 40" 39 ok "lus depuis le cache, thinking valide"
seg "ajout" 3 code
```

Si ton harness retouche un ancien message, la requête est rejetée par une erreur 400 sur les modèles 5.6 et sur Fable 5.2. Elle peut l'être aussi sur les modèles 5.5 et sur Fable 5.1. Une option permet de laisser l'API retirer les blocs concernés, au prix du raisonnement perdu.

| Ce que fait le harness | Effet sur le cache | Effet sur le thinking conservé |
|---|---|---|
| Ajouter des messages à la fin | intact | intact |
| Context editing ou compaction **côté serveur** | reconstruit à partir du point modifié | intact pour ce qui reste |
| Tronquer d'anciens `tool_result` **côté client** | perdu à partir de ce point | invalide ensuite |
| Fenêtre glissante (garder les N derniers messages) | perdu pour les messages | invalide |
| Changer la date écrite dans le `system` | perdu à partir du `system` | invalide |
| Rappel injecté puis retiré au tour suivant | perdu à partir de ce point | invalide ensuite |

::: key
Coupe les gros résultats **avant** leur premier envoi. Après, ne touche plus à rien côté client : laisse le serveur effacer ou résumer.
:::

## Quel mécanisme pour quel problème

```flow
title: Un problème de contexte, un mécanisme
dir: LR
node q "Qu'est-ce qui\npose problème ?" plain
node a "Un résultat énorme\nil n'est pas encore entré" data
node b "Une étape volumineuse\nseule la conclusion compte" data
node c "De vieux résultats périmés\nles décisions restent utiles" data
node d "Une session trop longue\ntout a un peu servi" data
node e "Un fait à garder demain\nla session va s'arrêter" data
node a2 "Réduire à la source" ok
node b2 "Isoler\nsous-agent" ok
node c2 "Effacer\ncontext editing" ok
node d2 "Résumer\ncompaction" ok
node e2 "Écrire\nmemory tool" ok
q -> a
q -> b
q -> c
q -> d
q -> e
a -> a2
b -> b2
c -> c2
d -> d2
e -> e2
```

| Problème | Mécanisme | Ce que tu perds |
|---|---|---|
| Un outil renvoie 40 000 tokens | Filtre, pagination, fichier et exécution de code | Rien, si l'agent peut redemander |
| Les vieux résultats polluent, les décisions restent utiles | Context editing | Le contenu effacé, récupérable par un nouvel appel |
| La session doit durer au-delà de la fenêtre | Compaction | Les détails absents du résumé |
| Un fait doit survivre à la session | Memory tool | Rien, mais tu gères stockage et sécurité |
| Une recherche volumineuse, une conclusion courte | Sous-agent | Les détails intermédiaires |
| 300 outils déclarés, 5 utiles | Tool search | Une étape de recherche en plus |
| Une règle change en cours de route | Message `role: "system"` ajouté à la fin | Rien |
| Le même préfixe est repayé à chaque appel | [Prompt caching](#/m/prompt-caching) | Rien, et la place reste occupée |

Ces mécanismes se combinent. Un agent de plusieurs heures utilise souvent des outils bornés, un seuil d'effacement haut, une compaction à seuil réglée plus haut encore, et une mémoire pour ce qui doit survivre au résumé.

### L'effort agit aussi sur le contexte

Un `effort` élevé produit plus de thinking et plus d'appels d'outils, donc une fenêtre qui se remplit plus vite. Pour un agent long, règle l'effort d'après la difficulté des tours : bas pour des tours de lecture et de tri, plus haut pour planifier ou trancher, et mesure sur tes evals où la qualité décroche. Un agent qui remplit sa fenêtre en 15 tours à `xhigh` peut finir la même tâche à `medium` sans jamais avoir besoin de compaction. Changer l'effort au niveau de la requête en pleine session invalide le cache des messages. Certains modèles acceptent un effort **par message** (bêta), qui garde le préfixe. Le choix du niveau est dans [le modèle et l'effort](#/m/choix-modele-effort).

::: case L'agent d'astreinte qui oublie la consigne
**Situation.** Un agent enquête sur des incidents de production. Au début, l'opérateur écrit : « Ne redémarre aucun service sans accord. » Les sessions font 80 tours, avec des lectures de logs de 15 000 tokens. Vers le tour 50, l'agent relance des requêtes déjà faites. Une fois, il a proposé un redémarrage comme s'il était permis. La fenêtre est remplie à 60 %, le taux de cache est de 93 %.

**Ce qu'on élimine.** La limite de la fenêtre : elle n'est pas atteinte, donc un modèle avec plus de place ne change rien. Le cache : il fonctionne. L'effort : l'agent raisonnait bien pendant 40 tours.

**Le diagnostic.** Context rot. Des centaines de milliers de tokens de logs périmés noient une consigne du début.

**Décision.**
1. L'outil de logs prend un filtre et une plage horaire, et renvoie 200 lignes au plus en indiquant le total.
2. Context editing sur cet outil, avec un seuil haut et un `clear_at_least` élevé, pour que les réécritures de cache restent rares.
3. L'agent note ses hypothèses éliminées dans un journal en mémoire.
4. Le redémarrage passe par un outil que le harness bloque sans approbation humaine.

**Ce qu'on n'a pas fait.** Garder les 20 derniers messages aurait effacé la consigne elle-même et invalidé le thinking conservé. Répéter la règle à chaque tour aurait traité le symptôme. Et aucune de ces options n'aurait **garanti** l'absence de redémarrage : seul le point 4 le fait.
:::

## Pièges d'examen

- **« Prendre un modèle avec une plus grande fenêtre »** quand la qualité baisse bien avant la limite. Le problème est le bruit, pas la place.
- **« Activer le prompt caching pour libérer du contexte »** : le cache n'enlève aucun token.
- **« Utiliser la compaction pour retenir une préférence entre deux sessions »** : elle vit dans une conversation. C'est le rôle de la memory tool.
- **« Mettre un historique glissant côté client »** sur un modèle récent : cache perdu et thinking invalidé.
- **« Context editing à chaque tour pour réduire la facture »** : tu réécris le cache à chaque tour.
- **« Compacter »** quand un détail exact est requis plus tard (numéro de contrat, valeur). Écris-le en mémoire ou exclus l'outil de l'effacement.
- Une consigne critique qui se perd appelle deux corrections : un contexte plus propre et un blocage dans le code.

## Fiche de révision

| À savoir | Valeur ou règle |
|---|---|
| Compte dans la fenêtre | Outils, system, messages, résultats, images, thinking, sortie |
| Entrée trop grande | Erreur 400 |
| Limite atteinte en générant | `model_context_window_exceeded` |
| Coût d'une boucle | Croît comme le carré du nombre de tours, sans cache |
| Premier geste | Réduire les résultats d'outils à la source |
| Context editing | Efface côté serveur par règle, ne résume pas ; seuil haut, gros lots |
| `exclude_tools` | Protège les résultats dont l'agent a encore besoin |
| Compaction on demand | Tu choisis le moment, possible en arrière-plan |
| Compaction à seuil | Un paramètre, la requête qui franchit le seuil attend |
| À renvoyer | `response.content` complet, bloc `compaction` compris |
| `instructions` de compaction | Remplacent le prompt de résumé par défaut |
| Tester le prompt de résumé | Sur de vraies conversations longues : d'abord ne perdre aucune contrainte, ensuite raccourcir |
| Memory tool | Entre sessions, exécutée par ton code, dossier `/memories` |
| Mémoire qui grossit et se contredit | Index court au départ, faits datés, remplacés à l'écriture |
| Sous-agent | Fenêtre séparée, renvoie une conclusion |
| Nouvelle consigne | Message `role: "system"` à la fin |
| Preserved thinking | Le passé (`system`, `tools`, messages) ne change plus, sinon 400 ou raisonnement perdu |
| Effacement et compaction par l'API | Ne comptent pas comme une retouche du passé |
| Effort | Plus haut, la fenêtre se remplit plus vite ; à fixer en début de session |

**Le réflexe** : trop gros, je réduis. Périmé, j'efface. Trop long, je résume. À garder demain, j'écris en mémoire. Et jamais de réécriture du passé côté client.
