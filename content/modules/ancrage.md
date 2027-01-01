---
id: ancrage
title: Ancrage, citations et diagnostic du retrieval
summary: Faire reposer chaque réponse sur une source vérifiable, savoir dire « je ne sais pas », et trouver quelle étape a cassé.
intro: "Ancrer une réponse, c'est la faire reposer sur une source qu'on peut vérifier, plutôt que sur ce que le modèle croit savoir."
minutes: 40
objectives: [D2.4, A4.5]
sources:
  - title: Citations (Claude Docs)
    url: https://platform.claude.com/docs/en/build-with-claude/citations
  - title: Search results (Claude Docs)
    url: https://platform.claude.com/docs/en/build-with-claude/search-results
  - title: Reduce hallucinations (Claude Docs)
    url: https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations
  - title: Contextual Retrieval (Anthropic Engineering)
    url: https://www.anthropic.com/engineering/contextual-retrieval
---

## En une minute

- L'**ancrage** (*grounding*) consiste à faire reposer chaque affirmation sur un passage fourni, c'est-à-dire un extrait de document (*chunk*). Une réponse ancrée peut quand même être fausse, par exemple si le passage est périmé.
- Les **citations** de l'API garantissent que le pointeur (l'endroit cité) mène à un vrai passage. Elles ne garantissent pas que ce passage prouve l'affirmation.
- Aucun **signal de confiance** ne suffit seul. Celui que le modèle déclare lui-même est souvent trop optimiste.
- **S'abstenir** (*abstain*) est une réponse valide. Le seuil se choisit en comparant le coût d'une erreur et celui d'une **escalade**, c'est-à-dire d'une question transmise à un humain.
- Chaque étape, de la recherche des passages (*retrieval*) à la réponse, a **sa** métrique. Un score global dit que ça va mal, mais pas où.
- Pour diagnostiquer, suis le **bon passage** : est-il dans l'index, parmi les candidats de la recherche, dans le contexte de Claude, dans la réponse ?

## Ancré ne veut pas dire vrai

Un assistant RH annonce 25 jours de congés, avec un lien vers la politique interne. Le lien est bon, et le passage dit bien 25 jours. Mais ce document date de 2023, et la version en vigueur en donne 27. La réponse est **parfaitement ancrée et fausse**.

Il faut donc séparer deux questions : la réponse est-elle fidèle aux passages fournis, et est-elle vraie ?

```matrix
title: Fidèle à la source ne veut pas dire vrai
caption: Chacun des trois défauts demande une correction différente.
x "Fidèle aux passages fournis" "non" "oui"
y "Dans la réalité" "faux" "vrai"
tl "Juste par chance" "Claude a répondu de mémoire, sans preuve à vérifier. Exige une source."
tr "La cible" "Le passage est bon et la réponse le suit." ok
bl "Hallucination" "Rien dans les passages ne soutient la phrase. Corrige la génération." danger
br "Source fausse ou périmée" "Le modèle a bien lu un mauvais document. Corrige l'ingestion." danger
```

Le défaut « source fausse ou périmée » passe souvent inaperçu. Un contrôle qui compare la réponse aux passages ne le détecte pas, puisque la réponse suit la source. Il faut regarder la **date** et la **version**, ou comparer avec une réponse de référence. La correction se fait à l'**ingestion**, l'étape qui extrait les documents et les place dans l'index.

## Les citations de l'API

Tu peux écrire « cite tes sources » dans le prompt. Claude donnera des références, parfois inexactes : un titre approximatif, un numéro de page inventé. La fonction **Citations** règle ce point. Tu fournis des blocs de documents avec `citations.enabled`, et l'API renvoie des pointeurs structurés : l'endroit exact de chaque passage cité. C'est elle qui extrait le texte cité, donc le pointeur est toujours valide. Deux autres vérifications restent à ta charge.

