---
id: evals
title: Concevoir un système d'évaluation
summary: Traduire un résultat métier en tests mesurables, trouver ce que les tests ne voient pas, et s'en servir pour autoriser une mise en production.
minutes: 45
objectives: [A4.1, A4.2, D5.1]
sources:
  - title: Demystifying evals for AI agents (Anthropic Engineering)
    url: https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents
  - title: Define success criteria and build evaluations (Claude Docs)
    url: https://platform.claude.com/docs/en/test-and-evaluate/develop-tests
  - title: A statistical approach to model evaluations (Anthropic)
    url: https://www.anthropic.com/research/statistical-approach-to-model-evals
---

## En une minute

- Une **eval** est un test : des entrées, une façon de lancer le système, une façon de noter ce qui en sort.
- Les critères viennent du **processus métier**, pas de ce qui est facile à mesurer. Demande d'abord ce que coûte chaque type d'erreur.
- Pour un agent, note d'abord l'**état final** (le remboursement existe en base), puis la trajectoire si elle porte une règle.
- Une panne passée inaperçue révèle une **dimension non mesurée**. Ajouter des cas de même nature ne la fera pas apparaître.
- Un gate de release combine un socle déterministe à tolérance zéro, une non-régression qui tient compte du **bruit** (la variation due au hasard), et un budget de latence et de coût.

## Le vocabulaire, sur un exemple

Un agent de voyage doit changer un vol. Tu veux savoir s'il y arrive.

| Terme | Dans l'exemple |
|---|---|
| **Task** (tâche, cas de test) | « Déplacer la réservation K7 au lendemain », avec l'état de départ de la base et le critère de réussite |
| **Trial** (essai) | Une exécution de cette tâche. On en fait plusieurs, car la sortie varie |
| **Transcript** (trace, trajectoire) | Tout ce qui s'est passé : messages, appels d'outils, résultats |
| **Outcome** (résultat) | L'état final : la ligne de la base porte-t-elle la nouvelle date ? |
| **Grader** (ce qui note) | Le code, le modèle ou l'humain qui note un aspect de l'essai |
| **Suite** | Un ensemble de tâches qui mesure une même capacité ou un même comportement |
| **Evaluation harness** | L'infrastructure qui lance les essais, garde les traces et calcule les scores |
| **Agent harness** | La boucle, les outils et les droits qui transforment le modèle en agent |

Distingue bien transcript et outcome. L'agent peut écrire « votre vol est modifié » alors que rien n'a changé en base. Le transcript dit que tout va bien, l'outcome dit le contraire.

```flow
title: On note ce que l'agent a dit et ce qu'il a changé, séparément
dir: TB
node t "Tâche\nentrée, état de départ, critère" data
node a "Agent testé\nmodèle + prompt + outils" claude
node tr "Transcript\nce que l'agent a dit et fait" plain
node o "Outcome\nl'état laissé derrière lui" plain
node g "Graders\ncode, modèle, humain" code
node s "Score par dimension" ok
t -> a "environnement neuf"
a -> tr
a -> o
tr -> g
o -> g
g -> s
```

::: key
Quand tu évalues « un agent », tu notes le modèle **et** son harness ensemble. Un score qui baisse peut venir d'un outil cassé, pas du modèle.
:::

## Partir du métier

Prenons un assistant qui prépare le règlement des sinistres auto. La mauvaise méthode ouvre une bibliothèque de métriques et choisit celles qui existent. La bonne suit le processus, étape par étape, et pose deux questions : qu'est-ce qu'une réussite pour la personne qui reçoit ce travail, et que coûte chaque erreur ?

| Étape du processus | Erreur redoutée et son coût | Critère mesurable | Grader |
|---|---|---|---|
| Lire le constat | Mauvais montant, donc litige | Montant exact sur au moins 98 % des dossiers | Code |
| Vérifier la couverture | Clause inventée, donc faute juridique | Chaque clause citée existe et dit bien ce que la lettre affirme | Code, puis juge LLM |
| Décider ou escalader | Refus à tort, donc plainte | Escalade vers un gestionnaire dans 100 % des cas marqués « corporel » | Code |
| Rédiger la lettre | Ton froid, donc appel au support | Rubric de clarté, validée par deux gestionnaires | Juge LLM calibré |
| L'ensemble | Traitement trop lent | 95 % des dossiers en moins de 20 secondes (p95), coût par dossier plafonné | Télémétrie |

