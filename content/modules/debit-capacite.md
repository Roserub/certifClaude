---
id: debit-capacite
title: Débit, quotas et planification de capacité
summary: Trouver la limite qui bloque en premier, la lever au moindre coût, et empêcher un tenant d'épuiser le quota des autres.
minutes: 40
objectives: [D2.2, A3.3]
sources:
  - title: Rate limits (Claude Docs)
    url: https://platform.claude.com/docs/en/api/rate-limits
  - title: Batch processing (Claude Docs)
    url: https://platform.claude.com/docs/en/build-with-claude/batch-processing
  - title: Workspaces (Claude Docs)
    url: https://platform.claude.com/docs/en/manage-claude/workspaces
  - title: Rate Limits API (Claude Docs)
    url: https://platform.claude.com/docs/en/manage-claude/rate-limits-api
---

## En une minute

- Trois **rate limits** (limites par minute) s'appliquent en parallèle à chaque groupe de modèles : requêtes (**RPM**), tokens d'entrée (**ITPM**) et tokens de sortie (**OTPM**). La première que tu atteins te bloque, même si les deux autres sont loin.
- Les tokens **lus depuis le cache ne comptent pas** dans l'ITPM. Un bon taux de cache, la part de l'entrée lue depuis le cache, augmente ton débit sans changer de limite.
- Avant d'optimiser, trouve la **contrainte limitante** (*binding constraint*), la limite que tu atteins en premier. Un levier qui agit sur une autre ne sert à rien.
- Les limites appartiennent à l'**organisation**. Sans quota par **tenant** (une entité cliente de ta plateforme) dans ta gateway, un seul tenant peut bloquer tous les autres.
- Tout ce qui peut attendre passe par **Message Batches**, à moitié prix et avec des limites séparées. En échange, tu attends jusqu'à 24 heures, et les résultats arrivent dans le désordre.

## Les compteurs

Ton application envoie 300 requêtes par minute, pour une limite de 4 000. Pourtant elle reçoit des 429, car chaque requête contient 12 000 tokens d'entrée hors cache (*uncached*). Cela fait 300 × 12 000 = 3,6 millions de tokens par minute, pour une limite de 2 millions. Le compteur de requêtes est presque vide, celui des tokens déborde.

| Compteur | Ce qui compte | Ce qui ne compte pas |
|---|---|---|
| RPM | Chaque requête, y compris celles qui finissent en refus | |
| ITPM | `input_tokens` + `cache_creation_input_tokens` | `cache_read_input_tokens` |
| OTPM | Les tokens réellement générés, thinking compris | La valeur de `max_tokens` |

La dernière ligne surprend. Baisser `max_tokens` « pour économiser du quota » ne libère rien en soi : seuls les tokens produits comptent. Un plafond trop bas réduit la sortie seulement parce qu'il coupe des réponses, qu'il faut souvent redemander.

Ces règles sont celles de l'API Claude. Ailleurs, vérifie-les :

- **Amazon Bedrock, endpoint `bedrock-runtime`** : `max_tokens` est déduit du quota **au début** de la requête, puis la part inutilisée est rendue à la fin. Là, un plafond trop haut réduit vraiment le nombre de requêtes simultanées. Un token de sortie peut aussi compter pour plusieurs, selon le modèle : c'est le *burndown rate*.
- **Google Cloud (offre gérée par Google) et Microsoft Foundry** : les quotas sont ceux du fournisseur, et c'est à lui qu'on demande une hausse.
- **Claude Platform on AWS** : les limites sont celles d'Anthropic, comme sur cette page, mais on ne peut pas régler de limite par minute pour un workspace.

### Un seau, pas une fenêtre

L'API utilise l'algorithme du **token bucket** : un seau se remplit en continu et chaque requête y puise. (Ici « token » désigne une unité du seau, pas un morceau de texte.)

```stack
title: Une rafale vide le seau d'un coup, il se remplit d'une requête par seconde
caption: Exemple avec 60 requêtes par minute et un seau de 10. Il est de nouveau plein après 10 secondes, puis ne monte plus.
row "Avant la rafale : 10 requêtes en réserve"
seg "seau plein" 10 data
row "60 requêtes d'un coup : 10 passent, 50 reçoivent un 429"
seg "seau vide" 10 plain
row "4 secondes plus tard : 4 requêtes peuvent passer"
seg "rempli" 4 data
seg "vide" 6 plain
```

