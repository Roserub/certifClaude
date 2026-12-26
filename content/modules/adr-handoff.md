---
id: adr-handoff
title: ADR et passation opérationnelle
summary: Écrire une décision d'architecture qui dit ce qu'elle coûte et ce qu'on ne sait pas, puis remettre un système que quelqu'un d'autre peut exploiter sans toi.
intro: "Un ADR est une courte fiche qui garde une décision d'architecture et ses raisons. La passation remet le système à ceux qui l'exploiteront."
minutes: 35
objectives: [A6.2, A6.3]
sources:
  - title: Documenting Architecture Decisions (Michael Nygard)
    url: https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions
  - title: Model deprecations (Claude Docs)
    url: https://platform.claude.com/docs/en/about-claude/model-deprecations
  - title: Model IDs and versioning (Claude Docs)
    url: https://platform.claude.com/docs/en/about-claude/models/model-ids-and-versions
  - title: API and data retention (Claude Docs)
    url: https://platform.claude.com/docs/en/manage-claude/api-and-data-retention
  - title: Prompt caching (Claude Docs)
    url: https://platform.claude.com/docs/en/build-with-claude/prompt-caching
  - title: Rate limits (Claude Docs)
    url: https://platform.claude.com/docs/en/api/rate-limits
  - title: Developer API keys (Claude Docs)
    url: https://platform.claude.com/docs/en/manage-claude/api-keys
---

## En une minute

- Un **ADR** (*Architecture Decision Record*) fixe une décision : contexte, options, choix, compromis (*trade-offs*), risque résiduel (*residual risk*). Il se lit en cinq minutes.
- Le défaut à chercher d'abord est une contrainte oubliée : une **partie prenante** (*stakeholder*) l'a posée pendant une réunion, et la décision n'en parle pas.
- Pour chaque affirmation sur Claude, dis si elle est **imposée** par le code, **mesurée** par une eval ou **supposée**. N'écris jamais une mesure comme une certitude.
- Un ADR dit aussi **quand le rouvrir** (*review triggers*) : retrait du modèle, prix qui change, fonction nouvelle sur ta plateforme, seuil de qualité franchi, règle qui change.
- Une passation (*operational handoff*) est complète si une personne d'astreinte (*on-call*) qui n'a jamais vu le projet peut **diagnostiquer, exécuter un rollback et changer de version** sans t'appeler.

## Ce que Claude change dans un ADR

Michael Nygard a posé la forme courte de l'ADR en 2011 : une ou deux pages par décision, dans un fichier rangé dans le dépôt du projet. Quand une décision change, on écrit un nouvel ADR. L'ancien reste lisible, avec le statut « remplacé ».

Un composant qui repose sur un modèle ajoute trois difficultés.

1. **La preuve est statistique.** « PostgreSQL gère nos transactions » se vérifie dans une documentation. « Claude classe bien nos tickets » se mesure sur un jeu de cas, avec une version, une date et une marge d'erreur.
2. **Le composant a une fin.** Anthropic retire régulièrement ses anciens modèles. Une décision fondée sur les qualités d'un modèle expire avec lui.
3. **Les parties prenantes sont nombreuses.** Juridique, sécurité, finance, exploitation et métier ont chacun une contrainte, souvent exprimée à l'oral pendant le recueil des besoins (*discovery*).

Écris un ADR quand une décision est coûteuse à défaire : plateforme de déploiement, modèle, niveau d'autonomie d'un agent, validation humaine, méthode de recherche des documents, conservation des échanges. Le réglage d'une phrase du prompt n'en mérite pas un.

## Les sections, et leur défaut habituel

| Section | Ce qu'on y met | Défaut habituel |
|---|---|---|
| Statut | Proposé, accepté, abandonné (*deprecated*) ou remplacé (*superseded*) par l'ADR n | Il reste « proposé » alors que le système est en production |
| Contexte | Le besoin, et une ligne par contrainte avec son **porteur**, la partie prenante qui l'exige | Une contrainte connue est oubliée |
| Options | Deux ou trois options crédibles, avec ce qui les élimine | Il n'y a qu'un vrai choix, et une option faite pour perdre |
| Décision | Une phrase à la voix active | On ne sait pas ce qui est décidé |
| Preuves | Jeu de test, version, date, nombre de cas, intervalle de confiance (*confidence interval*) | On lit seulement « les tests sont bons » |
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

