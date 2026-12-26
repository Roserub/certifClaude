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

- Une architecture se lit en quatre temps : **entrée, traitement, sortie, feedback**. À chaque temps, pose trois questions : tient-il la **charge**, qui le **maintient**, qui y a **accès** ?
- Le système va à la vitesse de son composant le plus contraint, le **goulot** (*bottleneck* ou *binding constraint*). Renforcer un autre composant ne change rien.
- On trouve le goulot par un **calcul de capacité** : combien de demandes par minute chaque composant traite-t-il avant sa limite ?
- Avec Claude, le premier à céder est souvent un rate limit de tokens, un outil lent, ou **la revue humaine**.
- Pour choisir entre des options : **filtrer par les contraintes** d'abord, **maximiser la valeur nette** ensuite.
- Le chiffre qui compte est le résultat métier, échecs compris. Le prix du token n'en est qu'une partie.

## Lire la chaîne de bout en bout

Prends un assistant de support interne. Un salarié pose une question, le système cherche des documents, interroge le CRM, rédige une réponse, et passe la main à une personne quand il doute.

```flow
title: Quatre temps, et le dernier est celui qu'on oublie
caption: Chaque case a une capacité, un responsable et une liste d'accès. La dernière ferme la boucle.
dir: TB
node a "1. Entrée\nidentité, validation, file" code
node c "2. Traitement\nClaude, recherche, CRM" claude
node e "3. Sortie\ncontrôle du schéma, des règles" code
node f "Réponse" ok
node g "Conseiller" human
node h "4. Feedback\ncorrections, abandons, plaintes" data
a -> c
c -> e
e -> f "conforme"
e -> g "doute"
f -> h
g -> h
node t "Prompt ou index corrigé\npuis retour au traitement" ok
h -> t "une erreur devient un test"
```

Pose les mêmes trois questions à chaque temps.

| Temps | Charge | Maintenance | Contrôle d'accès |
|---|---|---|---|
| **Entrée** | Si dix fois plus de demandes arrivent, sont-elles mises en file, refusées, ou mal servies ? | Qui change le format ou ajoute un canal ? | L'identité de l'utilisateur est-elle connue ici, et transmise plus loin ? |
| **Traitement** | Quelle limite chaque dépendance impose-t-elle ? | Qui met à jour l'index, le prompt, la version du modèle ? | Avec quels droits l'agent lit-il : ceux de l'utilisateur, ou ceux d'un compte qui voit tout ? |
| **Sortie** | Combien de cas partent vers une personne ? | Qui tient à jour les règles de contrôle ? | La réponse contient-elle une donnée que ce lecteur ne doit pas voir ? |
| **Feedback** | Qui lit les retours, et à quel rythme ? | Une correction devient-elle un test ? | Les traces contiennent-elles des données personnelles, et qui les lit ? |

### Le feedback, partie absente de beaucoup de schémas

Sans retour, un système paraît stable alors que ses documents vieillissent et que les questions changent. Un feedback utile ferme une boucle précise (*feedback loop*) : une réponse corrigée par un conseiller devient un nouveau cas dans les evals, l'eval échoue, quelqu'un corrige l'index ou le prompt, l'eval passe. Si l'énoncé décrit des avis stockés dans une table que personne ne lit, il manque le quatrième temps.

Méfie-toi de la boucle qui se nourrit d'elle-même. Si les réponses de Claude entrent dans l'index parce qu'un client a cliqué « utile », une erreur plausible devient une source, puis elle est citée pour justifier la suivante. Le score d'ancrage (*groundedness*) peut rester excellent, puisque la réponse cite bien sa source. Un clic sur « utile » mesure la satisfaction, pas l'exactitude. Fais valider le contenu par le propriétaire des documents avant qu'il entre dans l'index, avec sa provenance.

### Le contrôle d'accès, où l'erreur est grave et peu visible

Voici le défaut classique : l'agent lit le CRM et l'index avec un compte de service qui voit tout, et le prompt lui demande de ne montrer que les données de l'utilisateur. C'est le **confused deputy** : un composant qui a des droits étendus agit pour quelqu'un qui ne les a pas. En test, tout va bien. Puis un curieux obtient le salaire de son voisin.

