---
id: debit-capacite
title: Débit, quotas et planification de capacité
summary: Trouver la limite qui bloque en premier, la lever au moindre coût, et empêcher un tenant d'épuiser le quota des autres.
intro: "L'API limite le nombre de requêtes et de tokens par minute. Il faut prévoir quelle limite tu toucheras la première."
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
  - title: How tokens are counted in Amazon Bedrock (AWS)
    url: https://docs.aws.amazon.com/bedrock/latest/userguide/quotas-token-burndown.html
---

## En une minute

- Trois **rate limits** (limites par minute) s'appliquent en parallèle à chaque groupe de modèles : requêtes (**RPM**), tokens d'entrée (**ITPM**) et tokens de sortie (**OTPM**). La première que tu atteins te bloque, même si les deux autres sont loin.
- Sur l'API Claude, les tokens **lus depuis le cache ne comptent pas** dans l'ITPM. Si une plus grande part de l'entrée vient du cache (*cache hit rate*), ton débit augmente sans changer de limite.
- Avant d'optimiser, trouve la **contrainte limitante** (*binding constraint*), la limite que tu atteins en premier. Agir sur une autre limite ne sert à rien.
- Les limites appartiennent à l'**organisation**. Fixe un quota par **tenant** (un client de ta plateforme) dans ta gateway. Sinon, un seul tenant peut bloquer tous les autres.
- Tout ce qui peut attendre passe par **Message Batches**, à moitié prix et avec des limites séparées. En échange, l'attente peut durer 24 heures, une requête non traitée à temps expire, et les résultats arrivent dans le désordre.

## Les compteurs

Ton application envoie 300 requêtes par minute, pour une limite de 4 000. Pourtant, l'API répond par des 429, l'erreur qui signale une limite dépassée. Chaque requête contient en effet 12 000 tokens d'entrée hors cache (*uncached input tokens*). Cela fait 300 × 12 000 = 3,6 millions de tokens par minute, pour une limite de 2 millions. Le compteur de requêtes est presque vide, celui des tokens déborde.

| Compteur | Ce qui compte | Ce qui ne compte pas |
|---|---|---|
| RPM | Chaque requête, y compris celles qui finissent en refusal | La taille de la requête |
| ITPM | L'entrée hors cache (`input_tokens`) et les écritures de cache (`cache_creation_input_tokens`) | Les lectures de cache (`cache_read_input_tokens`) |
| OTPM | Les tokens réellement générés, thinking compris | La valeur de `max_tokens`, la longueur maximale demandée |

La dernière ligne surprend. Baisser `max_tokens` « pour économiser du quota » ne libère rien : seuls les tokens produits comptent. Un plafond trop bas ne réduit la sortie qu'en coupant des réponses, et il faut souvent les redemander.

Ces règles sont celles de l'API Claude. Ailleurs, vérifie-les :

- **Amazon Bedrock, Google Cloud (offre gérée par Google) et Microsoft Foundry** : les quotas sont ceux du fournisseur cloud, et c'est à lui que tu demandes une hausse.
- **Sur Bedrock, avec l'endpoint `bedrock-runtime`** : `max_tokens` est déduit du quota **au début** de la requête, puis la part inutilisée est rendue à la fin. Ici, un plafond trop haut réduit vraiment le nombre de requêtes simultanées. Un token de sortie peut aussi compter pour plusieurs, selon le modèle : c'est le *burndown rate*.
- **Claude Platform on AWS et Google Cloud (offre gérée par Anthropic)** : les limites sont celles d'Anthropic, comme ici. Mais Claude Platform on AWS ne permet pas de régler une limite par minute pour un workspace.

### Un seau, pas une fenêtre

L'API utilise l'algorithme du **token bucket** : un seau se remplit en continu et chaque requête y puise. (Ici « token » désigne une unité du seau, pas un morceau de texte.)

