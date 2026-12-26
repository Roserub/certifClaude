---
id: incidents
title: Réponse à incident et boucle d'apprentissage
summary: Arrêter le dommage avant de chercher la cause, puis transformer chaque incident en test, en alerte et en action suivie.
minutes: 40
objectives: [D4.2]
sources:
  - title: "Postmortem du 23 avril 2026 (Anthropic Engineering)"
    url: https://www.anthropic.com/engineering/april-23-postmortem
  - title: A postmortem of three recent issues (Anthropic Engineering)
    url: https://www.anthropic.com/engineering/a-postmortem-of-three-recent-issues
  - title: Claude API errors, request ID (Claude Docs)
    url: https://platform.claude.com/docs/en/api/errors
  - title: Rate limits (Claude Docs)
    url: https://platform.claude.com/docs/en/api/rate-limits
  - title: Claude Status, API de la page d'état
    url: https://status.claude.com/api
---

## En une minute

- Un incident LLM peut se dérouler **sans une seule erreur technique** : latence normale, HTTP 200 partout, et des réponses fausses ou des actions indues.
- **Mitiger d'abord (arrêter le dommage), comprendre ensuite.** Le kill switch (interrupteur d'urgence), le rollback et le mode dégradé (service réduit, par exemple en lecture seule) n'ont pas besoin de la cause racine (*root cause*).
- La gravité dépend de l'**irréversibilité** et de la poursuite du dommage, pas du taux d'erreurs.
- Un rollback porte sur un **ensemble versionné** : prompt, modèle, outils, réglages, corpus. Revenir sur le prompt seul peut créer une nouvelle panne.
- L'incident est clos quand il existe un cas de régression, une alerte qui l'aurait vu plus tôt, et des actions avec un responsable et une date.

## Ce qui change avec un système LLM

Un service classique tombe en panne bruyamment : 500, pods en CrashLoopBackOff, latence qui explose. Un agent, lui, peut accorder des remises trop généreuses pendant trois heures avec un tableau de bord entièrement vert.

| Habitude SRE | Ce qui change avec Claude |
|---|---|
| L'alerte part des erreurs et de la latence | Il faut aussi des signaux de **qualité** et d'**action** : refus, réponses sans source, nombre de remboursements |
| On annule le dernier déploiement de code | Le changement peut être un prompt, un index, une description d'outil, un serveur MCP tiers ou un modèle |
| Rétablir le service arrête le dommage | Les courriels envoyés, la mémoire écrite et les fiches modifiées restent |
| Un test reproduit la panne | La panne n'apparaît que dans une **part** des essais. On la rejoue N fois, voir [le diagnostic](#/m/diagnostic) |
| Les logs disent ce qui s'est passé | Il faut la trace complète, avec ses contraintes de confidentialité |

```flow
title: On arrête le dommage à l'étape 3, on comprend à l'étape 6
caption: Mitigation et communication partent en parallèle. La cause racine attend que le dommage soit arrêté.
dir: TB
node d "1. Détecter\nsignal technique, qualité, action" data
node t "2. Trier\ngravité, périmètre" human
node m "3. Mitiger\narrêter le dommage" danger
node c "4. Communiquer\nimpact et prochain point" human
node r "5. Rétablir\nretour progressif, vérifié" ok
node a "6. Comprendre\nrejeu, cause racine" code
node l "7. Apprendre\ntest, alerte, actions" ok
d -> t
t -> m
t -> c
m -> r
c -> r
r -> a
a -> l
```

## Détecter

Le premier signal décide de la durée de l'incident. Range tes signaux en quatre familles, et vérifie que chaque famille a au moins une alerte.

| Famille | Exemples | Ce qu'elle attrape |
|---|---|---|
| **Technique** | 429, 529, 5xx, latence totale, time to first token (TTFT) | Panne du fournisseur, quota, réseau |
| **Contenu** | Taux de refus, réponses coupées, réponses sans citation, score d'un juge LLM sur un échantillon | Régression de prompt, de modèle ou de corpus |
| **Action** | Remboursements par heure, courriels envoyés, écritures refusées | Un agent qui agit trop, ou à tort |
| **Usage** | Tokens par tâche, tours par session, coût par client | Boucle d'agent, abus, cache perdu |

