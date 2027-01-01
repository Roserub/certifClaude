---
id: handoff
title: Passer la main sans perdre le service
summary: Remettre un système que quelqu'un d'autre peut surveiller, réparer et faire évoluer sans t'appeler.
intro: "Un operational handoff remet le système à ceux qui l'exploiteront. Il est réussi le jour où ils n'ont plus besoin de toi, même à 3 heures du matin."
minutes: 25
objectives: [A6.3]
sources:
  - title: Model deprecations (Claude Docs)
    url: https://platform.claude.com/docs/en/about-claude/model-deprecations
  - title: Model IDs and versioning (Claude Docs)
    url: https://platform.claude.com/docs/en/about-claude/models/model-ids-and-versions
  - title: Developer API keys (Claude Docs)
    url: https://platform.claude.com/docs/en/manage-claude/api-keys
  - title: Prompt caching (Claude Docs)
    url: https://platform.claude.com/docs/en/build-with-claude/prompt-caching
  - title: Rate limits (Claude Docs)
    url: https://platform.claude.com/docs/en/api/rate-limits
---

## En une minute

- La remise d'un système (*operational handoff*) est complète si la personne d'astreinte (*on-call*), qui n'a jamais vu le projet, peut **diagnostiquer, exécuter un rollback et changer de version** sans t'appeler.
- Les **accès** passent au nom du système, avec un compte de service. Une clé personnelle s'arrête le jour où son propriétaire s'en va.
- Écris les **hypothèses** que tout le monde croit vraies : la langue des clients, le volume, la relecture humaine. Associe à chacune un signal qui avertit si elle devient fausse.
- Un **manifeste de version** est un fichier qui fige ensemble ce qui définit le comportement : modèle, effort, prompt, cache, outils, Skills, index de recherche et modèle juge. Sans lui, aucun rollback n'est fiable.
- Une signature ne suffit pas comme preuve. L'équipe qui reçoit le système lance l'eval et exécute un rollback **elle-même**, pendant que tu es encore là.

## Le test de 3 heures du matin

Un handoff transfère la capacité d'exploiter, pas seulement des documents. L'équipe projet remet le système à l'exploitation, l'équipe qui le reçoit. Le test : il est 3 heures du matin, la part de réponses refusées (*refusal*) vient de doubler, et tu es injoignable. La personne d'astreinte ouvre le dossier. Que peut-elle faire ?

### Ce que contient le dossier

| Élément | Contenu attendu | Ce qui bloque s'il manque |
|---|---|---|
| Architecture | Un schéma, et le chemin d'une requête du début à la fin | L'astreinte ne sait pas où chercher la panne |
| Hypothèses, et ADR (la fiche qui garde chaque décision) | Volumes, langues, types de demandes, ce qui est hors périmètre (*out of scope*) | L'astreinte ne sait pas si un comportement est anormal |
| Dépendances | API, MCP servers, bases, avec version, propriétaire et SLA | L'astreinte ne peut pas isoler la panne |
| Configuration figée | Identifiant du modèle, effort, cache, prompts, Skills, schémas d'outils | Aucun rollback n'est fiable |
| Evals et seuils | Jeu de test, modèle juge, commande de lancement, seuil d'acceptation (*acceptance threshold*) | Aucun changement ne peut être validé |
| Tableaux de bord et alertes | Liens, valeur **normale** de chaque mesure, seuil, personne qui reçoit l'alerte | L'astreinte ne sait pas si 4 % de refusal est normal |
| Runbooks | Symptôme, vérification, action, escalade | L'astreinte improvise pendant l'incident |
| Problèmes connus (*known issues*) | Défauts acceptés, contournements, cas où l'agent échoue, travaux reportés | L'astreinte refait à 3 heures une enquête déjà faite, ou « corrige » un comportement voulu |
| Secrets et accès | Emplacement, propriétaire, rotation, personne qui accorde l'accès, mais **jamais la valeur** | La prochaine rotation, ou un départ, coupe le service |
| Limites et quotas | Rate limits, part de chaque tenant, plafonds de dépense (celui de ton *usage tier*, le palier attribué par Anthropic, et celui que tu as fixé) | Une montée de charge devient une panne |
| Coûts | Coût par unité de travail, budget, seuil d'alerte | Une dérive se découvre sur la facture |
| Contacts | Métier, sécurité, fournisseur, avec l'autorité de chacun | Personne ne peut décider d'arrêter |
| Dates | Retrait du modèle, fin de bêta, expiration des clés | Le système casse un jour connu d'avance |
| Tâches récurrentes | Rafraîchissement de l'index, exports, scripts : où ils tournent, à quelle heure, quelle alerte si l'un d'eux manque | L'une de ces tâches s'arrête, et les données vieillissent sans aucune erreur |
| Boucle de retour (*feedback loop*) | Où arrivent les réponses signalées comme fausses, qui les trie, comment elles deviennent des cas d'eval | Les signalements se perdent et la qualité baisse sans que personne le voie |

