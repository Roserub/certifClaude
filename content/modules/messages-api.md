---
id: messages-api
title: L'API Messages de bout en bout
summary: Lire une requête et une réponse champ par champ, savoir ce qui est facturé, et réagir correctement à chaque façon dont un appel peut se terminer.
minutes: 40
objectives: [A2.4, D2.1]
sources:
  - title: Using the Messages API (Claude Docs)
    url: https://platform.claude.com/docs/en/build-with-claude/working-with-messages
  - title: Stop reasons and fallback (Claude Docs)
    url: https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons
  - title: Claude API errors (Claude Docs)
    url: https://platform.claude.com/docs/en/api/errors
  - title: Streaming messages (Claude Docs)
    url: https://platform.claude.com/docs/en/build-with-claude/streaming
  - title: Structured outputs (Claude Docs)
    url: https://platform.claude.com/docs/en/build-with-claude/structured-outputs
  - title: Citations (Claude Docs)
    url: https://platform.claude.com/docs/en/build-with-claude/citations
  - title: Context windows (Claude Docs)
    url: https://platform.claude.com/docs/en/build-with-claude/context-windows
---

## En une minute

- L'API est **sans état**. À chaque tour, tu renvoies les outils, le system prompt et tout l'historique, et tu repaies tout en entrée.
- Une réponse est une **liste de blocs** (`thinking`, `text`, `tool_use`…). Lis-la par type de bloc, jamais par position.
- Un HTTP 200 ne veut pas dire que le travail est fait. Le champ **`stop_reason`** dit pourquoi Claude s'est arrêté, et chaque valeur a son propre remède.
- **Trois classes d'échec à ne jamais confondre** : l'erreur HTTP (429, 529…), le refus (`refusal`, en HTTP 200) et la troncature (`max_tokens`, `model_context_window_exceeded`, en HTTP 200 aussi).
- Les **structured outputs** garantissent la forme d'une réponse qui se termine normalement. Ils ne garantissent ni sa vérité, ni sa présence.

## Une fonction sans mémoire

Tu demandes à Claude « Quelle est la capitale du Pérou ? », puis « Et sa population ? ». Claude comprend la deuxième question parce que ton code a renvoyé la première, sa réponse, puis la nouvelle question. Le serveur n'a rien gardé entre les deux.

```stack
title: À chaque tour, tu renvoies tout ce qui précède
caption: Q pour question, R pour réponse. La partie fixe revient à chaque fois et l'historique s'allonge. La zone en pointillé sert d'échelle.
row "Tour 1"
seg "tools + system" 30 claude "fixe"
seg "question 1" 12 human
seg "" 38 plain
row "Tour 2"
seg "tools + system" 30 claude "fixe"
seg "Q1 + R1" 20 data
seg "question 2" 12 human
seg "" 18 plain
row "Tour 3"
seg "tools + system" 30 claude "fixe"
seg "Q1 + R1 + Q2 + R2" 38 data
seg "question 3" 12 human
```

Deux conséquences. La bonne : n'importe quelle instance de ton service peut traiter le tour suivant, comme un backend HTTP classique, à condition que l'historique soit dans un stockage partagé. La mauvaise : le coût d'entrée cumulé d'une conversation augmente à peu près comme le **carré** du nombre de tours.

::: note Une exception en bêta
Les message threads gardent la conversation côté serveur pendant une courte durée, pour éviter de la retransmettre. Ils ne changent ni le prix ni la taille du contexte, et ton code reste la source de vérité.
:::

## Anatomie d'une requête

```python
response = client.messages.create(
    model="claude-opus-5-6",
    max_tokens=16000,                                  # plafond dur de sortie, thinking compris
    system="Tu réponds aux questions sur nos contrats.",  # consignes de l'opérateur
    messages=[
        {"role": "user", "content": "Quel est le préavis du contrat 118 ?"},
    ],
    output_config={"effort": "medium"},
    stop_sequences=["<FIN>"],
)
```

