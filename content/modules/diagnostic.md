---
id: diagnostic
title: Diagnostiquer une panne complexe
summary: Remonter à la première étape fautive, puis dire avec une preuve si elle vient du modèle, du harness, d'un outil ou des données.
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
  - title: "Postmortem du 23 avril 2026 (Anthropic Engineering)"
    url: https://www.anthropic.com/engineering/april-23-postmortem
  - title: A postmortem of three recent issues (Anthropic Engineering)
    url: https://www.anthropic.com/engineering/a-postmortem-of-three-recent-issues
---

## En une minute

- Une mauvaise réponse finale est un **symptôme**. Cherche dans la trace la cause première (*root cause*) : la **première** étape qui dévie, pas la dernière.
- Quatre origines sont possibles : la **sortie du modèle**, le **harness** (ton code autour du modèle), un **outil**, les **données**.
- La question qui tranche le plus vite : avec exactement ce que Claude a reçu, un bon expert humain aurait-il pu répondre juste ? Si non, la panne est en amont du modèle.
- Méthode : rejouer les entrées exactes, mesurer un **taux** sur N essais, remplacer **une seule** pièce à la fois.
- Un refus, une réponse coupée et une réponse mal ancrée (mal appuyée sur ses sources) sont trois classes de panne différentes. Chacune a son remède. Ajouter une consigne au prompt est rarement le bon.

## Pourquoi c'est plus dur qu'un bug ordinaire

Un client reçoit cette réponse : « Votre garantie court jusqu'en mars 2028 ». La bonne date est mars 2027. L'équipe accuse une hallucination et ajoute au prompt « vérifie bien les dates ». Rien ne change. Trois jours plus tard, quelqu'un ouvre la trace : l'outil `get_warranty` a renvoyé 2028, car il compte deux fois l'extension d'un an. Claude a recopié fidèlement une donnée fausse.

Trois propriétés rendent ces pannes trompeuses.

1. **La faute et le symptôme sont séparés.** L'erreur naît à l'étape 4 et se voit à l'étape 30.
2. **Claude compense.** Il contourne un outil cassé, reformule une recherche vide, comble un trou. La panne devient une baisse de qualité au lieu d'un crash.
3. **Le même essai ne donne pas toujours le même résultat.** Un succès isolé ne prouve rien, un échec isolé non plus.

## Les quatre origines

| Origine | Ce qu'elle recouvre | Signature dans la trace |
|---|---|---|
| **Harness** | Prompt mal assemblé, historique coupé, compaction, raison d'arrêt (`stop_reason`) ignorée, routage, cache | Ce que Claude a reçu diffère de ce que tu crois lui envoyer |
| **Outil** | Erreur, lenteur, résultat faux ou tronqué, description ambiguë | L'appel est correct et le résultat ne l'est pas |
| **Données** | Document absent, périmé, contradictoire, ou mal retrouvé par la recherche (*retrieval*) | Le bon fait ne figure nulle part dans le contexte |
| **Sortie du modèle** | Consigne mal comprise, contexte juste mais mal utilisé, mauvais outil choisi | L'entrée est correcte et complète, la sortie est fausse |

L'ordre du tableau est aussi l'ordre de vérification. Les trois premières lignes se lisent directement dans la trace. La dernière est la plus longue à prouver, alors qu'on l'accuse souvent en premier.

```flow
title: On n'accuse le modèle qu'après avoir innocenté trois suspects
caption: Lis la trace, sans rien réexécuter. Le premier « non » désigne l'origine. Le harness est ton code autour du modèle.
dir: TB
node q1 "Entrée reçue\nidentique à l'entrée prévue ?" plain
node h "Harness\nassemblage, historique, routage" danger
node q2 "Résultats d'outils\nexacts et complets ?" plain
node o "Outil\nerreur, troncature, valeur fausse" danger
node q3 "Fait utile\nprésent dans le contexte ?" plain
node d "Données\ndocument absent ou non retrouvé" danger
node m "Sortie du modèle\nentrée bonne, sortie fausse" claude
q1 -> h "non"
q1 -> q2 "oui"
q2 -> o "non"
q2 -> q3 "oui"
q3 -> d "non"
q3 -> m "oui"
```

