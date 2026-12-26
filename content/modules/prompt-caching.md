---
id: prompt-caching
title: Prompt caching et emballage réutilisable
summary: Payer une seule fois ce qui ne change pas, en ordonnant le prompt du plus stable au plus variable.
intro: "À chaque appel, Claude relit tout ce qu'on lui envoie. Le prompt caching garde la partie qui ne change pas pour la payer moins cher."
minutes: 30
objectives: [A2.5, A2.4, A4.6, D6.1, D6.2]
sources:
  - title: Prompt caching (Claude Docs)
    url: https://platform.claude.com/docs/en/build-with-claude/prompt-caching
  - title: Cache diagnostics (Claude Docs)
    url: https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics
  - title: Pricing (Claude Docs)
    url: https://platform.claude.com/docs/en/about-claude/pricing
  - title: Rate limits (Claude Docs)
    url: https://platform.claude.com/docs/en/api/rate-limits
---

## En une minute

- Le cache fonctionne par **correspondance de préfixe** (*prefix match*) : seul le début du prompt, identique à l'octet près, est réutilisé. À partir du premier octet différent, tout est retraité, sans le rabais de lecture.
- L'API assemble toujours le prompt dans le même ordre : `tools`, puis `system`, puis `messages`. Mets ce qui est stable devant, ce qui varie derrière.
- Un **breakpoint** (le champ `cache_control`) marque la **fin** d'un préfixe à garder. Tu en as **4 au maximum** par requête.
- Écrire dans le cache coûte plus cher que l'entrée normale (1,25 fois pour 5 minutes, 2 fois pour 1 heure). Lire coûte une petite fraction du prix.
- La preuve est dans `usage`, la partie de la réponse qui compte les tokens : `cache_read_input_tokens` doit être supérieur à zéro. Dans une boucle d'agent, vise au moins 80 % de l'entrée relue depuis le cache.

## Le problème que ça résout

Par défaut, l'API Messages est sans état (*stateless*). À chaque requête, tu renvoies tout : les outils, le system prompt, les documents, l'historique. Un assistant de support qui embarque 8 000 tokens de consignes paie ces 8 000 tokens à chaque message, et l'utilisateur attend qu'ils soient relus avant que la réponse commence.

Or ces 8 000 tokens sont identiques d'une requête à l'autre. Le prompt caching garde l'état interne du modèle après la lecture de ce **préfixe**, c'est-à-dire de tout ce qui précède un point donné du prompt. La requête suivante reprend à partir de là. Tu gagnes deux fois : sur le **coût d'entrée**, et sur le **time to first token** (TTFT), l'attente avant le premier token de la réponse.

Claude Code et Managed Agents posent les marques de cache à ta place. Ce module parle de l'API Messages, où c'est à toi de le faire, mais la règle du préfixe vaut partout.

::: key
Le cache réduit le prix et le temps de **lecture** du prompt. Il ne change ni la réponse, ni le prix de la **sortie**, ni le temps passé à l'écrire. Si ta latence vient d'une sortie de 3 000 tokens, il n'y fera presque rien.
:::

## La règle du préfixe

Imagine une pile de feuilles lues dans l'ordre. Claude peut reprendre sa lecture à un marque-page, mais seulement si toutes les feuilles avant le marque-page sont exactement les mêmes. Change une virgule en page 1, et tous les marque-pages suivants deviennent inutiles.

```stack
title: Du plus stable au plus variable, chaque breakpoint ferme un préfixe plus long
caption: Le champ tools contient les outils, et system les consignes. L'API les place toujours en tête. Dans les messages, c'est toi qui mets les documents avant l'historique. En pointillé, la suite du prompt.
row "Breakpoint 1 : ce qui ne change presque jamais"
seg "tools et system" 40 claude
seg "" 60 plain
row "Breakpoint 2 : plus ce qui change chaque jour"
seg "tools et system" 40 claude
seg "documents" 26 data
seg "" 34 plain
row "Breakpoint 3 : plus ce qui grandit à chaque tour"
seg "tools et system" 40 claude
seg "documents" 26 data
seg "historique" 22 code
seg "" 12 plain
row "Après le dernier breakpoint : ce qui est unique"
seg "préfixe relu" 88 ok
seg "question" 12 human
```

