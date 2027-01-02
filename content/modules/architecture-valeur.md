---
id: architecture-valeur
title: "Évaluer une architecture : ce qui casse en premier"
summary: Suivre la chaîne de bout en bout, vérifier qui a accès à quoi, trouver par le calcul le composant qui cède le premier, et prévoir ce qui vieillira.
intro: "Une architecture est une chaîne de composants. On cherche celui qui lâche en premier, avant d'acheter quoi que ce soit."
minutes: 40
objectives: [A1.2]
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
- Le **contrôle d'accès** se fait dans ton code, avant Claude. Une consigne du prompt ne retient pas une donnée que Claude a déjà reçue.
- Un système peut se dégrader sans panne, quand personne n'entretient ses documents, ses tests ou son feedback.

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

Le cas suivant réunit les deux risques de cette partie : une capacité trop courte, et des droits trop larges.

::: case Du pilote à toute l'entreprise
**Situation.** Un assistant RH marche bien avec 200 salariés, soit 5 demandes par minute. On l'ouvre à 4 000 salariés, soit 100 demandes par minute attendues. Au test de charge, le p95 passe de 6 à 40 secondes dès 40 demandes par minute. Il n'y a aucune erreur 429, 20 % du quota de tokens est utilisé, et la base vectorielle occupe 12 % de son processeur. L'API de paie accepte 8 connexions, chaque appel prend 4 secondes, et l'agent l'appelle trois fois par demande avec un compte administrateur. Le prompt dit de ne montrer que les données du demandeur. L'équipe propose d'augmenter le quota et de changer de base vectorielle.

**Ce qu'on élimine.** Sans 429 et à 20 % du quota, les tokens ne limitent rien : à 100 demandes par minute, on serait encore à la moitié. À 12 % de processeur, la base vectorielle non plus. Les deux achats proposés ne changeraient pas le p95.

**Ce qu'on calcule.** 8 connexions ÷ 4 secondes = 2 appels par seconde, soit 120 par minute. À trois appels par demande, le plafond est de **40 demandes par minute**, exactement là où la courbe décroche.

**Décision, dans cet ordre.** D'abord l'accès : le code vérifie l'identité du salarié et appelle l'API de paie avec ses droits. Sans cela, on ne lance pas. Ensuite la capacité : un seul appel groupé remplace les trois. S'il ne dure pas plus longtemps que l'un d'eux, le plafond passe à 120 demandes par minute. Un cache de dix minutes par salarié ajoute de la marge. Enfin la protection : après 6 secondes sans réponse de la paie, l'assistant abandonne l'appel et répond sans cette donnée.

**Ce qu'on n'a pas fait.** On n'a pas acheté de capacité avant d'avoir trouvé la limite. On n'a pas non plus reporté la question d'accès : elle ne ralentit rien, donc aucun test de charge ne l'aurait montrée.
:::

```stack
title: Un appel groupé fait passer le plafond de la paie au-dessus de la demande
caption: Capacité de l'API de paie, en demandes par minute. Le trait marque les 100 demandes attendues.
row "Trois appels par demande : 40 par minute"
seg "capacité" 40 danger
seg "" 60 plain
mark "100 attendues"
seg "" 20 plain
row "Un appel groupé : 120 par minute"
seg "capacité" 100 ok
mark "100 attendues"
seg "marge" 20 ok
```

## La maintenance, ou ce qui casse dans six mois

Un système peut se dégrader sans jamais tomber en panne, parce que personne n'entretient l'une de ses parties. Quatre questions révèlent le risque :

1. **Combien d'endroits faut-il modifier** quand une règle métier change ?
2. **Qui est prévenu** quand un document source change ? Si personne ne suit l'âge de l'index, l'assistant affirme des choses fausses avec assurance.
3. **Que se passe-t-il au prochain modèle** ? Sans evals, chaque migration est un pari.
4. **Quel composant n'est compris que par une personne** ?

Chaque composant ajouté a un coût de possession (*cost of ownership*). Pour un second index, un juge ou un agent de plus, compte par exemple une demi-journée d'entretien par mois.
Quand la chaîne tient et que quelqu'un l'entretient, il reste à choisir, entre plusieurs options qui tiennent, celle qui rapporte le plus. C'est le module suivant, [Choisir par la valeur](#/m/valeur) : piliers de valeur, plafond de coût ou de SLA, ROI et pilote. Il finit par un cas complet, qui réunit les deux modules.

## Pièges d'examen

- **« Demander un rate limit plus élevé »** ne sert à rien si l'énoncé ne montre aucune erreur 429. Le goulot est ailleurs.
- **« Changer de modèle pour aller plus vite »** ne corrige pas un délai qui vient d'un outil ou d'une file humaine.
- **Oublier les personnes dans le calcul.** Une escalade de 5 % paraît faible. Multiplie-la par le volume et par les minutes.
- **Confier le contrôle d'accès au prompt.** Si l'agent lit avec un compte qui voit tout, une consigne ne suffit pas : le filtre se pose dans la recherche et dans les outils.
- **Prendre un clic « utile » pour une preuve.** Des avis que personne ne lit, ou qui entrent seuls dans l'index, ne ferment pas la boucle de feedback.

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
| Feedback | Une correction devient un test. Rien n'entre dans l'index sans validation |
| Maintenance | Chaque composant a un responsable, et un coût d'entretien |

**Le réflexe** : avant d'accepter une amélioration, demande quel composant limite le système, et quel chiffre de l'énoncé le prouve.
