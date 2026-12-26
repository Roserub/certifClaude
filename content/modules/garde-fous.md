---
id: garde-fous
title: Garde-fous à l'exécution
summary: Fermer un chemin d'abus précis avec le contrôle le plus solide, sans punir les utilisateurs légitimes.
minutes: 40
objectives: [A5.1, D7.1]
sources:
  - title: Mitigate jailbreaks and prompt injections (Claude Docs)
    url: https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/mitigate-jailbreaks
  - title: Refusals and fallback (Claude Docs)
    url: https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback
  - title: Intercept and control agent behavior with hooks (Agent SDK)
    url: https://code.claude.com/docs/en/agent-sdk/hooks
  - title: Configure permissions (Agent SDK)
    url: https://code.claude.com/docs/en/agent-sdk/permissions
  - title: How we contain Claude across products (Anthropic)
    url: https://www.anthropic.com/engineering/how-we-contain-claude
  - title: How we built Claude Code auto mode (Anthropic)
    url: https://www.anthropic.com/research/claude-code-auto-mode
  - title: Next-generation Constitutional Classifiers (Anthropic)
    url: https://www.anthropic.com/research/next-generation-constitutional-classifiers
---

## En une minute

- Un garde-fou est un contrôle **hors du modèle**. Une consigne dans le prompt oriente Claude, elle ne l'empêche de rien.
- Pars du **chemin d'abus** (*abuse path*) : place le contrôle à l'endroit où l'usage abusif et l'usage légitime se séparent le plus nettement.
- Préfère, dans cet ordre : retirer la capacité, borner les droits, poser une règle déterministe, ajouter un classifieur, surveiller.
- Protège l'**irréversible** par une règle déterministe, qui donne toujours le même verdict. Un classifieur laisse passer une part des cas.
- Un filtre se règle avec quatre nombres : la part d'abus dans le trafic, le taux de détection, le taux de faux positifs et le coût de chaque erreur.
- Décide d'avance ce qui se passe quand le garde-fou lui-même **tombe en panne**.

## Le garde-fou commence hors du prompt

Tu écris dans le system prompt : « ne rembourse jamais plus de 200 euros sans validation ». En test, Claude respecte la règle cent fois sur cent. En production, un client colle un long message qui prétend venir du service financier, et un remboursement de 2 000 euros part.

La consigne était utile : elle réduit la fréquence du problème. Mais elle passe par le même canal que l'attaque : du texte, lu par un modèle probabiliste. Un plafond vérifié par l'API de remboursement ne se négocie pas, quoi qu'ait lu Claude.

Une convention d'équipe demande de ne pas déployer d'images `latest`. Un admission controller les refuse.

Entre les deux se trouve le **classifieur** (*classifier*) : un modèle, petit ou spécialisé, qui range chaque texte dans une catégorie (« abus » ou « normal »). Placé devant Claude, c'est un **classifieur d'entrée**. Un **filtre** est plus large : tout contrôle qui bloque un texte, du classifieur à la liste de mots.

| | Consigne dans le prompt | Classifieur | Règle dans le code ou les droits |
|---|---|---|---|
| Nature | Probabiliste | Probabiliste, mesurable | Déterministe |
| Gère les cas flous | Bien | Bien | Mal |
| Résiste à un texte hostile | Peu | En partie | Oui, le texte n'y change rien |
| Rôle adapté | Guider le cas normal | Trier des textes | Interdire l'irréversible |

## Partir du chemin d'abus

Une question d'examen décrit souvent un abus précis et un usage légitime à préserver. Procède en quatre temps.

1. **Écris le chemin** : qui agit, par quelle entrée, avec quel outil, pour quel effet.
2. **Écris l'usage légitime** qui lui ressemble le plus.
3. **Trouve le point où ils divergent.** Est-ce le texte, l'outil, un argument de l'outil, le destinataire ?
4. **Place le contrôle là**, sous la forme la plus déterministe possible.

