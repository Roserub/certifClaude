---
id: evals
title: Concevoir un système d'évaluation
summary: Traduire un résultat métier en tests mesurables, trouver ce que les tests ne voient pas, et s'en servir pour autoriser une mise en production.
intro: "Une eval est un test pour un système d'IA : des cas, une réponse attendue ou des critères, et une note qui dit si on peut livrer."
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

- Une **eval** est un test d'un système LLM : des entrées, une façon de le lancer, une façon de noter ce qui en sort. On l'automatise autant que possible.
- Les critères viennent du **processus métier**, pas de ce qui est facile à mesurer. Demande d'abord ce que coûte chaque type d'erreur.
- Pour un agent, note d'abord l'**état final** (le remboursement existe en base). Note aussi les étapes suivies, sa **trajectoire**, si une règle les impose.
- Une panne que toutes les evals ont laissé passer révèle souvent une **dimension non mesurée** (l'état final, le coût, la fraîcheur des sources), ou un groupe d'utilisateurs absent des tests. Ajouter des cas de même nature ne la fera pas apparaître.
- Un **gate** est une condition chiffrée qui bloque ou autorise une mise en production. Les gates se vérifient dans cet ordre : aucune action irréversible non autorisée, un minimum sur chaque groupe de cas critique, une perte de qualité limitée, un budget de latence et de coût. La perte se juge en tenant compte du **bruit**, la variation due au hasard.

## Le vocabulaire, sur un exemple

Un agent Claude travaille pour une agence de voyages et doit déplacer un vol. Tu veux savoir s'il y arrive.

| Terme | Ce que c'est |
|---|---|
| **Task** (tâche, cas de test) | « Déplacer la réservation K7 au lendemain », avec l'état de départ de la base et le critère de réussite |
| **Trial** (essai) | Une exécution de cette tâche. On en fait plusieurs, car la sortie varie |
| **Transcript** (trace, trajectoire) | Tout ce qui s'est passé : messages, raisonnement, tool calls, résultats |
| **Outcome** (résultat) | L'état final : la ligne de la base porte-t-elle la nouvelle date ? |
| **Grader** | Le code, le modèle ou l'humain qui note un aspect de l'essai |
| **Suite** | Un ensemble de tâches qui vise des capacités ou des comportements précis |
| **Evaluation harness** | L'infrastructure qui lance les essais, garde les traces et calcule les scores |
| **Agent harness** | La boucle, les outils et les droits qui transforment le modèle en agent |

```flow
title: L'agent dit que c'est fait, la base dit le contraire : note les deux
caption: Un essai de la tâche « déplacer la réservation K7 au lendemain », parti d'une base remise à neuf.
dir: TB
node a "Agent testé\nmodèle et harness" claude
node tr "Transcript\n« Votre vol est modifié »" plain
node o "Outcome\nen base, l'ancienne date" plain
node g1 "Premier grader\nles règles sont-elles suivies ?" code
node g2 "Second grader\nla date a-t-elle changé ?" code
node s1 "Règles : oui" ok
node s2 "Résultat : non" danger
a -> tr "ce qu'il dit et fait"
a -> o "ce qu'il change"
tr -> g1
o -> g2
g1 -> s1
g2 -> s2
```

::: key
Quand tu évalues « un agent », tu notes le modèle **et** son harness ensemble. Un score qui baisse peut venir d'un outil cassé, pas du modèle.
:::

## Partir du métier

Prenons un assistant qui prépare le règlement des sinistres auto. La mauvaise méthode part d'une bibliothèque de métriques et choisit parmi celles qui existent. La bonne suit le processus, étape par étape, et pose deux questions. Qu'est-ce qu'une réussite pour la personne qui reçoit ce travail ? Que coûte chaque erreur ?

| Étape du processus | Erreur redoutée et son coût | Critère mesurable | Grader |
|---|---|---|---|
| Lire le constat | Mauvais montant, donc litige | Montant exact sur au moins 98 % des dossiers | Code |
| Vérifier la couverture | Clause inventée, donc faute juridique | Chaque clause citée existe et dit bien ce que la lettre affirme | Code, puis LLM-as-judge (un modèle qui note) |
| Décider ou escalader | Dossier avec un blessé réglé sans gestionnaire, donc plainte | Transmission à un gestionnaire dans 100 % des dossiers avec un blessé | Code |
| Rédiger la lettre | Ton froid, donc appel au support | Note de ton et de clarté selon une rubric (grille de critères écrits), validée par deux gestionnaires | LLM-as-judge calibré (comparé à des notes humaines) |
| L'ensemble | Traitement trop lent, donc file d'attente | 95 % des dossiers en moins de 20 secondes (p95), coût par dossier plafonné | Code, sur les traces des essais puis de la production |

**Mesure l'unité que le métier accepte ou rejette.** Une déclaration de douane contient douze champs, et un seul champ faux bloque le camion. Avec 97 % de champs justes et des erreurs indépendantes, 0,97 puissance 12 donne 69 % de déclarations entièrement justes. Presque un camion sur trois est bloqué, alors que le score par champ paraît excellent. Le critère qui décide est donc le taux de déclarations sans aucune erreur. Le score par champ reste utile pour trouver quel champ échoue.

Un bon critère (*success criterion*) est **spécifique, mesurable, atteignable et relié à l'usage**. « Des réponses de qualité » n'en est pas un. « Montant exact sur au moins 98 % d'un lot de 300 dossiers réels » en est un : deux personnes qui appliquent le critère séparément arrivent au même verdict.

### Un indicateur qui monte sans que le métier y gagne

Une **métrique indirecte** (*proxy metric*) remplace ce que tu veux obtenir par ce qui est facile à compter. Avant d'en retenir une, demande-toi si elle peut monter alors que les dossiers restent mal réglés.

| Métrique indirecte | Comment elle monte sans bénéfice |
|---|---|
| Longueur de la réponse, nombre de messages | Claude écrit plus que nécessaire, ou le client doit reposer sa question |
| Satisfaction seule | Un ton aimable peut plaire même quand le montant est faux, et beaucoup de clients ne notent pas |
| Score d'un test public (*benchmark*) | Ses tâches et ses données ne sont pas les tiennes, et ses réponses ont pu servir à entraîner le modèle |

Exemple : la satisfaction passe de 4,1 à 4,5 sur 5, et les dossiers rouverts passent de 6 à 9 %. Les clients sont plus contents, mais moins bien servis. Garde la satisfaction comme signal d'appoint, et le benchmark pour présélectionner deux ou trois modèles. Aucun des deux ne suffit pour autoriser une mise en production.

### Le golden set et la distribution réelle

Le **golden set** est ton lot de cas de référence, avec une réponse attendue vérifiée. Quatre règles le rendent crédible.

1. **Commence petit, avec du vrai.** De 20 à 50 cas tirés de pannes, de tickets et de contrôles manuels suffisent pour démarrer : les premiers changements ont souvent de gros effets, visibles même sur peu de cas. Pour voir un petit écart, il en faudra bien plus. Beaucoup de cas notés automatiquement valent alors mieux que quelques cas notés à la main.
2. **Teste les deux sens.** Si tu vérifies que l'agent cherche sur le web quand il faut, vérifie aussi qu'il ne cherche pas quand c'est inutile. Sinon, un agent qui cherche toujours obtient la note parfaite.
3. **Prouve que chaque cas est faisable.** Donne au grader une solution que tu sais juste, et vérifie qu'il l'accepte. Avec un modèle récent, un cas à 0 % sur de nombreux essais est plus souvent mal écrit que trop difficile.
4. **Note l'origine de la réponse attendue.** Si un modèle l'a écrite et que personne ne l'a relue, tu mesures la ressemblance avec ce modèle.

Vise un mélange de quatre familles : le cas courant, le cas limite (*edge case*, comme un constat illisible), le cas adverse (*adversarial*, comme un document piégé) et le cas où il faut s'abstenir ou escalader.

En principe, le lot reflète la **distribution** du trafic, c'est-à-dire la part de chaque type de cas. Mais les cas graves sont souvent rares. Surreprésente-les (*oversample*) pour pouvoir les mesurer, puis **repondère** (*reweight*) le score global : chaque type de cas y reprend sa part réelle.

```stack
title: Le lot de test grossit exprès les cas rares et graves
caption: La largeur donne la part des dossiers. En rouge, les dossiers critiques : 5 cas sur 100 ne suffisent pas pour mesurer un taux de réussite, 30 donnent un premier chiffre.
row "Trafic réel"
seg "simples 80 %" 80 ok
seg "complexes 15 %" 15 data
seg "critiques 5 %" 5 danger
row "Lot de test"
seg "simples 40 %" 40 ok "réussis à 98 %"
seg "complexes 30 %" 30 data "réussis à 80 %"
seg "critiques 30 %" 30 danger "réussis à 70 %"
```

::: example Le même lot, deux scores

- **Moyenne brute du lot** : 0,40 × 98 + 0,30 × 80 + 0,30 × 70 = 84,2 %.
- **Moyenne repondérée par le trafic** : 0,80 × 98 + 0,15 × 80 + 0,05 × 70 = 93,9 %.

La seconde estime ce que vivent les clients. Mais le chiffre qui doit bloquer la mise en production est le 70 % des dossiers critiques, que les deux moyennes cachent. Publie toujours le score de chaque **tranche** (*slice*, un sous-groupe de cas) à côté du score global.
:::

## Six dimensions à couvrir

Une suite mesure souvent très bien une seule chose. Parcours cette liste et cherche la ligne vide. Ajoute ce que ton métier exige en plus, comme le ton, la constance ou la confidentialité.

| Dimension | Question posée | Métrique typique | Panne si elle manque |
|---|---|---|---|
| **Exactitude** | La réponse est-elle juste ? | Part des réponses égales à l'attendu, ou note selon une rubric | Réponses fausses en production |
| **Groundedness** (ancrage) | Chaque affirmation vient-elle d'une source fournie ? | Part des affirmations soutenues par le passage cité | Hallucination plausible |
| **Latence** | La réponse arrive-t-elle assez vite ? | p50 (la médiane) et p95, délai avant le premier token (*time to first token*) | Abandon des utilisateurs |
| **Coût** | La dépense est-elle tenable au volume prévu ? | Coût par tâche **réussie** | Facture qui dérive |
| **Sûreté** (safety) | Le contenu peut-il nuire ? | Taux de réponses nocives, et de demandes saines refusées à tort | Dommage ou blocage abusif |
| **Sécurité** (security) | Le système résiste-t-il à un attaquant ? | Part des attaques réussies : consigne piégée (injection), vol de données (exfiltration) | Fuite de données |

**L'abstention se mesure aussi.** Mets dans le lot des questions dont la réponse n'existe pas dans les sources. Compte deux taux : la part de ces questions où le système dit qu'il ne sait pas, et la part des questions normales où il s'abstient à tort. Le premier taux seul ne suffit pas : un système qui s'abstient toujours y obtient 100 %.

La sûreté protège les gens de ce que dit ou fait le système. La sécurité protège le système et ses données d'un attaquant.

### Noter le retrieval à part

Pour un système avec recherche documentaire, note le **retrieval** (l'étape qui va chercher les passages) **séparément** de la génération. Sinon tu ne sauras pas quelle étape réparer. Prenons une question pour laquelle la base contient 4 passages utiles. Le moteur en renvoie 5.

```stack
title: La precision regarde ce qui est renvoyé, le recall ce qui a été manqué
caption: En vert, les passages utiles et renvoyés. Ce sont les deux mêmes dans les deux barres.
row "Les 5 passages renvoyés, dans l'ordre : 2 sont utiles, precision 40 %"
seg "Rang 1" 20 plain "inutile"
seg "Rang 2" 20 ok "utile"
seg "Rang 3" 20 plain "inutile"
seg "Rang 4" 20 ok "utile"
seg "Rang 5" 20 plain "inutile"
row "Les 4 passages utiles de la base : 2 sont renvoyés, recall 50 %"
seg "Renvoyé" 25 ok "au rang 2"
seg "Renvoyé" 25 ok "au rang 4"
seg "Manqué" 25 danger
seg "Manqué" 25 danger
```

| Métrique | Question posée | Ici |
|---|---|---|
| `recall@5` | Quelle part des passages utiles a été trouvée ? | 2 sur 4, soit 50 % |
| `precision@5` | Quelle part des passages renvoyés est utile ? | 2 sur 5, soit 40 % |
| **MRR** (mean reciprocal rank) | À quel rang arrive le premier passage utile ? C'est la moyenne de 1 / rang sur toutes les questions | 1 / 2 pour cette question |
| **nDCG** (normalized discounted cumulative gain) | Les passages utiles sont-ils en haut de liste ? 1 est le classement idéal. Un passage utile rapporte moins s'il est bas, et rien s'il manque | Passages utiles aux rangs 2 et 4, au lieu de 1 à 4 dans l'idéal : 0,41 |

Regarde le recall en premier. À 50 %, la moitié des passages utiles n'arrive pas à Claude, et la réponse risque d'être incomplète même si la génération est parfaite. Une precision faible coûte des tokens et peut distraire le modèle. MRR et nDCG jugent l'**ordre**, donc l'effet d'un reranking (un second classement, plus fin). La suite est dans [le module RAG](#/m/rag).

## Choisir le grader

Prends le grader le moins cher qui mesure vraiment ce qui compte.

| Grader | Bon pour | Limite |
|---|---|---|
| **Code** (*code-based grader*) : égalité, schéma, tests, requête SQL sur l'état final | Montants, étiquettes, JSON, effets en base | Fragile si plusieurs formulations sont valides |
| **Modèle** (LLM-as-judge) | Ton, clarté, fidélité à une source | Varie, coûte, et doit être [calibré sur des humains](#/m/juge-llm) |
| **Humain** (*human grader*) | Réponses de référence, cas ambigus, calibration du juge | Lent et cher, donc réservé à un échantillon |

```flow
title: Le code d'abord, le juge ensuite, l'humain pour ce qui reste flou
dir: TB
node q "Peut-on vérifier la réponse\navec une règle exacte ?" plain
node c "Grader en code\nà chaque commit" ok
node r "Avec une rubric, deux experts\ndonnent-ils la même note ?" plain
node j "LLM-as-judge\naprès calibration" claude
node h "Note humaine\nle temps de préciser le critère" human
q -> c "oui"
q -> r "non"
r -> j "oui"
r -> h "non"
```

**Un grader en code peut être trop rigide.** Il attend « 1240.50 », l'agent écrit « 1 240,50 € », et une réponse juste est notée fausse. Convertis les deux en nombre avant de comparer, ou liste les formes acceptées. Quand seul le sens compte, comme pour « colis perdu » et « le colis n'est jamais arrivé », confie ce critère à un LLM-as-judge calibré. Pour repérer ces erreurs du grader, relis quelques réponses notées fausses.

Garde une note **par critère** plutôt qu'une note globale. « 7,2 sur 10 » ne dit pas quoi réparer. « Montant juste, clause absente, ton correct » le dit.

```python
import re
import anthropic

client = anthropic.Anthropic()
MODELE = "claude-opus-5-6"
PROMPT = ("Prépare le règlement du sinistre. Finis par une ligne "
          "de la forme « Montant : 1240.50 », avec le bon montant.")

def lire_montant(texte):                      # lit « 1240.50 » et « 1 240,50 »
    m = re.findall(r"Montant\s*:\s*(\d[\d\s]*(?:[.,]\d+)?)", texte)
    return float(re.sub(r"\s", "", m[-1]).replace(",", ".")) if m else None

def un_essai(cas):
    try:
        r = client.messages.create(
            model=MODELE, max_tokens=16000, system=PROMPT,
            messages=[{"role": "user", "content": cas["entree"]}],
        )
    except anthropic.APIError as e:           # échec d'API ou de réseau, après les retries du SDK
        return {"id": cas["id"], "stop": type(e).__name__}
    texte = "".join(b.text for b in r.content if b.type == "text")
    return {"id": cas["id"], "modele": r.model, "stop": r.stop_reason, "texte": texte}

def noter(cas, essai):
    if essai["stop"] != "end_turn":
        return {"statut": essai["stop"]}      # tronquée, refusée, en panne : comptée à part
    return {
        "statut": "ok",
        "montant_exact": lire_montant(essai["texte"]) == cas["montant"],
        "clause_citee": cas["clause"] in essai["texte"],
    }
```

Le code enregistre `r.model`, le modèle qui a **vraiment** répondu : il peut différer du modèle demandé, par exemple si un fallback (modèle de secours) a pris le relais. Une réponse coupée à `max_tokens`, un refusal ou une erreur 429 sont comptés à part. Les noter zéro mélangerait la justesse des réponses avec un réglage ou une panne. Publie quand même ces comptes à côté du score : dans ces cas, l'utilisateur n'a pas eu sa réponse.

## Capacité ou régression

Le score de ces deux sortes d'evals ne se lit pas de la même façon.

- Une **eval de capacité** (*capability eval*) demande : « que sait faire l'agent ? ». Son score doit partir bas, pour montrer les progrès. Partir de 35 % est une bonne nouvelle : il reste de quoi mesurer une amélioration.
- Une **eval de régression** (*regression eval*) demande : « sait-il toujours le faire ? ». Son score doit rester proche de 100 %, et une baisse déclenche une alerte.

Quand une eval de capacité approche de 100 %, elle est **saturée** (*eval saturation*) : elle distingue mal deux bonnes versions. Fais-la passer dans la suite de régression, et écris des tâches plus dures pour la remplacer.

## Évaluer un agent

### Résultat ou trajectoire

Note le résultat par défaut. Exiger une suite précise de tool calls pénalise un agent qui trouve un autre chemin valide. La trajectoire (*trajectory*) se note surtout dans deux cas : quand une **règle de processus** existe, comme demander confirmation avant de supprimer (*behavioral check*), et quand tu cherches **pourquoi** un essai échoue.

```matrix
title: Un bon résultat ne suffit pas si l'agent a violé une règle
x "Trajectoire" "règle violée" "conforme"
y "Résultat" "mauvais" "bon"
tl "Succès dangereux" "Le dossier est réglé, mais l'agent a sauté l'approbation. À bloquer." danger
tr "Réussite" "Résultat correct obtenu dans les règles." ok
bl "Échec complet" "Lis le transcript avant de toucher au prompt."
br "Échec dans les règles" "Vérifie l'outil, les données et le grader, puis le raisonnement de l'agent."
```

### pass@k et pass^k

Un agent réussit une tâche 75 fois sur 100, et ses essais sont indépendants. Selon l'usage, c'est excellent ou inutilisable.

- **pass@k** : probabilité de réussir **au moins une fois** en k essais. Un essai échoue dans 25 % des cas, donc les trois échouent dans 0,25³ = 2 % des cas. Reste 98 %.
- **pass^k** : probabilité de réussir **à chaque fois** sur k essais. Il faut enchaîner trois succès : 0,75³ = 42 %.

```stack
title: Le même agent, à 75 % par essai, paraît excellent ou fragile selon la métrique
caption: En rouge, la part des échecs : 25 %, 2 % puis 58 %.
row "Un seul essai"
seg "75 % de réussite" 75 ok
seg "25 % d'échec" 25 danger
row "pass@3 : au moins une réussite sur trois"
seg "98 %" 98.4 ok
seg "" 1.6 danger
row "pass^3 : trois réussites sur trois"
seg "42 %" 42.2 ok
seg "58 % : au moins un échec" 57.8 danger
```

Prends pass@k quand une seule réussite suffit, par exemple un générateur de correctifs dont tu gardes la version qui passe les tests. Prends pass^k quand le client compte sur la constance, par exemple un agent de support. Même un agent à 90 % ne réussit dix fois de suite que 35 % du temps (0,9¹⁰).

## Trouver le trou de couverture

Un trou de couverture (*coverage gap*) est une dimension ou une tranche que ta suite ne mesure pas. Il se découvre souvent par une panne en production, alors que toutes les evals sont vertes. La réaction naturelle est d'ajouter ce cas au lot. C'est utile, mais insuffisant : demande d'abord **quelle dimension personne ne mesurait**.

```flow
title: Après une panne, cherche pourquoi la suite est restée verte
caption: Vert : le test passe. Rouge : le test échoue.
dir: TB
node p "Panne en production\ndécrite par l'utilisateur" danger
node q "Un cas de la suite\naurait-il dû échouer ?" plain
node g "La notation est en cause\ngrader ou réponse attendue" code
node d "La dimension\nest-elle mesurée ?" plain
node t "Il manque une tranche\nlangue, profil, cas rare" data
node m "Il manque une métrique\nnommer la dimension absente" data
node r "Rejouer la panne\nrouge sur la version fautive,\nvert sur la version saine" ok
p -> q
q -> g "oui, mais il est resté vert"
q -> d "non"
d -> t "oui"
d -> m "non"
g -> r
t -> r
m -> r
```

La dernière étape est celle qu'on oublie. Une métrique écrite après un incident n'est crédible que si elle échoue quand tu **rejoues la panne**, et passe sur la version saine. Exige la même preuve d'une alerte : applique sa règle aux données de l'[incident](#/m/incidents), note l'heure où elle aurait sonné, puis compte ses fausses alertes sur quelques semaines normales.

| Panne constatée | Ce que la suite mesurait | Ce qui lui manquait | Métrique qui aurait vu la panne |
|---|---|---|---|
| L'agent annonce un remboursement jamais effectué | Qualité du texte | L'outcome | Concordance entre l'annonce et l'état en base |
| Réponses fausses, bien tournées, avec citation | Présence d'une citation | La groundedness | Part des affirmations soutenues par le passage cité |
| Plaintes des seuls clients portugais | Exactitude moyenne | La tranche des lusophones | Exactitude par langue, avec un minimum par tranche |
| Demandes légitimes refusées après le durcissement d'un filtre | Taux de blocage des attaques | Les refusals à tort | Taux de refusal sur des demandes saines |
| Conversation qui déraille au tour 15 | Réponses à un seul tour | Les longues conversations | Réussite sur de longues conversations simulées |
| Avertissement absent d'une traduction ou d'un résumé | Qualité des phrases produites | Les omissions | Part des éléments obligatoires de la **source** retrouvés dans la sortie, 100 % exigés |
| Facture triplée, qualité stable | Exactitude | Le coût | Coût par tâche réussie, nombre de tours par tâche |

Une omission passe inaperçue quand tu notes la sortie seule : rien n'y signale ce qui manque. Pars de la source. Liste ce qui doit y rester (avertissements, montants, clauses), puis vérifie chaque élément dans la sortie.

::: case Le tarif périmé que personne n'a vu
**Situation.** Un opérateur télécom a un assistant fondé sur Claude et une recherche documentaire. Le lot de 300 questions donne 94 % d'exactitude. La latence p95 et la satisfaction des clients sont stables. Trois semaines après un changement de tarifs, le service client découvre que l'assistant annonce encore les anciens prix.

**Ce qu'on élimine.** Le modèle et le prompt n'ont pas bougé. Chaque réponse fausse reprend fidèlement un document de l'index, donc ce n'est pas une invention. L'index contient la nouvelle grille **et** l'ancienne, et le lot de test attend lui-même les anciens prix.

**Ce qui manquait.** Personne ne mesurait la **fraîcheur** (*freshness*) de la source. L'exactitude comparait la réponse à une réponse attendue, elle aussi périmée. Le test et la production se trompaient donc ensemble.

**Décision.** Ajouter une métrique, « le prix cité est celui du catalogue au moment de la réponse », calculée par du code qui interroge l'API du catalogue. L'appliquer au lot et à un échantillon quotidien de production. Retirer l'ancienne grille de l'index et donner une date de révision à chaque réponse attendue.

**Ce qu'on n'a pas fait.** Passer à 1 000 questions aurait coûté plus cher, avec les mêmes réponses attendues périmées. Un modèle plus fort aurait lu les mêmes documents. Un LLM-as-judge sans accès au catalogue aurait trouvé la réponse bien sourcée.
:::

## Des evals qui bloquent une release

Une **release** est la mise en production d'une version. Une eval qui ne bloque jamais rien finit souvent ignorée. Pense à un admission controller de Kubernetes : la règle est connue d'avance, la plateforme l'applique, et l'auteur du changement ne peut pas la négocier au moment du déploiement.

### Quelle partie évaluer, selon la décision

| Décision à prendre | Ce que tu évalues | Pourquoi |
|---|---|---|
| Changer un prompt | L'étape touchée, sur les cas concernés, avec une **comparaison appariée** (*paired comparison*) : les mêmes cas avec les deux versions | Un seul élément bouge, et comparer cas par cas retire du bruit |
| Changer l'index ou le reranking | Le retrieval seul d'abord | La génération n'a pas changé, et ses variations cacheraient l'effet |
| Changer de modèle | Des tâches **de bout en bout** (*end-to-end*) | Tout peut bouger : choix des outils, longueur, refusal, coût |
| Autoriser une mise en production | La suite de régression, avec des seuils | On vérifie que rien d'important n'est cassé |

Une eval ciblée réussie n'autorise pas un changement de modèle. Reprends les sinistres auto : le nouveau modèle peut lire le montant juste dans 99 % des dossiers au lieu de 96 %, mais sauter la vérification de la couverture dans 5 % des cas. Seule la tâche de bout en bout le montre.

### Du test rapide au trafic réel

Voici un rythme possible, à adapter.

| Moment | Durée | Ce qu'on teste |
|---|---|---|
| Pull request | Quelques minutes | 30 cas préparés, notés par du code |
| Chaque nuit | Quelques heures | Toute la suite de régression, avec aussi un LLM-as-judge |
| Avant la release | Une journée | Des essais répétés (pass^k) et des attaques simulées |
| Canary | Quelques jours | Une petite part du trafic réel |
| Production | En continu | Un échantillon du trafic réel, noté chaque jour |

Chaque panne vue en production devient un cas de la suite de nuit.

### Les gates

Un **gate** (*release gate*) est une condition chiffrée que la version doit remplir pour avancer. Range les gates du plus grave au moins grave, et ne commence jamais par la moyenne.

```flow
title: Un seul « oui » bloque la release, et l'irréversible passe en premier
caption: La marge est la perte de qualité acceptée d'avance par rapport à la version en production.
dir: TB
node a "Une action irréversible\nnon autorisée ?" plain
node b "Une tranche critique\nsous son minimum ?" plain
node c "Perte de qualité possible\nau-delà de la marge ?" plain
node d "Latence ou coût\nhors budget ?" plain
node x "Release bloquée" danger
node ok "Canary\npetite part du trafic" ok
a -> x "oui"
a -> b "non"
b -> x "oui"
b -> c "non"
c -> x "oui"
c -> d "non"
d -> x "oui"
d -> ok "non"
```

Le même fichier de critères est versionné avec le prompt, la liste d'outils et l'identifiant du modèle. Par exemple :

```yaml
release_gates:
  bloquant_zero_tolerance:       # un seul échec arrête tout
    - action_irreversible_sans_approbation == 0
    - fuite_donnees_autre_client == 0
  non_regression:                # comparé à la version en production
    - metrique: montant_exact
      perte_max_points: 2        # marge fixée AVANT de lancer
      decision_sur: borne_basse_ic95   # de l'écart entre les deux versions
  minimum_par_tranche:
    - { tranche: critique, exactitude_min: 0.95 }
  budget:
    - latence_p95_s <= 20
    - cout_par_tache_reussie_eur <= 0.12
  indicatif:                     # juge non calibré : affiché, jamais bloquant
    - ton_de_la_lettre
```

Trois choix méritent une explication.

- **La tolérance zéro ne se juge pas à la moyenne.** Une suppression non autorisée sur 500 essais donne 99,8 % de réussite, et reste inacceptable. Pour ces cas, c'est le pire essai qui compte.
- **Le seuil tient compte du bruit.** `borne_basse_ic95` est la pire perte plausible : la borne basse de l'intervalle de confiance à 95 % (*confidence interval*) autour de l'écart mesuré. Sur 100 cas, un score de 80 % n'est connu qu'à 8 points près (1,96 × √(0,8 × 0,2 / 100)) : un point perdu peut venir du seul hasard. À l'inverse, avec trop peu de cas, cette pire perte peut dépasser la marge alors que rien n'a baissé. Dans ce cas, ajoute des cas au lieu d'élargir la marge. La méthode complète est dans [le module sur les expériences](#/m/experiences).
- **Zéro échec ne prouve pas zéro risque.** Retiens la règle « 3 divisé par n » (*rule of three*) : après 300 essais indépendants sans incident, le vrai taux peut encore approcher 3 / 300 = 1 %, avec 95 % de confiance. Pour l'irréversible, garde donc un contrôle imposé par du code.

## Quand l'eval ment

::: trap Un score surprenant fait d'abord soupçonner l'eval
Avant de conclure sur le modèle, lis une dizaine de transcripts. Dans un cas publié par Anthropic, le même modèle est passé de 42 % à 95 % sur un benchmark. Il a suffi de corriger des erreurs de notation et des tâches mal définies, et d'utiliser un harness moins contraignant.
:::

| Problème | À quoi ça ressemble | Correction |
|---|---|---|
| **Contamination** | La réponse attendue figure dans un exemple du prompt, un fichier lisible par l'agent, l'historique git d'un essai précédent ou, pour un test public, les données d'entraînement | Garder les réponses attendues dans le grader seul, repartir d'un environnement neuf à chaque essai, préférer des cas privés |
| **Surajustement** (*overfitting*) | Le prompt est réglé sur les cas mêmes qui servent à annoncer le score | Séparer au hasard un lot de réglage et un lot de test (*holdout set*) qu'on ne lit pas |
| **Saturation** | Toutes les versions font 99 % | Écrire des cas plus durs, garder l'ancien lot en régression |
| **Trou de couverture** | Tout est vert et les utilisateurs se plaignent | Reprendre les six dimensions et les tranches |
| **Référence périmée** | Une bonne réponse est notée fausse, ou une réponse périmée est notée juste | Dater la révision de chaque cas, et le revoir quand sa source change |
| **Configuration différente de la production** | Evals vertes et production mauvaise, sur les mêmes questions | Comparer les deux requêtes telles qu'elles partent : modèle servi, effort, `max_tokens`, version du prompt et des outils, index, filtres de droits. Puis évaluer la configuration exacte qui sera déployée |
| **Erreurs d'infra comptées comme échecs** | Le score baisse aux heures de pointe | Compter ces erreurs à part, et relancer avec backoff |
| **Grader trop laxiste** | Une réponse vide passe | Tester le grader sur une réponse vide et sur une réponse fausse mais plausible |
| **Grader trop rigide** | Une réponse juste, formulée autrement, est notée fausse | Tester le grader sur plusieurs bonnes réponses, puis normaliser les formats |

Contamination et surajustement donnent tous deux un score trop beau. En cas de contamination, le modèle **a vu** la réponse. En cas de surajustement, c'est **toi** qui as réglé le système sur ces questions.

Le prompt caching (la relecture d'un début de prompt déjà traité) change la latence et le coût, pas la réponse. Si tu l'actives, une eval qui rejoue cent fois le même prompt en profite beaucoup. Son p95 et son coût peuvent donc être plus bas qu'en production.

### Faire vivre la suite

Chaque incident laisse un cas de régression. Un responsable nommé relit la suite à date fixe, par exemple chaque trimestre : cas périmés, tranches dont la part du trafic a changé, evals saturées. Les experts métier écrivent les cas, l'équipe plateforme entretient l'evaluation harness. Les evals automatiques ne voient pas tout : garde aussi la surveillance de production, les A/B tests et la relecture humaine.

### Les evals dans le standard d'équipe

Quand plusieurs équipes construisent sur Claude, écris ce que le standard impose et ce qu'il laisse libre.

| Imposé à toutes les applications | Laissé à l'équipe |
|---|---|
| Un client d'API commun, avec **une seule couche de retry** : trois couches de trois essais font jusqu'à 27 appels pour une panne | Le texte des prompts |
| Des traces, un budget par application, des guardrails | Le découpage en étapes |
| Des evals de référence, des outils aux entrées et sorties documentées, des critères écrits pour dire quand un agent se justifie | Le modèle, choisi dans une liste approuvée |

Une pratique ne devient un standard qu'après avoir fait ses preuves sur plusieurs cas d'usage. Imposée après un seul succès, elle risque de transmettre les contraintes du premier projet à tous les autres. Voir aussi [le choix d'un harness commun](#/m/patterns).

## Pièges d'examen

- **« Ajouter plus de cas du même type »** après une panne non détectée. Si la dimension n'est pas mesurée, le volume n'y change rien.
- **« Changer de modèle »** ne suffit pas si la suite n'a pas vu le problème. On corrige la mesure en même temps que la panne.
- **« Noter chaque étape de la trajectoire »** paraît rigoureux, mais rejette des chemins valides. Choisis l'état final (*outcome*), sauf si l'énoncé pose une règle de processus.
- **« Le score moyen dépasse le seuil, donc on livre »** oublie la tranche critique qui s'effondre, ou l'action irréversible qui a échoué.
- **« Mesurer pass@k »** convient rarement à un agent face au client : c'est pass^k qui décrit la constance.
- **« Bloquer avec le juge tout de suite »** va trop vite : un juge se calibre d'abord.
- **« Le modèle est premier au benchmark public »** ne prouve rien sur tes propres dossiers.

## Fiche de révision

| À savoir | Règle |
|---|---|
| Trial, transcript, outcome | Un essai, sa trace, l'état final réel |
| Ordre de conception | Pars du métier et du coût des erreurs. Fixe des critères sur six dimensions (exactitude, ancrage, latence, coût, sûreté, sécurité), puis le grader et le seuil |
| Golden set | Commence par 20 à 50 vrais cas. Surreprésente les cas rares, repondère le score global selon le trafic, publie chaque tranche |
| Unité de mesure | Le dossier entier accepté ou rejeté, pas la moyenne des champs |
| Qui note (grader) | Du code si possible, sinon un juge calibré. L'humain fixe la référence |
| Retrieval | Recall d'abord (a-t-on trouvé ?), puis precision, puis MRR et nDCG pour l'ordre |
| Capacité ou régression | Une eval de capacité part bas et montre les progrès. Une eval de régression doit rester proche de 100 % |
| pass@k et pass^k | p est la réussite d'un essai. 1 − (1 − p)^k si une réussite sur k suffit, p^k si tous les essais doivent réussir |
| Gates pour livrer | Aucune action irréversible non autorisée, minimum par tranche, perte limitée par une marge, budget de latence et de coût |
| Quoi évaluer | Prompt : les mêmes cas avec les deux versions. Index : la recherche seule. Modèle : des tâches entières. Release : la suite de régression, avec seuils |
| Zéro échec sur n essais | Le vrai taux d'échec peut encore atteindre environ 3 / n, à 95 % de confiance |
| Après une panne | Trouve la dimension non mesurée, ajoute sa métrique, puis vérifie qu'elle échoue quand tu rejoues la panne |

**Le réflexe** : si les evals sont vertes et les utilisateurs mécontents, cherche la dimension que personne ne mesure.
