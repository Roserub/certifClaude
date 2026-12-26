---
id: ancrage
title: Ancrage, citations et diagnostic du retrieval
summary: Faire reposer chaque réponse sur une source vérifiable, savoir dire « je ne sais pas », et trouver quelle étape a cassé.
minutes: 40
objectives: [D2.4, A4.5]
sources:
  - title: Citations (Claude Docs)
    url: https://platform.claude.com/docs/en/build-with-claude/citations
  - title: Search results (Claude Docs)
    url: https://platform.claude.com/docs/en/build-with-claude/search-results
  - title: Contextual Retrieval (Anthropic Engineering)
    url: https://www.anthropic.com/engineering/contextual-retrieval
---

## En une minute

- L'**ancrage** (*grounding*) consiste à faire reposer chaque affirmation sur un passage fourni. Une réponse ancrée peut quand même être fausse, si le passage est périmé.
- Les **citations** de l'API garantissent que le pointeur mène à un vrai passage. Elles ne garantissent pas que ce passage prouve l'affirmation.
- Aucun **signal de confiance** ne suffit seul. Celui que le modèle déclare lui-même est le plus fragile.
- **S'abstenir** est une réponse valide. Le seuil se choisit avec le coût d'une erreur et le coût d'une escalade.
- Chaque étape a **sa** métrique. Un score global dit que ça va mal, il ne dit pas où.
- Pour diagnostiquer, suis le **bon passage** à la trace : est-il dans l'index, dans les candidats, dans le contexte, dans la réponse ?

## Ancré ne veut pas dire vrai

Un assistant RH annonce 25 jours de congés, avec un lien vers la politique interne. Le lien est bon, le passage dit bien 25 jours. Mais la politique date de 2023, et la nouvelle en donne 27. La réponse est **parfaitement ancrée et fausse**.

Il faut donc séparer deux questions : la réponse est-elle fidèle aux passages fournis, et est-elle vraie ?

```matrix
title: Fidèle à la source ne veut pas dire vrai
caption: Chaque case appelle une correction différente.
x "Fidèle aux passages fournis" "non" "oui"
y "Vrai dans la réalité" "faux" "vrai"
tl "Juste par chance" "Claude a répondu de mémoire. Invérifiable, donc à traiter comme un défaut."
tr "La cible" "Le passage est bon et la réponse le suit." ok
bl "Hallucination" "Rien dans les passages ne soutient la phrase. Corrige la génération." danger
br "Source fausse ou périmée" "Le modèle a bien lu un mauvais document. Corrige l'ingestion." danger
```

La case en bas à droite piège les équipes. Un contrôle d'hallucinations ne la voit pas, puisque la réponse suit la source. Seules la **date**, la **version** et une comparaison avec une réponse de référence la révèlent.

## Les citations de l'API

Tu peux demander dans le prompt « cite tes sources ». Claude écrira des références, parfois inexactes : un titre approché, un numéro de page inventé. La fonction **Citations** règle ce point. Tu fournis des blocs de documents avec `citations.enabled`, et l'API renvoie des pointeurs structurés vers les passages. C'est l'API qui extrait le texte cité, donc le pointeur est toujours valide. Le reste demande d'autres contrôles.

```flow
title: L'API garantit un maillon sur trois
caption: Pour qu'une phrase citée soit digne de confiance, les trois réponses doivent être « oui ».
dir: TB
node p "Une phrase citée\n« repas à 40 euros refusé »" claude
node a "Le passage existe ?\ngaranti par l'API" ok
node b "Il prouve la phrase ?\njuge calibré ou humain" human
node c "Il est en vigueur ?\ndate et version à l'ingestion" data
p -> a
p -> b
p -> c
```

| Tu fournis | Plus petite unité citable | Pointeur renvoyé |
|---|---|---|
| Document texte | La phrase | Positions de caractères (`char_location`) |
| PDF avec texte | La phrase | Numéros de page (`page_location`) |
| Document à contenu personnalisé | Le bloc que tu as découpé | Indices de blocs (`content_block_location`) |
| Bloc `search_result` | Le bloc que tu as découpé | Source, titre et blocs (`search_result_location`) |

Pour un RAG, `search_result` est le plus direct. Ton outil de recherche renvoie ses passages sous cette forme, et chaque citation porte ta propre source et ton propre titre.

```python
def chercher(question, session):
    passages = moteur.recherche(question, groupes=session.groupes, k=12)
    if not passages or passages[0].score < SEUIL:
        return [{"type": "text", "text": "Aucun document pertinent trouvé."}]
    return [{
        "type": "search_result",
        "source": p.url,
        "title": f"{p.titre} (version {p.version}, {p.date})",   # la date est visible
        "content": [{"type": "text", "text": t} for t in p.paragraphes],
        "citations": {"enabled": True},
    } for p in passages]      # devient le contenu du tool_result
```