La famille **action** est la plus négligée et la plus parlante. Un compteur métier n'a pas besoin de juger la qualité d'une phrase : quatre fois plus de bons d'achat qu'hier, c'est un incident. La construction des alertes est dans [le monitoring](#/m/monitoring).

Les retours d'utilisateurs forment un cinquième signal, tardif mais honnête. Une hausse des plaintes « moins bon qu'avant » mérite une vérification même si toutes les evals passent. Dans les deux postmortems d'Anthropic cités en source, les premiers signalements sont venus des utilisateurs, alors que les évaluations internes ne reproduisaient pas le problème.

## Trier

Cinq questions, en cinq minutes, dans cet ordre.

1. **Est-ce que ça continue ?** Si oui, chaque minute compte.
2. **Est-ce réversible ?** Une réponse fausse affichée n'est pas un virement.
3. **Qui est touché ?** Tous, un client, une version, une langue.
4. **Qu'est-ce qui a changé ?** Prompt, modèle, outil, index, configuration, trafic.
5. **Chez nous ou chez le fournisseur ?** Compare tes erreurs avec la page d'état.

Pour savoir si le fournisseur est en cause, la page d'état ne suffit pas : fais deux comparaisons. Regarde d'abord la durée des **seuls appels au modèle**, avant et après le début du problème : si elle n'a pas bougé, l'attente vient d'ailleurs, par exemple de la recherche ou d'un outil. Regarde ensuite le **même modèle dans un autre service** qui ne partage pas tes composants : s'il est lent aussi, le modèle ou la plateforme est en cause. Le temps de réponse total, lui, mélange tout et ne désigne personne.

La gravité se note ici de SEV1, la pire, à SEV3 (*severity*). Chaque entreprise a son échelle : écris la tienne avant l'incident.

```matrix
title: Un dommage irréversible ou étendu est un SEV2, les deux à la fois un SEV1
caption: SEV1 est la gravité la plus haute, SEV3 la plus basse. Une fuite de données fait exception : elle est un SEV1 dès la première personne.
x "Dommage" "réversible" "irréversible"
y "Personnes touchées" "peu" "beaucoup"
tl "SEV2" "Réponses fausses à grande échelle. Mitiger dans l'heure." human
tr "SEV1" "Paiements, envois ou suppressions en masse. Couper tout de suite." danger
bl "SEV3" "Qualité dégradée sur un cas rare. Traiter en journée."
br "SEV2, ou SEV1 si fuite" "Un virement à tort est un SEV2. Un seul dossier exposé à un tiers est un SEV1." human
```

::: trap « Seulement 0,3 % des réponses »
Un taux faible rassure à tort. Sur 200 000 conversations par jour, 0,3 % font 600 personnes. Et si l'erreur est une dose de médicament ou une donnée d'un autre client, le premier cas est déjà de trop. Multiplie toujours le taux par le volume, puis par la gravité d'un cas.
:::

## Mitiger avant la cause racine

Tu es tenté d'ouvrir la trace et de corriger le prompt. C'est une erreur de priorité : tu prépares un changement non testé pendant que le dommage continue. Choisis d'abord le geste le plus petit qui **arrête** le dommage.

| Geste | Quand | Ce que tu perds |
|---|---|---|
| **Kill switch d'un outil** | Une action nuit, la conversation reste utile | Une fonction, qu'un humain reprend |
| **Rollback de l'ensemble versionné** | L'incident suit un déploiement | Les améliorations de la version |
| **Mode dégradé** : lecture seule, réponses sourcées uniquement | Cause inconnue, service utile malgré tout | L'autonomie de l'agent |
| **Fallback** vers un autre modèle, une autre région ou une autre plateforme | Le fournisseur est en panne, et la cible est déjà testée | Le cache, et parfois la qualité |
| **Validation humaine temporaire** | Volume faible, actions sensibles | Du temps, pour le client et pour l'équipe |
| **Délestage** (*load shedding*) : refuser ou différer le trafic non prioritaire | La capacité manque | Les demandes les moins urgentes |
| **Suspendre les agents autonomes** | Des agents agissent sans utilisateur, sur un horaire ou un événement | Le travail de fond, à reprendre ensuite |
| **Gel des écritures** : mémoire, index | Contenu empoisonné ou faux qui se propage | La fraîcheur |
| **Arrêt complet** | Fuite de données, action incontrôlée | Le service |

