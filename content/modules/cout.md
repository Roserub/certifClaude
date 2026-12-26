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

- L'unité qui compte est le **coût par tâche réussie**. Un modèle deux fois moins cher au token qui échoue une fois sur deux n'est pas moins cher.
- Une requête a cinq compteurs de tokens : entrée hors cache (*uncached input*), écriture de cache à 5 minutes, écriture à 1 heure, lecture de cache, sortie. Le **thinking est facturé en sortie**.
- Mesure d'abord **où** va l'argent. Le levier utile dépend de la forme de la dépense.
- Applique les leviers **gratuits** en premier (cache, tokens inutiles, batch), puis les **compromis** (effort, budgets, modèle), avec une eval.
- Un budget affiché dans un tableau de bord ne bloque rien. Un plafond strict se vérifie **avant** l'appel, dans ton code ou ta gateway.

## Le coût par tâche réussie

Deux configurations traitent des tickets. La première coûte 0,04 $ par essai et réussit 55 % du temps. La seconde coûte 0,09 $ et réussit 95 %. Au token, la première gagne. Mais chaque échec part chez un humain, à 3 $ la reprise.

```stack
title: L'échec coûte plus cher que les tokens
caption: Coût moyen par ticket. En violet, le modèle. En rouge, la reprise par un humain, à 3 $ l'échec.
row "Configuration 1 : 0,04 $ + 45 % d'échecs × 3 $ = 1,39 $"
seg "" 4 data
seg "Reprise humaine" 135 danger "1,35 $"
row "Configuration 2 : 0,09 $ + 5 % d'échecs × 3 $ = 0,24 $"
seg "" 9 data
seg "Reprise" 15 danger "0,15 $"
seg "économisé" 115 plain "1,15 $"
```

Le raisonnement tient même sans humain : pour une tâche ratée, tu paies ses tokens, puis ceux de la nouvelle tentative (*retry*). Toute comparaison de coût sans taux de réussite à côté est incomplète.

## La formule complète

Pour une requête, avec `P_in` et `P_out` les prix du modèle :

```text
coût = ( entrée hors cache × 1
       + écriture 5 min    × 1,25
       + écriture 1 h      × 2
       + lecture de cache  × r )  × P_in
     + sortie (texte + appels d'outils + thinking) × P_out

puis   × 0,5  si la requête passe en batch
       × 1,1  si l'inférence est limitée aux États-Unis
       × 2    en fast mode (incompatible avec le batch)
puis   + outils serveur (recherche web à l'unité, exécution de code au temps)
       + temps de session, pour Managed Agents
```

Le facteur `r` dépend du modèle, de 0,025 à 0,1. Un seuil peut aussi changer le prix de base : sur Haiku 5.5, une requête dont le prompt dépasse 100 000 tokens, cache compris, coûte cinq fois plus par token. Ces coefficients sont ceux de l'API Claude en décembre 2026, et Bedrock comme Vertex AI fixent les leurs : retiens la structure, pas les valeurs. Retiens aussi que la sortie coûte **cinq fois** l'entrée sur la gamme actuelle, et une lecture de cache au plus un dixième de l'entrée.

Pour passer d'une requête à tout le trafic :

```text
coût par tâche         = somme de toutes ses requêtes
                         (tours, sous-agents, compaction, juge, nouvelles tentatives)
coût par tâche réussie = coût par tâche / taux de réussite
coût mensuel           = tâches par mois × coût par tâche
```

Diviser par le taux de réussite suppose qu'une tâche ratée est rejouée jusqu'à réussir. Si elle part ailleurs, ajoute plutôt le coût de cette sortie, comme les 3 $ de reprise humaine du début.

