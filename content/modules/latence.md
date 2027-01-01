---
id: latence
title: La latence, du premier token à la tâche finie
summary: Nommer l'attente qui gêne, la décomposer, puis choisir le levier qui agit sur la partie dominante.
intro: "La latence est le temps d'attente de l'utilisateur. Elle a plusieurs parties, et chacune se réduit d'une façon différente."
minutes: 40
objectives: [D6.2, A3.3, A4.6]
sources:
  - title: Reducing latency (Claude Docs)
    url: https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-latency
  - title: Latency optimization on the Claude API (Cookbook)
    url: https://platform.claude.com/cookbook/latency-optimization-latency-optimization
  - title: Fast mode (Claude Docs)
    url: https://platform.claude.com/docs/en/build-with-claude/fast-mode
  - title: Parallel tool use (Claude Docs)
    url: https://platform.claude.com/docs/en/agents-and-tools/tool-use/parallel-tool-use
  - title: Effort (Claude Docs)
    url: https://platform.claude.com/docs/en/build-with-claude/effort
---

## En une minute

- « C'est lent » cache deux plaintes : le **début** de la réponse tarde, ou la **tâche** met longtemps à finir. Les leviers ne sont pas les mêmes.
- La durée d'une tâche se calcule ainsi : **nombre d'appels × time to first token (TTFT, l'attente du premier token) + tokens de sortie ÷ vitesse de sortie + tout le reste** (outils, réseau, files d'attente).
- Le **cache** agit sur le premier terme, l'attente du premier token. L'**effort** et la forme de sortie agissent sur le deuxième, la génération. Les **outils parallèles** agissent sur le reste.
- Le **streaming** ne raccourcit pas la réponse. Il laisse lire plus tôt.
- Le **p50** (l'attente ordinaire) et le **p99** (celle d'une requête sur cent) n'ont pas les mêmes causes. Cherche ce qui ralentit les requêtes lentes avant de choisir un levier.

## Nommer l'attente

Un assistant vocal et un agent qui prépare un rapport de 10 pages n'ont pas le même problème de latence. Le premier est inutilisable si 2 secondes passent avant qu'il parle. Le second peut réfléchir une minute, car personne ne regarde.

Une réponse a trois instants à mesurer : le premier token, le premier contenu visible et la fin.

```stack
title: Le premier token n'est pas toujours ce que l'utilisateur voit en premier
caption: Une seule réponse, de l'envoi à la fin, avec des durées d'exemple. La barre entière est la latence totale.
seg "Lecture du prompt" 18 data "0,9 s"
mark "premier token (TTFT)"
seg "Thinking" 32 danger "1,6 s, rien à lire"
mark "premier contenu visible"
seg "Texte de la réponse" 50 claude "2,5 s"
```

| Mesure | Ce qu'elle dit | Compte surtout pour |
|---|---|---|
| **Time to first token** (TTFT) | Le délai avant le premier token, même si c'est du thinking | Un diagnostic : le prompt est-il long à lire ? |
| **Premier contenu visible** (*time to first visible token*) | Le délai avant le premier texte ou le premier tool call utile | Un chat, un assistant vocal |
| **Latence totale** (*time to last token*) | Le délai jusqu'à la fin de la réponse, ou de toute la tâche | Un agent, un programme qui attend |
| **Vitesse de sortie** (*output tokens per second*) | Le nombre de tokens par seconde entre le premier et le dernier | Les réponses longues |

Selon les documents, « TTFT » désigne le premier token ou le premier contenu visible. Dans un énoncé, regarde ce que l'utilisateur attend réellement. Si le modèle réfléchit peu, les deux délais sont presque égaux.

## Décomposer une tâche

Un agent de support fait 6 appels au modèle. Chaque appel attend 1,2 seconde avant le premier token. Il écrit 1 800 tokens au total, à 60 tokens par seconde. Ses outils prennent 9 secondes, l'un après l'autre. Ces chiffres sont des exemples : relève les tiens dans tes traces.

```text
6 × 1,2 s  +  1 800 ÷ 60  +  9 s   =   7,2 + 30 + 9   =   46,2 s
```