La place d'une seule ligne variable décide donc de tout. `Nous sommes le 25/12/2026 à 20:41:07` change à chaque requête :

```stack
title: Une date en tête empêche de relire les consignes depuis le cache
caption: Même contenu, même taille : seul l'ordre change. En rouge, le début variable et ce qu'il fait retraiter. En vert, ce qui est relu.
row "Date en tête du system prompt"
seg "Date" 9 danger "change"
seg "Consignes identiques, mais retraitées au prix fort" 79 danger "elles suivent un octet différent"
seg "Question" 12 human
row "Date dans le dernier message"
seg "Consignes relues depuis le cache" 79 ok "préfixe identique d'une requête à l'autre"
seg "Date" 9 human "change"
seg "Question" 12 human
```

Deux autres changements font perdre tout le cache : **modifier le champ `tools`**, puisqu'il vient en premier, et **changer de modèle**, car un préfixe gardé en cache appartient à un seul modèle. Si un outil ne doit servir que plus tard, déclare-le dès le début avec le champ `defer_loading`, qui retarde son chargement. Sa définition n'entre dans le contexte que lorsque Claude le trouve avec l'outil de recherche d'outils (*tool search*). Elle se place alors à la suite de l'historique, donc le préfixe reste intact ([la découverte progressive](#/m/decouverte-progressive)).

### Ce qu'un changement invalide

| Changement entre deux requêtes | Cache `tools` | Cache `system` | Cache `messages` |
|---|---|---|---|
| Définition d'un outil, ordre des outils | perdu | perdu | perdu |
| Changement de modèle | perdu | perdu | perdu |
| Texte du system prompt | gardé | perdu | perdu |
| Fast mode, recherche web ou citations, activés ou coupés | gardé | perdu | perdu |
| `tool_choice` (outil imposé ou interdit), ajout ou retrait d'images | gardé | gardé | perdu |
| Mode ou budget du thinking | selon le modèle | selon le modèle | perdu |
| `effort` au niveau de la requête | selon le modèle | selon le modèle | peut être perdu |
| Nouveau message à la fin | gardé | gardé | gardé, sauf avec le thinking d'anciens modèles, qui retirent les blocs de thinking passés |

« Gardé » veut dire que cette partie peut encore être relue depuis le cache, à condition qu'un breakpoint l'ait fermée.

Changer le schéma JSON imposé à la réponse (`output_config.format`) fait aussi perdre le cache de la conversation. Fixe donc ce schéma, le thinking et le fast mode dès le début.

Pour changer l'**effort** en cours de conversation sans perdre le cache, laisse le réglage de la requête tel quel et passe par l'**effort par message** (en bêta, sur certains modèles). C'est un message `role: "system"` sans texte, avec son propre `output_config`, ajouté à la fin de `messages`.

## Où placer les breakpoints

Un breakpoint se place à une **frontière de stabilité** : la fin d'un bloc qui change moins souvent que ce qui le suit.

```flow
title: Le type d'appel décide de la place du breakpoint
caption: Breakpoint : marque qui ferme la partie du prompt à garder en cache.
dir: TB
node q "Début de prompt identique ?\nd'un appel à l'autre" plain
node non "Pas de cache\ntu paierais des écritures\njamais relues" danger
node fin "Quel type d'appel ?" plain
node conv "Cache automatique\nil suit la conversation" ok
node suf "Breakpoint explicite\nà la fin de la partie partagée" ok
node mix "Les deux\nexplicite après les consignes,\nautomatique sur la suite" ok
q -> non "non"
q -> fin "oui"
fin -> conv "conversation qui grandit"
fin -> suf "question isolée"
fin -> mix "boucle d'agent"
```

**Cache automatique.** Tu mets `cache_control` au niveau de la requête. L'API pose le breakpoint sur le dernier bloc possible et l'avance à chaque tour. C'est le bon choix par défaut pour une conversation. Il prend un des 4 breakpoints : si tu en as déjà posé quatre, l'API répond par une erreur 400. L'ancien endpoint de Bedrock (`bedrock-runtime`) refuse toujours le cache automatique : pose alors les breakpoints toi-même.

