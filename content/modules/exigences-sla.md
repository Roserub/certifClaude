---
id: exigences-sla
title: Exigences et SLA tenables
summary: Repérer dans un cahier des charges la promesse que l'architecture ne peut pas tenir, puis la réécrire en engagement mesurable ou changer l'architecture.
minutes: 35
objectives: [A6.1]
sources:
  - title: Data residency (Claude Docs)
    url: https://platform.claude.com/docs/en/manage-claude/data-residency
  - title: Reduce hallucinations (Claude Docs)
    url: https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations
  - title: Model deprecations (Claude Docs)
    url: https://platform.claude.com/docs/en/about-claude/model-deprecations
  - title: Service Level Objectives (Google SRE Book)
    url: https://sre.google/sre-book/service-level-objectives/
---

## En une minute

- Une promesse est tenable si quelque chose la **garantit** : ton code, une mesure statistique, ou le contrat d'un fournisseur. Cherche toujours lequel des trois.
- Les promesses à repérer : 100 % d'exactitude, zéro hallucination, réponse identique à chaque fois, latence sous celle du fournisseur, disponibilité au-dessus des dépendances, fonctionnalité absente de la surface, résidence contredite.
- Il y a deux réparations honnêtes : **clarifier l'exigence** ou **changer l'architecture**. Durcir le prompt n'en est pas une.
- Un engagement sur la qualité s'écrit avec un taux, une population, une fenêtre et une méthode de mesure.
- Des dépendances en série se **multiplient** : quatre services à 99,9 % donnent environ 99,6 %.

## Trois sources de garantie

Prends trois phrases d'un même cahier des charges :

1. « L'agent ne remboursera jamais plus de 100 euros. »
2. « Les réponses sont exactes dans 97 % des cas. »
3. « Le service est disponible 99,9 % du temps. »

Elles se ressemblent, mais elles ne reposent pas sur la même chose. La première peut être vraie **à chaque fois**, parce que l'outil de remboursement refuse tout montant supérieur, quoi que demande le modèle. La deuxième ne sera vraie qu'**en moyenne**, sur un jeu de cas défini. La troisième dépend d'entreprises que tu ne diriges pas.

```flow
title: Ce qui rend une exigence vraie décide de ce que tu peux promettre
dir: TB
node e "Exigence écrite\ndans les notes ou le SLA" human
node q "Qui la rend vraie ?" plain
node c "Par construction\ncode, droits, schéma" ok
node s "Par la mesure\ncomportement du modèle" claude
node h "Par un tiers\nAPI, cloud, CRM" ext
node rc "Peut dire « jamais »" ok
node rs "Dit un taux\net comment il est mesuré" claude
node rh "Ne dépasse jamais\nce que le tiers promet" ext
e -> q
q -> c
q -> s
q -> h
c -> rc
s -> rs
h -> rh
```

Tu connais déjà cette distinction. Un admission controller **refuse** un pod non conforme : c'est une propriété par construction. Un SLO de latence décrit une distribution. Un SLA de fournisseur cloud est hérité. Ce qui change avec un LLM, c'est qu'une grande partie du comportement métier passe de la première catégorie à la deuxième. Beaucoup de clients, et beaucoup de juristes, écrivent encore comme si tout était dans la première.

La fraîcheur suit la même règle. Elle est héritée de la source : un index reconstruit chaque nuit ne tiendra jamais une promesse « à la minute près ». Si la promesse compte, ton code lit la donnée à la source au moment de répondre.

::: key
« Jamais » et « toujours » sont réservés à ce que ton code impose. Dès que la phrase parle de ce que le modèle va répondre, il faut un taux.
:::

## Les sept promesses intenables

### 1. « 100 % d'exactitude » et « zéro hallucination »

Le modèle produit du texte probable compte tenu de son contexte. Donner les documents, demander des citations et autoriser « je ne sais pas » réduisent nettement les inventions, sans les supprimer. Même avec une citation qui pointe vers un vrai passage, Claude peut mal l'interpréter. Le module [ancrage](#/m/ancrage) détaille ces techniques.