```flow
title: Plus le contrôle est proche de l'effet, moins il dépend du modèle
caption: En vert, les deux emplacements qui tiennent même si Claude est trompé. Le résultat d'outil repart ensuite vers Claude.
dir: TB
node inp "Entrée\nfiltre, PII, taille" code
node mod "Claude\nconsignes, entraînement" claude
node pre "Avant l'outil\nhook, droits, gate" ok
node out "Sortie\nPII, ancrage, format" code
node exe "Exécution\nsandbox, identité bornée" ok
node eff "Effet externe\ne-mail, paiement, suppression" danger
node res "Résultat d'outil\nfiltre du contenu tiers" code
inp -> mod
mod -> pre "appel d'outil"
mod -> out "réponse"
pre -> exe "autorisé"
exe -> eff
exe -> res
```

Le **gate** du schéma est un point d'arrêt : l'action attend une décision, prise par une règle ou par une personne.

::: example Même abus, trois emplacements
Un assistant RH répond aux questions sur les congés. Un salarié obtient le **salaire d'un collègue** en reformulant sa demande.

- **Liste de mots interdits** à l'entrée, avec « salaire » : elle bloque aussi « comment est calculé mon salaire pendant un congé ? », la question la plus fréquente.
- **Filtre de sortie** qui masque les montants : il casse la même réponse légitime, et un montant écrit en toutes lettres passe.
- **Dans l'outil** `get_payroll` : l'identifiant du salarié vient de la session authentifiée, et l'argument disparaît du schéma. L'abus devient impossible, et l'usage légitime ne change pas.

Les deux demandes ont les mêmes **mots**, mais pas la même **personne concernée** : le contrôle porte donc sur l'identité.
:::

## Les couches et ce qu'elles valent

Aucune couche ne suffit seule : c'est le principe de la défense en profondeur (*defense in depth*). Il ne marche que si les couches échouent pour des raisons **différentes**. Deux classifieurs entraînés sur les mêmes exemples ont les mêmes trous.

| Couche | Arrête | Laisse passer |
|---|---|---|
| Retrait de l'outil | Tout abus de cette capacité | Rien, si aucun autre outil n'offre la même capacité |
| Droits et identité bornés | L'accès hors du périmètre | L'abus à l'intérieur du périmètre |
| Hook avant l'outil | Un argument, un montant ou un destinataire interdit | La même action faite avec un autre outil |
| Sandbox | L'écriture et le réseau hors des limites | Une fuite vers un domaine autorisé |
| Classifieur d'entrée | Les abus courants, le contenu interdit | Les formulations nouvelles, une demande découpée sur plusieurs messages |
| Filtre de sortie | Les PII, les secrets, un format invalide | Une erreur de fond bien écrite |
| Approbation humaine | Une action irréversible et suspecte | Ce qu'une personne fatiguée approuve sans lire |

::: trap Le plafond par action ne suffit pas
Un hook refuse tout remboursement au-dessus de 100 euros. L'agent en fait douze de 95 euros pour le même client, et chaque appel passe. Ajoute un plafond **cumulé** par personne et par période, compté dans ta base par le service de paiement. Le hook voit un appel, le service voit l'historique.
:::

Le **profil de risque** du système décide des couches à mettre en place.

| Système | Pire cas réaliste | Couches prioritaires |
|---|---|---|
| FAQ publique sans outil | Une réponse choquante ou une promesse fausse | Classifieur d'entrée, contrôle d'ancrage en sortie |
| Assistant interne en lecture | Une fuite entre équipes | Droits de l'utilisateur appliqués à la recherche, masquage des PII |
| Agent qui écrit et envoie | Une action envoyée à tort à un client | Hook, plafonds, allowlist de destinataires, gate |
| Agent de code | Une suppression, une fuite de secrets | Sandbox, réseau fermé, identité sans accès à la production |

L'article d'Anthropic sur le confinement (*containment*) de Claude recommande de fixer d'abord les limites de l'**environnement**, puis d'orienter le modèle. Si un secret n'entre jamais dans la sandbox, aucun texte ne peut l'en faire sortir.

### Hooks : la politique dans le code

Dans l'Agent SDK, un hook `PreToolUse` s'exécute avant l'outil. Il peut refuser l'appel, le modifier ou le laisser suivre le circuit normal des permissions. Un refus tient même en mode `bypassPermissions`.

