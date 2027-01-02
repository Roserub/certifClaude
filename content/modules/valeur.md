---
id: valeur
title: "Choisir par la valeur"
summary: Nommer le pilier de valeur que le décideur achète, écarter ce qui dépasse le plafond de coût ou de SLA, puis retenir l'option dont le résultat mesuré est le meilleur.
intro: "Plusieurs options tiennent debout. Une seule rapporte le plus à celui qui paie, sans dépasser ses limites."
minutes: 45
objectives: [A1.5]
sources:
  - title: Building effective agents (Anthropic)
    url: https://www.anthropic.com/engineering/building-effective-agents
  - title: Effort (Claude Docs)
    url: https://platform.claude.com/docs/en/build-with-claude/effort
  - title: Batch processing (Claude Docs)
    url: https://platform.claude.com/docs/en/build-with-claude/batch-processing
  - title: Claude Managed Agents overview (Claude Docs)
    url: https://platform.claude.com/docs/en/managed-agents/overview
---

## En une minute

- Une architecture se choisit pour un **résultat métier mesurable** (*measurable business outcome*) : un chiffre que l'entreprise suit déjà, avec sa valeur d'avant.
- L'examen nomme cinq **piliers de valeur** (*value pillars*) : *efficiency*, *transformation*, *productivity*, *solution cost* et *performance SLAs*. La phrase du décideur dit lequel il achète.
- Un **plafond** (*ceiling*) de coût ou de SLA élimine des options. Le pilier du décideur classe celles qui restent. On ne mélange pas les deux dans une même note.
- Entre des propositions concurrentes, suis quatre étapes : retire ce qui dépasse le plafond, garde le pilier annoncé, compare le résultat mesuré, puis nomme ce que tu abandonnes.
- La proposition la plus impressionnante perd si elle sert un autre pilier, ou si personne n'a mesuré son bénéfice.
- Quand la meilleure option est la plus petite, dis-le avec un chiffre, et écris la condition qui rouvrira la décision.

## Les cinq piliers de valeur

Une architecture n'est pas bonne dans l'absolu : elle l'est pour un résultat. Avant de comparer des options, nomme donc ce que l'entreprise achète. Le guide de l'examen range ces résultats en cinq piliers de valeur (*value pillars*). Ce cours les appelle aussi des leviers.

Deux mots reviennent dans tout le module. Un **SLA** (*service level agreement*) est une promesse chiffrée faite au client, par exemple un délai de réponse. Le **p95** est le délai sous lequel passent 95 % des réponses.

| Pilier | Ce qu'il mesure | Ce que dit le décideur | La preuve à apporter |
|---|---|---|---|
| **Efficiency** (efficacité) | Le même résultat avec moins de moyens : coût par dossier, temps de traitement | « Réduire le coût par dossier », « faire autant avec moins » | Le coût par dossier avant et après, à volume égal, et une dépense qui baisse vraiment |
| **Productivity** (productivité) | Plus de résultat par personne : dossiers par personne et par jour | « Traiter plus sans recruter », « résorber le retard » | Le volume traité par la même équipe, avant et après, à qualité égale |
| **Transformation** | Ce qui était impossible avant : couverture, revenu nouveau, délai d'un autre ordre | « Offrir ce que personne ne fait », « tout relire, pas un échantillon » | Un résultat qui n'existait pas, mesuré sur un pilote avant d'être promis |
| **Solution cost** (coût de la solution) | Ce que la solution coûte à construire, à faire tourner et à maintenir, sur un an ou trois | « Le budget de fonctionnement est gelé », « combien par mois ? » | Le coût complet, maintenance et évaluations comprises, comparé au plafond |
| **Performance SLAs** (SLA de performance) | Le délai et la disponibilité promis : p95, part des réponses dans le délai | « Des pénalités en cas de retard », « le client n'attend pas » | Le p95 mesuré à la charge de pointe, comparé au seuil du contrat |

Dans un énoncé, les trois premiers piliers sont le plus souvent le résultat à maximiser. Les deux derniers arrivent le plus souvent comme un **plafond** (*ceiling*) : un coût ou un délai à ne pas dépasser. Ce n'est pas une règle. Si le décideur dit « le budget est gelé, prends le moins cher qui marche », le coût de la solution devient son pilier.

