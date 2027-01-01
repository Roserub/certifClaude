---
id: adr
title: "Écrire une décision : l'ADR"
summary: Écrire une décision d'architecture qui répond à chaque contrainte, dit ce qu'elle coûte, ce qu'on ignore, et quand la rouvrir.
intro: "Un ADR est une courte fiche qui garde une décision d'architecture et ses raisons. Dans deux ans, quelqu'un demandera pourquoi : la réponse doit être dans la page."
minutes: 25
objectives: [A6.2]
sources:
  - title: Documenting Architecture Decisions (Michael Nygard)
    url: https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions
  - title: Model deprecations (Claude Docs)
    url: https://platform.claude.com/docs/en/about-claude/model-deprecations
  - title: API and data retention (Claude Docs)
    url: https://platform.claude.com/docs/en/manage-claude/api-and-data-retention
---

## En une minute

- Un **ADR** (*Architecture Decision Record*) fixe une décision : contexte, options, choix, compromis (*trade-offs*), risque résiduel (*residual risk*). Il se lit en cinq minutes.
- Le défaut à chercher d'abord est une contrainte oubliée : une **partie prenante** (*stakeholder*) l'a posée pendant une réunion, et la décision n'en parle pas.
- Pour chaque affirmation sur Claude, dis si elle est **imposée** par le code, **mesurée** par un test (eval) ou **supposée**. N'écris jamais une mesure comme une certitude.
- Un ADR dit aussi **quand le rouvrir** (*review triggers*) : retrait du modèle, prix qui change, fonction nouvelle sur ta plateforme, seuil de qualité franchi, règle qui change.

## Ce que Claude change dans un ADR

Michael Nygard a posé la forme courte de l'ADR en 2011 : une ou deux pages par décision, dans un fichier rangé dans le dépôt du projet. Quand une décision change, on écrit un nouvel ADR. L'ancien reste lisible, avec le statut « remplacé ».

```flow
title: Une décision ne s'efface pas, elle est remplacée
caption: Les deux fiches restent dans le dépôt. On lit la première pour comprendre pourquoi la seconde existe.
dir: LR
node p "ADR-012\nproposé" plain
node a "ADR-012\naccepté" ok
node r "ADR-012\nremplacé par ADR-019" code
node n "ADR-019\naccepté" ok
p -> a "signé"
a -> r "le choix change"
r -> n "renvoie à"
```

Un composant qui repose sur un modèle ajoute trois difficultés.

1. **La preuve est statistique.** « PostgreSQL gère nos transactions » se vérifie dans une documentation. « Claude classe bien nos tickets » se mesure sur un jeu de cas, avec une version, une date et une marge d'erreur.
2. **Le composant a une fin.** Anthropic retire régulièrement ses anciens modèles. Une décision fondée sur les qualités d'un modèle expire avec lui.
3. **Les parties prenantes sont nombreuses.** Juridique, sécurité, finance, exploitation et métier ont chacun une contrainte, souvent exprimée à l'oral pendant le recueil des besoins (*discovery*).

Écris un ADR quand une décision est coûteuse à défaire : plateforme de déploiement, modèle, niveau d'autonomie d'un agent, validation humaine, méthode de recherche des documents, conservation des échanges. Le réglage d'une phrase du prompt n'en mérite pas un.

## Les sections, et leur défaut habituel

| Section | Ce qu'on y met | Défaut habituel |
|---|---|---|
| Statut | Proposé, accepté, abandonné (*deprecated*) ou remplacé (*superseded*) par un autre ADR | Il reste « proposé » alors que le système est en production |
| Contexte | Le besoin, et une ligne par contrainte avec son **porteur**, la partie prenante qui l'exige | Une contrainte connue est oubliée |
| Options | Deux ou trois options crédibles, avec ce qui les élimine | Une seule option est crédible, l'autre est là pour perdre |
| Décision | Une phrase à la voix active | On ne sait pas ce qui est décidé |
| Preuves | Jeu de test, version, date, nombre de cas, intervalle de confiance (*confidence interval*, la marge autour du score) | On lit seulement « les tests sont bons » |
| Compromis | Ce qu'on **gagne** et ce qu'on **perd**, pour qui, avec un ordre de grandeur | Un seul côté est décrit, sans personne nommée ni chiffre |
| Risque résiduel | Ce qui reste possible malgré les contrôles, comment on le détecte et qui l'accepte | On lit « aucun risque identifié » |
| Réouverture | Signaux et dates qui obligent à revoir la décision | La section manque |

