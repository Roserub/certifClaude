---
id: rag
title: RAG, agentic search ou corpus complet
summary: Donner à Claude les bons passages au bon moment, et choisir l'architecture de recherche selon le corpus, la question et les droits.
intro: "Le RAG consiste à chercher les bons passages dans tes documents et à les donner à Claude avec la question, pour qu'il ne réponde pas de mémoire."
minutes: 40
objectives: [A3.5, D2.4, A3.3]
sources:
  - title: Contextual Retrieval (Anthropic Engineering)
    url: https://www.anthropic.com/engineering/contextual-retrieval
  - title: Reciprocal rank fusion (Elasticsearch)
    url: https://www.elastic.co/docs/reference/elasticsearch/rest-apis/reciprocal-rank-fusion
  - title: Embeddings (Claude Docs)
    url: https://platform.claude.com/docs/en/build-with-claude/embeddings
  - title: Search results (Claude Docs)
    url: https://platform.claude.com/docs/en/build-with-claude/search-results
  - title: RAG et fine-tuning comparés (AWS Prescriptive Guidance)
    url: https://docs.aws.amazon.com/prescriptive-guidance/latest/retrieval-augmented-generation-options/rag-vs-fine-tuning.html
  - title: Pricing (Claude Docs)
    url: https://platform.claude.com/docs/en/about-claude/pricing
  - title: Filtres et recherche vectorielle (Azure AI Search)
    url: https://learn.microsoft.com/en-us/azure/search/vector-search-filters
  - title: Brancher un moteur existant (Claude Code Docs)
    url: https://code.claude.com/docs/en/large-codebases
  - title: Effective context engineering for AI agents (Anthropic Engineering)
    url: https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents
---

## En une minute

