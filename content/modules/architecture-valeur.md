---
id: architecture-valeur
title: "Évaluer une architecture : ce qui casse, ce qui rapporte"
summary: Suivre la chaîne de bout en bout, trouver par le calcul le composant qui cède le premier, puis choisir l'option qui crée le plus de valeur sous contrainte.
intro: "Une architecture est une chaîne de composants. On cherche celui qui lâche en premier, et ce que chaque option rapporte."
minutes: 60
objectives: [A1.2, A1.5]
sources:
  - title: Rate limits (Claude Docs)
    url: https://platform.claude.com/docs/en/api/rate-limits
  - title: Building effective agents (Anthropic)
    url: https://www.anthropic.com/engineering/building-effective-agents
  - title: How we built our multi-agent research system (Anthropic)
    url: https://www.anthropic.com/engineering/multi-agent-research-system
  - title: OWASP Top 10 for LLM Applications, édition 2026
    url: https://genai.owasp.org/resource/owasp-genai-llm-top-10-2026/
---

## En une minute

- Une architecture se lit en quatre temps : **entrée, traitement, sortie, feedback**. Pour chaque temps, pose trois questions : tient-il la **charge**, qui le **maintient**, qui y a **accès** ?
- Le système va à la vitesse de son composant le plus contraint, le **goulot** (*bottleneck* ou *binding constraint*). Renforcer un autre composant n'augmente pas le débit (*throughput*).
- On trouve le goulot par un **calcul de capacité** (*capacity planning*) : combien de demandes par minute chaque composant traite-t-il avant sa limite ?
- Avec Claude, vérifie d'abord trois composants : le rate limit de tokens, les outils lents et **la revue humaine**.
- Pour choisir entre des options, **filtre par les contraintes** d'abord, **maximise la valeur nette** ensuite (*net value* : ce que l'option rapporte, moins son coût).
- Le chiffre qui compte est le résultat métier, échecs compris. Le prix des tokens n'en est qu'une partie.

## Lire la chaîne de bout en bout

Prends un assistant de support interne. Un salarié pose une question, le système cherche des documents, interroge le CRM (le fichier des clients), rédige une réponse, et passe la main à une personne quand il doute.

```flow
title: Le quatrième temps ferme la boucle, et c'est lui qu'on oublie
caption: Chaque case a une capacité, un responsable et une liste d'accès. Sans le feedback, la même erreur revient.
dir: TB
node a "1. Entrée\nidentité, validation, file" code
node c "2. Traitement\nClaude, recherche, CRM" claude
node e "3. Sortie\ncontrôle du format et des règles" code
node f "Réponse" ok
node g "Conseiller" human
node h "4. Feedback\ncorrections, abandons, plaintes" data
a -> c
c -> e
e -> f "conforme"
e -> g "doute"
f -> h
g -> h
node t "Prompt ou index corrigé\nretour à l'étape 2" ok
h -> t "une erreur devient un test"
```

Voici les trois questions (charge, maintenance, accès) posées à chaque temps.

| Temps | Charge | Maintenance | Contrôle d'accès |
|---|---|---|---|
| **Entrée** | Si dix fois plus de demandes arrivent, sont-elles mises en file, refusées, ou mal servies ? | Qui change le format ou ajoute un canal ? | L'identité de l'utilisateur est-elle connue ici, et transmise plus loin ? |
| **Traitement** | Quelle limite chaque dépendance impose-t-elle ? | Qui met à jour l'index, le prompt, la version du modèle ? | Avec quels droits l'agent lit-il : ceux de l'utilisateur, ou ceux d'un compte qui voit tout ? |
| **Sortie** | Combien de cas partent vers une personne ? | Qui tient à jour les règles de contrôle ? | La réponse contient-elle une donnée que ce lecteur ne doit pas voir ? |
| **Feedback** | Qui lit les retours, et à quel rythme ? | Une correction devient-elle un test ? | Les traces contiennent-elles des données personnelles, et qui les lit ? |

### Le feedback, partie absente de beaucoup de schémas