::: example Un agent de support, compté de bout en bout
Une tâche fait 8 requêtes. Le préfixe stable pèse 12 000 tokens, chaque tour ajoute 2 000 tokens d'historique et produit 600 tokens de sortie, dont 400 de thinking. Une tâche sur deux fait une recherche web à 0,01 $. Prix : 4 $ en entrée et 20 $ en sortie par million de tokens, lecture de cache à 0,05 fois le prix d'entrée. Le trafic est assez dense pour que le préfixe stable soit déjà en cache quand la tâche commence.

**Entrée totale** : 8 × 12 000 + 2 000 × (1 + 2 + ... + 8) = 96 000 + 72 000 = 168 000 tokens.

| Poste | Sans cache | Avec cache |
|---|---|---|
| Entrée plein tarif | 168 000 × 4 $/M = 0,672 $ | 0 |
| Écriture | 0 | 16 000 × 5 $/M = 0,080 $ |
| Lecture | 0 | 152 000 × 0,20 $/M = 0,030 $ |
| Sortie | 4 800 × 20 $/M = 0,096 $ | 0,096 $ |
| Recherche | 0,005 $ | 0,005 $ |
| **Total par tâche** | **0,773 $** | **0,211 $** |

À 600 000 tâches par mois : environ 464 000 $ contre 127 000 $. Un déploiement qui casse le cache multiplie la facture par 3,7 si rien n'est mis en cache, et par 4,5 si chaque appel paie une écriture que personne ne relit. Aucune erreur ne s'affiche.
:::

```stack
title: Le cache divise la facture, puis la sortie devient la première cible
caption: Coût d'une tâche, même échelle pour les trois barres.
row "Cache cassé, écritures jamais relues : 0,94 $"
seg "Entrée réécrite à chaque requête" 840 danger "0,84 $"
seg "Sortie" 101 claude "0,10 $"
row "Sans cache : 0,77 $"
seg "Entrée relue au prix fort à chaque requête" 672 danger "0,67 $"
seg "Sortie" 101 claude "0,10 $"
seg "" 168 plain
row "Avec cache : 0,21 $"
seg "Sortie" 96 claude "0,10 $"
seg "Écriture" 80 data "0,08 $"
seg "" 35 ok
mark "lectures et recherche web : 0,035 $"
seg "économisé par le cache" 562 plain "0,56 $"
seg "" 168 plain
```