La seconde phrase permet de décider : 600 euros valent-ils 200 corrections ? À dix minutes par correction, le support y passe 33 heures. Le gain revient à 18 euros par heure de correction, sans doute moins que ce qu'elle coûte. La première phrase cache cette question. Pour repérer un mauvais compromis, cherche le côté absent, la personne touchée et le chiffre.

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
node q2 "Respect possible ?\navec l'option choisie" plain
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
| Exploitation | « Pas d'astreinte la nuit » | Mode dégradé (*degraded mode*) automatique, aucun agent qui bloque un flux nocturne |
| Finance | « 0,15 euro par dossier au maximum » | Coût mesuré par dossier, en moyenne et au p95 |
| Sécurité | « Aucun compte partagé vers le CRM » | Identité propre à l'agent, droits minimaux |
| Métier | « Les litiges restent traités par une personne » | Règle qui envoie les litiges à une personne, et étape de validation |

La ZDR a deux limites, à montrer au juridique avant qu'il signe. Anthropic peut quand même garder ce que la loi exige et les échanges signalés par ses systèmes de sûreté. De plus, certaines fonctions sont hors de l'accord, comme l'exécution de code hébergée ou les Skills déposées sur l'API.

::: trap Corriger la forme au lieu du fond
Un schéma, plus de détails ou un comparatif de prix améliorent un ADR. Si une contrainte ferme est violée, aucune de ces améliorations ne suffit. Répare d'abord la contradiction.
:::

## Dire l'incertitude sans se cacher derrière

Classe chaque affirmation sur le système dans l'une de ces trois catégories, et formule-la en conséquence.

| Catégorie | On peut écrire | Preuve attendue |
|---|---|---|
| **Imposé** | « L'outil refuse tout remboursement au-dessus de 100 euros » | Test du code, droits, politique |
| **Mesuré** | « 92 % de réponses correctes sur 400 tickets, le 11 janvier » | Jeu de test, version, date, intervalle de confiance |
| **Supposé** | « Nous supposons que la répartition des types de demandes restera proche de celle du pilote » | Signal de surveillance qui invaliderait l'hypothèse |

Les phrases à corriger ressemblent à ceci :

| Trop sûr | Reformulé |
|---|---|
| « Claude ignore les instructions cachées dans les tickets. » | « Sur 200 tickets piégés, 4 ont détourné la réponse. Aucun n'a déclenché d'action, car l'agent n'a pas d'outil d'écriture sans approbation. » |
| « Le nouveau modèle est plus fiable. » | « Il gagne 3 points sur notre jeu de 400 cas. L'intervalle de l'écart va de 0 à 6 points. » |
| « Les réponses respectent notre politique. » | « 96 % respectent la politique, selon un juge LLM vérifié sur des notes humaines. Les écarts portent surtout sur les délais de livraison. » |

L'excès inverse est aussi un défaut. « Le modèle peut toujours se tromper » n'aide personne à décider. Un bon risque résiduel nomme l'événement, son effet, ce qui le limite, ce qui le détecte et **qui l'accepte**.

Enfin, un score ne vaut que pour la configuration mesurée. Si le modèle ou le prompt change ensuite, l'ancien chiffre ne prouve rien sur la nouvelle version. Relance l'eval, et note les versions à côté du résultat.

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

- **Une contrainte ferme est violée.** Au 26 décembre 2026, Opus 5.6 demande une conservation de 30 jours, sauf pour une organisation admise à l'utiliser sans conservation. L'exigence du juridique est absente, et le choix la contredit.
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
Jeu de test support-v7, 400 tickets de décembre, un passage chacun,
juge calibré sur 120 cas notés par des humains. Mesuré le 11 janvier 2027.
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