```stack
title: Une rafale vide le seau d'un coup, puis il gagne une requête par seconde
caption: Exemple avec une limite de 60 requêtes par minute et un seau de 10 places. Au bout de 10 secondes, il est de nouveau plein et ne monte plus.
row "Avant la rafale : 10 requêtes en réserve"
seg "Seau plein" 10 data
row "60 requêtes d'un coup : 10 passent, 50 reçoivent un 429"
seg "Seau vide" 10 plain
row "4 secondes plus tard : 4 requêtes peuvent passer"
seg "Rempli" 4 data
seg "Vide" 6 plain
```

Une limite de 60 requêtes par minute peut donc s'appliquer comme une requête par seconde. Une rafale (*burst*) peut alors provoquer des 429, même si la minute entière reste sous la limite. **Étaler** les envois compte autant que respecter la moyenne.

Une quatrième limite s'ajoute, la **ramp limit**. Elle porte sur la vitesse à laquelle ton usage d'un modèle grandit, en tokens. Chaque minute, tu ne peux dépasser ton pic récent que d'une certaine quantité. Un job qui passe de zéro à plein régime en dix secondes peut recevoir un 429 alors qu'il est loin de ses quotas. Le type d'erreur reste `rate_limit_error`, et le détail `error.details.error_code` vaut `ramp_limit_exceeded`. Le remède est d'attendre le délai indiqué, puis de monter par étapes. Les tokens lus depuis le cache n'y comptent pas non plus.

### Où sont posées les limites

L'**usage tier**, le palier de ton organisation, fixe la valeur des limites par minute et un plafond de dépense mensuel (*spend cap*). Le palier Custom, négocié avec Anthropic, n'a pas ce plafond. Tu montes de palier avec l'historique d'usage, ou sur demande. Les valeurs changent : lis les tiennes dans la Console. Ta gateway peut les lire par la Rate Limits API, avec une clé d'administration, au lieu de les figer dans son code.

Une fois le plafond de dépense atteint, l'API renvoie un 429 sans `retry-after`, l'en-tête qui dit combien de temps attendre. Le détail de l'erreur est `enforced_spend_limit_reached`. Réessayer n'y change rien avant le mois suivant, sauf si Anthropic relève ton plafond ou ton palier. Une limite de dépense que tu fixes toi-même se reconnaît autrement : elle renvoie en général une erreur **400**.

Un **workspace** peut recevoir une limite plus basse que celle de l'organisation. Retiens deux propriétés :

- Une limite de workspace **plafonne**, elle ne réserve pas. Elle empêche ce workspace de prendre la part des autres. Elle n'empêche pas les autres de prendre la sienne.
- Elle ne relève pas la limite de l'organisation. Créer dix workspaces ne donne pas dix fois le quota.

Pour protéger le workspace de production, plafonne donc l'autre, celui d'expérimentation :

```stack
title: Plafonner l'expérimentation laisse une part du quota à la production
caption: L'organisation a deux workspaces et droit à 2 millions de tokens d'entrée par minute (ITPM). Seule l'expérimentation a une limite, à 500 000.
row "L'expérimentation tourne à fond"
seg "Expérimentation" 50 data "500 000, son plafond"
seg "Production" 150 ok "au moins 1 500 000"
row "L'expérimentation est à l'arrêt"
seg "Production" 200 ok "jusqu'à 2 000 000"
```

## Trouver la limite atteinte en premier

Pour chaque compteur, calcule le nombre maximal de requêtes par minute qu'il autorise : la limite divisée par ce qu'une requête consomme. Le plus petit résultat est ta capacité réelle, une fois que la ramp limit ne te freine plus. Prends une requête avec 2 000 tokens d'entrée hors cache et 800 tokens de sortie.

```stack
title: La capacité est la plus courte des trois barres
caption: Requêtes par minute que chaque limite autorise. En rouge, la sortie, qui bloque à 500. En pointillés, l'écart avec la limite en requêtes.
row "Requêtes (RPM) : 4 000"
seg "4 000 requêtes" 4000 data
row "Entrée hors cache (ITPM) : 2 000 000 ÷ 2 000 = 1 000"
seg "1 000 requêtes" 1000 data
seg "" 3000 plain
row "Sortie (OTPM) : 400 000 ÷ 800 = 500"
seg "500" 500 danger
seg "" 3500 plain
```