**Breakpoint explicite.** Tu poses `cache_control` sur un bloc précis. C'est nécessaire quand le prompt se termine par du contenu unique, comme des passages trouvés par une recherche ou une question isolée. Avec le cache automatique, le breakpoint tomberait après ce contenu unique et chaque requête paierait une écriture que personne ne relira.

**La recherche en arrière** (*lookback*). Une **entrée** est un préfixe enregistré dans le cache. Si aucune ne correspond au breakpoint, l'API recule bloc par bloc depuis cette marque, sur 20 positions au plus, celle du breakpoint comprise. Un bloc est un morceau du prompt : un texte, une image, un appel d'outil. Sur l'API Claude, une suite de blocs `tool_use` compte pour une seule position, et une suite de `tool_result` aussi. L'API ne cherche pas du contenu stable : elle cherche une entrée **déjà écrite** par une requête précédente. Or une entrée ne s'écrit qu'à l'endroit d'un breakpoint.

Prends une étude de notaires. Chaque requête contient un acte en cinq blocs, puis un sixième bloc avec l'heure et la question. L'acte ne change jamais.

```stack
title: L'API recule, mais ne trouve que ce qu'un breakpoint a écrit
caption: Deuxième requête sur le même acte. Breakpoint : marque cache_control, où l'API enregistre le début du prompt. Ce début enregistré s'appelle une entrée. À la requête suivante, l'API part de la marque et recule, bloc par bloc, à la recherche d'une entrée.
row "Breakpoint après le bloc 6 : l'API recule pour rien"
seg "Acte, blocs 1 à 5" 80 danger "identique, mais aucune entrée ne s'arrête ici"
seg "Heure, question" 20 human "bloc 6"
mark "breakpoint"
seg "Réponse" 12 plain
row "Breakpoint après le bloc 5 : l'acte est relu"
seg "Acte, blocs 1 à 5" 80 ok "entrée écrite par la première requête"
mark "breakpoint"
seg "Heure, question" 20 human "bloc 6"
seg "Réponse" 12 plain
```

```python
import anthropic

client = anthropic.Anthropic()
POLITIQUE_SUPPORT = open("politique.md").read()
question = "Puis-je rendre un article soldé ?"

client.messages.create(
    model="claude-opus-5-6",
    max_tokens=16000,
    system=[{
        "type": "text",
        "text": POLITIQUE_SUPPORT,                 # 8 000 tokens, identique pour tous
        "cache_control": {"type": "ephemeral"},    # ferme tools + system
    }],
    messages=[{"role": "user", "content": question}],  # variable, après le breakpoint
)
```

::: example Un préfixe par client, ou un seul pour tous
**Avant** : `system = f"Client : {nom}. " + POLITIQUE`. Avec 5 000 clients, tu crées 5 000 préfixes différents et aucun client ne profite du cache des autres.

**Après** : `system = POLITIQUE` (avec breakpoint), et le nom du client passe dans le message `user`. Un seul préfixe pour tout le monde.
:::

Essaie toi-même : déplace les blocs et regarde ce qui est relu depuis le cache.

::: lab cache
:::

## Combien ça rapporte

Les coefficients s'appliquent au prix d'entrée normal du modèle. Pour la lecture, ils varient selon le modèle.

| Opération | Coefficient sur le prix d'entrée |
|---|---|
| Écriture, durée 5 minutes | 1,25 |
| Écriture, durée 1 heure | 2 |
| Lecture, Fable et Mythos 5.1 et 5.2 | 0,025 |
| Lecture, Opus et Sonnet 5.5 et 5.6 | 0,05 |
| Lecture, autres modèles | 0,1 |

Ces valeurs sont celles de l'API Claude en décembre 2026. Bedrock et Google Cloud géré par Google publient leurs propres prix. Retiens surtout le raisonnement : l'écriture est une avance, que chaque lecture rembourse. Sur Haiku 5.5, le prix de base monte quand le prompt dépasse 100 000 tokens, et les tokens relus depuis le cache comptent dans cette longueur.