Une limite de 60 requêtes par minute peut donc s'appliquer comme une requête par seconde. Une rafale provoque des 429, même si la minute entière reste sous la limite. **Étaler** les envois compte donc autant que respecter la moyenne.

Une quatrième limite s'ajoute, la **ramp limit** : la vitesse à laquelle ton usage d'un modèle peut grandir. À chaque minute, tu peux dépasser ton pic récent d'un certain pas, pas davantage. Un job qui passe de zéro à plein régime en dix secondes peut recevoir un 429 alors qu'il est loin de ses quotas. Le type d'erreur reste `rate_limit_error`, et le détail `error.details.error_code` vaut `ramp_limit_exceeded`. Le remède est une montée par étapes. Les tokens lus depuis le cache n'y comptent pas non plus.

### Où sont posées les limites

Le **palier d'usage** (*usage tier*) de l'organisation fixe les valeurs et un plafond de dépense mensuel. Il monte avec l'historique d'usage, ou sur demande. Une fois ce plafond atteint, l'API renvoie un 429 sans `retry-after`, avec le détail `enforced_spend_limit_reached`, jusqu'au mois suivant ou jusqu'à un palier plus haut : attendre un peu n'y change rien. Une limite de dépense que tu fixes toi-même se reconnaît autrement : elle renvoie une erreur **400**. Les valeurs changent : lis les tiennes dans la Console. Ta gateway peut les lire par la Rate Limits API, au lieu de les figer dans son code.

Un **workspace** peut recevoir une limite plus basse que celle de l'organisation. Retiens deux propriétés :

- Une limite de workspace **plafonne**, elle ne réserve pas. Elle protège les autres workspaces de celui-ci. Elle ne protège pas celui-ci des autres.
- Elle ne peut pas dépasser celle de l'organisation. Créer dix workspaces ne donne pas dix fois le quota.

Pour protéger la production, on plafonne donc l'autre workspace :

```stack
title: C'est le plafond de l'un qui protège la part de l'autre
caption: Une organisation avec 2 millions d'ITPM. Seul le workspace d'expérimentation a une limite, à 500 000.
row "L'expérimentation tourne à fond"
seg "Expérimentation" 50 data "500 000, son plafond"
seg "Production" 150 ok "au moins 1 500 000"
row "L'expérimentation est à l'arrêt"
seg "Production" 200 ok "jusqu'à 2 000 000"
```

## Trouver la limite atteinte en premier

Pour chaque compteur, calcule le nombre maximal de requêtes par minute qu'il autorise : la limite divisée par ce qu'une requête consomme. Le plus petit résultat est ta capacité réelle. Prends une requête avec 2 000 tokens d'entrée hors cache et 800 tokens de sortie.

```stack
title: La capacité est la plus courte des trois barres
caption: Requêtes par minute autorisées par chaque limite. Ici, la sortie bloque à 500, quoi qu'on fasse sur les deux autres.
row "RPM : 4 000"
seg "4 000 requêtes par minute" 4000 data
row "ITPM ÷ entrée hors cache : 2 000 000 ÷ 2 000 = 1 000"
seg "1 000" 1000 data
seg "" 3000 plain
row "OTPM ÷ sortie : 400 000 ÷ 800 = 500"
seg "500" 500 danger
seg "" 3500 plain
```

Un meilleur cache qui diviserait l'entrée comptée par deux ferait passer la deuxième barre de 1 000 à 2 000. La capacité resterait à 500.

Bouge les curseurs jusqu'à ce que chaque limite bloque à son tour, puis regarde ce qui se passe quand le taux de cache tombe à zéro.

::: lab ratelimit
:::

Une autre contrainte se cache parfois dans **ton** code : le nombre d'appels simultanés. Il vaut le débit multiplié par la durée. À 20 requêtes par seconde et 15 secondes de génération, il faut 300 appels simultanés. Un pool de 50 connexions te limite à 3,3 requêtes par seconde, sans un seul 429. Un temps d'attente qui monte **sans** 429 désigne ce goulot d'étranglement (*bottleneck*).