La borne basse de l'intervalle, 89 %, passe un peu sous le plancher de 90 %. L'ADR le montre au lieu de le masquer, et la première condition de réouverture surveille exactement ce point. Le programme demande exactement cela : ne pas se dire plus sûr que les mesures.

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

Pour un modèle public, Anthropic annonce le retrait au moins 60 jours avant. Cette règle vaut sur l'API Claude et les plateformes qu'Anthropic opère. Amazon Bedrock, et Google Cloud dans sa version gérée par Google, fixent leurs propres dates. L'e-mail d'alerte ne part qu'aux clients de l'API Claude : sur une plateforme cloud, surveille toi-même la page.

**Toute option écartée « faute de fonction » devient un déclencheur daté.** En décembre 2026, l'outil d'exécution de code hébergé par Anthropic n'est pas proposé avec l'API Messages sur Bedrock. Un ADR qui choisit pour cette raison une sandbox maison ajoute donc : « à revoir le 1er mars, ou dès que Bedrock propose cette fonction ». Sans cette ligne, l'équipe peut entretenir pendant des années une solution maison devenue inutile, et aucune de ses mesures ne l'avertit.

## Passer la main

Une passation transfère la capacité d'exploiter, pas seulement des documents. L'équipe projet remet le système à l'exploitation, l'équipe qui le reçoit. Le test est simple. Il est 3 heures du matin, le taux de refus vient de doubler, et tu es injoignable. La personne d'astreinte ouvre le dossier. Que peut-elle faire ?

### Ce que contient le dossier