## Transférer les accès

Un agent peut s'arrêter le jour où le compte de son auteur est fermé. Sur l'API Claude, une clé personnelle (*personal key*) cesse de marcher quand son propriétaire quitte l'organisation. Une tâche planifiée cloud de Claude Code appartient, elle aussi, au compte de la personne qui l'a créée. Une clé de **compte de service** (*service account*) porte l'identité du système : elle survit aux départs. Le transfert se fait avant ton départ, en quatre gestes.

```flow
title: On coupe l'ancienne clé avant de la supprimer
caption: Si un appel échoue, tu peux réactiver une clé désactivée. Une clé supprimée ne revient pas.
dir: LR
node a "Clé d'une personne" danger
node b "Nouvelle clé\nau nom du système" ok
node c "Ancienne clé\ndésactivée" code
node d "Tout passe encore ?" plain
node e "Ancienne clé\nsupprimée" plain
a -> b "recréer"
b -> c "basculer"
c -> d "attendre"
d -> e "oui"
d -> c "non : réactiver, chercher qui s'en sert"
```

1. **Inventorie** ce qui est au nom d'une personne : clés API, tâches planifiées, connecteurs, comptes d'administration de la Console et du cloud.
2. **Recrée** les clés sous un compte de service. Une tâche planifiée cloud reste liée à une personne : l'exploitation la recrée, ou tu la passes dans ta CI.
3. **Bascule** : déploie la nouvelle clé, désactive l'ancienne, vérifie que les appels passent encore, puis supprime-la.
4. **Fais essayer** ses accès à l'exploitation, puis retire les droits de l'équipe projet à une date fixée.