```stack
title: La génération domine, donc c'est elle qu'on vise en premier
caption: La même tâche d'agent, à la même échelle. « Après » applique les trois premiers leviers du tableau qui suit. TTFT : l'attente du premier token, additionnée sur les six appels.
row "Avant : 46 s"
seg "TTFT" 7.2 data "7,2 s"
seg "Génération, thinking compris" 30 claude "30 s"
seg "Outils" 9 code "9 s"
row "Après : 26 s"
seg "TTFT" 4.2 data "4,2 s"
seg "Génération" 18 claude "18 s"
seg "Outils" 4 code "4 s"
seg "gagné" 20 plain "20 s"
```

Qu'est-ce que chaque levier peut enlever, au mieux ?

| Levier | Ce qui change | Gain estimé ici | Contrepartie |
|---|---|---|---|
| Cache sur le préfixe, le début commun des prompts | Le TTFT passe de 1,2 à 0,7 s par appel | 3 s | Aucune : la réponse ne change pas |
| Outils indépendants en parallèle | Les outils passent de 9 à 4 s | 5 s | Il faut des outils sans ordre imposé ni effet de bord |
| Sortie plus courte, effort réduit | La sortie passe de 1 800 à 1 080 tokens | 12 s | La qualité est à vérifier |
| Fast mode (à la place des autres leviers) | La sortie va jusqu'à 2,5 fois plus vite : 30 s deviennent 12 | 18 s au plus | Les tokens coûtent deux fois plus cher |

Avec les trois premiers, on passe à 26 secondes, en général sans payer plus : relire le cache et écrire moins coûtent moins cher. Le cache seul, réflexe habituel, aurait gagné 3 secondes sur 46. C'est la loi d'Amdahl : le gain maximal d'un levier est la taille du terme qu'il touche.

::: key
Écris l'équation avec tes chiffres avant de choisir. Un levier parfait sur 10 % du temps gagne 10 % au plus.
:::

## Les leviers, terme par terme

### Moins attendre le premier token

Le TTFT additionne surtout deux durées : un minimum propre au modèle, et la lecture de la partie du prompt qui **n'est pas en cache**.