Sans retour, un système paraît stable alors que ses documents vieillissent et que les questions changent. Un feedback utile ferme une boucle (*feedback loop*). Une réponse corrigée par un conseiller devient un nouveau cas dans les evals. L'eval échoue, quelqu'un corrige l'index ou le prompt, puis l'eval réussit. Si un énoncé d'examen décrit des avis stockés dans une table que personne ne lit, c'est le feedback qui manque.

Méfie-toi de la boucle qui se nourrit d'elle-même. Si les réponses de Claude entrent dans l'index parce qu'un client a cliqué « utile », une erreur plausible devient une source, qui justifie ensuite l'erreur suivante. Le score d'ancrage (*groundedness*), qui mesure si la réponse s'appuie sur ses sources, peut rester excellent. Un clic sur « utile » mesure la satisfaction, pas l'exactitude. Avant qu'un contenu entre dans l'index, fais-le valider par le propriétaire des documents, et note sa provenance.

### Le contrôle d'accès, où l'erreur est grave et peu visible

Voici le défaut classique : l'agent lit le CRM et l'index avec un compte de service qui voit tout, et le prompt lui demande de ne montrer que les données de l'utilisateur. C'est le **confused deputy** : un composant qui a des droits étendus agit pour quelqu'un qui ne les a pas. En test, tout va bien. Puis un curieux obtient le salaire de son voisin.

```flow
title: Le filtre doit agir avant le contexte de Claude, pas après
caption: À gauche, une consigne du prompt demande de ne montrer que les données de l'utilisateur. À droite, ton code filtre la recherche.
dir: TB
group p "Par une consigne" danger
node p1 "Recherche\ncompte qui voit tout" data
node p2 "Contexte de Claude\ndocuments de tout le monde" danger
node p3 "Réponse\nla consigne sera-t-elle suivie ?" plain
end
group q "Par ton code" ok
node q1 "Ton code\nidentité vérifiée" code
node q2 "Recherche\nfiltrée par cette identité" data
node q3 "Contexte de Claude\nles seuls documents permis" ok
end
p1 -> p2
p2 -> p3
q1 -> q2
q2 -> q3
```

La recherche reçoit l'identité vérifiée par ton code et ne renvoie que les documents autorisés. L'appel au CRM part avec les droits de l'utilisateur. Pense aussi au cache de réponses de ton application : si sa clé est la question seule, il sert à un stagiaire la réponse destinée à un directeur. Le détail est dans [le module identité et secrets](#/m/identite-secrets).

::: key
Une donnée privée que Claude ne reçoit pas, il ne peut pas la révéler. Le contrôle d'accès se fait dans la recherche et dans les outils, pas dans le prompt.
:::

## Trouver ce qui casse en premier

Chaque composant d'un système bâti avec Claude a sa propre limite.

