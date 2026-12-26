---
id: latence
title: La latence, du premier token à la tâche finie
summary: Nommer l'attente qui gêne, la décomposer, puis choisir le levier qui agit sur la partie dominante.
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
- Une tâche dure : **nombre d'appels × time to first token (TTFT) + tokens de sortie ÷ vitesse de sortie + tout le reste** (outils, réseau, files d'attente).
- Le **cache** agit sur le premier terme. L'**effort** et la forme de sortie agissent sur le deuxième. Les **outils parallèles** agissent sur le troisième.
- Le **streaming** ne raccourcit pas la réponse. Il laisse lire plus tôt.
- Le p50 et le p99 n'ont pas les mêmes causes. Cherche pourquoi les requêtes lentes sont lentes avant de choisir.

## Nommer l'attente

Un assistant vocal et un agent qui prépare un rapport de 10 pages ont tous les deux un problème de latence. Le premier est inutilisable si 2 secondes passent avant qu'il parle. Le second peut réfléchir une minute, personne ne regarde.

Une réponse a trois instants à mesurer :

```stack
title: Le premier token n'est pas toujours ce que l'utilisateur voit en premier
caption: Une réponse, de l'envoi à la fin. Durées d'illustration. La fin de la barre est la latence totale.
seg "Lecture du prompt" 18 data "0,9 s"
mark "premier token (TTFT)"
seg "Thinking" 32 danger "1,6 s, rien à lire"
mark "premier contenu visible"
seg "Texte de la réponse" 50 claude "2,5 s"
```

| Mesure | Ce qu'elle dit | Compte surtout pour |
|---|---|---|
| **Time to first token** (TTFT) | Délai avant le premier token, même si c'est du thinking | Isoler la lecture du prompt |
| **Délai du premier contenu visible** | Délai avant le premier texte ou le premier appel d'outil utile | Chat, voix |
| **Latence totale** (time to last token) | Délai jusqu'à la fin de la réponse, ou de toute la tâche | Agent, appel entre machines |
| **Vitesse de sortie** | Tokens par seconde entre le premier et le dernier | Réponses longues |

Beaucoup de gens disent « TTFT » pour les deux premières lignes. Dans un énoncé, regarde ce que l'utilisateur attend réellement. Si le modèle réfléchit peu, les deux délais se confondent.

## Décomposer une tâche

Un agent de support fait 6 appels au modèle. Chaque appel attend 1,2 seconde avant le premier token. Il écrit 1 800 tokens au total, à 60 tokens par seconde. Ses outils prennent 9 secondes, l'un après l'autre.

```text
6 × 1,2 s  +  1 800 ÷ 60  +  9 s   =   7,2 + 30 + 9   =   46,2 s
```

```stack
title: La génération domine, donc c'est elle qu'on vise en premier
caption: Une tâche d'agent, même échelle. Durées d'illustration, avec les trois premiers leviers du tableau.
row "Avant : 46 s"
seg "TTFT" 7.2 data "7,2 s"
seg "Génération, thinking compris" 30 claude "30 s"
seg "Outils" 9 code "9 s"
row "Après : 26 s"
seg "TTFT" 4.2 data "4,2 s"
seg "Génération" 18 claude "18 s"
seg "Outils" 4 code "4 s"
seg "gagné" 20 plain "20 s"
```

Qu'est-ce que chaque levier peut enlever, au mieux ?

| Levier | Terme visé | Gain estimé sur ce profil | Contrepartie |
|---|---|---|---|
| Cache sur le préfixe | TTFT de 1,2 à 0,7 s | 3 s | Aucune sur la réponse |
| Outils indépendants en parallèle | 9 à 4 s | 5 s | Seulement s'ils n'ont pas d'ordre ni d'effet |
| Sortie plus courte, effort réduit | 1 800 à 1 080 tokens | 12 s | Qualité à vérifier |
| Fast mode (sans changer la sortie) | Vitesse jusqu'à 2,5 fois | 18 s au plus | Tokens deux fois plus chers |

Avec les trois premiers, on passe à 26 secondes sans payer plus. Le cache seul, réflexe habituel, aurait gagné 3 secondes sur 46. C'est la loi d'Amdahl : le gain maximal d'un levier est la taille du terme qu'il touche.