::: key
**Compromis** et **risque résiduel** sont différents. Le compromis est certain : tu paies ce prix dès aujourd'hui. Le risque résiduel est possible : il arrivera peut-être, et tu dis comment tu le verras.
:::

Un compromis se lit des deux côtés. Compare ces deux phrases.

| Avant | Après |
|---|---|
| « Sonnet 5.6 est moins cher, mais un peu moins bon. » | « La finance gagne 0,06 euro par ticket, soit 600 euros par mois pour 10 000 tickets. Les clients perdent 2 points de réponses correctes, soit environ 200 réponses de plus à corriger chaque mois. Le support absorbe ce travail. » |

La seconde phrase permet de décider : 600 euros valent-ils 200 corrections ? À dix minutes par correction, le support y passe 33 heures. Le gain revient à 18 euros par heure de correction (600 / 33), sans doute moins que ce que cette heure coûte. La première phrase cache cette question. Pour repérer un mauvais compromis, cherche le côté absent, la personne touchée et le chiffre.

## Trouver la contrainte ignorée

Le programme de l'examen demande de corriger un ADR qui ignore une contrainte. L'ADR paraît propre et bien argumenté, mais une seule phrase des notes de réunion le contredit. La méthode est mécanique.

1. Liste les parties prenantes citées : métier, sécurité, juridique, finance, exploitation, support, utilisateurs.
2. Pour chacune, écris sa contrainte en une ligne vérifiable.
3. Cherche dans l'ADR **où** cette contrainte est satisfaite, ou explicitement acceptée comme non satisfaite.
4. Pour chaque contrainte sans réponse, demande si elle **élimine** l'option choisie, ou si elle ajoute seulement un travail.

Une contrainte est **ferme** (*hard constraint*) quand elle ne se négocie pas, par exemple parce qu'elle vient d'une loi ou d'un contrat. Pour les autres, on peut discuter avec leur porteur.

```flow
title: Une contrainte ferme violée oblige à changer la décision
caption: Le porteur est la partie prenante qui exige la contrainte. Une contrainte ferme vient par exemple d'une loi ou d'un contrat.
dir: TB
node n "Contrainte trouvée\ndans les notes de réunion" data
node q1 "L'ADR y répond-il ?" plain
node ok "Rien à corriger" ok
node q2 "Peut-on la respecter\navec l'option choisie ?" plain
node add "Garder l'option\net écrire le contrôle ajouté" code
node q3 "Contrainte ferme ?" plain
node ch "Changer la décision\npuis écrire le compromis" danger
node acc "Accepter l'écart par écrit\nle porteur signe" human
n -> q1
q1 -> ok "oui"
q1 -> q2 "non"
q2 -> add "oui"
q2 -> q3 "non"
q3 -> ch "oui"
q3 -> acc "non"
```

| Partie prenante | Phrase typique dans les notes | Ce que l'ADR doit montrer |
|---|---|---|
| Juridique | « Aucun échange ne doit être conservé chez un tiers » | Un accord de zero data retention (ZDR), où le fournisseur ne garde pas les échanges après la réponse, et un modèle, une plateforme et des fonctions que cet accord couvre |
| Exploitation | « Pas d'astreinte la nuit » | Un mode dégradé (*degraded mode*) qui démarre seul, et aucune étape qui attend une personne la nuit |
| Finance | « 0,15 euro par dossier au maximum » | Coût mesuré par dossier : la moyenne, et le montant que 95 % des dossiers ne dépassent pas (p95) |
| Sécurité | « Aucun compte partagé vers le CRM » | Un compte réservé à l'agent, avec le minimum de droits |
| Métier | « Les litiges restent traités par une personne » | La règle qui envoie les litiges à une personne, et l'étape où elle valide |

La ZDR a deux limites, à montrer au juridique avant qu'il signe. Anthropic peut quand même garder ce que la loi exige et les échanges signalés par ses systèmes de sûreté. De plus, certaines fonctions sont hors de l'accord, comme l'exécution de code hébergée ou les Skills déposées sur l'API.

::: trap Corriger la forme au lieu du fond
Un schéma, plus de détails ou un comparatif de prix améliorent un ADR. Si une contrainte ferme est violée, aucune de ces améliorations ne suffit. Répare d'abord la contradiction.
:::

## Dire l'incertitude sans se cacher derrière

Classe chaque affirmation sur le système dans l'une de ces trois catégories, et formule-la en conséquence.