| Composant | Sa limite | Ce qui consomme cette limite | Le signal |
|---|---|---|---|
| **Tokens d'entrée par minute** (ITPM) | Le quota de l'organisation, par modèle ou groupe de modèles | Les longs contextes, les boucles d'agent, un prompt caching qui ne marche plus | Des erreurs 429, alors que le nombre de requêtes reste bas |
| **Tokens de sortie par minute** (OTPM) | Le même type de quota, compté à part | Les longues réponses, le thinking | Des erreurs 429 quand on rédige beaucoup |
| **Outil ou API interne** | Souvent, le nombre de connexions simultanées | La lenteur de l'outil, les appels en série | Une file d'attente et des délais dépassés, sans erreur 429 de Claude |
| **Base vectorielle** (l'index de la recherche par le sens) | Les requêtes par seconde, la mémoire | La taille de l'index, les filtres coûteux | Une recherche lente, un processeur chargé |
| **Context window** | Le nombre de tokens que peut contenir une requête, historique compris | La durée de la session, les gros résultats d'outils | Les **longues** sessions échouent, même quand le trafic est faible |
| **Revue humaine** | Le nombre de personnes et leur temps | Le taux d'escalade, le volume | Une file qui grossit, des revues de plus en plus courtes |

Lis aussi le détail d'un 429. Sur l'API Claude, il a surtout trois causes : la limite par minute est dépassée, le trafic a monté trop vite (**ramp limit**, qui bloque même sous l'ITPM), ou ton palier a atteint son plafond de dépense mensuel. Chaque cause a son remède, expliqué dans [débit et capacité](#/m/debit-capacite).

La context window ne dépend pas du trafic, mais de la **longueur** des sessions : ajouter du quota n'y fait rien. La revue humaine est aussi un composant. Sa capacité est faible, et elle ne s'étend pas en un clic.

### Le calcul, pas à pas

Pour chaque composant, divise sa limite par ce qu'une demande consomme. Tu obtiens partout la même unité : des demandes par minute.

::: example Un assistant de support, 120 demandes par minute à la pointe
**Une demande consomme** : 4 appels à Claude ; 12 000 tokens d'entrée par appel, dont 9 000 lus depuis le cache ; 400 tokens de sortie par appel ; 2 recherches ; 1 appel CRM de 1,5 seconde. 5 % des demandes vont à un conseiller, pour 4 minutes.

**Les limites** (valeurs d'exemple, les tiennes sont dans la Console) : 2 000 requêtes, 2 millions de tokens d'entrée et 400 000 de sortie par minute, 50 recherches par seconde, 20 connexions CRM, 10 conseillers. Par défaut, les tokens lus depuis le cache ne comptent pas dans la limite d'entrée : il reste 3 000 tokens par appel.

| Composant | Calcul de la capacité | Capacité, en demandes par minute | Charge à la pointe (120 ÷ capacité) |
|---|---|---|---|
| **Revue humaine** | 10 ÷ (5 % × 4 min) | **50** | **240 %** |
| Tokens d'entrée | 2 000 000 ÷ (4 × 3 000) | 167 | 72 % |
| Tokens de sortie | 400 000 ÷ (4 × 400) | 250 | 48 % |
| Requêtes | 2 000 ÷ 4 | 500 | 24 % |
| CRM | 20 connexions ÷ 1,5 s × 60 | 800 | 15 % |
| Recherche | 50 × 60 ÷ 2 | 1 500 | 8 % |

Le système cède au-delà de 50 demandes par minute, chez les conseillers. Un rate limit plus haut n'y change rien.
:::

```stack
title: À la pointe, seule la revue humaine dépasse sa capacité
caption: Charge de chaque composant à 120 demandes par minute. Le trait marque 100 % de la capacité. À sa gauche, le segment plein est la part utilisée. Les requêtes (24 %) et la recherche (8 %) ne sont pas dessinées.
row "Revue humaine : 240 %"
seg "capacité" 100 ok
mark "100 %"
seg "la file grossit" 140 danger "140 % de trop"
row "Tokens d'entrée : 72 %"
seg "utilisé" 72 claude
seg "" 28 plain
mark "100 %"
seg "" 140 plain
row "Tokens de sortie : 48 %"
seg "utilisé" 48 claude
seg "" 52 plain
mark "100 %"
seg "" 140 plain
row "CRM : 15 %"
seg "utilisé" 15 ext
seg "" 85 plain
mark "100 %"
seg "" 140 plain
```

La ligne du CRM applique la **loi de Little** (*Little's law*) : connexions occupées = appels par seconde × durée d'un appel. À la pointe, 120 appels par minute font 2 appels par seconde. À 1,5 seconde chacun, ils occupent 3 connexions sur 20, soit 15 %. Cette loi explique aussi une panne trompeuse. Si le CRM passe de 1,5 à 12 secondes par appel, sa capacité tombe de 800 à 100 demandes par minute, sous la pointe de 120. Rien n'a changé chez Claude, et pourtant la file s'allonge tant que dure la pointe.

### Tester la robustesse du calcul

Un calcul ne vaut que par ses hypothèses. Change-les une par une :

- **Le cache tombe à zéro.** Les 12 000 tokens de chaque appel comptent alors dans la limite, au lieu de 3 000. La capacité passe de 167 à 42 demandes par minute. Quand le [prompt caching](#/m/prompt-caching) cesse de marcher, le coût et la latence montent, et la capacité s'effondre.
- **L'escalade passe de 5 à 2 %.** Les conseillers absorbent 125 demandes par minute. Ils sont alors occupés à 96 %, donc la file s'allonge au moindre à-coup. Comme repère, vise 70 à 80 % d'occupation.
- **Les retries s'ajoutent.** Avec deux nouvelles tentatives par appel, le réglage par défaut du SDK Python, une panne peut tripler le nombre d'appels. La charge monte au pire moment.

Une fois le premier goulot levé, refais le tableau. Quand tes conseillers absorbent plus de 167 demandes par minute, le goulot suivant devient la limite de tokens d'entrée.

::: trap Le composant le plus visible n'est pas le plus contraint
« On va changer de base vectorielle avant le lancement. » Avec 8 % de charge, la recherche est le dernier problème de la liste. Vérifie d'abord, par les chiffres, que le composant à améliorer est celui qui limite.
:::

### Et si la confiance change ?

Un système sûr pour des collègues peut céder dès qu'on l'ouvre à d'autres, à trafic égal. Change une hypothèse de confiance (*trust assumption*) à la fois.

| Ce qui change | Ce qui cède d'abord | La parade |
|---|---|---|
| Le contenu lu était interne, il devient externe (mails, pages web) | **L'outil trop puissant** : un texte piégé peut le faire utiliser | Retirer l'outil, ou exiger un accord humain avant l'effet |
| Un seul client, puis plusieurs | **L'index de recherche** et le **cache de réponses** communs | Un filtre par client posé par ton code, et le client dans la clé du cache |
| Des droits identiques pour tous, puis des droits différents | **Le compte de service unique** | Appeler chaque outil avec les droits de la personne |
| Des utilisateurs honnêtes, puis des malveillants | **La sortie exécutée sans validation** (SQL, HTML, commande) | Traiter cette sortie comme une saisie non fiable : requête paramétrée, encodage, liste de commandes permises |

Un même critère aide dans les quatre cas : cherche d'abord le composant dont **les droits dépassent ceux de la personne servie**.

::: example Un assistant interne ouvert à 40 clients
L'index contient 12 000 documents, soit 300 par client. La recherche ne filtre pas. Pour chaque client, 11 700 documents sur 12 000, soit 97,5 %, appartiennent à quelqu'un d'autre. Un filtre par client ramène ce chiffre à zéro. Ajouter des serveurs n'y changerait rien.
:::

L'OWASP, qui classe les risques des applications LLM, appelle *Improper Output Handling* la sortie exécutée sans validation (LLM10 dans l'édition 2026). Le module [injection et menaces](#/m/injection-menaces) donne le contrôle à poser selon l'endroit où la réponse arrive.

## La maintenance, ou ce qui casse dans six mois

Un système peut se dégrader sans jamais tomber en panne, parce que personne n'entretient l'une de ses parties. Quatre questions révèlent le risque :

1. **Combien d'endroits faut-il modifier** quand une règle métier change ?
2. **Qui est prévenu** quand un document source change ? Si personne ne suit l'âge de l'index, l'assistant affirme des choses fausses avec assurance.
3. **Que se passe-t-il au prochain modèle** ? Sans evals, chaque migration est un pari.
4. **Quel composant n'est compris que par une personne** ?

Chaque composant ajouté a un coût de possession (*cost of ownership*). Pour un second index, un juge ou un agent de plus, compte par exemple une demi-journée d'entretien par mois.

## Choisir par la valeur

Une architecture n'est pas bonne dans l'absolu : elle l'est pour un résultat. Nomme d'abord le résultat que l'entreprise achète.

| Levier | Ce que ça veut dire | Mesure | Architecture favorisée |
|---|---|---|---|
| **Efficacité** (*efficiency*) | Obtenir le même résultat avec moins de moyens | Coût par dossier, temps de traitement | Workflow, petit modèle, traitement par lots |
| **Productivité** (*productivity*) | Faire produire plus à chaque personne | Dossiers par personne et par jour | Assistant, où la personne garde la main |
| **Transformation** | Faire ce qui était impossible avant | Couverture, délai, revenu nouveau | Agent, avec un budget et le droit à l'erreur au début |
| **Coût de la solution** | Construire, faire tourner, maintenir | Coût total sur un an ou trois | Celle qui a le moins de composants |
| **SLA de performance** | Tenir le délai et la disponibilité promis au client | p95, taux de réussite dans le délai | Peu de tours, streaming, fallback prévu |

Pour départager deux améliorations, calcule la valeur du gain : volume × points gagnés × valeur d'une réussite. Gagner quatre points de réussite sur 20 000 factures par mois, à 2 € la réussite, rapporte 1 600 €. Les mêmes quatre points sur 1 500 litiges, à 90 € la réussite, rapportent 5 400 €. Le plus gros volume ne suffit donc pas à choisir.

Ne confonds pas les leviers. Relire 2 % des contrats deux fois plus vite, c'est de l'efficacité. Relire 100 % des contrats, ce que personne ne faisait, c'est de la transformation. Le second projet peut coûter dix fois plus cher et rester le meilleur choix.

### Trouver le levier du décideur

Un projet touche souvent plusieurs de ces leviers, aussi appelés piliers de valeur (*value pillars*). Le levier qui compte est celui de la personne qui décide. Une phrase de l'énoncé le désigne :

| L'énoncé dit | Levier |
|---|---|
| « Réduire le coût par dossier » | Efficacité |
| « Traiter plus de dossiers sans recruter » | Productivité |
| « Offrir ce que personne ne fait » | Transformation |
| « Le budget de fonctionnement est gelé » | Coût de la solution |
| « Des pénalités contractuelles en cas de retard » | SLA de performance |

L'efficacité garde le même volume et baisse la dépense. La productivité garde la même équipe et augmente le volume. Le même projet se défend donc de deux façons. Un assistant ramène un dossier de 30 à 20 minutes, pour 12 000 dossiers par an. À la finance, tu montres 2 000 heures libérées (10 minutes × 12 000 dossiers), soit 80 000 € à 40 € de l'heure. L'argument ne tient que si la dépense baisse vraiment. Au métier, tu montres que la même équipe peut traiter 18 000 dossiers et résorber son retard.

La règle : le levier du décideur choisit la métrique, et les autres deviennent des contraintes.

### Filtrer, puis maximiser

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

::: case Du pilote à toute l'entreprise
**Situation.** Un assistant RH marche bien avec 200 salariés, soit 5 demandes par minute. On l'ouvre à 4 000 salariés, soit 100 demandes par minute attendues. Au test de charge, le p95 passe de 6 à 40 secondes dès 40 demandes par minute. Il n'y a aucune erreur 429, 40 % du quota de tokens est utilisé, et la base vectorielle occupe 12 % de son processeur. L'API de paie accepte 8 connexions, chaque appel prend 4 secondes, et l'agent l'appelle trois fois par demande avec un compte administrateur. Le prompt dit de ne montrer que les données du demandeur. L'équipe propose d'augmenter le quota et de changer de base vectorielle.

**Ce qu'on élimine.** Sans 429 et à 40 % du quota, les tokens ne limitent rien. À 12 % de processeur, la base vectorielle non plus. Les deux achats proposés ne changeraient pas le p95.

**Ce qu'on calcule.** 8 connexions ÷ 4 secondes = 2 appels par seconde, soit 120 par minute. À trois appels par demande, le plafond est de **40 demandes par minute**, exactement là où la courbe décroche.

**Décision, dans cet ordre.** D'abord l'accès : le code vérifie l'identité du salarié et appelle l'API de paie avec ses droits. Sans cela, on ne lance pas. Ensuite la capacité : un seul appel groupé remplace les trois. S'il ne dure pas plus longtemps que l'un d'eux, le plafond passe à 120 demandes par minute. Un cache de dix minutes par salarié ajoute de la marge. Enfin la protection : après 6 secondes sans réponse de la paie, l'assistant abandonne l'appel et répond sans cette donnée.

**Ce qu'on n'a pas fait.** On n'a pas acheté de capacité avant d'avoir trouvé la limite. On n'a pas non plus reporté la question d'accès : elle ne ralentit rien, donc aucun test de charge ne l'aurait montrée.
:::

## Cas complet : concevoir de bout en bout

Voici un cas inventé mais réaliste, du premier e-mail à la décision signée. À chaque étape, **décide avant d'ouvrir la réponse**.

Raclette Palace est un hôtel cinq étoiles, et des entreprises y réservent des séminaires. Il reçoit 300 demandes de groupe par jour, par e-mail. Aujourd'hui, une personne lit la demande, vérifie les chambres et les allergies, calcule un devis et l'envoie. Virginie, la directrice, veut que l'assistant s'en charge.

| Ce que dit Virginie | Ce que cela veut dire |
|---|---|
| « Un groupe qui attend va voir ailleurs » | Une réponse en moins de 2 minutes, pour 95 % des demandes |
| « Le lundi matin, c'est la folie » | 60 demandes entre 9 h et 10 h |
| « Un devis envoyé nous engage » | Un devis faux au-dessus de 5 000 € coûte vraiment de l'argent |
| « Il ne faut pas que ça coûte plus que ça rapporte » | Une demande bien traitée évite 6 € de travail humain |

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
:::

**Étape 3. Où le faire tourner ?** L'hôtel a déjà un serveur, où tournent les réservations. Aucune demande ne dure plus d'une minute, et Claude n'a ni fichier à manipuler, ni programme à lancer.

::: deep Voir la réponse
Le code de l'hôtel appelle la Messages API. Managed Agents, où Anthropic héberge l'agent, apporterait des sessions longues et une sandbox dont personne n'a besoin ici. Claude Code est fait pour des développeurs devant un dépôt.
:::

**Étape 4. Qu'est-ce qui casse le lundi à 9 h ?** Sur 60 demandes, 12 % échouent et vont à une personne. Et 20 % des devis dépassent 5 000 €. Une personne traite 10 devis par heure.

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

- **« Demander un rate limit plus élevé »** ne sert à rien si l'énoncé ne montre aucune erreur 429. Le goulot est ailleurs.
- **« Changer de modèle pour aller plus vite »** ne corrige pas un délai qui vient d'un outil ou d'une file humaine.
- **Oublier les personnes dans le calcul.** Une escalade de 5 % paraît faible. Multiplie-la par le volume et par les minutes.
- **Choisir l'option la plus précise** alors qu'elle dépasse le plafond ou le SLA. Deux points de qualité ne rachètent pas une contrainte violée.
- **Choisir l'option la moins chère par appel** sans compter le coût des échecs.
- **Lancer la grande transformation** sans avoir mesuré son bénéfice dans un pilote.

## Fiche de révision

| À savoir | Règle |
|---|---|
| Lire une architecture | Suis entrée, traitement, sortie, feedback. Pour chacun : tient-il la charge, qui le maintient, qui y a accès ? |
| Capacité d'un composant | Divise sa limite par ce qu'une demande consomme |
| Goulot | Le composant qui a la plus petite capacité, conseillers humains compris |
| Outil lent | Connexions occupées = appels par seconde × durée d'un appel (loi de Little) |
| Capacité de la revue humaine | Personnes ÷ (taux d'escalade × minutes par cas), en demandes par minute. Vise moins de 80 % d'occupation |
| Context window | Elle dépend de la longueur des sessions, pas du trafic |
| Contrôle d'accès | Ton code filtre les données avant Claude, selon l'identité de l'utilisateur. Une consigne du prompt ne suffit pas |
| Nouveaux utilisateurs ou contenus externes | Cherche d'abord le composant qui a plus de droits que la personne servie |
| Levier du décideur | Ce qu'il veut (coût, volume, délai) donne la métrique. Le reste devient une contrainte |
| Exigence déjà tenue | N'y dépense plus rien. Le budget va à celle qui manque |
| Choix entre options | Élimine celles qui violent une contrainte, puis prends la meilleure valeur nette |
| Valeur nette | Taux de réussite × valeur d'une réussite − coût |
| ROI (retour sur investissement) | Compte l'adoption, le temps vraiment réutilisé et la maintenance |
| Analyse de sensibilité | Teste en premier l'hypothèse qui renverserait la décision |
| Pilote | Écris avant de commencer : population, durée, budget, mesure, seuil de succès et critère d'arrêt |
| Choix entre deux améliorations | Compare volume × points gagnés × valeur d'une réussite |

**Le réflexe** : avant d'accepter une amélioration, demande quel composant limite le système, et quel chiffre de l'énoncé le prouve.