::: example Le calcul du seuil de rentabilité
Prenons un préfixe qui coûte 1 unité sans cache, avec une lecture à 0,1.

- **Durée 5 minutes** : deux requêtes coûtent 1,25 + 0,1 = 1,35 au lieu de 2. C'est rentable **dès la deuxième requête**.
- **Durée 1 heure** : deux requêtes coûtent 2 + 0,1 = 2,1 au lieu de 2. Il en faut **trois** (2,2 au lieu de 3).

Ce calcul suppose que chaque requête arrive avant l'expiration de l'entrée. Avec une lecture à 0,05 ou 0,025, les deux seuils ne changent pas.
:::

```stack
title: Sur dix requêtes, le cache divise le coût du préfixe par trois ou plus
caption: Unité : le prix du préfixe envoyé une fois sans cache. Relire le cache coûte ici 0,1.
row "Sans cache : 10"
seg "Dix fois le prix fort" 10 danger "10 × 1"
row "Cache de 5 minutes : 2,15"
seg "Écriture" 1.25 data "1,25"
seg "9 lectures" 0.9 ok "0,9"
seg "Économisé" 7.85 plain "7,85"
row "Cache d'une heure : 2,9"
seg "Écriture" 2 data "2"
seg "9 lectures" 0.9 ok "0,9"
seg "Économisé" 7.1 plain "7,1"
```

### Choisir la durée de vie

La durée de vie d'une entrée s'appelle le **TTL** (time to live). Chaque lecture la remet à zéro gratuitement, et le compteur part du **début** de la requête, pas de sa fin. Une génération de 4 minutes ne laisse donc qu'une minute à la suivante. Regarde l'écart habituel entre deux débuts de requête :

```flow
title: L'écart entre deux requêtes détermine la durée du cache
caption: Préchauffer : envoyer d'avance une requête qui écrit le cache sans produire de réponse.
dir: TB
node q "Quel écart entre deux requêtes\nqui partagent le préfixe ?" plain
node a "5 minutes\nchaque lecture relance\nla durée sans frais" ok
node b "1 heure\nécriture plus chère,\nmais payée une seule fois" ok
node c "Pas de durée adaptée\npréchauffer avant l'usage\nou accepter un départ à froid" danger
q -> a "moins de 5 minutes"
q -> b "de 5 minutes à 1 heure"
q -> c "plus d'une heure"
```

**Préchauffer** (*pre-warming*), c'est envoyer d'avance une requête avec `max_tokens: 0`, le même effort et le même réglage de thinking que le vrai trafic, et un breakpoint explicite sur la partie commune. Le cache est écrit, aucune réponse n'est générée, et tu paies seulement l'entrée, écriture comprise. L'API refuse cette requête si elle demande aussi le streaming, une sortie structurée, un outil imposé ou un thinking à budget fixe, ou si elle fait partie d'un batch.

Le cache agit aussi sur le débit. Sur l'API Claude, les tokens lus depuis le cache **ne comptent pas** dans l'ITPM, la limite de tokens d'entrée par minute. Les tokens écrits, eux, comptent. À limite égale, un bon taux de cache laisse donc passer plus de trafic. Le calcul est dans [le débit et la capacité](#/m/debit-capacite).

## Quand le cache ne marche pas

La panne typique est **silencieuse**. Les requêtes réussissent, la facture monte, et aucune erreur ne s'affiche. Commence par un chiffre, le **taux de lecture du cache** (*cache hit rate*), la part de l'entrée relue depuis le cache :

`taux = cache_read_input_tokens / (input_tokens + cache_creation_input_tokens + cache_read_input_tokens)`

Calcule-le sur la somme de tous les tours, pas sur un seul. Prends une boucle d'agent saine : 20 000 tokens d'outils et de consignes, puis 2 000 tokens de plus à chaque tour. Au dixième tour, elle écrit 2 000 tokens et en relit 38 000, soit 95 %. Sur les dix tours, premier compris, elle a relu 270 000 tokens sur 310 000, soit 87 %.

