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

- L'API est **sans état** (*stateless*). À chaque tour, tu renvoies les outils, le system prompt et tout l'historique, et tu repaies tout en entrée.
- Une réponse est une **liste de blocs** (`thinking`, `text`, `tool_use`…). Lis-la par type de bloc, jamais par position.
- Un HTTP 200 ne veut pas dire que le travail est fait. Le champ **`stop_reason`** dit pourquoi Claude s'est arrêté, et chaque valeur a son propre remède.
- **Ne confonds jamais trois sortes d'échec** : l'erreur HTTP (429 si tu dépasses ton quota, 529 si le service est surchargé), le refus (`refusal`, en HTTP 200) et la troncature (*truncation*), c'est-à-dire une réponse coupée (`max_tokens`, `model_context_window_exceeded`, en HTTP 200 aussi).
- Les **structured outputs** (sorties structurées) imposent la forme d'une réponse complète, à de rares exceptions près. Ils ne garantissent ni que son contenu est vrai, ni qu'elle arrive en entier.

## Une fonction sans mémoire

Tu demandes à Claude « Quelle est la capitale du Pérou ? », puis « Et sa population ? ». Claude comprend la deuxième question parce que ton code a renvoyé la première, sa réponse, puis la nouvelle question. Le serveur n'a rien gardé entre les deux.

```stack
title: À chaque tour, tu renvoies tout ce qui précède
caption: Q veut dire question, R réponse. Une couleur garde son sens d'un tour à l'autre. Les outils et le system prompt reviennent à chaque tour, et l'historique s'allonge.
row "Tour 1"
seg "outils et system prompt" 30 claude
seg "question du tour" 14 human
seg "place des tours suivants" 36 plain
row "Tour 2"
seg " " 30 claude
seg "Q1 + R1" 18 data
seg " " 14 human
seg "" 18 plain
row "Tour 3"
seg " " 30 claude
seg "Q1 + R1 + Q2 + R2" 36 data
seg " " 14 human
```

Cette absence de mémoire a un avantage : n'importe quelle instance de ton service peut traiter le tour suivant, comme un backend HTTP classique, à condition que l'historique soit dans un stockage partagé. Elle a aussi un prix : le coût d'entrée cumulé d'une conversation augmente à peu près comme le **carré** du nombre de tours.

::: note Une exception en bêta
Les *message threads* gardent la conversation côté serveur pendant une courte durée, pour t'éviter de la renvoyer. Ils ne changent ni le prix ni la taille du contexte. Ils expirent vite (compte 5 minutes) et manquent sur certaines plateformes, comme Bedrock : ton code garde donc toujours l'historique complet.
:::

## Anatomie d'une requête

```python
import anthropic
client = anthropic.Anthropic()

response = client.messages.create(
    model="claude-opus-5-6",
    max_tokens=16000,                                  # plafond dur de sortie, thinking compris
    system="Tu réponds aux questions sur nos contrats.",  # consignes de l'opérateur
    messages=[
        {"role": "user", "content": "Quel est le préavis du contrat 118 ?"},
    ],
    output_config={"effort": "medium"},
    stop_sequences=["<FIN>"],                          # Claude s'arrête s'il écrit ce texte
)
```