Si le cache divisait l'entrée comptée par deux, la deuxième barre passerait de 1 000 à 2 000. La capacité resterait à 500.

Dans le simulateur, bouge les curseurs jusqu'à ce que chaque limite bloque à son tour. Regarde ensuite ce qui se passe quand plus rien n'est lu depuis le cache.

::: lab ratelimit
:::

Une autre contrainte se cache parfois dans **ton** code : le nombre d'appels simultanés (*concurrency*). Le nombre nécessaire vaut le débit multiplié par la durée d'un appel (*Little's law*). À 20 requêtes par seconde et 15 secondes de génération, il faut 300 appels simultanés. Un pool limité à 50 appels ne laisse passer que 3,3 requêtes par seconde (50 / 15), sans un seul 429. Si l'attente monte **sans** 429, alors que chaque appel dure autant qu'avant, cherche ce goulot d'étranglement (*bottleneck*).

## Lever la contrainte au moindre coût

Une contrainte peut porter sur le débit, la latence, le coût ou la qualité. Chaque levier n'agit que sur certaines d'entre elles.

| Levier | Agit sur | N'agit pas sur | Ce que tu risques |
|---|---|---|---|
| **Prompt caching** | ITPM, coût d'entrée, time to first token (TTFT) | OTPM, durée de génération | Rien sur la qualité, mais une écriture jamais relue coûte plus cher |
| **Profondeur de retrieval** (passer de 20 à 5 passages, avec un reranker qui les trie) | ITPM, coût, TTFT | OTPM | Perdre le bon passage |
| **Sortie plus courte, effort plus bas** | OTPM, latence totale, coût de sortie | ITPM | Un raisonnement moins poussé |
| **Modèle plus léger** sur une partie du trafic | Coût, latence, et quota s'il a ses propres limites | Quota, si les deux modèles partagent leurs limites | La qualité des cas difficiles |
| **Mode d'appel : batch** | Coût, tous les quotas de l'API Messages | Latence, qui devient imprévisible | Une réponse trop tardive |
| **Regrouper plusieurs éléments par requête** | RPM, et l'entrée si les consignes ne sont pas en cache | OTPM, puisque chaque élément garde sa réponse | Un élément oublié, ou une réponse attribuée au mauvais élément |
| **Mode d'appel : streaming** (la réponse s'affiche au fil de l'écriture) | Attente perçue | Débit, coût, latence totale | Rien sur la qualité |
| **Usage tier supérieur** | RPM, ITPM, OTPM | Latence, coût par requête, erreurs 529 (surcharge du service) | Attendre avant de l'obtenir |

Parmi les leviers qui agissent sur **ta** contrainte, commence par ceux qui ne touchent pas à la qualité : le cache, et le batch pour ce qui peut attendre. Retire ensuite ce qui est inutile, comme les passages jamais cités et les réponses trop longues. Change de modèle ou réduis fortement le retrieval en dernier, avec une eval à l'appui.

Si le RPM est plein alors que les tokens sont loin de leur limite, tes requêtes sont trop petites. Mets 20 éléments courts dans un seul appel, avec un identifiant pour chacun, et vérifie par code que 20 réponses reviennent. Le batch lève aussi cette limite, mais seulement si personne n'attend.

```flow
title: Le compteur plein désigne le levier
caption: Actionne un seul levier à la fois, puis refais le calcul : une autre limite peut être devenue la première atteinte.
dir: TB
node q "Un compteur est-il plein ?\nà la minute la plus chargée" plain
node la "Chercher dans ton code\npool de connexions trop petit,\noutils lancés un par un" code
node c "Lequel ?" plain
node ia "Lire moins\ncache, puis moins de passages" ok
node oa "Écrire moins\nréponse courte, effort plus bas" ok
node ra "Appeler moins\nregrouper, ou batch" ok
q -> la "non, et les requêtes attendent"
q -> c "oui"
c -> ia "entrée (ITPM)"
c -> oa "sortie (OTPM)"
c -> ra "requêtes (RPM)"
```

::: trap Le levier juste sur la mauvaise contrainte
L'énoncé dit : « OTPM à 98 %, ITPM à 35 %, 20 % de l'entrée lue depuis le cache ». Ce taux de lecture trop bas saute aux yeux, et l'améliorer ferait baisser la facture. Mais pas un seul 429 ne disparaîtrait. La bonne réponse agit sur la sortie.
:::

Le détail de chaque levier est dans [le coût](#/m/cout) et [la latence](#/m/latence), et le réglage du retrieval dans [le RAG](#/m/rag).

## Files, backpressure et priorités

Quand la demande dépasse la capacité, il faut retarder ou refuser des requêtes. Si tu ne choisis pas lesquelles, les utilisateurs subissent des timeouts au hasard. L'architecture ressemble à celle d'une API gateway classique, mais elle compte en **tokens**, pas en requêtes. Une requête peut en effet en consommer mille fois plus qu'une autre.

```flow
title: Un quota par tenant, deux files, un seul limiteur devant l'API
caption: Le limiteur est commun à tous les réplicas de la gateway. Sinon, chacun croit disposer du quota entier.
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
cl <-> ad "requête, puis réponse ou 429"
ad -> hi
ad -> lo
hi -> lim
lo -> lim "s'il reste du quota"
lo -> bat "si 24 h de délai conviennent"
lim <-> api "appel, puis quota restant"
```

**File bornée** (*bounded queue*)**.** Une file sans limite cache le problème : elle grandit, et chaque requête est servie trop tard. Donne-lui une taille maximale et une échéance par message. Une demande de chat vieille de 60 secondes ne mérite plus d'appel : son auteur est sans doute parti.

**Backpressure.** C'est le ralentissement qui remonte vers la source. Quand la file est pleine, réponds tout de suite « réessaie dans 20 secondes » au lieu d'accepter la demande. Si les demandes viennent d'une autre file interne, arrête de lire cette file. La saturation doit se voir à l'entrée, pas au fond du système.

**Priorités.** Ne compte pas sur l'API pour classer tes requêtes. Son Priority Tier, un engagement commercial de capacité, n'est plus vendu : seuls les contrats en cours vont à leur terme, sur des modèles plus anciens. Pour une capacité garantie, il faut passer par l'équipe commerciale d'Anthropic. L'ordre de passage est donc **ta** responsabilité. Réserve une part du quota aux demandes interactives. Garde aussi un débit minimal pour le trafic de fond, sinon il n'avance jamais (*starvation*).

**Pilotage par les en-têtes.** L'API Claude indique le quota restant dans ses réponses, par exemple avec l'en-tête `anthropic-ratelimit-output-tokens-remaining`. Microsoft Foundry n'envoie pas ces en-têtes : le limiteur doit alors tenir ses propres comptes. Il estime les tokens d'une requête avant l'envoi, puis se corrige avec `usage`, le décompte joint à la réponse. Il ralentit ainsi avant le 429, au lieu de le subir. Quand un 429 arrive quand même, suis les règles de [la fiabilité](#/m/fiabilite).

**Compteur partagé.** Un limiteur gardé dans la mémoire de chaque pod multiplie le débit autorisé par le nombre de pods. Dès que l'autoscaling ajoute des pods, le total peut dépasser le quota. Range le compteur dans un stockage partagé.

## Message Batches

Un batch est une liste de requêtes Messages traitées en arrière-plan. Tu déposes la liste, tu interroges son état, puis tu récupères un fichier de résultats.

| Propriété | Conséquence pour ta conception |
|---|---|
| Moitié prix sur l'entrée et la sortie | Un gain simple pour tout travail qui peut attendre |
| La plupart des batches finissent en moins d'une heure, mais ils n'expirent qu'à 24 heures | Le délai n'est pas garanti : ne promets pas un SLA d'une heure |
| Limites séparées, sans ramp limit | Un gros job ne prend rien au trafic interactif. Mais le nombre de requêtes en attente de traitement est limité lui aussi |
| 100 000 requêtes ou 256 Mo par batch, la première limite atteinte | Découper les gros volumes |
| Résultats **dans le désordre** | Relier par `custom_id`, jamais par le rang |
| Résultats téléchargeables 29 jours après la création du batch | Copier les résultats chez toi. L'accord de zero data retention (aucune donnée conservée) ne couvre pas cette fonction |
| Erreurs de paramètres connues, le plus souvent, à la fin du batch | Tester une requête sur l'API Messages avant d'en déposer 80 000 |

Le batch refuse quelques options, dont le streaming, le fast mode et le server-side fallback, qui confie une requête refusée à un autre modèle. Les server tools (outils qu'Anthropic exécute, comme la recherche web) y fonctionnent. Mais chaque appel à ton propre outil demande une nouvelle requête : un batch convient donc mal à une boucle d'agent qui utilise tes outils. Le cache y fonctionne sans garantie (*best effort*). Choisis sa durée d'une heure, mieux adaptée à un traitement long. Message Batches n'existe ni sur Bedrock, ni sur Foundry, ni dans l'offre Google Cloud gérée par Google, voir [les surfaces](#/m/surfaces-runtimes).

### La reprise partielle

Un batch terminé n'est pas un batch réussi. Le fichier de résultats contient une ligne par requête, et l'échec d'une ligne ne touche pas les autres. On reprend donc **seulement ce qui manque** (*partial retry*), comme on relance les pods en échec d'un Job Kubernetes, et pas le Job entier.

```flow
title: Selon son résultat, chaque ligne est rangée, corrigée ou relancée
caption: En haut, l'état de la ligne dans le fichier de résultats. En bas, ce que fait ton code.
dir: TB
node s "succeeded\nréponse reçue" plain
node e "errored\nerreur reçue" plain
node x "expired, canceled\njamais traitée" plain
node a1 "Ranger\nupsert par custom_id" ok
node a2 "Corriger d'abord\npuis redéposer" danger
node a3 "Relancer telle quelle" code
s -> a1 "complète"
s -> a2 "coupée ou refusée"
e -> a2 "requête invalide"
e -> a3 "erreur serveur"
x -> a3
```

```python
PASSAGERES = {"api_error", "overloaded_error", "timeout_error", "rate_limit_error"}

def trier(client, batch_id, magasin):
    a_relancer, a_corriger = [], []
    for ligne in client.messages.batches.results(batch_id):   # ordre quelconque
        cid, res = ligne.custom_id, ligne.result
        if res.type == "succeeded":
            if res.message.stop_reason == "end_turn":          # réponse complète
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

L'écriture est un *upsert* par `custom_id`, l'identifiant que tu donnes à chaque requête : relire le fichier deux fois ne crée pas de doublon. Une ligne `succeeded` peut contenir une réponse coupée ou un refusal, d'où la lecture de `stop_reason`. Ce code suppose des requêtes sans outil ni `stop_sequences` : seule la valeur `end_turn` y indique une réponse complète. Avec des server tools, `pause_turn` indique un tour inachevé, à continuer dans une nouvelle requête. Un refusal se renvoie en général à un autre modèle, car le même refuserait sans doute encore.

::: example Tenir une échéance avec un batch
Des rapports doivent être prêts à 8 h. Le batch peut prendre 24 heures, et il faut 2 heures pour relancer les lignes expirées sur l'API Messages. Le batch doit donc finir à 6 h, et tu le déposes au plus tard à **6 h la veille**.

Si les données n'arrivent qu'à minuit, le batch seul ne tient pas la promesse. Tu peux le déposer quand même, l'annuler à 5 h et traiter le reste en temps réel, à condition d'avoir le quota pour ce reste. L'annulation n'est pas immédiate : attends que le batch soit dans l'état `ended`, puis lis les résultats déjà prêts avant de relancer.
:::

## Plusieurs tenants, un seul quota

Tous tes tenants partagent les limites de ton organisation. Un tenant qui importe 30 000 documents peut atteindre la limite d'ITPM à lui seul, et les 400 autres reçoivent des 429. C'est le **voisin bruyant** (*noisy neighbor*).

| Mécanisme | Ce qu'il apporte | Sa limite |
|---|---|---|
| Token bucket par tenant dans la gateway | Isole vraiment les tenants, et se règle par contrat | Tu dois le construire, avec un compteur partagé |
| File équitable (*weighted fair queuing* : chaque tenant à tour de rôle, selon son poids) | Le gros tenant ne prive personne et utilise la capacité libre | Ajoute une attente au gros tenant |
| Workspace par environnement ou par produit | La plateforme applique le plafond, et le coût se lit par workspace | Plafonne un workspace, sans lui réserver de part. Sur l'API Claude, le cache est séparé par workspace |
| Budget de dépense par tenant | Arrête une boucle d'agent qui tourne sans fin | Ne protège pas les limites par minute |
| Import en masse vers Message Batches | Sort l'import du quota interactif | Réponse différée, jusqu'à 24 h |

Une limite fixe par tenant protège les autres, mais gaspille : un tenant peut être freiné alors que la moitié du quota reste libre. Distingue la **part garantie** et le **plafond**. Chaque tenant a une part toujours disponible. Au-delà, il emprunte la capacité libre, que la gateway lui reprend dès qu'un autre tenant réclame sa part. C'est l'idée des `requests` et des `limits` de CPU dans Kubernetes.

Compte les quotas en tokens, à part pour l'entrée et pour la sortie. Un quota de « 100 requêtes par minute » laisse passer 100 requêtes de 150 000 tokens. Quand un tenant dépasse son quota, renvoie-lui ton propre 429 avec un `retry-after`. Ne lui transmets pas celui d'Anthropic.

Tu peux aussi créer un workspace par tenant. Plafonner celui d'un tenant bruyant laisse une part du quota aux autres. Mais chacun n'a une part garantie que si la somme des plafonds reste sous la limite de l'organisation. La solution devient vite lourde. Une organisation a droit à 1 000 workspaces par défaut. Sur l'API Claude, chacun écrit son propre cache, même si le début du prompt est commun à tous. Garde-la pour les contrats qui exigent l'isolation, un cas traité dans [la conformité](#/m/conformite).

## Planifier la capacité : un calcul complet

Un assistant de support doit ouvrir à toute la clientèle dans six semaines.

**1. Le trafic à la pointe** (*peak load*)**.** Le service attend 90 000 conversations par jour, de 5 tours chacune. Sans outil, un tour fait une requête, soit 450 000 requêtes. L'heure la plus chargée en reçoit 15 %, soit 67 500, donc 1 125 par minute en moyenne. À l'intérieur de l'heure, la minute la plus forte vaut 1,6 fois la moyenne : **1 800 requêtes par minute**.

**2. Le profil d'une requête**, mesuré sur le pilote et non estimé : 9 000 tokens d'entrée, dont 7 500 lus depuis le cache, et 450 tokens de sortie.

**3. La demande contre les limites**, avec des valeurs d'exemple. L'entrée hors cache vaut 9 000 − 7 500 = 1 500 tokens.

| Compteur | Demande à la pointe | Limite actuelle | Taux | Usage tier suivant | Taux |
|---|---|---|---|---|---|
| RPM | 1 800 | 4 000 | 45 % | 10 000 | 18 % |
| ITPM | 1 800 × 1 500 = 2,7 M | 2 M | **135 %** | 5 M | 54 % |
| OTPM | 1 800 × 450 = 810 000 | 400 000 | **203 %** | 1 M | **81 %** |

**4. La marge.** On vise 70 % au plus, pour absorber les nouvelles tentatives (*retries*) et une croissance imprévue. À l'usage tier suivant, la sortie reste trop haute. Avec des réponses de 350 tokens au lieu de 450, la sortie descend à 1 800 × 350 = 630 000 tokens par minute, soit 63 %. L'eval dit si la qualité tient.

**5. Les appels simultanés.** 1 800 requêtes par minute font 30 par seconde. À 9 secondes par réponse, il faut 270 appels simultanés : c'est la taille minimale du pool de connexions.

**6. La dépense du mois.** Un usage tier a aussi un plafond de dépense, séparé des limites par minute. À 450 000 requêtes par jour, un mois de 30 jours en compte 13,5 millions. Au prix de Sonnet 5.6 en décembre 2026, une requête coûte 0,725 centime de dollar, sans les écritures de cache. En centimes, c'est 0,075 pour les 7 500 tokens lus depuis le cache, 0,3 pour les 1 500 hors cache et 0,35 pour les 350 de sortie. Le total fait environ 98 000 $ par mois. Avec un palier plafonné à 1 000 $ par mois, le service s'arrêterait dès le premier jour, même avec des limites par minute suffisantes. Il faut donc un palier qui convient sur **les deux** plans.

**7. Le scénario dégradé.** Un déploiement modifie le début du prompt, et le cache n'est plus lu. L'entrée hors cache passe de 1 500 à 9 000 tokens, soit 16,2 M par minute : 324 % de la nouvelle limite. Les 429 arrivent en moins d'une minute, sans un utilisateur de plus.

```stack
title: Après le plan, chaque compteur reste sous 70 % à la pointe
caption: Part de chaque limite utilisée au palier suivant, avec des réponses raccourcies. La sortie, en rouge, n'est qu'à 7 points de la cible : surveille-la en premier.
row "Requêtes (RPM)"
seg "18 % utilisés" 18 ok
seg "libre" 52 plain
mark "cible : 70 %"
seg "marge" 30 data
row "Entrée (ITPM)"
seg "54 % utilisés" 54 ok
seg "libre" 16 plain
seg "marge" 30 data
row "Sortie (OTPM)"
seg "63 % utilisés" 63 danger
seg "libre" 7 plain
seg "marge" 30 data
```

**Décision.** Demander dès maintenant un palier dont les limites par minute **et** le plafond de dépense conviennent, car l'obtenir prend du temps. Raccourcir les réponses. Augmenter le trafic par étapes à l'ouverture, à cause de la ramp limit. Poser une alerte à 70 % sur chaque compteur **et** une alerte sur le cache hit rate.

::: key Le cache hit rate mesure aussi ta capacité
On le suit d'habitude pour la facture. Dans ce calcul, sa chute fait passer l'ITPM de 54 % à 324 % de la limite, et le service tombe en panne.
:::

::: case Un import qui bloque 400 tenants
**Situation.** Une plateforme SaaS analyse des contrats. Mardi à 10 h, tous les tenants voient des erreurs. Les tableaux de bord montrent des 429 sur 40 % des requêtes, un ITPM à 100 %, un OTPM à 30 % et un RPM à 8 %. Le cache hit rate est normal. Un tenant vient de lancer l'import de 30 000 contrats par l'interface. Son accord de service (*SLA*) promet un traitement « sous 48 heures ».

**Ce qu'on élimine.** Ce n'est pas une surcharge du service, qui donnerait des 529. Ce n'est pas non plus un problème de cache : son taux de lecture n'a pas bougé. Le RPM presque vide montre que la taille des requêtes est en cause, pas leur nombre. Un seul tenant produit la saturation : c'est un défaut d'isolation, pas un manque de capacité.

**Décision.** Tout de suite, suspendre la file de ce tenant dans la gateway. Puis envoyer l'import vers Message Batches, en plusieurs batches de 256 Mo au plus. Un batch expire à 24 heures, ce qui laisse 24 heures pour relancer les lignes manquantes. L'import coûte moitié moins, et les requêtes interactives retrouvent leur quota. Enfin, donner à chaque tenant son token bucket, mesuré en tokens d'entrée, et une file équitable qui les sert à tour de rôle.

**Ce qu'on n'a pas fait.** Monter d'usage tier n'aurait servi que jusqu'au prochain gros import. Des retries plus nombreux seraient tombés dans un quota déjà plein. Un workspace par tenant aurait pu plafonner celui-ci, mais il aurait fallu en créer et en régler 400, chacun avec son propre cache. Une limite en nombre de requêtes aurait laissé passer le tenant fautif, qui en envoyait peu.
:::

## Pièges d'examen

- **« Baisser `max_tokens` pour moins consommer d'OTPM »** : sur l'API Claude, la limite compte les tokens générés, pas le plafond. Sur l'endpoint `bedrock-runtime` d'Amazon Bedrock, ce plafond est réservé au départ.
- **« Lire davantage depuis le cache »** est faux quand l'OTPM est plein, et juste quand c'est l'ITPM.
- **« Créer plusieurs clés ou workspaces pour multiplier le quota »** : la limite est celle de l'organisation.
- **« Utiliser un batch »** est faux dès que l'énoncé exige une réponse en minutes, ou en quelques heures sans solution de secours.
- **« Associer les résultats du batch par leur ordre »** mélange les dossiers sans aucune erreur.
- **« Relancer le batch entier »** fait payer deux fois ce qui a réussi. On relance seulement ce qui manque.
- **« La moyenne est sous la limite »** : regarde la pointe à la minute, et même à la seconde.
- **« Passer au palier supérieur »** ne règle rien quand un seul tenant sature : il remplira aussi la nouvelle limite. Il faut un **quota par tenant**.
- **« Les limites par minute suffisent, donc le palier convient »** : vérifie aussi son plafond de dépense mensuel.

## Fiche de révision

| À savoir | Règle |
|---|---|
| Capacité, en requêtes par minute | Le plus petit des trois : RPM, ITPM ÷ entrée hors cache d'une requête, OTPM ÷ sortie d'une requête |
| ITPM, tokens d'entrée par minute (API Claude) | Compte l'entrée hors cache et les écritures de cache, pas les lectures |
| OTPM, tokens de sortie par minute (API Claude) | Compte les tokens générés, thinking compris, pas la valeur de `max_tokens` |
| Quotas sur Bedrock | Avec `bedrock-runtime`, `max_tokens` est réservé au début de la requête, puis ajusté |
| Algorithme | Le quota est un seau qui se remplit en continu (token bucket). Une rafale le vide |
| `ramp_limit_exceeded` | Ton trafic a grandi trop vite : attends, puis augmente par étapes |
| Plafond de dépense atteint | Celui de ton palier renvoie un 429 sans `retry-after`. Celui que tu as fixé renvoie en général un 400 |
| Portée des limites | Elles valent pour l'organisation, par groupe de modèles. Une limite de workspace plafonne sa part, sans la réserver |
| Appels simultanés | Requêtes par seconde × durée d'un appel |
| ITPM plein | Lis davantage depuis le cache, puis envoie moins de passages |
| OTPM plein | Raccourcis les réponses, baisse l'effort, change de modèle ou d'usage tier |
| RPM (requêtes par minute) plein, tokens libres | Regroupe des éléments courts dans un appel, avec un identifiant pour chacun, et vérifie leur nombre au retour |
| Travail qui peut attendre | Envoie-le à Message Batches |
| Batch | Moitié prix, 24 h au plus, résultats dans le désordre, reliés par `custom_id`, gardés 29 jours |
| Reprise d'un batch | Relance les lignes expirées et les erreurs serveur, corrige les invalides. Lis `stop_reason`, et renvoie un refusal à un autre modèle |
| Plusieurs tenants | Donne à chacun son propre plafond de tokens par minute (*token bucket*). Sers-les à tour de rôle et passe les imports en batch |
| Quota inutilisé | Garantis une part à chaque tenant, puis prête la capacité libre |
| Plan de capacité | Pars de la minute la plus chargée et d'une requête mesurée. Vise 70 % au plus par compteur, vérifie le plafond de dépense, simule une panne de cache |

**Le réflexe** : avant de proposer un levier, nomme le compteur qui est plein. Si le levier ne le vide pas, ce n'est pas le bon.