- **[Prompt caching](#/m/prompt-caching).** Place le contenu stable en tête du prompt : l'API garde cette lecture pour les appels suivants. Le gain grandit avec la taille du préfixe, et il peut être petit. Sur Opus, Sonnet et Haiku 5.5, Anthropic a mesuré environ un quart de seconde de lecture pour 100 000 tokens hors cache. Avec des prompts de 17 000 tokens, le cache a réduit le coût de 85 %, sans gain de temps mesurable. Mesure donc ton propre gain : les exemples de ce module supposent une lecture plus lente, pour que l'effet se voie. Un prompt trop court n'est pas mis en cache, et l'API ne renvoie aucune erreur : seul `usage`, le compte des tokens, le montre. Le minimum va de 512 à 4 096 tokens selon le modèle, sur l'API Claude.
- **Moins d'entrée hors cache.** Transmets moins de passages de recherche, réduis les images à la bonne taille, et ne charge la description d'un outil que s'il sert.
- **Préchauffage** (*pre-warming*). Après un creux de trafic, le cache a expiré et la première requête relit tout le prompt : le cache est **froid**. Une requête avec `max_tokens=0` écrit le cache avant l'arrivée de l'utilisateur, sans générer de réponse. Elle est facturée comme une écriture de cache, si le préfixe n'y est pas déjà. Ce cache expire après 5 minutes sans lecture, ou une heure avec l'option longue : préchauffe donc juste avant l'arrivée du trafic. Ce levier ne sert que si le trafic a des creux et si quelqu'un attend cette première réponse.

```python
client.messages.create(                       # au démarrage du service, avant l'ouverture
    model=MODELE, max_tokens=0,
    output_config={"effort": "low"},          # effort et thinking du vrai trafic, sinon autre cache
    system=[{"type": "text", "text": PROMPT, "cache_control": {"type": "ephemeral"}}],
    messages=[{"role": "user", "content": "préchauffage"}],
)
```

- **Attention aux départs simultanés.** Une entrée de cache devient lisible quand la première réponse commence à arriver. Vingt requêtes lancées à la même milliseconde trouvent toutes un cache froid. Lance-en une, attends son premier token, puis envoie les autres.
- **Conversation très longue.** Même avec le cache, chaque appel renvoie tout l'historique sur le réseau. Les **message threads** (bêta, absents de certaines plateformes) laissent l'API garder la conversation quelques minutes, et ton code n'envoie que les nouveaux messages. Tu gagnes du temps d'envoi, mais Claude relit toujours toute la conversation, donc le coût ne change pas. Garde ta propre copie : la conversation gardée par l'API expire, et il faut alors tout renvoyer.

### Moins attendre la génération

- **Décris la forme de sortie.** Demander une décision et deux raisons plutôt qu'une longue note réduit directement les tokens. Demande en premier ce qui sert à agir. Pour modifier un long document, ne fais pas réécrire tout le texte. Demande seulement les passages modifiés, dans une forme fixe : le texte à trouver, puis le texte de remplacement. Ton code les applique, puis valide le résultat. Une génération de 40 secondes peut tomber à 2.
- **Baisse l'effort**, type de requête par type de requête. L'effort agit sur le thinking, le nombre de tool calls et, selon le modèle, la longueur du texte. Garde-le plus haut pour les cas difficiles, et vérifie chaque niveau sur l'eval. Sur les modèles qui l'acceptent, l'effort par message (bêta) permet de le changer d'un tour à l'autre sans perdre le cache.
- **Ne prends pas l'effort pour un plafond.** C'est une orientation donnée au modèle, pas un nombre de tokens. La limite dure est `max_tokens` pour un appel, et le plafond de tours ou de durée posé par ton code pour une tâche. Un effort trop bas peut même **allonger** le total. Exemple : un appel tombe de 8 à 5 secondes, mais l'agent fait 5 appels au lieu de 3. Et 30 % des tâches sont à refaire, au lieu de 5 %. Avant, une tâche réussie prenait 25 secondes : 3 appels × 8 s ÷ 95 % de réussite. Elle en prend maintenant 36 : 5 appels × 5 s ÷ 70 %. Mesure donc la durée par **tâche réussie**, pas par appel.
- **Change de modèle.** Un modèle plus petit écrit en général plus vite, mais son TTFT est parfois le même. Et la **tâche** n'est pas toujours plus rapide. Dans une mesure d'Anthropic, Haiku 5.5 sort près de quatre fois plus de tokens par seconde qu'Opus 5.5, mais il écrit presque trois fois plus de tokens par tâche. La tâche médiane n'est donc plus courte que d'un tiers environ, et les plus lentes n'y gagnent rien. Compare donc des secondes par tâche réussie.
- **Fast mode** (`speed: "fast"`). Le même modèle, avec les mêmes capacités, sort jusqu'à 2,5 fois plus de tokens par seconde, pour le double du prix. Ce mode agit sur la vitesse de sortie, pas sur le TTFT. Il n'existe que sur certains modèles et certaines plateformes : vérifie avant de le proposer. Il a ses propres rate limits et ne se combine pas avec le batch, l'envoi par lots. Les deux vitesses ne partagent pas le cache. Si une erreur 429 (quota dépassé) te fait revenir à la vitesse standard, l'API relit donc le prompt sans cache.

### Moins d'allers-retours

Chaque appel paie son propre TTFT. Un agent qui fait 12 appels, avec une seconde de TTFT chacun, passe 12 secondes à attendre, sans compter l'écriture.

- **Précharger.** Si chaque tâche commence par lire le dossier client, lis-le dans ton code et mets-le dans le premier message.
- **Grouper les lectures.** Un outil qui accepte 10 identifiants remplace 10 appels.
- **Confier au code ce qui n'a pas besoin du modèle**, comme convertir une date ou calculer un total. Le programmatic tool calling laisse Claude écrire un script qui enchaîne plusieurs appels d'outils sans repasser par le modèle. Lancer ce script a un coût fixe : il vaut la peine pour beaucoup d'appels ou de gros résultats, pas pour deux petites lectures.

### Moins de temps hors du modèle

Claude peut demander plusieurs outils dans une même réponse. L'attente ne disparaît que si **ton code** les exécute en parallèle.

```stack
title: Lancés ensemble, les trois outils ne durent que le temps du plus lent
caption: Claude demande les trois dans une même réponse. En série, on attend la somme des trois. En parallèle, on n'attend que la livraison. Les cadres en pointillé sont vides : l'outil a déjà fini.
row "En série : 4,5 s"
seg "stock" 1.2 code "1,2 s"
seg "prix" 1.5 data "1,5 s"
seg "livraison" 1.8 ext "1,8 s"
row "En parallèle : 1,8 s"
seg "stock" 1.2 code "1,2 s"
seg "" 3.3 plain
row ""
seg "prix" 1.5 data "1,5 s"
seg "" 3 plain
row ""
seg "livraison" 1.8 ext "1,8 s"
seg "gagné" 2.7 plain "2,7 s"
```

```python
if r.stop_reason != "tool_use":                          # refusal ou réponse coupée :
    return                                               # n'exécute aucun outil
appels = [b for b in r.content if b.type == "tool_use"]
sorties = await asyncio.gather(*(executer(b, timeout=5) for b in appels),
                               return_exceptions=True)   # un échec n'annule pas les autres
messages += [
    {"role": "assistant", "content": r.content},
    {"role": "user", "content": [                       # tous les résultats ensemble
        {"type": "tool_result", "tool_use_id": b.id,
         "content": repr(s) if isinstance(s, Exception) else s,
         "is_error": isinstance(s, Exception)}           # un outil en échec répond aussi
        for b, s in zip(appels, sorties)]},
]
```

Garde cinq réflexes :

- Vérifie `stop_reason` : après un refusal (réponse bloquée par sécurité) ou une réponse coupée, n'exécute aucun outil.
- Fixe un `timeout` par outil.
- Rends un résultat pour chaque appel, même en échec, sinon l'API refuse la requête suivante.
- Ne lance pas en parallèle des actions qui ont un ordre ou un effet de bord.
- Vérifie que `disable_parallel_tool_use` n'est pas à `true` : Claude ne demanderait plus qu'un outil par réponse.

Pour des sous-tâches indépendantes, des subagents en parallèle ramènent l'attente à celle de la plus lente, mais ils consomment en général plus de tokens.

**Un seul outil est lent, ou chaque outil attend le résultat du précédent.** L'exécution en parallèle ne sert alors à rien. Il reste deux leviers :

- **Garder le résultat de l'outil en cache**, dans ton application, si la même demande revient et si la donnée tolère un peu de retard. La clé contient tout ce qui change la réponse : le client, la langue, les paramètres. La durée de vie est courte. Un outil de tarifs qui prend 6 secondes, avec 70 % de demandes déjà vues dans les dix minutes, tombe à 1,8 seconde en moyenne, car 30 % des demandes attendent encore 6 secondes. Ce n'est pas le prompt caching, qui garde la lecture du prompt.
- **L'appeler de façon asynchrone**, si l'outil dure des minutes et si Claude a autre chose à faire pendant ce temps. Ton code répond tout de suite « en cours », puis livre le résultat plus tard. Cette livraison demande un appel de plus au modèle, donc elle fait perdre du temps avec un outil de quelques secondes. Le montage est dans [les outils](#/m/tool-use).

## Ce que l'utilisateur ressent

Une réponse de 600 tokens à 60 tokens par seconde prend 10 secondes à écrire, après une seconde de TTFT. Le **streaming** envoie les tokens à mesure qu'ils sont produits.

```stack
title: Le streaming ne raccourcit pas la réponse, il laisse lire dix secondes plus tôt
caption: Une réponse de 600 tokens, écrite à 60 tokens par seconde après une seconde d'attente.
row "Sans streaming : 11 s"
seg "Écran vide" 11 danger "11 s"
row "Avec streaming : 11 s aussi"
seg "Attente" 1 danger "1 s"
seg "Le texte s'affiche pendant qu'il s'écrit" 10 ok "10 s, déjà lisibles"
```

Devant un énoncé, demande donc d'abord qui attend, et quoi.

```flow
title: Ce que l'on attend désigne les leviers à essayer
caption: TTFT : time to first token, l'attente du premier token. Batch : un envoi par lots, avec une réponse différée.
dir: TB
node q "Qu'attend-on ?" human
node p "Le début de la réponse\nune personne lit" plain
node t "La fin de la tâche\nquel terme domine ?" plain
node b "Rien de pressé\ntravail différé" plain
node p2 "Streaming, puis TTFT\ncache, moins d'entrée,\nmoins de thinking" ok
node t1 "Génération\nsortie courte,\neffort, modèle" claude
node t2 "Allers-retours\nprécharger,\nregrouper" code
node t3 "Outils\nparallèle,\ntimeouts" ext
node b2 "Batch\nmoitié prix" data
q -> p
q -> t
q -> b
p -> p2
t -> t1
t -> t2
t -> t3
b -> b2
```

Le streaming a ses limites. Une sortie JSON lue par un programme n'est en général utilisable qu'à la fin. Un guardrail (un contrôle automatique) qui doit lire la réponse entière avant affichage annule le bénéfice : tu choisis entre sécurité et réactivité. Et pendant que le modèle réfléchit, l'écran reste vide : par défaut, les modèles récents ne renvoient pas le texte de leur thinking. Demande-leur un résumé à afficher, avec `display: "summarized"` dans le réglage `thinking`, ou fais patienter par un message de l'application (« je consulte ta commande »).

Dans une boucle d'agent, le streaming peut aussi raccourcir un peu la durée totale. Ton code lance alors chaque outil dès que son appel est arrivé en entier, sans attendre la fin de la réponse. Réserve cette avance aux lectures, car la réponse peut encore finir par un refusal.

## Lever la contrainte limitante, au moindre coût

Quand un système a plusieurs défauts, un seul empêche souvent de tenir l'exigence. C'est la **contrainte limitante** (*binding constraint*). Traite-la en premier, avec le levier qui sacrifie le moins.

| Ce que montre l'énoncé | Premier levier | Levier tentant, mais sans effet ici |
|---|---|---|
| Le premier token est lent, le préfixe est long et identique | Le cache | Le fast mode |
| Le premier token est lent, avec 60 passages de recherche dans le prompt | Moins de passages, mieux triés | Un modèle plus grand |
| La réponse est longue et la génération domine | La forme de sortie, l'effort, puis le fast mode | Le cache |
| 12 appels se suivent | Précharger les données, grouper les lectures | Le streaming |
| Les outils sont lents et indépendants | L'exécution parallèle, avec des timeouts | Un modèle plus petit |
| Un seul outil est lent, ou les outils s'enchaînent | Le cache du résultat dans ton application. L'appel asynchrone si l'outil dure des minutes | Un effort plus bas, le prompt caching, l'exécution parallèle |
| Des erreurs 429 provoquent des attentes | Une marge sous les [rate limits](#/m/debit-capacite), une file d'attente | Des tentatives plus rapprochées |
| Personne n'attend le résultat | Le batch, pour le coût | Tous les leviers de latence |

### La profondeur de retrieval

Dans un [RAG](#/m/rag), le retrieval est la recherche des passages à donner à Claude. La **profondeur de retrieval** (*retrieval depth*) est le nombre `k` de passages transmis. Un `k` élevé augmente la chance d'avoir la bonne information. Il allonge aussi la lecture, car ces passages changent à chaque question et ne sont donc pas en cache. Enfin, il ajoute du bruit qui peut dégrader la réponse.

Mesure le recall@k (la part des bonnes sources présentes dans les `k` passages) et la qualité des réponses pour plusieurs valeurs de `k`. Prends ensuite le plus petit `k` qui respecte le **plancher de qualité** (*quality floor*), c'est-à-dire le niveau minimal accepté. Un **reranker** est un second tri, plus fin, des passages trouvés. Il ajoute un peu d'attente, mais il peut permettre de passer de 40 passages à 8 sans perdre la bonne source. Une agentic search, où le modèle relance plusieurs requêtes, multiplie les allers-retours : garde-la pour les questions qui en ont besoin.

Avant de réduire un bloc du prompt, demande-toi lequel pèse vraiment. L'assistant d'un hôtel envoie 18 000 tokens de consignes, lus depuis le cache, et 6 000 tokens d'avis de voyageurs, différents à chaque question. Les consignes forment le plus gros bloc. Mais un token lu depuis le cache coûte au plus 0,1 fois le prix d'entrée. Les consignes coûtent donc au plus autant que 1 800 tokens au plein tarif, contre 6 000 pour les avis. Les avis allongent aussi le plus la lecture : ce sont eux qu'on réduit. Le module sur le coût donne la méthode complète, le [coût pondéré](#/m/cout).

### Le mode d'appel

Le même prompt peut partir de quatre façons. Le mode ne change pas la vitesse du modèle, il change qui attend et combien de temps.

| Mode | Convient quand | Ne convient pas quand |
|---|---|---|
| **Synchrone** | Un programme attend une réponse courte et complète | La réponse est longue et quelqu'un regarde |
| **Streaming** | Une personne lit le texte à mesure qu'il arrive | Un programme a besoin du résultat entier |
| **Asynchrone** (file, puis notification) | La tâche dure des minutes et l'utilisateur peut faire autre chose | L'utilisateur a besoin de la réponse pour continuer |
| **Batch** | Personne n'attend et le volume est grand. La plupart des lots finissent en moins d'une heure, et un lot expire après 24 heures | Le résultat est attendu en quelques minutes |

Rendre une tâche asynchrone est parfois la meilleure solution. Un rapport de 4 minutes ne tient pas dans une requête web de 30 secondes. Réponds tout de suite par un accusé de réception, traite la tâche dans une file, puis notifie l'utilisateur à la fin. L'[exécution durable](#/m/execution-durable) détaille ce montage.

## p50, p99 et la queue

Le p50 est la médiane : la moitié des requêtes vont plus vite. Le p99 est le délai que seule une requête sur cent dépasse. Les requêtes les plus lentes forment la **queue** (*tail latency*). Une moyenne ne montre ni l'un ni l'autre. Avec 10 subagents en parallèle, la tâche attend le plus lent. Si chacun a 1 % de chances d'être très lent, indépendamment des autres, la tâche l'est dans près de 10 % des cas.

Compare les requêtes lentes aux requêtes médianes. La différence désigne le remède.

```flow
title: Un mauvais p99 a trois grandes causes, et chacune a son remède
caption: p99 : le délai que seule une requête sur cent dépasse. Doubler : lancer une seconde requête identique, et garder la plus rapide.
dir: TB
node q "Qu'ont de différent\nles requêtes lentes ?" plain
node a "Travail long\nplus d'appels,\nplus de tokens" data
node b "Variance\nmême travail,\ndurée au hasard" data
node c "Blocage\nune attente hors\ngénération" danger
node a2 "Raccourcir\nplafond de tours\net de durée" ok
node b2 "Doubler\naprès un délai,\nsi lecture seule" ok
node c2 "Débloquer\ntimeout, cache,\nmarge de débit" ok
q -> a
q -> b
q -> c
a -> a2
b -> b2
c -> c2
```

Doubler une requête (*hedged request*) veut dire en lancer une seconde si la première dépasse un délai, puis garder la plus rapide. La seconde se paie aussi. Les blocages courants sont un cache froid, un outil sans timeout, un retry et une compaction (le résumé d'une conversation trop longue), qu'on peut passer [en arrière-plan](#/m/contexte-memoire).

D'autres attentes viennent de l'API. Au-delà des limites par minute de ton organisation, ou après une hausse brutale du trafic (*ramp limit*), elle renvoie des erreurs 429. Quand le service est surchargé, elle renvoie une erreur 529, même si ton trafic est faible. Ne promets donc pas une réponse immédiate à tout volume. Fais préciser le volume et la charge de pointe, puis prévois une file d'attente et un modèle de secours, dont le quota est séparé.

Un levier n'agit pas toujours de la même façon sur le p50 et sur la queue. Quand Anthropic a baissé l'effort d'Opus 5.5 de `medium` à `low`, le p50 a baissé de 13 %, sans changement net du p90, le délai qu'une tâche sur dix dépasse. Un modèle plus petit peut même améliorer le p50 et dégrader la queue, s'il s'enlise sur les cas difficiles.

::: trap Les réglages par défaut du SDK
Par défaut, le SDK Python attend jusqu'à 10 minutes une réponse sans streaming, et réessaie deux fois. Pour une API qui a promis une réponse en 8 secondes, une requête bloquée dépasse l'engagement bien avant la première erreur visible. Fixe le timeout et le nombre de tentatives d'après ta promesse, et mesure la latence retries compris.
:::

Un plafond de tours ou de durée ne suffit pas toujours. Un arrêt sec à 30 secondes laisse la tâche sans réponse. Préviens le modèle avant : au dernier tour permis, un message lui demande de conclure avec ce qu'il a.

## Mesurer sans se tromper

- Pour chaque appel, note quatre instants : l'envoi, le premier token, le premier contenu visible et la fin. Ajoute `usage` (les tokens consommés), `stop_reason` (la raison de l'arrêt) et le nombre de tentatives. Pour chaque tâche, enregistre le nombre d'appels, le temps passé dans les outils et la durée totale.
- Compare les deux versions **dans la même campagne de mesure**, en alternant. La vitesse du service varie d'une heure à l'autre, donc une mesure d'hier ne sert pas de référence.
- Préchauffe le cache des deux versions avant de chronométrer.
- Un percentile a besoin de données. Il faut une dizaine de tâches plus lentes que lui : environ 100 tâches pour lire un p90, et 1 000 pour un p99.
- Regarde toujours ensemble les secondes, la qualité et le coût. Une version plus rapide qui passe sous le plancher de qualité est rejetée. La méthode est dans [les expériences](#/m/experiences).

::: case Le conseiller qui attend le début de la réponse
**Situation.** Un assistant aide des conseillers pendant l'appel client. Le premier contenu doit être visible en moins de 1,5 seconde au p95, avec une qualité d'au moins 90 % sur l'eval. Aujourd'hui, on mesure 2,85 secondes et 93 %. La réponse arrive déjà en streaming. Le modèle tourne à effort bas et réfléchit très peu sur ces questions, donc le premier token est presque aussitôt lisible.

**La mesure.** Sur une requête type du p95, la recherche prend 0,35 s et le reranking 0,6 s. Le TTFT prend 1,9 s, pour 40 000 tokens lus : 40 passages de 500 tokens, puis 20 000 tokens de consignes et d'exemples, toujours les mêmes. `cache_read_input_tokens`, le nombre de tokens relus depuis le cache, vaut 0. La génération dure 4 secondes, après le premier token.

**Ce qu'on élimine.** Le fast mode accélère la génération, qui vient après ce qu'on attend : il coûterait le double pour rien. Le streaming est déjà en place. Un modèle plus petit descend à 86 % sur l'eval, sous le plancher.

**Décision.**
1. Placer les consignes et les exemples **avant** les passages, avec un breakpoint (la marque de fin de la partie à garder en cache). La moitié du prompt se lit alors depuis le cache.
2. Garder le reranking, et ne transmettre que les 8 meilleurs passages. Le recall@8 mesuré vaut l'ancien recall@40, et les passages, seule partie hors cache, tombent à 4 000 tokens.
3. Préchauffer le cache à l'ouverture du centre d'appels et après la pause de midi, car les premières requêtes, sans cache, pèsent sur le p95.

```stack
title: Tout le gain vient de l'attente du premier token (TTFT)
caption: Délai avant le premier contenu visible, à la même échelle. Exigence : 1,5 s.
row "Avant : 2,85 s"
seg "Recherche" 0.35 code "0,35 s"
seg "Reranking" 0.6 code "0,6 s"
seg "TTFT, 40 000 tokens lus sans cache" 1.9 danger "1,9 s"
row "Après : 1,45 s, qualité inchangée à 93 %"
seg "Recherche" 0.35 code "0,35 s"
seg "Reranking" 0.6 code "0,6 s"
seg "TTFT" 0.5 ok "0,5 s"
seg "gagné" 1.4 plain "1,4 s"
```

**Ce qu'on n'a pas fait.** Supprimer le reranking gagnait 0,6 s mais obligeait à garder 40 passages pour ne pas perdre la bonne source. La marge finale est mince : on surveille le p95, et la recherche est le prochain poste à réduire.
:::

## Pièges d'examen

Ces réponses tentent, mais elles sont mauvaises dans le cas décrit.

- **« Activer le streaming »** quand le client est un programme, ou quand l'énoncé parle de durée totale.
- **« Activer le cache »** quand la sortie fait 80 % du temps.
- **« Fast mode »** pour un premier token lent dû à un long prompt : il accélère la sortie.
- **« Prendre le plus petit modèle »** sans regarder le plancher de qualité ni la durée de la tâche complète.
- **« Augmenter `k` »** pour la qualité alors que la latence est la contrainte et que le recall est déjà bon.
- **« Paralléliser »** des outils dont l'un dépend de l'autre, ou qui écrivent. Pour un seul outil lent, pense au cache de son résultat.
- **« Baisser l'effort partout »** sans regarder les échecs : les reprises peuvent coûter plus de temps qu'on n'en gagne.
- **« La moyenne est bonne »** quand l'engagement porte sur le p99.
- **« Baisser `max_tokens` »** pour aller plus vite : la réponse est coupée, pas plus concise.

## Fiche de révision

| À savoir | Valeur ou règle |
|---|---|
| Durée d'une tâche | Appels × TTFT + tokens de sortie ÷ vitesse + reste (outils, réseau, files) |
| TTFT, l'attente du premier token | Minimum du modèle + lecture du prompt hors cache |
| Premier contenu visible | Il arrive après le thinking, s'il y en a |
| Cache | Il réduit le TTFT, pas la génération |
| Préchauffage | Après un creux, une requête à `max_tokens=0` remplit le cache avant l'arrivée des utilisateurs. Elle est facturée |
| Départs simultanés | Le cache n'est lisible qu'après le premier token de la première requête. Lances-en une, puis les autres |
| Effort | Il oriente Claude, sans plafonner. Trop bas, il peut allonger la tâche par des reprises : mesure par tâche réussie |
| Fast mode | Il double le prix et accélère la sortie, pas le TTFT. Son cache est séparé |
| Streaming | Il réduit l'attente ressentie, pas la durée de la réponse |
| Écran vide pendant le thinking | Un résumé du thinking (`display: "summarized"`), un effort plus bas ou un message de l'application |
| Promesse « tout de suite, à tout volume » | Intenable : l'API renvoie un 429 au-delà de tes limites, un 529 si le service est surchargé |
| Outils parallèles | Ton code vérifie `stop_reason`, les lance ensemble et rend tous les résultats, échecs compris, dans un seul message |
| Un seul outil lent | Garde son résultat en cache (clé complète, durée courte), ou appelle-le en asynchrone s'il dure des minutes |
| Nombre `k` de passages envoyés | Prends le plus petit `k` qui respecte le plancher de qualité. Un reranker (second tri) aide à le réduire |
| p99, dépassé par 1 % des requêtes | Cherche la cause : travail trop long, durée due au hasard ou blocage. Chacune a son remède |
| Requête doublée | On en lance une seconde et on garde la plus rapide. Elle corrige une lenteur due au hasard, à condition de ne rien modifier |
| Long document à retoucher | Claude donne les passages modifiés, ton code les applique |
| Mesure | Compare les deux versions en même temps, cache chaud, avec la qualité et le coût |

**Le réflexe** : qui attend quoi ? Quel terme domine ? Quel levier touche ce terme en sacrifiant le moins ?
