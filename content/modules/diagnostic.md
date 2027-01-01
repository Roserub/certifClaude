---
id: diagnostic
title: Diagnostiquer une panne complexe
summary: Remonter à la première étape fautive, puis dire avec une preuve si elle vient du modèle, du harness, d'un outil ou des données.
intro: "Quand un agent donne un mauvais résultat, la cause est souvent plusieurs étapes plus tôt. On remonte la trace jusqu'à la première erreur."
minutes: 40
objectives: [D4.1, A4.5]
sources:
  - title: Stop reasons and fallback (Claude Docs)
    url: https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons
  - title: Refusal responses (Claude Docs)
    url: https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback/reference/responses
  - title: Refusals and fallback troubleshooting (Claude Docs)
    url: https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback/troubleshooting
  - title: Troubleshooting tool use (Claude Docs)
    url: https://platform.claude.com/docs/en/agents-and-tools/tool-use/troubleshooting-tool-use
  - title: Prefix checks on thinking blocks (Claude Docs)
    url: https://platform.claude.com/docs/en/build-with-claude/preserved-thinking/prefix-checks
  - title: Refusal categories (Claude Docs)
    url: https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback/reference/categories
  - title: Model IDs and versioning (Claude Docs)
    url: https://platform.claude.com/docs/en/about-claude/models/model-ids-and-versions
  - title: An update on recent Claude Code quality reports (Anthropic Engineering)
    url: https://www.anthropic.com/engineering/april-23-postmortem
  - title: A postmortem of three recent issues (Anthropic Engineering)
    url: https://www.anthropic.com/engineering/a-postmortem-of-three-recent-issues
---

## En une minute

- Une mauvaise réponse finale est un **symptôme**. Cherche dans la trace la cause première (*root cause*) : la **première** étape qui dévie, pas la dernière.
- Quatre origines à examiner : la **sortie du modèle**, le **harness** (ton code autour du modèle), un **outil**, les **données**.
- La question qui tranche le plus vite : avec exactement ce que Claude a reçu, un bon expert humain aurait-il pu répondre juste ? Si non, la panne est en amont du modèle.
- Méthode : rejouer les entrées exactes, mesurer un **taux** sur N essais, remplacer **une seule** pièce à la fois (*one variable at a time*).
- Un refusal, une réponse coupée et une réponse mal ancrée (mal appuyée sur ses sources) sont trois classes de panne différentes. Chacune a son remède. Ajouter une consigne au prompt est rarement le bon.

## Pourquoi c'est plus dur qu'un bug ordinaire

Un client reçoit cette réponse : « Votre garantie court jusqu'en mars 2028 ». La bonne date est mars 2027. L'équipe accuse une hallucination et ajoute au prompt « vérifie bien les dates ». Rien ne change. Trois jours plus tard, quelqu'un ouvre la trace : l'outil `get_warranty` a renvoyé 2028, car il compte deux fois l'extension d'un an. Claude a recopié fidèlement une donnée fausse.

Trois propriétés rendent ces pannes trompeuses.

1. **La faute et le symptôme sont séparés.** L'erreur naît à l'étape 4 et se voit à l'étape 30.
2. **Claude compense.** Il contourne un outil cassé, reformule une recherche vide, comble un trou. La panne devient une baisse de qualité au lieu d'un crash.
3. **Le même essai ne donne pas toujours le même résultat.** Un succès isolé ne prouve rien, un échec isolé non plus.

## Les quatre origines

| Origine | Ce qu'elle recouvre | Ce que tu vois dans la trace |
|---|---|---|
| **Harness** | Prompt mal assemblé, historique coupé ou mal résumé (compaction), raison d'arrêt (`stop_reason`) ignorée, mauvais modèle appelé (routing), réponse servie par un cache | Claude a reçu autre chose que ce que tu crois lui envoyer, ou ton code a mal lu sa réponse |
| **Outil** | Erreur, lenteur, résultat faux ou tronqué, description ambiguë | L'appel est correct et le résultat ne l'est pas, ou la description de l'outil se comprend de deux façons |
| **Données** | Document absent, périmé, contradictoire, ou mal retrouvé par la recherche (*retrieval*) | Le bon fait manque dans le contexte, ou une version périmée y figure |
| **Sortie du modèle** | Consigne mal comprise, contexte juste mais mal utilisé, mauvais outil choisi | L'entrée est correcte et complète, la sortie est fausse |

