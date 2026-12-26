---
id: cout
title: Le coût d'une flotte d'agents
summary: Modéliser la dépense par tâche réussie, trouver où elle se concentre, puis actionner les leviers dans l'ordre et tenir un budget par tenant.
minutes: 45
objectives: [D6.1, A4.6]
sources:
  - title: Optimizing for cost and intelligence (Claude Docs)
    url: https://platform.claude.com/docs/en/about-claude/models/optimizing-for-cost-and-intelligence
  - title: Pricing (Claude Docs)
    url: https://platform.claude.com/docs/en/about-claude/pricing
  - title: Batch processing (Claude Docs)
    url: https://platform.claude.com/docs/en/build-with-claude/batch-processing
  - title: Rate limits (Claude Docs)
    url: https://platform.claude.com/docs/en/api/rate-limits
  - title: Usage and Cost Analytics API (Claude Docs)
    url: https://platform.claude.com/docs/en/manage-claude/usage-cost-analytics-api
  - title: Cost optimization on the Claude API (Cookbook)
    url: https://platform.claude.com/cookbook/cost-optimization-cost-optimization
---

## En une minute

- L'unité qui compte est le **coût par tâche réussie** (*cost per successful task*). Un modèle deux fois moins cher au token, mais qui échoue une fois sur deux, n'est pas moins cher.
- Une requête a cinq compteurs de tokens : l'entrée hors cache (*uncached input*), l'écriture dans un cache gardé 5 minutes ou 1 heure (*cache write*, deux compteurs), la lecture du cache (*cache read*) et la sortie. Le **thinking est facturé en sortie**.
- Mesure d'abord **où** va l'argent. Le bon levier dépend du compteur qui pèse le plus.
- Applique d'abord les leviers **gratuits**, qui ne touchent pas à la qualité : cache, tokens inutiles, batch. Passe ensuite aux **compromis** : effort, budgets de tokens, modèle. Chacun demande une eval.
- Un budget affiché dans un tableau de bord ne bloque rien. Un plafond strict se vérifie **avant** l'appel, dans ton code ou ta gateway.

## Le coût par tâche réussie

Deux configurations d'un même agent traitent des tickets de support. La première coûte 0,04 $ par ticket et en réussit 55 %. La seconde coûte 0,09 $ et en réussit 95 %. Si tu ne comptes que les tokens, la première gagne. Mais un humain reprend chaque ticket raté, pour 3 $.

```stack
title: L'échec coûte plus cher que les tokens
caption: Coût moyen par ticket. En violet, les tokens. En rouge, la reprise par un humain. En pointillés, l'écart avec la première barre.
row "Configuration 1 : 0,04 $ + 45 % d'échecs × 3 $ = 1,39 $"
seg "" 4 data
seg "Reprise humaine" 135 danger "1,35 $"
row "Configuration 2 : 0,09 $ + 5 % d'échecs × 3 $ = 0,24 $"
seg "" 9 data
seg "Reprise" 15 danger "0,15 $"
seg "Économisé" 115 plain "1,15 $"
```

Le raisonnement tient même sans humain : pour une tâche ratée, tu paies ses tokens, puis ceux de la nouvelle tentative (*retry*). Ne compare donc jamais deux coûts sans leurs taux de réussite.

## La formule complète

Pour une requête, `P_in` est le prix d'un token d'entrée du modèle, et `P_out` celui d'un token de sortie :

```text
coût = ( entrée hors cache × 1
       + écriture 5 min    × 1,25
       + écriture 1 h      × 2
       + lecture de cache  × r )  × P_in
     + sortie (texte + appels d'outils + thinking) × P_out

puis   × 0,5  si la requête passe en batch
       × 1,1  si tu imposes que le calcul reste aux États-Unis
       × 2    en fast mode (incompatible avec le batch)
puis   + outils serveur (recherche web à l'unité, exécution de code au temps)
       + temps de session, pour Managed Agents
```

Le facteur `r` dépend du modèle, de 0,025 à 0,1. Un seuil peut aussi changer le prix de base : sur Haiku 5.5, une requête dont le prompt dépasse 100 000 tokens, cache compris, coûte cinq fois plus par token.

Ces coefficients sont ceux de l'API Claude en décembre 2026. Amazon Bedrock et Google Vertex AI fixent les leurs. Retiens donc la structure, et deux ordres de grandeur : la sortie coûte **cinq fois** l'entrée sur la gamme actuelle, et une lecture de cache coûte au plus un dixième de l'entrée.

Pour passer d'une requête à tout le trafic :