```flow
title: Quatre questions suffisent pour choisir la première mitigation
caption: On suit les questions de haut en bas, jusqu'au premier geste en vert. L'ensemble, c'est le prompt, le modèle, les outils et les réglages déployés avec lui.
dir: TB
node q "Le dommage continue ?" plain
node p "Panne du fournisseur ?" plain
node a "Une action précise en cause ?" plain
node v "Un déploiement récent ?" plain
node b "Fallback\nou file d'attente" ok
node k "Kill switch de l'outil" ok
node r "Rollback de l'ensemble" ok
node g "Mode dégradé\nlecture seule, écritures gelées" ok
node o "Figer les preuves\npuis diagnostiquer" code
q -> p "oui"
q -> o "non"
p -> b "oui"
p -> a "non"
a -> k "oui"
a -> v "non"
v -> r "oui"
v -> g "non"
```

### Deux oublis fréquents

**Les agents que personne ne regarde.** Couper l'interface n'arrête pas les agents lancés chaque nuit ou à chaque nouveau ticket. Coupe leurs déclencheurs, planifiés et événementiels, puis interromps les sessions déjà lancées.

**Le fallback jamais essayé.** Basculer en plein incident vers une cible jamais testée ajoute un second risque au premier : quota jamais accordé, prompt jamais adapté, droits expirés. Sans cible qui reçoit déjà un peu de trafic réel, choisis la file d'attente, le délestage ou le mode dégradé. Voir « Garder le secours en vie » dans [la fiabilité](#/m/fiabilite).

### Ce qu'un kill switch doit être

C'est un interrupteur que le harness lit **à chaque appel**. On le change sans déploiement, par outil et par client. Le contrôle est dans le code : l'outil n'est plus exécuté, et Claude reçoit un résultat clair, par exemple « indisponible, transmets à un conseiller ». Une phrase dans le prompt (« n'utilise plus cet outil ») n'est pas un kill switch.

Rien ne dit qu'un interrupteur jamais essayé fonctionne. Actionne-le lors d'un exercice trimestriel, en production, à une heure calme.

### Ce qu'un rollback doit couvrir