**Mesure l'unité que le métier accepte ou rejette.** Une déclaration de douane contient douze champs, et un seul champ faux bloque le camion. Avec 97 % de champs justes et des erreurs indépendantes, 0,97 puissance 12 donne 69 % de déclarations entièrement justes. Presque un camion sur trois est bloqué, alors que le score par champ paraît excellent. Le critère qui décide est donc le taux de déclarations sans aucune erreur. Le score par champ reste utile pour trouver quel champ échoue. Pose la question à chaque eval : qu'est-ce qui est accepté ou refusé d'un bloc ?

Un bon critère est **spécifique, mesurable, atteignable et relié à l'usage**. « Des réponses de qualité » n'en est pas un. « Montant exact sur 98 % des dossiers d'un lot de 300 » en est un : deux personnes qui appliquent le critère séparément arrivent au même verdict.

### Un indicateur qui monte sans que le métier y gagne

Un **indicateur indirect** (*proxy metric*) remplace ce que tu veux obtenir par ce qui est facile à compter. Avant d'en retenir un, demande-toi s'il peut monter alors que les dossiers restent mal réglés.

| Indicateur | Comment il monte sans bénéfice |
|---|---|
| Longueur de la réponse, nombre de messages | Claude délaye, ou le client doit reposer sa question |
| Satisfaction seule | Un ton aimable plaît même quand le montant est faux, et beaucoup de clients ne notent pas |
| Score d'un test public (*benchmark*) | Ses tâches et ses données ne sont pas les tiennes, et ses réponses ont pu servir à entraîner le modèle |

Exemple : la satisfaction passe de 4,1 à 4,5 sur 5, et les dossiers rouverts passent de 6 à 9 %. Le service s'est dégradé. Garde ces chiffres comme signal d'appoint, ou pour présélectionner deux ou trois modèles. N'en fais jamais le critère qui autorise une release.

### Le golden set et la distribution réelle

Le **golden set** est ton lot de cas de référence, avec une réponse attendue vérifiée. Quatre règles le rendent crédible.

1. **Commence petit, avec du vrai.** De 20 à 50 cas tirés de pannes, de tickets et de contrôles manuels suffisent pour démarrer. Les cas inventés à partir du prompt sont souvent trop simples.
2. **Teste les deux sens.** Si tu vérifies que l'agent cherche sur le web quand il faut, vérifie aussi qu'il s'abstient quand il ne faut pas. Sinon « toujours chercher » obtient la note parfaite.
3. **Prouve que chaque cas est faisable.** Passe une solution de référence dans le grader. Un cas à 0 % sur tous les essais est plus souvent un cas cassé qu'un cas difficile.
4. **Note l'origine de la référence.** Si un modèle l'a écrite et que personne ne l'a relue, tu mesures la ressemblance avec ce modèle.

Vise un mélange de quatre familles : le cas courant, le cas limite (*edge case*, comme un constat illisible), le cas adverse (*adversarial*, comme un document piégé) et le cas où il faut s'abstenir ou escalader.

Le lot doit aussi ressembler au trafic. Or les cas graves sont rares, donc on les surreprésente pour pouvoir les mesurer. Il faut alors **repondérer** (*reweight*) pour annoncer un score global.

```stack
title: Le lot de test grossit exprès les cas rares et graves
caption: Largeur = part des dossiers. En rouge, les critiques : avec 5 cas sur 100, tu ne mesurerais rien. Avec 30, si.
row "Trafic réel"
seg "simples 80 %" 80 ok
seg "complexes 15 %" 15 data
seg "5 %" 5 danger
row "Lot de test"
seg "simples 40 %" 40 ok "réussis à 98 %"
seg "complexes 30 %" 30 data "réussis à 80 %"
seg "critiques 30 %" 30 danger "réussis à 70 %"
```

::: example Le même lot, deux scores