```text
coût par tâche         = somme de toutes ses requêtes
                         (tours, sous-agents, compaction, juge, nouvelles tentatives)
coût par tâche réussie = coût par tâche / taux de réussite
coût mensuel           = tâches par mois × coût par tâche
```

Diviser par le taux de réussite suppose qu'une tâche ratée est rejouée jusqu'à réussir. Si un humain la reprend, ajoute plutôt le prix de cette reprise, comme les 3 $ du début.

::: example Un agent de support, compté de bout en bout
Une tâche fait 8 requêtes. Le préfixe stable (outils et system prompt, identiques partout) pèse 12 000 tokens. Chaque requête ajoute 2 000 tokens d'historique et produit 600 tokens de sortie, dont 400 de thinking. Une tâche sur deux fait une recherche web à 0,01 $. Par million de tokens, noté M, l'entrée coûte 4 $, la sortie 20 $, l'écriture de cache 5 $ et la lecture 0,20 $. Le trafic est assez dense pour que le préfixe stable soit déjà en cache quand la tâche commence.

**Entrée totale** : 8 × 12 000 + 2 000 × (1 + 2 + ... + 8) = 96 000 + 72 000 = 168 000 tokens.

| Poste | Sans cache | Avec cache |
|---|---|---|
| Entrée plein tarif | 168 000 × 4 $/M = 0,672 $ | 0 |
| Écriture | 0 | 16 000 × 5 $/M = 0,080 $ |
| Lecture | 0 | 152 000 × 0,20 $/M = 0,030 $ |
| Sortie | 4 800 × 20 $/M = 0,096 $ | 0,096 $ |
| Recherche | 0,005 $ | 0,005 $ |
| **Total par tâche** | **0,773 $** | **0,211 $** |

À 600 000 tâches par mois, la facture est d'environ 464 000 $ sans cache, contre 127 000 $ avec. Un déploiement qui supprime la mise en cache la multiplie donc par 3,7. S'il change le début du prompt à chaque requête, chaque appel paie une écriture que personne ne relit, et la facture est multipliée par 4,5. Aucune erreur ne s'affiche.
:::

```stack
title: Le cache divise la facture, puis la sortie devient la première cible
caption: Coût d'une tâche, à la même échelle. La sortie comprend ici la recherche web. En pointillés, l'écart avec la première barre.
row "Cache réécrit à chaque requête, jamais relu : 0,94 $"
seg "Entrée écrite en cache" 840 danger "0,84 $"
seg "Sortie" 101 claude "0,10 $"
row "Sans cache : 0,77 $"
seg "Entrée au plein tarif" 672 danger "0,67 $"
seg "Sortie" 101 claude "0,10 $"
seg "" 168 plain
row "Avec cache : 0,21 $"
seg "Écriture" 80 data "0,08 $"
seg "" 30 ok
mark "lecture : 0,03 $"
seg "Sortie" 101 claude "0,10 $"
seg "Économisé" 730 plain "0,73 $"
```

Dans le simulateur, change le modèle, les volumes, le taux de lecture du cache (*cache hit rate*) et le batch, puis observe quel poste domine à chaque fois.

::: lab cost
:::

### Prévoir sans se tromper

- **Prends la moyenne, puis regarde la queue.** La facture du mois est le volume multiplié par le coût **moyen**, pas par le coût médian (p50). Mais la moyenne masque la queue de distribution (*tail*), ces quelques tâches bien plus chères que les autres. Dans une série publiée de 20 problèmes de recherche, deux ont coûté 43 % du total. Suis donc aussi le p95 (95 % des tâches coûtent moins) et la part des 10 % les plus chères.
- **Compte les tokens avec le bon modèle.** Depuis la génération 4.7 de Claude, le tokenizer, qui découpe le texte en tokens, produit environ 30 % de tokens de plus pour le même texte. Avant de comparer deux générations, refais le compte avec `count_tokens`, l'appel d'API qui compte les tokens d'un prompt sans y répondre.
- **Ajoute ce qu'on oublie.** Compte le juge LLM, les evals en CI, les nouvelles tentatives et les sous-agents. Compte aussi la compaction. Dans `usage`, le décompte de tokens joint à chaque réponse, elle n'apparaît que dans la liste `iterations`, pas dans les compteurs principaux.
- **Fais un scénario dégradé.** Que devient la facture si le cache n'est plus lu pendant une journée, ou si une tâche passe de 8 à 20 requêtes ?

### Refaire le calcul au mois de pointe