| Ce que tu mesures | Ce que ça veut dire |
|---|---|
| Boucle d'agent, 80 % ou plus | Le préfixe tient |
| Boucle d'agent, sous 80 % environ | Quelque chose casse le préfixe : une date, un outil ajouté, un historique réécrit, une pause plus longue que la durée du cache |
| Taux bas sur des requêtes qui ont peu de contenu en commun, ou au premier tour | C'est normal : il n'y a presque rien à relire |
| Beaucoup d'écritures, peu de lectures | Le breakpoint est mal placé, le plus souvent après un contenu qui change à chaque appel. Place-le plus haut, à la fin de la partie stable |

Ce seuil de 80 % est un repère pratique, pas une limite de l'API. Il suppose assez de tours : la boucle de l'exemple, pourtant saine, ne le dépasse qu'au sixième. Quand le taux est trop bas, deux compteurs de `usage` suffisent pour orienter la recherche : les tokens lus dans le cache et les tokens écrits.

```flow
title: Deux compteurs suffisent pour savoir quelle panne chercher
caption: À lire à partir de la deuxième requête. Dans la réponse de l'API, cache_read_input_tokens compte les tokens relus depuis le cache, et cache_creation_input_tokens les tokens écrits.
dir: TB
node q "cache_read_input_tokens\nest-il à zéro ?" plain
node w "cache_creation_input_tokens\nest-il aussi à zéro ?" plain
node s "Combien de tokens écrits ?\nà chaque tour" plain
node a "Rien n'est mis en cache\npas de breakpoint, ou préfixe\nsous le minimum du modèle" danger
node b "Écrit, jamais relu\nle préfixe change,\nou l'entrée a expiré" danger
node c "Relu en partie seulement\nla suite du préfixe\nest réécrite" danger
node d "Cache sain\ntout ce qui est stable\nest relu" ok
q -> w "oui"
q -> s "non"
w -> a "oui"
w -> b "non"
s -> c "presque tout le prompt"
s -> d "le dernier tour, ou rien"
```

