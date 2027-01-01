---
id: migration-modele
title: Migrer d'un modèle à l'autre
summary: Savoir quand un modèle disparaît, ce qui casse, ce qui change en silence, et choisir entre figer, retoucher, refaire la baseline ou reporter.
intro: "Les modèles sont remplacés puis retirés. Migrer, c'est passer au suivant sans casser ce qui marchait."
minutes: 45
objectives: [A4.7, D2.3]
sources:
  - title: Model deprecations (Claude Docs)
    url: https://platform.claude.com/docs/en/about-claude/model-deprecations
  - title: Claude Opus 5.6 migration guide (Claude Docs)
    url: https://platform.claude.com/docs/en/models/opus-5-6/migration-guide
  - title: "API version 2026-10-21 migration (Claude Docs)"
    url: https://platform.claude.com/docs/en/api/migration-2026-10-21
  - title: Models overview (Claude Docs)
    url: https://platform.claude.com/docs/en/models/overview
  - title: Model IDs and versions (Claude Docs)
    url: https://platform.claude.com/docs/en/about-claude/models/model-ids-and-versions
  - title: Token counting (Claude Docs)
    url: https://platform.claude.com/docs/en/build-with-claude/token-counting
  - title: Amazon Bedrock model lifecycle (AWS)
    url: https://docs.aws.amazon.com/bedrock/latest/userguide/model-lifecycle.html
---

## En une minute

- Quatre états décrivent la vie d'un modèle : **Active, Legacy, Deprecated, Retired**. Après le retrait, les requêtes échouent. Anthropic annonce au moins **60 jours** à l'avance pour un modèle public.
- Ce préavis vaut sur les plateformes opérées par Anthropic. Amazon Bedrock et Google Cloud (géré par Google) ont **leurs propres dates**.
- Certains changements renvoient une erreur 400. Les plus dangereux ne déclenchent aucune erreur : ils touchent l'effort par défaut, le comptage des tokens, la longueur des réponses ou l'usage des outils.
- Quatre décisions sont possibles : **figer** (*pin*), **retoucher** les prompts (*re-tune*), **refaire la baseline**, les chiffres de référence (*re-baseline*), ou **reporter** (*defer*). Les résultats d'eval, les contraintes et la date de retrait tranchent.
- Ne change jamais le modèle **et** le juge (le modèle qui note les réponses) dans la même comparaison.

## Le cycle de vie d'un modèle

Pense aux versions de Kubernetes : tu peux rester un moment en arrière, mais le support a une date de fin, et la mise à niveau est plus facile si tu la prépares.

```flow
title: Chez Anthropic, les requêtes échouent au plus tôt 60 jours après l'annonce
dir: LR
node a "Active\nrecommandé" ok
node l "Legacy\naucune mise à jour" plain
node d "Deprecated\nmarche encore,\ndate de retrait fixée" plain
node r "Retired\nles requêtes échouent" danger
a -> l
l -> d "annonce"
d -> r "60 jours au moins"
```

- **Active** : pris en charge et recommandé.
- **Legacy** : ne reçoit plus de mise à jour, et pourra être déprécié.
- **Deprecated** : fonctionne encore, avec un remplaçant recommandé et une date de retrait. La fiabilité peut baisser.
- **Retired** : indisponible. L'API Claude répond **404 `not_found_error`**.

Un identifiant de modèle désigne une version figée (**pinned version** ou *snapshot*). Le modèle ne change donc pas à ton insu. Seule l'infrastructure qui le fait tourner peut évoluer, et causer parfois de petits écarts.

La forme de l'identifiant dépend de l'âge du modèle :

- **À partir des modèles 4.6**, il n'a pas de date : `claude-opus-5-6`.
- **Avant les modèles 4.6**, il porte une date : `claude-haiku-4-5-20251001`. Sur l'API Claude, le nom court `claude-haiku-4-5` est un alias vers la version datée la plus récente. En production, écris la date.

Claude Platform on AWS, Microsoft Foundry et l'endpoint `bedrock-mantle` d'Amazon Bedrock n'affichent, eux, que des identifiants sans date, même pour les anciens modèles. Prends celui que donne leur documentation.

Claude Code a aussi ses **alias** : `opus`, `sonnet` ou `haiku` avancent avec les sorties de modèles. Selon la plateforme, ils ne pointent pas vers la même version. C'est pratique sur un poste, risqué dans un pipeline. En CI, donne l'identifiant complet, ou fixe l'alias avec une variable comme `ANTHROPIC_DEFAULT_OPUS_MODEL`.