| Catégorie | On peut écrire | Preuve attendue |
|---|---|---|
| **Imposé** | « L'outil refuse tout remboursement au-dessus de 100 euros » | Test du code ou des droits |
| **Mesuré** | « 92 % de réponses correctes sur 400 tickets, le 11 janvier » | Jeu de test, version, date, intervalle de confiance |
| **Supposé** | « Nous supposons que la répartition des types de demandes restera proche de celle du pilote » | Un signal surveillé, qui montrera si l'hypothèse devient fausse |

```flow
title: Deux questions suffisent pour classer une affirmation
caption: Une mesure ne vaut que pour ce qui a été testé. Hors de ce cadre, l'affirmation redevient une supposition.
dir: TB
node a "Une phrase sur le système" data
node q1 "Le code empêche-t-il\nle contraire ?" plain
node i "Imposé\npreuve : test du code ou des droits" ok
node q2 "L'as-tu mesuré, dans ce cas\net avec cette version ?" plain
node m "Mesuré\npreuve : jeu, date, intervalle" claude
node s "Supposé\npreuve : un signal à surveiller" human
a -> q1
q1 -> i "oui"
q1 -> q2 "non"
q2 -> m "oui"
q2 -> s "non"
```

Les phrases à corriger ressemblent à ceci :

| Trop sûr | Reformulé |
|---|---|
| « Claude ignore les instructions cachées dans les tickets. » | « Sur 200 tickets piégés, 4 ont détourné la réponse. Aucun n'a déclenché d'action, car l'agent n'a pas d'outil d'écriture sans approbation. » |
| « Le nouveau modèle est plus fiable. » | « Il gagne 3 points sur notre jeu de 400 cas. Avec la marge d'erreur, le gain réel est entre 0 et 6 points. » |
| « Les réponses respectent notre politique. » | « 96 % respectent la politique, selon un modèle qui note les réponses (*LLM-as-judge*), vérifié sur des notes humaines. Les écarts portent surtout sur les délais de livraison. » |

L'excès inverse est aussi un défaut. « Le modèle peut toujours se tromper » n'aide personne à décider. Un bon risque résiduel nomme l'événement, son effet, ce qui le limite, ce qui le détecte et **qui l'accepte**.

Enfin, un score ne vaut que pour la configuration mesurée. Si le modèle ou le prompt change ensuite, l'ancien chiffre ne prouve rien sur la nouvelle version. Relance l'eval, et note les versions à côté du résultat.

::: case Le courrier que personne n'avait testé
**Situation.** Une mutuelle franco-suisse fait trier son courrier par un agent. L'ADR retient Haiku 5.5 : 95 % de courriers bien classés sur 500, pour 0,01 euro par courrier. Le score minimal fixé par le métier (le plancher) est de 90 %. Dans les notes de réunion, la responsable de Zurich dit : « Un tiers de nos courriers est en allemand. » L'ADR est prêt à être signé.

**Ce qu'on élimine.** Le coût et la marge au-dessus du plancher sont bons. Les options sont crédibles, et le compromis est chiffré.

**Ce qui manque.** Les 500 courriers du test sont tous en français. Pour l'allemand, « 95 % » n'est pas une mesure : c'est une supposition écrite comme une mesure. Et la responsable de Zurich n'apparaît nulle part dans la page.

**Décision.** L'équipe teste 300 courriers en allemand. Haiku 5.5 en classe 84 %, sous le plancher. Sonnet 5.6 en classe 93 %, pour 0,03 euro. Le nouvel ADR garde Haiku pour le français et envoie l'allemand à Sonnet. Le compromis est écrit des deux côtés : sur 30 000 courriers par mois, dont 10 000 en allemand, la finance paie 200 euros de plus (0,02 euro par courrier), et Zurich évite environ 900 erreurs de tri (9 points). Le nouvel ADR se rouvre si une troisième langue dépasse 5 % des courriers.

**Ce qu'on n'a pas fait.** Signer en ajoutant « surveiller l'allemand » : la contrainte était connue, donc elle se traite avant. Passer tout le courrier sur Sonnet : le français n'en avait pas besoin, et cela aurait coûté 400 euros de plus par mois (20 000 × 0,02).
:::

## Un ADR complet, avant et après

Une entreprise veut un agent qui répond aux tickets de niveau 1 et propose des remboursements. Les notes de réunion disent : le juridique exige qu'aucun échange ne soit conservé chez le fournisseur ; la finance plafonne le coût à 0,15 euro par ticket ; l'exploitation n'a pas d'astreinte la nuit. Les dates, les scores et les coûts sont fictifs : ils montrent la forme, pas la valeur des modèles.