```flow
title: Le filtre doit agir avant le contexte de Claude, pas après
dir: TB
group p "Filtrer dans le prompt" danger
node p1 "Recherche\ncompte qui voit tout" data
node p2 "Contexte de Claude\ndocuments de tout le monde" danger
node p3 "Réponse\nla consigne sera-t-elle suivie ?" plain
end
group q "Filtrer la recherche" ok
node q1 "Ton code\nidentité vérifiée" code
node q2 "Recherche\nfiltrée par cette identité" data
node q3 "Contexte de Claude\nles seuls documents permis" ok
end
p1 -> p2
p2 -> p3
q1 -> q2
q2 -> q3
```

Le filtre se place **avant** que la donnée entre dans le contexte. La recherche reçoit l'identité vérifiée par ton code et ne renvoie que les documents autorisés. L'appel au CRM part avec les droits de l'utilisateur. Pense aussi au cache de réponses de ton application : si la clé est la question seule, il sert la réponse d'un directeur à un stagiaire. Le détail est dans [le module identité et secrets](#/m/identite-secrets).

::: key
Ce que Claude ne reçoit pas, il ne peut pas le révéler. Le contrôle d'accès se fait dans la recherche et dans les outils, pas dans le prompt.
:::

## Trouver ce qui casse en premier

Voici la limite de chaque composant dans un système bâti avec Claude.

| Composant | Sa limite | Ce qui consomme cette limite | Le signal |
|---|---|---|---|
| **Tokens d'entrée par minute** (ITPM) | Le quota de l'organisation, par modèle ou groupe de modèles | Les longs contextes, les boucles d'agent, un cache cassé | Des erreurs 429, alors que le nombre de requêtes reste bas |
| **Tokens de sortie par minute** (OTPM) | Le même type de quota, compté à part | Les longues réponses, le thinking | Des erreurs 429 quand on rédige beaucoup |
| **Outil ou API interne** | Le nombre de connexions simultanées | La lenteur de l'outil, les appels en série | Une file d'attente et des délais dépassés, sans erreur 429 de Claude |
| **Base vectorielle** (l'index de la recherche par le sens) | Les requêtes par seconde, la mémoire | La taille de l'index, les filtres coûteux | Une recherche lente, un processeur chargé |
| **Fenêtre de contexte** | Le nombre de tokens par conversation | La durée de la session, les gros résultats d'outils | Une panne des **longues** sessions, même la nuit |
| **Revue humaine** | Le nombre de personnes et leur temps | Le taux d'escalade, le volume | Une file qui grossit, des revues de plus en plus courtes |

Lis aussi le détail d'un 429. L'API distingue la limite par minute, la hausse trop brutale du trafic (**ramp limit**, qui bloque même sous l'ITPM) et, sur la plupart des paliers, le plafond de dépense mensuel. À chaque cause son remède, vu dans [débit et capacité](#/m/debit-capacite).

La fenêtre de contexte ne dépend pas du trafic mais de la **longueur** des sessions : ajouter du quota n'y fait rien. Et la revue humaine est un composant comme un autre : sa capacité est faible, et elle ne s'étend pas en un clic.

### Le calcul, pas à pas

Pour chaque composant, divise sa limite par ce qu'une demande consomme. Tu obtiens partout la même unité : des demandes par minute.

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

Le système cède à 50 demandes par minute, chez les conseillers. Augmenter le rate limit n'y change rien.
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

Un calcul ne vaut que par ses hypothèses. Change-les une par une :

- **Le cache tombe à zéro.** Sur l'API Claude, les limites par défaut ne comptent pas dans l'ITPM les tokens lus depuis le cache. Sans cache, la capacité passe de 167 à 42 demandes par minute. Une régression de [prompt caching](#/m/prompt-caching) est donc aussi une panne de capacité.
- **L'escalade passe de 5 à 2 %.** Les conseillers absorbent 125 demandes par minute. Ils sont alors occupés à 96 %, donc la file s'allonge au moindre à-coup. Vise 70 à 80 % d'occupation.
- **Un retry mal réglé** peut doubler ou tripler les appels pendant une panne partielle. La charge monte au pire moment.

Une fois le premier goulot levé, refais le tableau. Le suivant est déjà connu : ici, les tokens d'entrée. Le dimensionnement fin est dans [débit et capacité](#/m/debit-capacite).

::: trap Le composant le plus visible n'est pas le plus contraint
« On va changer de base vectorielle avant le lancement. » Avec 8 % de charge, la recherche est le dernier problème de la liste. Cherche d'abord dans les chiffres si le composant qu'on veut améliorer est celui qui limite.
:::

### Et si la confiance change ?

Un système sûr pour des collègues peut céder dès qu'on l'ouvre à d'autres, sans une demande de plus. Change une hypothèse de confiance à la fois.

| Ce qui change | Ce qui cède d'abord | La parade |
|---|---|---|
| Le contenu lu était interne, il devient externe (mails, pages web) | **L'outil trop puissant** : un texte piégé peut le faire utiliser | Retirer l'outil, ou exiger un accord humain avant l'effet |
| Un seul client, puis plusieurs | **L'index de recherche** et le **cache de réponses** communs | Un filtre par client posé par ton code, et le client dans la clé du cache |
| Des droits identiques pour tous, puis des droits différents | **Le compte de service unique** | Appeler chaque outil avec les droits de la personne |
| Des utilisateurs honnêtes, puis des malveillants | **La sortie exécutée sans validation** (SQL, HTML, commande) | La traiter comme une saisie non fiable : requête paramétrée, encodage, liste fermée |

Le critère est le même partout : cède en premier le composant dont **les droits dépassent ceux de la personne servie**.

::: example Un assistant interne ouvert à 40 clients
L'index contient 12 000 documents, soit 300 par client. La recherche ne filtre pas. Pour chaque client, 11 700 documents sur 12 000, soit 97,5 %, appartiennent à quelqu'un d'autre. Un filtre par client ramène ce chiffre à zéro. Ajouter des serveurs n'y changerait rien.
:::

La dernière ligne du tableau porte un nom dans le classement de l'OWASP : Improper Output Handling (LLM10). Le contrôle à poser selon l'endroit où la réponse arrive est dans [l'injection et les menaces](#/m/injection-menaces).

## La maintenance, ou ce qui casse dans six mois

Un système tombe rarement en panne d'un coup. Il se dégrade parce que personne n'entretient l'une de ses parties. Quatre questions révèlent le risque :

1. **Combien d'endroits faut-il modifier** quand une règle métier change ?
2. **Qui est prévenu** quand un document source change ? Si personne ne suit l'âge de l'index, l'assistant répond avec assurance des choses fausses.
3. **Que se passe-t-il au prochain modèle** ? Sans jeu d'évaluation, chaque migration est un pari.
4. **Quel composant n'est compris que par une personne** ?

Chaque composant ajouté a un coût de possession (*cost of ownership*). Pour un second index, un juge ou un agent de plus, compte par exemple une demi-journée d'entretien par mois.

## Choisir par la valeur

Une architecture n'est pas bonne dans l'absolu. Elle l'est pour un résultat. Commence par nommer celui que l'entreprise achète.

| Levier | Ce que ça veut dire | Mesure | Architecture favorisée |
|---|---|---|---|
| **Efficacité** (*efficiency*) | Obtenir le même résultat avec moins de moyens | Coût par dossier, temps de traitement | Workflow, petit modèle, traitement par lots |
| **Productivité** (*productivity*) | Faire produire plus à chaque personne | Dossiers par personne et par jour | Assistant, où la personne garde la main |
| **Transformation** | Faire ce qui était impossible avant | Couverture, délai, revenu nouveau | Agent, avec un budget et le droit à l'erreur au début |
| **Coût de la solution** | Construire, faire tourner, maintenir | Coût total sur un an ou trois | Celle qui a le moins de composants |
| **SLA de performance** | Tenir la promesse de délai et de disponibilité | p95, taux de réussite dans le délai | Peu de tours, streaming, fallback prévu |

Pour départager deux améliorations, calcule la valeur du gain : volume × points gagnés × valeur d'une réussite. Quatre points sur 20 000 factures à 2 € rapportent 1 600 € par mois. Quatre points sur 1 500 litiges à 90 € en rapportent 5 400 €. Ni le plus gros volume ni le taux le plus proche de 100 % ne suffisent à choisir.

Ne confonds pas les leviers. Relire 2 % des contrats deux fois plus vite, c'est de l'efficacité. Relire 100 % des contrats, ce que personne ne faisait, c'est de la transformation. Le second projet peut coûter dix fois plus cher et rester le meilleur choix.

### Trouver le levier du décideur

Un projet touche souvent plusieurs de ces leviers, aussi appelés piliers de valeur (*value pillars*). Celui qui compte est celui de la personne qui décide. L'énoncé le désigne par une phrase :

| L'énoncé dit | Levier |
|---|---|
| « Réduire le coût par dossier » | Efficacité |
| « Traiter plus de dossiers sans recruter » | Productivité |
| « Offrir ce que personne ne fait » | Transformation |
| « Le budget de fonctionnement est gelé » | Coût de la solution |
| « Des pénalités contractuelles en cas de retard » | SLA de performance |

L'efficacité garde le même volume et baisse la dépense. La productivité garde la même équipe et augmente le volume. Le même projet se défend donc de deux façons. Un assistant ramène un dossier de 30 à 20 minutes, pour 12 000 dossiers par an. Devant la finance, il libère 2 000 heures, soit 80 000 € à 40 € de l'heure, à condition que la dépense baisse vraiment. Devant le métier, la même équipe peut traiter 18 000 dossiers, et le retard se résorbe.

La règle : le levier du décideur choisit la métrique, et les autres deviennent des contraintes.

### Filtrer, puis maximiser

Une **contrainte** élimine : résidence des données, plafond de coût, délai promis. Un **objectif** classe ce qui reste. Ne mélange pas les deux dans une note pondérée : une option qui viole le SLA pourrait gagner grâce à son prix.

Sur un système qui existe déjà, compare d'abord chaque exigence à la mesure actuelle, puis dépense sur celle qui manque.

| Exigence | Demandé | Mesuré | Verdict |
|---|---|---|---|
| Délai (p95) | 3 s | 1 s | tenue avec marge |
| Disponibilité | 99,5 % | 99,6 % | tenue de justesse : n'y touche pas |
| Exactitude | 92 % | 86 % | **manquée** : le budget va ici |

Descendre à 0,6 seconde ne crée aucune valeur, puisque 3 suffisent. La marge de 2 secondes, elle, peut servir de monnaie : un effort plus élevé répond plus lentement et peut gagner les points d'exactitude qui manquent. L'eval le confirme ou non.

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
caption: L'agent gagnerait le classement. Il n'y entre pas, car il viole le SLA.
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

**L'option la moins chère par succès n'est pas toujours la meilleure.** L'appel simple revient à 0,03 € par tâche réussie, contre 0,11 € pour le workflow. Mais il laisse 38 % des demandes à une personne. Le **coût par tâche réussie** (*cost per successful task*) compare bien deux options qui réussissent autant. Sinon, ajoute le prix des échecs, ou raisonne en valeur nette.

```stack
title: L'option la moins chère par appel est presque la plus chère une fois les échecs repris
caption: À gauche, le coût du système. En rouge, la reprise des échecs, à 3,50 € chacun. Les barres sont à la même échelle.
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

**L'option la plus performante n'est pas toujours la meilleure.** Le multi-agent gagne deux points de réussite pour 0,80 € de plus que l'agent. Or deux points ne valent que 0,07 €.

**Une contrainte a un prix, et il se chiffre.** Le SLA de 10 secondes écarte l'agent, qui aurait rapporté 0,035 € de plus par demande, soit environ 1 000 € par mois. Écris ce chiffre dans l'[ADR](#/m/adr-handoff) : si la promesse est un jour assouplie, on saura qu'il faut revoir la décision. Une option hybride existe aussi : le workflow répond en 6 secondes, et l'agent reprend les échecs en différé.

**La date fait partie de la contrainte.** Une architecture prête en octobre vaut zéro pour un objectif d'été, même si elle couvre 80 % des demandes au lieu de 55 %. Compte la valeur produite **avant l'échéance** : multiplie la part des demandes couvertes par la part du volume qui reste à traiter après la mise en service. Souvent, on livre d'abord un périmètre étroit qui arrive à temps, puis on l'étend.

```matrix
title: La valeur justifie une architecture chère, le volume oblige à réduire le coût
x "Volume" "faible" "fort"
y "Valeur par tâche réussie" "faible" "forte"
tl "Agent suivi de près" "Une personne relit. Le coût en tokens est négligeable devant l'enjeu." claude
tr "Investir pour de bon" "Evals, architecture hybride, supervision." ok
bl "Ne pas construire" "L'application Claude, utilisée librement, suffit." plain
br "Réduire le coût" "Petit modèle, cache, traitement par lots, workflow." code
```

## Un ROI qui résiste aux questions

Le ROI (*return on investment*, retour sur investissement) vaut (gain − coût) ÷ coût. Les dossiers se trompent souvent sur les mêmes lignes. Reprenons le workflow retenu.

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
caption: Première année, en milliers d'euros. Le projet passe, avec 35 000 € de marge au lieu de 808 000 €.
row "Gain annoncé : 1 021"
seg "si tous l'utilisent et chaque minute rapporte" 1021 ok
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

- **L'adoption** monte par paliers. Un outil n'est presque jamais utilisé par tous dès le premier mois.
- **Le temps libéré** ne devient de l'argent que s'il sert à autre chose. Dix minutes gagnées par personne se perdent dans la journée. Un poste non remplacé ou un dossier de plus par jour, eux, se mesurent.
- **La maintenance** a un coût : évaluations, mises à jour des documents, migrations de modèle, supervision.

Finis par une **analyse de sensibilité** : quelle hypothèse, si elle est fausse, renverse la décision ? Ici, l'adoption. La bonne suite est donc un pilote qui mesure l'adoption, pas un comparatif de modèles. Pour la répartition du travail avec les humains, voir [le module délégation](#/m/delegation).

### Pilote ou grand projet

À valeur comparable, prends l'option que tu peux retirer. C'est la **réversibilité** (*reversibility*) : une erreur sur un petit périmètre se corrige, une erreur sur toute l'entreprise se subit. Une transformation large, dont personne n'a mesuré le bénéfice, n'est donc pas la bonne réponse, même si sa valeur annoncée est la plus haute.

Un **pilote** (*pilot*) borne six choses, écrites avant de commencer. Dans le dossier défendable ci-dessus, le projet ne se rembourse la première année qu'à partir de 53 % d'adoption moyenne. Ce chiffre donne le seuil :

| À écrire avant | Exemple |
|---|---|
| Population et durée | 200 salariés, 8 semaines |
| Budget | 25 000 € |
| Mesure | La part des salariés qui s'en servent chaque semaine |
| Seuil de succès | 55 % à la semaine 8 : on étend |
| **Critère d'arrêt** (*stop criterion*) | Moins de 30 % à la semaine 5 : on arrête |

::: trap Le pilote qui ne finit jamais
Sans critère d'arrêt écrit, un pilote moyen continue par habitude. Personne ne décide de l'étendre, et personne n'ose l'arrêter.
:::

::: case Du pilote à toute l'entreprise
**Situation.** Un assistant RH marche bien avec 200 salariés, 5 demandes par minute. On l'ouvre à 4 000, soit 100 par minute attendues. Au test de charge, le p95 passe de 6 à 40 secondes dès 40 demandes par minute. Il n'y a aucune erreur 429, 40 % du quota de tokens est utilisé, et la base vectorielle occupe 12 % de son processeur. L'API de paie accepte 8 connexions, chaque appel prend 4 secondes, et l'agent l'appelle trois fois par demande avec un compte administrateur. Le prompt dit de ne montrer que les données du demandeur. L'équipe propose d'augmenter le quota et de changer de base vectorielle.

**Ce qu'on élimine.** Sans 429 et à 40 % du quota, les tokens ne limitent rien. À 12 % de processeur, la base vectorielle non plus. Les deux achats proposés ne changeraient pas le p95.

**Ce qu'on calcule.** 8 connexions ÷ 4 secondes = 2 appels par seconde, soit 120 par minute. À trois appels par demande, le plafond est de **40 demandes par minute**, exactement là où la courbe décroche.

**Décision, dans cet ordre.** D'abord l'accès : le code vérifie l'identité du salarié et appelle l'API de paie avec ses droits. Sans cela, on ne lance pas. Ensuite la capacité : un seul appel groupé remplace les trois, ce qui porte le plafond à 120 s'il ne dure pas plus longtemps que l'un d'eux, et un cache de dix minutes par salarié ajoute de la marge. Enfin la protection : après 6 secondes sans réponse de la paie, l'assistant abandonne l'appel et répond sans cette donnée.

**Ce qu'on n'a pas fait.** On n'a pas acheté de capacité avant d'avoir trouvé la limite. On n'a pas non plus laissé la question d'accès pour la version suivante : elle ne ralentissait rien, donc aucun test de charge ne l'aurait montrée.
:::

## Pièges d'examen

- **« Demander un rate limit plus élevé »** ne sert à rien si l'énoncé ne montre aucune erreur 429. Le goulot est ailleurs.
- **« Changer de modèle pour aller plus vite »** ne corrige pas un délai qui vient d'un outil ou d'une file humaine.
- **Oublier les personnes dans le calcul.** Une escalade de 5 % paraît faible. Multiplie-la par le volume et par les minutes.
- **« Le prompt interdit d'afficher les données des autres »** n'est pas un contrôle d'accès.
- **Choisir l'option la plus précise** alors qu'elle dépasse le plafond ou le SLA. Deux points de qualité ne rachètent pas une contrainte violée.
- **Choisir l'option la moins chère par appel** sans compter le coût des échecs.
- **Accepter un ROI sans maintenance ni adoption.** Ces deux lignes suffisent souvent à changer la conclusion.
- **Améliorer une exigence déjà tenue.** Passer de 1 à 0,6 seconde quand 3 suffisent ne vaut rien si l'exactitude manque.
- **Lancer la grande transformation** sans avoir mesuré son bénéfice dans un pilote.
- Une question qui demande de « maximiser la valeur sous un plafond » attend deux gestes : éliminer, puis comparer.

## Fiche de révision

| À savoir | Règle |
|---|---|
| Quatre temps | Entrée, traitement, sortie, feedback |
| Trois questions | Charge, maintenance, accès |
| Capacité d'un composant | Limite ÷ consommation par demande |
| Goulot | Le composant qui a la plus petite capacité, conseillers compris |
| Outil lent | Connexions occupées = débit × durée d'un appel (loi de Little) |
| Capacité de la revue humaine | Personnes ÷ (taux d'escalade × minutes par cas). Vise moins de 80 % d'occupation |
| Fenêtre de contexte | Elle dépend de la longueur des sessions, pas du trafic |
| Cache cassé | Le coût, la latence et la capacité en tokens d'entrée se dégradent ensemble |
| Contrôle d'accès | Filtre avant le contexte, avec l'identité de l'utilisateur |
| La confiance change | Cède en premier le composant qui a plus de droits que la personne servie |
| Feedback | Une correction devient un cas de test |
| Levier du décideur | Il choisit la métrique. Les autres leviers deviennent des contraintes |
| Exigence déjà tenue | On n'y dépense rien de plus. Le budget va à celle qui manque |
| Choix entre options | Les contraintes d'abord, la valeur nette ensuite |
| Valeur nette | Taux de réussite × valeur d'une réussite − coût |
| ROI | Compte l'adoption, le temps vraiment réutilisé et la maintenance |
| Analyse de sensibilité | Teste en premier l'hypothèse qui renverserait la décision |
| Pilote | Population, durée, budget, mesure, seuil de succès et critère d'arrêt, écrits avant |
| Échéance | Seule compte la valeur produite avant la date |
| Choix entre deux améliorations | Volume × points gagnés × valeur d'une réussite |

**Le réflexe** : avant d'accepter une amélioration, demande quel est le composant qui limite, et quel chiffre de l'énoncé le prouve.