| Élément | Contenu attendu | Ce qui bloque s'il manque |
|---|---|---|
| Architecture | Un schéma, et le chemin d'une requête du début à la fin | On ne sait pas où chercher la panne |
| Hypothèses et ADR | Volumes, langues, types de demandes, ce qui est hors périmètre (*out of scope*) | On ne sait pas si un comportement est anormal |
| Dépendances | API, serveurs MCP, bases, avec version, propriétaire et SLA | On ne peut pas isoler la panne |
| Configuration figée | Identifiant du modèle, effort, cache, prompts, Skills, schémas d'outils | Aucun rollback n'est fiable |
| Evals et seuils | Jeu de test, juge, commande de lancement, seuil d'acceptation (*acceptance threshold*) | Aucun changement ne peut être validé |
| Tableaux de bord et alertes | Liens, valeur **normale** de chaque mesure, seuil, personne qui reçoit l'alerte | On ne sait pas si 4 % de refus est normal |
| Runbooks | Symptôme, vérification, action, escalade | On improvise pendant l'incident |
| Problèmes connus (*known issues*) | Défauts acceptés, contournements, cas où l'agent échoue, travaux reportés | On refait à 3 heures une enquête déjà faite, ou on « corrige » un comportement voulu |
| Secrets et accès | Emplacement, propriétaire, rotation, personne qui accorde l'accès, mais **jamais la valeur** | La prochaine rotation, ou un départ, coupe le service |
| Limites et quotas | Rate limits, plafonds de dépense (celui de ton palier d'usage et le tien), part de chaque tenant | Une montée de charge devient une panne |
| Coûts | Coût par unité de travail, budget, seuil d'alerte | Une dérive se découvre sur la facture |
| Contacts | Métier, sécurité, fournisseur, avec l'autorité de chacun | Personne ne peut décider d'arrêter |
| Dates | Retrait du modèle, fin de bêta, expiration des clés | Le système casse un jour connu d'avance |
| Tâches récurrentes | Rafraîchissement de l'index, exports, scripts : où ils tournent, à quelle heure, quelle alerte si l'un d'eux manque | L'une de ces tâches s'arrête, et les données vieillissent sans aucune erreur |
| Boucle de retour (*feedback loop*) | Où arrivent les réponses signalées comme fausses, qui les trie, comment elles deviennent des cas d'eval | Les signalements se perdent et la qualité baisse sans que personne le voie |

### Transférer les accès

Un agent peut s'arrêter le jour où le compte de son auteur est fermé. Sur l'API Claude, une clé personnelle (*personal key*) cesse de marcher quand son propriétaire quitte l'organisation. Une tâche planifiée cloud de Claude Code appartient, elle aussi, au compte de la personne qui l'a créée. Une clé de **compte de service** (*service account*) porte l'identité du système : elle survit aux départs. Le transfert se fait en quatre gestes, avant ton départ.

1. **Inventorie** ce qui est au nom d'une personne : clés API, tâches planifiées, connecteurs, comptes d'administration de la Console et du cloud.
2. **Recrée** les clés sous un compte de service. Une tâche planifiée cloud reste liée à une personne : recrée-la chez l'exploitation, ou passe-la dans ta CI.
3. **Bascule** : déploie la nouvelle clé, désactive l'ancienne, vérifie que les appels passent encore, puis supprime-la. Une clé désactivée se réactive, une clé supprimée non.
4. **Fais essayer** ses accès à l'exploitation, puis retire les droits de l'équipe projet à une date fixée.

Mieux encore, une identité sans clé : voir [l'identité et les secrets](#/m/identite-secrets).

### Faire sortir les hypothèses que personne n'a écrites

Une hypothèse implicite (*implicit assumption*) est une condition que tout le monde croit vraie et que personne n'a notée. Pour chaque composant, demande : « qu'est-ce qui doit rester vrai pour que cela marche ? » Puis cherche dans l'ADR et dans le prompt les phrases qui comptent sur quelqu'un, comme « le conseiller relit ».

| Hypothèse | Ce qui casse si elle devient fausse | Signal qui la surveille |
|---|---|---|
| Volume prévu | Des erreurs 429 (limite dépassée) arrivent, et la file s'allonge | Part de la limite utilisée à l'heure de pointe |
| Langues des demandes | La qualité devient inconnue, car l'eval n'a jamais testé la nouvelle langue | Répartition des langues |
| Format des documents | Des scans arrivent à la place de PDF avec du texte, et l'extraction échoue | Part de documents sans texte extractible |
| Fraîcheur de l'index | Les réponses sont périmées, sans aucune erreur visible | Âge du dernier rafraîchissement |
| Droits du compte de service | S'ils s'élargissent, un incident fait plus de dégâts. S'ils sont retirés, l'agent s'arrête | Revue des droits, part de 403 par outil |
| Relecture humaine | Plus personne ne relit, et les erreurs partent | Part de réponses modifiées, temps passé par relecture |

Vérifie surtout la dernière ligne. L'ADR accepte un risque parce qu'une personne relit. Si 99 % des réponses sont validées en deux secondes, cette protection n'existe plus.

### Figer ce qui définit le comportement

En GitOps, tu ne déploies pas `latest`. Le comportement et le coût d'un système Claude dépendent de plusieurs éléments qui changent séparément : le modèle et son effort, le prompt, les réglages de cache, les outils, les Skills et l'index de recherche. Regroupe-les, avec l'eval et son juge, dans un **manifeste de version** (*release manifest*), comme un lockfile.

```yaml
release: support-agent 2.4.0
modele:
  id: claude-sonnet-5-6
  effort: medium
  retrait: pas avant le 21/12/2027   # page relue chaque mois
prompts:
  system: prompts/system.md@9f3c2e1
cache:
  breakpoint: fin du system prompt   # rien de variable avant
  duree: 5m                          # ou 1h
  lecture_normale: 0.85              # part de l'entrée relue
outils:
  crm-mcp: 1.8.2          # version du serveur, schémas inclus
skills:
  politique-retours: skills/retours@4b7d10e   # commit du dépôt
retrieval:
  index: kb-2027-01-05
eval:
  jeu: support-v7
  juge: juge-support@4    # prompt du juge et modèle du juge
  seuil_correct: 0.90
rollback: support-agent 2.3.2
adr: ADR-019
```

Un identifiant de modèle figé protège d'un changement de version involontaire. Depuis la génération 4.6, un identifiant sans date comme `claude-sonnet-5-6` est déjà une version figée. Pour les modèles plus anciens, sur l'API Claude, le nom court est un alias : fige l'identifiant qui porte la date (*pinning*). L'infrastructure autour du modèle peut quand même évoluer et changer un peu le comportement, donc garde la surveillance. L'identifiant ne protège pas non plus du retrait : une fois le modèle retiré, les appels échouent. Le dossier donne donc la date de retrait, ou « pas avant » tant qu'aucune n'est annoncée, et nomme la personne qui relit la page chaque mois.

La Skill de l'exemple est un dossier du dépôt, figé par son commit. Une Skill déposée sur l'API Claude se fige par son identifiant de version (`skver_…`), au lieu de `latest`. L'ADR-019 exclut cette voie, que la ZDR ne couvre pas.

**Pourquoi noter le cache.** Le prompt caching relit à bas prix le début du prompt, s'il est identique jusqu'au breakpoint, la marque qui ferme la partie gardée. Suppose qu'après ton départ, quelqu'un ajoute l'heure exacte en tête du system prompt. Ce début change alors à chaque requête : rien n'est relu, tout est réécrit. Les réponses restent justes et aucune erreur ne s'affiche. Seule la facture le montre.

Prends un appel à Sonnet 5.6 avec 10 000 tokens en cache, 500 tokens nouveaux et 300 tokens de sortie. Son prix passe de 0,005 à 0,029 dollar, presque six fois plus. Sur ce modèle, écrire un token dans le cache de 5 minutes coûte 25 fois plus que le relire (prix de décembre 2026).

- **La place du breakpoint** dit à l'équipe où ne rien ajouter de variable.
- **La durée** se choisit d'après l'écart entre deux requêtes qui partagent ce début. Sous 5 minutes, prends 5 minutes : chaque lecture relance la durée sans frais. Entre 5 minutes et 1 heure, prends 1 heure, même si l'écriture coûte plus cher.
- **Le taux de lecture normal** (*cache hit rate*) sert d'alerte : s'il chute après un déploiement, l'astreinte fait un rollback.

L'effort se fige pour une raison proche : le changer modifie la qualité et le coût, et peut aussi faire perdre le cache. Voir [le prompt caching](#/m/prompt-caching).

### Des runbooks propres à Claude

Les runbooks classiques couvrent les erreurs 5xx et la latence. Ajoute les pannes propres à Claude.

| Symptôme | Première vérification | Action permise à l'astreinte |
|---|---|---|
| Hausse des 429 | Quelle limite est atteinte : requêtes, tokens d'entrée ou de sortie, montée trop rapide ? | Réduire la concurrence, suspendre les traitements différés |
| Tous les appels échouent d'un coup, en 429 ou en 400 | Le message parle-t-il d'un plafond de dépense ? Sur l'API Claude, celui de ton palier d'usage renvoie un 429, celui que tu as fixé un 400 | Ne pas relancer. Appeler la personne qui peut relever le plafond, activer le mode dégradé |
| Hausse des 529 (API surchargée) | Que dit la page d'état du fournisseur ? | Activer le mode dégradé |
| Hausse de `refusal` (réponse arrêtée pour sûreté) | Le type de demande, le prompt ou le modèle a-t-il changé ? | Faire un rollback, ou basculer vers le modèle de fallback prévu, ou vers une personne |
| Coût par ticket en hausse | Le taux de lecture du cache, l'effort ou le nombre de tours a-t-il bougé ? | Faire un rollback, ou baisser le plafond de tours |
| Qualité en baisse sans erreur | Y a-t-il un nouveau déploiement, un nouvel index, d'autres demandes ? | Lancer l'eval, ouvrir un incident |
| L'agent fait une action nuisible | Quel outil, depuis quand, pour combien de clients ? | Actionner le [kill switch](#/m/incidents), l'interrupteur de cet outil, déjà testé, avec un droit accordé d'avance |

Un interrupteur ne doit couper que ce qui est en cause. Si l'agent partage son compte de service avec la facturation, désactiver ce compte arrête aussi la facturation, et personne n'osera le faire. Donne à l'agent sa propre identité avant la passation.

## Trouver l'élément qui bloque

Un dossier est toujours perfectible. Cherche l'information dont l'absence **empêche d'exploiter** (*blocking gap*). Deux questions la révèlent. L'équipe peut-elle la reconstruire seule, en lisant le code ou la console ? En aura-t-elle besoin sous pression ?

```matrix
title: Une absence bloque si l'information est urgente et impossible à reconstruire
caption: Chaque case donne des exemples d'informations absentes du dossier. Sous pression : pendant un incident ou avant une échéance.
x "L'équipe peut la reconstruire" "non" "oui"
y "Besoin sous pression" "faible" "fort"
tl "Bloquant" "Seuils d'eval et d'alerte, version de rollback, qui peut accorder l'accès" danger
tr "À écrire vite" "Graphiques, liste des dépendances" code
bl "À recueillir avant ton départ" "Raisons des choix, options écartées" human
br "Facultatif" "Historique des réunions, schémas plus jolis"
```

Ensuite, joue quatre scénarios sur le dossier. Celui qui s'arrête faute d'information montre ce qui manque. Voici le résultat pour le dossier du cas décrit juste après.

| Scénario | Ce que l'équipe cherche | Dans le dossier |
|---|---|---|
| Une panne la nuit | Un runbook et des contacts | Présents |
| Une clé à renouveler | Son emplacement et la procédure | Présents |
| Un modèle retiré | Une eval à relancer et un seuil chiffré | **Absents** : l'équipe doit t'appeler |
| Un prompt à modifier | La même eval et le même seuil | **Absents** : l'équipe doit t'appeler |

::: case Le modèle retiré dans cinq semaines
**Situation.** Une équipe projet remet un agent d'extraction de contrats à l'exploitation. Le dossier contient : le schéma d'architecture, l'ADR, un runbook pour les 429 et les 5xx, l'emplacement des clés dans HashiCorp Vault avec leur procédure de rotation, les quotas, le coût par contrat et les contacts. L'identifiant du modèle est figé. Le retrait de ce modèle, déjà annoncé, tombe dans cinq semaines. Une ligne dit : « La qualité a été validée par le métier en septembre. »

**Ce qu'on élimine.** Les accès, les limites et les pannes courantes sont couverts. Le schéma pourrait être plus détaillé, mais l'équipe peut lire le code. L'ADR existe.

**Ce qui bloque.** Dans cinq semaines, il faudra changer de modèle. L'équipe n'a ni jeu de test, ni juge, ni seuil : « validée par le métier » ne se relance pas. Elle ne pourra pas dire si le nouveau modèle convient.

**Décision.** Avant la signature de la passation, l'équipe projet livre le jeu de contrats annotés, la commande qui lance l'eval, le résultat de référence du modèle actuel, le seuil d'acceptation et la personne du métier qui tranche les cas limites. Elle ajoute un propriétaire et un rappel pour la date de retrait. Puis l'exploitation lance l'eval **elle-même**, une fois, pendant que l'équipe projet est encore là.

**Ce qu'on n'a pas fait.** On n'a pas remplacé la version figée par un code qui prend toujours le dernier modèle : le comportement changerait sans contrôle. On n'a pas prolongé l'astreinte de l'équipe projet : ce délai repousse le problème sans le résoudre.
:::

### Prouver la passation

Une signature montre un accord, pas une capacité. La preuve est une série de gestes exécutés par l'équipe qui reçoit, pendant que l'équipe projet est encore là pour corriger le dossier.

```seq
title: La passation est finie quand l'équipe qui reçoit a tout fait seule
caption: Chaque question posée pendant l'exercice révèle une ligne qui manque au dossier.
actor p "Équipe projet" code
actor d "Dossier" data
actor e "Exploitation" human
p -> d "écrit"
e -> d "lit, sans aide orale"
e -> e "lance l'eval"
e -> e "exécute un rollback"
e -> e "renouvelle une clé"
e --> p "questions restées sans réponse"
p -> d "complète le dossier"
note p,e "on signe quand il ne reste aucune question" ok
```

### Checklist de passation

- Les hypothèses sont écrites, chacune avec son signal, ainsi que ce qui est hors périmètre. Le dossier renvoie à l'ADR en vigueur.
- Chaque dépendance a une version, un propriétaire et un comportement prévu en cas de panne.
- Le manifeste fige modèle, effort, cache, prompts, outils, Skills, index et juge.
- Le rollback a été **exécuté** par l'équipe qui reçoit.
- L'eval se lance avec une commande, et le seuil d'acceptation est chiffré.
- Les runbooks couvrent 429, 529, plafond de dépense, `refusal`, coût et qualité.
- Chaque mesure du tableau de bord a sa valeur normale, son seuil et une personne qui reçoit l'alerte.
- Les problèmes connus et leurs contournements sont listés.
- Les secrets sont référencés, jamais copiés. La rotation a un propriétaire.
- Aucun accès ne dépend du compte d'une personne qui part. L'exploitation a essayé les siens.
- Les limites, le plafond de dépense et le coût par unité sont notés avec leur seuil d'alerte.
- Les dates de retrait et d'expiration sont dans un calendrier suivi.
- Une personne nommée peut décider d'arrêter le système.

## Pièges d'examen

- **« Accepter l'ADR et surveiller »** ne convient pas quand une contrainte ferme est violée. Surveiller une non-conformité ne la rend pas conforme.
- **« Risque résiduel : aucun »** est presque toujours faux. **« Le modèle peut se tromper »** est trop vague pour être utile.
- **Réécrire un ADR accepté** cache ce qui avait été décidé, et pourquoi. On en écrit un nouveau. Dans l'ancien, seul le statut change.
- **Un mot de passe dans le dossier** est une faute de sécurité, même si le dossier est « interne ».
- **« Ajouter de la documentation »** est trop général. La bonne réponse nomme l'élément absent et l'action qu'il empêche.
- **« Le code est la documentation »** ne donne ni les seuils, ni les raisons, ni l'autorité de décision.
- **Une version de modèle figée sans date de retrait** donne une fausse impression de stabilité.
- **Une clé au nom d'un collègue** marche le jour de la passation, et s'arrête le jour de son départ.

## Fiche de révision

| À savoir | Règle |
|---|---|
| ADR | Une décision par fichier, dans le dépôt. On ne la réécrit pas : une nouvelle la remplace, et l'ancienne change de statut |
| Contrainte ignorée | Écris une ligne par partie prenante, puis cherche où l'ADR y répond |
| Contrainte ferme violée | Change la décision, n'ajoute pas une note |
| Compromis | Il est certain. Écris le gain et la perte, pour qui, avec un ordre de grandeur |
| Risque résiduel | Il nomme l'événement, son effet, sa limite, sa détection et la personne qui l'accepte |
| Certitude | Chaque affirmation est imposée, mesurée ou supposée |
| Preuve | Jeu de test, version, date, nombre de cas, intervalle de confiance |
| Réouverture | Retrait annoncé, prix qui change, fonction nouvelle sur la plateforme, seuil franchi, règle qui change, autonomie en hausse. Chaque déclencheur a un responsable et une fréquence |
| Option écartée faute de fonction | Elle devient un déclencheur daté |
| Hypothèse implicite | Écris ce qui doit rester vrai, ce qui casse sinon, et le signal qui le montre |
| Dossier de passation | Il contient aussi les tableaux de bord (valeur normale, seuil, destinataire) et les problèmes connus |
| Test de passation | L'astreinte agit seule à 3 heures du matin |
| Manifeste | Modèle et date de retrait, effort, cache, prompts, outils, Skills, index, eval et juge, version de rollback |
| Cache au dossier | Place du breakpoint, durée, taux de lecture normal. Une valeur variable avant le breakpoint multiplie le coût sans aucune erreur |
| Accès | Au nom d'un compte de service, essayés par l'équipe qui reçoit. Ceux de l'équipe projet sont retirés à une date fixée |
| Absence bloquante | L'équipe ne peut pas reconstruire l'information **et** en a besoin sous pression |
| Preuve de passation | L'équipe qui reçoit a lancé l'eval et le rollback elle-même |

**Le réflexe** : devant un ADR, cherche la partie prenante qu'on n'entend pas. Devant une passation, cherche ce que l'équipe ne pourra pas faire le jour où tu n'es plus là.