::: key La question de l'expert
Imprime la requête finale telle que l'API l'a reçue. Donne-la à une personne compétente. Si elle ne peut pas trouver la bonne réponse avec ce seul texte, n'attends pas qu'un modèle la trouve.
:::

## La méthode, étape par étape

### 1. Capturer les entrées exactes

Il te faut la requête **rendue** (*rendered request*), c'est-à-dire la requête finale, une fois le gabarit de prompt (*prompt template*) rempli : `system`, `tools`, `messages`, identifiant du modèle, `effort`, `max_tokens`, en-têtes bêta, et l'identifiant de requête de l'API. Le gabarit rangé dans Git ne suffit pas, car la panne se cache souvent dans ce que le code y a inséré. L'API Messages est sans état (*stateless*) : cette requête contient ce que Claude savait au départ. Le *message thread*, en bêta, fait exception : l'API garde la conversation, et la requête ne porte que les nouveaux messages. Garde alors ta propre copie. Les résultats des outils serveur, comme la recherche web, arrivent pendant la requête : tu les lis dans la réponse. Ce que la trace doit garder est décrit dans [la télémétrie](#/m/telemetrie).

Cherche d'abord un trou dans le texte inséré : `Le client a l'offre  et parle .` montre que deux champs étaient vides. Claude a répondu sans cette information, et aucun changement de modèle ou de consigne ne la lui rendra. Le remède est dans le code qui remplit le prompt : un champ obligatoire vide arrête la construction de la requête et lève une erreur visible.

### 2. Mesurer un taux, pas un exemple

Rejoue la requête N fois et compte les échecs. Sur les modèles récents, `temperature` n'est plus réglable, donc tu ne peux pas « figer » la réponse. Tu mesures un taux d'échec (*failure rate*), comme pour un service.

Combien d'essais ? Si une panne survient 1 fois sur 10, cinq essais ont 59 % de chances de ne **rien** montrer (0,9 à la puissance 5). Retiens un repère statistique, la règle des 3/N (*rule of three*) : zéro échec sur N essais signifie, avec 95 % de confiance, un taux réel inférieur à environ 3 ÷ N. Sous 30 essais, ce raccourci exagère un peu, et le tableau donne les vraies valeurs.

| Essais sans échec | Taux réel encore possible |
|---|---|
| 5 | jusqu'à 45 % environ |
| 10 | jusqu'à 26 % environ |
| 30 | jusqu'à 10 % environ |
| 100 | jusqu'à 3 % environ |

« J'ai réessayé trois fois, ça marche » n'est donc pas une correction validée. Les comparaisons entre deux versions sont traitées dans [les expériences](#/m/experiences).

### 3. Bissecter la trace

Sur 40 étapes, ne relis pas tout. Va au milieu et demande si l'état y est encore correct. Si oui, la faute est après, sinon avant. C'est la bissection (*bisect*) de `git bisect`, appliquée à une conversation.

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

Pour confirmer, **répare et repars** : remplace le contenu fautif à l'étape suspecte par la bonne valeur, et laisse la suite se dérouler. Si le résultat final devient juste, tu as trouvé la cause. S'il reste faux, il existe une deuxième faute en aval.

### 4. Changer une seule variable

Chaque test échange une pièce contre une version connue comme bonne. Le reste ne bouge pas.

| Tu remplaces | Par | Si ça répare, la cause est |
|---|---|---|
| Les passages trouvés | Le bon document, placé à la main | Le retrieval |
| Un résultat d'outil | La valeur exacte, vérifiée à la source | L'outil |
| Tout l'historique | Un résumé propre des faits utiles | L'accumulation de contexte |
| Le system prompt complet | La seule consigne concernée | Un conflit entre consignes |
| Le modèle ou l'effort | Un niveau au-dessus | Une limite de capacité |
| L'exécution parallèle | La même, en série | Une course entre outils (*race condition*), ou des résultats intervertis |
| La requête envoyée | La même, reconstruite depuis les journaux des outils | L'assemblage des messages, dans ton harness |
| Le cache d'un outil ou d'une gateway | Le même appel, cache désactivé | Une clé de cache incomplète |

Un résultat faux qui redevient juste une heure plus tard fait penser à un cache. La clé de ce cache oublie souvent un paramètre : la langue, la région, le client. Pour le prouver, fais deux appels qui ne diffèrent que par ce paramètre, à quelques secondes d'intervalle, avec le cache puis sans. Tu testes l'outil seul, sans passer par Claude.

Changer de modèle est ici un **test**, pas une correction. Et si tu modifies trois choses à la fois et que ça marche, tu ne sais pas laquelle garder.

**Deux consignes qui se contredisent.** « Réponds en trois phrases » et « explique chaque étape en détail » se trouvent dans le même prompt. À la même demande, la réponse est alors tantôt courte, tantôt longue. Relis les consignes deux à deux, retire l'une des deux suspectes et rejoue : si la réponse se stabilise, tu tiens le conflit. Corrige-le en disant laquelle passe avant, et dans quel cas : « Trois phrases par défaut. Si on demande une procédure, détaille chaque étape. » Ou supprime celle qui ne sert plus. Une troisième règle ou des majuscules (« TRÈS IMPORTANT ») laissent le conflit en place, et ce ton pousse parfois Claude à en faire trop.

```python
import copy
from anthropic import Anthropic

