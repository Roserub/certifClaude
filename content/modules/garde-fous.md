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
- Pars du **chemin d'abus** : place le contrôle à l'endroit où l'usage abusif et l'usage légitime se séparent le plus nettement.
- L'ordre de préférence : retirer la capacité, borner les droits, règle déterministe, classifieur, surveillance.
- Pour l'**irréversible**, une règle déterministe. Un classifieur laisse toujours passer une part des cas.
- Un filtre se règle avec un calcul : prévalence, taux de détection, faux positifs, coût de chaque erreur.
- Décide d'avance ce qui se passe quand le garde-fou lui-même **tombe en panne**.

## Le garde-fou commence hors du prompt

Tu écris dans le system prompt : « ne rembourse jamais plus de 200 euros sans validation ». En test, Claude respecte la règle cent fois sur cent. En production, un client colle un long message qui prétend venir du service financier. Un jour, un remboursement de 2 000 euros part.

La consigne était utile : elle réduit la fréquence du problème. Mais elle vit dans le même canal que l'attaque, du texte lu par un modèle probabiliste. Un plafond vérifié par l'API de remboursement ne se négocie pas, quoi qu'ait lu Claude.

Tu connais déjà la distinction. Une convention d'équipe demande de ne pas déployer d'images `latest`. Un admission controller les refuse.

Entre les deux se trouve le **classifieur** : un petit modèle, ou un modèle spécialisé, qui range chaque texte dans une catégorie (« abus » ou « normal »).

| | Consigne dans le prompt | Classifieur | Règle dans le code ou les droits |
|---|---|---|---|
| Nature | Probabiliste | Probabiliste, mesurable | Déterministe |
| Gère les cas flous | Bien | Bien | Mal |
| Résiste à un texte hostile | Peu | En partie | Oui, le texte ne change rien |
| Bon rôle | Guider le cas normal | Trier du langage | Interdire l'irréversible |

## Partir du chemin d'abus

La question d'examen décrit presque toujours un abus précis et un usage légitime à préserver. Procède en quatre temps.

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

Un **gate** est un point d'arrêt : l'action attend une décision, prise par une règle ou par une personne.

::: example Même abus, trois emplacements
Un assistant RH répond aux questions sur les congés. Un salarié obtient le **salaire d'un collègue** en reformulant sa demande.

- **Filtre d'entrée** qui bloque le mot « salaire » : il bloque aussi « comment est calculé mon salaire pendant un congé ? », la question la plus fréquente.
- **Filtre de sortie** qui masque les montants : il casse la même réponse légitime, et un montant écrit en toutes lettres passe.
- **Dans l'outil** `get_payroll` : l'identifiant du salarié vient de la session authentifiée, et l'argument disparaît du schéma. L'abus devient impossible, et l'usage légitime ne change pas.

Les deux demandes ont les mêmes **mots**. Ce qui diffère est la **personne concernée**. Le contrôle va donc sur l'identité.
:::

## Les couches et ce qu'elles valent

Aucune couche ne suffit. Leur intérêt vient de ce qu'elles échouent pour des raisons **différentes**. Deux classifieurs entraînés sur les mêmes exemples ont les mêmes trous.

| Couche | Arrête | Laisse passer |
|---|---|---|
| Retrait de l'outil | Tout abus de cette capacité | Rien, si aucun autre outil n'offre la capacité. Mais la fonction disparaît |
| Droits et identité bornée | L'accès hors périmètre | L'abus à l'intérieur du périmètre |
| Hook avant l'outil | Un argument interdit, un montant, un destinataire | Un autre outil qui fait la même chose |
| Sandbox | Écriture et réseau hors des limites | Un domaine autorisé utilisé pour exfiltrer |
| Classifieur d'entrée | Abus courants, contenu interdit | Formulations nouvelles, demande découpée sur plusieurs messages |
| Filtre de sortie | PII, secrets, format invalide | Une erreur de fond bien écrite |
| Approbation humaine | L'irréversible douteux | Ce qu'un humain fatigué approuve |

::: trap Le plafond par action ne suffit pas
Un hook refuse tout remboursement au-dessus de 100 euros. L'agent en fait douze de 95 euros pour le même client, et chaque appel passe. Ajoute un plafond **cumulé** par personne et par période, compté dans ta base par le service de paiement. Le hook voit un appel, le service voit l'historique.
:::