L'examen aime le client qui dit « nos conseillers humains ne se trompent pas ». Mesure-les. La bonne référence est souvent le **processus actuel**, avec son taux d'erreur réel.

### 2. « La même question donnera toujours la même réponse »

Deux appels identiques peuvent donner deux formulations, et parfois deux conclusions. Régler `temperature` à 0 n'a jamais garanti une sortie identique, et les modèles récents refusent ce paramètre avec une erreur 400.

Demande ce que « identique » veut dire. Les réponses possibles mènent à des architectures différentes.

| Ce que le client veut dire | Ce qui le garantit |
|---|---|
| La même **forme** : mêmes champs, mêmes types | Structured outputs, et une validation dans ton code |
| La même **décision** pour le même dossier | Une règle métier en code ; Claude extrait les faits, le code décide |
| Le même **texte**, au mot près | Une réponse validée, stockée et resservie, sans nouvel appel au modèle |
| Le même **sens** | Un taux d'accord mesuré sur des essais répétés |

Attention à une confusion fréquente : le [prompt caching](#/m/prompt-caching) garde la lecture du prompt, pas la réponse. Il ne rend pas la sortie répétable.

### 3. « Réponse complète en moins de 2 secondes, garanti »

Le temps d'une tâche se décompose : nombre d'appels multiplié par l'attente du premier token (**time to first token**, TTFT), plus les tokens de sortie divisés par la vitesse d'écriture, plus les outils et le réseau. Si le client promet moins que cette somme, aucune optimisation de prompt ne suffira.

```stack
title: Deux secondes suffisent pour le premier token, pas pour la réponse entière
caption: Une demande typique, valeurs d'exemple. La première promesse tombe avant la moitié du travail, la seconde a de la marge.
row "Aujourd'hui : 8 s au total"
seg "Index" 0.6 data "0,6 s"
seg "Attente" 1.2 claude "1,2 s"
mark "premier token : 1,8 s"
seg "Génération" 5 claude "5 s"
seg "Écriture CRM" 1.2 ext "1,2 s"
row "Promesse d'origine : réponse complète en 2 s"
seg "Budget" 2 data "2 s"
seg "il manque 6 s" 6 danger
row "Promesse réécrite : premier token en 2 s, puis streaming"
seg "Tenu" 2 ok "1,8 s sur 2"
seg "le texte s'affiche au fil de l'eau" 6 claude
```

La promesse devient tenable si elle change d'objet : premier token visible en 2 secondes au 95e centile (p95), avec du streaming. Ou si l'architecture change : modèle plus rapide, sortie plus courte, traitement asynchrone avec notification. Tu peux aussi **borner l'attente** par construction : à 10 secondes, un timeout dans ton code coupe et sert une réponse de **fallback**, une réponse de secours prévue d'avance. Tu garantis alors que l'utilisateur obtient quelque chose, pas que Claude a répondu.

**Une promesse de délai inclut les humains de la chaîne.** Une banque veut promettre « tout virement contesté est traité en une heure, jour et nuit ». Claude prépare le dossier en trois minutes, mais le remboursement attend la signature d'un analyste présent de 9 h à 17 h. Une contestation du samedi soir attend lundi, à chaque fois. Un modèle plus rapide n'y change rien. Un taux de 95 % serait trompeur, car le retard touche toujours la même catégorie de demandes. Sépare l'engagement par parcours : ce que le code fait seul est promis à toute heure, ce qu'une personne signe est promis dans ses horaires.

### 4. « Disponibilité supérieure à celle des dépendances »

Si chaque requête doit passer par l'API du modèle, ton service tombe avec elle. La section suivante fait le calcul.

### 5. « Une fonctionnalité que la surface n'a pas »

Les plateformes n'offrent pas toutes les mêmes fonctions. Un cahier des charges impose Amazon Bedrock pour des raisons de contrat cloud, puis décrit une architecture fondée sur l'exécution de code côté serveur et la Files API d'Anthropic. Au 25 décembre 2026, ni l'une ni l'autre n'est offerte sur Bedrock. Les deux exigences se contredisent. Cette matrice bouge souvent : vérifie-la le jour où tu signes, et note la date. Voir [surfaces et runtimes](#/m/surfaces-runtimes).

### 6. « Les données restent dans l'Union européenne »

Deux questions se cachent derrière : où se fait l'**inférence**, et où les données sont **stockées**. Sur l'API Claude, le paramètre `inference_geo` n'accepte aujourd'hui que `us` et `global`, et le stockage d'un workspace est aux États-Unis. Une exigence d'inférence dans l'Union ne peut donc pas être tenue sur cette surface. Aucune ligne de prompt n'y changera rien. Il faut une plateforme où la région se choisit par le endpoint ou le profil d'inférence, comme Bedrock ou Vertex AI, et vérifier que le modèle voulu y est servi. Le piège est réel : au 25 décembre 2026, Bedrock sert Opus 5.5 et Sonnet 5.5 avec un profil `eu`, mais pas encore Opus 5.6 ni Sonnet 5.6.

Même logique pour la rétention. Certains modèles, dont Opus 5.6, exigent 30 jours de conservation et refusent les appels d'une organisation réglée sur zero data retention (ZDR), sauf autorisation d'Anthropic. L'exigence vaut aussi sur les plateformes cloud. « ZDR » et « le modèle le plus puissant » peuvent s'exclure. Voir [conformité](#/m/conformite).

### 7. « Le comportement ne changera pas pendant cinq ans »

Les modèles ont une date de retrait. Après cette date, l'appel échoue. Tu peux figer une version, tu ne peux pas la garder pour toujours. Un contrat long doit prévoir une procédure de migration : réévaluation, seuil d'acceptation, préavis. Voir [migrer de modèle](#/m/migration-modele).

::: trap La promesse qui se cache dans une phrase banale
Les notes de discovery ne disent pas toujours « 100 % ». Cherche les équivalents : « le bot *remplace* la validation du juriste », « aucune erreur *ne pourra* parvenir au client », « réponses *certifiées* », « en temps réel », « comme aujourd'hui, mais automatique ». Traduis chaque phrase en chiffre avant de la juger.
:::

## Calculer la disponibilité composée

Quand une requête a besoin de **tous** les composants, leurs disponibilités se multiplient. Prenons un assistant client, avec des chiffres d'exercice :

| Composant sur le chemin critique | Disponibilité contractuelle |
|---|---|
| Passerelle API | 99,95 % |
| Base vectorielle | 99,9 % |
| CRM | 99,9 % |
| API du modèle | 99,5 % |
| **Produit** | **99,25 %** |

0,9995 × 0,999 × 0,999 × 0,995 = 0,9925. L'écart avec un SLA à 99,9 % est d'un facteur sept, et il ne vient pas d'un bug.

```stack
title: Même avec un modèle de secours, on reste à trois fois l'arrêt autorisé
caption: Minutes d'arrêt sur un mois de 30 jours.
row "Tout en série, 99,25 % : 323 min"
seg "arrêt possible" 323 danger "323 min"
row "Avec un modèle de secours, 99,70 % : 130 min"
seg "arrêt possible" 130 danger "130 min"
seg "évité" 193 plain "193 min"
row "Ce qu'autorise un SLA à 99,9 % : 43 min"
seg "autorisé" 43 ok "43 min"
seg "" 280 plain
```

**Ajouter un modèle de secours aide, mais moins qu'on le croit.** Avec deux chemins vraiment indépendants à 99,5 %, le calcul naïf donne 99,9975 %. En réalité, la bascule échoue parfois, le quota de secours est trop petit, et les deux chemins partagent ta passerelle et ton code. Si la bascule réussit 9 fois sur 10, le bloc modèle atteint 99,95 % et l'ensemble 99,70 %. La base vectorielle et le CRM pèsent maintenant autant que le modèle.

Le vrai levier est donc double : retirer des dépendances du chemin critique, et définir ce qui compte comme **service rendu**. « Le client reçoit une réponse ou un numéro de ticket en 10 secondes » peut tenir à 99,9 %, même quand le modèle est en panne.

```flow
title: Le SLA devient tenable quand la promesse s'arrête avant le modèle
caption: Une panne du modèle, de la recherche ou du CRM retarde la réponse. Elle ne casse plus l'engagement.
dir: TB
node d "Demande" human
group s "SLA à 99,9 %" ok
node p "Passerelle et file\nton code" code
node n "Numéro de ticket\nen 10 secondes au plus" ok
end
group b "Hors du SLA" plain
node m "Modèle, recherche, CRM" ext
node r "Réponse complète" claude
node h "Conseiller\nsi la panne dure" human
end
d -> p
p -> n "tout de suite"
p --> m "quand c'est disponible"
m -> r
m --> h "panne"
```

::: trap Un HTTP 200 n'est pas un succès
Une réponse peut arriver avec un code 200 et être inutilisable : `stop_reason: "refusal"`, sortie coupée par `max_tokens`, contenu faux. Définis l'**événement réussi** : statut 200, `stop_reason` attendu, schéma valide, délai respecté. Sinon ton SLA est vert pendant que les utilisateurs se plaignent.
:::

**Même calcul pour un agent.** S'il enchaîne 20 appels qui réussissent chacun à 99,5 %, la tâche entière aboutit dans environ 90 % des cas sans reprise. Un engagement par appel ne dit donc rien de l'engagement par tâche. Précise l'unité.

## Écrire un SLO probabiliste

Rappel de vocabulaire. Le **SLI** est la mesure. Le **SLO** est l'objectif interne. Le **SLA** est l'engagement envers le client, avec une conséquence. Le SLO doit être plus strict que le SLA, pour que tu réagisses avant de devoir payer.

Un SLO sur le comportement d'un modèle comporte six éléments. S'il en manque un, il n'est pas vérifiable.

| Élément | Question | Exemple |
|---|---|---|
| Indicateur | Qu'est-ce qu'on compte ? | Réponse correcte selon la grille v3 |
| Population | Sur quelles demandes ? | Questions de facturation, en français |
| Seuil | Quel taux ? | Au moins 95 % |
| Fenêtre | Sur quelle durée ? | Mois glissant |
| Méthode | Qui juge, sur combien de cas ? | 1 000 échanges tirés au hasard, juge calibré, 100 relus par un humain |
| Conséquence | Que se passe-t-il en dessous ? | Rollback vers la version précédente, revue sous 5 jours |

Sépare aussi les erreurs selon leur gravité. Un taux global de 97 % est acceptable si les 3 % restants sont des formulations maladroites. Il ne l'est pas si ce sont de mauvais montants. Écris un seuil par **classe d'erreur**, et sors du modèle celles qui doivent être à zéro : un calcul, un plafond, un droit d'accès.

Un taux ne vaut que pour la population mesurée. 95 % en français ne promet rien en finnois. Engage-toi langue par langue, et ajoute une langue au contrat quand elle a été testée.

::: example Combien de cas pour oser un chiffre
Ton évaluation donne 97 bonnes réponses sur 100. L'intervalle de confiance à 95 % va d'environ 91,5 % à 99 %. Promettre 97 % serait parier à pile ou face.

Avec 970 bonnes réponses sur 1 000, l'intervalle va d'environ 95,7 % à 97,9 %. Tu peux t'engager sur 95 %.

Et « zéro hallucination sur 300 cas testés » ne prouve pas zéro. La **règle de trois** dit que le vrai taux peut encore atteindre 3 / 300, soit 1 %. Sur 50 000 échanges par mois, cela ferait jusqu'à 500 erreurs.
:::

```stack
title: Avec 100 cas, promettre 95 % est un pari ; avec 1 000 cas, c'est une marge
caption: La zone colorée est l'intervalle de confiance à 95 %. En rouge, sa partie sous le SLA.
row "Échelle du taux de bonnes réponses"
seg "90 à 92 %" 20 plain
seg "92 à 94 %" 20 plain
seg "94 à 96 %" 20 plain
seg "96 à 98 %" 20 plain
seg "98 à 100 %" 20 plain
row "97 bonnes réponses sur 100"
seg "" 13.7 plain
seg "dès 91,5 %" 36.1 danger
mark "SLA à 95 %"
seg "jusqu'à 99 %" 41.9 ok
seg "" 8 plain
row "970 bonnes réponses sur 1 000"
seg "" 53.9 plain
mark "SLA à 95 %"
seg "" 3.5 plain
seg "95,7 à 97,9 %" 22.2 ok
seg "" 20.4 plain
```

## Les questions de discovery

La discovery est la phase où tu recueilles le besoin avant de concevoir. Une promesse intenable vient souvent d'une question qu'on n'a pas posée.

| Si le client dit | Demande | Ce que la réponse décide |
|---|---|---|
| « Aucune erreur » | Une réponse fausse sur cent : qui la voit, en combien de temps, est-ce réversible ? | Contrôle en code, revue humaine, ou simple taux |
| « Toujours pareil » | Même forme, même décision, même sens ou mêmes mots ? | Schéma, règle, eval ou réponse stockée |
| « Instantané » | Premier token ou réponse complète ? À quel centile, à quelle charge ? | Streaming, modèle, asynchrone |
| « Toujours disponible » | Que fait l'utilisateur pendant une panne ? | Mode dégradé et périmètre du SLA |
| « Données en Europe » | Inférence, stockage, journaux ou support ? Loi, contrat ou préférence ? | Surface, région, contrôles |
| « Comme nos experts » | Quel est leur taux d'erreur mesuré ? | Baseline et seuil |

## Clarifier ou changer l'architecture

Commence par séparer le besoin de sa formulation. Si le besoin est couvert par ce que tu as déjà, clarifie. Si le besoin est ferme et non couvert, change l'architecture. S'il n'est atteignable par aucune architecture, retire l'engagement et dis-le.

```flow
title: Une promesse intenable a trois issues, et aucune n'est un meilleur prompt
dir: TB
node p "Promesse que rien ne garantit" danger
node b "Besoin ferme ?\nloi, sécurité, argent" human
node cl "Clarifier l'exigence\ntaux, centile, périmètre" ok
node a "Une autre architecture\nle garantit-elle ?" plain
node ch "Changer l'architecture\nsurface, code, fallback" ok
node re "Retirer l'engagement\net l'écrire" danger
p -> b
b -> cl "non, formulation"
b -> a "oui"
a -> ch "oui"
a -> re "non"
```

| Situation | Réparation | Pourquoi pas l'autre |
|---|---|---|
| « 100 % exact » pour un brouillon relu par un conseiller | Clarifier : taux de brouillons acceptés sans correction | Le contrôle humain existe déjà |
| « Aucun virement au-dessus du plafond » | Changer : le service de paiement vérifie le plafond | Un taux de 99 % serait inacceptable |
| « Inférence dans l'Union », exigé par la loi, sur l'API Claude | Changer : surface avec région européenne | Reformuler ne rend pas l'obligation négociable |
| « 99,9 % » avec un seul fournisseur à 99,5 % | Les deux : fallback, et service rendu redéfini | Une seule des deux ne suffit pas |

### Clauses avant et après

| Avant | Après |
|---|---|
| Les réponses de l'assistant sont exactes. | Sur les questions de facturation, au moins 95 % des réponses sont jugées correctes selon la grille en annexe, sur un échantillon mensuel aléatoire d'au moins 1 000 échanges. |
| L'assistant n'hallucine pas. | Chaque réponse cite un passage de la base. Sans passage pertinent, l'assistant le dit et propose un conseiller. Le taux de réponses sans appui est inférieur à 2 %, mesuré chaque mois. |
| Deux demandes identiques reçoivent la même réponse. | L'éligibilité est calculée par le moteur de règles et ne dépend pas du modèle. La formulation de l'explication peut varier. |
| Réponse en moins de 2 secondes. | Premier token affiché en 2 secondes ou moins pour 95 % des demandes, jusqu'à 50 demandes simultanées. Au-delà de 15 secondes, une réponse de fallback est servie. |
| Service disponible à 99,9 %. | 99,9 % des demandes reçoivent sous 15 secondes une réponse ou un numéro de prise en charge. Les réponses générées par le modèle visent 99,5 %. |

::: case Le projet de SLA d'un assureur
**Situation.** Un assureur européen prépare un assistant sinistres. Les notes de discovery contiennent cinq points : (1) l'assistant propose une réponse, un gestionnaire la valide ; (2) aucun paiement ne part sans validation humaine ; (3) premier token affiché en 3 secondes au 95e centile, mesuré à 1,4 seconde sur le pilote ; (4) disponibilité de 99,5 % pour la prise en charge des demandes, avec file d'attente en cas de panne du modèle ; (5) la loi applicable impose que l'inférence ait lieu dans l'Union européenne. L'architecture retenue appelle l'API Claude avec `inference_geo` réglé sur `global`.

**Ce qu'on élimine.** Le point 1 ne promet aucune exactitude. Le point 2 est tenu par construction si le paiement exige une approbation côté serveur. Le point 3 a de la marge. Le point 4 porte sur la prise en charge, et la file absorbe la panne du modèle.

**Décision.** Le point 5 est contredit par l'architecture. `global` autorise n'importe quelle région, et cette surface n'offre pas de valeur européenne. L'obligation est légale, donc on ne la reformule pas : on change de surface pour un endpoint limité à l'Union (profil `eu` sur Bedrock, multi-région `eu` sur Vertex AI). On vérifie ensuite que le modèle et les fonctions prévues y sont disponibles, et on refait les mesures de latence.

**Ce qu'on n'a pas fait.** On n'a pas basculé sur `inference_geo: "us"` : c'est plus précis, mais ce n'est pas l'Union. On n'a pas demandé à Claude de « ne pas transférer les données » : le modèle ne choisit pas où il s'exécute. On n'a pas non plus retouché les quatre autres clauses, qui tiennent.
:::

## Pièges d'examen

- **Une seule clause est intenable, les autres sont décoratives.** Teste chaque ligne contre l'architecture décrite. La plus ambitieuse en apparence est parfois tenue par du code.
- **« Ajouter une consigne au system prompt »** ne transforme jamais un taux en garantie.
- **« Prendre le modèle le plus puissant »** améliore un taux, sans l'amener à 100 %. Et cela peut casser la latence ou la rétention.
- **« Promettre et ajuster après la signature »** transforme un problème d'architecture en pénalité contractuelle.
- **« Refuser le projet »** est rarement juste quand une clarification couvre le besoin réel.
- Un SLA sur le **modèle** et un SLA sur le **service** sont deux choses. Le second peut dépasser le premier si un mode dégradé est prévu et si le contrat dit ce qui compte comme service rendu.
- Quand l'obligation est légale, clarifier ne suffit pas : il faut une architecture qui la respecte.

## Fiche de révision

| Promesse | Pourquoi elle casse | Clarification | Changement d'architecture |
|---|---|---|---|
| 100 % exact | Sortie probabiliste | Taux par classe d'erreur, population, méthode | Règle en code, revue humaine sur l'irréversible |
| Zéro hallucination | Réduite, jamais supprimée | Taux de réponses sans appui | Citations, abstention, contrôle d'ancrage |
| Réponse identique | Échantillonnage | Même forme, décision, sens ou texte ? | Schéma, moteur de règles, réponse stockée |
| Latence absolue | Somme des étapes et queue de distribution | Centile, charge, premier token | Streaming, modèle rapide, timeout avec fallback |
| Plus disponible que ses dépendances | Produit des disponibilités | Définir le service rendu | Fallback, file, dépendances hors du chemin critique |
| Fonction absente | Matrice des surfaces | Retirer du périmètre | Changer de surface, ou réaliser la fonction soi-même |
| Résidence, ZDR | Régions et rétention du modèle | Inférence ou stockage ? | Surface régionale, autre modèle |
| Comportement figé | Modèles retirés un jour | Clause de migration | Version figée et evals de non-régression |
| Délai jour et nuit | Une personne signe aux heures ouvrées | Quels cas passent par elle ? | Un engagement par parcours |

**Le réflexe** : pour chaque phrase, demande « qu'est-ce qui rend cela vrai à chaque fois ? ». Si la réponse est « le modèle », écris un taux. Si c'est « un fournisseur », ne promets pas plus que lui. Si c'est « mon code », tu peux dire jamais.