L'ordre du tableau est aussi l'ordre de vérification. Les trois premières lignes se contrôlent dans la trace et à la source des données. La dernière est la plus longue à prouver, et souvent la première accusée.

```flow
title: On n'accuse le modèle qu'après avoir innocenté trois suspects
caption: Lis la trace et compare avec la source, sans relancer Claude. Le premier « non » désigne l'origine. Le harness est ton code autour du modèle.
dir: TB
node q1 "Requête bien envoyée,\nréponse bien lue ?" plain
node h "Harness\nton code a déformé l'une ou l'autre" danger
node q2 "Résultats d'outils\nexacts et complets ?" plain
node o "Outil\nerreur, troncature, valeur fausse" danger
node q3 "Fait utile\nprésent et à jour ?" plain
node d "Données\ndocument absent, périmé, non retrouvé" danger
node m "Sortie du modèle\nentrée bonne, sortie fausse" claude
q1 -> h "non"
q1 -> q2 "oui"
q2 -> o "non"
q2 -> q3 "oui"
q3 -> d "non"
q3 -> m "oui"
```

::: key La question de l'expert
Imprime la requête finale telle que l'API l'a reçue. Donne-la à une personne compétente. Si elle ne peut pas trouver la bonne réponse avec ce seul texte et les mêmes outils, n'attends pas qu'un modèle la trouve.
:::

**Un cinquième cas, plus rare : le fournisseur.** Un identifiant de modèle désigne des poids figés, mais l'infrastructure qui les sert évolue. En août et septembre 2025, trois bugs de cette infrastructure ont dégradé par moments les réponses de Claude. Pense à ce cas si ton eval baisse pour un même identifiant, alors que rien n'a changé chez toi ni dans tes outils. Lis la page d'état (*status page*) du fournisseur, puis signale-lui l'écart, avec les identifiants des requêtes fautives.

## La méthode, étape par étape

### 1. Capturer les entrées exactes

Il te faut la requête **rendue** (*rendered request*) : celle qui est vraiment partie, une fois le gabarit de prompt (*prompt template*) rempli. Garde `system`, `tools`, `messages`, l'identifiant du modèle, `effort`, `max_tokens` et les en-têtes (version de l'API et bêtas). Garde aussi l'identifiant de requête (*request ID*) que l'API renvoie. Le gabarit rangé dans Git ne suffit pas, car la panne se cache souvent dans ce que le code y a inséré.

L'API Messages est sans état (*stateless*) : elle ne retient pas la conversation, donc chaque requête contient tout ce que Claude sait au départ. Dans deux cas, garde une copie en plus. Un fichier envoyé par URL ou par identifiant n'est pas dans la requête, et son contenu peut changer. Avec un *message thread* (bêta), Anthropic garde la conversation, et la requête suivante ne contient que les nouveaux messages. Le contenu d'une bonne trace est dans [la télémétrie](#/m/telemetrie).