La page des dépréciations d'Anthropic donne aussi une date « pas avant le » pour chaque modèle actif. Note-la dans ton calendrier. C'est une date au plus tôt, pas une date de retrait. Pour Haiku 4.5, c'était le 15 octobre 2026 : fin décembre, il est toujours Active.

### Le remplaçant recommandé est un point de départ

L'annonce de dépréciation nomme un remplaçant. Ne l'adopte pas sans vérifier, pour deux raisons :

- **Il date du jour de l'annonce.** Pour d'anciens modèles, la page cite encore des remplaçants qui ont eux-mêmes un successeur. Cherche le plus récent dans la liste des modèles.
- **Il dépend de tes contraintes.** Pour Opus 4.5, dont le retrait est fixé au 22 janvier 2027, la page recommande Opus 5.6, **ou** Opus 5.5 si ton organisation ne peut pas accepter la rétention de données qu'Opus 5.6 exige.

Retiens donc plusieurs cibles actives, élimine celles qui violent une contrainte, puis départage les autres avec tes evals.

### Les dates dépendent de la plateforme

| Plateforme | Qui fixe les dates | À savoir |
|---|---|---|
| API Claude, Claude Platform on AWS, Google Cloud géré par Anthropic, Microsoft Foundry | Anthropic | Le préavis est de 60 jours au moins. L'e-mail d'alerte ne concerne que l'API Claude : ailleurs, surveille la page toi-même |
| Amazon Bedrock | AWS | Trois états : Active, Legacy, End-of-Life. **Legacy** y signifie que la fin est déjà fixée. Le préavis est de 6 mois pour la plupart des modèles, mais de 45 jours pour certains : la fiche du modèle le précise |
| Google Cloud géré par Google | Google | Les dates sont celles que Google publie |

Le même mot n'a donc pas le même sens : chez Anthropic, un modèle Legacy n'a pas encore de date de retrait. Les dates diffèrent aussi. Opus 4.5 s'arrête le 22 janvier 2027 sur les plateformes opérées par Anthropic, et le 23 mai 2027 sur Bedrock. Une architecture sur deux plateformes a donc **deux calendriers**.

Sur Bedrock, un modèle Legacy n'est plus ouvert aux nouveaux clients, et un client qui ne l'utilise pas pendant 15 jours peut en perdre l'accès. Un modèle gardé « au cas où » pour un rollback peut ainsi être fermé le jour où tu en as besoin.

## Faire l'inventaire

Où ce modèle est-il utilisé ? Le code de l'application n'est qu'une partie de la réponse.

1. **L'usage réel.** Dans la Console Claude, page Usage, exporte le CSV : il détaille l'usage par clé d'API et par modèle. Il révèle les scripts oubliés. Les appels qui passent par Bedrock ou par Google Cloud se cherchent dans les journaux de ces plateformes.
2. **Le code et la configuration.** Cherche l'identifiant dans les dépôts, les variables d'environnement, la gateway, les pipelines.
3. **Les outils autour.** Pense au modèle juge, à la table de prix du tableau de bord, aux alertes, au routeur (le code qui choisit un modèle), au modèle de secours (*fallback*) et aux frameworks tiers.

Chaque occurrence se traite selon son rôle. Un **appelant**, le code qui envoie les requêtes, change de modèle. Un **registre** des modèles autorisés garde l'ancien et ajoute le nouveau, sinon tu bloques les services qui n'ont pas encore migré. Une **condition** du type `if "opus-5" in model` demande une relecture.

::: trap Le remplacement par préfixe
`claude-opus-5` est aussi le début de `claude-opus-5-6`. Rechercher et remplacer la chaîne courte abîme les identifiants plus longs, et une condition « contient » les attrape tous. Compare l'identifiant **entier**.
:::

## Ce qui casse, et ce qui change sans bruit

### Les changements cassants

Les changements cassants (*breaking changes*) sont pénibles, mais visibles : l'API renvoie une erreur 400, en général dès le premier appel. Voici ceux des modèles récents. La liste évolue, donc lis le guide de migration de ta cible, et applique les étapes intermédiaires si tu sautes plusieurs versions.