client = Anthropic()

def taux_echec(requete, juge, n=30, remplacer=None):
    """Rejoue une requête capturée. `remplacer` échange UNE pièce, ou rien."""
    req = copy.deepcopy(requete)
    if remplacer:
        remplacer(req)
    echecs = sum(not juge(client.messages.create(**req)) for _ in range(n))
    return echecs / n

base   = taux_echec(capture, reponse_juste)                               # 0,40
source = taux_echec(capture, reponse_juste, remplacer=bon_document)       # 0,03
fort   = taux_echec(capture, reponse_juste, remplacer=modele_superieur)   # 0,37
```

```stack
title: La pièce qui fait tomber le taux d'échec désigne la cause
caption: 30 essais par ligne, en rouge les échecs. Seul le bon document change le résultat : le retrieval est en cause.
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

**Deux changements livrés ensemble** se démêlent avec quatre mesures : ancien et nouveau modèle, chacun avec l'ancien et le nouveau harness, sur les mêmes cas. Si l'échec passe de 6 à 15 % quand le harness change, et reste stable quand le modèle change, le harness est en cause : garde le nouveau modèle, reviens à l'ancien harness, et compare les requêtes que les deux harness envoient. Si seule la combinaison des deux est mauvaise, les deux changements interagissent.

::: note Rejouer un historique modifié
Les modèles récents lient leurs blocs de thinking à ce qui les précède : `system`, `tools` et messages. Si tu en modifies un pour un test, renvoyer les blocs qui suivent peut donner une erreur 400. Retire tous ceux qui viennent après le point modifié. Coupe aussi les vrais effets de bord : un rejeu utilise des résultats d'outils enregistrés, jamais l'API de paiement.
:::

### 5. Verrouiller