Change le modèle, les volumes, le taux de cache (la part de l'entrée lue depuis le cache) et le batch, puis observe quel poste domine à chaque fois.

::: lab cost
:::

### Prévoir sans se tromper

- **Prends la moyenne, puis regarde la queue.** La facture du mois est le volume multiplié par le coût **moyen**, pas par le coût médian (p50). Mais la moyenne masque la queue de distribution (*tail*), ces quelques tâches bien plus chères que les autres. Sur une série publiée de 20 problèmes de recherche, deux portaient 43 % de la dépense. Suis donc aussi le p95 (95 % des tâches coûtent moins) et la part des 10 % les plus lourdes.
- **Compte les tokens avec le bon modèle.** Depuis la génération 4.7, le tokenizer, qui découpe le texte en tokens, produit environ 30 % de tokens de plus pour le même texte. Refais le compte avec `count_tokens` avant de comparer deux générations.
- **Ajoute ce qu'on oublie.** Compte le juge automatique, les evals en CI, les nouvelles tentatives et les sous-agents. Compte aussi la compaction, qui apparaît dans `usage.iterations` et pas dans les compteurs principaux.
- **Fais un scénario dégradé.** Que devient la facture si le taux de cache tombe à zéro pendant une journée, ou si les sessions passent de 8 à 20 tours ?

### Refaire le calcul au mois de pointe

Un plafond mensuel se juge sur le mois le plus chargé, pas sur le mois moyen. Trois nombres suffisent : la dépense au volume de pointe, le **volume maximal** (plafond divisé par le coût par tâche), et la marge entre les deux.

::: example L'option qui passe en moyenne et dépasse en décembre
Un assistant de commerce coûte 0,20 $ par demande, avec un plafond de 50 000 $ par mois. Volume maximal : 50 000 / 0,20 = 250 000 demandes.

| Mois | Demandes | Dépense | Verdict |
|---|---|---|---|
| Habituel | 200 000 | 40 000 $ | Passe |
| Décembre | 320 000 | **64 000 $** | Dépasse de 14 000 $ |

Trois suites possibles, à recalculer elles aussi :

- **Batch pour la part qui peut attendre.** 40 % des demandes sont des résumés lus le lendemain. 320 000 × (0,6 × 0,20 + 0,4 × 0,10) = 51 200 $. C'est encore trop : il faudrait 44 % de trafic différable.
- **Autre option.** Une configuration à 0,14 $, au-dessus du plancher de qualité, donne 44 800 $. Elle passe.
- **Plafond renégocié.** Onze mois à 40 000 $ et un à 64 000 $ font 504 000 $ par an. Un plafond annuel de 550 000 $ convient, si le métier l'accepte.
:::

Ne compte pas sur la chance pour décembre : sur l'API Claude, une organisation qui atteint le plafond mensuel de son palier d'usage est coupée jusqu'au mois suivant, sauf relèvement. Vérifie en même temps le [débit au moment du pic](#/m/debit-capacite), qui est une autre limite.

## Trouver où se concentre la dépense

Le **profil**, c'est-à-dire la part de chaque compteur dans la dépense, décide du levier. Sépare d'abord les **classes de trafic**, c'est-à-dire les usages qui n'ont ni la même forme ni la même urgence. Un chat interactif et un traitement de nuit appellent des réponses différentes, et leur moyenne ne décrit aucun des deux.

| Ce que montre le profil | Levier qui agit dessus | Levier qui n'y fera presque rien |
|---|---|---|
| Beaucoup d'entrée hors cache, avec un préfixe commun | Activer le prompt caching | Réduire l'effort |
| Beaucoup d'écritures de cache, alors que les requêtes sont rapprochées | Chercher ce qui casse le préfixe | Allonger la durée du cache |
| Des résultats d'outils qui s'accumulent | Borner la taille des résultats, [gérer le contexte](#/m/contexte-memoire) | Raccourcir le system prompt |
| Une sortie dominée par le thinking | Baisser l'effort | Demander des réponses plus courtes |
| Une sortie dominée par le texte | Imposer une forme de réponse | Activer le prompt caching |
| Un trafic que personne n'attend | Passer en batch | Activer le fast mode |
| 5 % des tâches font la moitié de la facture | Analyser ces tâches, plafonner la boucle | Optimiser la tâche médiane |

### Classer les blocs par coût, pas par taille

Dans une requête, le plus gros bloc est rarement le plus cher. Multiplie chaque bloc par son coefficient avant de choisir quoi réduire : 0,1 au plus pour une lecture de cache, 1 pour l'entrée au plein tarif, 5 pour la sortie. Tu obtiens un **coût pondéré**, exprimé en tokens d'entrée.

::: example L'assistant de rendez-vous d'un hôpital
Une requête contient trois blocs. Le modèle lit le cache à 0,1 fois le prix d'entrée.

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
caption: La même requête, mesurée deux fois. Chaque barre représente 100 %.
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

Le classement s'inverse si le cache casse : les outils reviennent au coefficient 1 et pèsent 24 000. Refais donc le calcul avec les vrais compteurs de `usage`, pas avec la taille des fichiers.

### Savoir qui dépense

L'**attribution** (*cost attribution*) répond à la question « qui dépense ». Utilise deux sources ensemble :

| Source | Ce qu'elle donne | Sa limite |
|---|---|---|
| Tes traces, avec `usage` et tes étiquettes : tenant (l'entreprise cliente), fonction, version de prompt | Coût par tâche, par tenant ou par fonction, tout de suite | Tes prix doivent rester à jour |
| Usage and Cost Analytics API (`/v1/organizations/analytics/usage` et `/cost`), en bêta | Tokens et dollars de l'organisation, groupés par exemple par modèle, workspace, clé d'API ou niveau de service | Elle ne connaît ni tes tâches ni tes tenants, arrive avec des heures de retard (jusqu'à 24) et demande un accès d'administration |

La première sert à piloter. La seconde sert à **réconcilier** (*reconcile*), c'est-à-dire à comparer tes chiffres à ceux d'Anthropic : si tes traces annoncent 80 000 $ et l'API 110 000 $, il manque des appels dans ta télémétrie. Des clés ou des workspaces séparés par projet rendent la seconde lisible. Le trafic passé par Bedrock ou Vertex AI se lit dans la facturation du cloud concerné.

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

Si un second modèle intervient dans la même requête, comme un conseiller (*advisor*) ou un modèle de fallback, compte sa ligne d'`iterations` à son propre prix.

## Les leviers, dans l'ordre

L'ordre compte. Un levier gratuit ne touche pas à la qualité, donc il se justifie vite. Un compromis (*trade-off*) échange un peu de qualité contre une économie, donc il demande une eval avant et après.

```flow
title: D'abord ce qui ne touche pas à la qualité, ensuite ce qui l'échange
caption: Applique les leviers dans l'ordre des numéros. Chaque compromis est jugé par une eval avant et après.
dir: TB
node m "Profil mesuré\npar classe de trafic" data
group g "Gratuits" ok
node g1 "1. Prompt caching" ok
node g2 "2. Tokens inutiles\nen entrée et en sortie" ok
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
g3 -> t1 "s'il reste un écart"
t1 -> t2 "s'il reste un écart"
t2 --> v "qualité sous le plancher"
t1 --> v "qualité sous le plancher"
```

**1. Prompt caching.** C'est le plus gros levier dans presque toutes les boucles d'agent. La méthode est dans [le module dédié](#/m/prompt-caching).

**2. Tokens inutiles.** Ce sont les outils bavards, les documents que personne ne consulte, les schémas de 200 outils, ou les consignes écrites pour un ancien modèle, comme « vérifie deux fois ». Côté sortie, décris la forme attendue : à justesse égale, un mémo en six sections peut coûter trois fois plus qu'une réponse d'une ligne.

**Le juge aussi se paie.** Un juge qui note chaque réponse peut coûter plus cher que la génération. Demande à quoi sert la note. Si elle bloque la réponse, il faut tout noter. Si elle alimente un taux hebdomadaire, un échantillon tiré au hasard suffit : avec 1 000 réponses notées à 95 %, la marge est d'environ 1,4 point, que le trafic soit de 10 000 ou de 1 million. Arrêter le juge parce que le score est stable revient à couper l'alarme quand tout va bien.

**Réponse stockée** (*response caching*)**.** Pour une question fréquente dont la réponse est la même pour tous, comme les horaires, sers une réponse validée depuis ta propre base et n'appelle pas Claude. C'est différent du prompt caching, qui relance toujours une génération. Trois conditions s'imposent : la clé contient la langue, le tenant et la version des sources ; la réponse a une date d'expiration ; elle ne contient rien de personnel.

**3. Batch.** Il divise par deux le prix de tous les tokens, cache compris.

**4. Effort et budgets.** Baisse l'effort sur le **même** modèle avant de changer de modèle. Teste deux ou trois niveaux dans des sessions séparées.

**5. Modèle.** Il vient en dernier, car en changer modifie ce que l'agent est capable de réussir. Une seule exception passe avant l'effort : si ton modèle a une version plus récente, teste-la d'abord. Dans les tests de code d'Anthropic, la plupart de ces mises à jour coûtent moins par tâche réussie.

::: trap `max_tokens` n'est pas un levier de coût
Claude ne voit pas `max_tokens`. Une limite basse coupe la réponse au milieu. Tu paies les tokens écrits, tu jettes le résultat, et la nouvelle tentative au même plafond échoue le plus souvent de la même façon. Pour dépenser moins, change la forme demandée ou l'effort. Garde `max_tokens` comme garde-fou, avec de la marge pour le thinking.
:::

### Batch ou temps réel

```matrix
title: Batch seulement si personne n'attend et qu'une requête suffit
x "Quelqu'un attend le résultat" "non" "oui"
y "Plusieurs allers-retours avec des outils" "non" "oui"
tl "Précharger, puis batch" "Lis les données avant et mets tout dans une requête. Sinon, lance l'agent en tâche de fond" data
tr "Temps réel" "Boucle d'agent : le cache est le premier levier" claude
bl "Batch" "Evals, rattrapage, classification de nuit : moitié prix" ok
br "Temps réel" "Une requête courte, avec le préfixe en cache" claude
```

| | Batch API | Temps réel |
|---|---|---|
| Prix | 50 % sur tous les tokens | Plein tarif |
| Délai | Souvent moins d'une heure, 24 heures au maximum avant expiration | Immédiat |
| Boucle avec tes outils | Non : ton résultat demanderait une nouvelle requête. Les outils serveur, eux, fonctionnent | Oui |
| Lecture de cache | Possible, mais sans garantie, car les requêtes partent ensemble | Fiable quand les requêtes se suivent |

Au bout de 24 heures, une requête non traitée **expire** : ce délai n'est pas une promesse de résultat. Un rapport dû à 7 heures peut partir en batch à 18 heures, à condition de prévoir un rattrapage en temps réel pour les requêtes non finies à 5 heures. Le batch ne se combine pas avec le fast mode ni avec les sessions Managed Agents. Il n'est pas éligible au zero data retention, car ses résultats sont conservés 29 jours. Il existe sur l'API Claude et sur les offres AWS et Google Cloud gérées par Anthropic, pas sur Foundry. Bedrock et Vertex AI ont leur propre offre batch. Il sert aussi à gagner du débit : voir [le débit et la capacité](#/m/debit-capacite).

## Routage et cascades

Un **routeur** (*router*) choisit le modèle **avant** l'appel, d'après la demande. Une **cascade** (*model cascade*) essaie le petit modèle, **vérifie** sa réponse, puis passe au grand si la vérification échoue.

```flow
title: Le routeur décide avant l'appel, la cascade décide après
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

Voici le calcul d'une cascade. `c` est le prix du petit modèle, `v` celui de la vérification et `C` celui du grand modèle. `e` est le taux d'escalade (*escalation rate*), la part des demandes renvoyées au grand modèle :

```text
coût moyen = c + v + e × C
rentable si   e < 1 − (c + v) / C
```

Avec c = 0,03 $, v = 0,01 $ et C = 0,20 $, le seuil est à 1 − 0,04 / 0,20 = 80 % d'escalades.

```stack
title: Chaque escalade ajoute le grand modèle au petit, jusqu'à dépasser le grand seul
caption: Coût moyen par demande. Petit modèle et vérification : 0,04 $ dans tous les cas.
row "Grand modèle seul : 0,20 $"
seg "Grand modèle" 20 claude "0,20 $"
seg "" 2 plain
row "Cascade, 30 % d'escalades : 0,10 $"
seg "Petit modèle" 4 code "+ vérification"
seg "Escalades" 6 claude "0,06 $"
seg "économisé" 12 plain
row "Cascade, 80 % d'escalades : 0,20 $, seuil atteint"
seg "Petit modèle" 4 code "+ vérification"
seg "Escalades" 16 claude "0,16 $"
seg "" 2 plain
row "Cascade, 90 % d'escalades : 0,22 $, perte"
seg "Petit modèle" 4 code "+ vérification"
seg "Escalades" 18 danger "0,18 $"
```

**Une cascade perd** dans quatre situations :

- **Pas de signal d'échec fiable.** Si la vérification laisse passer les erreurs, tu économises en livrant des réponses fausses. Si elle rejette du bon travail, tu paies deux fois. Des tests qui passent ou un total qui tombe juste valent mieux que l'avis du petit modèle sur lui-même.
- **Trop d'escalades.** Au-delà du seuil, tu paies les deux modèles.
- **Latence serrée.** Les demandes escaladées attendent les deux appels. Le p50 s'améliore, le p99 se dégrade.
- **Bascule en pleine conversation.** Le cache appartient à un modèle. Choisis le modèle par conversation, ou confie la sous-tâche à un sous-agent.

### Appliquer le seuil type par type

Un taux d'escalade global est une moyenne, et une moyenne cache les extrêmes. Calcule le taux **par type de demande**, puis compare chaque type au seuil. Sous le seuil, la cascade reste. Au-dessus, le type va directement au grand modèle.

::: example Le service client d'un transporteur
Mêmes prix que plus haut : petit modèle et vérification à 0,04 $, grand modèle à 0,20 $, seuil à 80 %. Le taux d'escalade global est de 44 %, donc la cascade paraît saine.

| Type | Part | Escalades | Coût en cascade | Décision |
|---|---|---|---|---|
| Suivi de colis | 60 % | 10 % | 0,04 + 0,10 × 0,20 = 0,06 $ | Garder la cascade |
| Litige douanier | 40 % | 95 % | 0,04 + 0,95 × 0,20 = 0,23 $ | Passer directement au grand modèle, 0,20 $ |

- **Cascade partout** : 0,6 × 0,06 + 0,4 × 0,23 = **0,128 $** par demande.
- **Montage hybride** : 0,6 × 0,06 + 0,4 × 0,20 = **0,116 $** par demande.

Pour 10 000 demandes, la facture passe de 1 280 $ à 1 160 $, soit 9 % de moins. Les litiges gagnent aussi du temps : ils n'attendent plus un premier essai presque toujours perdu.
:::

```stack
title: Le montage hybride retire la cascade là où elle perd
caption: Coût moyen par demande, même échelle pour les trois barres.
row "Grand modèle pour tout : 0,20 $"
seg "Colis" 120 code "0,12 $"
seg "Litiges" 80 claude "0,08 $"
row "Cascade partout : 0,128 $"
seg "Colis" 36 code "0,036 $"
seg "Litiges" 92 danger "0,092 $"
seg "économisé" 72 plain
row "Hybride : 0,116 $"
seg "Colis" 36 code "0,036 $"
seg "Litiges" 80 claude "0,08 $"
seg "économisé" 84 plain
```

Ce montage demande un type **connu avant l'appel**. Sinon, il te faut un classifieur, dont le prix s'ajoute au calcul.

### Deux variantes

La première garde un seul modèle : tu passes tout à effort `low`, puis tu rejoues seulement les échecs à un effort plus haut. Dans les mesures d'Anthropic sur du code, cela a coûté un peu plus de la moitié du prix de l'effort haut partout, pour le même taux de réussite. La seconde associe deux modèles : un exécutant qui consulte un conseiller plus fort, ou un orchestrateur qui délègue le volume. Compare toujours ces montages au modèle fort seul à effort réduit, qui gagne souvent.

## Budgets par tenant

Un **tenant** est une entité cliente isolée des autres sur ta plateforme : une entreprise, une filiale, une équipe. L'un d'eux lance un script en boucle vendredi soir. Lundi, il a consommé le budget mensuel de tout le monde. L'alerte est partie samedi à 2 heures, dans un canal que personne ne lit le week-end.

| Mécanisme | Portée | Bloque vraiment ? |
|---|---|---|
| Tableau de bord, alerte | Ce que tu y mets | Non |
| Task budget (bêta) | Une boucle d'agent | Non : le modèle voit le compteur et s'adapte |
| `max_tokens` | Une réponse | Oui, en coupant la réponse |
| Plafond de tours dans ton harness | Une tâche | Oui |
| Budget de session Managed Agents | Une session | Oui, la session se met en pause, à une requête près |
| Limite de dépense d'un workspace | Tout le workspace | Oui, pour tout le monde à la fois |
| Contrôle dans ta gateway | Un tenant, une fonction | **Oui, avec la bonne granularité** |

Le plafond strict (*hard cap*) par tenant se construit chez toi. Il ressemble à un admission controller de Kubernetes : la requête est acceptée ou refusée avant d'être exécutée.

```seq
title: La réserve se prend avant l'appel, le coût réel la remplace après
actor t "Tenant" human
actor g "Gateway" code
actor b "Compteur atomique" data
actor c "Claude API" claude
t -> g "requête"
g -> b "réserve le coût maximal"
b --> g "accordé ou refusé"
note g "si refus : mode réduit ou erreur claire" danger
g -> c "appel avec max_tokens"
c --> g "réponse et usage réel"
g -> b "remplace par le coût réel"
```

Trois détails font la différence :

- **Réserve avant, régularise après.** Estime l'entrée avec `count_tokens` et prends `max_tokens` pour la sortie. Vérifier le solde sans réserver laisse passer 50 requêtes simultanées qui voient toutes le même solde.
- **Prévois la suite d'un refus.** À 80 % du budget, préviens. À 100 %, bascule sur un mode réduit (modèle plus léger, batch) ou renvoie une erreur explicite. Le comportement se décide avec le métier, avant l'incident.
- **Garde la limite de dépense de la plateforme en dernier filet**, et reconnais ses deux erreurs. Le plafond mensuel lié à ton palier d'usage renvoie une 429 avec le code `enforced_spend_limit_reached`, sans en-tête `retry-after`. Une limite que tu as fixée toi-même, sur l'organisation ou un workspace, renvoie une 400, sauf sur le workspace Claude Code, où elle peut renvoyer une 429. Dans les deux cas, réessayer ne sert à rien, alors qu'un [rate limit](#/m/fiabilite) se lève après une attente.

::: note Un workspace par tenant ?
C'est tentant, car les limites et les rapports sont séparés sans écrire de code. Mais sur l'API Claude, le cache est isolé par workspace. Mille tenants dans mille workspaces, ce sont mille écritures du même préfixe. Réserve cette séparation aux tenants qui l'exigent pour leur isolation, et attribue les autres dans ta gateway.
:::

::: case La cascade plus chère que le grand modèle
**Situation.** Un cabinet analyse 30 000 contrats par mois. Le grand modèle coûte 0,20 $ par contrat, avec 96 % d'analyses acceptées. Pour réduire la facture, l'équipe a monté une cascade : petit modèle à 0,04 $, juge LLM à 0,05 $, escalade si le juge doute. Le taux d'escalade est de 78 %. Les juristes lisent les analyses dans les deux jours.

**Ce que dit le calcul.** 0,04 + 0,05 + 0,78 × 0,20 = **0,246 $**, soit 23 % de plus que le grand modèle seul. Le seuil était de 55 % d'escalades : 1 − 0,09 / 0,20.

**Ce qu'on observe.** 40 % des contrats sont des formulaires standards, connus dès le dépôt. Sur eux, le petit modèle a raison 96 fois sur 100, mais le juge rejette six bonnes analyses sur dix.

**Décision.**
1. **Batch d'abord.** Personne n'attend la réponse à la minute. Le grand modèle passe de 0,20 à 0,10 $, sans toucher à la qualité.
2. **Router au lieu de cascader.** Le type est connu : les formulaires vont au petit modèle dès leur dépôt, avec un contrôle en code des champs obligatoires, pour signaler aussitôt un oubli. Les autres vont au grand modèle.
3. **Vérifier avec l'eval** que les formulaires restent à 96 %, puis suivre le coût par analyse acceptée.

Le coût moyen tombe à 0,4 × 0,04 + 0,6 × 0,10 = **0,076 $** par contrat, soit 2 280 $ par mois au lieu de 7 380 $.

**Ce qu'on n'a pas fait.** Tout confier au petit modèle aurait divisé le coût par cinq et fait chuter la qualité sur les contrats complexes. Assouplir le juge sans le [calibrer](#/m/juge-llm) aurait baissé l'escalade en laissant passer des erreurs.
:::

## Pièges d'examen

- **« Prendre le modèle au prix par token le plus bas »** oublie le taux de réussite. Cherche le coût par tâche réussie.
- **« Baisser `max_tokens` »** ne fait rien économiser : tu paies des réponses coupées.
- **« Relancer la requête »** ne sert à rien sur une 429 de plafond de dépense. Lis le code d'erreur : elle ne passera pas avant le mois suivant, sauf si le plafond est relevé.
- **« Changer de modèle »** est un mauvais premier geste si l'énoncé montre un cache cassé ou un traitement de nuit en temps réel.
- **« Passer en batch »** ne convient ni à une boucle d'agent avec outils, ni à un parcours où un utilisateur attend.
- **« Mettre une alerte »** ne suffit pas quand l'énoncé demande d'**empêcher** un dépassement.
- **« Task budget »** n'est pas un plafond strict : le modèle s'y adapte, rien ne l'arrête.
- **« En moyenne, on reste sous le plafond »** ne répond pas à un plafond mensuel. Refais le calcul au mois de pointe.
- **« Le rapport de l'API en temps réel »** ne permet pas de couper un tenant : il arrive trop tard. Il sert à réconcilier.
- Une optimisation qui économise 30 % et fait passer la qualité sous le plancher demandé est une mauvaise réponse, même si l'énoncé insiste sur le coût.

## Fiche de révision

| À savoir | Valeur ou règle |
|---|---|
| Unité | Coût par tâche réussie |
| Cinq compteurs | Entrée hors cache, écriture à 5 minutes, écriture à 1 heure, lecture, sortie |
| Thinking | Il est facturé en sortie, puis en entrée s'il reste dans l'historique |
| Sortie | Environ cinq fois le prix de l'entrée |
| Batch | Moitié prix, en 24 heures au maximum, et sans boucle avec tes outils. Il se cumule avec le cache |
| Leviers gratuits | Le cache, les tokens inutiles, le batch |
| Compromis | L'effort, les budgets, le modèle, chacun jugé par une eval |
| Premier compromis | L'effort, avant le modèle. Si une version plus récente existe, teste-la d'abord |
| Quel bloc réduire | Celui qui a le plus grand coût pondéré (tokens × coefficient), pas le plus gros |
| Routeur | Il décide avant l'appel, sur un signal connu |
| Cascade | Elle décide après l'appel, sur une vérification fiable |
| Seuil de la cascade | Taux d'escalade < 1 − (petit + vérification) / grand, calculé type par type |
| Montage hybride | Les types qui escaladent presque toujours vont directement au grand modèle |
| Prévision | Volume × coût moyen, puis p95 et queue. Compte le juge et les nouvelles tentatives, et simule une journée sans cache |
| Mois de pointe | Volume de pointe × coût par tâche, comparé au plafond. Volume maximal = plafond / coût par tâche |
| Attribution fine | Tes traces, avec `usage` et tes étiquettes |
| Réconciliation | La Usage and Cost Analytics API |
| Budget strict | Une réservation atomique avant l'appel, dans la gateway |
| Juge en production | Note tout si la note bloque la réponse, un échantillon si elle mesure un taux |
| Dernier filet | La limite de dépense du workspace ou de l'organisation. Une fois atteinte, ne réessaie pas |

**Le réflexe** : mesure où part l'argent, prends ce qui est gratuit, puis juge chaque compromis avec une eval.