| Ce que faisait ton code | Sur les modèles récents | Remplacement |
|---|---|---|
| `temperature`, `top_p` ou `top_k` | Erreur 400 à partir des modèles 4.7, dès que tu les règles. Avec la version d'API `2026-10-21`, erreur 400 sur tous les modèles, même avec la valeur par défaut | Retire ces réglages et guide Claude par le prompt |
| Prefill : écrire le début de la réponse à la place de Claude | Erreur 400 à partir des modèles 4.6 | Structured outputs avec `output_config.format`, ou une consigne de format dans le system prompt |
| `budget_tokens`, un budget fixe de réflexion | Erreur 400 à partir des modèles 4.7 | Adaptive thinking : Claude dose sa réflexion, et `effort` la guide |
| `tool_choice` qui force un outil | Erreur 400 sur Opus et Sonnet 5.5 et 5.6, Fable 5.1 et 5.2 | `auto`, avec une consigne dans le prompt. Ton code vérifie que l'appel a eu lieu |
| Thinking désactivé (`thinking: disabled`) | Erreur 400 sur Opus et Sonnet 5.5 et 5.6, et sur les modèles Fable | `effort` à `low`, et un `max_tokens` plus large |
| Modifier le system prompt, les outils ou d'anciens messages en cours de conversation | Si Claude a réfléchi après l'endroit modifié : erreur 400 sur Opus 5.6, Sonnet 5.6 et Fable 5.2, et parfois sur les modèles 5.5 | Historique *append-only* : ton code ajoute à la fin, sans rien réécrire |

**La rétention des données peut bloquer aussi.** Certains modèles (*Covered Models*), comme Opus 5.6 et les modèles Fable, exigent que les données soient conservées 30 jours. Si ton organisation est en ZDR (*zero data retention*, aucune conservation) sans exception pour ce modèle, l'API Claude répond par une erreur 400. La même exigence s'applique sur les plateformes cloud, avec d'autres réglages. Sur l'API Claude, la rétention peut s'activer pour un seul workspace, si ta conformité l'accepte. Vérifie en même temps que la région et les fonctions dont tu as besoin existent pour la cible.

### Les changements silencieux

Les changements silencieux (*silent changes*) ne lèvent aucune erreur. Sans evals, tu les découvres en production.

- **L'effort par défaut.** `effort` dose la réflexion de Claude. Si ton code l'omet, il reçoit la valeur par défaut de la cible. Cette valeur est passée de `high` à `medium` entre Opus 5 et Opus 5.5, puis entre Sonnet 5.5 et Sonnet 5.6. De plus, le même niveau ne représente pas la même quantité de réflexion d'un modèle à l'autre.
- **Le thinking actif sans l'avoir demandé.** Sur les modèles 4.x, il faut le demander avec le paramètre `thinking`. À partir des modèles 5, il est actif par défaut : Claude réfléchit quand la demande le justifie. La réponse peut alors commencer par un bloc `thinking`, et un code qui lit `content[0].text` casse. Ces tokens comptent dans `max_tokens` et se paient en sortie.
- **Le tokenizer**, le programme qui découpe le texte en tokens. Depuis Opus 4.7, le même texte compte environ 30 % de tokens en plus que sur les modèles antérieurs, et jusqu'à 35 % environ selon le contenu. Si tu pars d'un modèle 4.7 ou plus récent, ce saut est déjà derrière toi.
- **Le comportement.** La longueur, le ton et le nombre de tool calls changent. Le nouveau modèle peut aussi suivre les consignes plus à la lettre : une consigne en majuscules, écrite pour un ancien modèle qui l'oubliait, devient alors excessive.
- **La formulation exacte.** Un code qui cherche « Dossier validé » dans le texte casse dès que le nouveau modèle écrit « Le dossier est validé ». Remplace la recherche de texte par un champ structuré **avant** la migration.
- **Les nouvelles fins de réponse.** Le champ `stop_reason` dit pourquoi Claude s'est arrêté. Il peut valoir plus souvent `refusal` dans un domaine sensible. Sur les modèles 5.6, une valeur est nouvelle : `schema_enforcement_failed`, le cas rare où la sortie n'a pas pu respecter le schéma. Sur l'API Claude, le code HTTP reste 200. Un programme qui ne lit que le texte croit alors tenir une réponse normale.

### Recompter avec `count_tokens`

Le nombre de tokens dépend du modèle. Refais le compte sur tes vraies requêtes, avec l'ancien et le nouveau. L'appel est gratuit.