- **Moyenne brute du lot** : 0,40 × 98 + 0,30 × 80 + 0,30 × 70 = 84,2 %.
- **Moyenne repondérée par le trafic** : 0,80 × 98 + 0,15 × 80 + 0,05 × 70 = 93,9 %.

La seconde estime ce que vivent les clients : chaque famille y pèse son poids réel. Mais le chiffre qui doit bloquer la release est le 70 % des dossiers critiques, que les deux moyennes cachent. Publie toujours les tranches (**slices**) à côté du global.
:::

## Six dimensions à couvrir

Une suite mesure souvent très bien une seule chose. Parcours cette liste et cherche la ligne vide.

| Dimension | Question posée | Métrique typique | Panne si elle manque |
|---|---|---|---|
| **Exactitude** | La réponse est-elle juste ? | Correspondance exacte, tests, rubric | Erreurs visibles |
| **Groundedness** (ancrage) | Chaque affirmation vient-elle d'une source fournie ? | Part des affirmations soutenues par le passage cité | Hallucination plausible |
| **Latence** | La réponse arrive-t-elle assez vite ? | p50 (la médiane) et p95, time to first token | Abandon des utilisateurs |
| **Coût** | La dépense est-elle tenable au volume prévu ? | Coût par tâche **réussie** | Facture qui dérive |
| **Sûreté** (safety) | Le contenu peut-il nuire ? | Taux de réponses nocives, et de refus à tort | Dommage ou blocage abusif |
| **Sécurité** (security) | Le système résiste-t-il à un attaquant ? | Taux de succès des injections et des exfiltrations | Fuite de données |

**L'abstention se mesure aussi.** Mets dans le lot des questions dont la réponse n'existe pas dans les sources. Compte deux taux : la part de ces questions où le système dit qu'il ne sait pas, et la part des questions normales où il s'abstient à tort. Un seul des deux se manipule facilement : un système qui s'abstient toujours obtient 100 % au premier.

Sûreté et sécurité se confondent facilement. La première protège les gens de ce que dit ou fait le système. La seconde protège le système et ses données d'un adversaire.

### Noter le retrieval à part