Le pilier oriente aussi l'architecture. L'efficacité favorise un workflow, un petit modèle, ou le traitement par lots, facturé moitié prix quand la réponse peut attendre. La productivité favorise un assistant, où la personne garde la main. La transformation demande souvent un agent, avec un budget et le droit à l'erreur au début. Le coût de la solution favorise le montage qui a le moins de composants. Un SLA serré favorise peu de tours, le streaming et un fallback prévu.

### Efficacité, productivité, transformation : ne les confonds pas

L'efficacité garde le même volume et baisse la dépense. La productivité garde la même équipe et augmente le volume. Le même projet se défend donc de deux façons.

::: example Un dossier passe de 30 à 20 minutes, pour 12 000 dossiers par an
**À la finance**, tu montres de l'efficacité : 10 minutes × 12 000 dossiers font 2 000 heures libérées, soit 80 000 € à 40 € de l'heure. L'argument ne tient que si la dépense baisse vraiment.

**Au métier**, tu montres de la productivité : la même équipe peut traiter 18 000 dossiers et résorber son retard. L'argument ne tient que s'il y a des dossiers en attente.
:::

La transformation se reconnaît à ce qu'elle ne compare pas deux vitesses. Relire 2 % des contrats deux fois plus vite, c'est de l'efficacité. Relire 100 % des contrats, ce que personne ne faisait, c'est de la transformation. Le second projet peut coûter dix fois plus cher et rester le meilleur choix, si c'est ce résultat que l'entreprise achète.

### Trouver le pilier du décideur

Un projet touche souvent plusieurs piliers. Celui qui compte est celui de la personne qui décide et qui paie, le sponsor. Cherche sa phrase dans l'énoncé, et compare-la à la troisième colonne du tableau. Une priorité écrite (« notre priorité cette année est… ») passe avant une priorité que tu devines. Quand deux personnes parlent, retiens celle qui tient le budget.

La règle : le pilier du décideur choisit la métrique. Les autres piliers deviennent des contraintes à respecter, ou des bénéfices en plus, qui ne décident pas.

## D'un bénéfice vague à un résultat mesurable

« L'assistant fera gagner du temps aux équipes » ne se prouve pas, donc ne se défend pas. Un résultat mesurable tient en quatre éléments, écrits avant de construire.