La réponse arrive découpée en blocs de texte, chacun avec ses citations :

```json
{"type": "text", "text": "Le plafond est de 25 euros par repas.",
 "citations": [{
   "type": "search_result_location",
   "source": "https://wiki.exemple.fr/frais", "title": "Politique de frais (version 7, 2026-10-01)",
   "cited_text": "Repas remboursés jusqu'à 25 euros. Ce plafond ne s'applique pas aux salons.",
   "search_result_index": 0, "start_block_index": 2, "end_block_index": 3}]}
```

Le bloc est l'unité : `cited_text` renvoie **tout** le bloc. Un bloc de deux pages donne une citation inutilisable. Un bloc par paragraphe donne une preuve lisible.

### Les limites à connaître

- **Tout ou rien.** Dans une requête, tous les `search_result` ont les citations activées, ou aucun. La même règle vaut pour les documents.
- **Pas de mélange dans un résultat d'outil.** Un `tool_result` qui contient un `search_result` ne contient que ce type de bloc. Un bloc de texte à côté provoque une erreur.
- **Incompatible avec les structured outputs.** Demander `output_config.format` et des citations renvoie une erreur 400. Pour extraire des champs avec leurs preuves, demande une ligne par champ et construis le JSON dans ton code. L'autre solution sépare en deux appels : un cité, un structuré.
- **Un prompt « réponds seulement en JSON »** passe sans erreur, mais les citations peuvent disparaître.
- **Du texte seulement.** Un PDF scanné sans texte extractible n'est pas citable. Il faut d'abord un OCR.
- **Dans Managed Agents**, les blocs `search_result` sont acceptés dans les résultats d'outils, mais les messages de l'agent ne portent pas de citations. Si la preuve cliquable est exigée, la Messages API convient mieux.
- `cited_text` ne compte pas dans les tokens de sortie, donc la preuve ne coûte pas une longue recopie.