Un plafond mensuel se juge sur le mois de pointe (*peak month*), pas sur le mois moyen. Deux calculs suffisent : la dépense au volume de pointe, à comparer au plafond, et le **volume maximal**, c'est-à-dire le plafond divisé par le coût par tâche.

::: example L'option qui passe en moyenne et dépasse en décembre
Un assistant de commerce coûte 0,20 $ par demande, avec un plafond de 50 000 $ par mois. Volume maximal : 50 000 / 0,20 = 250 000 demandes.

| Mois | Demandes | Dépense | Verdict |
|---|---|---|---|
| Habituel | 200 000 | 40 000 $ | Passe |
| Décembre | 320 000 | **64 000 $** | Dépasse de 14 000 $ |

Trois suites possibles, à recalculer elles aussi :

- **Batch pour la part qui peut attendre.** 40 % des demandes sont des résumés lus le lendemain. 320 000 × (0,6 × 0,20 + 0,4 × 0,10) = 51 200 $. C'est encore trop : il faudrait 44 % de trafic différable.
- **Autre configuration.** À 0,14 $ par demande, elle donne 44 800 $ et passe. Elle doit rester au-dessus du plancher de qualité (*quality bar*), le taux de réussite minimal exigé.
- **Plafond renégocié.** Onze mois à 40 000 $ et un à 64 000 $ font 504 000 $ par an. Un plafond annuel de 550 000 $ convient, si le métier l'accepte.
:::

L'API Claude a aussi son propre plafond mensuel, fixé par le palier d'usage (*usage tier*) de ton organisation. Une fois ce montant dépensé, les appels sont refusés jusqu'au mois suivant, sauf si le plafond est relevé. Vérifie aussi le [débit au moment du pic](#/m/debit-capacite), une autre limite.

## Trouver où se concentre la dépense

Le **profil** de la dépense, c'est-à-dire la part de chaque compteur, décide du levier. Établis-le par **classe de trafic** (*traffic class*), un groupe de demandes de même forme et de même urgence. La moyenne d'un chat interactif et d'un traitement de nuit ne décrit aucun des deux.