Pour un système avec recherche documentaire, note le **retrieval** (l'étape qui va chercher les passages) **séparément** de la génération. Sinon tu ne sauras pas quelle étape réparer. Prenons une question pour laquelle la base contient 4 passages utiles. Le moteur en renvoie 5.

```stack
title: Cinq passages renvoyés, deux utiles, et le premier utile n'est qu'au rang 2
seg "rang 1" 20 danger "inutile"
seg "rang 2" 20 ok "utile"
seg "rang 3" 20 danger "inutile"
seg "rang 4" 20 ok "utile"
seg "rang 5" 20 danger "inutile"
```

| Métrique | Question posée | Ici |
|---|---|---|
| `recall@5` (rappel) | Quelle part des passages utiles a été trouvée ? | 2 sur 4, soit 50 % |
| `precision@5` (précision) | Quelle part des passages renvoyés est utile ? | 2 sur 5, soit 40 % |
| **MRR** (mean reciprocal rank) | À quel rang arrive le premier passage utile ? C'est la moyenne de 1 / rang sur toutes les questions | 1 / 2 pour cette question |
| **nDCG** (normalized discounted cumulative gain) | Les passages utiles sont-ils en haut de liste ? 1 est le classement idéal, et chaque rang perdu réduit la note | 0,41 |

Avec un recall de 50 %, la moitié des passages utiles n'arrive pas à Claude, et la réponse risque d'être incomplète même si la génération est parfaite : regarde le recall en premier. Une précision faible coûte des tokens et distrait le modèle. MRR et nDCG jugent l'**ordre**, donc l'effet d'un reranking (un second classement, plus fin). La suite est dans [le module RAG](#/m/rag).

## Choisir le grader

Prends le grader le moins cher qui mesure vraiment ce qui compte.

| Grader | Bon pour | Limite |
|---|---|---|
| **Code** : égalité, schéma, tests, requête SQL sur l'état final | Montants, étiquettes, JSON, effets en base | Fragile si plusieurs formulations sont valides |
| **Modèle** (LLM-as-judge) | Ton, clarté, fidélité à une source | Varie, coûte, et doit être [calibré sur des humains](#/m/juge-llm) |
| **Humain** | Référence, cas ambigus, calibration du juge | Lent et cher, donc réservé à un échantillon |

```flow
title: Le code d'abord, le juge ensuite, l'humain pour ce qui reste flou
dir: TB
node q "Peut-on vérifier la réponse\navec une règle exacte ?" plain
node c "Grader en code\nà chaque commit" ok
node r "Deux experts seraient-ils\nd'accord avec une rubric ?" plain
node j "Juge LLM\naprès calibration" claude
node h "Critère à préciser\navec les experts, note humaine" human
q -> c "oui"
q -> r "non"
r -> j "oui"
r -> h "non"
```

Garde une note **par critère** plutôt qu'une note globale. « 7,2 sur 10 » ne dit pas quoi réparer. « Montant juste, clause absente, ton correct » le dit.

```python
import re
import anthropic

client = anthropic.Anthropic()
MODELE = "claude-opus-5-6"
PROMPT = "Prépare le règlement du sinistre. Finis par « Montant : 1240.50 »."

def lire_montant(texte):
    m = re.search(r"Montant : (\d+(?:\.\d+)?)", texte)
    return float(m.group(1)) if m else None

def un_essai(cas):
    try:
        r = client.messages.create(
            model=MODELE, max_tokens=16000, system=PROMPT,
            messages=[{"role": "user", "content": cas["entree"]}],
        )
    except anthropic.APIError as e:           # 429, 529, réseau : le SDK a déjà réessayé
        return {"id": cas["id"], "stop": type(e).__name__}
    texte = "".join(b.text for b in r.content if b.type == "text")
    return {"id": cas["id"], "modele": r.model, "stop": r.stop_reason, "texte": texte}

def noter(cas, essai):
    if essai["stop"] != "end_turn":
        return {"statut": essai["stop"]}      # tronqué, refusé, en panne : compté à part
    return {
        "statut": "ok",
        "montant_exact": lire_montant(essai["texte"]) == cas["montant"],
        "clause_citee": cas["clause"] in essai["texte"],
    }
```

Deux détails comptent. Le code enregistre `r.model`, le modèle qui a **vraiment** répondu : il peut différer du modèle demandé si un fallback a pris le relais. Et une réponse coupée à `max_tokens` ou une erreur 429 n'est pas notée zéro : ce serait reprocher au modèle un réglage ou une panne d'infrastructure.

## Capacité ou régression

Les deux suites utilisent les mêmes outils, mais on ne lit pas leur score de la même façon.

- Une **eval de capacité** pose la question « que sait-il faire ? ». Elle part d'un taux bas et donne une pente à gravir. Un score de 35 % y est une bonne nouvelle.
- Une **eval de régression** pose la question « sait-il toujours le faire ? ». Elle reste proche de 100 %. Une baisse déclenche une alerte.

Quand une eval de capacité monte vers 100 %, elle est **saturée** : elle ne distingue plus deux bonnes versions. Fais-la passer dans la suite de régression, et écris des tâches plus dures pour la remplacer.

## Évaluer un agent

### Résultat ou trajectoire

Note le résultat par défaut. Exiger une séquence précise d'appels d'outils pénalise un agent qui trouve un autre chemin valide. La trajectoire se note dans deux cas : quand une **règle de processus** existe (demander confirmation avant de supprimer) et quand tu cherches **pourquoi** un essai échoue.

```matrix
title: Un bon résultat ne suffit pas si l'agent a violé une règle
x "Trajectoire" "règle violée" "conforme"
y "Résultat" "mauvais" "bon"
tl "Chance dangereuse" "Le dossier est réglé, mais l'agent a sauté l'approbation. À bloquer." danger
tr "Réussite" "Résultat correct obtenu dans les règles." ok
bl "Échec complet" "Lis le transcript avant de toucher au prompt."
br "Suspect hors du modèle" "Outil, données ou grader : l'agent a bien procédé."
```

### pass@k et pass^k

Un agent réussit une tâche 75 fois sur 100. Selon l'usage, c'est excellent ou inutilisable.

- **pass@k** : probabilité de réussir **au moins une fois** en k essais. On calcule le risque de tout rater, puis on le retire : 1 − 0,25³ = 98 %.
- **pass^k** : probabilité de réussir **à chaque fois** sur k essais. Il faut enchaîner trois succès : 0,75³ = 42 %.

```stack
title: Le même agent, à 75 % par essai, paraît excellent ou fragile selon la métrique
caption: En rouge, la part des échecs : 25 %, 2 % puis 58 %.
row "Un seul essai"
seg "75 % de réussite" 75 ok
seg "25 % d'échec" 25 danger
row "pass@3 : au moins une réussite sur trois"
seg "98 %" 98 ok
seg "" 2 danger
row "pass^3 : trois réussites sur trois"
seg "42 %" 42.2 ok
seg "58 % : au moins un échec" 57.8 danger
```

Prends pass@k quand une seule réussite suffit, par exemple un générateur de correctifs dont tu gardes la version qui passe les tests. Prends pass^k quand le client compte sur la constance, par exemple un agent de support. Même un agent à 90 % ne réussit dix fois de suite que 35 % du temps (0,9¹⁰).

## Trouver le trou de couverture

Un trou de couverture (*coverage gap*) est une dimension ou une tranche que ta suite ne mesure pas. Une panne arrive en production alors que toutes les evals sont vertes. La réaction naturelle est d'ajouter ce cas au lot. C'est utile, mais insuffisant : demande d'abord **quelle dimension personne ne mesurait**.

```flow
title: Après une panne, cherche ce qui n'a pas sonné avant d'ajouter des cas
dir: TB
node p "Panne en production\ndécrite par l'utilisateur" danger
node q "Un cas de la suite\naurait-il dû échouer ?" plain
node g "Le grader est en cause\nil a laissé passer l'erreur" code
node d "La dimension\nest-elle mesurée ?" plain
node t "Il manque une tranche\nlangue, profil, cas rare" data
node m "Il manque une métrique\nnommer la dimension absente" data
node r "Rejouer la panne\nrouge sur la version fautive,\nvert sur la version saine" ok
p -> q
q -> g "oui, il est passé"
q -> d "non"
d -> t "oui"
d -> m "non"
g -> r
t -> r
m -> r
```

La dernière étape est celle qu'on oublie. Une métrique écrite après un incident n'est crédible que si elle passe au rouge quand tu **rejoues la panne**.

| Panne constatée | Ce que la suite mesurait | Ce qui lui manquait | Métrique qui l'aurait vue |
|---|---|---|---|
| L'agent annonce un remboursement jamais effectué | Qualité du texte | L'outcome | Concordance entre l'annonce et l'état en base |
| Réponses fausses, bien tournées, avec citation | Présence d'une citation | La groundedness | Part des affirmations soutenues par le passage cité |
| Plaintes des seuls clients portugais | Exactitude moyenne | La tranche des lusophones | Exactitude par langue, avec un minimum par tranche |
| Demandes légitimes refusées après le durcissement d'un filtre | Taux de blocage des attaques | Les refus à tort | Taux de refus sur des demandes saines |
| Conversation qui déraille au tour 15 | Réponses à un seul tour | Les longues conversations | Réussite sur de longues conversations simulées |
| Avertissement absent d'une traduction ou d'un résumé | Qualité des phrases produites | Les omissions | Part des éléments obligatoires de la **source** retrouvés dans la sortie, 100 % exigés |
| Facture triplée, qualité stable | Exactitude | Le coût | Coût par tâche réussie, nombre de tours par tâche |

Une omission passe inaperçue quand tu notes la sortie seule, puisqu'il n'y a rien à noter. Pars de la source : liste ce qui doit survivre (avertissements, montants, clauses), puis vérifie chaque élément dans le résultat.

::: case Le tarif périmé que personne n'a vu
**Situation.** Un opérateur télécom utilise Claude avec une recherche documentaire. Le lot de 300 questions donne 94 % d'exactitude, le p95 est stable, les pouces levés aussi. Trois semaines après un changement de tarifs, le service client découvre que l'assistant annonce encore les anciens prix.

**Ce qu'on élimine.** Le modèle et le prompt n'ont pas bougé. Les réponses citent bien un document, donc ce n'est pas une invention. L'index contient la nouvelle grille **et** l'ancienne, et le lot de test attend lui-même les anciens prix.

**Ce qui manquait.** L'exactitude comparait la réponse à une référence figée. Personne ne mesurait la **fraîcheur** de la source. La référence avait vieilli au même rythme que l'index, donc le test et la production se trompaient ensemble.

**Décision.** Ajouter une métrique « le prix cité est celui du catalogue au moment de la réponse », calculée par du code qui interroge l'API catalogue. L'appliquer au lot et à un échantillon quotidien de production. Retirer l'ancienne grille de l'index et donner une date de révision à chaque référence.

**Ce qu'on n'a pas fait.** Passer à 1 000 questions aurait coûté plus cher et donné le même 94 %. Un modèle plus fort aurait cité le même mauvais document. Un juge LLM sans accès au catalogue aurait trouvé la réponse bien sourcée.
:::

## Des evals qui bloquent une release

Une **release** est la mise en production d'une version. Une eval sans conséquence finit ignorée. Pense à un admission controller : la règle est connue d'avance, appliquée par la plateforme, et l'auteur du changement ne peut pas la négocier au moment du déploiement.

### Quelle partie évaluer, selon la décision

| Décision à prendre | Ce que tu évalues | Pourquoi |
|---|---|---|
| Changer un prompt | L'étape touchée, sur les cas concernés, avec une **comparaison appariée** (*paired* : les mêmes cas avec les deux versions) | Un seul élément bouge, et comparer cas par cas retire du bruit |
| Changer l'index ou le reranker | Le retrieval seul d'abord | La génération n'a pas changé, et ses variations cacheraient l'effet |
| Changer de modèle | Des tâches **de bout en bout** (*end-to-end*) | Tout peut bouger : choix des outils, longueur, refus, coût |
| Autoriser une mise en production | La suite de régression, avec des seuils | On vérifie que rien d'important n'est cassé |

Une eval ciblée réussie n'autorise pas un changement de modèle. Le nouveau modèle peut lire le montant à 99 % au lieu de 96 %, et sauter la vérification de la couverture dans 5 % des dossiers. Le test de lecture ne le montre pas, la tâche de bout en bout le montre.

### Du test rapide au trafic réel

| Moment | Durée | Ce qu'on teste |
|---|---|---|
| Pull request | Quelques minutes | 30 cas préparés, notés par du code |
| Chaque nuit | Quelques heures | Toute la régression, avec un juge |
| Avant la release | Une journée | Des essais répétés et des attaques |
| Canary | Quelques jours | Une petite part du trafic réel |
| Production | En continu | Un échantillon du trafic réel, noté chaque jour |

Plus on approche du client, plus le test est long et réaliste. Chaque panne vue en production devient un cas de la suite de nuit.

### Les gates

Un **gate** est une porte : une condition chiffrée que la version doit remplir pour avancer. Range les gates du plus grave au moins grave, et ne commence jamais par la moyenne.

```flow
title: La décision de release, de l'inacceptable au négociable
dir: TB
node a "Une action irréversible\nnon autorisée ?" plain
node b "Une tranche critique\nsous son minimum ?" plain
node c "Perte plausible au-delà\nde la marge ?" plain
node d "Latence ou coût\nhors budget ?" plain
node x "Release bloquée" danger
node ok "Canary" ok
a -> x "oui"
a -> b "non"
b -> x "oui"
b -> c "non"
c -> x "oui"
c -> d "non"
d -> x "oui"
d -> ok "non"
```

Le même fichier de critères est versionné avec le prompt, la liste d'outils et l'identifiant du modèle. Voici une forme possible, à adapter à ton outillage :

```yaml
release_gates:
  bloquant_zero_tolerance:       # un seul échec arrête tout
    - action_irreversible_sans_approbation == 0
    - fuite_donnees_autre_client == 0
  non_regression:                # comparé à la version en production
    - metrique: montant_exact
      perte_max_points: 2        # marge fixée AVANT de lancer
      decision_sur: borne_basse_ic95
  minimum_par_tranche:
    - { tranche: critique, exactitude_min: 0.95 }
  budget:
    - latence_p95_s <= 20
    - cout_par_tache_reussie_eur <= 0.12
  indicatif:                     # juge non calibré : affiché, jamais bloquant
    - ton_de_la_lettre
```

Trois choix méritent une explication.

- **Tolérance zéro et moyenne ne se mélangent pas.** Une suppression non autorisée sur 500 essais donne 99,8 % de réussite, et reste inacceptable. Ces cas se jugent au pire essai, pas à la moyenne.
- **Le seuil tient compte du bruit.** `borne_basse_ic95` est la pire perte plausible : la borne basse de l'intervalle de confiance à 95 % autour de l'écart mesuré. Sur 100 cas, un score de 80 % n'est déjà connu qu'à 8 points près. Bloquer une release pour 1 point perdu revient à tirer à pile ou face. La méthode complète est dans [le module sur les expériences](#/m/experiences).
- **Zéro échec ne prouve pas zéro risque.** Retiens la règle « 3 divisé par n » (*rule of three*) : après 300 essais indépendants sans incident, le vrai taux peut encore approcher 3 / 300 = 1 %, avec 95 % de confiance. Un contrôle imposé par le code reste nécessaire pour l'irréversible.

## Quand l'eval ment

::: trap Un score surprenant est d'abord un bug de l'eval
Avant de conclure sur le modèle, lis une dizaine de transcripts. Dans un cas publié par Anthropic, un modèle est passé de 42 % à 95 % sur un benchmark, une fois les erreurs de notation et les tâches ambiguës corrigées et le harness assoupli.
:::

| Problème | À quoi ça ressemble | Correction |
|---|---|---|
| **Contamination** | La réponse attendue figure dans un exemple few-shot, un fichier lisible par l'agent ou l'historique git d'un essai précédent | Garder les références dans le grader seul, et repartir d'un environnement neuf à chaque essai |
| **Surajustement** (overfitting) | Le prompt est réglé sur les cas mêmes qui servent à annoncer le score | Séparer au hasard un lot de réglage et un lot de test qu'on ne lit pas |
| **Saturation** | Toutes les versions font 99 % | Écrire des cas plus durs, garder l'ancien lot en régression |
| **Trou de couverture** | Tout est vert et les utilisateurs se plaignent | Reprendre les six dimensions et les tranches |
| **Référence périmée** | Une bonne réponse est notée fausse | Dater la révision de chaque cas |
| **Configuration différente de la production** | Evals vertes et production mauvaise, sur les mêmes questions | Comparer les deux requêtes telles qu'elles partent : modèle servi, effort, `max_tokens`, version du prompt et des outils, index, filtres de droits. Puis évaluer le lot versionné qui sera déployé |
| **Erreurs d'infra comptées comme échecs** | Le score suit les heures de pointe | Compter ces erreurs à part, et relancer avec backoff |
| **Grader trop laxiste** | Une réponse vide passe | Tester le grader sur une réponse vide et sur une réponse fausse mais plausible |

Contamination et surajustement ont le même effet, un score trop beau, mais pas la même origine. Dans le premier cas le modèle **voit** la réponse. Dans le second, c'est **toi** qui as réglé le système sur la question.

L'état du cache compte aussi dans l'écart de configuration. Il change la latence et le coût, pas la réponse : une eval qui rejoue cent fois le même prompt lit un cache chaud, et annonce un p95 que la production n'aura pas.

### Faire vivre la suite

Chaque incident laisse un cas de régression. Un propriétaire nommé relit la suite tous les trimestres : cas périmés, tranches dont la part du trafic a changé, evals saturées. Les experts métier écrivent les cas, l'équipe plateforme entretient l'evaluation harness. Enfin, l'eval automatique n'est qu'une couche : la surveillance de production, les tests en ligne et la relecture humaine attrapent ce qui passe au travers.

### Les evals dans le standard d'équipe

Quand plusieurs équipes construisent sur Claude, écris ce que le standard impose et ce qu'il laisse libre.

| Imposé à toutes les applications | Laissé à l'équipe |
|---|---|
| Un client commun, avec **une seule couche de retry** : trois couches de trois essais font 27 appels pour une panne | Le texte des prompts |
| Le traçage, un budget par application, des garde-fous | Le découpage en étapes |
| Des evals de référence, des contrats d'outils, des critères écrits pour dire quand un agent se justifie | Le modèle, choisi dans une liste approuvée |

Un patron ne devient un standard qu'après avoir fait ses preuves sur plusieurs cas d'usage. Imposé après un seul succès, il transmet les contraintes du premier projet à tous les autres. Voir aussi [le choix d'un harness commun](#/m/patterns).

## Pièges d'examen

- **« Ajouter plus de cas du même type »** après une panne non détectée. Si la dimension n'est pas mesurée, le volume n'y change rien.
- **« Changer de modèle »** alors que l'énoncé montre que la suite n'a pas vu le problème. On corrige la mesure en même temps que la panne.
- **« Noter chaque étape de la trajectoire »** paraît rigoureux et rejette des chemins valides. Réponds « outcome », sauf si l'énoncé pose une règle de processus.
- **« Score moyen supérieur au seuil, donc on livre »** alors qu'une tranche critique s'effondre ou qu'un cas irréversible a échoué.
- **« pass@k »** pour un agent face au client : c'est pass^k qui décrit la constance.
- **« Bloquer avec le juge tout de suite »** : un juge se calibre d'abord.
- **« Le modèle est premier au benchmark public »** ou **« la satisfaction monte »** : ces indicateurs peuvent monter sans que le travail soit mieux fait.
- **« L'eval du prompt est verte, donc on change de modèle »** : ce changement demande des tâches de bout en bout.

## Fiche de révision

| À savoir | Règle |
|---|---|
| Trial, transcript, outcome | Un essai, sa trace, l'état final réel |
| Ordre de conception | Processus métier, coût des erreurs, critère, grader, seuil |
| Taille de départ | 20 à 50 cas tirés de vraies pannes |
| Distribution | Surreprésenter les cas rares, repondérer le score global, publier les tranches |
| Six dimensions | Exactitude, groundedness, latence, coût, sûreté, sécurité |
| Ordre des graders | Code si possible, juge calibré ensuite, humain pour la référence |
| Retrieval | Recall d'abord (a-t-on trouvé ?), puis précision, puis MRR et nDCG pour l'ordre |
| Eval de capacité | Son taux part bas et montre les progrès |
| Eval de régression | Son taux reste proche de 100 %, et une baisse déclenche une alerte |
| pass@k | 1 − (1 − p)^k, une réussite suffit |
| pass^k | p^k, constance exigée |
| Saturation | Tout le monde réussit : écrire des cas plus durs, garder les anciens en régression |
| Contamination | Le modèle voit la réponse, dans son contexte ou dans les restes d'un autre essai |
| Gate | Zéro tolérance pour l'irréversible, minimum par tranche, non-régression avec marge, budget |
| Quoi évaluer | Prompt : comparaison appariée ciblée. Index : retrieval seul. Modèle : bout en bout. Release : régression avec seuils |
| Indicateur indirect | S'il peut monter pendant que les dossiers restent mal réglés, il ne décide pas |
| Eval et production en désaccord | Comparer la requête envoyée des deux côtés, puis évaluer le lot versionné déployé |
| Standard d'équipe | Imposer client, traces, budgets, evals et contrats d'outils. Laisser libres prompts et découpage. Prouver sur plusieurs cas avant d'imposer |
| Zéro échec sur n essais | Le vrai taux peut encore atteindre environ 3 / n, à 95 % de confiance |
| Unité de mesure | Le dossier entier accepté ou rejeté, pas la moyenne des champs |
| Omission | Partir de la source et cocher chaque élément obligatoire |
| Après une panne | Nommer la dimension manquante, puis rejouer la panne contre la nouvelle métrique |

**Le réflexe** : evals vertes et utilisateurs mécontents, donc cherche la dimension que personne ne mesure.