::: key
Écris l'équation avec tes chiffres avant de choisir. Un levier parfait sur 10 % du temps gagne 10 %.
:::

## Les leviers, terme par terme

### Moins attendre le premier token

Le TTFT comprend un plancher propre au modèle, plus la lecture de la partie **non cachée** du prompt.

- **[Prompt caching](#/m/prompt-caching)**, contenu stable en tête. Le gain grandit avec la taille du préfixe. Sur un prompt court, il peut être invisible en secondes, même quand il est réel en dollars.
- **Moins d'entrée non cachée.** Passages de recherche moins nombreux, images à la bonne taille, outils chargés à la demande.
- **Préchauffage** (pre-warming). La première requête après un creux relit tout à froid. Une requête avec `max_tokens=0` écrit le cache avant l'arrivée de l'utilisateur, sans générer de réponse. Elle est facturée comme une écriture. L'entrée expire après 5 minutes sans lecture, ou une heure avec l'option longue : préchauffe donc juste avant l'arrivée du trafic. N'y pense que si le trafic a des creux et si quelqu'un attend cette première réponse.

```python
client.messages.create(                       # au démarrage du service, avant l'ouverture
    model=MODELE, max_tokens=0,
    output_config={"effort": "low"},          # identique au vrai trafic, sinon autre cache
    system=[{"type": "text", "text": PROMPT, "cache_control": {"type": "ephemeral"}}],
    messages=[{"role": "user", "content": "préchauffage"}],
)
```

- **Attention aux départs simultanés.** Une entrée de cache devient lisible quand la première réponse commence à arriver. Vingt requêtes lancées à la même milliseconde lisent toutes à froid. Lance-en une, attends son premier token, puis envoie les autres.
- **Conversation très longue.** Même avec le cache, chaque appel renvoie tout l'historique sur le réseau. Les **message threads** (bêta) laissent l'API garder la conversation quelques minutes, et ton code n'envoie que les nouveaux messages. Garde ta propre copie : le fil expire, et il faut alors tout renvoyer.

### Moins attendre la génération

- **Décris la forme de sortie.** Demander une décision et deux raisons plutôt qu'un mémo réduit directement les tokens. Mets ce qui sert à agir en premier. Pour modifier un long document, ne fais pas réécrire tout le texte : demande seulement les passages modifiés, dans une forme fixe (texte à trouver, texte de remplacement), et laisse ton code les appliquer et valider le résultat. Une génération de 40 secondes peut tomber à 2.
- **Baisse l'effort.** Il agit sur le thinking, le texte et souvent le nombre d'appels d'outils. Sur les modèles qui l'acceptent, l'effort par message (bêta) garde le cache entre tours faciles et difficiles.
- **Change de modèle.** Un modèle plus petit a en général un TTFT plus court et une sortie plus rapide. Une **tâche** n'est pas toujours plus rapide pour autant : s'il écrit trois fois plus ou fait deux tours de plus, il rend l'avance. Compare des secondes par tâche réussie.
- **Fast mode** (`speed: "fast"`). Même modèle, mêmes capacités, jusqu'à 2,5 fois plus de tokens par seconde, pour le double du prix. Il agit sur la vitesse de sortie, pas sur le TTFT. Il n'existe que sur certains modèles et certaines plateformes, qui changent : vérifie avant de le proposer. Il a ses propres rate limits et ne se combine pas avec le batch. Les deux vitesses ne partagent pas le cache : basculer vers la vitesse standard après une erreur 429 repart donc à froid.

### Moins d'allers-retours

Chaque appel paie son propre TTFT. Un agent qui fait 12 appels d'une seconde attend 12 secondes avant d'avoir écrit quoi que ce soit.

- **Précharger.** Si chaque tâche commence par lire le dossier client, lis-le dans ton code et mets-le dans le premier message.
- **Renvoyer plus par appel.** Un outil qui accepte 10 identifiants remplace 10 appels.
- **Sortir du modèle ce qui n'a pas besoin de lui.** Convertir une date ou calculer un total est l'affaire du code. Le programmatic tool calling laisse Claude écrire un script qui enchaîne plusieurs appels sans repasser par lui.

### Moins de temps hors du modèle

Claude peut demander plusieurs outils dans une même réponse. L'attente ne disparaît que si **ton code** les exécute en parallèle.

```seq
title: Claude groupe les appels, ton code les lance en même temps
actor c "Claude" claude
actor h "Ton harness" code
actor o "Outils" ext
c -> h "3 appels d'outils"
h -> o "stock (1,2 s)"
h -> o "prix (1,5 s)"
h -> o "livraison (1,8 s)"
note h,o "en parallèle : 1,8 s, le plus lent. En série : 4,5 s, la somme" ok
o --> h "3 résultats"
h -> c "un seul message user, 3 tool_result"
```

```python
appels = [b for b in r.content if b.type == "tool_use"]
sorties = await asyncio.gather(*(executer(b, timeout=5) for b in appels))
messages += [
    {"role": "assistant", "content": r.content},
    {"role": "user", "content": [                       # tous les résultats ensemble
        {"type": "tool_result", "tool_use_id": b.id, "content": s}
        for b, s in zip(appels, sorties)]},
]
```

Trois réflexes : un `timeout` par outil, aucun parallélisme pour les actions qui ont un ordre ou un effet, et une vérification que `disable_parallel_tool_use` n'est pas resté à `true`. Pour des sous-tâches indépendantes, des sous-agents en parallèle ramènent l'attente à la plus lente, contre un coût plus élevé.

## Ce que l'utilisateur ressent

Une réponse de 600 tokens à 60 tokens par seconde prend 10 secondes à écrire, après une seconde de TTFT. Le **streaming** envoie les tokens à mesure qu'ils sont produits.

```stack
title: Le streaming ne raccourcit rien, il laisse lire dix secondes plus tôt
row "Sans streaming : 11 s"
seg "Écran vide" 11 danger "11 s"
row "Avec streaming : 11 s aussi"
seg "Attente" 1 danger "1 s"
seg "Le texte s'affiche pendant qu'il s'écrit" 10 ok "10 s, déjà lisibles"
```

D'où la première question à poser devant un énoncé : qui attend, et quoi ?

```flow
title: Ce qui est attendu choisit la famille de leviers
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

Le streaming a ses limites. Une sortie JSON lue par un programme n'est utilisable qu'à la fin. Un garde-fou qui doit valider la réponse entière avant affichage annule le bénéfice : c'est un choix à faire entre sécurité et réactivité. Et pendant que le modèle réfléchit, le flux peut rester sans texte visible. Un état affiché par l'application (« je consulte ta commande ») comble ce silence.

## Lever la contrainte qui lie, au moindre coût

Quand un système a plusieurs défauts, une seule contrainte empêche de tenir l'exigence. C'est la **contrainte qui lie** (binding constraint). C'est elle qu'on traite, avec le levier qui sacrifie le moins.

| Contrainte démontrée par l'énoncé | Premier levier | Levier tentant mais à côté |
|---|---|---|
| Premier token lent, préfixe long et identique | Cache | Fast mode |
| Premier token lent, 60 passages dans le prompt | Moins de passages, mieux triés | Modèle plus grand |
| Réponse longue, génération dominante | Forme de sortie, effort, puis fast mode | Cache |
| 12 appels en série | Préchargement, outils groupés | Streaming |
| Outils lents et indépendants | Exécution parallèle, timeouts | Modèle plus petit |
| Pics de 429 suivis d'attentes | Marge de [débit](#/m/debit-capacite), file d'attente | Baisser l'effort |
| Traitement que personne n'attend | Batch, pour le coût | Tout levier de latence |

### La profondeur de retrieval

Dans un [RAG](#/m/rag), le nombre de passages transmis (`k`) règle trois choses à la fois. Un `k` élevé augmente la chance d'avoir la bonne information, allonge la lecture (ces passages changent à chaque question, donc le cache ne les couvre pas) et ajoute du bruit qui peut dégrader la réponse.

La démarche : mesure le recall@k (la part des bonnes sources présentes dans les `k` passages) et la qualité de réponse pour plusieurs valeurs de `k`, puis prends le plus petit `k` qui tient le plancher. Un **reranker**, un second tri plus fin des passages, ajoute quelques centaines de millisecondes, mais permet souvent de passer de 40 passages à 8 sans perdre la bonne source. Une recherche agentique, où le modèle relance plusieurs requêtes, multiplie les allers-retours : garde-la pour les questions qui en ont besoin.

Avant de réduire un bloc du prompt, demande lequel pèse vraiment. Prenons l'assistant d'un hôtel. Il envoie 18 000 tokens de consignes, lus depuis le cache, et 6 000 tokens d'avis de voyageurs, différents à chaque question. Le plus gros bloc est celui des consignes, mais une lecture de cache coûte au plus 0,1 fois le prix d'entrée : 1 800 tokens en équivalent plein tarif, contre 6 000 pour les avis. Ce sont aussi les avis qui allongent le plus la lecture. On réduit donc les avis. Le module sur le coût donne la méthode complète, le [coût pondéré](#/m/cout).

### Le mode d'appel

Le même prompt peut partir de quatre façons. Le mode ne change pas la vitesse du modèle, il change qui attend et combien de temps.

| Mode | Convient quand | Ne convient pas quand |
|---|---|---|
| **Synchrone** | Un programme attend une réponse courte et complète | La réponse est longue et quelqu'un regarde |
| **Streaming** | Une personne lit au fil de l'eau, ou la réponse est longue | Le consommateur a besoin du résultat entier |
| **Asynchrone** (file, puis notification) | La tâche dure des minutes et l'utilisateur peut faire autre chose | La réponse conditionne le geste suivant |
| **Batch** | Personne n'attend, le volume est grand | Une échéance en minutes doit être tenue |

Rendre une tâche asynchrone est parfois la vraie réponse. Un rapport de 4 minutes ne tiendra jamais dans une requête web de 30 secondes, quel que soit le levier. Rends un accusé de réception, travaille en file, notifie à la fin. L'[exécution durable](#/m/execution-durable) détaille ce montage.

## p50, p99 et la queue

Le **p50** est l'attente ordinaire. Le **p99** est celle d'une requête sur cent. Une moyenne ne montre ni l'un ni l'autre. Avec 10 sous-agents en parallèle, la tâche attend le plus lent : si chacun a 1 % de chances d'être très lent, la tâche l'est dans près de 10 % des cas.

Compare les requêtes lentes aux requêtes médianes. La différence désigne le remède.

```flow
title: Trois causes d'un mauvais p99, trois remèdes différents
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

Doubler une requête (**hedged request**) veut dire en lancer une seconde si la première dépasse un délai, puis garder la plus rapide. Les blocages courants sont un cache froid, un outil sans timeout, un retry après une 429 et une compaction, qu'on peut passer [en arrière-plan](#/m/contexte-memoire).

Baisser l'effort améliore souvent le p50 plus que le p99. Un modèle plus petit peut même améliorer le p50 et dégrader le p99, s'il s'enlise sur les cas difficiles.

::: trap Les réglages par défaut du SDK
Le SDK Python attend jusqu'à 10 minutes et réessaie deux fois. Pour une API qui a promis une réponse en 8 secondes, une requête bloquée dépasse largement l'engagement sans jamais produire d'erreur visible. Fixe le timeout et le nombre de tentatives d'après ta promesse, et mesure la latence retries compris.
:::

Un plafond ne suffit pas toujours. Un arrêt sec à 30 secondes rend une tâche sans réponse. Préviens le modèle avant : au dernier tour permis, un message lui demande de conclure avec ce qu'il a.

## Mesurer sans se tromper

- Enregistre par appel : envoi, premier token, premier contenu visible, fin, `usage`, `stop_reason`, nombre de tentatives. Et par tâche : nombre d'appels, temps d'outils, durée totale.
- Compare les deux versions **dans la même campagne**, en alternant. La vitesse du service varie d'une heure à l'autre, une mesure d'hier ne sert pas de référence.
- Préchauffe le cache des deux versions avant de chronométrer.
- Un percentile a besoin de données : de l'ordre de 100 tâches pour lire un p90, de 1 000 pour un p99.
- Lis toujours secondes, qualité et coût ensemble. Une version plus rapide qui passe sous le plancher de qualité est rejetée. La méthode est dans [les expériences](#/m/experiences).

::: case Le conseiller qui attend le début de la réponse
**Situation.** Un assistant aide des conseillers pendant l'appel client. L'exigence : premier contenu visible en moins de 1,5 seconde au p95, qualité d'au moins 90 % sur l'eval. Aujourd'hui, 2,85 secondes et 93 %. La réponse est déjà streamée. Le modèle tourne à effort bas et réfléchit très peu sur ces questions, donc le premier token est presque aussitôt lisible.

**Le profil.** Recherche 0,35 s. Reranking 0,6 s. TTFT 1,9 s, pour 40 000 tokens lus : 40 passages de 500 tokens, puis 20 000 tokens de consignes et d'outils. `cache_read_input_tokens` vaut 0. La génération dure 4 secondes, après le premier token.

**Ce qu'on élimine.** La génération : elle vient après ce qu'on attend, donc le fast mode (sortie plus rapide, tokens deux fois plus chers) coûterait le double pour rien. Le streaming : déjà en place. Le modèle plus petit : il descend à 86 % sur l'eval, sous le plancher.

**Décision.**
1. Consignes et outils **avant** les passages, avec un breakpoint. La moitié du prompt devient lisible depuis le cache.
2. Garder le reranking, et ne transmettre que les 8 meilleurs passages. Le recall@8 mesuré vaut l'ancien recall@40, et les passages, seule partie non cachée, tombent à 4 000 tokens.
3. Préchauffer le cache à l'ouverture du centre d'appels et après la pause de midi, car les premières requêtes froides pèsent sur le p95.

```stack
title: Tout le gain vient du TTFT
caption: Délai avant le premier contenu visible, même échelle. Exigence : 1,5 s.
row "Avant : 2,85 s"
seg "Recherche" 0.35 code "0,35 s"
seg "Reranking" 0.6 code "0,6 s"
seg "TTFT, 40 000 tokens relus sans cache" 1.9 danger "1,9 s"
row "Après : 1,45 s, qualité inchangée à 93 %"
seg "Recherche" 0.35 code "0,35 s"
seg "Reranking" 0.6 code "0,6 s"
seg "TTFT" 0.5 ok "0,5 s"
seg "gagné" 1.4 plain "1,4 s"
```

**Ce qu'on n'a pas fait.** Supprimer le reranking gagnait 0,6 s mais obligeait à garder 40 passages pour trouver la bonne source. La marge finale est mince : on surveille le p95, et la recherche est le prochain poste à réduire.
:::

## Pièges d'examen

- **« Activer le streaming »** quand le client est un programme, ou quand l'énoncé parle de durée totale.
- **« Activer le cache »** quand la sortie fait 80 % du temps.
- **« Fast mode »** pour un premier token lent dû à un long prompt : il accélère la sortie.
- **« Prendre le plus petit modèle »** sans regarder le plancher de qualité ni la durée de la tâche complète.
- **« Augmenter `k` »** pour la qualité alors que la latence est la contrainte et que le recall est déjà bon.
- **« Paralléliser »** des outils dont l'un dépend de l'autre, ou qui écrivent.
- **« La moyenne est bonne »** quand l'engagement porte sur le p99.
- **« Baisser `max_tokens` »** pour aller plus vite : la réponse est coupée, pas plus concise.

## Fiche de révision

| À savoir | Valeur ou règle |
|---|---|
| Équation | Appels × TTFT + sortie ÷ vitesse + reste |
| TTFT | Plancher du modèle + lecture du prompt non caché |
| Premier contenu visible | Après le thinking, s'il y en a |
| Cache | Baisse le TTFT, pas la génération |
| Préchauffage | `max_tokens=0`, facturé, utile après un creux |
| Départs simultanés | Pas de cache partagé avant le premier token |
| Effort | Moins de tokens, souvent moins d'appels ; compromis de qualité |
| Fast mode | Vitesse de sortie, pas le TTFT ; prix doublé, même modèle, cache séparé |
| Streaming | Attente ressentie, durée totale inchangée |
| Outils parallèles | C'est ton code qui parallélise ; résultats dans un seul message |
| Profondeur de retrieval | Le plus petit `k` qui tient le plancher ; un reranker aide à le réduire |
| p99 | Travail long, variance ou blocage : trois remèdes différents |
| Requête doublée | Contre la variance, seulement sans effet de bord |
| Long document à retoucher | Demander les passages modifiés, ton code les applique |
| Mesure | Même campagne, cache chaud, secondes avec qualité et coût |

**Le réflexe** : qui attend quoi ? Quel terme domine ? Quel levier touche ce terme en sacrifiant le moins ?