Cherche d'abord un trou dans le texte inséré : `Le client a l'offre  et parle .` montre que deux champs étaient vides. Claude a répondu sans cette information, et aucun changement de modèle ou de consigne ne la lui rendra. Le remède est dans le code qui remplit le prompt : un champ obligatoire vide lève une erreur visible, et la requête ne part pas.

### 2. Mesurer un taux, pas un exemple

Rejoue la requête N fois et compte les échecs. Tu ne peux pas « figer » la réponse. `temperature`, qui dosait le hasard, est refusée par la version actuelle de l'API, et par les modèles récents (4.7 et suivants). Même à zéro, elle n'a jamais garanti deux réponses identiques. Tu mesures donc un taux d'échec (*failure rate*).

Combien d'essais ? Si une panne survient 1 fois sur 10, cinq essais ont 59 % de chances de ne **rien** montrer (0,9 à la puissance 5). Retiens un repère statistique, la règle des 3/N (*rule of three*) : zéro échec sur N essais signifie, avec 95 % de confiance, un taux réel inférieur à environ 3 ÷ N. Sous 30 essais, ce raccourci exagère (pour 5 essais, 3 ÷ 5 donne 60 % au lieu de 45 %) : prends les valeurs du tableau.

| Essais sans échec | Taux d'échec réel encore possible |
|---|---|
| 5 | jusqu'à 45 % environ |
| 10 | jusqu'à 26 % environ |
| 30 | jusqu'à 10 % environ |
| 100 | jusqu'à 3 % environ |

« J'ai réessayé trois fois, ça marche » n'est donc pas une correction validée. Les comparaisons entre deux versions sont traitées dans [les expériences](#/m/experiences).

### 3. Bissecter la trace

Sur 40 étapes, ne relis pas tout. Va au milieu et regarde l'état, c'est-à-dire ce que Claude croit savoir à ce moment. S'il est encore correct, la faute est après, sinon avant. C'est la bissection (*bisect*) de `git bisect`, appliquée à une conversation. Elle suppose qu'une erreur, une fois entrée, reste dans la conversation.

```stack
title: Chaque question coupe la zone suspecte en deux
caption: Une trace de 40 étapes. Après trois questions, il reste 5 étapes à lire. Cinq ou six questions suffisent pour isoler l'étape fautive.
row "Étape 20 : état encore correct"
seg "1 à 20" 20 ok "saines"
seg "21 à 40" 20 danger "suspectes"
row "Étape 30 : état déjà faux"
seg "1 à 20" 20 ok "saines"
seg "21 à 30" 10 danger "suspectes"
seg "31 à 40" 10 data "conséquences"
row "Étape 25 : état encore correct"
seg "1 à 25" 25 ok "saines"
seg "26 à 30" 5 danger "suspectes"
seg "31 à 40" 10 data "conséquences"
```

Pour confirmer, **répare et repars** : remplace le contenu fautif à l'étape suspecte par la bonne valeur, et laisse la suite se dérouler. Fais-le plusieurs fois, avec et sans la réparation. Si le résultat final devient juste, tu as trouvé la cause. S'il reste faux, cherche une autre faute plus loin.

### 4. Changer une seule variable

Chaque test échange une pièce contre une version connue comme bonne. Le reste ne bouge pas.

| Tu remplaces | Par | Si ça répare, la cause est |
|---|---|---|
| Les passages trouvés | Le bon document, placé à la main | La recherche (retrieval), ou le corpus si le document n'y est pas |
| Un résultat d'outil | La valeur exacte, vérifiée à la source | L'outil |
| Tout l'historique | Un résumé propre des faits utiles | L'accumulation de contexte |
| Le system prompt complet | La seule consigne concernée | Un conflit entre consignes |
| Le modèle ou l'effort | Un niveau au-dessus | Une limite de capacité, ou une consigne trop floue |
| Des appels parallèles | Les mêmes, l'un après l'autre | Deux outils qui se gênent (*race condition*), ou des résultats intervertis |
| La requête envoyée | La même, reconstruite depuis les journaux des outils | L'assemblage des messages, dans ton harness |
| Le cache d'un outil ou d'une gateway | Le même appel, cache désactivé | Une clé de cache incomplète |

Un résultat faux qui redevient juste une heure plus tard fait penser à un cache. La clé de ce cache oublie peut-être un paramètre : la langue, la région, le client. Pour le prouver, fais deux appels qui ne diffèrent que par ce paramètre, à quelques secondes d'intervalle, avec le cache puis sans. Tu testes l'outil seul, sans passer par Claude.

Changer de modèle est ici un **test**, pas une correction. Et si tu modifies trois choses à la fois et que ça marche, tu ne sais pas laquelle garder.

**Deux consignes qui se contredisent.** « Réponds en trois phrases » et « explique chaque étape en détail » se trouvent dans le même prompt. À la même demande, la réponse peut alors être tantôt courte, tantôt longue. Relis les consignes deux à deux, retire l'une des deux suspectes et rejoue : si la réponse se stabilise, tu tiens le conflit. Corrige-le en disant laquelle passe avant, et dans quel cas : « Trois phrases par défaut. Si on demande une procédure, détaille chaque étape. » Ou supprime celle qui ne sert plus. Une troisième règle ou des majuscules (« TRÈS IMPORTANT ») laissent le conflit en place.

```python
import copy
from collections import Counter
from anthropic import Anthropic

client = Anthropic()

def rejouer(requete, est_juste, n=30, remplacer=None):
    """Rejoue une requête capturée. `remplacer` échange UNE pièce, ou rien."""
    req = copy.deepcopy(requete)
    if remplacer:
        remplacer(req)
    bilan = Counter()
    for _ in range(n):
        r = client.messages.create(**req)   # une erreur HTTP lève une exception
        if r.stop_reason != "end_turn":     # refusal, coupure : autre classe de panne
            bilan[r.stop_reason] += 1
        else:
            bilan["juste" if est_juste(r) else "faux"] += 1
    return bilan

