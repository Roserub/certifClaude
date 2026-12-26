---
id: architecture-valeur
title: "Évaluer une architecture : ce qui casse, ce qui rapporte"
summary: Suivre la chaîne de bout en bout, trouver par le calcul le composant qui cède le premier, puis choisir l'option qui crée le plus de valeur sous contrainte.
minutes: 40
objectives: [A1.2, A1.5]
sources:
  - title: Rate limits (Claude Docs)
    url: https://platform.claude.com/docs/en/api/rate-limits
  - title: Building effective agents (Anthropic)
    url: https://www.anthropic.com/engineering/building-effective-agents
  - title: How we built our multi-agent research system (Anthropic)
    url: https://www.anthropic.com/engineering/multi-agent-research-system
---

## En une minute

- Une architecture se lit en quatre temps : **entrée, traitement, sortie, feedback**. À chaque temps, trois questions : tient-il la **charge**, qui le **maintient**, qui y a **accès** ?
- Le système va à la vitesse de son composant le plus contraint, le **goulot** (l'examen dit binding constraint). Renforcer un autre composant ne change rien.
- On trouve le goulot par un **calcul de capacité** : pour chacun, combien de demandes par minute avant la limite ?
- Avec Claude, le premier à céder est souvent un rate limit de tokens, un outil lent, ou **la revue humaine**.
- Pour choisir entre des options : **filtrer par les contraintes** d'abord, **maximiser la valeur nette** ensuite.
- Le chiffre qui compte est le résultat métier, échecs compris. Le prix du token n'en est qu'une partie.

## Lire la chaîne de bout en bout

Prends un assistant de support interne. Un salarié pose une question, le système cherche des documents, interroge le CRM, rédige une réponse, et passe la main à une personne quand il doute.

```flow
title: Quatre temps, et le dernier est celui qu'on oublie
caption: Chaque case a une capacité, un responsable et une liste d'accès.
dir: TB
node a "Entrée\nidentité, validation, file" code
group t "Traitement" claude
node b "Recherche\nindex documentaire" data
node c "Claude\nboucle, contexte, tokens" claude
node d "CRM\nAPI interne" ext
end
group s "Sortie" code
node e "Contrôle de sortie\nschéma, citations, règles" code
node f "Réponse" ok
node g "Conseiller\ncas difficiles" human
end
group k "Feedback" data
node h "Corrections et traces\nréponses corrigées, abandons, plaintes" data
node i "Équipe responsable\nprompt, index, tests" human
end
a -> c
c <-> b
c <-> d
c -> e
e -> f "conforme"
e -> g "doute"
f -> h
g -> h
h --> i "un retour devient un test"
```

Pose les trois mêmes questions partout.

| Temps | Charge | Maintenance | Contrôle d'accès |
|---|---|---|---|
| **Entrée** | Que se passe-t-il si dix fois plus de demandes arrivent ? File, refus, dégradation ? | Qui change le format ou ajoute un canal ? | L'identité de l'utilisateur est-elle connue ici, et transmise plus loin ? |
| **Traitement** | Quelle limite chaque dépendance impose-t-elle ? | Qui met à jour l'index, le prompt, la version du modèle ? | Avec quels droits l'agent lit-il ? Ceux de l'utilisateur, ou un compte tout-puissant ? |
| **Sortie** | Combien de cas partent vers un humain ? | Qui tient les règles de contrôle à jour ? | La réponse contient-elle une donnée que ce lecteur ne doit pas voir ? |
| **Feedback** | Qui lit les retours, et à quel rythme ? | Une correction devient-elle un test ? | Les traces contiennent-elles des données personnelles, et qui les lit ? |

### Le feedback, partie absente de beaucoup de schémas

Sans retour, un système paraît stable alors que ses documents vieillissent et que les questions changent. Un feedback utile ferme une boucle précise : une réponse corrigée par un conseiller devient un nouveau cas dans les evals, l'eval échoue, quelqu'un corrige l'index ou le prompt, l'eval passe. Si l'énoncé décrit des pouces levés stockés dans une table que personne ne lit, il manque le quatrième temps.

Méfie-toi de la boucle qui se nourrit d'elle-même. Si les réponses de Claude entrent dans l'index parce qu'un client a cliqué « utile », une erreur plausible devient une source, puis elle est citée pour justifier la suivante. Le score d'ancrage reste excellent. Un pouce levé mesure la satisfaction, pas l'exactitude. Fais valider le contenu par le propriétaire des documents avant qu'il entre dans l'index, avec sa provenance.

### Le contrôle d'accès, faute la plus grave et la moins visible

Le défaut classique : l'agent lit le CRM et l'index avec un compte de service qui voit tout, et le prompt lui demande de ne montrer que les données de l'utilisateur. C'est le **confused deputy** : un composant privilégié agit pour le compte de quelqu'un qui ne l'est pas. En test, tout va bien. Le premier utilisateur curieux obtient le salaire de son voisin.

```flow
title: Le filtre doit agir avant le contexte de Claude, pas après
dir: TB
group p "Filtre écrit dans le prompt" danger
node p1 "Recherche\ncompte qui voit tout" data
node p2 "Contexte de Claude\ndocuments de tout le monde" danger
node p3 "Réponse\nla consigne sera-t-elle suivie ?" plain
end
group q "Filtre dans la recherche" ok
node q1 "Ton code\nidentité vérifiée" code
node q2 "Recherche\nfiltrée par cette identité" data
node q3 "Contexte de Claude\nles seuls documents permis" ok
end
p1 -> p2
p2 -> p3
q1 -> q2
q2 -> q3
```

Le filtre se place **avant** que la donnée entre dans le contexte. La recherche reçoit l'identité vérifiée par ton code et ne renvoie que les documents autorisés. L'appel au CRM porte les droits de l'utilisateur. Pense aussi au cache de réponses de ton application : si la clé est la question seule, il sert la réponse d'un directeur à un stagiaire. Le détail est dans [le module identité et secrets](#/m/identite-secrets).

::: key
Ce que Claude ne reçoit pas, il ne peut pas le révéler. Le contrôle d'accès se fait dans la recherche et dans les outils, pas dans le prompt.
:::

## Trouver ce qui casse en premier

Tu connais ce raisonnement pour une application classique. Voici ce qui change avec Claude.

| Composant | Sa limite | Ce qui la rapproche | Le signal |
|---|---|---|---|
| **Tokens d'entrée par minute** (ITPM) | Quota de l'organisation, par modèle | Longs contextes, boucles d'agent, cache cassé | 429, avec des requêtes par minute encore basses |
| **Tokens de sortie par minute** (OTPM) | Quota, par modèle | Longues réponses, thinking | 429 aux heures de rédaction |
| **Outil ou API interne** | Connexions simultanées | Latence de l'outil, appels en série | File d'attente, délais dépassés, sans 429 de Claude |
| **Base vectorielle** | Requêtes par seconde, mémoire | Taille de l'index, filtres coûteux | Recherche lente, processeur haut |
| **Fenêtre de contexte** | Tokens par conversation | Durée de la session, gros résultats d'outils | Panne sur les **longues** sessions, même la nuit |
| **Revue humaine** | Personnes × temps | Taux d'escalade, volume | File qui grossit, revues de plus en plus courtes |

Lis aussi le détail d'un 429. L'API distingue la limite par minute, la hausse trop brutale du trafic (**ramp limit**, qui bloque même sous l'ITPM) et le plafond de dépense du mois. Trois causes, trois remèdes, vus dans [débit et capacité](#/m/debit-capacite).

Deux lignes du tableau méritent ton attention. La fenêtre de contexte ne dépend pas du trafic mais de la **longueur** des sessions : ajouter du quota n'y fait rien. Et la revue humaine est un composant comme un autre, avec une capacité faible et qui ne s'étend pas en un clic.

### Le calcul, pas à pas

Pour chaque composant, divise sa limite par ce qu'une demande consomme. Tu obtiens une capacité dans la même unité partout : des demandes par minute.

::: example Un assistant de support, 120 demandes par minute à la pointe
**Une demande consomme** : 4 appels à Claude ; 12 000 tokens d'entrée par appel, dont 9 000 lus depuis le cache ; 400 tokens de sortie par appel ; 2 recherches ; 1 appel CRM de 1,5 seconde. 5 % des demandes vont à un conseiller, pour 4 minutes.

**Les limites** (valeurs d'exemple, les tiennes sont dans la Console) : 2 000 requêtes, 2 millions de tokens d'entrée et 400 000 de sortie par minute, 50 recherches par seconde, 20 connexions CRM, 10 conseillers.

| Composant | Calcul | Demandes par minute | Charge à la pointe |
|---|---|---|---|
| **Revue humaine** | 10 ÷ (5 % × 4 min) | **50** | **240 %** |
| Tokens d'entrée | 2 000 000 ÷ (4 × 3 000) | 167 | 72 % |
| Tokens de sortie | 400 000 ÷ (4 × 400) | 250 | 48 % |
| Requêtes | 2 000 ÷ 4 | 500 | 24 % |
| CRM | 20 connexions ÷ 1,5 s × 60 | 800 | 15 % |
| Recherche | 50 × 60 ÷ 2 | 1 500 | 8 % |

Le système casse à 50 demandes par minute, chez les conseillers. Une hausse du rate limit ne gagne rien.
:::

```stack
title: À la pointe, seule la revue humaine dépasse sa capacité
caption: Charge de chaque composant à 120 demandes par minute. La marque indique 100 % de la capacité.
row "Revue humaine : 240 %"
seg "capacité" 298 ok
mark "100 %"
seg "la file grossit" 424 danger "140 % de trop"
row "Tokens d'entrée : 72 %"
seg "utilisé" 211 claude
seg "" 73 plain
mark "100 %"
seg "" 424 plain
row "Tokens de sortie : 48 %"
seg "utilisé" 135 claude
seg "" 148 plain
mark "100 %"
seg "" 424 plain
row "CRM : 15 %"
seg "" 32 ext
seg "" 251 plain
mark "100 %"
seg "" 424 plain
```

La ligne du CRM applique la **loi de Little** : connexions occupées = demandes par seconde × durée d'un appel. Elle explique une panne fréquente. Le CRM ralentit de 1,5 à 12 secondes, et sa capacité tombe de 800 à 100 demandes par minute, sous la pointe de 120. Rien n'a changé chez Claude, et pourtant l'assistant est à l'arrêt.

### Tester la robustesse du calcul

Un calcul vaut par ses hypothèses. Change-les une par une :

- **Le cache tombe à zéro.** Sur l'API Claude, les limites par défaut ne comptent pas dans l'ITPM les tokens lus depuis le cache. Sans cache, la capacité passe de 167 à 42 demandes par minute. Une régression de [prompt caching](#/m/prompt-caching) est donc aussi une panne de capacité.
- **L'escalade passe de 5 à 2 %.** Les conseillers absorbent 125 demandes par minute. Tout juste, à 96 % d'occupation, donc la file s'allonge au moindre à-coup. Vise 70 à 80 %.
- **Un retry mal réglé** double les appels pendant une panne partielle. La charge monte au pire moment.

Une fois le premier goulot levé, refais le tableau. Le suivant est déjà connu : ici, les tokens d'entrée. Le dimensionnement fin est dans [débit et capacité](#/m/debit-capacite).

::: trap Le composant le plus visible n'est pas le plus contraint
« On va changer de base vectorielle avant le lancement. » Avec 8 % de charge, elle est le dernier problème de la liste. Quand un énoncé propose d'améliorer un composant, cherche d'abord dans les données si c'est lui qui limite.
:::

## La maintenance, ou ce qui casse dans six mois

Un système passe rarement en panne d'un coup. Il se dégrade parce que personne ne tient une partie. Quatre questions révèlent le risque :

1. **Combien d'endroits modifier** quand une règle métier change ? Un seul fichier versionné, ou trois prompts et une table ?
2. **Qui est prévenu** quand un document source change ? Un index sans date de fraîcheur répond avec assurance des choses fausses.
3. **Que se passe-t-il au prochain modèle** ? Sans jeu d'évaluation, chaque migration est un pari.
4. **Quel composant n'est compris que par une personne** ?

Chaque composant ajouté a un coût de possession. Un second index, un juge, un agent de plus : compte une demi-journée par mois à chacun avant de dire qu'il est gratuit.

## Choisir par la valeur

Une architecture n'est pas bonne dans l'absolu. Elle l'est pour un résultat. Commence par nommer celui que l'entreprise achète.

| Levier | Ce que ça veut dire | Mesure | Pousse vers |
|---|---|---|---|
| **Efficacité** | Le même résultat avec moins de moyens | Coût par dossier, temps de traitement | Workflow, petit modèle, batch |
| **Productivité** | Chaque personne produit plus | Dossiers par personne et par jour | Assistant, humain aux commandes |
| **Transformation** | Quelque chose d'impossible avant | Couverture, délai, revenu nouveau | Agent, investissement, tolérance à l'erreur au début |
| **Coût de la solution** | Construire, faire tourner, maintenir | Coût total sur un an ou trois | Moins de composants |
| **SLA de performance** | La promesse de délai et de disponibilité | p95, taux de réussite dans le délai | Moins de tours, streaming, fallback prévu |

Pour départager deux améliorations, calcule la valeur du gain : volume × points gagnés × valeur d'une réussite. Quatre points sur 20 000 factures à 2 € rapportent 1 600 € par mois. Quatre points sur 1 500 litiges à 90 € en rapportent 5 400 €. Ni le plus gros volume ni le taux le plus proche de 100 % ne suffisent à choisir.

Exemple de différence. Relire 2 % des contrats deux fois plus vite, c'est de l'efficacité. Relire 100 % des contrats, ce que personne ne faisait, c'est de la transformation. Le second projet peut coûter dix fois plus cher et rester le meilleur choix.

### Filtrer, puis maximiser

Une **contrainte** élimine : résidence des données, plafond de coût, délai promis. Un **objectif** classe ce qui reste. Mélanger les deux dans une note pondérée est l'erreur habituelle : une option qui viole le SLA peut alors gagner grâce à son prix.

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
caption: L'agent a la meilleure valeur nette, 2,78 €. Il sort quand même, car il viole le SLA.
dir: TB
node o "Quatre options" plain
node c1 "Coût sous 0,50 € ?" code
node x1 "Multi-agent éliminé\n1,10 €" danger
node c2 "p95 sous 10 s ?" code
node x2 "Agent éliminé\n19 s" danger
node v "Comparer la valeur nette\nappel simple : 2,15 €\nworkflow : 2,75 €" plain
node w "Workflow retenu" ok
o -> c1
c1 -> x1 "non"
c1 -> c2 "oui"
c2 -> x2 "non"
c2 -> v "oui"
v -> w "le maximum"
```

Trois enseignements dans ce tableau, et un quatrième qu'il ne montre pas.

**Le moins cher par succès n'est pas le meilleur.** L'appel simple revient à 0,03 € par tâche réussie, contre 0,11 € pour le workflow. Mais il laisse 38 % des demandes à un humain. Le **coût par tâche réussie** compare bien deux options qui réussissent autant. Sinon, ajoute le prix des échecs, ou raisonne en valeur nette.

```stack
title: L'option la moins chère par appel est presque la plus chère une fois les échecs repris
caption: À gauche le coût du système, en rouge la reprise des échecs à 3,50 €. Le pointillé donne l'échelle.
row "Appel simple : 0,02 € + 1,33 € = 1,35 €"
seg "" 2 claude
seg "échecs" 133 danger "1,33 €"
seg "" 10 plain
row "Workflow : 0,09 € + 0,67 € = 0,76 €"
seg "" 9 claude
seg "échecs" 67 danger "0,67 €"
seg "" 69 plain
row "Agent : 0,30 € + 0,42 € = 0,72 €"
seg "système" 30 claude "0,30 €"
seg "échecs" 42 danger "0,42 €"
seg "" 73 plain
row "Multi-agent : 1,10 € + 0,35 € = 1,45 €"
seg "système" 110 claude "1,10 €"
seg "échecs" 35 danger "0,35 €"
```

**Le plus performant n'est pas le meilleur.** Le multi-agent gagne deux points de réussite pour 0,80 € de plus que l'agent. Deux points valent 0,07 €.

**Une contrainte a un prix, et il se chiffre.** Le SLA de 10 secondes écarte l'agent, qui aurait rapporté 0,035 € de plus par demande, soit environ 1 000 € par mois. Écris ce chiffre dans l'[ADR](#/m/adr-handoff) : si la promesse est un jour assouplie, la décision se rouvre toute seule. Regarde aussi l'option hybride : le workflow répond en 6 secondes, et l'agent reprend les échecs en différé, avec l'accord de l'utilisateur.

**La date fait partie de la contrainte.** Une architecture prête en octobre vaut zéro pour un objectif d'été, même si elle couvre 80 % des demandes au lieu de 55 %. Compte la valeur produite **avant l'échéance** : date de mise en service, part du volume qui reste à traiter, couverture. Livre d'abord le périmètre étroit qui arrive à temps, puis étends-le.

```matrix
title: La valeur justifie une architecture chère, le volume oblige à chasser le coût
x "Volume" "faible" "fort"
y "Valeur par tâche réussie" "faible" "forte"
tl "Agent, humain proche" "le coût en tokens est négligeable devant l'enjeu" claude
tr "Investir pour de bon" "evals, hybride, supervision" ok
bl "Ne pas construire" "un usage libre de Claude suffit" plain
br "Chasser le coût" "petit modèle, cache, batch, workflow" code
```

## Un ROI qui résiste aux questions

ROI = (gain − coût) ÷ coût. La formule est simple, et presque tous les dossiers se trompent sur les mêmes lignes. Reprenons le workflow retenu.

| Ligne, première année | Dossier optimiste | Dossier défendable |
|---|---|---|
| Demandes résolues | 30 000 × 81 % × 12 | la même chose |
| Adoption moyenne sur l'année | 100 % | 60 % |
| Temps libéré vraiment réutilisé | 100 % | 50 % |
| **Gain** | **1 020 600 €** | **306 180 €** |
| Construction | 180 000 € | 180 000 € |
| Appels et infrastructure | 32 400 € | 19 440 € |
| Maintenance et évaluations | oubliées | 72 000 € |
| **Coût** | **212 400 €** | **271 440 €** |
| **ROI** | **380 %** | **13 %** |

Les deux dossiers décrivent le même système.

```stack
title: Le gain annoncé fond des deux tiers avant de rencontrer le coût
caption: Première année, en milliers d'euros. Le projet passe, avec 35 000 € de marge au lieu de 808 000 €.
row "Gain annoncé : 1 021"
seg "adoption totale, chaque minute rapporte" 1021 ok
row "Avec 60 % d'adoption : 612"
seg "gain" 612 ok
seg "pas encore adopté" 409 plain
row "Avec la moitié du temps réutilisée : 306"
seg "gain" 306 ok
seg "temps libéré, jamais converti" 306 danger
seg "pas encore adopté" 409 plain
row "Coût complet, maintenance comprise : 271"
seg "coût" 271 data
seg "" 750 plain
```

Le second dossier reste bon, car la construction ne se paie qu'une fois et l'adoption monte. Trois corrections font la différence :

- **L'adoption** monte par paliers. Personne n'utilise un outil à 100 % le premier mois.
- **Le temps libéré** ne devient de l'argent que s'il sert à autre chose. Dix minutes gagnées par personne se dissolvent. Un poste non remplacé ou un dossier de plus par jour se mesure.
- **La maintenance** existe : évaluations, mises à jour du corpus, migrations de modèle, supervision.

Finis par une **analyse de sensibilité** : quelle hypothèse, si elle est fausse, renverse la décision ? Ici, l'adoption. La bonne suite est donc un pilote qui mesure l'adoption, pas un comparatif de modèles. Pour la répartition du travail avec les humains, voir [le module délégation](#/m/delegation).

::: case Du pilote à toute l'entreprise
**Situation.** Un assistant RH marche bien avec 200 salariés, 5 demandes par minute. On l'ouvre à 4 000, soit 100 par minute attendues. Au test de charge, le p95 passe de 6 à 40 secondes dès 40 demandes par minute. Aucune erreur 429, 40 % du quota de tokens utilisé, base vectorielle à 12 % de processeur. L'API de paie accepte 8 connexions, chaque appel prend 4 secondes, et l'agent l'appelle trois fois par demande avec un compte administrateur. Le prompt dit de ne montrer que les données du demandeur. L'équipe propose d'augmenter le quota et de changer de base vectorielle.

**Ce qu'on élimine.** Pas de 429 et 40 % du quota : les tokens ne limitent rien. 12 % de processeur : la base vectorielle non plus. Les deux achats proposés ne changeraient pas le p95.

**Ce qu'on calcule.** 8 connexions ÷ 4 secondes = 2 appels par seconde, soit 120 par minute. À trois appels par demande, le plafond est de **40 demandes par minute**, exactement là où la courbe décroche.

**Décision, dans cet ordre.** D'abord l'accès : l'API de paie est appelée avec l'identité du salarié, vérifiée par le code. C'est un blocage du lancement, même à faible charge. Ensuite la capacité : un seul appel groupé remplace les trois, ce qui porte le plafond à 120, et un cache de dix minutes par salarié ajoute de la marge. Enfin la protection : un délai de 6 secondes et une réponse dégradée quand la paie ne répond pas.

**Ce qu'on n'a pas fait.** On n'a pas acheté de capacité avant d'avoir trouvé la limite. On n'a pas non plus laissé la question d'accès pour la version suivante : elle ne ralentissait rien, donc aucun test de charge ne l'aurait montrée.
:::

## Pièges d'examen

- **« Demander un rate limit plus élevé »** quand l'énoncé ne montre aucune erreur 429. Le goulot est ailleurs.
- **« Changer de modèle pour aller plus vite »** quand le délai vient d'un outil ou d'une file humaine.
- **Oublier l'humain dans le calcul.** Une escalade de 5 % paraît faible. Multiplie-la par le volume et par les minutes.
- **« Le prompt interdit d'afficher les données des autres »** n'est pas un contrôle d'accès.
- **Choisir l'option la plus précise** alors qu'elle dépasse le plafond ou le SLA. Une contrainte ne se négocie pas avec deux points de qualité.
- **Choisir la moins chère par appel** en ignorant le coût des échecs.
- **Un ROI sans maintenance ni adoption** est le signe du mauvais dossier.
- Une question qui dit « maximiser la valeur sous un plafond » attend deux gestes : éliminer, puis comparer.

## Fiche de révision

| À savoir | Règle |
|---|---|
| Quatre temps | Entrée, traitement, sortie, feedback |
| Trois questions | Charge, maintenance, accès |
| Capacité d'un composant | Limite ÷ consommation par demande |
| Premier à casser | La plus petite capacité, humains compris |
| Outil lent | Connexions = débit × durée (loi de Little) |
| Revue humaine | Personnes ÷ (taux d'escalade × minutes), à viser sous 80 % |
| Fenêtre de contexte | Dépend de la longueur des sessions, pas du trafic |
| Cache cassé | Coût, latence et capacité ITPM se dégradent ensemble |
| Accès | Filtrer avant le contexte, avec l'identité de l'utilisateur |
| Feedback | Une correction devient un cas de test |
| Choix | Contraintes d'abord, valeur nette ensuite |
| Valeur nette | Réussite × valeur d'un succès − coût |
| ROI | Compter adoption, temps réutilisé, maintenance |
| Sensibilité | L'hypothèse qui renverse la décision se teste en premier |
| Échéance | Seule compte la valeur produite avant la date |
| Deux améliorations possibles | Volume × points gagnés × valeur d'une réussite |

**Le réflexe** : avant d'accepter une amélioration, demande quel est le composant qui limite, et quel chiffre de l'énoncé le prouve.