- **RAG** (*retrieval-augmented generation*, génération appuyée sur une recherche) : ton code cherche les passages utiles dans tes documents et les met dans le prompt, puis Claude répond à partir d'eux.
- La recherche **hybride** (*hybrid search*) combine une recherche par mots exacts, appelée BM25, et une recherche par le sens, faite avec des vecteurs. Un **reranker** relit ensuite les passages trouvés et ne garde que les meilleurs.
- **Contextual retrieval** ajoute à chaque passage une phrase qui le situe dans son document, avant de l'indexer. Avec BM25 et le reranking en plus, Anthropic a mesuré 67 % d'échecs de recherche en moins qu'avec les vecteurs seuls.
- Un corpus (l'ensemble de tes documents) **petit, stable et partagé** peut se passer de RAG : mets-le entier dans le prompt, avec le prompt caching.
- Une question qui demande **plusieurs recherches liées**, ou un bon moteur déjà en place, appelle la recherche **agentique** (*agentic search*) : Claude tient l'outil de recherche et décide de la suite.
- Les **droits d'accès** se filtrent dans le moteur de recherche ou dans le code de l'outil, jamais dans le prompt.
- Quand rien n'est pertinent, un **fallback** prévu d'avance prend le relais : reformuler une fois, donner un outil de recherche à Claude si le délai le permet, sinon dire « non trouvé ».

## Le problème : Claude ne connaît pas tes documents

Demande à Claude le plafond de remboursement d'un repas dans ton entreprise. Il n'a jamais vu ta politique de frais. Il peut dire qu'il ne sait pas, ou produire un chiffre plausible et faux. Un modèle plus fort ne changerait rien : il manque un document.

Le fine-tuning, qui réentraîne le modèle sur tes exemples, répond mal à ce besoin. Il apprend surtout un style ou un comportement, il se refait à chaque changement, et il ne dit pas d'où vient un fait. Mettre le texte sous les yeux du modèle au moment de la question règle ces trois points. Reste une difficulté : **quel texte choisir, parmi des milliers de pages ?**

## Le pipeline, étape par étape

Un RAG a deux moitiés. La première tourne en arrière-plan, quand un document arrive ou change. La seconde tourne à chaque question.

```flow
title: Les deux moitiés du RAG se rejoignent dans l'index
caption: À gauche, la préparation. À droite, ce qui s'exécute à chaque question.
dir: TB
node ing "Ingestion\ntexte et métadonnées" data
node q "Question\navec la session de l'utilisateur" human
node chu "Chunking\ndécouper en passages" data
node rec "Hybrid search\n150 candidats" code
node idx "Embeddings et index\nvecteurs, mots, droits" data
node rer "Reranking\n20 passages gardés" ext
node gen "Claude\nréponse avec citations" claude
ing -> chu
chu -> idx
q -> rec
rec <-> idx "filtrée par les droits"
rec -> rer
rer -> gen
```

**1. Ingestion.** Tu extrais le texte des PDF, wikis et tickets, tu retires les menus et pieds de page, et tu gardes les **métadonnées** : source, titre, version, date, langue, groupes autorisés. Une métadonnée oubliée ici manquera à toutes les étapes suivantes. Un document retiré doit aussi disparaître de l'index : prévois la suppression autant que l'ajout.

**2. Chunking.** Tu découpes chaque document en passages (*chunks*), en général quelques centaines de tokens. La section suivante compare les stratégies.

**3. Embeddings.** Un modèle d'embedding transforme un texte en **vecteur**, une liste de nombres qui place les textes de sens proche côte à côte. « Voiture en panne » tombe près de « véhicule immobilisé ». Anthropic ne propose pas de modèle d'embedding : tu en choisis un chez un fournisseur (la doc prend Voyage AI en exemple). Le même modèle doit servir aux documents et aux questions, sauf dans une famille conçue pour des vecteurs compatibles, comme Voyage 4. **Changer de famille oblige donc à réindexer tout le corpus.**

**4. Index.** Pour chaque passage, tu stockes le vecteur, le texte et les métadonnées. Un index de mots classique complète l'ensemble.

**5. Recherche.** La question est transformée en vecteur, et le moteur renvoie les passages les plus proches. On note **top-k** le nombre de passages demandés.

**6. Reranking.** Un modèle spécialisé lit chaque couple (question, passage) et donne une note de pertinence. Cette note est en général plus précise qu'une distance entre vecteurs, mais plus lente à calculer. On réserve donc le reranking aux candidats déjà trouvés : 150 dans les essais d'Anthropic.

**7. Génération.** Claude reçoit la question et les passages retenus, et répond en les citant si tu le lui demandes. Le module [ancrage et citations](#/m/ancrage) traite cette dernière étape.

### Quand les documents changent

**Plusieurs versions valables.** Une convention collective de 2023 s'applique encore à un litige né en 2023. Stocke le début et la fin de validité de chaque version, et laisse ton code filtrer sur la date du cas. La recherche ne peut pas deviner la bonne version : deux textes presque identiques obtiennent presque la même note, et un reranker ne lit pas une date absente du passage.

**Un document à retirer.** Un contrat ou une loi fixe souvent un délai de retrait, et ce délai décide du mécanisme. Un index reconstruit chaque nuit peut laisser un document interdit en ligne pendant 24 heures. Si le délai est de 30 minutes, il faut deux mesures : l'événement « document retiré » déclenche la suppression dans l'index, et ton code revérifie le statut du document à la source juste avant d'envoyer un passage à Claude. Une liste d'exclusion dans le prompt ne suffit pas : le passage est déjà dans le contexte.

**Un nouveau modèle d'embedding.** En général, les vecteurs de deux modèles ne se comparent pas, même s'ils ont la même taille : un index mélangé donne un classement sans valeur. Pour changer sans coupure, procède comme pour un déploiement blue-green, où l'ancienne et la nouvelle version tournent côte à côte. Construis un second index complet pendant que l'ancien répond, et écris chaque nouveau document dans les deux. Compare ensuite leur **recall**, c'est-à-dire la part des bons passages retrouvés. Utilise pour cela des questions étiquetées (*golden set*), dont tu connais déjà le bon passage. Enfin, bascule toutes les recherches d'un coup, en changeant un seul réglage de ton application. Garde l'ancien index à jour quelques semaines : le rollback se fait alors avec le même réglage, sans nouvelle indexation.

```flow
title: Le nouvel index se remplit à part, puis prend toutes les questions d'un coup
caption: Aucune question ne va dans un index à moitié construit. En pointillé, le chemin de secours. Recall : part des bons passages retrouvés.
dir: TB
node d "Nouveau document\nécrit dans les deux index" data
node a "Ancien index\nrépond aux questions" data
node b "Nouvel index\nse remplit à part" data
node c "Comparer le recall\nmêmes questions étiquetées" code
node s "Basculer d'un coup\nle nouvel index répond" ok
node g "Rollback par le même réglage\nl'ancien index est resté à jour" plain
d -> a
d -> b
a -> c
b -> c
c -> s
s --> g "si la qualité baisse"
```

### Découper sans casser le sens

Un passage trop court perd son contexte. Un passage trop long noie l'information et brouille son vecteur, qui devient la moyenne de plusieurs sujets.

| Stratégie | Principe | Bon choix quand | Risque |
|---|---|---|---|
| Taille fixe (*fixed-size*) | Un nombre fixe de tokens par passage, avec un recouvrement (*overlap*) entre voisins | Le texte est homogène, ou c'est un premier prototype | Une règle peut être séparée de son exception |
| Structure (*structure-based*) | Un passage par section, article ou fonction | Le document a des titres : Markdown, contrat, code | Les passages ont des tailles très inégales |
| Sémantique (*semantic*) | Une coupe quand le sujet change, détecté par embeddings | Le texte n'a pas de titres, comme une transcription | L'indexation coûte plus cher, et il faut régler ce qui compte comme un changement de sujet |
| Parent et enfant (*parent-child*, ou *hierarchical*) | On cherche sur un petit passage, puis on envoie la section entière | La réponse demande le texte autour du passage | On envoie plus de tokens |

L'overlap répète la fin d'un passage au début du suivant, pour qu'une phrase coupée reste entière quelque part. Sa bonne valeur se mesure sur ton corpus. Trop court, il laisse des phrases coupées. Trop long, il remplit l'index de doublons. Commence par la structure quand le document en a une. Garde toujours un tableau avec ses en-têtes.

```stack
title: Où tombe la coupe décide de la réponse
caption: Question posée sur la politique de frais : « mon repas à 40 euros sur un salon est-il remboursé ? » En vert, ce que la recherche trouve. En rouge, ce qu'elle manque.
row "Taille fixe : la recherche ramène la règle, sans son exception"
seg "Passage 12, trouvé" 50 ok "« repas remboursés jusqu'à 25 euros »"
seg "Passage 13, manqué" 50 danger "« ne s'applique pas aux salons »"
row "Par section : la règle et l'exception arrivent ensemble"
seg "Section « Repas », trouvée" 100 ok "« jusqu'à 25 euros […] ne s'applique pas aux salons »"
```

Avec la taille fixe, Claude peut affirmer que le repas dépasse le plafond, et citer le passage 12 à l'appui. La citation est exacte et la réponse est fausse. La cause est le **chunking** : un autre modèle recevrait le même passage, sans l'exception.

## La hybrid search

Les vecteurs saisissent le sens, mais confondent souvent les identifiants proches. **BM25** (*Best Matching 25*) fait l'inverse : ce score de recherche plein texte récompense les mots rares présents à la fois dans la question et dans le passage.

```matrix
title: Chaque méthode couvre l'angle mort de l'autre
caption: Quatre couples question et passage, selon ce qu'ils ont en commun.
x "Mots exacts en commun" "non" "oui"
y "Sens proche" "non" "oui"
tl "Les vecteurs trouvent" "« voiture en panne » et « véhicule immobilisé ». BM25 ne voit rien." data
tr "Les deux trouvent" "« erreur de paiement » des deux côtés. Leur accord fait monter le passage." ok
bl "Aucune ne trouve" "Le passage est hors sujet, ou a perdu son contexte à la découpe."
br "BM25 trouve" "Le code ERR-4471. Les vecteurs peuvent le confondre avec un code voisin." code
```

Tu lances donc les deux recherches, puis tu fusionnes leurs résultats. Leurs scores ne sont pas sur la même échelle, alors on fusionne les **rangs**, c'est-à-dire la place du passage dans chaque liste. La méthode courante est la *reciprocal rank fusion* (RRF, fusion par l'inverse des rangs). Chaque liste donne à un passage `1 / (c + rang)`, et on additionne. La constante `c` réduit l'écart entre les premiers rangs. Elle vaut en général 60, la valeur par défaut d'Elasticsearch. Elle est parfois notée k, sans lien avec le k de top-k.

Voici le calcul pour trois passages, A, B et C. Un passage au rang 3 reçoit 1 / (60 + 3), soit 1/63 :

| Passage | Rang BM25 | Rang vecteurs | Score RRF | Classement final |
|---|---|---|---|---|
| B | 3 | 3 | 1/63 + 1/63 = 0,0317 | 1 |
| A | 1 | 8 | 1/61 + 1/68 = 0,0311 | 2 |
| C | absent | 1 | 1/61 = 0,0164 | 3 |

B gagne parce que les deux méthodes le classent bien. C'est l'effet recherché : l'accord entre deux méthodes vaut plus qu'une première place dans une seule liste, comme celle de C. En contrepartie, un code exact que BM25 est seul à trouver recule dans la liste fusionnée. Garde donc assez de candidats pour que le reranker puisse le remonter.

## Contextual retrieval

Prends ce passage, tiré d'un rapport : « Le chiffre d'affaires a progressé de 3 % sur le trimestre. » Quelle entreprise, quel trimestre ? Le passage ne le dit plus, car l'information était dans le titre du document. Une recherche sur « croissance d'ACME au T2 » a peu de chances de le retrouver.

La méthode d'Anthropic consiste à **écrire ce contexte avant d'indexer**. Pour chaque passage, un petit modèle lit le document entier et rédige en général 50 à 100 tokens, collés en tête du passage. Ce passage complété entre dans les **deux** index, celui des vecteurs et celui de BM25.

```flow
title: Contextual retrieval rend au passage ce que la découpe lui a pris
caption: Le petit modèle écrit une phrase de contexte, et ton code la colle devant le passage avant de l'indexer.
dir: TB
node doc "Document entier\nrapport d'ACME, T2 2025" data
node pas "Passage isolé\n« progressé de 3 % sur le trimestre »" data
node cla "Petit modèle Claude\nsitue le passage dans le document" claude
node ctx "Passage contextualisé\n« Rapport d'ACME, T2 2025, résultats.\nProgressé de 3 % sur le trimestre. »" ok
node v "Index de vecteurs" data
node b "Index BM25" data
doc -> cla "gardé en cache"
pas -> cla
cla -> ctx "50 à 100 tokens"
ctx -> v
ctx -> b
```

```python
import anthropic

client = anthropic.Anthropic()

def situer(document: str, passage: str) -> str:
    r = client.messages.create(
        model="claude-haiku-5-5", max_tokens=300,
        thinking={"type": "disabled"},                 # inutile pour une phrase
        messages=[{"role": "user", "content": [
            {"type": "text", "text": f"<document>\n{document}\n</document>",
             "cache_control": {"type": "ephemeral"}},   # relu pour les passages suivants
            {"type": "text", "text": f"<passage>\n{passage}\n</passage>\n"
             "Situe ce passage dans le document en une phrase, "
             "pour aider un moteur de recherche. Réponds par cette phrase seule."},
        ]}],
    )
    if r.stop_reason != "end_turn":                    # coupure ou refusal : ne rien indexer
        raise RuntimeError(f"contexte non écrit : {r.stop_reason}")
    return r.content[0].text
```

Certains modèles d'embedding tiennent compte du document entier, sans phrase rédigée. Cela aide l'index de vecteurs, pas BM25.

Chaque appel envoie de nouveau le document entier. Avec le [prompt caching](#/m/prompt-caching), l'API le relit à bas prix, sauf s'il est trop court pour être mis en cache. Le cache n'est lisible qu'une fois la première réponse commencée : traite un passage, puis envoie les autres en parallèle. Personne n'attend le résultat, donc le mode batch de l'API Claude (réponse différée, à moitié prix) convient aussi. Il traite les requêtes sans ordre fixe, donc une partie d'entre elles peut ne pas profiter du cache.

Voici les gains publiés par Anthropic en 2024, avec le modèle d'embedding qui donnait les meilleurs résultats. La mesure est la part des passages pertinents **absents des 20 premiers** résultats, en moyenne sur plusieurs corpus.

```stack
title: Chaque étage de recherche enlève une part des échecs restants
caption: Part des bons passages absents des 20 premiers résultats. La largeur totale représente les 5,7 % d'échecs des embeddings seuls.
row "Embeddings seuls : 5,7 % d'échecs"
seg "Bons passages manqués" 57 danger "référence"
row "Embeddings contextualisés : 3,7 %"
seg "Manqués" 37 danger
seg "Évités" 20 ok "35 % de moins"
row "Avec BM25 contextualisé en plus : 2,9 %"
seg "Manqués" 29 danger
seg "Évités" 28 ok "49 % de moins"
row "Avec le reranking en plus : 1,9 %"
seg "Manqués" 19 danger
seg "Évités" 38 ok "67 % de moins"
```

::: note Ce que ces chiffres ne disent pas
Ils mesurent la **recherche**, pas la qualité des réponses. Ils viennent aussi des corpus choisis par Anthropic. Avant de promettre un gain, refais la mesure sur ton corpus, avec tes questions.
:::

## Trois architectures, une décision

### Corpus complet en contexte

Si le corpus tient dans le prompt, le plus simple est de tout donner (*full-corpus context*). Il n'y a pas d'index à maintenir, et la recherche ne peut manquer aucun passage. En 2024, l'article d'Anthropic sur contextual retrieval donnait un repère : sous 200 000 tokens environ, soit 500 pages, on peut se passer de RAG. Les context windows récentes acceptent davantage, mais la capacité ne suffit pas à décider. Plus le contexte est long, plus la lecture coûte et retarde le premier mot, et plus un détail peut se perdre.

Prends un corpus de 150 000 tokens. Un RAG enverrait 20 passages de 500 tokens, soit 10 000 tokens par question.

```stack
title: Le corpus complet est l'option la moins chère ou la plus chère, selon le trafic
caption: Coût d'entrée de chaque question sur Opus ou Sonnet 5.6, compté en tokens au prix normal. Un token relu dans le cache compte pour 0,05 (150 000 × 0,05 = 7 500). Un token écrit dans le cache pour 5 minutes compte pour 1,25 (150 000 × 1,25 = 187 500). En pointillé, l'écart avec l'option la plus chère.
row "Corpus complet, cache chaud : 7 500"
seg "" 7.5 ok
seg "" 180 plain
row "RAG, 20 passages : 10 000"
seg "" 10 ok
seg "" 177.5 plain
row "Corpus complet, sans cache : 150 000"
seg "15 fois le RAG" 150 danger
seg "" 37.5 plain
row "Corpus complet, cache expiré avant chaque question : 187 500"
seg "Écriture payée à chaque fois, jamais relue" 187.5 danger
```

Avec des questions rapprochées, le corpus complet coûte ici à peu près le prix du RAG, sans pipeline à exploiter. Il suffit d'un *cache breakpoint*, la marque qui dit à l'API jusqu'où garder le prompt, à la fin du corpus. Avec une question toutes les deux heures, le cache a expiré à chaque fois, et le corpus complet devient l'option la plus chère. Le **rythme des questions** (*query pattern*) décide autant que la taille du corpus.

Refais ce calcul avec ton modèle : lire le cache coûte entre 0,025 et 0,1 fois le prix d'entrée. Un palier de prix peut même inverser le résultat. Sur Haiku 5.5, chaque token coûte cinq fois plus quand le prompt dépasse 100 000 tokens, cache compris. Même relu dans le cache, le corpus complet revient alors à 75 000 tokens (150 000 × 0,1 pour le cache × 5 pour le palier), contre 10 000 pour le RAG.

### RAG en une passe

Ton code cherche une fois, puis Claude répond (*single-pass RAG*). Le coût et la latence sont prévisibles, et le corpus peut être énorme. En revanche, si la recherche rate, Claude ne peut pas la relancer.

### Agentic search

Tu donnes à Claude un outil de recherche. Il lit un premier résultat, puis décide de ce qu'il cherche ensuite.

```seq
title: La deuxième recherche dépend de ce que la première a trouvé
caption: Question : « la clause sur les données du contrat Norval respecte-t-elle nos règles ? » En pointillé, les réponses. La deuxième recherche passe aussi par l'index, ce qui n'est pas redessiné.
actor c "Claude" claude
actor o "Outil de recherche" code
actor i "Index" data
c -> o "contrat Norval, clause données"
o -> i "requête + droits de la session"
i --> o "passages"
o --> c "clause 8 : hébergement hors UE"
c -> c "il me faut la règle interne"
c -> o "règle, hébergement hors UE"
o --> c "interdit sauf dérogation"
c -> c "assez d'éléments, je réponds"
note o "Ton code arrête la boucle au bout de huit appels"
```

Une recherche unique aurait sans doute manqué la règle interne, car la question ne parlait pas d'hébergement. C'est une question à **plusieurs sauts** (*multi-hop question*) : chaque recherche part de ce que la précédente a trouvé. Claude Code procède de la même façon dans un dépôt : par défaut, il cherche dans les fichiers actuels, sans index à tenir à jour.

**Un moteur existe peut-être déjà.** Le wiki, l'outil de tickets ou le dépôt a souvent sa propre recherche, tenue à jour et soumise à ses propres droits. Donne-la à Claude comme outil, au lieu de copier les documents dans un nouvel index : tu évites une synchronisation et une seconde gestion des droits. Appelle ce moteur avec l'identité de l'utilisateur : un compte de service qui lit tout contournerait les droits. En échange, tu paies plus de tours, de tokens et d'attente, et Claude ne trouvera que ce que ce moteur sait trouver.

Exemple : dix ingénieurs interrogent un wiki qui a une bonne recherche, et vingt secondes d'attente leur conviennent. L'outil suffit. Avec 30 000 questions simples par jour et deux secondes de budget, un index dédié redevient le bon choix.

**Une donnée très changeante** suit le même principe. Pour un stock, un prix ou un ticket en cours, l'outil lit la source au moment de la question, par une API ou en SQL. C'est aussi une recherche par outils, souvent en un seul appel.

L'agentic search a deux défauts. Les allers-retours ajoutent de la latence et des tokens, et le parcours est moins prévisible. Ton code doit donc limiter le nombre de recherches.

Le RAG et l'agentic search se combinent bien : l'outil que Claude appelle peut être ta hybrid search avec reranking. Le vrai choix est donc : **qui décide de la prochaine recherche, ton code ou Claude ?**

```flow
title: Trois questions orientent le choix de l'architecture
caption: « Outil vers la source » et « Agentic search » donnent tous deux un outil à Claude. Seule la raison de le faire change.
dir: TB
node q0 "Donnée très changeante ?\nplus vite que l'index n'est mis à jour" plain
node live "Outil vers la source\nAPI, SQL, ticket en direct" ok
node q1 "Corpus petit et stable ?\nmêmes droits pour tous,\nquestions rapprochées" plain
node full "Corpus complet\navec prompt caching" ok
node q2 "Quelques secondes de délai,\net soit des recherches en chaîne,\nsoit un bon moteur en place ?" plain
node ag "Agentic search\nnombre d'appels limité" claude
node rag "RAG en une passe\nrecherche hybride et reranking" code
q0 -> live "oui"
q0 -> q1 "non"
q1 -> full "oui"
q1 -> q2 "non"
q2 -> ag "oui"
q2 -> rag "non"
```

| Critère | Corpus complet, en cache | RAG en une passe | Agentic search |
|---|---|---|---|
| Taille du corpus | Petite | Sans limite pratique | Sans limite pratique |
| Mise en place | Aucun index | Un index à construire, puis à tenir à jour avec ses droits | Réutilise un moteur existant, ou ton index |
| Fraîcheur | Bonne, mais chaque changement réécrit le cache | Dépend de la mise à jour de l'index | Dépend de la source interrogée |
| Latence | Premier mot lent si le cache a expiré | Basse et stable | Élevée et variable |
| Coût par question | Bas si les questions sont rapprochées | Bas | Moyen à élevé |
| Droits par document | Mal adapté : le même texte part pour tout le monde | Filtre dans la recherche | Filtre dans le code de l'outil |
| Question typique | Synthèse de tout le document | Fait précis, FAQ à gros volume | Enquête, comparaison, recherche dans du code |

## Les droits d'accès par document

Un index unique qui sert toute l'entreprise contient des documents réservés à une partie des employés. Il faut donc un contrôle d'accès par document (*document-level access control*). Écrire dans le prompt « ne révèle pas les documents RH » laisse le texte confidentiel dans le contexte, à la merci d'une reformulation habile. **Un passage que l'utilisateur ne peut pas lire n'entre jamais dans le contexte.**

```seq
title: Le filtre vient de la session, pas du modèle
caption: Ton application lit les groupes de l'utilisateur dans sa session. En pointillé, les réponses.
actor u "Utilisateur" human
actor c "Ton application" code
actor i "Index" data
actor m "Claude" claude
u -> c "question + session signée"
c -> c "lit son groupe : finance"
c -> i "question, filtre finance"
i --> c "passages autorisés"
c -> m "question + passages"
m --> c "réponse avec citations"
c --> u "réponse"
note c,i "Claude ne choisit jamais le filtre"
```

Le filtre s'applique **pendant** la recherche, avant le choix des meilleurs passages (*pre-filtering*), et non après (*post-filtering*). Si tu retires les passages interdits après coup, la liste est parfois presque vide, alors que l'index contient d'autres passages autorisés :

```stack
title: Filtrer après la recherche vide presque la liste
caption: Exemple avec 20 résultats demandés, et un utilisateur qui a peu de droits mais peut lire au moins 20 passages de l'index.
row "Filtre après la recherche : 3 passages lisibles sur 20"
seg "3 lisibles" 3 ok
seg "17 interdits, retirés trop tard" 17 danger
row "Filtre pendant la recherche : 20 sur 20"
seg "20 passages, tous lisibles par l'utilisateur" 20 ok
```

Un filtre très strict peut ralentir la recherche : mesure-la avec un utilisateur qui a peu de droits. Surveille aussi deux causes de fuite :

- **Les droits changent.** Un retrait d'accès doit vite atteindre l'index. Pour un contenu très sensible, revérifie le droit à la source juste avant l'envoi.
- **Un cache peut contourner le filtre.** Si ton application garde les réponses dans un cache commun, une réponse tirée de documents réservés peut être servie à un utilisateur qui n'y a pas droit. Mets les droits de l'utilisateur, par exemple ses groupes, dans la clé du cache.

Avec l'agentic search, le filtre se place dans le **code de l'outil**, à partir de la session. Si le modèle remplissait un paramètre `groupes`, une question bien tournée pourrait suffire à le changer.

## Quand la recherche ne trouve rien

Sans seuil, un moteur vectoriel renvoie les k passages les plus proches, **même absurdes** : il classe, il ne juge pas. Claude reçoit alors 20 passages hors sujet et peut en tirer une réponse. Prévois donc un **fallback**, une suite d'actions décidée d'avance pour ce cas.

```flow
title: Le fallback s'arrête sur « non trouvé », jamais sur une invention
caption: Le reranker note la pertinence de chaque passage. Le seuil est la note minimale acceptée. Le filtre de droits s'applique à chaque étape.
dir: TB
node r "Recherche et reranking" code
node s "Passage pertinent ?\nnote du reranker au-dessus du seuil" plain
node ok "Réponse avec citations" ok
node w "Reformuler une fois\nou élargir un filtre facultatif" code
node s2 "Pertinent, cette fois ?" plain
node q "Un outil aiderait ?\nplusieurs sauts\nou document récent,\net délai disponible" plain
node ag "Outil confié à Claude\nrecherche ou source,\nappels limités" claude
node no "Dire « non trouvé »\nproposer un humain,\njournaliser la question" human
r -> s
s -> ok "oui"
s -> w "non"
w -> s2
s2 -> ok "oui"
s2 -> q "non"
q -> ag "oui"
q -> no "non"
ag -> ok "trouvé"
ag -> no "rien"
```

Le seuil porte sur la note du **reranker**, en général plus parlante qu'une distance entre vecteurs. Il se règle sur des questions étiquetées, dont certaines **sans réponse** dans le corpus, et se règle à nouveau quand tu changes de reranker.

**Élargir**, c'est assouplir un filtre facultatif, comme « documents de cette année ». Les filtres de droits et de validité ne bougent pas.

**Passer à un outil** a un sens dans deux cas : la question demande plusieurs sauts, ou le document est plus récent que l'index. Reformuler n'y change rien. Si le délai le permet, confie alors la recherche à Claude, ou donne-lui un outil qui lit la source en direct, avec un nombre d'appels limité. Va droit à « non trouvé » quand le sujet n'est pas dans le corpus, ou quand l'utilisateur ne peut pas attendre.

Distingue aussi « rien trouvé » de « moteur en panne ». Si l'index ne répond pas, l'outil doit renvoyer une erreur explicite.

| Situation | Fallback correct | Fallback dangereux |
|---|---|---|
| Aucun passage au-dessus du seuil | Reformuler une fois, puis dire « non trouvé » et proposer un humain | Répondre de mémoire |
| Question à plusieurs sauts, ou document plus récent que l'index | Passer à un outil de recherche, avec un nombre d'appels limité, si le délai le permet | Boucler sans limite, ou chercher avec un compte qui lit tout |
| Reranker indisponible | Garder l'ordre donné par la fusion des rangs et signaler le mode dégradé, si l'eval (le test de qualité) a montré que les réponses restent acceptables | Envoyer les 150 candidats à Claude |
| Index indisponible | Renvoyer une erreur explicite (`is_error: true` dans le résultat d'outil) et afficher l'indisponibilité | Renvoyer une liste vide, que Claude prend pour « ça n'existe pas » |
| Passages interdits à l'utilisateur | Répondre « non trouvé », avec les mêmes mots que pour un document absent | Élargir les droits, ou révéler que le document existe |

## Lever la contrainte qui bloque

Un système trop lent ou trop cher a en général **une contrainte limitante** (*binding constraint*). Tant que tu ne la lèves pas, améliorer le reste ne change presque rien. Mesure chaque étape avant de choisir le levier.

```stack
title: Il faut couper dans la lecture du prompt, pas dans la recherche
caption: Exemple de trace d'une requête lente, en millisecondes. Les 500 ms de recherche comptent 150 ms d'index et 350 ms de reranker.
row "Avant, 60 passages envoyés : 3 700 ms"
seg "Recherche" 500 data "500"
seg "Lecture du prompt" 2000 danger "2 000"
mark "cible : 2 500 ms"
seg "Génération" 1200 code "1 200"
row "Après, 15 passages envoyés : 2 400 ms, sous la cible"
seg "Recherche" 500 data "500"
seg "Lecture du prompt" 700 danger "700"
seg "Génération" 1200 code "1 200"
seg "Gagné" 1300 plain "1 300"
```

Ici la lecture du prompt domine. Accélérer l'index ferait gagner 150 ms au mieux. Envoyer 15 passages au lieu de 60 en fait gagner 1 300, à condition que l'eval confirme que les bons passages sont encore dans les 15. Raisonne sur la trace d'une requête : les p95 de chaque étape ne s'additionnent pas pour donner le p95 total.

| Ce que montre la mesure | Contrainte | Premier levier, le moins cher | Ce que ce levier ne règle pas |
|---|---|---|---|
| Premier mot lent, prompt long et différent à chaque fois | Trop de passages envoyés | Garder moins de passages **après** le reranking | Un reranker mal réglé |
| Premier mot lent, long début de prompt identique | Même texte relu à chaque appel | Mettre ce début en cache (prompt caching) | La lecture de la partie qui change |
| Le bon passage n'est pas dans les candidats | Trop peu de candidats demandés (*retrieval depth*), ou recherche peu efficace | Hybrid search, contextual retrieval, plus de candidats | Un passage trouvé, mais mal lu par Claude |
| Le bon passage est dans le prompt, mais la réponse est fausse | Prompt ou capacité du modèle | Corriger le prompt, puis monter l'effort ou le modèle | Un passage absent |
| L'utilisateur voit toute la réponse d'un coup, après 6 s | La réponse part en un seul bloc | Streaming : le texte s'affiche au fil de l'écriture | La durée totale |
| Coût élevé, et personne n'attend la réponse | Chaque appel est payé au prix du temps réel | Mode batch, à moitié prix | L'attente : un lot peut prendre des heures |

::: key
**Augmente le nombre de candidats avant le reranker** pour ne rien rater. **Réduis le nombre de passages après le reranker** pour aller vite.
:::

::: case Deux populations, une seule base de connaissances
**Situation.** Un cabinet a 400 000 documents. Les juristes posent des questions de recherche croisée (« quelles clauses de ce contrat contredisent notre jurisprudence interne ? »). Le support pose 30 000 questions courtes par jour, avec 2 secondes de budget. Chaque dossier client a sa liste d'accès. L'équipe propose un agent de recherche unique sur l'API, avec la consigne « respecte la confidentialité des dossiers ».

**Ce qu'on élimine.** Le corpus complet : il est trop gros, et les droits diffèrent d'un dossier à l'autre. L'agent unique : pour le support, plusieurs recherches enchaînées tiennent rarement en 2 secondes. La consigne de confidentialité : Claude peut ne pas la suivre, et le texte interdit serait déjà dans son contexte.

**Décision.** Un seul index hybride, contextualisé, avec les groupes autorisés en métadonnée et un filtre appliqué par le service de recherche à partir de la session. Deux chemins l'utilisent : un RAG en une passe avec reranking pour le support, et un outil de recherche confié à Claude, limité à huit appels, pour les juristes.

**Fallback.** Sous le seuil, l'assistant du support répond « non trouvé » et crée un ticket. Les questions sans réponse alimentent la liste des documents à écrire.

**Ce qu'on n'a pas fait.** Un index par client aurait mieux isolé les dossiers, mais il aurait fallu exploiter autant d'index que de clients. Si un contrat impose une séparation physique, ce choix redevient le bon.
:::

## Pièges d'examen

- **« Prendre un modèle plus puissant »** quand le bon passage n'arrive jamais dans le contexte. Aucun modèle ne lit ce qu'il n'a pas reçu.
- **« Augmenter k »**, le nombre de passages demandés, comme remède universel. Un k plus grand aide si le bon passage est classé juste après les k premiers. Dans les autres cas, il ajoute de la latence, du coût et du bruit.
- **« Passer à l'agentic search »** pour une FAQ à fort volume, avec peu de temps pour répondre. La question n'a pas besoin de plusieurs étapes.
- **« Tout mettre dans la fenêtre d'un million de tokens »** quand les documents changent sans cesse ou ont des droits différents. Chaque changement réécrit le cache, et tout le monde reçoit tout le texte.
- **« Ajouter une règle de confidentialité au system prompt »** : le filtre appartient au moteur ou au code de l'outil.
- **« Garder les embeddings seuls »** quand l'énoncé parle de références, de codes d'erreur ou de numéros de contrat : ajoute BM25.
- **« Réindexer »** quand la réponse ignore un passage présent dans le prompt. Refaire l'index aide à trouver un passage, pas à mieux le lire.
- **« Copier le wiki dans un nouvel index »** quand le wiki a déjà une bonne recherche et que le délai est large : branche cette recherche comme outil.

## Fiche de révision

| À savoir | Règle |
|---|---|
| Ordre du pipeline | Ingestion, découpage (chunking), embeddings, index, recherche, reclassement (reranking), génération |
| BM25 | Trouve les mots exacts, les codes, les noms propres |
| Vecteurs | Trouvent les textes de même sens, synonymes et paraphrases |
| Fusion de rangs (RRF) | Réunit les deux listes : chaque passage reçoit la somme de ses `1 / (60 + rang)` |
| Contextual retrieval | Ajoute à chaque passage 50 à 100 tokens qui le situent, avant de l'indexer (vecteurs et BM25) |
| Gains publiés | Échecs de recherche en moins : 35 % avec le contexte, 49 % avec BM25 en plus, 67 % avec le reranking en plus |
| Reranking | Il reclasse beaucoup de candidats (150), et Claude ne reçoit que les meilleurs (20) |
| Corpus complet | Mets-le entier dans le prompt s'il est petit, stable, partagé et interrogé souvent |
| RAG en une passe | Une seule recherche, pour un gros corpus, des questions simples et peu de temps pour répondre |
| Agentic search | Claude enchaîne lui-même les recherches, quand l'une dépend de l'autre. Limite le nombre d'appels |
| Bon moteur déjà en place | Donne-le à Claude comme outil, avec l'identité de l'utilisateur, si le délai le permet |
| Donnée très changeante | Un outil lit la source en direct, sans index |
| Droits d'accès | Filtre les documents pendant la recherche, d'après l'utilisateur de la session |
| Rien de pertinent trouvé | Reformule une fois. Si ça échoue encore, réponds « non trouvé » et propose un humain |
| Question à plusieurs étapes, ou document plus récent que l'index | Passe à un outil de recherche, si le délai le permet |
| Moteur en panne | Renvoie une erreur explicite, jamais une liste vide |
| Changer de modèle d'embedding | Remplis un second index complet, bascule d'un coup, et garde l'ancien à jour pour le rollback |
| Plusieurs versions valables | Stocke leurs dates de validité. Ton code filtre sur la date du cas |
| Document à retirer vite | Supprime-le de l'index dès le retrait, et revérifie son statut à la source avant d'appeler Claude |

**Le réflexe** : demande d'abord si le bon passage était dans le contexte. S'il n'y était pas, corrige la recherche. S'il y était, corrige la génération.