## Lever la contrainte au moindre coût

Une contrainte peut être un débit, une latence, un coût ou une qualité. Voici les principaux leviers. Chacun n'agit que sur certaines contraintes.

| Levier | Agit sur | N'agit pas sur | Ce que tu risques |
|---|---|---|---|
| **Prompt caching** | ITPM, coût d'entrée, time to first token (TTFT) | OTPM, durée de génération | Rien sur la qualité |
| **Profondeur de retrieval** (passer de 20 à 5 passages, avec un reranker qui les trie) | ITPM, coût, TTFT | OTPM | Perdre le bon passage |
| **Sortie plus courte, effort plus bas** | OTPM, latence totale, coût de sortie | ITPM | Un raisonnement moins poussé |
| **Modèle plus léger** sur une partie du trafic | Coût, latence, et quota s'il a ses propres limites | | La qualité des cas difficiles |
| **Mode d'appel : batch** | Coût, tous les quotas de l'API Messages | Latence, qui devient imprévisible | Une réponse trop tardive |
| **Regrouper plusieurs éléments par requête** | RPM, et l'entrée si les consignes ne sont pas en cache | OTPM, puisque chaque élément garde sa réponse | Un élément oublié, ou une réponse attribuée au mauvais élément |
| **Mode d'appel : streaming** | Attente perçue | Débit, coût, latence totale | |
| **Palier d'usage supérieur** | RPM, ITPM, OTPM | Latence, coût par requête, erreurs 529 (surcharge du service) | Délai d'obtention |

Commence par le cache, car il ne touche pas à la qualité. Retire ensuite ce qui est inutile, comme les passages jamais cités et les sorties bavardes. Déplace vers le batch ce qui peut attendre. Ne change de modèle ou ne réduis le retrieval qu'après, avec une eval à l'appui.

Si le RPM est plein alors que les tokens sont loin de leur limite, tes requêtes sont trop petites. Mets 20 éléments courts dans un seul appel, avec un identifiant pour chacun, et vérifie par code que 20 réponses reviennent. Le batch lève aussi cette limite, mais seulement si personne n'attend.

```flow
title: Le compteur plein désigne le levier
caption: Un seul levier à la fois, puis on recalcule : la contrainte peut avoir changé de place.
dir: TB
node q "Un compteur est-il plein ?\nà la minute la plus chargée" plain
node la "Chercher dans ton code\npool de connexions, outils en série" code
node c "Lequel ?" plain
node ia "Lire moins\ncache, puis moins de passages" ok
node oa "Écrire moins\nréponse courte, effort plus bas" ok
node ra "Appeler moins\nregrouper, ou batch" ok
q -> la "non, et pourtant ça attend"
q -> c "oui"
c -> ia "ITPM"
c -> oa "OTPM"
c -> ra "RPM"
```

::: trap Le levier juste sur la mauvaise contrainte
L'énoncé dit : « OTPM à 98 %, ITPM à 35 %, taux de cache de 20 % ». Le taux de cache saute aux yeux, et le remonter ferait baisser la facture. Il ne ferait pas disparaître un seul 429. La bonne réponse agit sur la sortie.
:::