::: trap Une citation n'est pas une preuve de raisonnement
Claude peut citer la règle des 25 euros et en tirer une mauvaise conclusion pour un salon. Le pointeur est exact et la phrase est fausse. Pour contrôler le lien entre les deux, il faut mesurer la **groundedness** (la part des affirmations soutenues par un passage), à la main sur un échantillon ou avec un [juge calibré](#/m/juge-llm).
:::

## Dire ce qu'on ne sait pas

Un système digne de confiance sépare trois niveaux dans sa réponse : ce que les sources disent, ce qu'il en déduit, et ce qui manque. « La politique fixe 25 euros par repas. Elle ne mentionne pas les repas de client. Je ne peux pas confirmer ce cas. »

Le prompt aide à obtenir cette forme. Donne à Claude l'autorisation explicite de dire qu'il ne sait pas, demande de n'utiliser que les passages fournis, et demande de signaler deux sources qui se contredisent au lieu de choisir en silence. Cela réduit les inventions, sans les supprimer. La décision finale de répondre ou non a besoin de signaux que ton code peut lire.

### Les signaux de confiance

| Signal | Ce qu'il dit | Sa limite |
|---|---|---|
| Note du reranker sur le premier passage | Un document parle du sujet | Pas qu'il contient la réponse |
| Présence de citations sur chaque affirmation | La réponse s'appuie sur quelque chose | Pas que l'appui est logique |
| Groundedness notée par un juge | Les phrases suivent les passages | Un passage périmé passe le test. Le juge doit être calibré |
| Accord entre plusieurs générations | La réponse est stable | Une erreur peut être stable. Coûte plusieurs appels |
| Contrôle déterministe | Le montant existe dans `cited_text`, le code produit existe | Ne couvre que ce qui se vérifie par règle |
| Confiance déclarée (« sûr à 95 % ») | Une impression du modèle | Souvent mal calibrée. À vérifier avant tout usage |

Un signal est **calibré** quand son chiffre correspond à la réalité : parmi les réponses notées 0,9, neuf sur dix sont justes. Vérifie-le sur des réponses étiquetées : groupe par tranche de confiance et compare avec l'exactitude observée. Si les réponses « sûres à 95 % » sont justes dans 70 % des cas, ce chiffre ne peut pas piloter une décision.

::: key
Combine un signal de **recherche** (le document existe), un signal de **lien** (la phrase suit le document) et, quand c'est possible, un contrôle **déterministe**. La confiance déclarée par le modèle ne donne jamais seule le droit d'agir.
:::

```flow
title: Trois signaux avant de répondre, aucun donné par le modèle
caption: Le code lit les signaux et décide. Un seul « non » suffit pour s'abstenir.
dir: TB
node r "Recherche : un document en parle ?\nnote du premier passage au-dessus du seuil" plain
node g "Claude répond\navec citations" claude
node l "Lien : chaque affirmation est citée ?" plain
node d "Règle : le montant annoncé\nest dans le texte cité ?" plain
node ok "Répondre\navec les sources" ok
node abs "S'abstenir\nou escalader" human
r -> g "oui"
g -> l
l -> d "oui"
d -> ok "oui"
r -> abs "non"
l -> abs "non"
d -> abs "non"
```

### Choisir le seuil d'abstention

Plus tu exiges de confiance, moins tu réponds, et plus tes réponses sont justes. Voici une mesure sur 1 000 questions étiquetées. Une escalade à un humain coûte 4 euros, une erreur 40 euros.

```stack
title: Le bon seuil minimise la somme des erreurs et des escalades
caption: Coût pour 1 000 questions. En rouge les erreurs, à côté les escalades, en pointillé ce qu'on économise.
row "Aucun seuil, 180 erreurs : 7 200 €"
seg "Erreurs" 7200 danger "7 200 €"
row "Seuil 0,5, 70 erreurs et 120 escalades : 3 280 €"
seg "Erreurs" 2800 danger "2 800 €"
seg "" 480 human
seg "Économisé" 3920 plain "3 920 €"
row "Seuil 0,8, 12 erreurs et 390 escalades : 2 040 €"
seg "" 480 danger
seg "Escalades" 1560 human "1 560 €"
seg "Économisé" 5160 plain "5 160 €"
```

Refais le calcul avec une erreur à 10 euros, et le gagnant change :

| Seuil | Réponses données | Réponses fausses | Coût si une erreur vaut 40 € | Coût si une erreur vaut 10 € |
|---|---|---|---|---|
| Aucun | 1 000 | 180 | 7 200 € | 1 800 € |
| 0,5 | 880 | 70 | 480 + 2 800 = 3 280 € | 480 + 700 = **1 180 €** |
| 0,8 | 610 | 12 | 1 560 + 480 = **2 040 €** | 1 560 + 120 = 1 680 € |

Le même système a donc deux bons seuils : haut pour un contrat, moyen pour la couleur d'un produit. Le seuil est une **décision métier**, prise avec des chiffres, que tu documentes comme un SLO.

## Une métrique par étape

Prends une question dont tu connais les bons passages. Le corpus en contient **4**. Ton système renvoie 5 passages, et les bons sont aux rangs 2, 3 et 5.

```stack
title: La precision se lit sur la première barre, le recall sur la seconde
caption: En vert, les bons passages trouvés.
row "Les 5 passages renvoyés : 3 sont bons, precision 0,60"
seg "Rang 1" 1 data "hors sujet"
seg "Rang 2" 1 ok "bon"
seg "Rang 3" 1 ok "bon"
seg "Rang 4" 1 data "hors sujet"
seg "Rang 5" 1 ok "bon"
row "Les 4 bons passages du corpus : 3 sont trouvés, recall 0,75"
seg "Trouvé" 1 ok
seg "Trouvé" 1 ok
seg "Trouvé" 1 ok
seg "Manqué" 1 danger
```

| Métrique | Question posée | Calcul sur l'exemple |
|---|---|---|
| **Recall@k** | A-t-on trouvé tous les bons ? | 3 trouvés sur 4 = 0,75 |
| **Precision@k** | Combien de bruit envoie-t-on ? | 3 bons sur 5 = 0,60 |
| **MRR** | Le premier bon est-il haut ? | Rang 2, donc 1/2 = 0,50 (moyenne sur toutes les questions) |
| **nDCG@k** | L'ordre complet est-il bon ? | 0,59, où 1 est l'ordre idéal |
| **Groundedness** (*faithfulness*) | Chaque affirmation suit-elle un passage ? | Affirmations soutenues / affirmations totales |
| **Answer relevance** | A-t-on répondu à la question posée ? | Note d'un juge ou d'un humain |

Chaque métrique surveille un point précis du pipeline :

```flow
title: Une métrique par passage de relais
dir: LR
node a "150 candidats\nrecall@150" code
node b "15 passages envoyés\nprecision@15, nDCG" ext
node c "Réponse de Claude\ngroundedness" claude
node d "Utilisateur\nanswer relevance" human
a -> b "reranking"
b -> c "lecture"
c -> d
```

Le **recall** compte le plus avant le reranker : un passage perdu ici est perdu pour de bon. Après, la **precision** compte, car chaque passage inutile coûte des tokens et distrait. **MRR** (*mean reciprocal rank*) suffit quand une seule bonne source existe, comme dans une FAQ. **nDCG** (*normalized discounted cumulative gain*) convient quand il y a plusieurs bons passages, de valeurs différentes : il accorde plus de poids aux premiers rangs.

Groundedness et answer relevance se lisent ensemble. « Je ne trouve pas l'information » est parfaitement ancré et ne répond à rien. Une réponse brillante et inventée répond bien et n'est pas ancrée.

Il te faut pour cela un **golden set** : des questions réelles, avec les passages attendus et la réponse attendue, y compris des questions **sans réponse** dans le corpus. Le module [evals](#/m/evals) explique comment le construire. Dans les traces de production, garde pour chaque réponse les identifiants des passages candidats, des passages envoyés et des passages cités. Sans ces trois listes, le diagnostic qui suit est impossible.

## Diagnostiquer : suivre le bon passage

Une réponse est fausse. Avant de toucher au prompt, prends le passage qui contenait la bonne réponse et cherche **où il a disparu**.

```flow
title: Où le bon passage a-t-il disparu ?
caption: La première réponse « non » désigne l'étape à réparer.
dir: TB
node a "Dans la source ?\nle document existe, à jour" plain
node ax "Trou du corpus\nécrire ou corriger le document" human
node b "Dans l'index ?\npassage entier et lisible" plain
node bx "Ingestion\nou chunking" data
node c "Parmi les candidats ?\nles 150 de la recherche" plain
node cx "Recherche\nou filtre de droits" code
node d "Envoyé à Claude ?\naprès le reranker" plain
node dx "Reranking\nou coupure k" ext
node e "Génération\nprompt ou modèle" claude
a -> ax "non"
a -> b "oui"
b -> bx "non"
b -> c "oui"
c -> cx "non"
c -> d "oui"
d -> dx "non"
d -> e "oui"
```

C'est le même réflexe que suivre un paquet : tu cherches le dernier saut où il était présent.

| Symptôme | Étape | Test qui confirme | Correction |
|---|---|---|---|
| Un document récent n'est jamais cité | Ingestion | Chercher son identifiant dans l'index | Réparer la synchronisation, alerter sur le retard |
| Tableaux ou montants illisibles | Ingestion | Lire le texte extrait brut | Changer d'extracteur, ajouter un OCR |
| La règle est donnée sans son exception | Chunking | Lire le passage envoyé et ses voisins | Découper par section, envoyer le parent |
| Codes et références ratés | Recherche | La même question par BM25 seul | Recherche hybride |
| Vide pour un seul groupe d'utilisateurs | Recherche | Rejouer avec et sans filtre, en test | Corriger les métadonnées de droits |
| Candidat présent, absent de l'envoi | Reranking | Comparer le rang avant et après | Autre reranker, k final un peu plus large |
| Passage envoyé, réponse contraire | Génération | Envoyer ce passage **seul** | Consignes, ordre des passages, moins de bruit, modèle |
| Réponse sans aucun passage pertinent | Fallback | Lire la note du premier passage | Seuil et abstention |
| Réponse fidèle à une vieille version | Ingestion | Comparer la date citée et la date en vigueur | Retirer l'ancienne version si plus aucun cas ne l'utilise. Sinon garder les deux avec leurs dates de validité, et filtrer sur la date du cas |

Le test du **passage seul** (*oracle context*) est le plus rentable. Donne à la main le bon passage, avec la même question et le même prompt. Si la réponse devient juste, le modèle et le prompt savent faire : la faute est en amont. Si elle reste fausse, inutile de toucher à la recherche.

### Quand la cause n'est pas le retrieval

Un assistant complet peut casser ailleurs : un prompt, un outil, un sous-agent, un changement de modèle. La trace les sépare, à condition de lire **ce que chaque étape a reçu** avant de juger ce qu'elle a produit.

```matrix
title: L'étape à réparer a reçu du bon et rendu du mauvais
caption: Remonte la trace depuis la réponse fausse, une étape à la fois.
x "Ce que l'étape a reçu" "mauvais" "bon"
y "Ce que l'étape a rendu" "mauvais" "bon"
tl "Rattrapage" "Un contrôle ou la chance a masqué l'erreur. Elle reviendra."
tr "Étape saine" "Hors de cause. Regarde l'étape suivante." ok
bl "Victime" "L'erreur vient d'avant. Remonte d'une étape."
br "Coupable" "C'est ici que l'erreur naît. Répare cette étape, et elle seule." danger
```

| Origine | Indice dans la trace | Test qui l'isole |
|---|---|---|
| **Prompt** | Même défaut sur beaucoup d'entrées, le bon contexte est là | Changer la consigne seule, rejouer les mêmes cas |
| **Retrieval** | Le bon passage est absent du contexte | Passage donné à la main |
| **Hallucination** | Affirmation sans passage ni résultat d'outil qui la soutienne | Comparer chaque affirmation aux entrées |
| **Outil** | Mauvais arguments, erreur, ou résultat faux renvoyé sans erreur | Rejouer l'appel hors du modèle |
| **Sous-agent** | Son propre contexte était bon, son résumé a perdu un fait | Comparer son résultat complet et ce qu'a reçu l'orchestrateur |
| **Modèle** | Le défaut commence à un changement de version, tout le reste figé | Rejouer les mêmes entrées sur l'ancienne version |

Ne traite pas « hallucination » comme un diagnostic final. C'est souvent la **conséquence** d'un passage absent : le modèle comble un vide que la recherche a laissé. Garde ce mot pour le cas où l'entrée était bonne et complète. La méthode complète pour les pannes multi-tours est dans [diagnostic](#/m/diagnostic).

::: case Les réponses fausses doublent en une semaine
**Situation.** Un assistant RH passe de 6 % à 13 % de réponses fausses en sept jours. Le modèle, le prompt et le reranker n'ont pas changé. La groundedness reste à 0,95 et la latence est stable. L'équipe veut passer à un modèle supérieur.

**Ce qu'on élimine.** La groundedness est stable : le modèle suit toujours ce qu'on lui donne. Ce n'est donc ni une vague d'hallucinations, ni un problème de modèle. Fidèle et faux veut dire que l'**entrée** est mauvaise.

**Ce qu'on vérifie.** Par étape, le recall@150 est tombé de 0,93 à 0,71. En découpant par source, la chute vient entièrement des pages du nouveau wiki, migré six jours plus tôt. Le texte extrait de ces pages contient les paragraphes, mais les tableaux sont vides : le nouveau wiki les charge en JavaScript.

**Décision.** Réparer l'extracteur, réindexer les 1 100 pages migrées, puis rejouer le golden set. En attendant, exclure ces pages et répondre « information en cours de mise à jour » sur les sujets touchés. Ajouter un contrôle à l'ingestion : une page dont le texte rétrécit de plus de 40 % bloque la mise en ligne.

**Ce qu'on n'a pas fait.** Augmenter k n'aurait rien ramené, car les tableaux n'étaient plus dans l'index. Un modèle supérieur aurait lu les mêmes pages vides.
:::

## Pièges d'examen

- **« Activer les citations pour garantir l'exactitude »** est faux. Elles garantissent un pointeur valide, pas la justesse du raisonnement ni la fraîcheur du document.
- **« Demander au modèle un score de confiance et bloquer sous 80 % »** est faible tant que la calibration n'est pas mesurée.
- **« Groundedness élevée, donc le système va bien »** oublie les sources périmées et les passages manqués.
- **« Améliorer le prompt »** ne répond à rien si l'énoncé dit que le bon passage n'était pas dans le contexte.
- **Citations et JSON strict dans le même appel** : erreur 400. Cherche l'option qui sépare les deux besoins.
- Si l'énoncé donne deux métriques, regarde **laquelle n'a pas bougé** : elle innocente une étape.

## Fiche de révision

| À savoir | Règle |
|---|---|
| Grounding | Chaque affirmation repose sur un passage fourni |
| Fidèle et faux | Source périmée ou mauvaise : corriger l'ingestion |
| Citations | Pointeur valide garanti, conclusion non garantie |
| Granularité | Un bloc par paragraphe, car le bloc entier est cité |
| Citations + structured outputs | Incompatibles, erreur 400 |
| Recall@k | Bons trouvés / bons existants, à surveiller avant le reranker |
| Precision@k | Bons trouvés / passages renvoyés, à surveiller après le reranker |
| MRR | Rang du premier bon, idéal pour une réponse unique |
| nDCG | Qualité de l'ordre complet, plusieurs niveaux de pertinence |
| Étape coupable | Entrée bonne, sortie mauvaise |
| Groundedness haute, recall bas | La panne est dans la recherche ou l'ingestion |
| Recall haut, groundedness basse | La panne est dans la génération |
| Test décisif | Donner le bon passage à la main |
| Seuil d'abstention | Coût d'une erreur contre coût d'une escalade |
| Traces à garder | Passages candidats, envoyés, cités |

**Le réflexe** : cherche la première étape où le bon passage disparaît, et ne répare que celle-là.