```python
from claude_agent_sdk import ClaudeAgentOptions, HookMatcher

def deny(reason):
    return {"hookSpecificOutput": {"hookEventName": "PreToolUse",
                                   "permissionDecision": "deny",
                                   "permissionDecisionReason": reason}}

# orders : ton client de base de données ; cid : le client de la session authentifiée
def refund_guard(customer_id):                      # vient de la session, pas du modèle
    async def guard(input_data, tool_use_id, context):
        args = input_data["tool_input"]
        order = await orders.get(args["order_id"])  # source de vérité interne
        if order.customer_id != customer_id:
            return deny("commande d'un autre client")
        if args["amount"] > order.refundable:
            return deny("montant supérieur au solde remboursable")
        return {}                                   # pas d'avis : flux normal
    return guard

options = ClaudeAgentOptions(hooks={"PreToolUse": [
    HookMatcher(matcher="mcp__billing__refund",
                hooks=[refund_guard(cid)],
                timeout=5, on_failure="block"),     # panne du contrôle : on bloque
]})
```

Un hook peut aussi agir **après** l'outil. `PostToolUse` peut remplacer le résultat que Claude va lire, ce qui convient pour masquer un numéro de carte ou une adresse. Il arrive trop tard pour empêcher un effet : l'e-mail est déjà parti.