| Ce que montre le profil | Levier qui agit dessus | Levier qui n'y fera presque rien |
|---|---|---|
| Beaucoup d'entrée hors cache, avec un préfixe commun | Activer le prompt caching | Réduire l'effort |
| Beaucoup d'écritures de cache, alors que les requêtes sont rapprochées | Chercher ce qui change au début du prompt | Allonger la durée du cache |
| Des résultats d'outils qui s'accumulent | Limiter la taille des résultats, [gérer le contexte](#/m/contexte-memoire) | Raccourcir le system prompt |
| Une sortie dominée par le thinking | Baisser l'effort | Demander des réponses plus courtes |
| Une sortie dominée par le texte | Imposer une forme de réponse | Activer le prompt caching |
| Un trafic que personne n'attend | Passer en batch | Activer le fast mode |
| 5 % des tâches font la moitié de la facture | Analyser ces tâches, plafonner le nombre de tours de la boucle | Optimiser la tâche médiane |

### Classer les blocs par coût, pas par taille

Le plus gros bloc d'une requête n'est pas toujours le plus cher. Avant de choisir quoi réduire, multiplie la taille de chaque bloc par son coefficient : 0,1 au plus pour une lecture de cache, 1 pour l'entrée au plein tarif, 5 pour la sortie. Tu obtiens un **coût pondéré** (*weighted cost*), exprimé en tokens d'entrée.

::: example L'assistant de rendez-vous d'un hôpital
Une requête contient trois blocs. Sur ce modèle, lire le cache coûte 0,1 fois le prix d'entrée.

| Bloc | Tokens | Coefficient | Coût pondéré |
|---|---|---|---|
| Définitions des outils, lues depuis le cache | 24 000 | 0,1 | 2 400 |
| Dossier du patient, différent à chaque requête | 6 000 | 1 | **6 000** |
| Réponse | 800 | 5 | 4 000 |

- **Retirer la moitié des outils** économise 1 200 sur 12 400, soit 10 %.
- **N'envoyer que la moitié utile du dossier** économise 3 000, soit 24 %.
:::

```stack
title: Le plus gros bloc de la requête est le moins cher des trois
caption: La même requête, mesurée en tokens, puis en coût (tokens × coefficient de prix). Chaque barre représente 100 %.
row "En tokens : 30 800"
seg "Outils en cache" 78 ok "78 %"
seg "" 3 claude
mark "réponse : 3 %"
seg "Dossier" 19 danger "19 %"
row "En coût pondéré : 12 400"
seg "Outils en cache" 19.4 ok "19 %"
seg "Réponse" 32.2 claude "32 %"
seg "Dossier" 48.4 danger "48 %"
```

Le classement s'inverse si le cache n'est plus lu : les outils reviennent au coefficient 1 et pèsent 24 000. Refais donc le calcul avec les vrais compteurs de `usage`, pas avec la taille des fichiers.

### Savoir qui dépense

L'**attribution** (*cost attribution*) répond à la question « qui dépense ». Utilise deux sources ensemble :

| Source | Ce qu'elle donne | Sa limite |
|---|---|---|
| Tes traces, avec `usage` et tes étiquettes : tenant (l'entreprise cliente), fonction, version de prompt | Coût par tâche, par tenant ou par fonction, tout de suite | Tes prix doivent rester à jour |
| Usage and Cost Analytics API (`/v1/organizations/analytics/usage` et `/cost`), en bêta | Tokens et dollars de l'organisation, groupés par exemple par modèle, workspace, clé d'API ou niveau de service | Elle ne connaît ni tes tâches ni tes tenants, arrive avec des heures de retard (jusqu'à 24) et demande un accès d'administration |

Tes traces servent à piloter. L'API d'Anthropic sert à **réconcilier** (*reconcile*), c'est-à-dire à comparer tes chiffres aux siens : si tes traces annoncent 80 000 $ et l'API 110 000 $, il manque des appels dans tes traces. Donne à chaque projet sa clé ou son workspace, pour savoir d'où vient l'écart. Le trafic passé par Bedrock ou Vertex AI se lit dans la facture du cloud concerné.

```python
from opentelemetry import trace

def cout(u, p, batch=False):
    """u = response.usage, p = prix par million, lus dans ta configuration."""
    total = 0
    for i in getattr(u, "iterations", None) or [u]:    # la compaction n'est que là
        cc = getattr(i, "cache_creation", None)
        w5 = cc.ephemeral_5m_input_tokens if cc else 0
        w1h = cc.ephemeral_1h_input_tokens if cc else 0
        lu = getattr(i, "cache_read_input_tokens", 0) or 0
        total += (i.input_tokens * p["in"]             # hors cache seulement
                  + w5 * p["in"] * 1.25 + w1h * p["in"] * 2
                  + lu * p["read"]
                  + i.output_tokens * p["out"]) / 1e6  # thinking inclus
    return total * (0.5 if batch else 1)

trace.get_current_span().set_attributes({
    "tenant": tenant, "feature": feature,
    "prompt_version": VERSION, "cost_usd": cout(r.usage, PRIX[modele])})
```

Si un second modèle intervient dans la même requête, comme un conseiller (*advisor*) ou un modèle de fallback, il a sa propre ligne dans `iterations`. Compte-la au prix de ce modèle.

## Les leviers, dans l'ordre

Un levier gratuit ne touche pas à la qualité : applique-le tout de suite. Un compromis (*trade-off*) peut coûter un peu de qualité : il demande une eval avant et après.

```flow
title: D'abord les leviers sans effet sur la qualité, ensuite les compromis
caption: Suis l'ordre des numéros, et arrête-toi dès que le coût tient dans le budget. Une eval juge chaque compromis.
dir: TB
node m "Profil mesuré\npar classe de trafic" data
group g "Gratuits" ok
node g1 "1. Prompt caching" ok
node g2 "2. Tokens inutiles\nà retirer, en entrée\net en sortie" ok
node g3 "3. Batch\nsi personne n'attend" ok
end
group t "Compromis" claude
node t1 "4. Effort et budgets\nsur le même modèle" claude
node t2 "5. Modèle\nen changer, ou en combiner" claude
end
node v "Annuler ce levier" danger
m -> g1
g1 -> g2
g2 -> g3
g3 -> t1 "coût encore trop haut"
t1 -> t2 "coût encore trop haut"
t2 --> v "qualité sous le plancher"
t1 --> v "qualité sous le plancher"
```

**1. Prompt caching.** C'est le plus gros levier dans presque toutes les boucles d'agent. La méthode est dans [le module dédié](#/m/prompt-caching).

**2. Tokens inutiles.** Ce sont les résultats d'outils trop longs, les documents que personne ne consulte, les définitions de 200 outils, ou les consignes écrites pour un ancien modèle, comme « vérifie deux fois ». Côté sortie, décris la forme attendue : à justesse égale, un mémo en six sections peut coûter trois fois plus qu'une réponse d'une ligne. Deux appels entiers peuvent aussi être inutiles :

- **Le juge LLM sur chaque réponse.** Il peut coûter plus cher que la réponse elle-même. Si la note peut bloquer la réponse, il faut tout noter. Si elle sert à suivre un taux chaque semaine, un échantillon tiré au hasard suffit. Avec 950 réponses justes sur 1 000, la marge d'erreur est d'environ 1,4 point, que le trafic soit de 10 000 ou de 1 million. N'arrête pas le juge parce que le score est stable : tu ne verrais plus la prochaine baisse.
- **La question fréquente à réponse unique**, comme les horaires. Sers une réponse validée depuis ta propre base, sans appeler Claude (*response caching*). Le prompt caching, lui, relance toujours une génération. La clé de stockage contient la langue, le tenant et la version des sources. La réponse a une date d'expiration et ne contient rien de personnel.

**3. Batch.** Tu envoies un lot de requêtes, et les réponses arrivent plus tard (*Message Batches API*). En échange, le prix de tous les tokens est divisé par deux, cache compris.

**4. Effort et budgets.** Baisse l'effort sur le **même** modèle avant de changer de modèle. Teste deux ou trois niveaux, chacun dans ses propres sessions, car changer d'effort en cours de route peut faire perdre le cache. Un **task budget** (en bêta) annonce à Claude combien de tokens il a pour toute la tâche, et il s'y adapte.

**5. Modèle.** Ce levier vient en dernier, car il modifie ce que l'agent est capable de réussir. Une exception passe avant l'effort : si ton modèle a une version plus récente, teste-la d'abord. Dans les tests de code d'Anthropic, la plupart de ces mises à jour coûtent moins par tâche réussie.

::: trap `max_tokens` n'est pas un levier de coût
`max_tokens` fixe la longueur maximale d'une réponse, mais Claude ne voit pas cette limite. Trop basse, elle coupe la réponse au milieu. Tu paies les tokens écrits, tu jettes le résultat, et la nouvelle tentative échoue le plus souvent de la même façon. Pour dépenser moins, change la forme demandée ou l'effort. Garde `max_tokens` comme garde-fou, avec de la marge pour le thinking.
:::

### Batch ou temps réel

```matrix
title: Batch seulement si personne n'attend et qu'une requête suffit
x "Quelqu'un attend le résultat" "non" "oui"
y "Plusieurs allers-retours avec des outils" "non" "oui"
tl "Regrouper, puis batch" "Lis les données avant, et mets tout dans une seule requête. Impossible ? Lance l'agent en tâche de fond, au plein tarif" data
tr "Temps réel" "Boucle d'agent : le cache est le premier levier" claude
bl "Batch" "Evals, classification de nuit, archives à traiter : moitié prix" ok
br "Temps réel" "Une seule requête, avec le début du prompt en cache" claude
```

| | Batch API | Temps réel |
|---|---|---|
| Délai | Souvent moins d'une heure, 24 heures au maximum | Immédiat |
| Boucle avec tes outils | Non : renvoyer le résultat d'un outil demande une nouvelle requête. Les outils serveur, eux, fonctionnent | Oui |
| Lecture de cache | Possible, mais sans garantie, car les requêtes partent ensemble | Fiable quand les requêtes se suivent |

- **Le délai n'est pas une promesse.** Au bout de 24 heures, une requête non traitée **expire**. Un rapport dû à 7 heures peut partir en batch la veille à 18 heures, à condition de relancer en temps réel, à 5 heures, les requêtes non finies.
- **Ce qu'il exclut.** Il ne se combine ni avec le fast mode, ni avec les sessions Managed Agents. Il n'est pas compatible avec la zero data retention, car ses résultats sont conservés 29 jours.
- **Où il existe.** Il existe sur l'API Claude et sur les offres AWS et Google Cloud gérées par Anthropic, pas sur Microsoft Foundry. Bedrock et Vertex AI ont leur propre offre batch.

Le batch sert aussi à gagner du débit : voir [le débit et la capacité](#/m/debit-capacite).

## Routage et cascades

Un **routeur** (*router*) choisit le modèle **avant** l'appel, d'après la demande. Une **cascade** (*model cascade*) essaie le petit modèle, **vérifie** sa réponse, puis passe au grand si la vérification échoue.

```flow
title: Le routeur décide avant l'appel, la cascade décide après
caption: Le grand modèle est plus capable et plus cher. Le routeur n'appelle qu'un modèle, la cascade peut en payer deux.
dir: TB
group r "Routeur" code
node r0 "Type de demande\nconnu ou classé" code
node r1 "Petit modèle" claude
node r2 "Grand modèle" claude
end
group k "Cascade" code
node k0 "Petit modèle" claude
node k1 "Vérification\ntests, règle, juge" code
node k2 "Accepté" ok
node k3 "Grand modèle" claude
end
r0 -> r1 "simple"
r0 -> r2 "difficile"
k0 -> k1
k1 -> k2 "conforme"
k1 -> k3 "échec"
```

Voici le calcul d'une cascade. `c` est le prix du petit modèle par demande, `v` celui de la vérification et `C` celui du grand modèle. `e` est le taux d'escalade (*escalation rate*), la part des demandes renvoyées au grand modèle :

```text
coût moyen = c + v + e × C
rentable si   e < 1 − (c + v) / C
```

Avec c = 0,03 $, v = 0,01 $ et C = 0,20 $, le seuil est à 1 − 0,04 / 0,20 = 80 % d'escalades.

```stack
title: Chaque escalade ajoute le grand modèle au petit, jusqu'à dépasser le grand seul
caption: Coût moyen par demande. Le petit modèle et la vérification coûtent toujours 0,04 $. En pointillés, l'écart avec la barre la plus longue.
row "Grand modèle seul : 0,20 $"
seg "Grand modèle" 20 claude "0,20 $"
seg "" 2 plain
row "Cascade, 30 % d'escalades : 0,10 $"
seg "Petit modèle" 4 code "+ vérification"
seg "Escalades" 6 claude "0,06 $"
seg "" 12 plain
row "Cascade, 80 % d'escalades : 0,20 $, seuil atteint"
seg "Petit modèle" 4 code "+ vérification"
seg "Escalades" 16 claude "0,16 $"
seg "" 2 plain
row "Cascade, 90 % d'escalades : 0,22 $, perte"
seg "Petit modèle" 4 code "+ vérification"
seg "Escalades" 18 danger "0,18 $"
```

**Une cascade perd** dans quatre situations :

- **La vérification n'est pas fiable.** Si elle laisse passer les erreurs, tu économises en livrant des réponses fausses. Si elle rejette du bon travail, tu paies deux fois. Des tests qui passent ou un total qui tombe juste valent mieux que l'avis du petit modèle sur lui-même.
- **Il y a trop d'escalades.** Au-delà du seuil, les deux modèles ensemble coûtent plus que le grand seul.
- **Le délai est serré.** Les demandes escaladées attendent les deux appels. Le p50 s'améliore, le p99 se dégrade.
- **Le modèle change en pleine conversation.** Chaque modèle a son propre cache, donc le nouveau relit tout au plein tarif. Choisis le modèle une fois par conversation, ou confie la sous-tâche à un sous-agent.

### Appliquer le seuil type par type

Un taux d'escalade global cache les extrêmes. Calcule le taux **par type de demande**, puis compare chaque type au seuil. Sous le seuil, garde la cascade. Au-dessus, envoie ce type directement au grand modèle. C'est un montage hybride (*hybrid routing*).

::: example Le service client d'un transporteur
Les prix sont ceux du calcul précédent : 0,04 $ pour le petit modèle et la vérification, 0,20 $ pour le grand modèle, donc un seuil à 80 %. Le taux d'escalade global est de 44 %, et la cascade paraît saine.

| Type | Part | Escalades | Coût en cascade | Décision |
|---|---|---|---|---|
| Suivi de colis | 60 % | 10 % | 0,04 + 0,10 × 0,20 = 0,06 $ | Garder la cascade |
| Litige douanier | 40 % | 95 % | 0,04 + 0,95 × 0,20 = 0,23 $ | Passer directement au grand modèle, 0,20 $ |

- **Cascade partout** : 0,6 × 0,06 + 0,4 × 0,23 = **0,128 $** par demande.
- **Montage hybride** : 0,6 × 0,06 + 0,4 × 0,20 = **0,116 $** par demande.

C'est 9 % de moins. Les litiges gagnent aussi du temps : ils n'attendent plus un premier essai presque toujours perdu.
:::

```stack
title: Le montage hybride retire la cascade là où elle perd
caption: Coût moyen par demande, à la même échelle. Chaque segment est la part d'un type de demande dans ce coût. En rouge, les litiges, que la cascade rend plus chers.
row "Grand modèle pour tout : 0,20 $"
seg "Colis" 120 code "0,12 $"
seg "Litiges" 80 claude "0,08 $"
row "Cascade partout : 0,128 $"
seg "Colis" 36 code "0,036 $"
seg "Litiges" 92 danger "0,092 $"
seg "Économisé" 72 plain "0,072 $"
row "Hybride : 0,116 $"
seg "Colis" 36 code "0,036 $"
seg "Litiges" 80 claude "0,08 $"
seg "Économisé" 84 plain "0,084 $"
```

Ce montage demande un type **connu avant l'appel**. Sinon, il te faut un classifieur, un petit appel qui devine le type, et son prix s'ajoute au calcul.

### Deux variantes

- **Un seul modèle, deux efforts.** Tu passes tout à effort `low`, puis tu rejoues seulement les échecs à un effort plus haut. Dans les mesures d'Anthropic sur du code, cela a coûté un peu plus de la moitié du prix de l'effort haut partout, pour le même taux de réussite.
- **Deux modèles qui coopèrent.** Un modèle léger fait le travail et consulte un conseiller plus fort. Ou bien un orchestrateur fort délègue le gros du volume à des modèles légers.

Compare toujours ces montages au modèle fort seul, à effort réduit : c'est souvent lui qui gagne.

## Budgets par tenant

Un **tenant**, c'est-à-dire un client isolé des autres sur ta plateforme, lance un script en boucle vendredi soir. Lundi, il a consommé le budget mensuel de tout le monde. L'alerte est partie samedi à 2 heures, dans un canal que personne ne lit le week-end.

| Mécanisme | Portée | Bloque vraiment ? |
|---|---|---|
| Tableau de bord, alerte | Tout ce que tu mesures | Non |
| Task budget (bêta) | Une boucle d'agent | Non : le modèle voit le budget et s'y adapte |
| `max_tokens` | Une réponse | Oui, en coupant la réponse |
| Plafond de tours dans ton harness | Une tâche | Oui |
| Budget de session Managed Agents | Une session | Oui, la session se met en pause, à une requête près |
| Limite de dépense d'un workspace | Tout le workspace | Oui, pour tout le monde à la fois |
| Contrôle dans ta gateway | Un tenant, une fonction | **Oui, avec la bonne granularité** |

Le plafond strict (*hard cap*) par tenant se construit chez toi. Il ressemble à un admission controller de Kubernetes : la requête est acceptée ou refusée avant d'être exécutée. Il s'appuie sur un compteur **atomique**, par exemple dans Redis : vérifier le solde et retirer le montant se font en une seule opération.

```seq
title: La réserve se prend avant l'appel, le coût réel la remplace après
caption: Le compteur atomique garde le solde du tenant. Il vérifie et réserve en une seule opération.
actor t "Tenant" human
actor g "Gateway" code
actor b "Compteur atomique" data
actor c "Claude API" claude
t -> g "requête"
g -> b "réserve le coût maximal"
b --> g "accordé ou refusé"
note g "si refus : mode réduit ou erreur claire, sans appel" danger
g -> c "si accord : appel avec max_tokens"
c --> g "réponse et tokens réels"
g -> b "remplace par le coût réel"
```

Trois détails font la différence :

- **Réserve avant, corrige après.** Estime l'entrée avec `count_tokens` et prends `max_tokens` pour la sortie. Si tu vérifies le solde sans rien réserver, 50 requêtes simultanées voient toutes le même solde et passent toutes.
- **Prévois la suite d'un refus**, avec le métier. À 80 % du budget, préviens. À 100 %, bascule sur un mode réduit (modèle plus léger, batch) ou renvoie une erreur explicite.
- **Garde la limite de dépense de la plateforme en dernier filet**, et reconnais ses deux erreurs. Le plafond mensuel de ton palier d'usage renvoie une erreur 429 avec le code `enforced_spend_limit_reached`, sans l'en-tête `retry-after`, qui dirait combien de temps attendre. Une limite que tu as fixée toi-même, sur l'organisation ou un workspace, renvoie une erreur 400, sauf sur le workspace Claude Code, où elle peut renvoyer un 429. Dans les deux cas, réessayer ne sert à rien. Un [rate limit](#/m/fiabilite), lui, se lève après une attente.

::: note Un workspace par tenant ?
C'est tentant, car les limites et les rapports sont séparés sans écrire de code. Mais sur l'API Claude, chaque workspace a son propre cache. Avec mille tenants dans mille workspaces, tu paies mille écritures du même préfixe. Réserve cette séparation aux tenants qui l'exigent pour leur isolation. Pour les autres, compte la dépense dans ta gateway.
:::

::: case La cascade plus chère que le grand modèle
**Situation.** Un cabinet d'avocats analyse 30 000 contrats par mois. Le grand modèle coûte 0,20 $ par contrat, avec 96 % d'analyses acceptées. Pour réduire la facture, l'équipe a monté une cascade : un petit modèle à 0,04 $, un juge LLM à 0,05 $, et le grand modèle si le juge rejette l'analyse. Le taux d'escalade est de 78 %. Les juristes lisent les analyses dans les deux jours.

**Ce que dit le calcul.** 0,04 + 0,05 + 0,78 × 0,20 = **0,246 $**, soit 23 % de plus que le grand modèle seul. Le seuil était de 55 % d'escalades : 1 − 0,09 / 0,20.

**Ce qu'on observe.** 40 % des contrats sont des formulaires standards, connus dès le dépôt. Sur eux, le petit modèle a raison 96 fois sur 100, mais le juge rejette six bonnes analyses sur dix.

**Décision.**
1. **Batch d'abord.** Personne n'attend la réponse à la minute. Le grand modèle passe de 0,20 à 0,10 $, sans toucher à la qualité.
2. **Un routeur au lieu de la cascade.** Le type est connu. Les formulaires vont au petit modèle dès leur dépôt, et du code vérifie les champs obligatoires, pour signaler aussitôt un oubli. Les autres contrats vont au grand modèle.
3. **Vérifier avec l'eval** que les formulaires restent à 96 %, puis suivre le coût par analyse acceptée.

Le coût moyen tombe à 0,4 × 0,04 + 0,6 × 0,10 = **0,076 $** par contrat, soit 2 280 $ par mois au lieu de 7 380 $.

**Ce qu'on n'a pas fait.** Tout confier au petit modèle aurait divisé le coût par cinq, mais fait chuter la qualité sur les contrats complexes. Rendre le juge moins sévère sans le [calibrer](#/m/juge-llm) aurait réduit les escalades en laissant passer des erreurs.
:::

## Pièges d'examen

- **« Prendre le modèle au prix par token le plus bas »** oublie le taux de réussite. Cherche le coût par tâche réussie.
- **« Relancer la requête »** ne sert à rien sur une erreur 429 de plafond de dépense. Lis le code d'erreur.
- **« Changer de modèle »** est un mauvais premier geste si l'énoncé montre un cache qui n'est jamais relu, ou un traitement de nuit payé au tarif du temps réel.
- **« Passer en batch »** ne convient ni à une boucle d'agent avec outils, ni à un parcours où un utilisateur attend.
- **« Mettre une alerte »** ou **« fixer un task budget »** ne suffit pas quand l'énoncé demande d'**empêcher** un dépassement.
- **« En moyenne, on reste sous le plafond »** ne dit rien du mois de pointe.
- **« Couper un tenant d'après la Usage and Cost Analytics API »** ne marche pas : ses chiffres arrivent trop tard. Elle sert à réconcilier.
- **« Économiser 30 % »** en passant sous le plancher de qualité est une mauvaise réponse, même si l'énoncé insiste sur le coût.

## Fiche de révision

| À savoir | Valeur ou règle |
|---|---|
| Unité | Coût par tâche réussie |
| Cinq compteurs | Entrée hors cache, écriture de cache à 5 minutes, écriture à 1 heure, lecture de cache, sortie |
| Thinking | Il est facturé en sortie, puis en entrée s'il reste dans l'historique |
| Batch | Moitié prix, en 24 heures au maximum, et sans boucle avec tes outils. Il se cumule avec le cache |
| Ordre des leviers | Cache, tokens inutiles, batch. Puis, avec une eval : effort et budgets, enfin modèle |
| Bloc à réduire | Celui qui a le plus grand coût pondéré (tokens × coefficient), pas le plus gros |
| Routeur ou cascade | Le routeur décide avant l'appel, sur un signal connu. La cascade décide après, sur une vérification fiable |
| Seuil de la cascade | Taux d'escalade < 1 − (petit + vérification) / grand. Un type de demande au-dessus du seuil va directement au grand modèle |
| Prévision | Volume × coût moyen, au mois de pointe si le plafond est mensuel. Volume maximal = plafond / coût par tâche |
| Piloter ou réconcilier | Tes traces pilotent, la Usage and Cost Analytics API réconcilie |
| Budget strict | Une réservation atomique avant l'appel, dans la gateway |

**Le réflexe** : mesure où part l'argent, applique les leviers gratuits, puis juge chaque compromis avec une eval.