Prompt, identifiant du modèle, définitions d'outils, réglages et version de l'index forment **une seule version**. Si tu reviens au prompt 41 en gardant les outils de la version 42, le prompt parle d'un outil qui n'existe plus. La préparation de cet ensemble est dans [le changement en production](#/m/mcp-prod-changements).

**La durée du retour compte.** Si le prompt est compilé dans l'image, revenir en arrière demande un build et un déploiement, souvent une heure. Range les versions publiées dans une configuration que le service lit à l'exécution : le rollback devient un changement de numéro de version. Garde la revue et les evals à la publication, pas au moment du retour vers une version déjà validée.

Un rollback a trois limites :

- **Les sessions en cours gardent leur configuration.** Avec Managed Agents, une session est attachée à une version de l'agent à sa création. Revenir en arrière protège donc les nouvelles sessions. Dans une session ouverte, on peut changer les outils, pas le modèle ni le system prompt : interromps-la et remplace-la.
- **Le cache repart de zéro**, donc la consommation d'entrée monte pendant quelques minutes. Vérifie ta marge de quota avant de déplacer tout le trafic.
- **Les données écrites restent.** Mémoire, fiches et courriels demandent leur propre réparation.

Répare les **données fausses déjà écrites** avant de fermer l'incident. Retrouve les lignes de la version fautive grâce au numéro de version noté dans les traces, exporte-les, mets-les en quarantaine, puis recalcule-les. Cherche ensuite **qui les a lues** : une règle d'accès ou un autre agent a pu agir d'après elles, et cet effet se corrige à part. Évite de restaurer toute la base : tu effacerais aussi le travail correct fait par d'autres pendant l'incident.

Enfin, **fige les preuves** avant de nettoyer : traces des cas touchés, version déployée, extrait de la mémoire. Purger trop vite supprime la cause avec le symptôme.

## Communiquer

Il y a quatre rôles, que l'on cumule dans une petite équipe : un **responsable d'incident** (*incident commander*) décide, un **technicien** agit, une personne **communique**, une autre **note** l'heure de chaque geste. Celui qui décide ne tape pas les commandes.

Un bon message dit ce que l'utilisateur vit, ce qu'il doit faire et quand tu reparleras. Il ne spécule pas sur la cause.

Le contenu change selon le public, pas les faits.

| Public | Ce qu'il lui faut | Exemple |
|---|---|---|
| **Équipes** : support, technique | Les faits techniques, le geste en cours, la consigne à appliquer | « `issue_voucher` coupé à 14 h 31, rollback en cours. Traitez les demandes de bon à la main » |
| **Direction** | L'impact chiffré, le risque, la décision attendue, la prochaine échéance | « 312 bons émis, environ 14 600 € de trop. À décider avant 17 h : les honorer ou non » |
| **Clients** | L'effet vécu, le contournement, l'heure du prochain point | Le message « utile » ci-dessous |

Tous les messages partent de **la même source de faits**, la chronologie tenue par la personne qui note. **Un seul porte-parole** les envoie. Tant que la cause n'est pas prouvée, écris « cause en cours de vérification ».

::: example Deux messages pour le même incident
**Faible** : « Notre IA a rencontré un problème d'hallucination. Nous enquêtons. »

**Utile** : « Entre 14 h 00 et 14 h 31, l'assistant a accordé des bons d'achat par erreur. L'émission est suspendue, un conseiller traite les demandes. Les bons déjà reçus restent valables. Prochain point à 15 h 30. »
:::

**La page d'état du fournisseur** se trouve sur `status.claude.com`, avec un résumé lisible par une machine (`/api/v2/summary.json`). Utilise-la pour confirmer une hypothèse, pas pour déclencher ton fallback. Elle est mise à jour quand quelqu'un a constaté le problème, donc avec un retard que tu ne connais pas. Une page verte n'écarte donc pas le fournisseur, et une page rouge ne prouve pas que ta panne vient de lui. Si tu passes par Amazon Bedrock ou Google Cloud, consulte aussi la page d'état de ce cloud. Si tu contactes le support, joins les identifiants de requête (`request-id`) : ils permettent de retrouver tes appels.

**Ta page d'état** décrit l'effet pour tes utilisateurs, pas le nom de ton fournisseur. Si des données personnelles ont fui, un délai légal court dès que tu en as connaissance. Préviens le juridique dès le triage, pas à la fin, voir [la conformité](#/m/conformite).

## Un incident complet, minute par minute

Un voyagiste a un assistant qui peut émettre des bons d'achat avec l'outil `issue_voucher`, jusqu'à 200 €. D'habitude, 2 % des conversations en produisent un.

| Heure | Ce qui se passe | Pourquoi |
|---|---|---|
| 14 h 00 | Version 42 déployée à 100 %. Le prompt demande d'être « plus généreux avec les clients mécontents » | Un changement de texte, jugé sans risque |
| 14 h 21 | Alerte : 9 % des conversations émettent un bon. Aucune erreur, latence normale | Un compteur métier surveille les 15 dernières minutes |
| 14 h 24 | L'astreinte ouvre le canal et nomme un responsable | Une seule personne décide |
| 14 h 27 | Triage : ça continue, c'est de l'argent, le bon part par courriel. Page du fournisseur verte. Un déploiement à 14 h 00. **SEV1** | Irréversible, étendu et en cours |
| 14 h 31 | Kill switch sur `issue_voucher`. Les demandes partent vers les conseillers | Le geste le plus petit qui arrête le dommage |
| 14 h 33 | Vérification : zéro bon depuis 14 h 31. Export des traces | Contrôler l'effet, garder les preuves |
| 14 h 38 | Rollback complet vers la version 41 | Le déploiement est suspect, même sans preuve |
| 14 h 50 | Message aux conseillers, puis aux clients. Prochain point à 15 h 30 | Impact, consigne, rendez-vous |
| 15 h 10 | Rejeu de 30 conversations sur la version 41 : taux normal | Vérifier avant de rouvrir |
| 15 h 20 | Outil réactivé sur 5 % du trafic, avec un plafond de 50 € sans approbation | Retour progressif, dommage borné |
| 16 h 00 | Outil réactivé partout. Surveillance renforcée 24 heures | Fin de la mitigation |
| 16 h 30 | Bilan : 312 bons émis en 31 minutes, contre 68 attendus. Environ 14 600 € de trop. Ils seront honorés | Une promesse faite au client engage l'entreprise |
| Lendemain | Cause : la phrase ajoutée, seule, fait passer le taux de 2 à 9 % au rejeu. La nouvelle description d'outil est sans effet | Une variable à la fois |
| J+3 | Postmortem, cinq actions avec responsables | Boucle d'apprentissage |

Regarde où le temps est parti : la détection (*time to detect*) a pris 21 minutes sur 31.

```stack
title: La détection a pris les deux tiers des 31 minutes d'exposition
caption: De 14 h 00, déploiement de la version fautive, à 14 h 31, coupure de l'outil qui émet les bons.
seg "Détection" 21 danger "21 min"
seg "Triage" 6 human "6 min"
seg "Arrêt" 4 ok "4 min"
```

Gagner deux minutes sur le kill switch aurait peu changé. Déployer d'abord sur 5 % du trafic aurait divisé le dommage par vingt environ, pour la même durée de détection. Encore faut-il que l'alerte compare les versions entre elles. Avec 5 % du trafic à 9 % de bons et 95 % à 2 %, la moyenne générale passe de 2 à 2,35 % : l'écart du canary s'y noie.

## Le runbook type

Un runbook s'écrit à froid et se suit à 3 heures du matin, par quelqu'un qui n'a pas conçu le système. Voici un squelette pour un agent.

```text
RUNBOOK  Agent de support : actions anormales
Déclencheur      bons émis > 3 fois la moyenne du même créneau, sur 15 min
Tableau de bord  lien direct, filtré par version déployée

1. ARRÊTER   interrupteur agent.tools.issue_voucher = off   (effet < 1 min)
   Vérifier  compteur de bons à 0 pendant 2 min
2. SITUER    a) déploiement dans les 24 h ? (prompt, modèle, outils, index)
             b) page du fournisseur, taux de 429 / 529 / 5xx
             c) cohorte : version, client, langue, modèle servi
3. DÉCIDER   déploiement récent  : rollback de l'ensemble, version N-1
             fournisseur en panne : fallback testé, sinon file
             contenu douteux      : bloquer les écritures en mémoire
                                    et dans l'index
             rien de clair        : mode lecture seule
4. PRÉSERVER export des traces touchées, version, horodatages
5. PRÉVENIR  conseillers, clients, juridique si données personnelles
6. ROUVRIR   30 cas rejoués sans action anormale, puis 5 %, 25 % et
             100 % du trafic, 20 min à chaque palier
Escalade     SEV1 : responsable d'incident et équipe sécurité, tout de suite
```

Chaque ligne se vérifie. Un runbook qui dit « analyser les logs et corriger » n'aide personne.

### Cinq pannes à préparer

Écris une fiche pour chacune. Les seuils ci-dessous sont des exemples, à fixer selon tes engagements.

| Symptôme | Vérifier | Action | Rollback | Escalader si, à qui |
|---|---|---|---|---|
| **429 en hausse** | Débit, montée trop rapide ou plafond de dépense ? | Voir la fiche complète plus bas | La version, si elle consomme plus de tokens par tâche | Plafond de dépense : tout de suite, à la personne qui peut le relever |
| **529 en hausse** | Tes mesures d'abord, puis la page d'état | Retry borné, puis fallback testé ou file d'attente | Retour par paliers vers le modèle principal | Plus de 15 min malgré le mode dégradé : responsable d'incident |
| **Refus en hausse** (`stop_reason: "refusal"`) | Le prompt, le modèle ou le type de demande a-t-il changé ? | Envoyer ces demandes à un humain | L'ensemble versionné, si le début suit un déploiement | Plus de 30 min au double du taux habituel : responsable de l'agent. Demandes hostiles : équipe sécurité |
| **Qualité en baisse**, sans erreur | Déploiement, index, nouveau type de demandes ? Lancer l'eval | Réponses sourcées uniquement, ou validation humaine | L'ensemble versionné, ou l'index de la veille | Score encore sous le seuil après le rollback : responsable de l'agent |
| **Outil ou serveur MCP en panne** | Les échecs (`is_error`) viennent-ils d'un seul outil ? Le service répond-il hors de Claude ? | Couper cet outil. L'agent dit ce qu'il ne peut pas faire | La version du serveur MCP, si elle vient de changer | Plus de 15 min, ou une écriture au résultat inconnu : équipe qui tient ce service |

Pour l'outil en panne, le danger est la **réponse de mémoire** : sans la base des commandes, Claude peut donner un délai plausible et faux. Ton code renvoie donc un résultat avec `is_error: true` et une consigne claire : « Suivi des commandes indisponible. Dis-le au client, n'estime aucun délai, propose un rappel. »

### La fiche complète pour un 429

Le même code 429 recouvre des causes opposées. Réessayer tout de suite aggrave un dépassement de débit (*rate limit*), et ne sert à rien contre un plafond de dépense (*spend cap*). Commence donc par lire l'erreur.

```text
RUNBOOK  429 en hausse
Déclencheur      429 > 5 % des requêtes pendant 5 min

1. LIRE      error.details.error_code et l'en-tête retry-after
   a) enforced_spend_limit_reached, sans retry-after : DÉPENSE
   b) ramp_limit_exceeded                            : MONTÉE
   c) schema_compilation_rate_limit_exceeded         : SCHÉMAS
   d) autre, le plus souvent avec retry-after        : DÉBIT
2. AGIR      DÉPENSE  arrêter les retries et les lots, appeler la personne
                      qui gère le palier. Attendre ne suffit pas
             MONTÉE   réduire l'envoi, attendre retry-after, puis remonter
                      par étapes
             SCHÉMAS  réutiliser les mêmes schémas, réessayer plus tard
             DÉBIT    attendre retry-after, suspendre les lots, baisser la
                      concurrence de moitié, délester le non prioritaire
3. SITUER    tokens par tâche, taux de cache, client le plus gros
             hausse depuis un déploiement : rollback de l'ensemble
4. VÉRIFIER  429 < 1 % pendant 15 min
5. ROUVRIR   concurrence par paliers de 25 %, 10 min à chaque palier
Escalade     DÉPENSE : tout de suite, responsable du compte
             autres cas, 429 encore > 5 % après 15 min : responsable
             d'incident
```

Le code `enforced_spend_limit_reached` existe sur l'API Messages. Managed Agents renvoie le même 429 sans ce code : reconnais-le à l'absence de `retry-after`.

La remise de ces fiches à l'équipe d'exploitation est traitée dans [l'ADR et la passation](#/m/adr-handoff).

## Apprendre

### Le cas de régression

Une panne réelle est le meilleur cas de test que tu auras, parce que tu ne l'avais pas imaginée. Extrais de la trace la plus petite entrée qui la reproduit, retire les données personnelles, écris le résultat attendu, et ajoute-la à la suite.

Un cas de régression est valable s'il **échoue sur la version fautive** et passe sur la version corrigée. Sans la première vérification, tu as peut-être écrit un test qui passe toujours. Comme la panne n'apparaît que dans une part des essais, exécute le cas plusieurs fois et fixe un seuil de réussite. Ajoute aussi quelques variantes, sinon une correction taillée pour ce seul cas passera le test.

### La couverture du monitoring

Pose une question au postmortem : **quel signal aurait donné l'alerte dix minutes après le début ?** Si ce signal n'existait pas, l'action est de le créer. S'il existait sans être regardé, l'action porte sur le seuil ou le destinataire. S'il a sonné et a été ignoré, réduis le nombre de fausses alertes.

### Le postmortem sans blâme

« Sans blâme » (*blameless*) veut dire qu'on décrit ce que chacun voyait et pourquoi son choix était raisonnable à ce moment. Écrire « Paul a mal relu le prompt » fait taire Paul la prochaine fois et ne corrige rien. Écrire « un changement de prompt part à 100 % sans eval ni canary » désigne ce qu'il faut réparer.

Un bon document contient : l'impact chiffré, la chronologie, la cause racine et les facteurs qui l'ont aggravée, ce qui a bien marché, ce qui n'a tenu qu'à la chance, et les actions.

| Action faible | Action solide |
|---|---|
| « Faire plus attention aux prompts » | Tout changement de prompt passe les evals et un canary, comme du code |
| « Ajouter au prompt : ne sois pas trop généreux » | Plafond de montant imposé par l'outil |
| « Surveiller davantage » | Alerte sur le taux de bons, avec un seuil et un destinataire |
| « Améliorer la documentation » | Kill switch testé chaque trimestre, avec une date et un responsable |

Une action a un **responsable unique, une date et une preuve de fin**. Prévois au moins une action qui évite la panne, une qui la détecte plus tôt et une qui limite le dommage.

```flow
title: Un incident bien traité laisse un test, une alerte et un canary derrière lui
caption: Suite de l'incident des bons d'achat. Le test évite le retour de la panne, l'alerte la détecte plus tôt, le canary limite le nombre de clients touchés.
dir: TB
node i "Traces de l'incident" danger
node c "ÉVITER\ncas de régression" code
node p "DÉTECTER\nalerte sur les bons émis" data
node k "LIMITER\ncanary, 5 % du trafic" human
node g "Gate de CI\nbloque la version fautive" code
node q "Astreinte prévenue\nen quelques minutes" data
node s "Un client sur vingt\nexposé au plus" human
i -> c
i -> p
i -> k
c -> g
p -> q
k -> s
```

::: deep Ce qu'Anthropic a changé après ses propres incidents
Le postmortem d'avril 2026 décrit une consigne de concision ajoutée au system prompt de Claude Code. Des semaines de tests internes n'avaient rien montré. Des essais plus larges, en retirant les lignes une à une, ont révélé une baisse de qualité, et le changement a été annulé. Les engagements publiés rejoignent ce module : évaluer chaque changement de prompt modèle par modèle, laisser un temps d'observation, déployer progressivement, et faire utiliser à plus d'employés la même version que le public. Le postmortem de 2025 ajoute des évaluations de qualité en continu sur la production réelle, pas seulement avant la mise en ligne.
:::

::: case La mémoire qui répète un mauvais lien
**Situation.** Un assistant interne avec mémoire persistante ajoute depuis ce matin, dans 2 % de ses réponses, un lien vers un domaine inconnu. Aucun déploiement depuis neuf jours. Le modèle est inchangé et la page d'état est verte. Un employé a cliqué et saisi son mot de passe.

**Le triage.** Ça continue, et un identifiant est compromis : **SEV1**, et l'équipe sécurité est prévenue. Aucun changement chez nous ni chez le fournisseur, donc la cause est dans les **données** que l'agent lit ou se rappelle.

**Ce qu'on élimine comme première mitigation.** Un rollback du prompt : rien n'a été déployé. Un fallback vers un autre modèle : il lirait la même mémoire. Une consigne « n'affiche pas de liens suspects » : elle dépend du modèle, et l'incident est en cours.

**Décision.** Un filtre dans le code n'affiche plus que les liens vers les domaines d'une liste. Les écritures en mémoire sont gelées. Les entrées créées depuis hier sont copiées pour l'enquête, puis mises en quarantaine. Le mot de passe est réinitialisé. L'analyse montre qu'une page web lue par l'agent contenait une instruction, enregistrée ensuite comme un « fait utile ».

**Après l'incident.** Un cas d'injection par page web entre dans la suite de sécurité. Le contenu externe ne peut plus écrire en mémoire sans validation. Une alerte suit les domaines jamais vus.

**Ce qu'on n'a pas fait.** Vider toute la mémoire : on aurait détruit les preuves et neuf mois de contenu légitime. Le mécanisme de l'attaque est détaillé dans [l'injection](#/m/injection-menaces).
:::

## Pièges d'examen

- **« Identifier la cause racine »** en premier est faux quand le dommage continue. Le premier geste arrête l'action.
- **« Corriger le prompt et redéployer »** pendant l'incident introduit un changement non testé. Le rollback revient à un état connu.
- **« Revenir à l'ancien prompt »** seul est incomplet si les outils ou le modèle ont changé avec lui.
- **« Le taux d'erreurs est normal »** n'exclut rien : un incident de qualité est en HTTP 200.
- **« Attendre la page d'état »** retarde le fallback. Elle confirme, elle ne détecte pas.
- **« Basculer vers l'autre plateforme »** ajoute un risque si elle n'a jamais été essayée. Choisis la file d'attente ou le mode dégradé.
- **« L'interface est coupée, donc tout est arrêté »** oublie les agents planifiés et les sessions en cours.
- **« Rappeler les consignes à l'équipe »** n'est pas une action de postmortem.
- **« Purger la mémoire ou les logs »** avant l'export détruit les preuves.

## Fiche de révision

| À savoir | Règle |
|---|---|
| Ordre | Détecter, trier, mitiger, communiquer, rétablir, comprendre, apprendre |
| Signaux | Technique, contenu, **action**, usage, plus les utilisateurs |
| Triage | Ça continue ? Réversible ? Qui ? Qu'est-ce qui a changé ? Chez qui ? |
| Gravité | SEV1 si le dommage est irréversible et étendu. Une seule fuite de données suffit aussi |
| Action nuisible | Kill switch de l'outil, dans le harness, sans déploiement |
| Après un déploiement | Rollback de l'ensemble : prompt, modèle, outils, réglages, index |
| Fournisseur en panne | Fallback testé ou file d'attente. La page d'état ne fait que confirmer |
| Cause inconnue | Mode dégradé, lecture seule |
| Capacité insuffisante | Délestage : différer ou refuser le trafic non prioritaire |
| Agents autonomes | Couper les déclencheurs, puis interrompre les sessions en cours |
| Outil en panne | Couper cet outil. L'agent dit ce qu'il ne peut pas faire, sans répondre de mémoire |
| 429 | Lire le code d'erreur. Débit ou montée : ralentir. Plafond de dépense : prévenir la personne qui peut le relever |
| Fiche de runbook | Symptôme, vérification, action, rollback, seuil d'escalade (*escalation*) et personne à joindre |
| Données contaminées | Bloquer les écritures en mémoire et dans l'index, copier, mettre en quarantaine |
| Sessions en cours | Elles gardent leur version : les interrompre et les remplacer |
| Message | Impact, consigne, prochain rendez-vous, aucune spéculation. Les mêmes faits pour tous, un seul porte-parole |
| Retour | Rejouer des cas sans action anormale, puis rouvrir par paliers de trafic |
| Données déjà écrites | Isoler par numéro de version, recalculer, chercher qui les a lues |
| Cas de régression | Il échoue sur la version fautive et passe sur la version corrigée |
| Actions du postmortem | Un responsable, une date et une preuve de fin. Éviter, détecter, limiter |

**Le réflexe** : avant de demander « pourquoi ? », demande « est-ce que ça continue, et quel est le plus petit geste qui l'arrête ? ».