```python
CHAMPS = ("system", "tools", "messages")      # les champs qui remplissent l'entrée

def taille(modele, req):
    entree = {c: req[c] for c in CHAMPS if c in req}      # system et tools sont facultatifs
    return client.messages.count_tokens(model=modele, **entree).input_tokens

for req in echantillon_production:           # une centaine de vraies requêtes
    avant, apres = taille(ANCIEN, req), taille(NOUVEAU, req)
    print(req["id"], avant, apres, f"{apres / avant - 1:+.0%}")
```

Le résultat est une **estimation**, et il ne compte que l'**entrée**. L'endpoint refuse aussi certaines requêtes, par exemple avec la plupart des server tools ou une image donnée par URL. Compare alors le champ `usage` de vraies réponses.

::: example Plus de tokens, et pourtant une entrée moins chère
Une requête de 40 000 tokens d'entrée, sans cache, part de Sonnet 4.6 (3 $ par million en entrée) vers Sonnet 5.6 (2 $, prix de décembre 2026). Avec 30 % de tokens en plus, le même texte en compte environ 52 000.

- Avant : 40 000 × 3 / 1 000 000 = 0,120 $.
- Après : 52 000 × 2 / 1 000 000 = 0,104 $, soit 13 % de moins.

Trois réglages sont pourtant à revoir. Un `max_tokens` de 1 000, réglé au plus juste, peut maintenant **couper** la réponse. Le seuil de compaction, qui déclenche le résumé de l'historique, est atteint plus tôt. Enfin, l'alerte « plus de 45 000 tokens par requête » sonne sans raison.
:::

## Préparer la bascule

```flow
title: On corrige, on rejoue à l'identique, et seulement ensuite on retouche
caption: En pointillé, ce qui fait revenir en arrière. Un gate est un seuil à tenir pour continuer.
dir: TB
node i "Inventaire\net date limite" data
node b "Corriger les erreurs 400\navec une requête d'essai" code
node p "Rejouer la suite\nd'abord sans toucher\naux prompts" code
node d "Gates tenus ?" plain
node t "Retoucher prompt et effort\nun changement à la fois" claude
node s "Shadow mode\npuis canary par conversation" code
node f "100 %, nouvelle baseline" ok
node o "Lot précédent\nencore disponible" data
i -> b
b -> p
p -> d
d -> t "non"
t --> p
d -> s "oui"
s -> f "stable"
s --> o "rollback"
```

**1. Une requête d'essai** (*smoke test*). Corrige les erreurs 400, puis vérifie le champ `response.model` : un fallback ou une gateway peut avoir servi un autre modèle que celui demandé.

**2. L'ancien modèle, aujourd'hui.** Relance l'ancien modèle avec le harness actuel (ton code autour du modèle), au lieu de reprendre le score de l'an dernier. Sinon, tu mesures aussi tout ce qui a changé autour de lui.