Le détail de chaque levier est dans [le coût](#/m/cout) et [la latence](#/m/latence), et le réglage du retrieval dans [le RAG](#/m/rag).

## Files, backpressure et priorités

Quand la demande dépasse la capacité, il faut retarder ou refuser des requêtes. Si tu ne choisis pas lesquelles, l'utilisateur subit un timeout. L'architecture ressemble à celle d'une API gateway classique, avec une différence : on compte en **tokens**, pas en requêtes, car deux requêtes peuvent différer d'un facteur mille.

```flow
title: Un quota par tenant, deux files, un seul limiteur devant l'API
caption: Le limiteur est commun à tous les réplicas. Sinon chacun croit disposer du quota entier.
dir: TB
node cl "Tenants A, B, C" human
group gw "Gateway" code
node ad "Admission\nquota de tokens par tenant" code
node hi "File interactive\ncourte, prioritaire" data
node lo "File de fond\nlongue" data
node lim "Limiteur global\nRPM, ITPM, OTPM" code
end
node api "API Messages" claude
node bat "Message Batches\nlimites séparées" claude
cl <-> ad "requête, ou 429"
ad -> hi
ad -> lo
hi -> lim
lo -> lim "s'il reste du quota"
lo -> bat "peut attendre"
lim <-> api "en-têtes de quota"
```

**File bornée** (*bounded queue*)**.** Une file sans limite cache le problème : elle grandit, et chaque requête est servie trop tard. Donne-lui une taille maximale et une échéance par message. Une demande de chat vieille de 60 secondes ne mérite plus d'appel : son auteur est parti.

**Backpressure.** C'est le ralentissement qui remonte vers la source. Quand la file est pleine, réponds tout de suite « réessaie dans 20 secondes » au lieu d'accepter. Si les demandes viennent d'une autre file interne, cesse de la lire. La saturation doit se voir à l'entrée, pas au fond du système.

**Priorités.** Ne compte pas sur l'API pour classer tes requêtes. Son Priority Tier, un engagement commercial de capacité, n'est plus vendu : seuls les contrats en cours vont à leur terme, sur des modèles plus anciens. Pour une capacité garantie, il faut passer par l'équipe commerciale d'Anthropic. L'ordre de passage est donc **ta** responsabilité. Réserve une part du quota à l'interactif, et garde un débit minimal pour le trafic de fond, sinon il n'avance jamais (*starvation*).

**Pilotage par les en-têtes.** Chaque réponse de l'API Claude indique ce qui reste, par exemple `anthropic-ratelimit-output-tokens-remaining`. Foundry n'envoie pas ces en-têtes : là, le limiteur compte seul. Le limiteur estime le coût d'une requête avant l'envoi, puis se corrige avec `usage` après la réponse. Il ralentit avant le 429 au lieu de le subir. Quand un 429 arrive quand même, suis les règles de [la fiabilité](#/m/fiabilite).

**Compteur partagé.** Un limiteur gardé dans la mémoire de chaque pod multiplie le débit autorisé par le nombre de pods. Dès que l'autoscaling agit, le total dépasse le quota. Range le compteur dans un stockage partagé.

## Message Batches

Un batch est une liste de requêtes Messages traitées en arrière-plan. Tu déposes la liste, tu interroges son état, puis tu récupères un fichier de résultats.

| Propriété | Conséquence pour ta conception |
|---|---|
| Moitié prix sur l'entrée et la sortie | C'est le premier levier de coût pour tout travail qui peut attendre |
| La plupart des batches finissent en moins d'une heure, mais ils n'expirent qu'à 24 heures | Le délai n'est pas garanti : ne promets pas un SLA d'une heure |
| Limites séparées, sans ramp limit | Un gros job ne prend rien au trafic interactif. La file des requêtes en attente a aussi sa limite |
| 100 000 requêtes ou 256 Mo par batch | Découper les gros volumes |
| Résultats **dans le désordre** | Relier par `custom_id`, jamais par le rang |
| Résultats téléchargeables 29 jours | Copier les résultats chez toi. Incompatible avec le zero data retention |
| Paramètres validés seulement pendant le traitement | Tester une requête sur l'API Messages avant d'en déposer 80 000 |

Le batch refuse quelques options, dont le streaming, le fast mode et le server-side fallback. Les outils serveur y fonctionnent, mais un appel à ton propre outil demande une nouvelle requête : ce n'est pas l'endroit pour une boucle d'agent. Le cache y fonctionne sans garantie (*best effort*) : choisis sa durée d'une heure, mieux adaptée. Message Batches n'existe pas sur toutes les plateformes cloud, comme l'explique [le module sur les surfaces](#/m/surfaces-runtimes).

### La reprise partielle

Un batch terminé n'est pas un batch réussi. Chaque ligne porte son propre résultat, et l'échec de l'une ne touche pas les autres. On reprend donc **seulement ce qui manque**, comme on relance les pods en échec d'un Job et pas le Job entier.

```flow
title: Selon son résultat, chaque ligne est rangée, corrigée ou relancée
caption: En haut, le résultat porté par la ligne. En bas, ce que fait ton code.
dir: TB
node s "succeeded" plain
node e "errored" plain
node x "expired, canceled" plain
node a1 "Ranger\nupsert par custom_id" ok
node a2 "Corriger d'abord\npuis redéposer" danger
node a3 "Relancer telle quelle" code
s -> a1 "end_turn"
s -> a2 "coupée ou refusée"
e -> a2 "requête invalide"
e -> a3 "erreur serveur"
x -> a3 "jamais traitée"
```

```python
PASSAGERES = {"api_error", "overloaded_error", "timeout_error", "rate_limit_error"}

def trier(client, batch_id, magasin):
    a_relancer, a_corriger = [], []
    for ligne in client.messages.batches.results(batch_id):   # ordre quelconque
        cid, res = ligne.custom_id, ligne.result
        if res.type == "succeeded":
            if res.message.stop_reason == "end_turn":
                magasin.upsert(cid, res.message)               # rejouable sans doublon
            else:
                a_corriger.append((cid, res.message.stop_reason))
        elif res.type in ("expired", "canceled"):
            a_relancer.append(cid)                             # non facturée
        elif res.error.error.type in PASSAGERES:
            a_relancer.append(cid)                             # erreur serveur
        else:
            a_corriger.append((cid, res.error.error.type))     # requête invalide, droit, modèle
    return a_relancer, a_corriger
```

L'écriture est un *upsert* par `custom_id` : relire le fichier deux fois ne crée pas de doublon. Et un `succeeded` peut contenir une réponse coupée ou un refus, d'où la lecture de `stop_reason`. Si tes requêtes utilisent des outils serveur, `pause_turn` indique un tour inachevé, à continuer dans une nouvelle requête.

::: example Tenir une échéance avec un batch
Des rapports doivent être prêts à 8 h. Le batch peut prendre 24 heures, et il faut 2 heures pour rejouer les lignes expirées sur l'API Messages. Le dépôt a donc lieu au plus tard à **6 h la veille**. Si les données n'arrivent qu'à minuit, le batch seul ne tient pas la promesse. Tu peux déposer le batch, l'annuler à 5 h et traiter le reste en direct, à condition d'avoir le quota pour ce reste. L'annulation n'est pas immédiate : attends l'état `ended`, puis lis les résultats déjà prêts avant de relancer.
:::

## Plusieurs tenants, un seul quota

Tous tes tenants partagent les limites de ton organisation. Un tenant qui importe 30 000 documents peut remplir l'ITPM à lui seul, et les 400 autres reçoivent des 429. C'est le **noisy neighbor**, le voisin bruyant.

| Mécanisme | Ce qu'il apporte | Sa limite |
|---|---|---|
| Token bucket par tenant dans la gateway | Isole vraiment les tenants, et se règle par contrat | Tu dois le construire, avec un compteur partagé |
| File équitable (*weighted fair queuing* : chaque tenant à tour de rôle, selon son poids) | Le gros tenant ne prive personne et utilise la capacité libre | Ajoute une attente au gros tenant |
| Workspace par environnement ou par produit | La plateforme applique le plafond, et le coût se lit par workspace | Plafonne sans réserver. Sur l'API Claude, le cache est séparé par workspace |
| Budget de dépense par tenant | Arrête une boucle d'agent qui s'emballe | Ne protège pas les limites par minute |
| Import en masse vers Message Batches | Sort l'import du quota interactif | Réponse différée, jusqu'à 24 h |

Une limite fixe par tenant protège les autres, mais gaspille : un tenant peut être freiné alors que la moitié du quota reste libre. Distingue la **part garantie** et le **plafond**. Chaque tenant a une part toujours disponible. Au-delà, il emprunte la capacité libre, que la gateway lui reprend dès qu'un autre tenant réclame sa part. C'est l'idée des `requests` et des `limits` de Kubernetes.

Compte les quotas en tokens et par type : un quota de « 100 requêtes par minute » laisse passer 100 requêtes de 150 000 tokens. Quand un tenant dépasse son quota, renvoie-lui ton propre 429 avec un `retry-after`. Ne lui transmets pas celui d'Anthropic.

Un workspace par tenant semble simple, mais devient lourd dès quelques dizaines de tenants. Il fragmente le cache d'un préfixe commun et ne garantit rien, sauf si la somme des plafonds reste sous la limite de l'organisation. Garde cette solution pour les contrats qui exigent l'isolation, un cas traité dans [la conformité](#/m/conformite).

## Planifier la capacité : un calcul complet

Un assistant de support doit ouvrir à toute la clientèle dans six semaines.

**1. Le trafic à la pointe.** 90 000 conversations par jour, 5 tours chacune : 450 000 requêtes. L'heure la plus chargée en reçoit 15 %, soit 67 500, donc 1 125 par minute en moyenne. À l'intérieur de l'heure, la minute la plus forte vaut 1,6 fois la moyenne : **1 800 requêtes par minute**.

**2. Le profil d'une requête**, mesuré sur le pilote et non estimé : 9 000 tokens d'entrée, dont 7 500 lus depuis le cache, et 450 tokens de sortie.

**3. La demande contre les limites**, avec des valeurs d'exemple. L'entrée hors cache vaut 9 000 − 7 500 = 1 500 tokens.

| Compteur | Demande à la pointe | Limite actuelle | Taux | Palier d'usage suivant | Taux |
|---|---|---|---|---|---|
| RPM | 1 800 | 4 000 | 45 % | 10 000 | 18 % |
| ITPM | 1 800 × 1 500 = 2,7 M | 2 M | **135 %** | 5 M | 54 % |
| OTPM | 1 800 × 450 = 810 000 | 400 000 | **203 %** | 1 M | **81 %** |

**4. La marge.** On vise 70 % au plus, pour absorber les nouvelles tentatives (*retries*) et une croissance imprévue. Au palier d'usage suivant, la sortie reste trop haute. Raccourcir les réponses de 450 à 350 tokens donne 630 000, soit 63 %. L'eval dit si la qualité tient.

**5. Les appels simultanés** (*concurrency*)**.** 1 800 par minute font 30 par seconde. À 9 secondes par réponse, il en faut 270 : c'est la taille du pool.

**6. La dépense du mois.** Un palier d'usage a aussi un plafond de dépense, séparé des limites par minute. À 450 000 requêtes par jour, un mois en compte 13,5 millions. À 0,7 centime de dollar la requête, cela fait environ 95 000 $. Un palier dont le plafond est de 1 000 $ s'arrêterait dès le premier jour, même avec des limites par minute suffisantes. Il faut donc un palier qui convient sur **les deux** plans.

**7. Le scénario dégradé.** Un déploiement casse le cache. L'entrée hors cache passe de 1 500 à 9 000 tokens, soit 16,2 M par minute : 324 % de la nouvelle limite. Les 429 arrivent en quelques secondes, sans un utilisateur de plus.

```stack
title: Après le plan, chaque compteur reste sous 70 % à la pointe
caption: Avec les nouvelles limites et des réponses raccourcies. La sortie, en rouge, n'est qu'à 7 points de la cible : on la surveille en premier.
row "RPM"
seg "18 %" 18 ok
seg "libre" 52 plain
mark "cible : 70 %"
seg "marge" 30 data
row "ITPM"
seg "54 %" 54 ok
seg "libre" 16 plain
seg "marge" 30 data
row "OTPM"
seg "63 %" 63 danger
seg "libre" 7 plain
seg "marge" 30 data
```

**Décision.** Demander dès maintenant un palier dont les limites par minute **et** le plafond de dépense conviennent, car l'obtenir prend du temps. Raccourcir les sorties. Augmenter le trafic par étapes à l'ouverture, à cause de la ramp limit. Poser une alerte à 70 % sur chaque compteur **et** une alerte sur le taux de cache.

::: key Le taux de cache est un indicateur de capacité
On le suit d'habitude pour la facture. Dans ce calcul, sa chute suffit à passer de 54 % d'usage à une panne complète.
:::

::: case Un import qui bloque 400 tenants
**Situation.** Une plateforme SaaS analyse des contrats. Mardi à 10 h, tous les tenants voient des erreurs. Les tableaux de bord montrent : 429 sur 40 % des requêtes, ITPM à 100 %, OTPM à 30 %, RPM à 8 %, taux de cache normal. Un tenant vient de lancer l'import de 30 000 contrats par l'interface. Son accord de service (*SLA*) promet un traitement « sous 48 heures ».

**Ce qu'on élimine.** Ce n'est pas une surcharge du service, qui donnerait des 529. Ce n'est pas une régression de cache : le taux n'a pas bougé. Le RPM presque vide montre que la taille des requêtes est en cause, pas leur nombre. Un seul tenant produit la saturation : c'est un défaut d'isolation, pas un manque de capacité.

**Décision.** Tout de suite, suspendre la file de ce tenant dans la gateway. Puis envoyer l'import vers Message Batches : les 48 heures promises dépassent les 24 heures d'expiration, l'import coûte moitié moins et l'interactif retrouve son quota. Enfin, donner à chaque tenant son token bucket, mesuré en tokens d'entrée, et une file équitable qui les sert à tour de rôle.

**Ce qu'on n'a pas fait.** Le prochain import aurait aussi rempli le palier d'usage supérieur. Des retries plus nombreux seraient tombés dans un quota déjà plein. Un workspace par tenant aurait limité chacun sans lui garantir de quota, et fragmenté le cache commun. Une limite en nombre de requêtes aurait laissé passer le tenant fautif, qui en faisait peu.
:::

## Pièges d'examen

- **« Baisser `max_tokens` pour moins consommer d'OTPM »** : sur l'API Claude, la limite compte les tokens générés, pas le plafond. Sur l'endpoint `bedrock-runtime` d'Amazon Bedrock, ce plafond est réservé au départ.
- **« Améliorer le cache »** est faux quand l'OTPM est plein, et juste quand c'est l'ITPM.
- **« Créer plusieurs clés ou workspaces pour multiplier le quota »** : la limite est celle de l'organisation.
- **« Utiliser un batch »** est faux dès que l'énoncé exige une réponse en minutes, ou en quelques heures sans solution de secours.
- **« Associer les résultats du batch par leur ordre »** mélange les dossiers sans aucune erreur.
- **« Relancer le batch entier »** repaie ce qui a réussi. On relance les lignes `expired` et les erreurs serveur.
- **« La moyenne est sous la limite »** : regarde la pointe à la minute, et même à la seconde.
- **« Passer au palier supérieur »** quand un seul tenant sature : il remplira aussi la nouvelle limite. Il faut un **quota par tenant**.
- **« Les limites par minute suffisent, donc le palier convient »** : vérifie aussi son plafond de dépense mensuel.

## Fiche de révision

| À savoir | Règle |
|---|---|
| Capacité | Le minimum de RPM, ITPM ÷ entrée hors cache, OTPM ÷ sortie |
| ITPM | Compte l'entrée hors cache et les écritures de cache, pas les lectures |
| OTPM | Compte les tokens générés, thinking compris, pas la valeur de `max_tokens` |
| Quotas sur Bedrock | Avec `bedrock-runtime`, `max_tokens` est réservé au début de la requête, puis ajusté |
| Algorithme | Le token bucket se remplit en continu, et une rafale le vide |
| `ramp_limit_exceeded` | Hausse trop rapide : augmenter par étapes |
| Plafond de dépense atteint | 429 sans `retry-after` pour celui du palier, 400 pour celui que tu as fixé |
| Portée des limites | L'organisation, par groupe de modèles. Un workspace plafonne sans réserver |
| Appels simultanés | Débit × durée |
| ITPM plein | Améliorer le cache, puis envoyer moins de passages |
| OTPM plein | Raccourcir les réponses, baisser l'effort, changer de modèle ou de palier d'usage |
| RPM plein, tokens libres | Regrouper des éléments courts, avec un identifiant pour chacun et un compte vérifié |
| Travail qui peut attendre | L'envoyer à Message Batches |
| Batch | Moitié prix, 24 h au plus, résultats dans le désordre, reliés par `custom_id`, gardés 29 jours |
| Reprise d'un batch | Relancer les lignes expirées et les erreurs serveur, corriger les invalides, lire `stop_reason` |
| Plusieurs tenants | Un token bucket par tenant, compté en tokens, une file équitable, les imports en batch |
| Quota inutilisé | Garantir une part à chaque tenant, puis prêter la capacité libre |
| Plan de capacité | Partir de la pointe et d'un profil mesuré, viser 70 % au plus par compteur, vérifier le plafond de dépense du mois, simuler une panne de cache |

**Le réflexe** : avant de proposer un levier, dis à voix haute quel compteur est plein. Si le levier ne le vide pas, ce n'est pas le bon.