### Avant

```markdown
# ADR-012 : modèle de l'agent de support
Statut : accepté

## Contexte
Nous voulons automatiser les réponses de niveau 1.

## Décision
Nous utilisons Claude Opus 5.6, le modèle le plus fiable.
L'agent pourra rembourser les clients jusqu'à 100 euros.

## Conséquences
- Les réponses seront exactes et conformes à nos politiques.
- Claude ignorera les instructions malveillantes dans les tickets.
- Le coût sera à surveiller.
```

Les défauts, du plus grave au moins grave :

- **Une contrainte ferme est violée.** Au 26 décembre 2026, Opus 5.6 impose de conserver les échanges 30 jours, sauf pour une organisation admise à l'utiliser sans conservation. L'exigence du juridique est absente, et le choix la contredit.
- **Deux contraintes manquent** : le plafond de coût et la nuit sans astreinte.
- **Deux affirmations sont trop sûres** : l'exactitude et la résistance à l'injection.
- **Cinq sections manquent** : options, preuves, compromis, risque résiduel et réouverture.
- **Le plafond de 100 euros** est annoncé, mais l'ADR ne dit pas quel contrôle l'impose.

### Après

```markdown
# ADR-019 : modèle et autonomie de l'agent de support
Statut : accepté le 14 janvier 2027. Remplace ADR-012.
Décideurs : responsable support, juridique, sécurité, exploitation, finance

## Contexte et contraintes
- Métier : répondre au niveau 1 en moins de 10 minutes.
- Juridique : zero data retention (ZDR) chez le fournisseur. Ferme.
  Exceptions admises : obligation légale, échange signalé pour abus.
- Finance : 0,15 euro par ticket au maximum, en moyenne mensuelle.
- Exploitation : aucune intervention humaine entre 20 h et 7 h.
- Volume prévu : 10 000 tickets par mois.

## Options
A. Opus 5.6 : 94 % de réponses correctes, 0,12 euro par ticket.
   Éliminé : demande une conservation de 30 jours, et notre
   organisation n'est pas admise à l'utiliser sans conservation.
B. Sonnet 5.6 : 92 % de réponses correctes, 0,06 euro par ticket.
C. Haiku 5.5 : 84 %, sous notre plancher de 90 %.

## Décision
Nous utilisons Sonnet 5.6. L'agent rédige et envoie les réponses de
niveau 1. Il propose les remboursements ; une personne les approuve.
Si l'agent tombe la nuit, les tickets restent en file jusqu'au matin.

## Preuves
Jeu de test support-v7 : 400 tickets de décembre, joués une fois chacun.
Notés le 11 janvier 2027 par un modèle juge, lui-même vérifié sur 120 cas
notés par des humains.
Intervalle à 95 % pour l'option B : de 89 à 94 % environ.
Délai mesuré : 95 % des réponses en moins de 3 minutes.

## Compromis acceptés
- Gagné par le juridique : les échanges ne sont pas conservés chez le
  fournisseur, hors exceptions admises.
- Gagné par la finance : 0,06 euro par ticket de moins que l'option A,
  soit 600 euros par mois.
- Perdu par les clients et le support : environ 2 points de réponses
  correctes, soit 200 réponses de plus à corriger par mois.
- Perdu par les clients de nuit : un remboursement demandé à 20 h
  attend 7 h du matin, soit onze heures.

## Risque résiduel
- Réponse fausse envoyée au client. Limite : citation obligatoire,
  refus de répondre sans source. Détection : 200 échanges relus par
  semaine. Accepté par le responsable support.
- Ticket piégé qui oriente une réponse. 4 cas sur 200 en test.
  Limite : à part l'envoi de la réponse, aucune action sans
  approbation. Accepté par la sécurité jusqu'au test d'avril.

## Rouvrir cette décision si
- le taux de réponses correctes passe sous 90 % deux semaines de suite ;
- le coût moyen dépasse 0,12 euro par ticket ;
- une date de retrait est annoncée pour Sonnet 5.6 ;
- un tarif change, ou un modèle moins cher dépasse 90 % sur support-v7 ;
- une option écartée redevient possible, par exemple Opus 5.6 sans
  conservation pour notre organisation (à vérifier le 1er avril 2027) ;
- le juridique assouplit ou durcit la règle de conservation ;
- on veut supprimer l'approbation des remboursements.
```

La borne basse de l'intervalle, 89 %, passe un peu sous le plancher de 90 %. L'ADR le montre au lieu de le masquer, et la première condition de réouverture surveille ce point. C'est ce que demande l'examen : ne pas se dire plus sûr que les mesures.