```flow
title: L'API garantit une condition sur trois, les deux autres sont à toi
caption: Une phrase citée n'est digne de confiance que si les trois réponses sont « oui ».
dir: TB
node p "Une phrase citée par Claude\n« repas à 40 euros refusé »" claude
node a "Le passage cité existe ?\nl'API le garantit" ok
node b "Il prouve la phrase ?\nà contrôler par un humain\nou un modèle juge vérifié" human
node c "Il est en vigueur ?\nton code compare date et version" code
node ok "Phrase digne de confiance" ok
node ko "Phrase à corriger\nou à retirer" danger
p -> a
a -> b "toujours oui"
b -> c "oui"
c -> ok "oui"
b -> ko "non"
c -> ko "non"
```

| Tu fournis | Plus petite unité citable | Pointeur renvoyé |
|---|---|---|
| Document en texte brut | La phrase | Positions de caractères (`char_location`) |
| PDF qui contient du texte | La phrase | Numéros de page (`page_location`) |
| Document à contenu personnalisé (*custom content*) | Le bloc que tu as découpé | Indices de blocs (`content_block_location`) |
| Bloc `search_result` | Le bloc que tu as découpé | Source, titre et indices de blocs (`search_result_location`) |

Pour un RAG (chercher des passages, puis répondre à partir d'eux), `search_result` est le plus direct. Ton outil de recherche renvoie ses passages sous cette forme, et chaque citation porte la source et le titre que tu as fournis. Ici, `moteur` et `SEUIL` sont à définir.

```python
def chercher(question, session):
    # groupes : ne chercher que dans les documents permis à cet utilisateur
    passages = moteur.recherche(question, groupes=session.groupes, k=12)
    if not passages or passages[0].score < SEUIL:
        return [{"type": "text", "text": "Aucun document pertinent trouvé."}]
    return [{
        "type": "search_result",
        "source": p.url,
        "title": f"{p.titre} (version {p.version}, {p.date})",   # la date est visible
        "content": [{"type": "text", "text": t} for t in p.paragraphes if t.strip()],
        "citations": {"enabled": True},
    } for p in passages]      # devient le contenu du tool_result
```

L'API attend des blocs de texte non vides, d'où le filtre `t.strip()`. Si le moteur tombe en panne, renvoie un bloc de texte qui le dit, avec `is_error: true` dans le `tool_result`. Claude doit pouvoir distinguer « rien trouvé » de « recherche en panne ».

La réponse arrive découpée en blocs de texte. Ceux qui s'appuient sur tes passages portent des citations :

```json
{"type": "text", "text": "Le plafond est de 25 euros par repas.",
 "citations": [{
   "type": "search_result_location",
   "source": "https://wiki.exemple.fr/frais", "title": "Politique de frais (version 7, 2026-10-01)",
   "cited_text": "Repas remboursés jusqu'à 25 euros. Ce plafond ne s'applique pas aux salons.",
   "search_result_index": 0, "start_block_index": 2, "end_block_index": 3}]}
```

Avec un `search_result` ou un document à contenu personnalisé, `cited_text` contient le bloc cité **en entier**. Un bloc de deux pages donne donc une citation inutilisable, alors qu'un bloc par paragraphe donne une preuve lisible.

### Les limites à connaître

- **Tout ou rien.** Dans une requête, tu actives les citations sur tous les `search_result` ou sur aucun. La même règle vaut pour les documents. Et si l'outil de recherche web est présent dans la requête, tes `search_result` doivent tous avoir les citations activées.
- **Pas de mélange dans un résultat d'outil.** Un `tool_result` qui contient un `search_result` ne contient que ce type de bloc. Un bloc de texte à côté provoque une erreur.
- **Incompatible avec les structured outputs**, qui imposent à la réponse un schéma JSON (`output_config.format`). Si tu actives aussi les citations sur tes documents ou tes `search_result`, l'API renvoie une erreur 400. Avec l'outil de recherche web, la requête passe, mais le JSON arrive sans citations. Pour extraire des champs avec leurs preuves, demande une ligne par champ et construis le JSON dans ton code. Vérifie alors que chaque champ a une valeur et une citation, car l'API ne garantit ni l'une ni l'autre. Tu peux aussi faire deux appels, l'un avec citations, l'autre structuré.
- **Un prompt « réponds seulement en JSON »** ne provoque pas d'erreur, mais les citations peuvent disparaître.
- **Du texte seulement.** Un PDF scanné sans texte extractible ne peut pas être cité. Il faut d'abord en reconnaître les caractères (OCR, *optical character recognition*).
- **Dans Managed Agents**, les blocs `search_result` sont acceptés dans les résultats d'outils, mais les messages de l'agent ne portent pas de citations. Si l'utilisateur doit pouvoir ouvrir la preuve, l'API Messages convient mieux.
- **Un coût réduit.** `cited_text` ne compte pas dans les tokens de sortie, ni dans les tokens d'entrée quand tu renvoies la conversation. Activer les citations ajoute seulement un peu de tokens d'entrée.

::: trap Une citation exacte ne prouve pas la conclusion
Claude peut citer la règle des 25 euros et en tirer une mauvaise conclusion pour un salon. Le pointeur est exact et la phrase est fausse. Pour contrôler le lien entre la phrase et le passage, mesure la **groundedness** (la part des affirmations soutenues par un passage). Fais-le à la main sur un échantillon, ou avec un [modèle juge](#/m/juge-llm) dont tu as vérifié les notes.
:::

## Dire ce qu'on ne sait pas

Un système digne de confiance déclare son incertitude (*uncertainty declaration*). Il sépare ce que les sources disent, ce qu'il en déduit et ce qui manque. « La politique fixe 25 euros par repas. Elle ne mentionne pas les repas de client. Je ne peux pas confirmer ce cas. »

Le prompt aide à obtenir cette forme. Autorise explicitement Claude à dire qu'il ne sait pas. Demande-lui de n'utiliser que les passages fournis, et de signaler deux sources qui se contredisent au lieu de choisir en silence. Pour un document de plus de 20 000 tokens environ, demande-lui d'abord de recopier mot à mot les extraits utiles, puis de répondre à partir d'eux seuls. Tu peux aussi lui faire relire sa réponse et retirer chaque affirmation sans extrait à l'appui. Ces consignes réduisent les inventions, sans les supprimer. Pour décider de répondre ou non, il faut des signaux que ton code peut lire.

### Les signaux de confiance

| Signal | Ce qu'il montre | Sa limite |
|---|---|---|
| Note du premier passage après le reranker, qui reclasse les candidats | Un document parle du sujet | Ce document ne contient pas forcément la réponse |
| Présence de citations sur chaque affirmation | La réponse s'appuie sur des passages | Ces passages ne prouvent pas forcément la phrase |
| Groundedness notée par un modèle juge | Les phrases suivent les passages | Une réponse tirée d'un passage périmé réussit ce test. Et il faut vérifier les notes du juge |
| Accord entre plusieurs réponses à la même question | La réponse est stable | La même erreur peut revenir à chaque fois. Et chaque réponse coûte un appel de plus |
| Contrôle déterministe (*deterministic check*), une règle appliquée par du code | Le montant figure dans `cited_text`, ou le code produit existe | Il ne couvre que ce qu'une règle peut vérifier |
| Confiance déclarée par le modèle (« sûr à 95 % ») | Le modèle se dit sûr de lui | Ce score est souvent trop optimiste |

Un signal est **calibré** (*calibrated*) quand son chiffre correspond à la réalité : parmi les réponses notées 0,9, environ neuf sur dix sont justes. Vérifie-le sur des réponses étiquetées, dont tu sais si elles sont justes. Regroupe-les par tranche de score, puis compare chaque tranche à sa part de réponses justes. Si les réponses « sûres à 95 % » sont justes dans 70 % des cas, ce chiffre ne peut pas piloter une décision.

::: key
Combine un signal de **recherche** (un document en parle), un signal de **lien** (la phrase suit le document) et, quand c'est possible, un contrôle **déterministe**. La confiance déclarée par le modèle ne suffit pas seule.
:::

```flow
title: Un seul signal négatif suffit pour s'abstenir
caption: Ton code lit trois signaux (recherche, lien, règle) et décide. Il ignore la confiance que le modèle déclare.
dir: TB
node r "Recherche : un document en parle ?\nnote du premier passage au-dessus du seuil" plain
node g "Claude rédige\navec des citations" claude
node l "Lien : chaque affirmation est citée ?" plain
node d "Règle : le montant annoncé est cité ?\nle code le cherche dans cited_text" plain
node ok "Répondre\navec les sources" ok
node abs "S'abstenir\nou transmettre à un humain" human
r -> g "oui"
g -> l
l -> d "oui"
d -> ok "oui"
r -> abs "non"
l -> abs "non"
d -> abs "non"
```

### Choisir le seuil d'abstention

Le seuil d'abstention (*abstention threshold*) est la note sous laquelle le système ne répond pas. Plus il est haut, moins le système répond, et plus ses réponses sont justes, à condition que la note soit un bon signal. Prends 1 000 questions dont tu connais la bonne réponse. Une escalade coûte 4 euros, une erreur 40 euros.

```stack
title: Le bon seuil minimise le coût total des erreurs et des escalades
caption: Coût pour mille questions. En rouge, les erreurs. En orange, les escalades vers un humain. En pointillés, l'économie par rapport à la première ligne.
row "Aucun seuil, 180 erreurs : 7 200 €"
seg "Erreurs" 7200 danger "7 200 €"
row "Seuil 0,5, 70 erreurs et 120 escalades : 3 280 €"
seg "Erreurs" 2800 danger "2 800 €"
seg "Escalades" 480 human "480 €"
seg "Économisé" 3920 plain "3 920 €"
row "Seuil 0,8, 12 erreurs et 390 escalades : 2 040 €"
seg "Erreurs" 480 danger "480 €"
seg "Escalades" 1560 human "1 560 €"
seg "Économisé" 5160 plain "5 160 €"
```

Refais le calcul avec une erreur à 10 euros, et le meilleur seuil change :

| Seuil | Réponses données | Réponses fausses | Coût si une erreur coûte 40 € | Coût si une erreur coûte 10 € (escalades + erreurs) |
|---|---|---|---|---|
| Aucun | 1 000 | 180 | 7 200 € | 0 + 1 800 = 1 800 € |
| 0,5 | 880 | 70 | 3 280 € | 480 + 700 = **1 180 €** |
| 0,8 | 610 | 12 | **2 040 €** | 1 560 + 120 = 1 680 € |

Le même système peut donc avoir deux bons seuils : un seuil haut pour un contrat, un seuil moyen pour la couleur d'un produit. C'est une **décision métier**, que tu chiffres et que tu documentes comme un SLO. Refais ce calcul si tu changes de reranker, de modèle ou de corpus : une note de 0,5 n'a pas le même sens d'un reranker à l'autre.

## Une métrique par étape

Prends une question dont tu connais les bons passages. Le corpus en contient **4**. Ton système renvoie 5 passages, dont 3 bons, aux rangs 2, 3 et 5. Dans le nom d'une métrique, **@k** veut dire « parmi les k premiers résultats ».

```stack
title: Dans chaque barre, la part verte est la métrique
caption: Ce sont les trois mêmes passages en vert. Seul le total auquel on les compare change.
row "Precision 0,60 : 3 des 5 passages renvoyés"
seg "3 bons" 3 ok
seg "2 hors sujet" 2 data
row "Recall 0,75 : 3 des 4 bons passages existants"
seg "3 trouvés" 3 ok
seg "1 manqué" 1 danger
```

| Métrique | Question posée | Calcul sur l'exemple |
|---|---|---|
| **Recall@k** (rappel) | A-t-on trouvé tous les bons passages ? | 3 trouvés sur 4 = 0,75 |
| **Precision@k** (précision) | Quelle part des passages renvoyés est bonne ? | 3 bons sur 5 = 0,60 |
| **MRR** (*mean reciprocal rank*) | Le premier bon passage est-il haut ? | Il est au rang 2, donc 1/2 = 0,50. On fait ensuite la moyenne sur toutes les questions |
| **nDCG@k** (*normalized discounted cumulative gain*) | Les bons passages sont-ils en tête ? | Environ 0,59, car un passage compte moins quand il est plus bas. Avec les 4 bons aux 4 premiers rangs, ce serait 1 |
| **Groundedness**, ou *faithfulness* | Chaque affirmation suit-elle un passage ? | Affirmations soutenues / affirmations totales |
| **Answer relevance** (pertinence de la réponse) | A-t-on répondu à la question posée ? | Un juge ou un humain donne une note |

Chaque métrique surveille un point précis du pipeline :

```flow
title: La première métrique qui chute désigne l'étape en panne
caption: Si une métrique chute alors que la précédente tient, la panne est entre les deux.
dir: TB
node a "150 candidats\nrecall@150 : a-t-on tout trouvé ?" data
node b "15 passages envoyés\nprecision@15, nDCG : sont-ils bons ?" data
node c "Réponse de Claude\ngroundedness : suit-elle les passages ?" claude
node d "Utilisateur\nanswer relevance : a-t-il sa réponse ?" human
a -> b "reranking"
b -> c "lecture par Claude"
c -> d "affichage"
```

Le **recall** compte le plus avant le reranker, car le reranker ne peut pas rattraper un passage absent des candidats. Après le reranker, la **precision** compte aussi, car chaque passage inutile coûte des tokens et distrait le modèle. **MRR** suffit quand une seule bonne source existe, comme dans une FAQ. **nDCG** convient quand il y a plusieurs bons passages, de valeurs différentes, car il donne plus de poids aux premiers rangs.

Groundedness et answer relevance se lisent ensemble. « Je ne trouve pas l'information » n'invente rien, mais ne répond pas à la question. Une réponse inventée peut répondre à la question sans être ancrée.

Pour calculer ces métriques, il te faut un **golden set** : des questions réelles avec les passages et la réponse attendus, et aussi des questions **sans réponse** dans le corpus. Le module [evals](#/m/evals) explique comment le construire. Dans les traces de production, garde pour chaque réponse les identifiants des passages candidats, des passages envoyés et des passages cités. Sans ces trois listes, tu ne sauras pas à quelle étape le bon passage a disparu.

## Diagnostiquer : suivre le bon passage

Une réponse est fausse. Avant de toucher au prompt, prends le passage qui contenait la bonne réponse et cherche **où il a disparu**.

```flow
title: La première réponse « non » désigne l'étape à réparer
caption: On suit le passage qui contient la bonne réponse, de la source jusqu'à Claude.
dir: TB
node a "Dans la source ?\nle document existe et il est à jour" plain
node ax "Document à écrire\nou à mettre à jour" human
node b "Dans l'index ?\npassage entier et lisible" plain
node bx "Ingestion\nou découpage (chunking)" data
node c "Parmi les candidats ?\nles 150 de la recherche" plain
node cx "Recherche\nou filtre de droits" code
node d "Envoyé à Claude ?\naprès le reranker" plain
node dx "Reranking\nou nombre de passages envoyés" code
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

Tu fais la même chose quand tu suis un paquet réseau : tu cherches le dernier saut où il était présent.

| Symptôme | Étape | Test qui confirme | Correction |
|---|---|---|---|
| Un document récent n'est jamais cité | Ingestion | Chercher son identifiant dans l'index | Réparer la synchronisation et alerter en cas de retard |
| Les tableaux ou les montants sont illisibles | Ingestion | Lire le texte extrait brut | Changer d'extracteur ou ajouter un OCR |
| La règle est donnée sans son exception | Chunking | Lire, dans le document, ce qui entoure le passage envoyé | Découper par section, ou envoyer la section entière |
| Les codes et les références ne sont pas trouvés | Recherche | Poser la même question par mots-clés seuls (BM25) | Combiner mots-clés et recherche par le sens (*hybrid search*) |
| Un seul groupe d'utilisateurs n'obtient rien | Recherche | Rejouer avec et sans filtre, en test | Corriger les métadonnées de droits |
| Le passage est candidat, mais n'est pas envoyé | Reranking | Comparer son rang avant et après | Changer de reranker, ou envoyer un peu plus de passages |
| Le passage est envoyé, mais la réponse dit le contraire | Génération | Envoyer ce passage **seul** | Revoir les consignes, envoyer moins de passages, puis essayer un autre modèle |
| Claude répond sans aucun passage pertinent | Abstention | Lire la note du premier passage | Fixer un seuil sous lequel le système s'abstient |
| La réponse suit une version périmée | Ingestion | Comparer la date citée et la date en vigueur | Retirer l'ancienne version. Si d'anciens dossiers en dépendent encore, garder les deux avec leurs dates de validité, et filtrer sur la date du dossier |

Le test du **passage donné à la main** (*oracle context*) est le plus rentable. Envoie seulement le bon passage, avec la même question et le même prompt. Si la réponse devient juste, Claude sait répondre avec ce prompt : cherche en amont. Soit le passage manquait dans le contexte, soit il était noyé parmi d'autres. Si la réponse reste fausse, corrige la génération.

### Quand la cause n'est pas le retrieval

Un assistant complet peut aussi tomber en panne à cause d'un prompt, d'un outil, d'un subagent ou d'un changement de modèle. La trace permet de trancher, à condition de lire **ce que chaque étape a reçu** avant de juger ce qu'elle a produit.

```matrix
title: L'étape à réparer a reçu une entrée juste et rendu un résultat faux
caption: Remonte la trace depuis la réponse fausse, une étape à la fois.
x "Ce que l'étape a reçu" "faux" "juste"
y "Ce que l'étape a rendu" "faux" "juste"
tl "Rattrapage" "Un contrôle ou la chance a masqué l'erreur. Elle reviendra."
tr "Étape saine" "Elle est hors de cause. L'erreur naît après elle." ok
bl "Victime" "L'erreur vient d'avant. Remonte d'une étape."
br "Coupable" "L'erreur naît ici. Répare cette étape, et elle seule." danger
```

| Origine | Indice dans la trace | Test qui l'isole |
|---|---|---|
| **Prompt** | Le même défaut touche beaucoup d'entrées, alors que le contexte est bon | Changer seulement la consigne et rejouer les mêmes cas |
| **Retrieval** (recherche de passages) | Le bon passage est absent du contexte | Donner le passage à la main |
| **Hallucination** | Ni passage ni résultat d'outil ne soutient l'affirmation | Comparer chaque affirmation aux entrées |
| **Outil** | Les paramètres sont mauvais, ou l'outil renvoie un résultat faux sans erreur | Rejouer l'appel hors du modèle |
| **Subagent** | Son contexte était bon, mais son résumé a perdu un fait | Comparer ce qu'il a lu et ce que l'orchestrateur a reçu |
| **Modèle** (*model mismatch*) | Le défaut persiste avec une bonne entrée et une consigne claire, ou il commence à un changement de version | Rejouer les mêmes entrées sur un autre modèle, ou sur l'ancienne version |

Si le prompt et le modèle ont changé le même jour, croise-les : rejoue les mêmes cas avec l'ancien prompt et le nouveau modèle, puis l'inverse.

Ne traite pas « hallucination » comme un diagnostic final. C'est souvent la **conséquence** d'un passage absent : le modèle invente ce que la recherche n'a pas fourni. Garde ce mot pour le cas où l'entrée était juste et complète. Pour les pannes sur plusieurs tours, la méthode est dans [diagnostic](#/m/diagnostic).

::: case Les réponses fausses doublent en une semaine
**Situation.** Un assistant RH passe de 6 % à 13 % de réponses fausses en sept jours. Le modèle, le prompt et le reranker n'ont pas changé. La groundedness reste à 0,95 et la latence est stable. L'équipe veut passer à un modèle supérieur.

**Ce qu'on élimine.** La groundedness est stable : le modèle suit toujours ce qu'on lui donne. Ce n'est donc ni une vague d'hallucinations, ni un problème de modèle. Une réponse fidèle et fausse signale une **entrée** fausse ou incomplète.

**Ce qu'on vérifie.** Le recall@150 est tombé de 0,93 à 0,71. Toute la chute vient des pages du nouveau wiki, migré six jours plus tôt. Le texte extrait de ces pages contient les paragraphes, mais les tableaux sont vides : le nouveau wiki les charge en JavaScript.

**Décision.** Réparer l'extracteur, réindexer les 1 100 pages migrées, puis rejouer le golden set. En attendant, exclure ces pages et répondre « information en cours de mise à jour » sur les sujets touchés. Ajouter un contrôle à l'ingestion : une page dont le texte rétrécit de plus de 40 % n'entre pas dans l'index.

**Ce qu'on n'a pas fait.** Augmenter k n'aurait rien ramené, car les tableaux n'étaient plus dans l'index. Un modèle supérieur aurait lu les mêmes pages vides.
:::

## Pièges d'examen

- **« Activer les citations pour garantir l'exactitude »** est faux. Elles garantissent un pointeur valide, pas la justesse du raisonnement ni la fraîcheur du document.
- **« Demander au modèle un score de confiance et bloquer sous 80 % »** protège mal tant que tu n'as pas mesuré si ce score dit vrai (sa calibration).
- **« Groundedness élevée, donc le système va bien »** oublie les sources périmées et les passages manqués.
- **« Améliorer le prompt »** ne corrige rien si le bon passage n'était pas dans le contexte.
- **Citations sur tes documents et schéma JSON dans le même appel** : erreur 400. Cherche l'option qui sépare les deux besoins.
- Si l'énoncé donne deux métriques, regarde **laquelle n'a pas bougé** : son étape est hors de cause, si le golden set ressemble bien aux questions réelles.

## Fiche de révision

| À savoir | Règle |
|---|---|
| Ancrage (*grounding*) | Chaque affirmation repose sur un passage fourni |
| Réponse fidèle mais fausse | La source est périmée ou erronée : corrige l'ingestion |
| Citations | L'API garantit que le passage cité existe, pas qu'il prouve la conclusion |
| Taille des blocs | Avec `search_result`, fais un bloc par paragraphe, car le bloc entier est cité |
| Citations et structured outputs | Dans la même requête, sur tes documents, les deux donnent une erreur 400 |
| Long document | Claude recopie d'abord les extraits utiles, puis répond à partir d'eux |
| Recall@k | Bons passages trouvés / bons passages existants. À surveiller avant le reranker |
| Precision@k | Bons passages trouvés / passages renvoyés. À surveiller après le reranker |
| MRR | Il mesure le rang du premier bon passage. Il convient quand une seule source est bonne |
| nDCG | Il juge l'ordre complet. Il convient quand plusieurs passages sont bons, à des degrés différents |
| Étape à réparer | C'est celle qui reçoit une entrée juste et rend un résultat faux |
| Groundedness haute, recall bas | Claude suit ses passages, mais les bons manquent. Répare la recherche ou l'ingestion |
| Recall haut, groundedness basse | Claude ne suit pas les bons passages. Répare la génération, si le reranker les a bien envoyés |
| Test décisif | Envoie seulement le bon passage. Si la réponse devient juste, cherche la panne avant la génération |
| Seuil d'abstention | Note minimale pour répondre. Fixe-la en comparant le coût des erreurs et celui des escalades |
| Traces à garder | Enregistre les passages trouvés, envoyés et cités |

**Le réflexe** : cherche la première étape où le bon passage disparaît, et ne répare que celle-là.