rejouer(capture, reponse_juste)                               # faux : 12, juste : 18
rejouer(capture, reponse_juste, remplacer=modele_superieur)   # faux : 11, juste : 19
rejouer(capture, reponse_juste, remplacer=bon_document)       # faux : 1, juste : 29
```

```stack
title: La pièce qui fait tomber le taux d'échec désigne la cause
caption: 30 essais par ligne, en rouge les échecs. Seul le bon document change le résultat : la faute est dans le retrieval ou le corpus.
row "Requête d'origine : 12 échecs sur 30"
seg "échecs" 12 danger
seg "réussites" 18 ok
row "Avec un modèle supérieur : 11 échecs sur 30"
seg "échecs" 11 danger
seg "réussites" 19 ok
row "Avec le bon document placé à la main : 1 échec sur 30"
seg "" 1 danger
mark "1 échec"
seg "réussites" 29 ok
```

**Le test qui accuse le harness.** Remplacer le modèle ou un outil ne dit rien de ton propre code, qui range les résultats dans les messages. Pour le tester, reconstruis la requête à partir des **journaux des outils** : l'identifiant de chaque appel, ses arguments, et le résultat que l'outil a vraiment rendu. Rejoue-la 30 fois. Si elle réussit à chaque fois, alors que la requête envoyée échoue, le modèle et les outils sont hors de cause. Il ne reste que l'assemblage des messages. Compare alors les deux requêtes, bloc par bloc.

La panne typique : deux résultats parallèles rattachés au mauvais appel.

```seq
title: Lille répond en premier, et son stock est attribué à Lyon
caption: A et B sont deux appels lancés ensemble. Le harness est ton code autour de Claude.
actor c "Claude" claude
actor h "Harness" code
actor o "Outil stock" ext
c -> h "A : stock Lyon, B : stock Lille"
h -> o "A et B en parallèle"
o --> h "B arrive d'abord : 140"
o --> h "A arrive ensuite : 0"
note h "rangés par ordre d'arrivée" danger
h -> c "A, Lyon : 140. B, Lille : 0"
```

::: example Un colis expédié depuis un entrepôt vide
Un assistant logistique choisit l'entrepôt d'où part un colis. Il demande deux stocks en parallèle, Lyon et Lille. Une fois sur six, il choisit un entrepôt vide.

On prend un cas en échec. Le journal de l'outil est juste : 0 pièce à Lyon, 140 à Lille. La requête envoyée échoue 29 fois sur 30. La requête reconstruite réussit 30 fois sur 30. La comparaison montre la faute : dans la requête envoyée, l'appel de Lyon porte la réponse « 140 ». L'API n'a rien signalé, car chaque appel avait bien un résultat.

La correction associe chaque résultat à son appel par `tool_use_id`, jamais par son ordre d'arrivée. Le test de régression force le second outil à répondre en premier.
:::

**Deux changements livrés ensemble** se démêlent avec quatre mesures : ancien et nouveau modèle, chacun avec l'ancien et le nouveau harness, sur les mêmes cas. Supposons que l'échec passe de 6 à 15 % quand le harness change, et reste stable quand le modèle change. Le harness est en cause. Garde le nouveau modèle, reviens à l'ancien harness, et compare les requêtes que les deux harness envoient. Si seule la combinaison des deux est mauvaise, les deux changements interagissent.

::: note Rejouer un historique modifié
Un bloc de thinking est le raisonnement de Claude, que tu renvoies avec l'historique. Depuis Fable 5.1 et les modèles 5.5, il est lié à tout ce qui le précède : `system`, `tools` et messages. Si tu changes l'un d'eux pour un test, l'API répond en général par une erreur 400. Elle peut aussi ne rien signaler (Fable 5.1, modèles 5.5), et Claude raisonne alors sur un contenu périmé. Retire donc tous les blocs de thinking placés après le point modifié.

Un rejeu ne doit rien déclencher de réel : il utilise des résultats d'outils enregistrés, jamais l'API de paiement.
:::

### 5. Verrouiller

La panne reproduite devient un test de régression (*regression test*), avec son taux avant et après. Voir [les incidents](#/m/incidents) et [les evals](#/m/evals).

## Deux axes pour s'orienter

Avant même la bissection, deux questions rangent la panne : le contexte reçu était-il bon, et l'échec est-il constant ?

```matrix
title: Un contexte faux accuse l'amont, un contexte correct accuse le prompt ou le modèle
x "Pour la même demande, l'échec est" "intermittent" "constant"
y "Le contexte reçu par Claude est" "correct" "faux ou incomplet"
tl "Environnement instable" "Outil en timeout, appels qui se gênent, index en cours de mise à jour, routing vers deux versions. Cherche ce que les échecs ont en commun." danger
tr "Amont cassé" "Document absent, outil faux, historique tronqué, compaction qui perd une règle. Lis la requête reçue." danger
bl "Variance du modèle" "Consigne ambiguë, cas limite. Clarifie, monte l'effort, vérifie la sortie." claude
br "Prompt ou capacité" "Consignes contradictoires, tâche trop dure pour le modèle. Teste un niveau supérieur." claude
```

## Symptôme, hypothèses, test, correction

| Symptôme | Hypothèses | Test qui départage | Correction |
|---|---|---|---|
| Fait inventé, sans source (**hallucination**) | Le document manque, ou il est là et ignoré | Placer le bon document à la main | Si ça répare, revoir le retrieval ou le corpus. Sinon, exiger des citations et permettre « je ne sais pas » |
| Réponse juste mais périmée | L'index est en retard, ou le corpus contient deux versions | Lire la date des passages envoyés | Rafraîchir l'index, filtrer par version |
| Mauvais outil choisi | Deux descriptions se ressemblent, ou il y a trop d'outils | Retirer un des deux outils | Réécrire les descriptions, fusionner les outils proches |
| Bon outil, mauvais argument | Un paramètre est mal décrit, ou son format manque | Ajouter un exemple d'appel (`input_examples`) | Préciser la description, et imposer la forme avec `strict: true` et un `enum` (liste de valeurs permises). La forme sera bonne, la valeur peut rester fausse |
| « C'est fait », et rien n'est fait | L'outil échoue sans le dire, ou le subagent est trop optimiste | Vérifier l'état réel du système | Rendre l'erreur explicite, contrôler le résultat par du code |
| Règle oubliée après 50 tours | La compaction l'a perdue, ou l'historique est tronqué | Chercher la règle dans la requête du tour fautif | La placer dès le départ dans le system prompt, ou en mémoire |
| Claude répète le même appel | Le message d'erreur ne dit pas quoi faire | Lire ce que l'outil a répondu | Écrire une erreur utile, plafonner les tours |
| JSON coupé | La limite `max_tokens` est atteinte, thinking compris | Lire `stop_reason` | Monter la limite, traiter cet arrêt dans le code |
| Réponse vide | Claude a refusé, le thinking a consommé tout `max_tokens`, ou un texte suit un résultat d'outil | Lire `stop_reason`, `stop_details.category` et la fin de `messages` | Prévoir un modèle de secours (fallback), monter la limite, ou envoyer le résultat d'outil seul |
| Refusal à chaque tour, même pour une question banale | Le tour refusé est resté dans l'historique | Rejouer sans ce tour | Le retirer, ou continuer sur le modèle de fallback |
| Baisse générale depuis mardi | Le prompt, le modèle, l'effort, le corpus ou un outil a changé | Comparer par version déployée | Faire un rollback, puis analyser |

La dernière ligne rappelle la question la plus rentable d'un diagnostic : **qu'est-ce qui a changé ?** Superpose la courbe de qualité et l'historique de déploiement, y compris celui du corpus et des MCP servers tiers.

### Quand ton code fait passer Claude pour un modèle faible

Cinq défauts du harness ressemblent à un manque d'intelligence.

| Ce que tu observes | Ce qui se passe vraiment | Correction |
|---|---|---|
| Claude « oublie » la fin des arguments d'un outil | `max_tokens` a coupé le bloc `tool_use` | Ne pas exécuter l'appel, relancer avec une limite plus haute |
| Il ne dit plus rien après un résultat d'outil | Ton code ajoute un texte juste après chaque résultat. Claude prend l'habitude de rendre la main | Envoyer les `tool_result` seuls |
| Il cesse peu à peu d'appeler des outils en parallèle | Tes résultats reviennent dans plusieurs messages. Cet historique lui apprend à faire un appel à la fois | Un seul message `user`, avec tous les `tool_result` au début |
| Il annonce un succès qui n'a pas eu lieu | L'erreur est renvoyée comme un résultat normal | Renvoyer `is_error: true`, avec la cause et l'action à tenter |
| Il s'arrête au milieu du travail | Ton code traite tout `stop_reason` comme une fin normale, même `pause_turn` ou `max_tokens` | Prévoir une branche pour chaque cause d'arrêt |

`pause_turn` arrive quand une boucle de server tools atteint sa limite, dix itérations par défaut. Ajoute la réponse telle quelle à `messages`, puis renvoie la requête avec les mêmes outils et sans nouveau message `user` : Claude continue.

## Le refusal et l'ancrage raté

On corrige souvent ces deux classes de panne au mauvais endroit.

**Trois refusals différents.** La trace les distingue.

- **Un classifier de sûreté** (*safety classifier*) bloque la demande. L'API renvoie `stop_reason: "refusal"`, et `stop_details.category` donne le motif. Jette le début de texte ou le tool call que la réponse peut contenir. Si la demande est légitime et la catégorie `cyber`, `bio` ou vide (`null`), un autre modèle répond souvent. Pour `reasoning_extraction`, change le prompt : en général, il demande à Claude d'écrire son raisonnement. D'autres catégories existent, donc prévois un cas par défaut.
- **Claude décline avec ses propres mots.** Tu reçois un `end_turn` normal. Relis d'abord ton system prompt, peut-être trop prudent ou trop vague sur ce qui est permis.
- **Ton propre guardrail** bloque la réponse. La trace montre une bonne sortie de Claude, puis un message de refusal écrit par ton code.

Une erreur HTTP (400, 429, 529) n'est pas un refusal : la requête n'a pas abouti.

**Le refusal en chaîne.** Le tour refusé reste dans `messages`, et repart avec chaque nouvelle question. En général, le même modèle décline alors aussi la suite, même banale. Retire ce tour, reformule-le ou repars d'une conversation propre. Tu peux aussi continuer sur le modèle de fallback qui a répondu, sauf pour `reasoning_extraction`.

**Trouver le déclencheur.** Rejoue la requête refusée en changeant une seule pièce : d'abord sans le document injecté, puis avec la question reformulée. Si retirer le document suffit, c'est lui le déclencheur. Cherche aussi dans le system prompt, les Skills, les descriptions d'outils et les exemples.

**Quatre ancrages ratés.** L'ancrage (*grounding*) veut dire que la réponse s'appuie sur les sources fournies. Il casse à quatre endroits distincts.

| Ce que montre la trace | Étape fautive | Correction |
|---|---|---|
| Le document n'existe pas dans le corpus | Données | L'ajouter, et autoriser « je ne sais pas » |
| Il existe, le retrieval ne l'a pas renvoyé | Retrieval | Revoir le découpage (chunking), la recherche par sens et mots-clés (hybrid search) ou le reclassement (reranking) |
| Il est dans le contexte, la réponse dit autre chose | Génération | Exiger des citations, retirer les passages inutiles |
| La réponse est juste, la citation pointe ailleurs | Assemblage des citations | Corriger le lien entre passage et identifiant |

Le détail par étape est dans [le RAG](#/m/rag) et [l'ancrage](#/m/ancrage).

## Pannes multi-tours, multi-agents et non déterministes

**Multi-tours.** Le contexte est un état qui s'accumule. Une valeur fausse lue au tour 3 est recopiée au tour 9, résumée au tour 20 et devient un fait : c'est la propagation d'erreurs (*error propagation*). Compare le contexte du tour fautif avec les messages d'origine : ce qui manque a été perdu par la compaction ou par une troncature. Si le symptôme n'apparaît qu'après une longue conversation, ou à la reprise d'une session, soupçonne d'abord le harness. Si tout est encore dans le contexte, pense à l'usure du contexte (*context rot*) : la précision du modèle baisse quand le contexte grossit.

**Multi-agents.** En général, un subagent ne voit pas la conversation : il part de la consigne reçue (le *brief*) et de ses propres instructions. Le *fork* de Claude Code fait exception : il hérite de toute la conversation. L'orchestrateur, l'agent qui délègue, ne voit que le compte rendu. Les pannes naissent dans ces deux échanges : une sortie fausse mais bien formée y passe sans alerte.

```seq
title: La contrainte se perd dans la délégation, pas dans le calcul
actor u "Utilisateur" human
actor o "Orchestrateur" claude
actor s "Subagent" claude
u -> o "total 2026, hors avoirs"
o -> s "donne le total 2026"
note o,s "la règle « hors avoirs » se perd ici" danger
s -> s "additionne tout, avoirs compris"
s --> o "total : 48 200 €"
o --> u "48 200 €, hors avoirs"
note u,o "faux : ce total compte les avoirs" danger
```

Chaque agent a bien travaillé, et le résultat est faux. Lis donc quatre choses, dans l'ordre : la consigne transmise, la trace propre du subagent, son compte rendu, puis la synthèse. Si tu rejoues le subagent **seul avec une consigne complète** et qu'il réussit, la faute est dans la délégation. Le remède : impose un format à la consigne et au compte rendu, et exige des preuves (identifiants, chiffres sources) plutôt qu'un « terminé ».

Trois autres pannes se lisent dans les messages échangés, avant de penser à changer de modèle :

- **L'attente circulaire** (*circular wait*, *deadlock*) : A attend B, qui attend A. La trace ne montre plus aucun événement. Mets un timeout, et des dépendances sans cycle.
- **L'avis juste écarté** : un seul compte rendu avait raison, et la synthèse ne le mentionne pas. Compare-les, et fais lister les désaccords.
- **Le subagent hors périmètre** (*scope overrun*) : il touche à des fichiers ou à des outils absents de sa consigne. Retire-lui ces accès.

Voir [les systèmes multi-agents](#/m/multi-agents).

**Non déterministes** (*non-deterministic*). Avant de chercher une théorie, regroupe les échecs en **cohortes** (*cohorts*), des groupes qui partagent un trait : modèle servi, version de prompt, région, client, longueur de conversation, heure. Une panne « aléatoire » à 4 % se révèle souvent presque constante dans un de ces groupes. Cherche ensuite ce qui varie en dehors du modèle : deux outils parallèles qui écrivent la même ligne, un index reconstruit à midi, un fallback qui sert un autre modèle une fois sur vingt.

::: example Un cas réel : « le modèle est devenu moins bon »
Au printemps 2026, des utilisateurs de Claude Code décrivent un assistant oublieux et répétitif. Le modèle n'était pas en cause. Une optimisation du harness devait effacer une seule fois l'ancien raisonnement après une heure d'inactivité. Un bug l'effaçait à **chaque tour** du reste de la session. Ce bug ne touchait que les sessions restées inactives plus d'une heure, et deux expériences sans rapport ont gêné sa reproduction. Le compte rendu publié par Anthropic montre aussi que trois changements distincts, sur des parts de trafic différentes, ressemblaient ensemble à une dégradation générale et irrégulière.

Ce qu'on en tire : une plainte sur « le modèle » se vérifie d'abord dans le harness, et par cohorte.
:::

## Un diagnostic complet

::: case L'agent d'analyse qui se trompe une fois sur huit
**Situation.** Un orchestrateur confie à quatre subagents l'analyse de contrats fournisseurs, puis écrit une synthèse. Depuis dix jours, 12 % des synthèses annoncent un mauvais préavis de résiliation. L'équipe propose de passer l'orchestrateur sur un modèle plus fort. Le prompt et le modèle n'ont pas changé. Le `stop_reason` est toujours normal.

**On cherche ce qui a changé.** Le journal de déploiement montre, la veille des premiers échecs, une nouvelle version de l'outil `read_contract`. Elle limite la réponse à 20 000 caractères.

**On découpe en cohortes.** Les échecs touchent 0 % des contrats courts et 71 % des contrats de plus de 30 pages. La panne n'est pas aléatoire, elle suit la longueur.

**On trouve la première étape fautive.** Dans un cas en échec, la synthèse est fidèle au compte rendu du subagent. Ce compte rendu cite un préavis de 30 jours, trouvé dans les conditions générales. L'avenant qui le porte à 90 jours est en fin de document, au-delà de la coupure. L'outil n'a **pas signalé** qu'il tronquait.

**On prouve.** On rejoue 30 fois le subagent avec le texte complet à la place du résultat tronqué : 0 échec, contre 22 sur 30 avec le texte coupé. On rejoue aussi avec un modèle supérieur et le texte coupé : 21 sur 30. Le modèle n'y est pour rien.

**Décision.** L'outil renvoie le contrat par pages et indique « page 1 sur 4, suite disponible ». Le compte rendu doit citer la clause et la page. Trente contrats longs entrent dans la suite de régression, et une alerte suit la part de résultats tronqués.

**Ce qu'on n'a pas fait.** Changer de modèle : le test montre un effet nul, pour un coût plus élevé. Ajouter « lis bien les avenants » : Claude ne peut pas lire un texte qu'il n'a pas reçu. Rejouer trois fois et voter : la même coupure fausse la plupart des essais, donc aussi le vote.
:::

## Pièges d'examen

- **« Passer à un modèle plus puissant »** n'est juste que si l'énoncé montre un contexte complet et correct.
- **« Ajouter une règle »** ou des majuscules ne règle pas deux consignes contraires. Dis laquelle passe avant.
- **« Ajouter une consigne au prompt »** ne corrige ni un document absent ni un outil faux.
- **« C'est une hallucination »** : vérifie d'abord si le fait était dans le contexte. S'il n'y était pas, le retrieval ou le corpus est en défaut.
- **« Rejoué une fois, c'est réglé »** : un succès isolé ne mesure pas un taux.
- **« Mettre la température à zéro »** : ce réglage n'existe plus sur les modèles récents, et il n'a jamais corrigé une entrée fausse.
- **Modifier plusieurs choses à la fois** peut réparer sans rien apprendre. Préfère le test qui sépare deux hypothèses.
- **Accuser le subagent** est tentant. Lis d'abord la consigne qu'il a reçue.
- Si la panne commence à une date précise, ouvre d'abord le journal des changements.

## Fiche de révision

| À savoir | Règle |
|---|---|
| Objectif | Trouver la première étape fautive, pas la dernière |
| Ordre de vérification | Le harness (l'entrée reçue est-elle bonne ?), les outils, les données, puis le modèle |
| Question clé | Un expert aurait-il réussi avec ce contexte exact et les mêmes outils ? |
| Reproduire | Rejoue la requête exacte qui est partie, avec le même modèle, le même effort et les mêmes outils |
| Taux d'échec | Mesure-le sur N essais. À partir de 30, même avec zéro échec, le vrai taux peut atteindre environ 3 ÷ N |
| Bissecter | Lis l'état au milieu de la trace : correct, la faute est après, sinon avant. Répare l'étape suspecte et relance la suite |
| Isoler | Remplace une seule pièce par une version connue comme bonne. Si l'échec disparaît, c'est elle |
| Le bon document placé à la main répare | Le retrieval est en cause, ou le corpus si le document n'y est pas |
| Un modèle supérieur ne répare pas | Ce n'est sans doute pas une limite de capacité : cherche en amont |
| Consignes contraires | La réponse varie d'un essai à l'autre. Dis laquelle passe avant, n'ajoute pas de troisième règle |
| La requête reconstruite depuis les journaux d'outils réussit toujours | Ton code assemble mal les messages. Le modèle et les outils sont hors de cause |
| Résultats d'outils parallèles | Associe chacun à son appel par `tool_use_id`, et renvoie-les tous dans un seul message |
| Claude semble faible | Vérifie ton code : arguments coupés par `max_tokens`, texte ajouté après un résultat, erreur sans `is_error`, `stop_reason` ignoré |
| Panne intermittente | Regroupe les échecs par trait commun (version, région, client), et cherche ce qui varie hors du modèle |
| Refusal | Il y a trois origines : le classifier de sûreté a bloqué (lis `stop_details.category`), Claude a refusé dans sa réponse, ou ton propre guardrail a bloqué |
| Refusal en chaîne | Le tour refusé, resté dans l'historique, bloque la suite. Retire-le, ou continue sur le modèle de fallback (sauf `reasoning_extraction`) |
| Ancrage raté | Cherche l'étape fautive : document absent du corpus, manqué par le retrieval, ignoré à la génération, ou mal cité |
| Erreur qui disparaît seule | Pense à un cache dont la clé oublie un paramètre, comme la langue |
| Deux changements livrés ensemble | Fais quatre mesures : chaque modèle (ancien, nouveau) avec chaque harness |
| Multi-agents | Lis la consigne, la trace du subagent, son compte rendu, puis la synthèse. Cherche deux agents qui s'attendent, un avis juste écarté, un subagent hors périmètre |
| Rien n'a changé chez toi | L'infrastructure du fournisseur a pu changer. Lis sa page d'état, puis signale l'écart avec les identifiants de requête |
| Pour finir | Garde un cas de régression, avec le taux avant et après |

**Le réflexe** : lis ce que Claude a réellement reçu avant de juger ce qu'il a répondu.