Mieux encore, passe-toi de clé : voir [l'identité et les secrets](#/m/identite-secrets).

## Faire sortir les hypothèses que personne n'a écrites

Une hypothèse implicite (*implicit assumption*) est une condition que tout le monde croit vraie et que personne n'a notée. Pour chaque composant, demande : « qu'est-ce qui doit rester vrai pour que cela marche ? » Puis cherche dans l'ADR et dans le prompt les phrases qui comptent sur quelqu'un, comme « le conseiller relit ».

| L'hypothèse porte sur | Ce qui casse si elle devient fausse | Signal qui la surveille |
|---|---|---|
| Le volume prévu | Des erreurs 429 (limite dépassée) arrivent, et la file s'allonge | Part de la limite utilisée à l'heure de pointe |
| La langue des demandes | La qualité devient inconnue, car l'eval n'a jamais testé la nouvelle langue | Répartition des langues |
| Le format des documents | Des scans arrivent à la place de PDF avec du texte, et l'extraction échoue | Part de documents sans texte extractible |
| La fraîcheur de l'index | Les réponses sont périmées, sans aucune erreur visible | Âge du dernier rafraîchissement |
| Les droits du compte de service | S'ils s'élargissent, un incident fait plus de dégâts. S'ils sont retirés, l'agent s'arrête | Revue des droits, part de 403 par outil |
| La relecture humaine | Plus personne ne relit, et les erreurs partent chez le client | Part de réponses modifiées, temps passé par relecture |

Vérifie surtout la relecture humaine. Souvent, l'ADR accepte un risque parce qu'une personne relit. Si 99 % des réponses sont validées en deux secondes, cette protection n'existe plus.

## Figer ce qui définit le comportement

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

Un identifiant de modèle figé protège d'un changement de version involontaire. À partir des modèles 4.6, un identifiant sans date comme `claude-sonnet-5-6` est déjà figé (*pinned version*). Pour les modèles plus anciens, sur l'API Claude, le nom court est un alias : écris l'identifiant complet, avec sa date.

Deux limites demeurent. L'infrastructure autour du modèle peut évoluer et changer un peu le comportement, donc garde la surveillance. Et une fois le modèle retiré, les appels échouent. Le dossier donne donc la date de retrait, ou « pas avant » tant qu'aucune n'est annoncée. Il nomme aussi la personne qui relit la page des retraits chaque mois.

La Skill de l'exemple est un dossier du dépôt, figé par son commit. Une Skill déposée sur l'API Claude se fige par son identifiant de version (`skver_…`), au lieu de `latest`. Si ton organisation est en zero data retention (ZDR, aucune conservation des données), cette voie est exclue : l'accord ZDR ne la couvre pas.

**Pourquoi noter le cache.** Le prompt caching relit à bas prix le début du prompt, s'il est identique jusqu'au breakpoint, la marque qui ferme la partie gardée. Suppose qu'après ton départ, quelqu'un ajoute l'heure exacte en tête du system prompt. Ce début change alors à chaque requête : rien n'est relu, tout est réécrit. Si tes requêtes sont indépendantes, aucune erreur ne s'affiche : seule la facture le montre. Dans une conversation suivie, un modèle récent peut aussi répondre par une erreur 400, car son raisonnement (*thinking*) est lié au system prompt de départ.

Prends un appel à Sonnet 5.6 avec 10 000 tokens en cache, 500 tokens nouveaux et 300 tokens de sortie. Son prix passe de 0,005 à 0,029 dollar, presque six fois plus. Sur ce modèle, écrire un token dans le cache de 5 minutes coûte 25 fois plus que le relire (prix de décembre 2026).

```stack
title: Une heure ajoutée en tête du prompt, et l'appel coûte presque six fois plus
caption: Prix d'une même requête isolée à Sonnet 5.6, en millièmes de dollar. Aucune erreur ne s'affiche.
row "Cache relu : 5 millièmes"
seg "cache relu" 1 ok "1"
seg "nouveau texte" 1 human "1"
seg "réponse" 3 claude "3"
seg "économisé" 24 plain "24"
row "Cache perdu : 29 millièmes"
seg "tout est réécrit" 25 danger "25"
seg "nouveau texte" 1 human "1"
seg "réponse" 3 claude "3"
```

- **La place du breakpoint** dit à l'équipe où ne rien ajouter de variable.
- **La durée de vie du cache** se choisit d'après l'écart entre deux requêtes qui partagent ce début. Sous 5 minutes, prends 5 minutes : chaque lecture relance la durée sans frais. Entre 5 minutes et 1 heure, prends 1 heure, même si l'écriture coûte plus cher.
- **Le taux de lecture normal** (*cache hit rate*) sert d'alerte : s'il chute après un déploiement, l'astreinte fait un rollback.

L'effort se fige pour une raison proche : le changer modifie la qualité et le coût, et peut aussi faire perdre le cache. Voir [le prompt caching](#/m/prompt-caching).

## Des runbooks propres à Claude

Les runbooks classiques couvrent les erreurs 5xx et la latence. Ajoute les pannes propres à Claude.

| Symptôme | Première vérification | Action permise à l'astreinte |
|---|---|---|
| Hausse des 429 | Quelle limite est atteinte : requêtes, tokens d'entrée ou de sortie, montée trop rapide ? | Réduire la concurrence, suspendre les traitements différés |
| Tous les appels échouent d'un coup, en 429 ou en 400 | Le message parle-t-il d'un plafond de dépense ? Sur l'API Claude, celui de ton usage tier renvoie un 429, celui que tu as fixé un 400 | Ne pas relancer. Appeler la personne qui peut relever le plafond, activer le mode dégradé (un service réduit, prévu d'avance) |
| Hausse des 529 (API surchargée) | Que dit la page d'état du fournisseur ? | Activer le mode dégradé |
| Hausse de `refusal` (réponse arrêtée pour sûreté) | Le type de demande, le prompt ou le modèle a-t-il changé ? | Faire un rollback, ou basculer vers le modèle de fallback prévu, ou vers une personne |
| Coût par ticket en hausse | Le cache hit rate, l'effort ou le nombre de tours a-t-il bougé ? | Faire un rollback, ou baisser le plafond de tours |
| Qualité en baisse sans erreur | Y a-t-il un nouveau déploiement, un nouvel index, de nouveaux types de demandes ? | Lancer l'eval, ouvrir un incident |
| L'agent fait une action nuisible | Quel outil, depuis quand, pour combien de clients ? | Actionner le [kill switch](#/m/incidents), l'interrupteur qui coupe cet outil. Il a déjà été testé, et l'astreinte a le droit de s'en servir |