| Cause fréquente | Comment tu la reconnais | Correction |
|---|---|---|
| Préfixe trop court | Les deux compteurs de cache restent à zéro. Le minimum est de 512 tokens sur la plupart des modèles actuels et monte jusqu'à 4 096 sur Haiku 4.5 et des modèles plus anciens. Bedrock publie ses propres valeurs | Regrouper le contenu stable avant le breakpoint |
| Valeur variable en tête (date, UUID, clés JSON sans ordre fixe) | Écriture complète à chaque appel | La déplacer après le breakpoint, trier les clés |
| Déploiement qui touche au prompt ou aux outils | Lecture correcte, puis nulle d'un coup | Comparer deux requêtes consécutives, ajouter un test de non-régression |
| Requêtes au même préfixe lancées en même temps | Écritures en rafale au démarrage | En lancer une, attendre son premier token, puis envoyer les autres |
| Tour qui ajoute 20 blocs ou plus d'un coup | Lecture perdue après les gros tours seulement, car la recherche en arrière s'arrête à 20 positions | Poser dès le début un breakpoint intermédiaire, pour qu'une entrée y soit déjà écrite |
| Trafic réparti sur plusieurs workspaces (sur l'API Claude, chacun a son propre cache), ou écarts de plus de 5 minutes | Cache bien relu en test, mal relu en production | Regrouper le trafic, ou allonger la durée |

::: trap `input_tokens` n'est pas la taille du prompt
`input_tokens` ne compte que la partie **hors cache**. La taille réelle est `input_tokens + cache_creation_input_tokens + cache_read_input_tokens`. Un tableau de bord qui n'affiche que `input_tokens` sous-estime le contexte et masque les régressions de cache.
:::

Pour localiser la cause, compare le corps JSON de deux requêtes consécutives : le cache est perdu à partir de la première différence. Sur l'API Claude, l'objet `diagnostics` fait cette comparaison pour toi. Envoie-le à chaque requête, avec l'`id` de la réponse précédente dans `previous_message_id` (`null` au premier tour). La réponse indique si la différence vient du modèle, du system prompt, des outils ou de l'historique. Hors de l'API Claude, seul Google Cloud géré par Anthropic accepte cet objet.

### Modifier une consigne sans perdre le cache

En pleine conversation, modifier le champ `system` fait perdre le cache de tout l'historique. Sur les modèles récents, la requête peut même être rejetée par une erreur 400, parce que les blocs de thinking renvoyés sont liés à l'ancien texte. Ajoute plutôt un message `{"role": "system"}` à la fin de `messages`, si ton modèle l'accepte (Opus 4.8 et la plupart des modèles suivants, mais pas Sonnet 5). Le préfixe reste intact, et Claude traite ce texte comme une consigne de l'opérateur, celui qui gère l'application, et non comme un message de l'utilisateur. Ce type de message peut aussi ajouter ou retirer un outil, en bêta. Ses règles sont dans [le contexte et la mémoire](#/m/contexte-memoire).

## Emballer pour réutiliser

Emballer (*packaging*), c'est choisir où ranger chaque contenu : préfixe, Skill, outil ou message. Le cache récompense les prompts **modulaires**. Découpe le tien en couches qui changent à des rythmes différents, puis range-les de la plus stable à la plus variable.

Une **Skill** va plus loin. C'est un dossier avec un fichier `SKILL.md`. Seuls son nom et sa description sont présents au départ. Son contenu n'est chargé que si la tâche le demande. Il s'ajoute alors à la fin du contexte, donc sans casser le préfixe. En revanche, la liste des Skills fait partie du préfixe : ajouter ou retirer une Skill entre deux requêtes fait perdre le cache.

Deux questions choisissent l'emballage d'un contenu : à quelle fréquence change-t-il, et combien de requêtes s'en servent ?

```matrix
title: Un contenu stable va en cache s'il sert souvent, et dans une Skill s'il sert rarement
caption: Skill : dossier de consignes que Claude charge au besoin. Breakpoint : marque de fin de la partie gardée en cache.
x "Requêtes concernées" "peu" "presque toutes"
y "Changement" "fréquent" "rare"
tl "Skill" "Procédure longue utile à 5 % des requêtes : chargée à la demande" ok
tr "Préfixe en cache" "Règles communes, corpus interrogé cent fois dans l'heure : en tête, breakpoint juste après" ok
bl "Outil" "Solde, stock, météo : lus au moment où Claude en a besoin" code
br "Dernier message" "Question, date, identité : après tous les breakpoints" plain
```

Le découpage aide aussi la maintenance. Un module de prompt partagé par trois agents se versionne et se teste une seule fois.

::: trap Le préfixe assemblé à la carte
Un system prompt construit avec `if premium: system += ...` crée un préfixe par combinaison d'options. Avec quatre options, cela fait jusqu'à seize préfixes, chacun relu moins souvent. Garde un tronc commun identique en tête et place les variantes après le breakpoint, ou dans une Skill.
:::

::: case Le coût d'entrée multiplié par sept après une mise à jour
**Situation.** Un assistant juridique envoie 40 000 tokens de clauses types avec chaque question, qui compte elle-même 3 500 tokens. Le taux de lecture du cache était de 92 %. Après un déploiement qui garde le même modèle, le coût d'entrée est multiplié par sept. Le time to first token passe de 1,2 à 4 secondes. La qualité n'a pas bougé et aucune erreur n'apparaît.

**Ce qu'on élimine.** La qualité est stable et le modèle n'a pas changé, donc le modèle n'est pas en cause. Le coût d'entrée et le premier token se dégradent **ensemble** : c'est la lecture du prompt qui a changé, donc le cache.

**Ce que dit le calcul.** Sur ce modèle, une lecture coûte 0,1 fois le prix d'entrée, et une écriture de 5 minutes 1,25 fois. Avant, une question coûtait 40 000 × 0,1 + 3 500 = 7 500 tokens au prix normal. Avec une écriture à chaque appel, elle coûterait 40 000 × 1,25 + 3 500 = 53 500. Le rapport est de 7,1, ce qu'on observe. Chaque appel paie donc une écriture que personne ne relit.

**Ce qu'on vérifie.** Dans `usage`, `cache_creation_input_tokens` vaut environ 40 000 à chaque appel et `cache_read_input_tokens` vaut 0. La comparaison de deux requêtes montre une ligne `Session : 7f3a…` ajoutée au début du system prompt par le nouveau code de traçage.

**Décision.** On déplace l'identifiant de session dans les métadonnées de la trace, ou après le dernier breakpoint. On ajoute aussi un test d'intégration : la deuxième requête identique doit avoir `cache_read_input_tokens > 0`.

**Ce qu'on n'a pas fait.** Passer à la durée d'une heure aurait aggravé la facture : l'écriture aurait coûté 2 fois le prix d'entrée, toujours sans aucune lecture.
:::

## Pièges d'examen

- **« Ajouter plus de breakpoints »** est rarement la bonne réponse. Si le préfixe change en tête, un breakpoint de plus ne sert à rien : il faut d'abord réordonner. L'exception est un tour qui ajoute 20 blocs ou plus.
- **« Passer au TTL d'une heure »** est une fausse piste classique. Ce réglage n'aide que si l'écart entre deux débuts de requête dépasse 5 minutes et reste sous une heure.
- **« Le taux de lecture est de 10 %, le cache est cassé »** est faux si les requêtes ont peu de contenu en commun. Le repère de 80 % vaut pour une boucle d'agent.
- **« Tronquer le document »** réduit bien le coût, mais perd de l'information. Si l'énoncé dit que tout le contenu est nécessaire, c'est faux.
- **« Désactiver le cache, les questions sont toutes différentes »** oublie que le document, lui, est identique. On déplace le breakpoint avant la question.
- **« Changer de modèle au milieu de la conversation pour économiser »** fait perdre tout le cache. Pour une sous-tâche moins chère, passe par un sous-agent et garde la boucle principale sur un seul modèle.
- Quand l'énoncé dit « même system prompt à chaque requête » avec « latence **et** coût », pense au contenu stable en premier, puis au prompt caching.

## Fiche de révision

| À savoir | Valeur ou règle |
|---|---|
| Principe | Correspondance exacte du préfixe |
| Ordre d'assemblage | `tools`, `system`, `messages` |
| Breakpoints | 4 au maximum, à la fin d'un bloc stable |
| Recherche en arrière | 20 positions au plus, et seulement vers des entrées déjà écrites à un breakpoint |
| Durées (TTL) | 5 minutes par défaut ; 1 heure si l'écart entre requêtes est de 5 à 60 minutes |
| Rentabilité | 2 requêtes avec la durée de 5 minutes, 3 avec celle d'une heure, si elles arrivent avant l'expiration |
| Preuve | `cache_read_input_tokens > 0` |
| Boucle d'agent saine | Dès le deuxième tour, lecture de tout le passé et écriture du dernier tour |
| Taux de lecture | Lecture / (entrée hors cache + écriture + lecture). Sous 80 % environ sur une boucle d'agent, cherche ce qui casse le préfixe |
| Beaucoup d'écritures, peu de lectures | Breakpoint posé après un contenu qui change |
| Taille réelle du prompt | Somme des trois compteurs d'entrée |
| Débit | Sur l'API Claude, les lectures de cache ne comptent pas dans l'ITPM |
| Isolation | Une entrée sert à un seul modèle. Elle reste dans le workspace sur l'API Claude, Claude Platform on AWS et Foundry, dans l'organisation sur Bedrock et Google Cloud géré par Google |
| Invalide tout | Champ `tools` modifié, modèle changé. Un octet variable en tête du `system` fait perdre `system` et `messages` |
| Consigne en cours de route | L'ajouter dans un message `role: "system"` à la fin, sans toucher au `system`, si le modèle l'accepte |
| Effort en cours de route | Le changer par message, pas dans le réglage de la requête |
| Emballage | Stable et utile à presque toutes les requêtes : préfixe en cache. Stable et rarement utile : Skill. Variable : dernier message ou outil |

**Le réflexe** : si le coût d'entrée et l'attente du premier token montent ensemble, alors que la sortie n'a pas changé, regarde le cache avant tout le reste.