La panne reproduite devient un test de régression (*regression test*), avec son taux avant et après. Sans lui, elle reviendra. La suite est dans [les incidents](#/m/incidents) et [les evals](#/m/evals).

## Deux axes pour s'orienter

Avant même la bissection, deux questions rangent la panne : le contexte reçu était-il bon, et l'échec est-il constant ?

```matrix
title: Un contexte faux accuse l'amont, un contexte correct accuse le prompt ou le modèle
x "Pour la même demande, l'échec est" "intermittent" "constant"
y "Le contexte reçu par Claude est" "correct" "faux ou incomplet"
tl "Environnement instable" "Outil en timeout, course entre appels, index en cours de mise à jour, routage vers deux versions. Cherche ce que les échecs ont en commun." danger
tr "Amont cassé" "Document absent, outil faux, historique tronqué, compaction qui perd une règle. Lis la requête reçue." danger
bl "Variance du modèle" "Consigne ambiguë, cas limite. Clarifie, monte l'effort, vérifie la sortie." claude
br "Prompt ou capacité" "Consignes contradictoires, tâche trop dure pour le modèle. Teste un niveau supérieur." claude
```

## Symptôme, hypothèses, test, correction

| Symptôme | Hypothèses | Test qui départage | Correction |
|---|---|---|---|
| Fait inventé, sans source (**hallucination**) | Le document manque, ou il est là et ignoré | Placer le bon document à la main | Si ça répare, revoir le retrieval. Sinon, exiger des citations et permettre « je ne sais pas » |
| Réponse juste mais périmée | L'index est en retard, ou le corpus contient deux versions | Lire la date des passages envoyés | Rafraîchir l'index, filtrer par version |
| Mauvais outil choisi | Deux descriptions se ressemblent, ou il y a trop d'outils | Retirer un des deux outils | Réécrire les descriptions, fusionner les outils proches |
| Bon outil, mauvais argument | Un paramètre est mal décrit, ou son format manque | Ajouter un exemple dans la description | Imposer un schéma strict, avec un `enum` |
| « C'est fait », et rien n'est fait | L'outil échoue sans le dire, ou le sous-agent est trop optimiste | Vérifier l'état réel du système | Rendre l'erreur explicite, contrôler le résultat par du code |
| Règle oubliée après 50 tours | La compaction l'a perdue, ou l'historique est tronqué | Chercher la règle dans la requête du tour fautif | La remettre dans le system prompt ou en mémoire |
| Boucle sur le même appel | Le message d'erreur ne dit pas quoi faire | Lire ce que l'outil a répondu | Écrire une erreur utile, plafonner les tours |
| JSON coupé | La limite `max_tokens` est atteinte, thinking compris | Lire `stop_reason` | Monter la limite, traiter cet arrêt dans le code |
| Réponse vide | Claude a refusé, le thinking a consommé tout `max_tokens`, ou un texte suit un résultat d'outil | Lire `stop_reason`, `stop_details.category` et la fin de `messages` | Prévoir un fallback, monter la limite, ou envoyer le résultat d'outil seul |
| Refus à chaque tour, même pour une question banale | Le tour refusé est resté dans l'historique | Rejouer sans ce tour | Le retirer, ou continuer sur le modèle de fallback |
| Baisse générale depuis mardi | Le prompt, le modèle, le corpus ou un outil a changé | Comparer par version déployée | Faire un rollback, puis analyser |

La dernière ligne rappelle la question la plus rentable d'un diagnostic : **qu'est-ce qui a changé ?** Superpose la courbe de qualité et l'historique de déploiement, y compris celui du corpus et des serveurs MCP tiers.

### Quand ton code fait passer Claude pour un modèle faible

Cinq défauts du harness ressemblent à un manque d'intelligence. Changer de modèle n'est pas le remède.

| Ce que tu observes | Ce qui se passe vraiment | Correction |
|---|---|---|
| Claude « oublie » la fin des arguments d'un outil | `max_tokens` a coupé le bloc `tool_use` | Ne pas exécuter l'appel, relancer avec une limite plus haute |
| Il ne dit plus rien après un résultat d'outil | Ton code ajoute un texte juste après chaque résultat. Claude prend l'habitude de rendre la main | Envoyer les `tool_result` seuls |
| Il cesse peu à peu d'appeler des outils en parallèle | Tes résultats reviennent dans plusieurs messages. Cet historique lui apprend à faire un appel à la fois | Un seul message `user`, avec tous les `tool_result` au début |
| Il annonce un succès qui n'a pas eu lieu | L'erreur est renvoyée comme un résultat normal | `is_error: true`, avec la cause et l'action à tenter |
| Il s'arrête au milieu du travail | Ton code traite tout `stop_reason` comme une fin normale, même `pause_turn` ou `max_tokens` | Prévoir une branche pour chaque cause d'arrêt |

`pause_turn` arrive quand une boucle d'outils serveur atteint sa limite, dix itérations par défaut : renvoie la réponse telle quelle pour que Claude continue.

## Le refus et l'ancrage raté

On corrige souvent ces deux classes de panne au mauvais endroit.

**Trois refus différents.** Quand un classifieur de sûreté (*safety classifier*) décline la demande (*refusal*), l'API renvoie `stop_reason: "refusal"`. Lis alors `stop_details.category`. Pour `cyber`, `bio` ou une catégorie vide (`null`), un autre modèle répond souvent à une demande légitime. Pour `reasoning_extraction`, c'est le prompt qu'il faut changer, car il demande à Claude d'écrire son raisonnement. La réponse peut contenir un début de texte ou un appel d'outil, qu'il faut jeter. Quand Claude décline avec ses propres mots, tu reçois un `end_turn` normal : la cause est souvent ton system prompt, trop prudent ou trop vague sur ce qui est permis. Enfin, ton propre garde-fou peut bloquer la réponse : la trace montre alors une bonne sortie de Claude, et un message de refus écrit par ton code. Une erreur HTTP (400, 429, 529) n'est aucun des trois : la requête n'a pas abouti.

**Le refus en chaîne.** Le tour refusé reste dans `messages`, et repart avec chaque nouvelle question. Le même modèle décline alors aussi la suite, même banale. Retire ce tour, reformule-le ou repars d'une conversation propre. Tu peux aussi continuer sur le modèle de fallback qui a répondu.

**Trouver le déclencheur.** Rejoue la requête refusée en changeant une seule pièce : d'abord sans le document injecté, puis avec la question reformulée. Si retirer le document suffit, c'est lui qui a déclenché le refus, et non l'utilisateur. Cherche aussi dans le system prompt, les Skills et les descriptions d'outils.

**Quatre ancrages ratés.** L'ancrage (*grounding*) veut dire que la réponse s'appuie sur les sources fournies. Il casse à quatre endroits distincts.

| Ce que montre la trace | Étape fautive | Correction |
|---|---|---|
| Le document n'existe pas dans le corpus | Données | L'ajouter, et autoriser « je ne sais pas » |
| Il existe, le retrieval ne l'a pas renvoyé | Retrieval | Revoir le chunking, la recherche hybride, le reranking |
| Il est dans le contexte, la réponse dit autre chose | Génération | Exiger des citations, retirer les passages inutiles |
| La réponse est juste, la citation pointe ailleurs | Assemblage des citations | Corriger le lien entre passage et identifiant |

Le détail par étape est dans [le RAG](#/m/rag) et [l'ancrage](#/m/ancrage).

## Pannes multi-tours, multi-agents et non déterministes

**Multi-tours.** Le contexte est un état qui s'accumule. Une valeur fausse lue au tour 3 est recopiée au tour 9, résumée au tour 20 et devient un fait : c'est la propagation d'erreurs (*error propagation*). Compare le contexte du tour fautif avec les messages d'origine : ce qui manque a été perdu par la compaction ou par une troncature. Un symptôme qui n'apparaît qu'après une longue conversation, ou une reprise, désigne le harness bien avant le modèle.

**Multi-agents.** En général, un sous-agent ne voit pas la conversation : il part de la consigne reçue (le *brief*) et de ses propres instructions. L'orchestrateur, lui, ne voit que le compte rendu. Les pannes naissent dans ces deux passages, et une sortie fausse mais bien formée y passe sans bruit.

```seq
title: La contrainte se perd dans la délégation, pas dans le calcul
actor u "Utilisateur" human
actor o "Orchestrateur" claude
actor s "Sous-agent" claude
u -> o "total 2026, hors avoirs"
o -> s "donne le total 2026"
note o,s "la règle « hors avoirs » se perd ici" danger
s -> s "additionne tout, avoirs compris"
s --> o "total : 48 200 €"
o --> u "48 200 €, hors avoirs"
note u,o "faux : ce total compte les avoirs" danger
```

Chaque agent a bien travaillé, et le résultat est faux. Lis donc quatre choses, dans l'ordre : la consigne transmise, la trace propre du sous-agent, son compte rendu, puis la synthèse. Si tu rejoues le sous-agent **seul avec une consigne complète** et qu'il réussit, la faute est dans la délégation. Les remèdes sont un format de consigne et de compte rendu imposé, et l'exigence de preuves (identifiants, chiffres sources) plutôt qu'un « terminé ». Voir [les systèmes multi-agents](#/m/multi-agents).

**Non déterministes** (*non-deterministic*). Regroupe les échecs en **cohortes** (*cohorts*), des groupes qui partagent un trait, avant de chercher une théorie : par modèle servi, version de prompt, région, client, longueur de conversation, heure. Une panne « aléatoire » à 4 % devient souvent une panne à 100 % sur une tranche. Cherche ensuite ce qui varie en dehors du modèle : deux outils parallèles qui écrivent la même ligne, un index reconstruit à midi, un fallback qui sert un autre modèle une fois sur vingt.

::: example Un cas réel : « le modèle est devenu moins bon »
Au printemps 2026, des utilisateurs de Claude Code décrivent un assistant oublieux et répétitif. Le modèle n'était pas en cause. Une optimisation du harness devait effacer une seule fois l'ancien raisonnement après une heure d'inactivité. Un bug l'effaçait à **chaque tour** du reste de la session. Ce bug ne touchait que les sessions restées inactives plus d'une heure, et deux expériences sans rapport ont gêné sa reproduction. Les tests, la revue de code et l'usage quotidien des équipes ne l'ont pas vu. Le compte rendu publié par Anthropic montre aussi que trois changements distincts, sur des tranches de trafic différentes, ressemblaient ensemble à une dégradation vague et générale.

Ce qu'on en tire : une plainte sur « le modèle » se vérifie d'abord dans le harness, et par cohorte.
:::

## Un diagnostic complet

::: case L'agent d'analyse qui se trompe une fois sur huit
**Situation.** Un orchestrateur confie à quatre sous-agents l'analyse de contrats fournisseurs, puis écrit une synthèse. Depuis dix jours, 12 % des synthèses annoncent un mauvais préavis de résiliation. L'équipe propose de passer l'orchestrateur sur un modèle plus fort. Le prompt et le modèle n'ont pas changé. Le `stop_reason` est toujours normal.

**On cherche ce qui a changé.** Le journal de déploiement montre, onze jours plus tôt, une nouvelle version de l'outil `read_contract`, qui limite désormais sa réponse à 20 000 caractères.

**On découpe en cohortes.** Les échecs touchent 0 % des contrats courts et 71 % des contrats de plus de 30 pages. La panne n'est pas aléatoire, elle suit la longueur.

**On trouve la première étape fautive.** Dans un cas en échec, la synthèse est fidèle au compte rendu du sous-agent. Ce compte rendu cite un préavis de 30 jours, trouvé dans les conditions générales. L'avenant qui le porte à 90 jours est en fin de document, au-delà de la coupure. L'outil n'a **pas signalé** qu'il tronquait.

**On prouve.** On rejoue 30 fois le sous-agent avec le texte complet à la place du résultat tronqué : 0 échec, contre 22 sur 30 avec le texte coupé. On rejoue aussi avec un modèle supérieur et le texte coupé : 21 sur 30. Le modèle n'y est pour rien.

**Décision.** L'outil renvoie le contrat par pages et indique « page 1 sur 4, suite disponible ». Le compte rendu doit citer la clause et la page. Trente contrats longs entrent dans la suite de régression, et une alerte suit la part de résultats tronqués.

**Ce qu'on n'a pas fait.** Changer de modèle : le test montre un effet nul, pour un coût plus élevé. Ajouter « lis bien les avenants » : Claude ne peut pas lire un texte qu'il n'a pas reçu. Rejouer trois fois et voter : la même coupure donne trois fois la même erreur.
:::

## Pièges d'examen

- **« Passer à un modèle plus puissant »** n'est juste que si l'énoncé montre un contexte complet et correct.
- **« Ajouter une règle »** ou des majuscules ne règle pas deux consignes contraires. Dis laquelle passe avant.
- **« Ajouter une consigne au prompt »** ne corrige ni un document absent ni un outil faux.
- **« C'est une hallucination »** : vérifie d'abord si le fait était dans le contexte. S'il n'y était pas, le retrieval ou le corpus est en défaut.
- **« Rejoué une fois, c'est réglé »** : un succès isolé ne mesure pas un taux.
- **« Mettre la température à zéro »** : ce réglage n'existe plus sur les modèles récents, et il n'a jamais corrigé une entrée fausse.
- **Modifier plusieurs choses à la fois** peut réparer sans rien apprendre. Préfère le test qui sépare deux hypothèses.
- **Accuser le sous-agent** est tentant. Lis d'abord la consigne qu'il a reçue.
- Si la panne commence à une date précise, ouvre d'abord le journal des changements.

## Fiche de révision

| À savoir | Règle |
|---|---|
| Objectif | Trouver la première étape fautive, pas la dernière |
| Ordre de vérification | Le harness (entrée reçue), les outils, les données, puis le modèle |
| Question clé | Un expert aurait-il réussi avec ce contexte exact ? |
| Reproduire | Rejoue la requête rendue, avec le même modèle, le même effort et les mêmes outils |
| Taux | Mesure-le sur N essais. Zéro échec laisse encore possible un taux d'environ 3 ÷ N |
| Bissecter | Coupe la trace au milieu, répare un état, laisse la suite se dérouler |
| Isoler | Remplace une seule pièce par une version connue comme bonne |
| Le bon document placé à la main répare | Le retrieval est en cause |
| Un modèle supérieur ne répare pas | Ce n'est sans doute pas une limite de capacité : cherche en amont |
| Consignes contraires | La réponse alterne. Fixe l'ordre de priorité, n'ajoute pas de troisième règle |
| La requête reconstruite depuis les journaux d'outils réussit toujours | L'assemblage des messages est fautif, pas le modèle ni les outils |
| Résultats d'outils parallèles | Associe-les par `tool_use_id`, et renvoie-les tous dans un seul message |
| Faux modèle faible | Arguments coupés, texte après un résultat, erreur sans `is_error`, `stop_reason` ignoré : c'est ton code |
| Panne intermittente | Découpe en cohortes, et cherche ce qui varie hors du modèle |
| Refus | Trois causes : le classifieur de sûreté (lis `stop_details.category`), le texte de Claude ou ton propre garde-fou |
| Refus en chaîne | Retire le tour refusé, ou continue sur le modèle de fallback |
| Ancrage raté | Quatre étapes possibles : corpus, retrieval, génération, citation |
| Erreur qui disparaît seule | Pense à un cache dont la clé oublie un paramètre |
| Deux changements livrés ensemble | Fais quatre mesures : chaque modèle avec chaque harness |
| Multi-agents | Lis la consigne, la trace du sous-agent, son compte rendu, puis la synthèse |
| Fin | Un cas de régression, avec le taux avant et après |

**Le réflexe** : lis ce que Claude a réellement reçu avant de juger ce qu'il a répondu.