Un interrupteur ne doit couper que ce qui est en cause. Si l'agent partage son compte de service avec la facturation, désactiver ce compte arrête aussi la facturation, et personne n'osera le faire. Donne à l'agent sa propre identité avant le handoff.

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

**Décision.** Avant la signature du handoff, l'équipe projet livre le jeu de contrats annotés, la commande qui lance l'eval, le résultat de référence du modèle actuel, le seuil d'acceptation et la personne du métier qui tranche les cas limites. Elle ajoute un propriétaire et un rappel pour la date de retrait. Puis l'exploitation lance l'eval **elle-même**, une fois, pendant que l'équipe projet est encore là.

**Ce qu'on n'a pas fait.** On n'a pas remplacé la pinned version par un code qui prend toujours le dernier modèle : le comportement changerait sans contrôle. On n'a pas prolongé l'astreinte de l'équipe projet : ce délai repousse le problème sans le résoudre.
:::

### Prouver le handoff

Une signature montre un accord, pas une capacité. La preuve est une série de gestes exécutés par l'équipe qui reçoit, pendant que l'équipe projet est encore là pour corriger le dossier.

```seq
title: Le handoff est fini quand l'équipe qui reçoit a tout fait seule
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

### Checklist de handoff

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

- **Un mot de passe dans le dossier** est une faute de sécurité, même si le dossier est « interne ».
- **« Ajouter de la documentation »** est trop général. La bonne réponse nomme l'élément absent et l'action qu'il empêche.
- **« Le code est la documentation »** ne donne ni les seuils, ni les raisons, ni l'autorité de décision.
- **Une version de modèle figée sans date de retrait** donne une fausse impression de stabilité.
- **Une clé au nom d'un collègue** marche le jour du handoff, et s'arrête le jour de son départ.

## Fiche de révision

| À savoir | Règle |
|---|---|
| Hypothèse implicite | Écris ce qui doit rester vrai, ce qui casse sinon, et le signal qui le montre |
| Dossier de handoff | Il contient aussi les tableaux de bord (valeur normale, seuil, destinataire) et les problèmes connus |
| Test de handoff | À 3 heures du matin, l'astreinte diagnostique, fait un rollback et change de version sans t'appeler |
| Manifeste de version | Ce fichier fige ensemble modèle et date de retrait, effort, cache, prompts, outils, Skills, index, eval et juge, version de rollback |
| Cache, dans le dossier | Note la place du breakpoint, la durée et le taux de lecture normal. Une valeur variable avant le breakpoint multiplie le coût, souvent sans erreur |
| Accès | Crée-les au nom d'un compte de service, et fais-les essayer par l'équipe qui reçoit. Retire ceux de l'équipe projet à une date fixée |
| Absence bloquante | Une information manque, l'équipe ne peut pas la reconstruire **et** en a besoin sous pression |
| Preuve de handoff | L'équipe qui reçoit a lancé l'eval et le rollback elle-même |

**Le réflexe** : devant un handoff, cherche ce que l'équipe ne pourra pas faire le jour où tu n'es plus là.