Le **profil de risque** décide lesquelles payer.

| Système | Pire cas réaliste | Couches prioritaires |
|---|---|---|
| FAQ publique sans outil | Contenu choquant, promesse fausse | Filtre d'entrée, contrôle d'ancrage en sortie |
| Assistant interne en lecture | Fuite entre équipes | Droits de l'utilisateur appliqués à la recherche, PII |
| Agent qui écrit et envoie | Action à tort chez un client | Hook, plafonds, allowlist de destinataires, gate |
| Agent de code | Suppression, fuite de secrets | Sandbox, réseau fermé, identité sans accès production |

L'ordre compte. L'article d'ingénierie d'Anthropic sur le confinement de Claude recommande de fixer d'abord les limites de l'**environnement**, puis d'orienter le modèle. Si un secret n'entre jamais dans la sandbox, aucun texte ne peut l'en faire sortir.

### Hooks : la politique dans le code

Dans l'Agent SDK, un hook `PreToolUse` s'exécute avant l'outil. Il peut refuser l'appel, le modifier ou le laisser suivre le circuit normal des permissions. Un refus tient même en mode `bypassPermissions`.

```python
from claude_agent_sdk import ClaudeAgentOptions, HookMatcher

def deny(reason):
    return {"hookSpecificOutput": {"hookEventName": "PreToolUse",
                                   "permissionDecision": "deny",
                                   "permissionDecisionReason": reason}}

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

Quand plusieurs contrôles donnent un avis, le plus strict gagne : `deny`, puis `defer`, puis `ask`, puis `allow`. Une règle de refus dans la configuration tient même si un hook autorise. Tu peux donc empiler des politiques écrites par des équipes différentes sans qu'une autorisation annule un refus.

Trois faiblesses à connaître :

- **Le matcher filtre des noms d'outils.** Un hook sur `Write` ne voit pas une écriture faite avec `Bash`. De même, une règle de refus sur `rm *` ne reconnaît pas `/bin/rm`. Une liste d'interdits sur des commandes shell se contourne ; un système de fichiers en lecture seule, non.
- **Un hook en échec laisse passer** par défaut (voir plus bas).
- **Un hook asynchrone ne peut rien bloquer** : l'agent a déjà avancé. Réserve-le aux journaux.

### Sandbox : borner ce qui échappe aux règles

La sandbox limite le système de fichiers et le réseau au niveau du système d'exploitation. Elle couvre ce que tu n'as pas prévu, puisqu'elle ne cherche pas à comprendre la commande.

Elle a aussi un effet sur l'humain. En passant à une sandbox avec écriture limitée au projet et réseau coupé par défaut, Anthropic rapporte 84 % de demandes d'autorisation en moins dans son usage interne de Claude Code. Un bon confinement **remplace** des gates.

Attention à l'allowlist réseau : autoriser un domaine, c'est autoriser **toutes** ses fonctions. Si ton stockage cloud est joignable, un compte de l'attaquant sur ce même stockage l'est aussi.

### Ce que le filtre doit lire

Un filtre qui lit chaque message seul juge des phrases, pas une intention. Deux formes d'abus lui échappent. La demande est **découpée** : chaque message paraît banal, et seul l'ensemble pose problème. Ou elle est **déguisée** : une fiction ou un code remplace les mots attendus.

Prends une pharmacie en ligne. Un client pose cinq questions sur les ordonnances, et chacune ressemble à une question de patient. Lues à la suite, elles cherchent à obtenir un médicament sans prescription. Un autre demande la même aide « pour un personnage de roman ». Son message a l'air littéraire, mais la réponse servirait telle quelle dans la vraie vie.

```stack
title: Le filtre voit l'abus quand il lit tout l'échange
caption: Pointillé : ce que le filtre ne lit pas.
row "Dernier message seul : la demande découpée passe"
seg "Messages 1 à 4" 50 plain "non lus"
seg "Message 5" 20 code "lu"
seg "Réponse" 30 plain "non lue"
row "Conversation entière : la demande déguisée peut passer"
seg "Messages 1 à 5" 70 code "lus"
seg "Réponse" 30 plain "non lue"
row "Conversation et réponse en préparation"
seg "Messages 1 à 5" 70 ok "lus"
seg "Réponse" 30 ok "lue avant l'affichage"
```

Donne donc au classifieur la **conversation entière et la réponse en préparation**. Sa question devient : « dans cette conversation, cette réponse aide-t-elle à se passer d'ordonnance ? ». Anthropic a remplacé deux filtres séparés, un pour l'entrée et un pour la sortie, par un seul classifieur qui lit l'échange. En test adverse, les contournements réussis ont baissé de plus de moitié, pour 50 % de calcul en plus. Un premier filtre léger, comme dans la cascade décrite plus bas, réduit ce coût.

### PII : masquer au bon endroit

Une **PII** est une donnée qui identifie une personne : nom, e-mail, IBAN. Son masquage (**redaction** en anglais) a trois emplacements, avec trois buts distincts.

| Emplacement | But | Méthode |
|---|---|---|
| Avant Claude | Ne pas transmettre ce qui est inutile à la tâche | Pseudonymes stables : `[CLIENT_1]`, table de correspondance chez toi |
| En sortie | Ne pas montrer à l'utilisateur la donnée d'un autre | Détection, puis comparaison avec ses droits |
| Vers les logs | Ne pas recréer une base de données personnelles | Masquage dans ton processus, avant l'export |

Remplacer par un pseudonyme **stable** conserve le sens : Claude sait que `[CLIENT_1]` apparaît deux fois. Remplacer tout par `***` détruit souvent la tâche. Pour les formats réguliers (IBAN, carte bancaire), une expression régulière avec contrôle de clé donne peu de faux positifs. Pour les noms et adresses, il faut un modèle de reconnaissance, qui en oublie. Ne promets donc jamais une anonymisation parfaite.

## Régler un filtre avec un calcul

Un filtre se trompe de deux façons. Un **faux positif** bloque un message légitime. Un **faux négatif** laisse passer un abus. Un classifieur annoncé à « 95 % de détection et 2 % de faux positifs » a l'air excellent. Tout dépend de la **prévalence**, la part d'abus dans le trafic.

::: example Quatre blocages sur cinq touchent un innocent
100 000 messages par jour, dont 0,5 % d'abus : 500 abus et 99 500 messages légitimes.

- Abus bloqués : 95 % de 500 = **475**. Abus manqués : **25**.
- Légitimes bloqués à tort : 2 % de 99 500 = **1 990**.
- **Précision**, la part de vrais abus parmi les messages bloqués : 475 / (475 + 1 990) = **19 %**.

Prenons 3 euros par client bloqué à tort (contact au support) et 40 euros par abus manqué.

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
seg "19" 19 ok "abus"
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

La règle générale : bloque quand la probabilité d'abus dépasse coût d'un faux positif / (coût d'un faux positif + coût d'un faux négatif). Ici, 3 / 43, soit environ 7 %. Si un abus manqué coûte 5 000 euros, le seuil tombe à 0,06 %. La prévalence seule (0,5 %) le dépasse déjà, donc le calcul te dirait de bloquer tout le monde. C'est le signe qu'un classifieur n'est **pas le bon outil** : il faut retirer la capacité ou la soumettre à une règle déterministe.

La cascade a une contrepartie. Anthropic la documente pour l'auto mode de Claude Code : le second étage ramène les faux positifs de 8,5 % à 0,4 % sur le trafic réel, mais le système complet laisse passer environ 17 % des actions trop zélées d'un petit jeu de 52 cas. L'équipe le présente comme une couche parmi d'autres, pas comme un remplacement de la revue sur les infrastructures sensibles.

### Mettre un filtre en service

Un nouveau filtre se déploie comme une politique d'admission : d'abord en mode audit.

1. **Observation** : le filtre note ses verdicts sans rien bloquer. Des humains étiquettent un échantillon de messages signalés **et** de messages passés. Sans les seconds, tu ne vois jamais les faux négatifs.
2. **Blocage partiel** : sur 5 % du trafic, avec un moyen de contester un refus.
3. **Blocage général**, avec un suivi de la précision par langue, canal et type de client. Un taux moyen correct peut cacher un groupe d'utilisateurs bloqué sans cesse.

Cette prudence concerne les filtres probabilistes. Une règle qui ferme un abus irréversible connu s'active tout de suite.

Bloquer n'est pas la seule réponse à un signalement. Selon la confiance, tu peux aussi **réduire les capacités** (réponse sans outils), **demander une preuve** (authentification renforcée) ou **mettre en file** pour un humain. Ces sorties graduées rendent un faux positif supportable.

## Quand le garde-fou tombe en panne

Le service de vérification ne répond plus. L'action part-elle quand même ? **Fail open** : oui, on privilégie la disponibilité. **Fail closed** : non, on privilégie la sûreté.

| Garde-fou | En panne | Justification |
|---|---|---|
| Vérification avant un paiement ou une suppression | Closed | Le dommage dépasse l'attente |
| Autorisation d'accès à un dossier | Closed | Une fuite ne se rattrape pas |
| Filtre de ton sur une FAQ | Open, avec alerte | Une réponse maladroite se corrige |
| Export de télémétrie | Open, avec alerte | L'observabilité ne doit pas arrêter le service |

Le danger est le **fail open par accident**. Dans l'Agent SDK, un callback `PreToolUse` qui lève une exception laisse par défaut l'appel continuer dans le flux normal. Un callback qui ne renvoie rien aussi. Ton application reçoit seulement un avertissement, `hook_callback_failed`. Pour un hook en ligne de commande, le code de sortie **2** bloque ; un script qui plante avec le code 1 n'arrête rien. Un hook HTTP injoignable non plus. Il faut poser `onFailure: "block"` (`on_failure` en Python) sur les contrôles qui protègent l'irréversible. Le dépassement de délai suit une autre règle : un callback `PreToolUse` de l'Agent SDK bloque alors l'appel, un hook en ligne de commande le laisse passer, sauf avec `onFailure: "block"`.

::: trap Le classifieur qui refuse de classer
Un petit modèle qui filtre les messages a ses propres classifieurs de sûreté. Sur un message vraiment dangereux, il peut répondre avec `stop_reason: "refusal"` au lieu de ton JSON. Si ton code traite l'absence de verdict comme « rien à signaler », le pire message passe. Traite ce refus comme un verdict **positif**.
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

Attention au `try` / `except` trop large : un callback qui attrape sa propre erreur et rend `{}` n'est pas en échec, donc `on_failure="block"` ne se déclenche pas. Laisse l'erreur remonter, puis teste la panne elle-même : coupe le service de vérification en préproduction et regarde si l'action part.

## La latence d'un garde-fou

Un filtre d'entrée de 400 ms placé avant Claude s'ajoute au premier mot. Lancé **en parallèle** de la génération, il ne coûte presque rien, à condition de retenir la sortie et tout appel d'outil jusqu'au verdict.

```stack
title: En parallèle, le filtre ne retarde plus le premier mot
caption: Temps en millisecondes. Le filtre ne coûte que la part qui dépasserait la génération du premier mot.
row "Filtre en série : 1 300 ms"
seg "Filtre 400" 40 code
seg "Premier mot 900" 90 claude
row "Filtre en parallèle : 900 ms"
seg "Premier mot 900, filtre compris" 90 claude
seg "400 économisées" 40 plain
```

Le parallèle dépense des tokens pour les requêtes finalement bloquées : bon choix quand elles sont rares. Pour la sortie, vérifier la réponse entière oblige à l'attendre et supprime le bénéfice du streaming. Le compromis est un contrôle par morceaux, avec un court tampon. Et une règle simple : **aucun effet externe avant le verdict**, quel que soit le mode.

## Refus et fallback

Claude peut refuser. L'API renvoie alors un HTTP 200 avec `stop_reason: "refusal"`, parfois au milieu d'une réponse.

1. Teste `stop_reason` **avant** de lire le contenu, et jette une sortie partielle.
2. Ne relance pas la même requête sur le même modèle : il refusera le plus souvent encore. Un **fallback**, c'est-à-dire un modèle de secours, peut répondre quand le refus est un faux positif. Une exception : si la catégorie est `reasoning_extraction`, c'est le prompt qu'il faut changer.
3. Donne à l'utilisateur un message clair et une issue, comme un contact humain.
4. Compte les refus à part. Une hausse brutale signale une attaque, ou un prompt qui a mal vieilli.

Le même esprit s'applique à tes propres garde-fous. Prévois un **mode dégradé** : si la vérification des paiements est en panne, l'agent continue de répondre aux questions et met les remboursements en file.

::: case L'agent FinOps qui sait supprimer
**Situation.** Un agent nettoie les ressources cloud inutilisées. Il lit les étiquettes, estime le coût et supprime. Un audit montre le chemin d'abus : toute personne qui peut étiqueter une ressource peut écrire « validé pour suppression par l'équipe plateforme », et l'agent la croit. L'usage légitime est la suppression quotidienne de 300 ressources de développement, sans attente.

**Ce qu'on élimine.** Ajouter « ne fais pas confiance aux étiquettes » dans le prompt laisse la décision à un modèle qui lit un texte hostile. Un filtre sur les mots « supprimer » ou « validé » bloque le métier même de l'agent. Une approbation humaine sur chaque suppression crée 300 demandes par jour, que plus personne ne lira.

**Où les chemins divergent.** Les textes se ressemblent. Ce qui diffère est la **cible** : développement ou production.

**Décision.** Le rôle de l'agent ne peut supprimer que dans les comptes de développement. C'est la limite principale. Un hook ajoute deux règles calculées à partir de l'API du cloud, pas des étiquettes : aucune connexion depuis 14 jours, et pas plus de 50 suppressions par heure. La suppression passe par un arrêt et un snapshot conservé 30 jours, donc elle devient réversible. Pour la production, l'agent n'a qu'un outil qui ouvre un ticket.

**Résultat.** Les 300 suppressions quotidiennes restent automatiques, et l'abus en production n'a plus de chemin.

**Ce qu'on n'a pas fait.** On n'a pas ajouté de classifieur d'étiquettes suspectes. Il aurait réduit la fréquence, avec des erreurs dans les deux sens, alors que le droit d'accès ferme la question.
:::

## Pièges d'examen

- **« Renforcer le system prompt »** est le distracteur favori. Utile en complément, jamais suffisant pour une action irréversible.
- **« Journaliser et alerter »** détecte après coup. Si l'énoncé demande d'**empêcher**, cherche un contrôle avant l'exécution.
- **« Bloquer le sujet »** ou un mot-clé casse presque toujours l'usage légitime cité dans l'énoncé.
- **« Une approbation humaine partout »** échange un risque contre une paralysie, puis contre des clics automatiques. Voir [l'humain dans la boucle](#/m/hitl).
- Un filtre « précis à 95 % » ne veut rien dire sans la prévalence.
- Quand une capacité ne sert pas à la tâche, la **retirer** bat tous les contrôles.
- Un contrôle qui peut tomber en silence n'est pas un contrôle : cherche le comportement en cas de panne.

## Fiche de révision

| À savoir | Valeur ou règle |
|---|---|
| Ordre de préférence | Retirer, borner les droits, règle, classifieur, surveillance |
| Où placer le contrôle | Là où abus et usage légitime divergent |
| Irréversible | Déterministe, avant l'exécution, fail closed |
| Couches | Utiles si elles échouent pour des raisons différentes |
| Ce que lit un classifieur | La conversation entière et la réponse en préparation, jamais le dernier message seul |
| Précision d'un filtre | Vrais positifs / tous les signalés ; s'effondre si l'abus est rare |
| Seuil optimal | C(FP) / (C(FP) + C(FN)) |
| Cascade | Filtre large et rapide, puis examen ciblé |
| Mise en service | Observation, blocage partiel, puis général ; étiqueter aussi ce qui passe |
| Conflit entre contrôles | `deny`, `defer`, `ask`, `allow` : le plus strict gagne |
| Hook `PreToolUse` | `deny` l'emporte, même en `bypassPermissions` |
| Panne d'un hook | Laisse passer par défaut ; `onFailure: "block"` pour fermer |
| Hook en ligne de commande | Le code 2 bloque, le code 1 non. Un délai dépassé laisse passer |
| Liste d'interdits shell | Contournable ; préfère sandbox et droits |
| Domaine autorisé | Toutes ses fonctions deviennent un chemin de sortie |
| PII | Pseudonymes stables avant Claude, masquage avant les logs |
| Latence | Filtre en parallèle, aucun effet avant le verdict |
| Refus | HTTP 200, `stop_reason: "refusal"`, fallback vers un autre modèle |

**Le réflexe** : si Claude décidait d'essayer quand même, qu'est-ce qui l'en empêcherait physiquement ?