| Champ | Rôle | À savoir |
|---|---|---|
| `model` | ID du modèle | Snapshot figé, voir [les modèles](#/m/modeles) |
| `max_tokens` | Plafond de sortie de **cette** requête | Obligatoire. Le modèle ne le voit pas : il est coupé, il ne se dépêche pas |
| `system` | Consignes de l'opérateur | Hors de `messages`, rendu avant lui |
| `messages` | L'historique complet | Deux messages de suite du même rôle sont fusionnés |
| `tools`, `tool_choice` | Outils disponibles | Voir [les outils](#/m/tool-use) |
| `output_config` | `effort` et `format` (schéma de sortie) | Changer `format` en route casse le cache. Changer `effort` peut le casser aussi |
| `stream` | Réponse au fil de l'eau | À utiliser dès que la sortie peut être longue |

Avec des outils serveur, une requête peut appeler le modèle plusieurs fois. `max_tokens` borne alors chaque appel, et la sortie totale facturée peut le dépasser.

### Les rôles

- **`user`** : ce que dit l'utilisateur, et aussi les **résultats d'outils**. Ce point surprend, mais il est logique : tout ce qui vient de l'extérieur du modèle passe par là.
- **`assistant`** : ce que Claude a produit. Tu le renvoies tel quel.
- **`system`** dans `messages` : une consigne d'opérateur ajoutée en cours de route, sur les modèles récents. Elle garde l'autorité de l'opérateur sans toucher au début du prompt, donc sans casser le [cache](#/m/prompt-caching).

Les modèles depuis la génération 4.6 refusent un dernier message `assistant` prérempli (prefill). Pour imposer un format, utilise un schéma de sortie.

### Les blocs de contenu

`content` est une chaîne ou une liste de blocs typés.

| Bloc | Qui l'écrit | Contenu |
|---|---|---|
| `text` | toi ou Claude | Du texte, avec `citations` éventuelles |
| `image`, `document` | toi | Image, PDF ou texte, en base64, par URL ou par `file_id` |
| `search_result` | toi | Extrait de ta recherche, citable |
| `thinking` | Claude | Résumé ou texte vide, avec une `signature` chiffrée |
| `tool_use` | Claude | Demande d'appel : `id`, `name`, `input` |
| `tool_result` | toi | Résultat, relié par `tool_use_id` |

::: trap `response.content[0].text`
Avec le thinking actif, le premier bloc est souvent un bloc `thinking`. Ce raccourci, courant dans les vieux exemples, plante ou affiche du vide. Parcours les blocs et filtre sur `block.type == "text"`. Et renvoie toujours `response.content` **entier** dans l'historique : les blocs `thinking` vides portent le raisonnement chiffré que Claude reprendra.
:::

## Anatomie d'une réponse et de sa facture

```json
{
  "id": "msg_01...",
  "role": "assistant",
  "content": [{"type": "text", "text": "Le préavis est de trois mois."}],
  "stop_reason": "end_turn",
  "stop_details": null,
  "usage": {
    "input_tokens": 420,
    "cache_read_input_tokens": 5800,
    "cache_creation_input_tokens": 0,
    "output_tokens": 310,
    "output_tokens_details": {"thinking_tokens": 240}
  }
}
```

Le contexte réel de cet appel est de 420 + 5 800 + 0 = **6 220 tokens** d'entrée. Et sur 310 tokens de sortie facturés, 240 sont du thinking que l'utilisateur n'a pas vu. Un tableau de bord qui ne suit que `input_tokens` et la longueur du texte affiché rate l'essentiel.

::: example Budget d'une conversation, calcul complet
Une conversation de 20 tours. Outils et system : 6 000 tokens fixes. Chaque tour ajoute une question de 200 tokens et une réponse de 600.

- **Partie fixe** : 20 × 6 000 = 120 000 tokens.
- **Questions du tour courant** : 20 × 200 = 4 000 tokens.
- **Historique relu** : 800 × (0 + 1 + … + 19) = 800 × 190 = 152 000 tokens.
- **Entrée totale** : 276 000 tokens, pour seulement 12 000 tokens de sortie.

À 10 000 conversations par jour, avec un modèle à 2 $ et 10 $ par million (tarif de Sonnet 5.6 en décembre 2026) : 5 520 $ d'entrée et 1 200 $ de sortie. **L'entrée fait 82 % de la facture.**

- **Réponses deux fois plus courtes** (300 tokens). La sortie tombe à 600 $ et l'historique relu à 95 000 tokens, donc l'entrée à 4 380 $.
- **Cache automatique**, si les tours se suivent à moins de 5 minutes. Seuls 21 400 tokens sont écrits (à 1,25 fois le prix d'entrée), les 254 600 autres sont relus (à 0,05 fois sur ce modèle). L'entrée d'une conversation coûte alors autant que 39 480 tokens au prix normal, soit 790 $ par jour au total.
:::

```stack
title: Même charge : le cache divise la facture par trois, des réponses courtes l'allègent d'un quart
caption: Le cache attaque l'entrée. Les réponses courtes réduisent la sortie, puis l'entrée de tous les tours suivants.
row "Sans rien changer : 6 720 $"
seg "outils et system" 2400 claude "2 400 $"
seg "historique et questions" 3120 data "3 120 $"
seg "sortie" 1200 code "1 200 $"
row "Réponses deux fois plus courtes : 4 980 $"
seg "outils et system" 2400 claude "2 400 $"
seg "historique et questions" 1980 data "1 980 $"
seg "sortie" 600 code "600 $"
seg "économisé" 1740 plain
row "Cache automatique : 1 990 $"
seg "entrée" 790 claude "790 $"
seg "sortie" 1200 code "1 200 $"
seg "économisé" 4730 plain
```

Lis ce genre de calcul dans cet ordre : quelle part se répète à l'identique (candidate au cache), quelle part s'accumule (candidate à la compaction, c'est-à-dire un résumé de l'historique, ou à des réponses plus courtes), quelle part est générée (candidate à l'effort). Deux budgets se croisent : les tokens **par appel** (limités par la fenêtre) et les tokens **par jour** (appels × tokens, donc la facture et les rate limits). Le reste du raisonnement est dans [le prompt caching](#/m/prompt-caching) et [contexte et mémoire](#/m/contexte-memoire).

## `stop_reason` : pourquoi Claude s'est arrêté

Une requête réussie au sens HTTP peut s'être terminée de huit façons, qui n'appellent pas la même réaction. Réessayer une troncature à l'identique produit la même troncature, facturée une deuxième fois.

| `stop_reason` | Ce qui s'est passé | Quoi faire |
|---|---|---|
| `end_turn` | Claude a fini | Utiliser la réponse |
| `tool_use` | Claude demande un ou plusieurs outils | Exécuter, renvoyer les `tool_result`, rappeler l'API |
| `stop_sequence` | Une de tes séquences d'arrêt est sortie | Lire le champ `stop_sequence` pour savoir laquelle |
| `max_tokens` | Le plafond de la requête est atteint | Relever le plafond, baisser l'effort ou faire continuer. **Ne pas exécuter** un `tool_use` coupé |
| `model_context_window_exceeded` | La fenêtre du modèle est pleine | Traiter comme tronqué, puis réduire le contexte. Relever `max_tokens` n'y change rien |
| `pause_turn` | La boucle d'outils serveur a atteint sa limite d'itérations | Renvoyer la réponse telle quelle en `assistant`, avec les mêmes outils et le même `container` s'il y en a un, sans ajouter de message `user` |
| `refusal` | Un classifieur de sûreté a décliné | Lire `stop_details.category` (parfois `null`), ne rien exécuter, router vers un modèle de fallback (secours) ou un humain |
| `schema_enforcement_failed` | La sortie n'a jamais respecté le schéma | Jeter la réponse, n'exécuter aucun outil, réessayer une fois, puis revoir le schéma et le prompt |

La liste s'allonge avec le temps. Une neuvième valeur existe déjà en bêta : `server_timeout`, une réponse coupée par la limite de temps du serveur. Prévois toujours une branche par défaut qui s'arrête proprement et journalise la valeur inconnue.

```flow
title: D'abord le statut HTTP, ensuite stop_reason
dir: TB
node h "Statut HTTP ?" plain
node e4 "400 à 404, 413\ncorriger, sans réessayer" danger
node e5 "429 et 5xx\nattendre puis réessayer" data
node s "stop_reason ?" plain
node fin "Terminé\nend_turn\nstop_sequence" ok
node cont "À poursuivre\ntool_use\npause_turn" code
node non "Rien à exploiter\nn'exécuter aucun outil" danger
node tronc "Tronqué\nmax_tokens\nfenêtre pleine" data
node ref "À jeter\nrefusal\nschéma non tenu" data
node inc "Valeur inconnue\ns'arrêter, journaliser" human
h -> e4 "ta requête"
h -> e5 "débit ou service"
h -> s "200"
s -> fin
s -> cont
s -> non "tout le reste"
non -> tronc
non -> ref
non -> inc "par défaut"
```

```python
match response.stop_reason:
    case "end_turn" | "stop_sequence":
        return texte(response)
    case "tool_use":
        return executer_outils(response)
    case "pause_turn":
        return reprendre(response)               # append tel quel, nombre de reprises borné
    case "max_tokens":
        raise SortieTronquee(response._request_id)
    case "model_context_window_exceeded":
        raise ContextePlein(response._request_id)
    case "refusal":
        raise Refus(response.stop_details.category)
    case autre:
        raise ArretInattendu(autre)
```

::: trap Une réponse vide avec `end_turn`
Après des résultats d'outils, Claude peut rendre une réponse sans contenu. La cause habituelle est un bloc `text` ajouté juste après les `tool_result`, ou une réponse déjà terminée renvoyée sans changement. Corrige la structure des messages avant d'ajouter un « Continue ».
:::

## Les erreurs HTTP

| Code | Type | Classe | Réaction |
|---|---|---|---|
| 400 | `invalid_request_error` | Ta requête | Corriger. Réessayer à l'identique échouera toujours |
| 401, 403 | `authentication_error`, `permission_error` | Tes droits | Corriger l'identifiant ou l'accès |
| 402 | `billing_error` | Ta facturation | Régler le moyen de paiement |
| 404 | `not_found_error` | ID ou accès | Modèle retiré, mal écrit ou non ouvert à ton organisation |
| 413 | `request_too_large` | Taille en octets | Réduire images et documents |
| 429 | `rate_limit_error` | Ton débit | Attendre `retry-after`, puis lisser |
| 500, 504 | `api_error`, `timeout_error` | Le service | Réessayer avec backoff ; passer en streaming pour les longues sorties |
| 529 | `overloaded_error` | Capacité globale | Réessayer, puis dégrader ou changer de modèle |

Trois subtilités qui font la différence :

- **Le SDK réessaie déjà.** Par défaut, deux tentatives de plus sur les erreurs réseau, 408, 409, 429 et 5xx, en respectant `retry-after`. Si ton code et ton maillage Istio réessaient aussi, les étages se multiplient. Garde un seul étage de retry, avec un plafond.
- **Un 429 n'est pas toujours un problème de débit.** S'il porte le code d'erreur `enforced_spend_limit_reached`, c'est un plafond de dépense mensuel. Attendre quelques secondes n'y changera rien. Une limite de dépense que tu as fixée toi-même renvoie, elle, un 400 (sauf sur le workspace Claude Code, où elle peut renvoyer un 429).
- **Dépasser la fenêtre dès l'entrée donne un 400** (« prompt is too long »). La dépasser pendant la génération donne un 200 avec `model_context_window_exceeded`.

```flow
title: Trois étages de retry : un seul appel devient 45 requêtes pendant l'incident
dir: LR
node a "Ta boucle\n5 essais" code
node b "Le SDK\n3 essais" code
node c "Istio\n3 essais" code
node d "API Claude\ndéjà saturée" danger
a -> b "5"
b -> c "15"
c -> d "45"
```

## Quand réessayer ne suffit plus

Un retry couvre une panne de quelques secondes. Si elle dure, trois mécanismes prennent le relais.

1. **Circuit breaker** : après une série de 529, 5xx ou timeouts, ton code cesse d'appeler ce modèle pendant un moment. Un refus ou un 400 ne doit jamais l'ouvrir, sinon un seul utilisateur aux demandes refusées coupe le service pour tous.
2. **Fallback** : ton code bascule vers une autre cible. Laquelle dépend de ce qui échoue.
3. **Dégradation** : quand aucune cible ne répond, le service rend moins mais le dit : résultat différé, réponse déjà connue, passage à un humain.

```flow
title: La nature de la panne désigne la cible du fallback
dir: TB
node q "Qu'est-ce qui échoue ?" plain
node a "Lisser ou différer\nle quota est le tien" data
node b "Autre modèle\névalué à l'avance" claude
node c "Autre région\nou plateforme" ext
node d "Autre modèle évalué\nou un humain" human
q -> a "429"
q -> b "529 sur un modèle"
q -> c "toute la plateforme"
q -> d "refusal"
```

Un fallback est un changement de modèle en urgence. Le cache repart de zéro, un paramètre accepté par le premier modèle peut être refusé par le second, et la qualité change. Fais donc passer tes evals (tests de qualité rejouables) à la cible **avant** l'incident. Les réglages et l'idempotence sont dans [fiabilité](#/m/fiabilite).

## Le streaming

En streaming, la réponse arrive en événements SSE. L'intérêt est double : l'utilisateur voit le premier mot tout de suite, et les longues générations ne meurent pas sur un timeout de connexion inactive. Le SDK refuse d'ailleurs un appel sans streaming s'il estime qu'il dépassera dix minutes.

```seq
title: En streaming, stop_reason n'arrive qu'à la fin
actor c "Ton code" code
actor a "API Messages" claude
c -> a "requête, stream activé"
a --> c "message_start"
a --> c "content_block_start"
a --> c "content_block_delta, répété"
a --> c "content_block_stop"
a --> c "message_delta : stop_reason et usage"
a --> c "message_stop"
note c "n'agir qu'après stop_reason" danger
```

- `stop_reason` n'est connu qu'à la fin, dans `message_delta`. Avant, tu ne sais pas si la réponse est complète.
- Une erreur peut arriver **après** le HTTP 200, sous forme d'événement `error`. Le SDK ne réessaie pas dans ce cas : c'est à ton code de le faire.
- Après une coupure réseau, sur les modèles récents, tu relances avec un message `user` qui contient le texte déjà reçu et demande de continuer. Un bloc `tool_use` ou `thinking` partiel ne se récupère pas. Une sortie structurée coupée se jette.

## Obtenir une forme fiable : structured outputs

« Réponds uniquement en JSON » marche presque toujours, et c'est le « presque » qui réveille l'astreinte. Les structured outputs contraignent la génération avec un schéma JSON. Il y a deux variantes, qui peuvent coexister :

| Besoin | Mécanisme |
|---|---|
| La **réponse finale** suit un schéma | `output_config.format` avec `type: "json_schema"` |
| Les **arguments d'un outil** suivent son schéma | `strict: true` sur l'outil |

```python
class Facture(BaseModel):
    fournisseur: str
    montant_ttc: float
    echeance: str | None      # une place prévue pour « absent du document »

try:
    r = client.messages.parse(
        model="claude-sonnet-5-6", max_tokens=4000,
        messages=[{"role": "user", "content": texte_facture}],
        output_format=Facture,
    )
except ValidationError:       # pydantic : le JSON a été coupé ou ne suit pas le schéma
    mettre_de_cote(texte_facture)
else:
    if r.stop_reason == "end_turn":
        enregistrer(r.parsed_output)
```

Ce que le schéma ne fait pas :

- Il ne garantit pas que la valeur est **vraie**. Un montant faux au bon format passe.
- Il n'impose pas tout. Une longueur de chaîne est acceptée mais pas contrôlée. Une borne numérique (`minimum`, `maximum`) dans un schéma brut donne un 400. Vérifie les deux dans ton code.
- Il ne protège pas d'une réponse coupée (`max_tokens`) ou refusée. Vérifie `stop_reason` **avant** de parser. `messages.parse()` parse pour toi, donc attrape son exception, ou passe par `create()`.
- Il peut, rarement, ne pas être respecté. Les modèles postérieurs à la génération 5.5 le signalent par `schema_enforcement_failed`. Les autres, dont Haiku 5.5, ne disent rien : valide la sortie dans ton code.
- Sans place pour `null`, il pousse Claude à inventer un champ manquant.

L'API compile le schéma avant de lancer Claude, ce qui peut ralentir la réponse, surtout avec un gros schéma modifié. Trop de schémas différents finissent même en 429. Garde donc des schémas stables, et n'en génère pas un par requête.

## Citations, PDF et images

**Citations.** Avec `citations: {"enabled": true}` sur tes documents, chaque affirmation arrive avec un pointeur vers la source : caractères pour un texte, pages pour un PDF. L'API extrait elle-même le passage cité, donc le pointeur est toujours valide. L'activation vaut pour **tous** les documents de la requête ou pour aucun. Un pointeur valide ne prouve pas que la conclusion est juste, mais il rend la vérification possible. C'est un outil central de [l'ancrage](#/m/ancrage).

**Incompatibilité à retenir** : citations et `output_config.format` ensemble donnent un 400, parce que les citations s'intercalent dans le texte. Si tu veux des champs **et** leur source, demande une ligne par champ avec citation, puis parse les lignes dans ton code.

**PDF.** Un PDF passe dans un bloc `document`. Chaque page est aussi convertie en image côté serveur, à une taille que tu ne choisis pas. Une page de scan presque vide coûte donc des tokens : compte avant d'envoyer. Claude peut citer le texte d'un PDF, pas ses images : un scan sans texte extractible ne donne aucune citation.

**Images.** Le coût dépend de la surface, pas du contenu : environ un token par carré de 28 × 28 pixels. Une capture en 1280 × 720 coûte autour de 1 200 tokens, une capture en 1920 × 1080 autour de 2 700. Au-delà de 4 784 tokens, 1 568 sur les modèles antérieurs à la génération 4.7, l'API réduit elle-même l'image. Réduis l'image à la résolution dont la tâche a besoin.

## Compter avant d'envoyer, ou envoyer plus tard

`POST /v1/messages/count_tokens` reçoit tes messages, ton system prompt et tes outils, et **estime** les tokens d'entrée **sans lancer le modèle**. Sers-t'en comme d'un admission controller : tu comptes un document fourni par un utilisateur, et tu refuses, découpes ou routes avant de payer. Le compte dépend du modèle, donc passe l'ID que tu utiliseras. Deux limites : images et PDF doivent être en base64, et la plupart des outils serveur sont refusés.

La **Message Batches API** traite les mêmes requêtes en différé, dans les 24 heures, à moitié prix. Les outils serveur y fonctionnent. Un appel à **ton** outil demande une nouvelle requête, donc pas de boucle d'agent : voir [débit et capacité](#/m/debit-capacite).

::: case Zéro erreur affichée, 6 % de dossiers vides
**Situation.** Un service extrait des données de contrats avec un schéma de sortie. Le tableau de bord affiche 100 % de HTTP 200. Pourtant, 6 % des dossiers arrivent vides en base. L'équipe a ajouté trois tentatives quand le parsing échoue. Le coût a monté de 15 %, et le taux de dossiers vides n'a presque pas bougé.

**Ce qu'on élimine.** Ce n'est pas un problème de débit ni de disponibilité : il n'y a ni 429 ni 5xx. Ce n'est pas un défaut aléatoire : réessayer à l'identique échoue de la même façon, donc la cause est déterministe.

**Ce qu'on vérifie.** On regroupe les échecs par `stop_reason`. Résultat : 4,5 % de `max_tokens`, sur les contrats les plus longs, où le thinking consomme la limite avant le JSON. Et 1,5 % de `refusal`, sur des contrats de laboratoires de biologie.

**Décision.** Deux classes, deux remèdes. Pour `max_tokens`, relever le plafond et passer en streaming. Pour `refusal`, ne pas réessayer le même modèle : router vers un modèle de fallback déjà évalué, puis vers une file humaine. Le parsing n'a lieu que si `stop_reason` vaut `end_turn`. On ajoute une métrique par valeur de `stop_reason` et une alerte sur sa dérive.

**Ce qu'on n'a pas fait.** Changer de tier n'aurait pas supprimé la troncature. Durcir le prompt (« réponds toujours en JSON ») n'agit ni sur un plafond de tokens, ni sur un classifieur.
:::

## Pièges d'examen

- **« Ajouter un retry avec backoff »** est juste pour 429 et 5xx, faux pour `max_tokens`, `refusal` et 400.
- **« Relever `max_tokens` »** est faux pour `model_context_window_exceeded` : la limite atteinte est celle du modèle. Il faut réduire le contexte.
- **« Le schéma garantit l'exactitude »** est faux. Il garantit la forme d'une réponse complète.
- **« Basculer vers un autre modèle »** pendant une surcharge n'est juste que si ce modèle a été évalué avant.
- **« Refus » et « erreur »** se ressemblent dans un énoncé. Un refus est un HTTP 200, invisible pour un SLI fondé sur les codes HTTP.
- **Raccourcir les réponses** réduit aussi l'entrée des tours suivants. C'est souvent le levier oublié d'une question sur le coût d'une conversation.
- Quand l'énoncé veut des sources vérifiables **et** du JSON strict dans le même appel, repère l'incompatibilité.

## Fiche de révision

| À savoir | Valeur ou règle |
|---|---|
| État | Aucun côté serveur. Tout l'historique est renvoyé |
| Coût d'entrée cumulé | Augmente comme le carré du nombre de tours |
| Contexte réel | `input_tokens` + lecture + écriture de cache |
| Thinking | Facturé en sortie, inclus dans `max_tokens` |
| Lire la réponse | Par type de bloc, jamais `content[0]` |
| Rejouer l'historique | `response.content` entier, blocs `thinking` compris |
| `tool_use` | Exécuter et renvoyer les résultats |
| `pause_turn` | Renvoyer la réponse telle quelle, sans message `user` |
| `max_tokens` | Relever ou baisser l'effort ; jamais à l'identique |
| `model_context_window_exceeded` | Réduire le contexte |
| `refusal` | HTTP 200 ; `stop_details.category` ; fallback évalué ou humain |
| 429, 5xx | Réessayer, sauf plafond de dépense. Le SDK le fait déjà deux fois. Un seul étage de retry |
| Panne qui dure | Circuit breaker, puis fallback évalué, puis dégradation annoncée |
| 400 à 404, 413 | Corriger, ne pas réessayer |
| Erreur en plein stream | Après un 200, non réessayée par le SDK |
| Schéma de sortie | Forme garantie si `end_turn`, pas la vérité |
| Citations + schéma JSON | Incompatibles, 400 |
| Image | Largeur × hauteur / 784 tokens environ |

**Le réflexe** : statut HTTP, puis `stop_reason`, puis contenu. Dans cet ordre, à chaque appel.