**3. Le modèle candidat, prompts inchangés.** Le modèle candidat est la cible que tu testes. Tu isoles ainsi son effet. Lis les résultats par tranche (par langue, par type de demande), en comparant les deux modèles cas par cas (*paired comparison*), comme dans [le module sur les expériences](#/m/experiences).

**4. L'essai de plusieurs efforts** (*effort sweep*). Fixe `effort` explicitement, pars du niveau que la documentation conseille pour la cible, et teste les niveaux voisins. Compare la qualité **et** le coût par tâche réussie.

**5. La retouche des prompts.** Commence par **retirer** les consignes qui compensaient une faiblesse de l'ancien modèle, dans le prompt et dans les descriptions d'outils. N'ajoute ensuite une ligne que pour corriger un comportement observé.

Viennent enfin le *shadow mode*, où le nouveau modèle répond en parallèle sans que personne ne le voie, puis le *canary*, une petite part du trafic réel.

::: key
Versionne ensemble tout ce qui forme la configuration : modèle, prompt, définitions d'outils, effort, `max_tokens`, analyseur de sortie. On déploie et on retire **le lot entier**. Revenir à l'ancien modèle avec le nouveau prompt donne une combinaison que personne n'a testée. Les MCP servers suivent la même règle, détaillée dans [MCP en production](#/m/changements).
:::

```yaml
# Un lot par version, relu en pull request et choisi par un flag
version: sinistres-14
modele: claude-sonnet-5-6
effort: medium
max_tokens: 4000
prompt: prompts/sinistres@9c1e2f
outils: outils/sinistres@4.2.0
evals: { suite: sinistres@31, juge: juge-clarte@6 }
rollback_vers: sinistres-13      # encore disponible jusqu'au 22/01
```

### Compter à rebours, sans les semaines gelées

Beaucoup d'entreprises gèlent leurs mises en production (*change freeze*) pendant les fêtes, les soldes ou la clôture comptable. Pars de la date de retrait, remonte le calendrier, et retire ces semaines du temps disponible.

::: example Soixante jours annoncés, trente-huit utilisables
Une centrale de réservation de stations de ski utilise Opus 4.5. Le retrait est annoncé le 23 novembre 2026 pour le 22 janvier 2027, soit 60 jours. La centrale gèle ses mises en production du 14 décembre au 4 janvier, soit 22 jours. Il reste 21 jours avant le gel et 17 après, soit 38.

L'équipe prévoyait 10 jours de corrections, 5 de shadow mode et 10 de canary, à la suite. Le canary aurait donc commencé le 8 décembre, et le gel l'aurait arrêté après six jours. L'équipe le place après le gel, du 5 au 14 janvier. Il ne reste alors que 7 jours de rollback possible avant le retrait.

Le gel arrête les déploiements, pas la préparation. Pendant ces 22 jours, l'équipe rejoue la suite d'evals hors production et règle les prompts.
:::

```stack
title: Sur 60 jours annoncés, le gel en retire 22
caption: Du 23 novembre au 22 janvier. Le trait « 100 % » marque la fin de la bascule : tout le trafic est sur le nouveau modèle.
seg "corriger, shadow" 21 code "21 jours"
seg "gel : evals seulement" 22 human "22 jours"
seg "canary" 10 data "10 jours"
mark "100 %"
seg "rollback" 7 ok "7 jours"
```

Pour gagner du temps, commence avant l'annonce, grâce à la date « pas avant le ». Tu peux aussi faire accepter par écrit une exception au gel.

### Déployer par paliers, avec les pièges de Claude

Un déploiement par paliers (*staged rollout*) répartit d'habitude les **requêtes**. Avec Claude, répartis les **conversations**, et n'envoie que les nouvelles au modèle candidat. Il y a trois raisons :

- **Le raisonnement se perd au retour.** À chaque tour, ton code renvoie les blocs de thinking, qui portent le raisonnement de Claude. Dans une même gamme, un nouveau modèle lit en général ceux du précédent. L'inverse est souvent faux : aucun autre modèle ne lit ceux d'Opus 5.6. Une conversation qui revient à l'ancien modèle, par hasard, par rollback ou par fallback, continue donc sans ce raisonnement. L'API ignore les blocs illisibles, la requête réussit, et aucune erreur ne te prévient. Laisse ces blocs dans l'historique : le modèle qui les a écrits les relira s'il reprend la conversation.
- **Le cache est propre à chaque modèle.** Si une conversation change de modèle au tour 40, tout son historique est relu au prix fort.
- **Le rate limit change de compteur.** Sur l'API Claude, selon les modèles, l'ancien et le nouveau partagent un quota ou en ont chacun un. Vérifie-le avant le palier de 50 %. Il existe aussi une limite de montée en charge (*ramp limit*) par modèle : un trafic qui bondit peut recevoir des 429, même sous le quota.

```seq
title: Changer de modèle en cours de conversation fait perdre le cache à l'aller, et du raisonnement au retour
actor u "Conversation" human
actor a "Ancien modèle" claude
actor n "Nouveau modèle" claude
u -> a "tours 1 à 39"
a --> u "réponses et blocs de thinking"
u -> n "tour 40, envoyé au canary"
note n "aucun cache : tout l'historique est relu au prix fort" danger
n --> u "réponse et blocs de thinking"
u -> a "tour 41, retour à l'ancien modèle"
note a "blocs du tour 40 illisibles : ignorés" danger
a --> u "code 200, contexte appauvri"
```

Pour le **rollback**, prépare un interrupteur dans la configuration, teste-le avant le canary, et écris les seuils qui déclenchent le retour. Une fois l'ancien modèle retiré, aucun rollback vers lui n'est possible. Prévois donc de finir la bascule plusieurs semaines avant.

## Figer, retoucher, refaire la baseline ou reporter

Tu es **prêt à migrer** (*migration readiness*) quand six réponses sont « oui » :

1. Les erreurs 400 et les nouveaux `stop_reason` sont-ils traités dans le code ?
2. Les gates critiques tiennent-ils, tranche par tranche, avec le même juge ?
3. Les tokens, `max_tokens`, seuils et alertes ont-ils été recalculés ?
4. L'effort est-il fixé, avec un coût par tâche connu ?
5. Rétention, région et fonctions requises sont-elles compatibles avec la cible ?
6. Le rollback a-t-il été essayé, et existe-t-il jusqu'à la fin des paliers ?

Une réponse « non » te renvoie vers une ligne de ce tableau.

| Décision | Quand la choisir | Ce que tu fais | Risque accepté |
|---|---|---|---|
| **Figer** | Le modèle est Active, sans échéance proche, et le candidat n'apporte aucun gain | Garder l'identifiant, noter la date « pas avant le », planifier une revue | La dette grandit à chaque version sautée |
| **Retoucher** | Un gate échoue sur un comportement que le prompt gouverne : longueur, format, excès de tool calls | Faire un changement à la fois, et rejouer toute la suite | Le réglage prend du temps, et le prompt devient propre à un modèle |
| **Refaire la baseline** | La qualité tient, mais les chiffres de référence ont bougé : tokens, coût, latence, juge | Mesurer une nouvelle référence, recalculer les seuils et les alertes | Les courbes historiques ne sont plus comparables : note la date dessus |
| **Reporter** | Un gate critique échoue, ou une contrainte (rétention, région) exclut la cible, et il reste du temps | Fixer la condition de reprise et une date | L'échéance se rapproche |

La décision se prend **par service**, pas pour toute la plateforme. Migre ceux qui passent leurs gates. Garde l'ancien modèle pour les autres, avec une date de nouvel essai. Pour un produit neuf, évite un modèle dont le retrait est annoncé si son successeur passe déjà tes gates. Tu paierais deux mises en production au lieu d'une.

```matrix
title: Le temps restant et les gates critiques donnent la décision
x "Temps avant le retrait" "court" "long"
y "Gates critiques" "échec" "tenus"
tl "Migrer maintenant" "Avance par paliers rapides, avec un rollback prêt tant que l'ancien modèle existe." ok
tr "Migrer à ton rythme" "Tu peux aussi figer, si le modèle candidat n'apporte rien." ok
bl "Réduire le risque" "Prends un autre modèle actif, réduis le périmètre, ou fais relire par une personne les cas en échec." danger
br "Reporter et retoucher" "Écris la condition de reprise et une date." human
```

Une fois la date de retrait annoncée, figer ne fait que gagner du temps jusqu'à cette date. Tu choisis entre plusieurs cibles **actives**, pas entre migrer et rester.

### La réponse est-elle fausse, ou seulement écrite autrement ?

Le score baisse, alors que le lot de cas et le grader (ce qui note) n'ont pas changé. Avant de décider, lis dix à vingt échecs du nouveau modèle, et classe chacun.

| Ce que tu lis | Diagnostic | Ce que tu fais |
|---|---|---|
| Le fait, le montant ou la décision est faux | Vraie régression | Retoucher, ou reporter |
| Le fond est juste, et seuls les mots, l'ordre ou la longueur changent | Grader trop rigide : il compare le texte exact | Noter le champ ou le sens, puis refaire la baseline |

Dans le second cas, fais **renoter les sorties des deux modèles** par le grader corrigé. Sinon, tu compares deux notes prises avec deux règles différentes.

::: example Huit points perdus, dont six à cause du grader
Sur 200 cas, le score passe de 92 % à 84 %. L'équipe relit les 32 échecs du nouveau modèle. Dans 14 cas, soit 7 points, la réponse est juste : « 1 200 euros » au lieu de « 1 200 € ». Elle corrige le grader, qui compare maintenant le montant, puis renote tout. Le nouveau modèle obtient 91 %. L'ancien passe à 93 %, car deux de ses bonnes réponses étaient refusées aussi. La vraie baisse est de 2 points, et non de 8.
:::

::: trap Assouplir un grader qui avait raison
Parfois, la forme fait partie du contrat : un JSON lu par un programme, une mention légale à reproduire mot pour mot. Une réponse écrite autrement est alors une vraie régression. Garde le grader exact, et corrige le prompt ou impose un schéma de sortie.
:::

## Quand le juge change aussi

L'ancien juge, le modèle qui note les réponses, est retiré le même mois que l'ancien modèle. Tu passes les deux d'un coup, et le score descend de 88 à 83. Est-ce une régression ?

Impossible à dire : deux choses ont bougé. Tu as archivé les sorties, donc tu peux faire noter les quatre combinaisons.

```flow
title: Le nouveau modèle ajoute 2 points, le nouveau juge en retire 7
caption: Les deux chemins mènent du score de départ au score affiché. Chaque flèche ne change qu'une chose.
dir: TB
node a "88, au départ\nancien modèle\nancien juge" plain
node b "90\nnouveau modèle\nancien juge" ok
node c "81\nancien modèle\nnouveau juge" danger
node d "83, affiché\nnouveau modèle\nnouveau juge" data
a -> b "modèle : +2"
a -> c "juge : −7"
b -> d "juge : −7"
c -> d "modèle : +2"
```

Avec le même juge, le nouveau modèle gagne 2 points : de 88 à 90, ou de 81 à 83. Sur les mêmes sorties, le nouveau juge est plus sévère de 7 points. La baisse venait du juge, pas du modèle. Si l'ancien juge n'est plus disponible, fais renoter les anciennes sorties par le nouveau : 81 contre 83 suffit à conclure. Il reste à vérifier, sur des cas notés par des humains, que ce nouveau juge est d'accord avec eux, comme dans [le module sur le juge](#/m/juge-llm).

La règle générale : migre d'abord le juge, recalibre-le, refais la baseline de l'ancien modèle, puis migre le modèle.

::: case Quarante jours avant le retrait
**Situation.** Un assureur extrait des données de sinistres avec un modèle déprécié, retiré dans 40 jours sur l'API Claude. L'équipe a essayé la cible recommandée en changeant seulement l'identifiant. L'exactitude est passée de 95 % à 91 %, le coût a augmenté de 18 %, et 2 % des JSON sont illisibles. Le directeur propose d'attendre la version suivante.

**Ce qu'on élimine.** On ne peut ni attendre ni figer : dans 40 jours, les requêtes échoueront, et la version suivante n'a ni date ni garantie.

**Ce qu'on constate.** Les JSON illisibles ont tous `stop_reason: "max_tokens"`. Le plafond de 1 000 tokens était réglé sur l'ancien comptage, et le thinking y compte aussi. Sans ces cas, l'exactitude remonte à 93 %. Les échecs restants se concentrent sur les constats manuscrits. Le surcoût vient du thinking, désormais actif et jamais réglé par `effort`, et d'une consigne « relis TOUJOURS trois fois », que le nouveau modèle applique à la lettre.

**Décision.** Relever `max_tokens`, fixer l'effort après avoir comparé plusieurs niveaux, retirer la consigne de relecture, puis rejouer la suite. Refaire la baseline de tokens et de coût. Envoyer les manuscrits en relecture humaine tant que leur gate n'est pas tenu. Le shadow commence au jour 10, et le canary au jour 15, sur les nouveaux dossiers. Tout le trafic bascule au jour 25. Il reste 15 jours pendant lesquels le rollback existe encore.

**Ce qu'on n'a pas fait.** On n'a pas réécrit tout le prompt, car la moitié du problème venait d'un plafond de tokens. On n'est pas passé non plus sur une plateforme où le modèle vit plus longtemps : la date recule, mais au prix d'une seconde migration.
:::

```stack
title: Finir la bascule 15 jours avant le retrait laisse le temps d'un rollback
caption: Les 40 jours du cas ci-dessus. Le trait « 100 % » marque la fin de la bascule.
seg "corriger, rejouer" 10 code "10 jours"
seg "shadow" 5 ext "5 jours"
seg "canary" 10 data "10 jours"
mark "100 %"
seg "rollback encore possible" 15 ok "15 jours"
seg "retiré" 4 danger
```

## D'une plateforme à l'autre

Migrer le modèle et changer de plateforme sont **deux** projets. Si tu dois faire les deux, sépare-les pour savoir ce qui a causé un écart. Vérifie à chaque fois :

- **L'identifiant.** Bedrock ajoute le préfixe `anthropic.`, et parfois une zone, comme dans `global.anthropic.claude-opus-5-6`. Foundry attend le nom de ton déploiement.
- **Les fonctions disponibles.** Le traitement par lots d'Anthropic (*Message Batches*) et la Files API n'existent ni sur Bedrock ni sur Google Cloud géré par Google. Ces deux clouds ont leur propre service de lots : vérifie qu'il accepte ton modèle. Vérifie aussi chaque server tool.
- **La forme des erreurs.** Avec un modèle 5.6, une sortie qui ne respecte pas le schéma JSON donne un code 200 et un `stop_reason` dédié sur l'API Claude, mais une erreur sur Bedrock.
- **Le calendrier.** Les dates de retrait ne sont pas les mêmes.
- **Les conversations en cours.** Les blocs de thinking des modèles les plus récents, comme Opus 5.6, Sonnet 5.5 et 5.6 ou Haiku 5.5, ne se lisent que dans le compte qui les a produits, ou un compte lié. Termine chaque conversation là où elle a commencé.

## Pièges d'examen

- **« Changer l'identifiant et surveiller les erreurs »** : les régressions importantes ne lèvent aucune erreur.
- **« Rester sur l'ancien modèle »** ne tient que jusqu'à la date de retrait de l'énoncé : ensuite, les requêtes échoueront.
- **« Réécrire tous les prompts avant de tester »** : on rejoue d'abord à l'identique, pour savoir ce que le modèle change.
- **« Garder le même niveau d'effort, donc le même comportement »** : le même nom de niveau ne donne pas la même quantité de réflexion d'un modèle à l'autre.
- **« Canary à 10 % des requêtes »** ne convient pas à un agent à plusieurs tours : la répartition se fait par conversation.
- **« Le score a baissé, donc le modèle a régressé »** : lis d'abord les échecs, car un grader qui compare le texte exact refuse aussi de bonnes réponses. Si le juge a changé en même temps, fais renoter les sorties archivées.
- **« Le nouveau modèle compte 30 % de tokens en plus, donc il coûte 30 % de plus »** : multiplie par le prix, puis regarde le coût par tâche.

## Fiche de révision

| À savoir | Règle |
|---|---|
| États | Active, Legacy (plus de mise à jour), Deprecated (date de retrait fixée), Retired (les appels échouent) |
| Préavis d'Anthropic | 60 jours au moins pour un modèle public |
| Après retrait | 404 `not_found_error` sur l'API Claude |
| Bedrock, Google Cloud géré par Google | Chaque plateforme fixe ses propres dates |
| Identifiant | Il désigne une pinned version, même sans date à partir des modèles 4.6 |
| Alias | Il avance avec les sorties : `opus` ou `sonnet` dans Claude Code, et `claude-haiku-4-5` sur l'API Claude |
| Inventaire | Cherche l'ancien modèle partout : export CSV de l'usage, code, configuration, juge, tableaux de bord |
| Changements cassants | Selon la cible, erreur 400 pour `temperature`, prefill, `budget_tokens`, thinking désactivé, outil forcé, system prompt ou historique modifié, rétention de 30 jours refusée |
| Changements silencieux | Sans aucune erreur : autre effort par défaut, thinking actif d'office, nouveau tokenizer, autre longueur, nouveaux `stop_reason` |
| Première eval | Garde les prompts inchangés et relance l'ancien modèle le même jour |
| Figer (garder l'ancien) | Quand le modèle est Active, sans échéance proche ni gain attendu |
| Retoucher les prompts | Quand un gate (seuil à tenir) échoue sur un comportement que le prompt gouverne |
| Refaire la baseline | Quand la qualité tient, mais que les chiffres de référence sont périmés |
| Reporter | Quand un gate critique échoue ou qu'une contrainte exclut la cible, et qu'il reste du temps |
| Canary | Répartis par conversation, et n'envoie que les nouvelles au modèle candidat |
| Gel des mises en production | Pars de la date de retrait, et enlève ces semaines du temps disponible |
| Rollback | Reviens à l'ancien lot complet (modèle, prompt, outils), testé avant. Impossible une fois l'ancien modèle retiré |
| Remplaçant recommandé | Vérifie qu'il n'a pas déjà un successeur et qu'il respecte tes contraintes, puis passe les evals |
| Score en baisse | Lis dix à vingt échecs. Si le fond est faux, c'est une régression. Si seuls les mots changent, corrige le grader, puis renote les deux modèles |
| Juge et modèle | N'en change qu'un à la fois. Sinon, fais renoter les sorties archivées |

**Le réflexe** : devant un score qui baisse après une migration, demande tout ce qui a changé en même temps que le modèle.