| Champ | Rôle | À savoir |
|---|---|---|
| `model` | ID du modèle | Il désigne une version figée (*snapshot*), sauf les alias des anciens modèles, comme `claude-haiku-4-5`. Voir [les modèles](#/m/modeles) |
| `max_tokens` | Plafond de sortie de **cette** requête | Obligatoire. Claude ne connaît pas ce plafond : sa réponse est coupée net |
| `system` | Consignes de l'opérateur | Ce champ est à part, et Claude le lit avant `messages` |
| `messages` | Historique complet | Deux messages de suite du même rôle sont fusionnés |
| `tools`, `tool_choice` | Outils disponibles et consigne de choix | Voir [les outils](#/m/tool-use) |
| `output_config` | `effort` et `format` (schéma de sortie) | Changer `format` en cours de conversation invalide le cache. Changer `effort` peut l'invalider aussi |
| `stream` | Réponse envoyée morceau par morceau | À utiliser dès que la sortie peut être longue |

Avec des outils serveur (*server tools*, exécutés par Anthropic), une requête peut appeler le modèle plusieurs fois. `max_tokens` borne alors chaque appel, et la sortie totale facturée peut le dépasser.

### Les rôles

- **`user`** : ce que dit l'utilisateur, et aussi les **résultats d'outils**, car tout ce qui vient de l'extérieur du modèle passe par ce rôle.
- **`assistant`** : ce que Claude a produit. Tu le renvoies tel quel.
- **`system`** dans `messages` : une consigne d'opérateur ajoutée en cours de route, sur les modèles récents. Elle a l'autorité de l'opérateur sans toucher au début du prompt, donc sans invalider le [cache](#/m/prompt-caching).

À partir de la génération 4.6, les modèles refusent un dernier message `assistant` commencé à leur place (*prefill*). Pour imposer un format, utilise un schéma de sortie.

### Les blocs de contenu

`content` est une chaîne ou une liste de blocs typés.

| Bloc | Qui l'écrit | Contenu |
|---|---|---|
| `text` | toi ou Claude | Du texte, avec des `citations` éventuelles |
| `image`, `document` | toi | Image, PDF ou texte, en base64, par URL ou par `file_id`. Bedrock et l'offre Google Cloud gérée par Google n'acceptent ni URL ni `file_id` |
| `search_result` | toi | Extrait trouvé par ta recherche, que Claude peut citer |
| `thinking` | Claude | Résumé du raisonnement ou texte vide, avec une `signature` chiffrée |
| `tool_use` | Claude | Demande d'appel : `id`, `name`, `input` |
| `tool_result` | toi | Résultat, relié par `tool_use_id` |

::: trap `response.content[0].text`
Avec le thinking actif, le premier bloc est souvent un bloc `thinking`. Ce raccourci, courant dans les vieux exemples, lève une erreur ou affiche du vide. Parcours les blocs et filtre sur `block.type == "text"`. Renvoie aussi `response.content` **entier** dans l'historique : même vides, les blocs `thinking` portent le raisonnement chiffré que Claude reprendra.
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

Le contexte réel de cet appel est de 420 + 5 800 + 0 = **6 220 tokens** d'entrée. Sur 310 tokens de sortie facturés, 240 sont du thinking que l'utilisateur n'a pas vu. Un tableau de bord qui ne suit que `input_tokens` et la longueur du texte affiché rate l'essentiel.

::: example Budget d'une conversation, calcul complet
Une conversation compte 20 tours. Les outils et le system prompt font 6 000 tokens, fixes. Chaque tour ajoute une question de 200 tokens et une réponse de 600, thinking compris : les modèles récents gardent ces blocs dans l'historique.

- **Outils et system prompt** : 20 × 6 000 = 120 000 tokens.
- **Questions du tour courant** : 20 × 200 = 4 000 tokens.
- **Historique relu** : 800 × (0 + 1 + … + 19) = 800 × 190 = 152 000 tokens.
- **Entrée totale** : 276 000 tokens, pour seulement 12 000 tokens de sortie.

À 10 000 conversations par jour, avec un modèle à 2 $ et 10 $ par million (tarif de Sonnet 5.6 en décembre 2026) : 5 520 $ d'entrée et 1 200 $ de sortie. **L'entrée fait 82 % de la facture.**

- **Avec des réponses deux fois plus courtes** (300 tokens), la sortie tombe à 600 $ et l'historique relu à 95 000 tokens, donc l'entrée à 4 380 $.
- **Avec le cache automatique**, si les tours se suivent à moins de 5 minutes, seuls 21 400 tokens sont écrits en cache (à 1,25 fois le prix d'entrée). Les 254 600 autres sont relus (à 0,05 fois ce prix sur ce modèle). L'entrée d'une conversation coûte alors autant que 39 480 tokens au prix normal, soit 790 $ par jour en tout.
:::

```stack
title: Le cache divise la facture par plus de trois, des réponses courtes l'allègent d'un quart
caption: Coût par jour de 10 000 conversations de 20 tours. Le cache réduit l'entrée. Les réponses courtes réduisent la sortie, puis l'entrée de tous les tours suivants.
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

Pour réduire une facture, pose trois questions dans l'ordre. Quelle part se répète à l'identique ? Mets-la en cache. Quelle part s'accumule ? Raccourcis les réponses, ou résume l'historique (compaction). Quelle part est générée ? Baisse l'effort. Surveille aussi deux budgets : les tokens **par appel**, limités par la fenêtre, et les tokens **par jour**, qui font la facture et consomment les rate limits. La suite est dans [le prompt caching](#/m/prompt-caching) et [contexte et mémoire](#/m/contexte-memoire).

## `stop_reason` : pourquoi Claude s'est arrêté

Une requête en HTTP 200 peut se terminer de huit façons, et chacune demande une réaction différente. Par exemple, relancer à l'identique une requête tronquée produit en général la même troncature, facturée une deuxième fois.

| `stop_reason` | Ce qui s'est passé | Quoi faire |
|---|---|---|
| `end_turn` | Claude a fini | Utiliser la réponse |
| `tool_use` | Claude demande un ou plusieurs outils | Exécuter, renvoyer les `tool_result`, rappeler l'API |
| `stop_sequence` | Claude a écrit une de tes séquences d'arrêt | Lire le champ `stop_sequence` pour savoir laquelle |
| `max_tokens` | Le plafond de la requête est atteint | Relever le plafond, baisser l'effort ou faire continuer. **Ne pas exécuter** un `tool_use` coupé |
| `model_context_window_exceeded` | La fenêtre du modèle est pleine | Traiter la réponse comme tronquée, puis réduire le contexte. Relever `max_tokens` n'y change rien |
| `pause_turn` | La boucle d'outils serveur a atteint sa limite d'itérations | Renvoyer la réponse telle quelle en `assistant`, avec les mêmes outils et le même `container` s'il y en a un, sans ajouter de message `user` |
| `refusal` | Claude a refusé de répondre, pour raison de sûreté | Lire `stop_details.category` (parfois `null`), ne rien exécuter, passer à un modèle de fallback (secours) ou à un humain. Pour `reasoning_extraction`, corriger plutôt le prompt, qui demande à Claude de recopier son raisonnement |
| `schema_enforcement_failed` | La sortie ne respecte pas ton schéma, un cas rare | Jeter la réponse, n'exécuter aucun outil, réessayer une fois, puis revoir le schéma et le prompt |

La liste s'allonge avec le temps. Des fonctions en bêta ajoutent déjà leurs valeurs, comme `server_timeout`, pour une réponse coupée par la limite de temps du serveur. Prévois toujours une branche par défaut, qui s'arrête proprement et journalise la valeur inconnue.

```flow
title: Lis d'abord le statut HTTP, ensuite stop_reason
caption: stop_reason dit pourquoi Claude s'est arrêté. Une coupure, c'est max_tokens ou model_context_window_exceeded. En rouge, les cas où renvoyer la même requête ne sert à rien.
dir: TB
node h "Statut HTTP ?" plain
node e4 "Corriger la requête\nsans réessayer" danger
node e5 "Attendre\npuis réessayer" data
node s "stop_reason ?" plain
node fin "Utiliser la réponse" ok
node cont "Continuer la boucle" code
node non "N'exécuter aucun outil\npuis appliquer le remède" danger
node inc "S'arrêter\net journaliser" human
h -> e4 "400 à 404, 413"
h -> e5 "429, 5xx"
h -> s "200"
s -> fin "end_turn, stop_sequence"
s -> cont "tool_use, pause_turn"
s -> non "coupure, refus, schéma"
s -> inc "valeur inconnue"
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
    case "schema_enforcement_failed":
        raise SortieHorsSchema(response._request_id)   # jeter, réessayer une fois
    case autre:
        raise ArretInattendu(autre)
```

::: trap Une réponse vide avec `end_turn`
Après des résultats d'outils, Claude peut rendre une réponse sans contenu. La cause habituelle est un bloc `text` ajouté juste après les `tool_result`, ou une réponse déjà terminée renvoyée sans changement. Corrige la structure des messages avant d'ajouter un « Continue ».
:::

## Les erreurs HTTP

| Code | Type | Classe | Réaction |
|---|---|---|---|
| 400 | `invalid_request_error` | Ta requête | La corriger avant de la renvoyer |
| 401, 403 | `authentication_error`, `permission_error` | Tes droits | Corriger l'identifiant ou l'accès |
| 402 | `billing_error` | Ta facturation | Corriger le moyen de paiement (dans AWS Marketplace pour Claude Platform on AWS) |
| 404 | `not_found_error` | L'ID ou l'accès | Vérifier que le modèle existe encore, qu'il est bien écrit et ouvert à ton organisation |
| 413 | `request_too_large` | La taille en octets | Réduire les images et les documents |
| 429 | `rate_limit_error` | Ton débit, le plus souvent | Attendre la durée indiquée par l'en-tête `retry-after`, puis étaler les appels |
| 500, 504 | `api_error`, `timeout_error` | Le service | Réessayer avec backoff, et passer en streaming pour les longues sorties |
| 529 | `overloaded_error` | La capacité globale | Réessayer, puis changer de modèle ou dégrader le service |

Retiens trois subtilités :

- **Le SDK réessaie déjà.** Par défaut, il fait deux tentatives de plus après une erreur réseau, un 408, un 409, un 429 ou un 5xx, en respectant `retry-after`. Si la réponse porte l'en-tête `x-should-retry`, il suit d'abord cette consigne. Si tu appelles l'API sans SDK, fais de même. Si ton code et ton maillage Istio réessaient aussi, les essais se multiplient d'un étage à l'autre. Garde un seul étage de retry, avec un plafond.
- **Un 429 n'est pas toujours un problème de débit.** S'il porte le code d'erreur `enforced_spend_limit_reached`, tu as atteint le plafond de dépense mensuel de ton palier d'usage. Il arrive sans `retry-after`, et attendre quelques secondes n'y changera rien. Managed Agents renvoie le même 429 sans ce code, donc borne toujours tes tentatives. Une limite de dépense que tu as fixée toi-même renvoie plutôt un 400 (sauf sur le workspace Claude Code, où elle peut renvoyer un 429).
- **Dépasser la fenêtre dès l'entrée donne un 400** (« prompt is too long »). La dépasser pendant la génération donne un 200 avec `model_context_window_exceeded`.

```flow
title: Trois étages de retry : un seul appel devient 45 requêtes pendant l'incident
caption: Tous les essais échouent, donc chaque étage épuise les siens : 5 × 3 × 3 = 45. Istio est ici le maillage réseau qui relaie tes appels.
dir: LR
node a "Ta boucle\n5 essais" code
node b "Le SDK\n3 essais" code
node c "Istio\n3 essais" code
node d "API Claude\ndéjà saturée" danger
a -> b "5 appels"
b -> c "15 appels"
c -> d "45 appels"
```

## Quand réessayer ne suffit plus

Un retry couvre une panne de quelques secondes. Si elle dure, trois mécanismes prennent le relais.

1. **Circuit breaker** : après une série de 529, 5xx ou timeouts, ton code cesse d'appeler ce modèle pendant un moment. Un refus ou un 400 ne doit jamais l'ouvrir, sinon un seul utilisateur aux demandes refusées coupe le service pour tous.
2. **Fallback** : ton code bascule vers une autre cible, choisie selon ce qui échoue.
3. **Dégradation** : quand aucune cible ne répond, le service offre moins et le dit. Il diffère le résultat, donne une réponse déjà connue ou passe la main à un humain.

```flow
title: La nature de l'échec dit si un fallback aide, et vers quelle cible
caption: Un 429 dit que tu as atteint ton propre quota, un 529 que le service est surchargé, un refusal que Claude a refusé la demande. Un modèle évalué a déjà passé tes tests de qualité.
dir: TB
node q "Qu'est-ce qui échoue ?" plain
node a "Étaler tes appels\npas de fallback" data
node b "Autre modèle\névalué à l'avance" claude
node c "Autre région\nou plateforme" ext
node d "Autre modèle évalué\nou un humain" human
q -> a "429, ton quota"
q -> b "529 sur un modèle"
q -> c "toute la plateforme"
q -> d "refusal"
```

Un fallback est un changement de modèle en urgence. Le cache repart de zéro, un paramètre accepté par le premier modèle peut être refusé par le second, et la qualité change. Fais donc passer tes evals (tests de qualité rejouables) à la cible **avant** l'incident. Les réglages et l'idempotence sont dans [fiabilité](#/m/fiabilite).

## Le streaming

En streaming, la réponse arrive par petits événements SSE (*server-sent events*), sauf sur `bedrock-runtime`, un point d'accès de Bedrock qui a son propre format. L'utilisateur voit le premier mot sans attendre la fin, et un timeout de connexion inactive ne coupe plus les longues réponses. Le SDK refuse d'ailleurs un appel sans streaming s'il estime qu'il dépassera dix minutes.

```seq
title: En streaming, stop_reason n'arrive qu'à la fin
caption: Le texte arrive dans les événements content_block_delta, morceau par morceau. Avant message_delta, tu ne sais pas si la réponse est complète.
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
- Une erreur peut arriver **après** le HTTP 200, sous forme d'événement `error`. Le SDK lève alors une exception sans réessayer : c'est à ton code de le faire.
- Après une coupure réseau, à partir de la génération 4.6, tu relances avec un message `user` qui contient le texte déjà reçu et demande de continuer. Un bloc `tool_use` ou `thinking` partiel ne se récupère pas. Une sortie structurée coupée se jette.

## Obtenir une forme fiable : structured outputs

« Réponds uniquement en JSON » marche presque toujours, et c'est le « presque » qui réveille l'astreinte. Les structured outputs contraignent la génération avec un schéma JSON, de deux façons qui peuvent se combiner :

| Besoin | Mécanisme |
|---|---|
| La **réponse finale** suit un schéma | `output_config.format` avec `type: "json_schema"` |
| Les **arguments d'un outil** suivent son schéma | `strict: true` sur l'outil |

```python
from pydantic import BaseModel, ValidationError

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
    mettre_de_cote(texte_facture, "json_invalide")
else:
    if r.stop_reason == "end_turn":
        enregistrer(r.parsed_output)
    else:                     # refus, coupure : parsed_output peut valoir None
        mettre_de_cote(texte_facture, r.stop_reason)
```

Un schéma a six limites :

- **Il ne garantit pas que la valeur est vraie.** Un montant faux au bon format passe.
- **Il n'impose pas tout.** L'API accepte une longueur de chaîne mais ne la contrôle pas, et une borne numérique (`minimum`, `maximum`) dans un schéma brut donne un 400. Vérifie les deux dans ton code. Avec Pydantic, le SDK le fait pour toi.
- **Il ne protège pas d'une réponse coupée ou refusée.** Vérifie `stop_reason` **avant** de lire le JSON. `messages.parse()` lit le JSON tout de suite, donc attrape son exception, ou passe par `create()`.
- **Claude ne le respecte pas toujours.** Dans ces rares cas, les modèles postérieurs à la génération 5.5 peuvent renvoyer `schema_enforcement_failed`. Les autres, dont Haiku 5.5, ne signalent rien, et peuvent changer la casse d'une valeur d'`enum` : valide la sortie dans ton code.
- **Il peut pousser Claude à inventer.** Si un champ n'accepte pas `null`, Claude risque d'inventer la valeur absente du document.
- **L'API n'accepte pas toutes les structures.** Elle refuse un schéma **récursif**, où un objet contient un objet du même type (un arbre de catégories), et un schéma **trop complexe** à compiler.

Le code HTTP te dit où chercher. Un 400 vient de ta requête : il revient à chaque envoi, tant que tu ne l'as pas corrigée. Un refus ou une coupure arrive en HTTP 200, et se lit dans `stop_reason`.

| Échec d'une sortie structurée | Où le voir | Remède |
|---|---|---|
| Schéma récursif | 400 en général, avant toute génération | Renvoyer une liste plate, où chaque élément nomme son parent, ou fixer une profondeur |
| Schéma trop complexe (`Schema is too complex for compilation`) | 400, avant toute génération | Aplatir les objets imbriqués, réduire les champs facultatifs et les unions (`anyOf`), réserver `strict` aux outils sensibles, ou couper en deux appels |
| Citations et `output_config.format` ensemble | 400, avant toute génération | Choisir l'un des deux, voir la section suivante |
| Trop de schémas différents à compiler | 429, ou 529 sur Bedrock et sur l'offre gérée par Google | Réessayer plus tard, et garder des schémas stables |
| Refus ou coupure | 200, `refusal` ou `max_tokens` | Pour un refus, un autre modèle évalué ou un humain. Pour une coupure, un plafond plus haut |
| Sortie hors du schéma | 200, `schema_enforcement_failed`, mais 400 sur Bedrock | Jeter, réessayer une fois, puis revoir le schéma |

Prends un catalogue de produits : chaque catégorie contient des sous-catégories, sans limite de profondeur. Une liste `{"id", "nom", "parent_id"}` porte la même information, sans récursion, et ton code reconstruit l'arbre. Pour réduire les champs facultatifs, on peut aussi les rendre obligatoires en acceptant `null`. Mais jusqu'à la génération 5.5, l'API accepte au plus 16 champs à plusieurs types par requête.

L'API compile le schéma avant de lancer Claude, ce qui peut ralentir la réponse, surtout après un changement dans un gros schéma. Ne crée donc pas un schéma différent à chaque requête.

## Citations, PDF et images

**Citations.** Avec `citations: {"enabled": true}` sur tes documents, les affirmations qui en viennent portent un pointeur vers la source : une plage de caractères pour un texte, des pages pour un PDF. L'API extrait elle-même le passage cité, donc un pointeur renvoie toujours à un passage réel. Elle ne garantit pas que chaque affirmation en porte un. L'activation vaut pour **tous** les documents de la requête ou pour aucun. Un pointeur valide ne prouve pas que la conclusion est juste, mais il rend la vérification possible. C'est un outil central de [l'ancrage](#/m/ancrage).

**Incompatibilité à retenir** : citations et `output_config.format` ensemble donnent un 400, parce que les citations s'intercalent dans le texte. Avec la recherche web, l'appel passe, mais le JSON n'a aucune citation. Si tu veux des champs **et** leur source, demande une ligne par champ avec citation, puis construis le JSON dans ton code et vérifie que chaque champ a la sienne.

**PDF.** Un PDF se met dans un bloc `document`. L'API convertit aussi chaque page en image, à une taille que tu ne choisis pas. Même une page presque vide coûte donc des tokens : compte-les avant d'envoyer. Claude peut citer le texte d'un PDF, pas ses images : un document scanné sans texte extractible ne donne aucune citation.

**Images.** Le coût dépend de la surface, pas du contenu : un token par carré de 28 × 28 pixels. Une capture en 1280 × 720 coûte environ 1 200 tokens, une capture en 1920 × 1080 environ 2 700. Au-delà de 4 784 tokens ou de 2 576 pixels de long, l'API réduit en général l'image elle-même. Avant la génération 4.7, ces deux limites étaient de 1 568. Réduis-la d'abord à la résolution dont la tâche a besoin.

## Compter avant d'envoyer, ou envoyer plus tard

`POST /v1/messages/count_tokens` reçoit tes messages, ton system prompt et tes outils, et **estime** les tokens d'entrée **sans lancer le modèle**. Sers-t'en comme d'un admission controller : compte les tokens du document d'un utilisateur, puis refuse-le, découpe-le ou envoie-le vers un autre modèle avant de payer. Le compte dépend du modèle, donc passe l'ID que tu utiliseras. Il y a deux limites : les images et les PDF doivent être en base64, et la plupart des outils serveur sont refusés, tout comme le MCP connector (l'API appelle elle-même un serveur MCP).

La **Message Batches API** (traitement par lots) accepte presque toutes les mêmes requêtes et les traite en différé, à moitié prix. La plupart des lots finissent en moins d'une heure, et ce qui n'est pas traité en 24 heures expire. Elle existe sur l'API Claude, Claude Platform on AWS et l'offre Google Cloud gérée par Anthropic. Les outils serveur y fonctionnent. En revanche, chaque appel à **ton** outil demande une nouvelle requête, donc un batch ne convient pas à une boucle d'agent : voir [débit et capacité](#/m/debit-capacite).

::: case Zéro erreur affichée, 6 % de dossiers vides
**Situation.** Un service extrait des données de contrats avec un schéma de sortie. Le tableau de bord affiche 100 % de HTTP 200. Pourtant, 6 % des dossiers arrivent vides en base. L'équipe a ajouté trois tentatives quand le parsing échoue. Le coût a monté de 15 %, et le taux de dossiers vides n'a presque pas bougé.

**Ce qu'on élimine.** Ce n'est pas un problème de débit ni de disponibilité : il n'y a ni 429 ni 5xx. Ce n'est pas un hasard non plus : la même requête échoue à chaque essai, donc la cause est dans la requête.

**Ce qu'on vérifie.** On regroupe les échecs par `stop_reason`. Résultat : 4,5 % de `max_tokens`, sur les contrats les plus longs, où le thinking consomme la limite avant le JSON. Et 1,5 % de `refusal`, sur des contrats de laboratoires de biologie.

**Décision.** Chaque cause a son remède. Pour `max_tokens`, on relève le plafond et on passe en streaming. Pour `refusal`, on ne réessaie pas le même modèle : on passe à un modèle de fallback déjà évalué, puis à une personne. Le code ne lit le JSON que si `stop_reason` vaut `end_turn`. On ajoute une métrique par valeur de `stop_reason`, avec une alerte quand sa part change.

**Ce qu'on n'a pas fait.** Demander des rate limits plus élevés n'aurait pas supprimé la troncature. Durcir le prompt (« réponds toujours en JSON ») n'agit ni sur un plafond de tokens, ni sur un classifieur.
:::

## Pièges d'examen

- **« Ajouter un retry avec backoff »** est juste pour un 429 de débit et un 5xx, faux pour `max_tokens`, `refusal` et 400.
- **« Relever `max_tokens` »** est faux pour `model_context_window_exceeded` : la limite atteinte est celle du modèle. Il faut réduire le contexte.
- **« Le schéma garantit l'exactitude »** est faux. Il n'agit que sur la forme d'une réponse complète.
- **« Basculer vers un autre modèle »** pendant une surcharge n'est juste que si ce modèle a été évalué avant.
- **« Refus » et « erreur »** se ressemblent dans un énoncé. Un refus est un HTTP 200, invisible pour un SLI fondé sur les codes HTTP.
- **Raccourcir les réponses** réduit aussi l'entrée des tours suivants. Une question sur le coût d'une conversation cache souvent ce levier.
- **Des sources vérifiables et du JSON strict** dans le même appel sont incompatibles.

## Fiche de révision

| À savoir | Valeur ou règle |
|---|---|
| État | Le serveur ne garde rien : tu renvoies tout l'historique |
| Coût d'entrée cumulé | Il augmente comme le carré du nombre de tours |
| Taille réelle de l'entrée | `input_tokens` + `cache_read_input_tokens` + `cache_creation_input_tokens` |
| Thinking | Il est facturé en sortie et compte dans `max_tokens` |
| Lire la réponse | Parcours les blocs par type, sans te fier à `content[0]` |
| Renvoyer l'historique | Renvoie `response.content` entier, blocs `thinking` compris |
| `tool_use` | Exécute les outils et renvoie les résultats |
| `pause_turn` | Renvoie la réponse telle quelle, sans message `user` |
| `max_tokens` | Relève le plafond ou baisse l'effort. Ne relance pas à l'identique |
| `model_context_window_exceeded` | Réduis le contexte |
| `refusal` | Il arrive en HTTP 200. Lis `stop_details.category`, puis passe à un fallback évalué ou à un humain |
| 429, 5xx | Réessaie, sauf si un plafond de dépense est atteint. Le SDK le fait déjà deux fois : garde un seul étage de retry |
| Panne qui dure | Ouvre un circuit breaker, puis bascule vers un fallback évalué, puis dégrade le service en le disant |
| 400 à 404, 413 | Corrige la requête, ne réessaie pas |
| Erreur en plein stream | Elle arrive après un 200, et le SDK ne la réessaie pas |
| Schéma de sortie | Il impose la forme quand `stop_reason` vaut `end_turn`, sauf rares exceptions, et jamais la vérité |
| Schéma récursif ou trop complexe | 400 avant toute génération. Aplatis, réduis les champs facultatifs et les unions, ou coupe en deux appels |
| Citations et schéma JSON | Ils sont incompatibles : l'API répond 400 |
| Image | Elle coûte environ largeur × hauteur / 784 tokens |

**Le réflexe** : à chaque appel, lis le statut HTTP, puis `stop_reason`, puis le contenu.