| Élément | La question | Exemple |
|---|---|---|
| **Baseline** (la valeur d'avant) | Combien aujourd'hui, et mesuré comment ? | 12 minutes par dossier, moyenne de mars sur 2 000 dossiers |
| **Indicateur et cible** | Quel chiffre doit bouger, et jusqu'où ? | Le temps moyen de traitement, à 8 minutes |
| **Qui mesure** | Quelle source, tenue par qui ? | Le contrôle de gestion, dans l'outil de suivi des dossiers |
| **Quand** | À quelle date lit-on le chiffre ? | Trois mois après la mise en service |

La phrase vague devient : « Le temps moyen de traitement passe de 12 à 8 minutes, mesuré par le contrôle de gestion dans l'outil de suivi, trois mois après la mise en service. » Chacun peut maintenant dire si c'est vrai.

Trois vérifications évitent un faux résultat :

- **Pas de gain sans baseline.** Si personne n'a mesuré l'avant, la première étape du projet est de le mesurer. Une estimation faite après coup ne convainc pas.
- **Un résultat, pas une activité.** « 4 000 conversations par mois » compte l'usage de l'outil. Le résultat est ce que compte le pilier du décideur : un coût, un volume traité, un délai tenu.
- **Un indicateur de contrôle.** Le temps par dossier baisse facilement si la qualité baisse avec lui. Ajoute le chiffre qui ne doit pas bouger, par exemple le taux d'erreur de remboursement.

Celui qui mesure ne doit pas être celui qui construit. L'équipe du projet serait juge et partie.

::: trap « Les utilisateurs sont très satisfaits »
Un score de satisfaction n'est un résultat métier que si le décideur achète la satisfaction. S'il achète un coût par dossier, ce score reste un bénéfice en plus.
:::

## Filtrer, puis maximiser


Une **contrainte** (*constraint*) élimine : résidence des données, plafond de coût, délai promis. Un **objectif** (*objective*) classe ce qui reste. Ne mélange pas les deux dans une note pondérée : une option qui viole le SLA pourrait gagner grâce à son prix.

Sur un système qui existe déjà, compare d'abord chaque exigence à la mesure actuelle, puis dépense sur celle qui manque.

| Exigence | Demandé | Mesuré | Verdict |
|---|---|---|---|
| Délai (p95) | 3 s | 1 s | tenue avec marge |
| Disponibilité | 99,5 % | 99,6 % | tenue de justesse : n'y touche pas |
| Exactitude | 92 % | 86 % | **manquée** : le budget va ici |

Descendre le délai de 1 à 0,6 seconde ne crée aucune valeur, puisque 3 suffisent. La marge de 2 secondes, en revanche, peut s'échanger contre de l'exactitude : avec un effort plus élevé, Claude répond en général plus lentement et peut gagner les points qui manquent. L'eval le confirme ou non.

::: example Quatre architectures pour 30 000 demandes par mois
Plafond : 0,50 € par demande. SLA : p95 sous 10 secondes. Une demande résolue évite 3,50 € de traitement humain.

| Option | Coût | Réussite | p95 | Valeur nette par demande | Verdict |
|---|---|---|---|---|---|
| Appel simple, petit modèle | 0,02 € | 62 % | 2 s | 2,15 € | possible |
| Workflow avec recherche | 0,09 € | 81 % | 6 s | **2,75 €** | **retenu** |
| Agent | 0,30 € | 88 % | 19 s | 2,78 € | hors SLA |
| Multi-agent | 1,10 € | 90 % | 45 s | 2,05 € | hors SLA et hors plafond |

Valeur nette = réussite × 3,50 € − coût.
:::

```flow
title: Les contraintes éliminent, la valeur nette classe ce qui reste
caption: L'agent a la plus haute valeur nette. Mais son p95 est de 19 secondes, et le SLA, la promesse faite au client, en exige moins de 10 : l'agent est éliminé avant le classement.
dir: TB
node o "Quatre options" plain
node c1 "Coût sous 0,50 € ?" code
node x1 "Multi-agent éliminé\ncoût : 1,10 €\nvaleur nette : 2,05 €" danger
node c2 "p95 sous 10 s ?" code
node x2 "Agent éliminé\np95 : 19 s\nvaleur nette : 2,78 €" danger
node v "Comparer la valeur nette\nappel simple : 2,15 €\nworkflow : 2,75 €" plain
node w "Workflow retenu" ok
o -> c1
c1 -> x1 "non"
c1 -> c2 "oui"
c2 -> x2 "non"
c2 -> v "oui"
v -> w "le maximum"
```

**L'option la moins chère par succès n'est pas toujours la meilleure.** Une tâche réussie revient à 0,03 € avec l'appel simple, contre 0,11 € avec le workflow. Mais l'appel simple laisse 38 % des demandes à une personne. Le **coût par tâche réussie** (*cost per successful task*) compare bien deux options qui réussissent autant. Sinon, ajoute le prix des échecs, ou raisonne en valeur nette.

```stack
title: L'option la moins chère par appel est presque la plus chère une fois les échecs repris
caption: Coût moyen d'une demande. En turquoise, à gauche, le coût du système. En rouge, la reprise des échecs par une personne, à 3,50 € chacun.
row "Appel simple : 0,02 € + 1,33 € = 1,35 €"
seg "système" 2 code "0,02 €"
seg "échecs" 133 danger "1,33 €"
seg "" 10 plain
row "Workflow : 0,09 € + 0,67 € = 0,76 €"
seg "système" 9 code "0,09 €"
seg "échecs" 67 danger "0,67 €"
seg "" 69 plain
row "Agent : 0,30 € + 0,42 € = 0,72 €"
seg "système" 30 code "0,30 €"
seg "échecs" 42 danger "0,42 €"
seg "" 73 plain
row "Multi-agent : 1,10 € + 0,35 € = 1,45 €"
seg "système" 110 code "1,10 €"
seg "échecs" 35 danger "0,35 €"
```

**L'option la plus performante n'est pas toujours la meilleure.** Le multi-agent gagne deux points de réussite pour 0,80 € de plus que l'agent. Or deux points ne valent que 0,07 € (2 % × 3,50 €).

**Une contrainte a un prix, et il se chiffre.** Le SLA de 10 secondes écarte l'agent, qui aurait rapporté 0,035 € de plus par demande (avant arrondi), soit environ 1 000 € par mois. Écris ce chiffre dans l'[ADR](#/m/adr) : si le SLA s'assouplit un jour, on saura qu'il faut revoir la décision. Une option hybride existe aussi : le workflow répond en 6 secondes, et l'agent reprend les échecs en différé.

**La date fait partie de la contrainte.** Une architecture prête en octobre vaut zéro pour un objectif d'été. Compte la valeur produite **avant l'échéance** : part des demandes couvertes × part du volume qui arrive après la mise en service. Une option qui couvre 80 % des demandes, mais prête quand la moitié du volume est passée, n'en traite que 40 %. Une option à 55 %, prête dès le début, fait mieux. Souvent, on livre donc d'abord un périmètre étroit, puis on l'étend.

```matrix
title: La valeur justifie une architecture chère, le volume oblige à réduire le coût
x "Volume" "faible" "fort"
y "Valeur par tâche réussie" "faible" "forte"
tl "Agent suivi de près" "Une personne relit. Le coût en tokens est négligeable devant l'enjeu." claude
tr "Investir pour de bon" "Evals, architecture hybride, supervision." ok
bl "Ne pas construire" "L'application Claude, utilisée librement, suffit." plain
br "Réduire le coût" "Petit modèle, cache, traitement par lots, workflow." code
```

## Départager des propositions concurrentes

Une question d'examen présente souvent plusieurs fonctions à financer, toutes séduisantes, et une phrase du sponsor. Le raisonnement suit toujours le même ordre.

```flow
title: Quatre étapes, dans cet ordre, pour départager des propositions
caption: Le plafond passe avant le pilier, et le pilier avant le calcul. La dernière étape s'écrit : elle dit ce qu'on abandonne.
dir: TB
node a "Les propositions" plain
node b "1. Dépasse-t-elle le plafond\nde coût ou de SLA ?" code
node x "Éliminée,\nquelle que soit sa valeur" danger
node c "2. Le pilier annoncé\npar le sponsor donne l'indicateur" human
node d "3. Comparer le résultat mesuré\nsur cet indicateur" plain
node e "4. Nommer le compromis accepté" ok
a -> b
b -> x "oui"
b -> c "non"
c -> d
d -> e "la meilleure"
```

Quand deux propositions servent le même pilier, compare la valeur du gain : volume × points gagnés × valeur d'une réussite. Gagner quatre points de réussite sur 20 000 factures par mois, à 2 € la réussite, rapporte 1 600 €. Les mêmes quatre points sur 1 500 litiges, à 90 € la réussite, rapportent 5 400 €. Le plus gros volume ne suffit donc pas à choisir.

Quand elles servent des piliers différents, le cas suivant montre la méthode.

::: case Quatre propositions pour une mutuelle
**Situation.** Une mutuelle traite 40 000 demandes de remboursement par mois. Un dossier prend 12 minutes à un gestionnaire, soit 4,00 € à 20 € de l'heure. La directrice des opérations finance le projet. Elle écrit : « Notre coût par dossier doit passer sous 3,20 € cette année. La solution ne doit pas coûter plus de 15 000 € par mois. » Quatre équipes proposent chacune une fonction.

| Proposition | Pilier servi | Résultat annoncé | Coût par mois |
|---|---|---|---|
| **A.** Lire les pièces jointes et préremplir le dossier | Efficiency | 8 minutes par dossier au lieu de 12, mesuré sur 500 anciens dossiers | 9 000 € |
| **B.** Un assistant qui rédige les réponses aux adhérents | Productivity | 25 dossiers par gestionnaire et par jour, au lieu de 20 | 7 000 € |
| **C.** Un conseiller santé ouvert aux adhérents jour et nuit | Transformation | Un service que personne ne propose, 8 000 conversations par mois espérées | 14 000 € |
| **D.** Un agent qui règle le dossier pendant l'appel | Performance SLAs | Une réponse en 2 minutes, au lieu de 5 jours | 38 000 € |

**1. Le plafond.** D coûte 38 000 € par mois, pour 15 000 € permis. Elle est éliminée, quelle que soit sa valeur. A et B ensemble coûteraient 16 000 € : il faut choisir l'une des deux.

**2. Le pilier annoncé.** La directrice achète de l'efficacité, et elle a donné l'indicateur : le coût par dossier. Chaque proposition restante se juge sur ce chiffre, pas sur celui que son équipe met en avant.

**3. Le résultat mesuré.** Le coût par dossier additionne le temps du gestionnaire et la part du coût mensuel.

| Proposition | Temps du gestionnaire | Part de la solution | Coût par dossier |
|---|---|---|---|
| Aujourd'hui | 12 min, soit 4,00 € | 0 € | 4,00 € |
| **A** | 8 min, soit 2,67 € | 9 000 € ÷ 40 000 = 0,23 € | **2,89 €** |
| **B** | 9,6 min, soit 3,20 € | 7 000 € ÷ 40 000 = 0,18 € | 3,38 € |
| **C** | 12 min, soit 4,00 € | 14 000 € ÷ 40 000 = 0,35 € | 4,35 € |

A est la seule qui passe sous 3,20 €. B améliore le chiffre, mais pas assez. C l'aggrave.

**4. Le compromis accepté.** « Nous retenons A : 2,89 € par dossier, soit environ 44 000 € de moins par mois si les heures libérées réduisent bien la dépense. Nous renonçons au conseiller santé et à la réponse en 2 minutes : l'adhérent attend toujours 5 jours. »

**Ce qu'on n'a pas fait.** On n'a pas additionné les piliers dans une note sur 20 : D aurait pu gagner grâce à son délai, alors que le budget l'interdit.
:::

::: trap La proposition la plus impressionnante sert un autre pilier
C fait la meilleure démonstration, et elle entre sous le plafond. Mais elle ne traite aucun dossier : avec elle, le coût par dossier monte de 4,00 à 4,35 €. Son bénéfice se compte dans une unité que ce sponsor n'a pas demandée, et ses 8 000 conversations sont espérées, pas mesurées. Elle peut devenir un bon projet pour un autre sponsor, avec son budget et son indicateur.
:::

## Un ROI qui résiste aux questions

Le ROI (*return on investment*, retour sur investissement) vaut (gain − coût) ÷ coût. Reprenons le workflow retenu : 30 000 demandes par mois, 81 % de réussite, 0,09 € par demande. Voici deux façons d'en présenter le ROI.

| Ligne, première année | Dossier optimiste | Dossier défendable |
|---|---|---|
| Demandes résolues, à 3,50 € chacune | 30 000 × 81 % × 12 | 30 000 × 81 % × 12 |
| Adoption moyenne sur l'année | 100 % | 60 % |
| Temps libéré vraiment réutilisé | 100 % | 50 % |
| **Gain** | **1 020 600 €** | **306 180 €** |
| Construction | 180 000 € | 180 000 € |
| Appels et infrastructure | 32 400 € | 19 440 € |
| Maintenance et évaluations | oubliées | 72 000 € |
| **Coût** | **212 400 €** | **271 440 €** |
| **ROI** | **380 %** | **13 %** |

```stack
title: Le gain annoncé fond de plus des deux tiers avant qu'on ait compté le coût
caption: Première année, en milliers d'euros (k€). Il reste 35 k€ de marge, au lieu des 808 k€ annoncés.
row "Gain annoncé : 1 021 k€"
seg "si tous l'utilisent et si chaque minute rapporte" 1021 ok
row "Avec 60 % d'adoption : 612 k€"
seg "gain" 612 ok
seg "pas encore adopté" 409 plain
row "Et avec la moitié du temps réutilisée : 306 k€"
seg "gain" 306 ok
seg "temps libéré, non réutilisé" 306 danger
seg "pas encore adopté" 409 plain
row "Coût, maintenance comprise : 271 k€"
seg "coût" 271 data
seg "" 750 plain
```

Le second dossier reste bon, car la construction ne se paie qu'une fois et l'adoption peut encore monter. Trois corrections font la différence :

- **L'adoption** monte peu à peu. Ne suppose pas que tous utilisent l'outil dès le premier mois.
- **Le temps libéré** ne devient de l'argent que s'il sert à autre chose. Dix minutes gagnées par personne se perdent dans la journée. Un poste non remplacé ou un dossier de plus par jour se mesurent.
- **La maintenance** a un coût : évaluations, mises à jour des documents, migrations de modèle, supervision.

Finis par une **analyse de sensibilité** (*sensitivity analysis*) : quelle hypothèse, si elle est fausse, renverse la décision ? Ici, il y en a deux : le gain ne couvre plus le coût si l'adoption tombe sous 53 %, ou le temps réutilisé sous 44 %. La bonne suite est donc un pilote qui mesure l'adoption et le temps réutilisé, pas un comparatif de modèles. Pour la répartition du travail avec les humains, voir [le module délégation](#/m/delegation).

## Quand la meilleure option est la plus petite

Le workflow plutôt que l'agent, la proposition A plutôt que la D, un pilote plutôt qu'un déploiement : l'option retenue est souvent la plus modeste. Ce choix se défend, à deux conditions : il est réversible, et il dit ce qui le ferait changer.

### Pilote ou grand projet

À valeur comparable, prends l'option que tu peux retirer. C'est la **réversibilité** (*reversibility*) : une erreur se corrige sur un petit périmètre, et se subit à l'échelle de l'entreprise. Une transformation large, dont personne n'a mesuré le bénéfice, n'est donc pas la bonne réponse, même si sa valeur annoncée est la plus haute.

Un **pilote** (*pilot*) fixe six choses par écrit avant de commencer. Ici, le seuil de succès vient des 53 % d'adoption calculés plus haut :

| À écrire avant | Exemple |
|---|---|
| Population et durée | 200 salariés, 8 semaines |
| Budget | 25 000 € |
| Mesure | La part des salariés qui s'en servent chaque semaine, et l'usage du temps gagné |
| Seuil de succès | 55 % à la semaine 8 : on étend |
| **Critère d'arrêt** (*stopping criterion*) | Moins de 30 % à la semaine 5 : on arrête |

::: trap Le pilote qui ne finit jamais
Sans critère d'arrêt écrit, un pilote moyen continue par habitude. Personne ne décide de l'étendre, et personne n'ose l'arrêter.
:::

### La condition qui rouvre la décision

Mal annoncé, un petit choix passe pour un manque d'ambition, et la grande option revient à chaque comité. Annonce-le en trois phrases. L'exemple reprend les quatre architectures, où le workflow a été retenu contre l'agent.

| La phrase | Exemple |
|---|---|
| Ce qu'on retient, avec son chiffre | « Le workflow : 2,75 € de valeur nette par demande, sous le plafond et sous le SLA. » |
| Ce qu'on abandonne, avec son prix | « L'agent rapporterait environ 1 000 € de plus par mois, mais il répond en 19 secondes, pour 10 promises. » |
| La condition qui rouvre la décision | « Nous reprenons le dossier si le SLA passe à 20 secondes, ou si l'agent tient 10 secondes au p95 dans l'eval. » |

Une bonne condition porte sur le fait qui a éliminé la grande option. Elle a un seuil, une personne qui le surveille et une date de relecture. Trois faits peuvent la déclencher :

- **Le plafond bouge** : le budget augmente, ou le SLA s'assouplit.
- **La mesure bouge** : la grande option devient plus rapide ou moins chère, ou le volume grandit assez pour la payer.
- **La preuve arrive** : le pilote atteint son seuil de succès.

« Plus tard, quand on sera prêts » n'est pas une condition : personne ne peut dire si elle est remplie. Écris la vraie dans l'[ADR](#/m/adr), le document qui garde la décision et ses raisons.

## Cas complet : concevoir de bout en bout

Voici un cas inventé mais réaliste, du premier e-mail à la décision signée. Il réunit ce module et le précédent, [ce qui casse en premier](#/m/architecture-valeur). À chaque étape, **décide avant d'ouvrir la réponse**.

Raclette Palace est un hôtel cinq étoiles, et des entreprises y réservent des séminaires. Il reçoit 300 demandes de groupe par jour, par e-mail. Aujourd'hui, une personne lit la demande, vérifie les chambres et les allergies, calcule un devis et l'envoie. Virginie, la directrice, veut que l'assistant s'en charge.

| Ce que dit Virginie | Ce que cela veut dire |
|---|---|
| « Un groupe qui attend va voir ailleurs » | Une réponse en moins de 2 minutes, pour 95 % des demandes |
| « Le lundi matin, c'est la folie » | 60 demandes entre 9 h et 10 h |
| « Un devis envoyé nous engage » | Un devis faux au-dessus de 5 000 € coûte vraiment de l'argent |
| « Il ne faut pas que ça coûte plus que ça rapporte » | Une demande bien traitée évite 6 € de travail humain |

Virginie achète de l'efficacité : le travail évité, moins le coût. Les deux minutes sont son plafond de SLA.

**Étape 1. Que confier à Claude ?** La tâche a quatre gestes : lire l'e-mail, vérifier les chambres, calculer le prix, envoyer le devis.

::: deep Voir la réponse
Claude lit l'e-mail, écrit librement par un humain : c'est son métier. Le code vérifie les chambres et calcule le prix, car il y a une seule bonne réponse et une règle pour la trouver. L'envoi dépend du montant : jusqu'à 5 000 €, le devis part seul ; au-dessus, une personne relit, parce que l'hôtel est engagé.
:::

**Étape 2. Quelle architecture ?** L'équipe a essayé quatre montages sur 200 anciennes demandes.

| Montage | Coût par demande | Demandes bien traitées | 95 % des réponses en moins de |
|---|---|---|---|
| Un appel simple | 0,02 € | 55 % | 6 s |
| Un workflow : trier, extraire, calculer, rédiger | 0,09 € | 88 % | 25 s |
| Un agent libre de ses gestes | 0,35 € | 91 % | 3 min |
| Trois agents qui se répartissent le travail | 0,90 € | 92 % | 4 min |

::: deep Voir la réponse
**On filtre d'abord.** Deux minutes au plus : l'agent libre et les trois agents sont éliminés, malgré leur meilleur score.

**On compare ensuite la valeur nette**, c'est-à-dire 6 € multipliés par la part réussie, moins le coût. L'appel simple rapporte 3,28 € par demande. Le workflow en rapporte 5,19 €. Même sans la limite de deux minutes, l'agent libre n'aurait rapporté que 5,11 € : trois points de mieux ne paient pas un coût quatre fois plus élevé.

Les étapes sont connues d'avance, et toujours dans le même ordre. C'est le signe d'un workflow, pas d'un agent.

**On dit ce qu'on abandonne.** « Nous retenons le workflow. Nous renonçons à trois points de réussite. Nous reprenons le dossier si un agent répond en moins de deux minutes sans coûter plus de 0,27 €. »
:::

**Étape 3. Où le faire tourner ?** L'hôtel a déjà un serveur, où tournent les réservations. Aucune demande ne dure plus d'une minute, et Claude n'a ni fichier à manipuler, ni programme à lancer.

::: deep Voir la réponse
Le code de l'hôtel appelle la Messages API. Managed Agents, où Anthropic héberge l'agent, apporterait des sessions longues et une sandbox dont personne n'a besoin ici. Claude Code est fait pour des développeurs devant un dépôt.
:::

**Étape 4. Qu'est-ce qui casse le lundi à 9 h ?** Le module précédent donne la méthode : ramener chaque composant à la même unité. Sur 60 demandes, 12 % échouent et vont à une personne. Et 20 % des devis dépassent 5 000 €. Une personne traite 10 devis par heure.

::: deep Voir la réponse
Additionnés, les deux groupes font environ 32 % des demandes, soit 19 devis à relire dans l'heure. Une personne en traite 10 : **le goulot est la relecture humaine**, pas Claude. Il faut deux personnes le lundi matin. L'autre solution est de monter le seuil à 8 000 €, ce que Virginie peut accepter par écrit. Prendre un modèle plus rapide n'aurait rien changé.
:::

**Étape 5. Et dans six mois ?**

::: deep Voir la réponse
Les tarifs changent à chaque saison. S'ils sont recopiés dans le prompt, les devis seront faux au printemps, sans aucune erreur. Le code les lit donc dans la base des tarifs, qui a une responsable. Et chaque devis corrigé par une personne devient un cas de test.
:::

```flow
title: L'architecture retenue : Claude lit et rédige, le code calcule, une personne s'engage
caption: Les cases de code donnent toujours le même résultat pour la même demande. Seules deux étapes sur cinq appellent Claude.
dir: TB
node a "E-mail du groupe" ext
node b "Claude extrait\ndates, personnes, allergies" claude
node c "Le code vérifie et calcule\nchambres, tarifs de la base" code
node d "Claude rédige le devis" claude
node q "Plus de 5 000 €, ou un doute ?" plain
node h "Une personne relit" human
node e "Devis envoyé" ok
node t "Corrections\nelles deviennent des tests" data
a -> b
b -> c
c -> d
d -> q
q -> e "non"
q -> h "oui"
h -> e
h -> t
```

::: key
L'ordre des questions compte plus que les réponses : ce qu'on confie, ce qui est interdit, ce que ça rapporte, ce qui casse en premier, ce qui vieillit. Le modèle se choisit après.
:::

## Pièges d'examen

- **Choisir l'option la plus précise** alors qu'elle dépasse le plafond ou le SLA. Deux points de qualité ne rachètent pas une contrainte violée.
- **Choisir l'option la moins chère par appel** sans compter le coût des échecs.
- **Choisir la proposition la plus impressionnante** alors qu'elle sert un autre pilier que celui du sponsor.
- **Mélanger plafond et pilier dans une note pondérée.** Le plafond élimine d'abord, le pilier classe ensuite.
- **Accepter un bénéfice sans baseline.** « Gagner du temps » n'est pas un résultat tant que personne n'a mesuré l'avant.
- **Améliorer une exigence déjà tenue** au lieu de celle qui manque.
- **Lancer la grande transformation** sans avoir mesuré son bénéfice dans un pilote.

## Fiche de révision

| À savoir | Règle |
|---|---|
| Les cinq piliers de valeur | Efficiency, transformation, productivity, solution cost, performance SLAs |
| Efficacité ou productivité | L'efficacité baisse la dépense à volume égal. La productivité augmente le volume à équipe égale |
| Pilier du décideur | Sa phrase donne la métrique. Les autres piliers deviennent des contraintes ou des bénéfices en plus |
| Résultat mesurable | Une baseline, un indicateur avec sa cible, quelqu'un qui mesure, une date |
| Plafond et pilier | Le plafond de coût ou de SLA élimine. Le pilier classe ce qui reste |
| Propositions concurrentes | Retire ce qui dépasse le plafond, garde le pilier annoncé, compare le résultat mesuré, nomme le compromis |
| Exigence déjà tenue | N'y dépense plus rien. Le budget va à celle qui manque |
| Valeur nette | Taux de réussite × valeur d'une réussite − coût |
| Choix entre deux améliorations | Compare volume × points gagnés × valeur d'une réussite |
| Valeur avant une échéance | Part des demandes couvertes × part du volume qui arrive après la mise en service |
| ROI (retour sur investissement) | (Gain − coût) ÷ coût. Compte l'adoption, le temps vraiment réutilisé et la maintenance |
| Analyse de sensibilité | Teste en premier l'hypothèse qui renverserait la décision |
| Pilote | Écris avant de commencer : population, durée, budget, mesure, seuil de succès et critère d'arrêt |
| Petite option retenue | Dis ce que tu retiens, ce que tu abandonnes et son prix, et la condition qui rouvre la décision |

**Le réflexe** : avant de comparer des options, cherche la phrase du sponsor et le plafond. Ils disent quel chiffre compter, et quelles options ne pas regarder.