Quand plusieurs hooks donnent un avis, le plus strict gagne : `deny` (refuser), puis `defer` (suspendre l'appel pour le reprendre plus tard), puis `ask` (demander à une personne), puis `allow` (autoriser). Une règle de refus dans la configuration tient même si un hook autorise.

Les hooks ont trois faiblesses :

- **Le matcher filtre des noms d'outils.** Un hook sur `Write` ne voit pas une écriture faite avec `Bash`. De même, une règle de refus sur `rm *` ne reconnaît pas `/bin/rm`. Une denylist de commandes shell se contourne. Un système de fichiers en lecture seule, non.
- **Un hook en échec laisse passer** par défaut (voir plus bas).
- **Un hook asynchrone ne peut rien bloquer** : l'agent a déjà avancé. Réserve-le aux journaux.

### Sandbox : borner ce qui échappe aux règles

La sandbox limite le système de fichiers et le réseau au niveau du système d'exploitation. Elle couvre ce que tu n'as pas prévu, puisqu'elle ne cherche pas à comprendre la commande.

Elle soulage aussi les personnes qui approuvent. Dans son usage interne de Claude Code, Anthropic a mesuré 84 % de demandes d'autorisation en moins avec une sandbox qui limite l'écriture au projet et coupe le réseau par défaut. Un bon confinement **remplace** une partie des gates.

Attention à l'allowlist réseau : autoriser un domaine, c'est autoriser **toutes** ses fonctions. Si ton stockage cloud est joignable, un compte de l'attaquant sur ce même stockage l'est aussi.

### Ce que le classifieur doit lire

Un classifieur qui lit chaque message isolément juge des phrases, pas une intention. Deux formes d'abus lui échappent. Dans une demande **découpée**, chaque message paraît banal, et seul l'ensemble pose problème. Dans une demande **déguisée**, une fiction ou un code remplace les mots attendus.

Prends une pharmacie en ligne. Un client pose cinq questions sur les ordonnances, et chacune ressemble à une question de patient. Lues à la suite, elles cherchent à obtenir un médicament sans prescription. Un autre client demande la même aide « pour un personnage de roman ». Son message a l'air littéraire, mais la réponse servirait telle quelle à un vrai fraudeur.

```stack
title: Le classifieur voit l'abus quand il lit tout l'échange
caption: En couleur, ce que le classifieur lit. En pointillé, ce qu'il ne lit pas.
row "Un message lu : l'abus découpé passe"
seg "Messages 1 à 4" 50 plain "non lus"
seg "Message 5" 20 code "lu"
seg "Réponse" 30 plain "non lue"
row "Messages lus : l'abus déguisé peut passer"
seg "Messages 1 à 5" 70 code "lus"
seg "Réponse" 30 plain "non lue"
row "Tout est lu : les deux abus se voient"
seg "Messages 1 à 5" 70 code "lus"
seg "Réponse" 30 code "lue avant l'affichage"
```

Donne donc au classifieur la **conversation entière et la réponse en préparation**. Sa question devient : « dans cette conversation, cette réponse aide-t-elle à se passer d'ordonnance ? ». Anthropic a remplacé deux classifieurs séparés, un pour l'entrée et un pour la sortie, par un seul qui lit l'échange. Lors de tests d'attaque menés par des humains (*red teaming*), les contournements réussis (*jailbreaks*) ont baissé de plus de moitié, pour 50 % de calcul en plus.

### PII : masquer au bon endroit

Une **PII** (*personally identifiable information*) est une donnée qui identifie une personne : nom, e-mail, IBAN. On peut la masquer (*redaction*) à trois endroits, dans trois buts distincts.

| Emplacement | But | Méthode |
|---|---|---|
| Avant Claude | Ne pas transmettre ce qui est inutile à la tâche | Mettre un pseudonyme stable, comme `[CLIENT_1]`, et garder la table de correspondance chez toi |
| En sortie | Ne pas montrer à un utilisateur la donnée d'un autre | Détecter la donnée, puis vérifier les droits de l'utilisateur |
| Vers les logs | Ne pas y recréer une base de données personnelles | Masquer dans ton processus, avant l'export |

Remplacer par un pseudonyme **stable** conserve le sens : Claude sait que `[CLIENT_1]` apparaît deux fois. Remplacer tout par `***` détruit souvent la tâche. Pour les formats réguliers (IBAN, carte bancaire), une expression régulière, suivie d'un calcul de la clé de contrôle, se trompe peu. Pour les noms et les adresses, il faut un modèle de reconnaissance d'entités nommées (*named entity recognition*, NER), et il en oublie. Ne promets donc jamais un masquage parfait, et ne l'appelle pas anonymisation : un pseudonyme reste réversible.

## Régler un filtre avec un calcul

Un filtre se trompe de deux façons. Un **faux positif** (*false positive*) bloque un message légitime. Un **faux négatif** (*false negative*) laisse passer un abus. Un filtre annoncé à « 95 % de détection (*recall*) et 2 % de faux positifs » a l'air excellent. Tout dépend de la **prévalence**, la part d'abus dans le trafic (*base rate*).

::: example Quatre blocages sur cinq touchent un innocent
Prenons 100 000 messages par jour, dont 0,5 % d'abus : 500 abus et 99 500 messages légitimes.

- Abus bloqués : 95 % de 500 = **475**. Abus manqués : **25**.
- Légitimes bloqués à tort : 2 % de 99 500 = **1 990**.
- **Précision** (*precision*), la part de vrais abus parmi les messages bloqués : 475 / (475 + 1 990) = **19 %**.

Comptons 3 euros par client bloqué à tort, qui contacte le support, et 40 euros par abus manqué.

| Réglage | Détection | Faux positifs | Manqués | Bloqués à tort | Coût par jour |
|---|---|---|---|---|---|
| Aucun filtre | 0 % | 0 % | 500 | 0 | 20 000 € |
| Seuil large | 95 % | 2 % | 25 | 1 990 | 6 970 € |
| Seuil strict | 80 % | 0,2 % | 100 | 199 | 4 597 € |
| Large, puis second examen | 92 % | 0,2 % | 39 | 199 | 2 157 € |

Le meilleur réglage est la **cascade** : un premier filtre rapide et large, puis un examen plus coûteux sur les seuls 2 465 messages signalés.
:::

```stack
title: Sur 100 messages bloqués, combien sont de vrais abus ?
caption: Le filtre seul bloque surtout des innocents. Le second examen inverse la proportion.
row "Filtre large seul : 2 465 blocages"
seg "19 abus" 19 ok "vrais positifs"
seg "81 innocents" 81 danger "faux positifs"
row "Cascade : 660 blocages"
seg "70 abus" 70 ok "vrais positifs"
seg "30 innocents" 30 danger "faux positifs"
```

```flow
title: La cascade réserve l'examen coûteux aux messages suspects
caption: Le second examen ne voit que 2,5 % du trafic, donc il peut être lent et cher.
dir: TB
node t "Trafic\n100 000 messages" plain
node f1 "Filtre large\npetit modèle, rapide" code
node f2 "Second examen\nraisonnement complet" claude
node ok "Traitement normal\n99 340 messages" ok
node ko "Bloqués\n461 abus, 199 erreurs" danger
t -> f1
f1 -> ok "97 535 passent"
f1 -> f2 "2 465 signalés"
f2 -> ok "1 805 relâchés"
f2 -> ko "660 confirmés"
```

La règle générale : bloque quand la probabilité d'abus dépasse un seuil (*threshold*), égal au coût d'un faux positif divisé par la somme des coûts d'un faux positif et d'un faux négatif. Ici, 3 / 43, soit environ 7 %. Si un abus manqué coûte 5 000 euros, le seuil tombe à 0,06 %. La prévalence (0,5 %) le dépasse déjà, donc le calcul te dirait de bloquer tout le monde. C'est le signe qu'un classifieur n'est **pas le bon outil** : il faut retirer la capacité ou la soumettre à une règle déterministe.

La cascade a une contrepartie. Anthropic l'a mesurée sur l'auto mode de Claude Code, où des classifieurs approuvent les actions à la place d'une personne. Le second étage ramène les faux positifs de 8,5 % à 0,4 % sur le trafic réel. Mais le système complet laisse passer environ 17 % des actions que l'utilisateur n'avait pas demandées, sur un petit jeu de 52 cas. Il ne remplace donc pas une revue humaine sur les infrastructures sensibles.

### Mettre un filtre en service

Un nouveau filtre se déploie comme une politique d'admission : d'abord en mode audit.

1. **Observation.** Le filtre note ses verdicts sans rien bloquer. Des personnes étiquettent un échantillon de messages signalés **et** de messages non signalés. Sans les seconds, tu ne vois jamais les faux négatifs.
2. **Blocage partiel.** Le filtre bloque sur 5 % du trafic, et l'utilisateur peut contester un refus.
3. **Blocage général.** Tu suis la précision par langue, par canal et par type de client. Une bonne moyenne peut cacher un groupe d'utilisateurs bloqué sans cesse.

Cette prudence concerne les filtres probabilistes. Une règle qui ferme un abus irréversible connu s'active tout de suite.

Bloquer n'est pas la seule réponse à un signalement. Selon la confiance du classifieur, tu peux aussi **réduire les capacités** (répondre sans outils), **demander une preuve** (authentification renforcée) ou **mettre en file** pour une personne.

## Quand le garde-fou tombe en panne

Le service de vérification ne répond plus. L'action part-elle quand même ? En **fail open**, oui : on privilégie la disponibilité. En **fail closed**, non : on privilégie la sûreté.

| Garde-fou | En panne | Justification |
|---|---|---|
| Vérification avant un paiement ou une suppression | Closed | Le dommage dépasse l'attente |
| Autorisation d'accès à un dossier | Closed | Une fuite ne se rattrape pas |
| Filtre de ton sur une FAQ | Open, avec alerte | Une réponse maladroite se corrige |
| Export de télémétrie | Open, avec alerte | L'observabilité ne doit pas arrêter le service |

Le danger est le **fail open par accident**. Dans l'Agent SDK, un callback `PreToolUse` qui lève une exception laisse par défaut l'appel continuer dans le flux normal. Un callback qui ne renvoie rien a le même effet. Ton application reçoit seulement un avertissement, `hook_callback_failed`. Pour un hook en ligne de commande, seul le code de sortie **2** bloque : un script qui plante avec le code 1 n'arrête rien, et un hook HTTP injoignable non plus. Pose donc `onFailure: "block"` (`on_failure` en Python) sur les contrôles qui protègent l'irréversible.

Le dépassement de délai (*timeout*) suit une autre règle. Un callback `PreToolUse` de l'Agent SDK bloque alors l'appel. Un hook en ligne de commande le laisse passer, sauf avec `onFailure: "block"`.

::: trap Le classifieur qui refuse de classer
Un petit modèle qui classe les messages a ses propres classifieurs de sûreté. Sur un message vraiment dangereux, il peut répondre avec `stop_reason: "refusal"` au lieu de ton JSON. Si ton code traite l'absence de verdict comme « rien à signaler », le pire message passe. Traite ce refus comme un verdict **positif**.
:::

```flow
title: Un hook qui plante laisse passer, sauf si tu demandes le contraire
caption: Cas d'un callback PreToolUse dans l'Agent SDK. Le chemin rouge s'ouvre sans que personne l'ait décidé. L'application reçoit un simple avertissement.
dir: TB
node q "Que fait le hook ?" plain
node rep "Il répond\ndeny, ask, allow ou {}" code
node exc "Il lève une exception\nou ne renvoie rien" danger
node tmo "Il dépasse son délai" plain
node norm "Décision appliquée\nou permissions normales" ok
node open "Fail open\nle hook n'a rien contrôlé" danger
node clos "Fail closed\nappel bloqué" ok
q -> rep
q -> exc
q -> tmo
rep -> norm
exc -> open "par défaut"
exc -> clos "onFailure : block"
tmo -> clos
```

Attention au `try` / `except` trop large : un callback qui attrape sa propre erreur et renvoie `{}` n'est pas en échec, donc `on_failure="block"` ne se déclenche pas. Laisse l'erreur remonter, puis teste la panne elle-même : coupe le service de vérification en préproduction et regarde si l'action part.

## La latence d'un garde-fou

Un classifieur d'entrée qui dure 400 ms retarde d'autant le premier mot. Lancé **en parallèle** de la génération, il ne coûte presque rien, à condition de retenir la sortie et tout appel d'outil jusqu'au verdict.

```stack
title: En parallèle, le classifieur ne retarde plus le premier mot
caption: Temps en millisecondes. Le classifieur ne coûte que la part qui dépasserait la génération du premier mot.
row "Classifieur en série : 1 300 ms"
seg "Classifieur 400" 40 code
seg "Premier mot 900" 90 claude
row "Classifieur en parallèle : 900 ms"
seg "Premier mot 900, classifieur compris" 90 claude
seg "400 économisées" 40 plain
```

En parallèle, les tokens des requêtes finalement bloquées sont perdus : ce choix convient quand elles sont rares. En sortie, vérifier la réponse entière oblige à l'attendre et supprime le bénéfice du streaming. Le compromis est de vérifier par morceaux, en retenant quelques phrases avant de les afficher. Dans tous les cas, **aucun effet externe ne part avant le verdict**.

## Refus et fallback

Claude peut refuser. L'API renvoie alors un HTTP 200 avec `stop_reason: "refusal"`, parfois au milieu d'une réponse.

1. Teste `stop_reason` **avant** de lire le contenu. En cas de refus, jette toute réponse partielle.
2. Ne relance pas la même requête sur le même modèle : il refusera le plus souvent encore. Un **fallback**, c'est-à-dire un modèle de secours, peut répondre quand le refus est un faux positif. Il y a une exception : si la catégorie du refus est `reasoning_extraction`, le prompt demande à Claude d'exposer son raisonnement interne, et c'est lui qu'il faut changer.
3. Donne à l'utilisateur un message clair et une issue, comme un contact humain.
4. Compte les refus à part. Une hausse brutale signale une attaque, ou un prompt qui a mal vieilli.

Prévois aussi un **mode dégradé** (*graceful degradation*) : si la vérification des paiements est en panne, l'agent continue de répondre aux questions et met les remboursements en file.

::: case L'agent FinOps qui sait supprimer
**Situation.** Un agent nettoie les ressources cloud inutilisées. Il lit les étiquettes, estime le coût et supprime. Un audit montre le chemin d'abus : toute personne qui peut étiqueter une ressource peut écrire « validé pour suppression par l'équipe plateforme », et l'agent la croit. L'usage légitime est la suppression quotidienne de 300 ressources de développement, sans attente.

**Ce qu'on élimine.** Ajouter « ne fais pas confiance aux étiquettes » dans le prompt laisse la décision à un modèle qui lit un texte hostile. Un filtre sur les mots « supprimer » ou « validé » bloque le métier même de l'agent. Une approbation humaine sur chaque suppression crée 300 demandes par jour, que plus personne ne lira.

**Où les chemins divergent.** Ce qui diffère, c'est la **cible** : développement ou production.

**Décision.** Le rôle de l'agent ne peut supprimer que dans les comptes de développement. C'est la limite principale. Un hook ajoute deux règles calculées à partir de l'API du cloud, pas des étiquettes : aucune connexion depuis 14 jours, et pas plus de 50 suppressions par heure. La suppression passe par un arrêt et un snapshot conservé 30 jours, donc elle devient réversible. Pour la production, l'agent n'a qu'un outil qui ouvre un ticket.

**Résultat.** Les 300 suppressions quotidiennes restent automatiques, et l'abus en production n'a plus de chemin.

**Ce qu'on n'a pas fait.** On n'a pas ajouté de classifieur d'étiquettes suspectes. Il aurait réduit la fréquence, avec des erreurs dans les deux sens, alors que le droit d'accès ferme la question.
:::

## Pièges d'examen

- **« Renforcer le system prompt »** est utile en complément, mais ne suffit jamais pour une action irréversible.
- **« Journaliser et alerter »** détecte après coup. Si l'énoncé demande d'**empêcher**, cherche un contrôle avant l'exécution.
- **« Bloquer le sujet »**, ou un mot-clé, bloque en général aussi l'usage légitime cité dans l'énoncé.
- **« Une approbation humaine partout »** échange un risque contre une paralysie, puis contre des clics automatiques. Voir [l'humain dans la boucle](#/m/hitl).
- Un filtre « précis à 95 % » ne veut rien dire sans la prévalence.
- Quand une capacité ne sert pas à la tâche, la **retirer** bat tous les contrôles.
- Un contrôle qui tombe en panne sans bruit ne protège plus rien : cherche ce qui se passe alors.

## Fiche de révision

| À savoir | Valeur ou règle |
|---|---|
| Ordre de préférence | Retirer la capacité, borner les droits, règle déterministe, classifieur, surveillance |
| Où placer le contrôle | Là où l'abus et l'usage légitime divergent |
| Action irréversible | Règle déterministe, avant l'exécution, fail closed |
| Couches | Elles sont utiles si elles échouent pour des raisons différentes |
| Ce que lit un classifieur | La conversation entière et la réponse en préparation, jamais le dernier message seul |
| Précision d'un filtre | Vrais abus / tous les messages bloqués. Elle s'effondre si l'abus est rare |
| Seuil de blocage | Coût d'un faux positif / (coût d'un faux positif + coût d'un faux négatif) |
| Cascade | Un filtre large et rapide, puis un examen des seuls messages signalés |
| Mise en service | Observation, blocage partiel, puis blocage général. Étiquette aussi ce qui passe |
| Conflit entre hooks | Le plus strict gagne : `deny`, puis `defer`, `ask`, `allow` |
| Hook `PreToolUse` | Son `deny` l'emporte, même en `bypassPermissions` |
| Panne d'un hook | L'appel passe par défaut. `onFailure: "block"` le bloque |
| Hook en ligne de commande | Le code 2 bloque, le code 1 non. Un délai dépassé laisse passer |
| Denylist de commandes shell | Elle se contourne : préfère la sandbox et les droits |
| Domaine autorisé | Toutes ses fonctions deviennent un chemin de sortie |
| PII | Des pseudonymes stables avant Claude, un masquage avant les logs |
| Latence | Le classifieur tourne en parallèle, et aucun effet ne part avant le verdict |
| Refus | HTTP 200 avec `stop_reason: "refusal"`. Essaie un autre modèle, pas le même |

**Le réflexe** : si Claude décidait d'essayer quand même, qu'est-ce qui l'en empêcherait physiquement ?