```flow
title: Un signal défini à l'avance rouvre la décision
caption: Dans les deux cas, l'ADR d'origine reste lisible tel qu'il a été signé.
dir: TB
node d "Décision acceptée\navec preuves datées" ok
node h "Hypothèses et seuils\nrepris dans la supervision" code
node s "Signal\nretrait, dérive, coût, règle" danger
node r "Nouvelle évaluation\nmême jeu, mêmes seuils" claude
node n "Nouvel ADR\nl'ancien passe au statut\n« remplacé » (superseded)" human
node k "Même décision\nnote de revue datée" ok
d -> h
h -> s "seuil atteint ou date annoncée"
s -> r
r -> n "le choix change"
r -> k "le choix tient"
```

### Qui surveille quoi

Un déclencheur que personne ne regarde ne rouvre rien. Donne à chaque déclencheur un responsable et une fréquence.

| Déclencheur | Qui le surveille, et où | Fréquence |
|---|---|---|
| Retrait du modèle | L'équipe plateforme, sur la page des dépréciations | Chaque mois |
| Prix qui change, ou modèle moins cher à qualité égale | La finance et l'équipe plateforme, qui relance l'eval sur le candidat | À chaque sortie de modèle |
| Fonction ajoutée sur ta plateforme | L'architecte, dans les notes de version | Chaque trimestre |
| Dérive de la qualité | Le support, avec le score de l'échantillon relu | Chaque semaine |
| Règle qui change | Le juridique | Dès qu'une loi ou un contrat change, et au moins une fois par an |

Pour un modèle public, Anthropic annonce le retrait au moins 60 jours avant. Cette règle vaut sur l'API Claude et les plateformes qu'Anthropic opère. Amazon Bedrock, et Google Cloud dans sa version gérée par Google, fixent leurs propres dates. L'e-mail d'alerte ne part qu'aux clients de l'API Claude : sur une plateforme cloud, surveille ces dates toi-même.

**Si tu écartes une option parce qu'une fonction manque, écris la date où tu revérifieras.** En décembre 2026, l'outil d'exécution de code hébergé par Anthropic n'est pas proposé avec l'API Messages sur Bedrock. Un ADR qui choisit pour cette raison une sandbox maison ajoute donc : « à revoir le 1er mars, ou dès que Bedrock propose cette fonction ». Sans cette ligne, l'équipe peut entretenir pendant des années une solution maison devenue inutile, et aucune de ses mesures ne l'avertit.

## Pièges d'examen

- **« Accepter l'ADR et surveiller »** ne convient pas quand une contrainte ferme est violée. Surveiller une non-conformité ne la rend pas conforme.
- **« Risque résiduel : aucun »** est presque toujours faux. **« Le modèle peut se tromper »** est trop vague pour être utile.
- **Réécrire un ADR accepté** cache ce qui avait été décidé, et pourquoi. On en écrit un nouveau. Dans l'ancien, seul le statut change.
- **« 92 % de réponses correctes »** sans jeu de test, sans date et sans version ne prouve rien.
- **« À rouvrir si la qualité baisse »** ne déclenche rien : il faut un seuil, une durée et une personne qui décide.

## Fiche de révision

| À savoir | Règle |
|---|---|
| ADR (fiche de décision) | Une décision par fichier, dans le dépôt. On ne la réécrit pas : une nouvelle la remplace, et l'ancienne change de statut |
| Contrainte ignorée | Écris une ligne par partie prenante, puis cherche où l'ADR y répond |
| Contrainte ferme (loi, contrat) violée | Change la décision, n'ajoute pas une note |
| Compromis | Il est certain. Écris le gain et la perte, pour qui, avec un ordre de grandeur |
| Risque résiduel | Il nomme l'événement, son effet, ce qui le limite, ce qui le détecte et la personne qui l'accepte |
| Certitude | Dis si chaque affirmation est imposée par le code, mesurée par un test ou supposée |
| Preuve | Donne le jeu de test, la version, la date, le nombre de cas et l'intervalle de confiance |
| Réouverture | Revois l'ADR à ces signaux : retrait annoncé, prix ou règle qui change, fonction nouvelle sur la plateforme, seuil franchi, autonomie en hausse. Chacun a un responsable et une fréquence |
| Option écartée parce qu'une fonction manque | Écris la date où tu vérifieras si la fonction est arrivée |

**Le réflexe** : devant un ADR, cherche la partie prenante dont la page ne parle pas.
