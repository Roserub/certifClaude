---
id: cout
title: Le coût d'une flotte d'agents
summary: Modéliser la dépense par tâche réussie, trouver où elle se concentre, puis actionner les leviers dans l'ordre et tenir un budget par tenant.
intro: "Un agent fait beaucoup d'appels, et chacun se paie au token. Le bon chiffre à suivre est le coût d'une tâche réussie."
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

- L'unité qui compte est le **coût par tâche réussie** (*cost per successful task*). Un modèle à moitié prix peut revenir plus cher s'il échoue souvent, car chaque échec se paie aussi.
- Une requête a cinq compteurs de tokens : l'entrée hors cache (*uncached input*), l'écriture dans un cache gardé 5 minutes ou 1 heure (*cache write*, deux compteurs), la lecture du cache (*cache read*) et la sortie. Le **thinking est facturé en sortie**.
- Mesure d'abord **où** va l'argent. Le bon levier dépend du compteur et de l'étape qui pèsent le plus.
- Applique d'abord les leviers **gratuits** (*free wins*), qui ne touchent pas à la qualité : cache, tokens inutiles, batch. Passe ensuite aux **compromis** : effort (le réglage qui dit à Claude combien travailler), budgets de tokens, modèle. Chacun demande une eval.
- Un budget affiché dans un tableau de bord ne bloque rien. Un plafond strict par client se vérifie **avant** l'appel, dans ton code ou ta gateway.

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

Si un échec est seulement rejoué (*retry*), divise le coût par le taux de réussite : 0,04 / 0,55 = 0,073 $, contre 0,09 / 0,95 = 0,095 $. La première redevient la moins chère. Compare donc toujours deux coûts avec leurs taux de réussite et le prix d'un échec.

## La formule complète

Pour une requête, `P_in` est le prix d'un token d'entrée du modèle, et `P_out` celui d'un token de sortie :

```text
coût = ( entrée hors cache × 1
       + écriture 5 min    × 1,25
       + écriture 1 h      × 2
       + lecture de cache  × r )  × P_in
     + sortie (texte + tool calls + thinking) × P_out

puis   × 0,5  si la requête passe en batch (réponse plus tard)
       × 1,1  si tu imposes que le calcul reste aux États-Unis
       × 2    en fast mode (réponse plus rapide, jamais en batch)
puis   + server tools, les outils exécutés par Anthropic
         (recherche web à l'unité, exécution de code au temps,
         au-delà d'un quota gratuit)
       + temps de session, pour Managed Agents
```

Le facteur `r` dépend du modèle, de 0,025 à 0,1. La longueur du prompt peut aussi changer le prix de base. Sur Haiku 5.5, au-delà de 100 000 tokens d'entrée, cache compris, toute la requête coûte cinq fois plus par token.

Ces coefficients sont ceux de l'API Claude en décembre 2026. Amazon Bedrock et Google Cloud géré par Google (l'ancien Vertex AI) fixent les leurs. Retiens un ordre de grandeur : sur la gamme actuelle, la sortie coûte **cinq fois** l'entrée.

Pour passer d'une requête à tout le trafic :

```text
coût par tâche         = somme de toutes ses requêtes
                         (tours, subagents, compaction, juge, nouvelles tentatives)
coût par tâche réussie = coût par tâche / taux de réussite
coût mensuel           = tâches par mois × coût par tâche
```

Diviser par le taux de réussite suppose qu'une tâche ratée est rejouée jusqu'à réussir, avec la même chance à chaque essai. Si un humain la reprend, ajoute plutôt le prix de cette reprise.

::: example Un agent de support, compté de bout en bout
Une tâche fait 8 requêtes. Le préfixe stable (outils et system prompt, identiques partout) pèse 12 000 tokens. Chaque requête ajoute 2 000 tokens d'historique et produit 600 tokens de sortie, dont 400 de thinking. Une tâche sur deux fait une recherche web à 0,01 $. Par million de tokens, noté M, l'entrée coûte 4 $, la sortie 20 $, l'écriture de cache 5 $ et la lecture 0,20 $. Le trafic est assez dense pour que le préfixe stable soit déjà en cache quand la tâche commence.

**Entrée totale** : 8 fois le préfixe, plus un historique qui grossit. 8 × 12 000 + 2 000 × (1 + 2 + ... + 8) = 168 000 tokens. Avec le cache, chaque requête n'écrit que ses 2 000 tokens nouveaux, soit 16 000. Les 152 000 autres sont relus.

| Poste | Sans cache | Avec cache |
|---|---|---|
| Entrée plein tarif | 168 000 × 4 $/M = 0,672 $ | 0 |
| Écriture | 0 | 16 000 × 5 $/M = 0,080 $ |
| Lecture | 0 | 152 000 × 0,20 $/M = 0,030 $ |
| Sortie | 8 × 600 × 20 $/M = 0,096 $ | 0,096 $ |
| Recherche web | 0,01 $ / 2 = 0,005 $ | 0,005 $ |
| **Total par tâche** | **0,773 $** | **0,211 $** |

À 600 000 tâches par mois, la facture est d'environ 464 000 $ sans cache et 127 000 $ avec. Un déploiement qui supprime la mise en cache la multiplie donc par 3,7. S'il change le début du prompt à chaque requête, chaque appel paie une écriture jamais relue, et la facture est multipliée par 4,5. Aucune erreur ne s'affiche.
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

Dans le simulateur, change le modèle, les volumes, le taux de lecture du cache (*cache hit rate*) et le batch, puis observe quel poste domine.

::: lab cost
:::

### Prévoir sans se tromper

- **Prends la moyenne, puis regarde la queue.** La facture du mois est le volume multiplié par le coût **moyen**, pas par le coût médian (p50). Mais la moyenne masque la queue de distribution (*tail*), ces quelques tâches bien plus chères que les autres. Dans une série publiée de 20 problèmes de recherche, deux ont coûté 43 % du total. Suis donc aussi le p95 (le coût que 95 % des tâches ne dépassent pas) et la part des 10 % les plus chères.
- **Compte les tokens avec le bon modèle.** Depuis les modèles 4.7, le même texte donne environ 30 % de tokens en plus, car le tokenizer, qui découpe le texte, a changé. Avant de comparer deux générations de modèles, refais le compte avec `count_tokens`, l'appel d'API gratuit qui estime les tokens d'un prompt.
- **Ajoute ce qu'on oublie.** Compte le LLM-as-judge (un modèle qui note les réponses), les evals en CI, les nouvelles tentatives, les subagents et la compaction (le résumé de l'historique) faite par l'API. Dans `usage`, le décompte de tokens joint à chaque réponse, la compaction n'apparaît que dans la liste `iterations`.
- **Calcule par type de tâche.** Multiplie le volume de chaque type par son coût, puis additionne. Une moyenne unique devient fausse dès que le mélange de tâches change.
- **Fais un scénario bas et un scénario haut.** Change le taux de lecture du cache, le nombre de tours et les nouvelles tentatives. Doubler les tours fait plus que doubler l'entrée, car Claude relit tout l'historique à chaque tour. Avec 10 000 tokens de départ et 1 000 ajoutés par tour, 10 tours lisent 145 000 tokens, et 20 tours en lisent 390 000.
- **Compare ensuite le prévu au réel** par modèle, fonction et client, et cherche d'où vient l'écart : le volume, le mélange de tâches, les tokens par tâche ou le cache.

### Refaire le calcul au mois de pointe

Un plafond mensuel se juge sur le mois de pointe (*peak month*), pas sur le mois moyen. Compare la dépense de ce mois au plafond, et calcule le **volume maximal** : le plafond divisé par le coût par tâche.

::: example L'option qui passe en moyenne et dépasse en décembre
Un assistant de commerce coûte 0,20 $ par demande, avec un plafond de 50 000 $ par mois. Volume maximal : 50 000 / 0,20 = 250 000 demandes.

| Mois | Demandes | Dépense | Verdict |
|---|---|---|---|
| Habituel | 200 000 | 40 000 $ | Passe |
| Décembre | 320 000 | **64 000 $** | Dépasse de 14 000 $ |

Trois réponses possibles :

- **Batch pour la part qui peut attendre.** 40 % des demandes sont des résumés lus le lendemain. 320 000 × (0,6 × 0,20 + 0,4 × 0,10) = 51 200 $ : c'est encore trop.
- **Autre configuration.** À 0,14 $ par demande, la dépense tombe à 44 800 $ et passe. La réussite doit rester au-dessus du plancher de qualité (*quality bar*), le taux minimal exigé.
- **Plafond renégocié.** Onze mois à 40 000 $ et un à 64 000 $ font 504 000 $ : un plafond annuel de 550 000 $ convient, si le métier l'accepte.
:::

L'API Claude a aussi son propre plafond mensuel, fixé par le palier d'usage (*usage tier*) de ton organisation. Une fois ce montant dépensé, les appels sont refusés jusqu'au mois suivant, sauf si tu obtiens un plafond plus haut. Seul le palier négocié, *Custom*, n'a pas ce plafond. Vérifie aussi le [débit au moment du pic](#/m/debit-capacite).

## Trouver où se concentre la dépense

Le **profil** de la dépense, c'est-à-dire la part de chaque compteur, décide du levier. Établis-le par **classe de trafic** (*traffic class*), un groupe de demandes de même forme et de même urgence.

| Ce que montre le profil | Levier qui agit dessus | Levier qui n'y fera presque rien |
|---|---|---|
| Beaucoup d'entrée hors cache, avec un préfixe commun | Activer le prompt caching | Réduire l'effort |
| Beaucoup d'écritures de cache, alors que les requêtes sont rapprochées | Chercher ce qui change au début du prompt | Allonger la durée du cache |
| Des résultats d'outils qui s'accumulent | Limiter la taille des résultats, [gérer le contexte](#/m/contexte-memoire) | Raccourcir le system prompt |
| Une sortie dominée par le thinking | Baisser l'effort | Demander des réponses plus courtes |
| Une sortie dominée par le texte | Imposer une forme de réponse | Activer le prompt caching |
| Un trafic que personne n'attend | Passer en batch | Activer le fast mode |
| 5 % des tâches font la moitié de la facture | Analyser ces tâches, plafonner le nombre de tours de la boucle | Optimiser la tâche médiane |

### Compter par étape, pas par nombre d'appels

Quand un traitement enchaîne plusieurs étapes, répartis sa dépense et son délai (*cost and latency breakdown*) par étape, par modèle et par type de token.

::: example Un traitement d'appels d'offres en quatre étapes
Pour un dossier, un petit modèle trie 35 documents, un modèle moyen fait 8 recherches, un grand modèle rédige 4 sections, et un juge fait 3 contrôles. Par million de tokens, en entrée puis en sortie, le petit modèle coûte 0,10 et 0,50 $, le moyen 2 et 10 $, le grand 4 et 20 $. Lire le cache coûte ici 0,05 fois l'entrée.

| Étape, modèle | Appels | Tokens par appel | Dépense | Délai |
|---|---|---|---|---|
| Tri, petit | 35 (**70 %**) | 2 000 en entrée, 100 en sortie | 0,009 $ (5 %) | 2 s (5 %) |
| Recherche, moyen | 8 (16 %) | 1 000 en entrée, 8 000 lus en cache, 160 en sortie | 0,035 $ (20 %) | 23 s (**56 %**) |
| Synthèse, grand | 4 (8 %) | 1 500 en entrée, 10 000 lus en cache, 900 en sortie | 0,104 $ (**60 %**) | 12 s (29 %) |
| Juge, moyen | 3 (6 %) | 3 400 en entrée, 200 en sortie | 0,026 $ (15 %) | 4 s (10 %) |

- **Par nombre d'appels**, le tri passe en premier. Pourtant, le supprimer n'économiserait que 5 %.
- **En dollars**, la synthèse pèse le plus, et sa sortie fait 69 % de son coût. Des sections plus courtes d'un tiers économisent 14 % du total.
- **En secondes**, la recherche est la plus longue. Lancer les 8 recherches en parallèle réduit le délai, pas la dépense.
:::

### Classer les blocs par coût, pas par taille

Le plus gros bloc d'une requête n'est pas toujours le plus cher. Multiplie donc sa taille par son coefficient de prix. Une lecture de cache compte 0,1 au plus, l'entrée au plein tarif 1, une écriture de cache 1,25 ou 2, la sortie 5. Tu obtiens un **coût pondéré** (*weighted cost*), exprimé en tokens d'entrée.

::: example L'assistant de rendez-vous d'un hôpital
Une requête contient trois blocs. Sur ce modèle, lire le cache coûte 0,1 fois le prix d'entrée.

| Bloc | Tokens | Coefficient | Coût pondéré |
|---|---|---|---|
| Définitions des outils, lues depuis le cache | 24 000 | 0,1 | 2 400 |
| Dossier du patient, différent à chaque requête | 6 000 | 1 | **6 000** |
| Réponse | 800 | 5 | 4 000 |

- **Retirer la moitié des outils** économise 1 200 sur un coût total de 12 400, soit 10 %.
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

Le classement s'inverse si le cache n'est plus lu : les outils reviennent au coefficient 1 et pèsent 24 000.

### Savoir qui dépense

L'**attribution** (*cost attribution*) répond à la question « qui dépense ». Utilise deux sources ensemble :

| Source | Ce qu'elle donne | Sa limite |
|---|---|---|
| Tes traces, avec `usage` et tes étiquettes : tenant (l'entreprise cliente), fonction, étape, version de prompt | Coût par tâche, par tenant ou par étape, tout de suite | Tes prix doivent rester à jour |
| Usage and Cost Analytics API (`/v1/organizations/analytics/usage` et `/cost`), en bêta | Tokens et dollars de l'organisation, groupés par exemple par modèle, workspace, clé d'API ou type de token | Elle ignore tes étiquettes, arrive avec des heures de retard (jusqu'à 24) et demande un accès d'administration |

Tes traces servent à piloter. L'API d'Anthropic sert à **réconcilier** (*reconcile*), c'est-à-dire à comparer tes chiffres aux siens. Si tes traces annoncent 80 000 $ et l'API 110 000 $, il manque des appels dans tes traces, ou un de tes prix est faux. Donne à chaque projet sa clé d'API ou son workspace (un espace séparé dans ton organisation Claude), pour savoir d'où vient l'écart. Le trafic passé par Bedrock ou par Google Cloud géré par Google se lit dans la facture de ce cloud.

```python
from opentelemetry import trace

def cout(r, batch=False):
    """r = réponse de l'API, PRIX = tes prix par million de tokens, par modèle."""
    total = 0
    for i in getattr(r.usage, "iterations", None) or [r.usage]:
        p = PRIX[getattr(i, "model", None) or r.model]  # conseiller, fallback
        cc = getattr(i, "cache_creation", None)
        w5 = cc.ephemeral_5m_input_tokens if cc else 0
        w1h = cc.ephemeral_1h_input_tokens if cc else 0
        lu = getattr(i, "cache_read_input_tokens", 0) or 0
        total += (i.input_tokens * p["in"]              # hors cache seulement
                  + w5 * p["in"] * 1.25 + w1h * p["in"] * 2
                  + lu * p["read"]
                  + i.output_tokens * p["out"]) / 1e6   # thinking inclus
    return total * (0.5 if batch else 1)

trace.get_current_span().set_attributes({
    "tenant": tenant, "feature": feature, "etape": etape,
    "prompt_version": VERSION, "modele": r.model, "cost_usd": cout(r)})
```

La liste `iterations` a une ligne par passage de modèle, y compris la compaction, un conseiller (*advisor*, un modèle plus fort consulté en route) ou un modèle de fallback (de secours). Chaque ligne se paie au prix de son modèle. Ce code suppose le tarif standard : ajoute les cas que tu utilises, comme le fast mode (`usage.speed`), la recherche web (`usage.server_tool_use`) ou les longs prompts de Haiku 5.5.

## Les leviers, dans l'ordre

Un levier gratuit passe en premier, car il ne touche pas à la qualité. Un compromis (*trade-off*) demande une eval avant et après.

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

**1. Prompt caching.** Dans une boucle d'agent, c'est le plus souvent le plus gros levier. La méthode est dans [le module dédié](#/m/prompt-caching).

**2. Tokens inutiles.** Retire par exemple les résultats d'outils trop longs, les définitions d'outils qui ne servent pas, ou des consignes écrites pour un ancien modèle, comme « vérifie deux fois ». Côté sortie, décris la forme attendue. Dans un test d'Anthropic, un mémo en six sections a coûté près de trois fois plus qu'une réponse d'une ligne, sans être plus juste. Deux appels entiers peuvent aussi être inutiles :

- **Le LLM-as-judge sur chaque réponse.** Il faut tout noter si la note peut bloquer la réponse. Pour suivre un taux chaque semaine, un échantillon de 1 000 réponses tirées au hasard suffit en général. Si 950 sont justes, la marge d'erreur est d'environ 1,4 point (à 95 % de confiance), que le trafic soit de 100 000 ou de 1 million. Ne l'arrête pas quand le score est stable : tu ne verrais plus la prochaine baisse.
- **La question fréquente à réponse unique**, comme les horaires. Sers une réponse validée depuis ta propre base, sans appeler Claude (*response caching*). Le prompt caching, lui, n'évite que la relecture du prompt : Claude écrit quand même une nouvelle réponse. Range chaque réponse par langue, tenant et version des sources, avec une date d'expiration et rien de personnel.

**3. Batch.** Tu envoies un lot de requêtes, et les réponses arrivent plus tard (*Message Batches API*). En échange, le prix de tous les tokens est divisé par deux, cache compris.

**4. Effort et budgets.** Baisse l'effort sur le **même** modèle avant de changer de modèle. Teste deux ou trois niveaux, chacun dans ses propres sessions : changer d'effort en cours de route peut faire perdre le cache et fausser la comparaison. Un **task budget** (en bêta) annonce à Claude combien de tokens il a pour toute une boucle d'agent, et il s'y adapte.

**5. Modèle.** Ce levier vient en dernier, car il modifie ce que l'agent est capable de réussir. Une exception : si ton modèle a une version plus récente, teste-la avant même l'effort. Dans les tests de code d'Anthropic, la plupart de ces mises à jour coûtent moins par tâche réussie.

::: trap `max_tokens` n'est pas un levier de coût
`max_tokens` fixe la longueur maximale d'une réponse, mais Claude ne voit pas cette limite. Trop basse, elle coupe la réponse au milieu. Tu paies les tokens écrits, tu jettes le résultat, et une nouvelle tentative au même plafond échoue le plus souvent aussi. Pour dépenser moins, change la forme demandée ou l'effort. Garde `max_tokens` comme garde-fou (*guardrail*), avec de la marge pour le thinking.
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
| Boucle avec tes outils | Non : renvoyer le résultat d'un outil demande une nouvelle requête, donc un nouveau lot. Les server tools, eux, fonctionnent | Oui |
| Lecture de cache | Cumulable avec la remise, mais sans garantie, car les requêtes partent ensemble : de 30 à 98 % de lectures selon le trafic | Fiable quand les requêtes se suivent |

- **Le délai n'est pas une promesse.** Au bout de 24 heures, une requête non traitée **expire**. Tant que le lot tourne, aucun résultat n'est lisible. Un rapport dû à 7 heures peut quand même partir en batch la veille à 18 heures. Si le lot n'est pas fini à 5 heures, annule-le, attends son état `ended`, lis les résultats prêts, puis relance le reste en temps réel.
- **Ce qu'il exclut.** Le batch ne marche ni avec le fast mode, ni avec les outils asynchrones, ni avec les sessions Managed Agents. Il exclut aussi la zero data retention (aucune donnée conservée), car l'API garde les résultats jusqu'à 29 jours.
- **Où il existe.** Sur l'API Claude et sur les offres AWS et Google Cloud gérées par Anthropic, pas sur Microsoft Foundry. Bedrock et Google Cloud géré par Google ont leur propre offre batch.

**Le coût caché, c'est la double chaîne.** À côté du temps réel, le batch demande un second code à maintenir et à surveiller. Ce code dépose le lot, suit son état, rattache chaque résultat à sa demande par `custom_id` (l'ordre n'est pas garanti) et relance au plein tarif ce qui a expiré. Compare l'économie du mois à ce travail :

- 3 000 résumés à 0,02 $ coûtent 60 $ par mois. Le batch économise 30 $, moins qu'une heure de maintenance : garde seulement le temps réel.
- 600 000 résumés coûtent 12 000 $. Le batch économise 6 000 $, et la seconde chaîne se justifie.

Le batch sert aussi à gagner du débit : voir [le débit et la capacité](#/m/debit-capacite).

## Routing et cascades

Un **routeur** (*router*) choisit le modèle **avant** l'appel, d'après la demande. Une **cascade** (*model cascade*) essaie le petit modèle, **vérifie** sa réponse, puis passe au grand si la vérification échoue.

```flow
title: Le routeur décide avant l'appel, la cascade décide après
caption: Le grand modèle est plus capable et plus cher. Le routeur n'envoie la demande qu'à un modèle, la cascade peut en payer deux.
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

Dans le calcul d'une cascade, `c` est le prix du petit modèle par demande, `v` celui de la vérification et `C` celui du grand modèle. `e` est le taux d'escalade (*escalation rate*), la part des demandes renvoyées au grand modèle :

```text
coût moyen = c + v + e × C
rentable si   e < 1 − (c + v) / C
```

Avec c = 0,03 $, v = 0,01 $ et C = 0,20 $, le seuil est à 1 − (0,03 + 0,01) / 0,20 = 80 % d'escalades.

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

**Une cascade perd** surtout dans quatre situations :

- **La vérification n'est pas fiable.** Si elle laisse passer les erreurs, tu livres des réponses fausses. Si elle rejette du bon travail, tu paies deux fois. Des tests qui passent ou un total juste valent mieux que l'avis du petit modèle sur lui-même.
- **Il y a trop d'escalades.** Au-delà du seuil, les deux modèles ensemble coûtent plus que le grand seul.
- **Le délai est serré.** Les demandes escaladées attendent les deux appels. Le délai médian peut baisser, mais les délais les plus longs s'allongent.
- **Le modèle change en pleine conversation.** Chaque modèle a son propre cache, donc le nouveau repaie tout l'historique sans la remise du cache. Garde le même modèle par conversation, ou confie la sous-tâche à un subagent.

### Appliquer le seuil type par type

Un taux d'escalade global cache les extrêmes. Calcule-le **par type de demande**. Sous le seuil, garde la cascade. Au-dessus, envoie ce type directement au grand modèle. C'est un montage hybride (*hybrid routing*).

::: example Le service client d'un transporteur
Les prix sont ceux du calcul précédent, donc le seuil est à 80 %. Le taux d'escalade global est de 44 %, et la cascade paraît saine.

| Type | Part | Escalades | Coût en cascade | Décision |
|---|---|---|---|---|
| Suivi de colis | 60 % | 10 % | 0,04 + 0,10 × 0,20 = 0,06 $ | Garder la cascade |
| Litige douanier | 40 % | 95 % | 0,04 + 0,95 × 0,20 = 0,23 $ | Passer directement au grand modèle, 0,20 $ |

La cascade partout coûte 0,6 × 0,06 + 0,4 × 0,23 = **0,128 $** par demande. Le montage hybride coûte 0,6 × 0,06 + 0,4 × 0,20 = **0,116 $**, soit 9 % de moins, et les litiges n'attendent plus un premier essai presque toujours perdu.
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

Ce montage demande un type **connu avant l'appel**. Sinon, un petit appel doit deviner le type (un classifier), et son prix s'ajoute au calcul.

### Deux variantes

- **Un seul modèle, deux efforts.** Tu passes tout à effort `low`, puis tu rejoues seulement les échecs à un effort plus haut. Anthropic l'a mesuré sur du code avec Opus 5.5 : ce montage coûte un peu plus de la moitié de l'effort haut partout, pour un taux de réussite au moins égal. Il faut un signal d'échec fiable, comme des tests, et accepter un délai double sur les échecs.
- **Deux modèles qui coopèrent.** Un modèle léger fait le travail et consulte un conseiller plus fort. Ou bien un orchestrateur fort délègue le gros du volume à des modèles légers.

Compare toujours ces montages au modèle fort seul, à effort réduit : c'est souvent lui qui gagne.

## Budgets par tenant

Un **tenant**, une entreprise cliente de ta plateforme, lance un script en boucle vendredi soir. Lundi, il a consommé le budget mensuel de tout le monde. L'alerte est partie samedi à 2 heures, sans que personne la lise.

| Mécanisme | Portée | Bloque vraiment ? |
|---|---|---|
| Tableau de bord, alerte | Tout ce que tu mesures | Non |
| Task budget (bêta) | Une boucle d'agent | Non : le modèle voit le budget et s'y adapte |
| `max_tokens` | Une réponse | Oui, en coupant la réponse |
| Plafond de tours dans ton harness | Une tâche | Oui |
| Budget de session Managed Agents | Une session | Oui : la session se met en pause, une fois finies les requêtes en cours |
| Limite de dépense d'un workspace | Tout le workspace | Oui, pour tout le monde à la fois. Un batch peut la dépasser un peu |
| Contrôle dans ta gateway, le serveur par où passent tous tes appels | Un tenant, une fonction | **Oui, sans gêner les autres tenants** |

Quand les tenants partagent un workspace, le plafond strict (*hard cap*) par tenant se construit chez toi. Il ressemble à un admission controller de Kubernetes : la requête est acceptée ou refusée avant d'être exécutée. Il s'appuie sur un compteur **atomique**, par exemple dans Redis, qui vérifie le solde et retire le montant en une seule opération.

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
note g "si refus : erreur claire, sans appel" danger
g -> c "si accord : appel avec max_tokens"
c --> g "réponse et tokens réels"
g -> b "remplace par le coût réel"
```

Trois détails font la différence :

- **Réserve avant, corrige après.** Estime l'entrée avec `count_tokens`, au prix d'une écriture de cache, et prends `max_tokens` pour la sortie. Ajoute une marge si tu utilises des server tools : leurs résultats entrent dans le contexte pendant l'appel. Sans réserve, 50 requêtes simultanées voient toutes le même solde et passent toutes.
- **Prévois la suite d'un refus**. À 80 % du budget, préviens, et bascule si possible sur un mode réduit (modèle plus léger, batch). À 100 %, renvoie une erreur explicite, sans appeler Claude.
- **Garde la limite de dépense de la plateforme en dernier filet**, et reconnais ses deux erreurs. Sur l'API Messages, le plafond mensuel de ton palier renvoie une erreur 429 avec le code `enforced_spend_limit_reached`, sans l'en-tête `retry-after` qui dit combien de temps attendre. Une limite que tu as fixée toi-même, sur l'organisation ou un workspace, renvoie en général une erreur 400. Dans les deux cas, réessayer ne sert à rien avant que la limite soit relevée ou le mois terminé. Un [rate limit](#/m/fiabilite), lui, se lève après une attente.

::: note Un workspace par tenant ?
C'est tentant, car les limites et les rapports sont séparés sans écrire de code. Mais sur l'API Claude, chaque workspace a son propre cache. Avec mille tenants dans mille workspaces, le maximum par défaut, tu paies au moins mille écritures du même préfixe. Et chacun le réécrit s'il revient après l'expiration du cache. Réserve cette séparation aux tenants dont l'isolation l'exige, et compte la dépense des autres dans ta gateway.
:::

::: case La cascade plus chère que le grand modèle
**Situation.** Un cabinet d'avocats analyse 30 000 contrats par mois. Le grand modèle coûte 0,20 $ par contrat, avec 96 % d'analyses acceptées. Pour payer moins, l'équipe a monté une cascade : un petit modèle à 0,04 $, un LLM-as-judge à 0,05 $, et le grand modèle si le juge rejette l'analyse. Le taux d'escalade est de 78 %. Les juristes lisent les analyses dans les deux jours.

**Ce que dit le calcul.** 0,04 + 0,05 + 0,78 × 0,20 = **0,246 $**, soit 23 % de plus que le grand modèle seul. Le seuil était de 1 − (0,04 + 0,05) / 0,20 = 55 %.

**Ce qu'on observe.** 40 % des contrats sont des formulaires standards, connus dès le dépôt. Sur eux, le petit modèle a raison 96 fois sur 100, mais le juge rejette six bonnes analyses sur dix.

**Décision.**
1. **Batch d'abord.** Le grand modèle passe de 0,20 à 0,10 $, à qualité égale.
2. **Un routeur au lieu de la cascade.** Le type est connu. Les formulaires vont au petit modèle dès leur dépôt, et du code vérifie les champs obligatoires. Les autres vont au grand modèle.
3. **Vérifier avec l'eval** que les formulaires restent à 96 %, puis suivre le coût par analyse acceptée.

Le coût moyen tombe à 0,4 × 0,04 + 0,6 × 0,10 = **0,076 $** par contrat, soit 2 280 $ par mois au lieu de 7 380 $.

**Ce qu'on n'a pas fait.** Tout confier au petit modèle aurait fait chuter la qualité sur les contrats complexes. Rendre le juge moins sévère sans le [calibrer](#/m/juge-llm) aurait laissé passer des erreurs.
:::

## Pièges d'examen

- **« Prendre le modèle au prix par token le plus bas »** oublie le taux de réussite. Cherche le coût par tâche réussie.
- **« Relancer la requête »** ne sert à rien sur une erreur 429 de plafond de dépense. Lis le code d'erreur.
- **« Changer de modèle »** est un mauvais premier geste si l'énoncé montre un cache qui n'est jamais relu, ou un traitement de nuit payé au tarif du temps réel.
- **« Passer en batch »** ne convient ni à une boucle d'agent avec outils, ni à un parcours où un utilisateur attend.
- **« Mettre une alerte »** ou **« fixer un task budget »** ne suffit pas quand l'énoncé demande d'**empêcher** un dépassement.
- **« Couper un tenant d'après la Usage and Cost Analytics API »** ne marche pas : ses chiffres arrivent trop tard.
- **« Économiser 30 % »** en passant sous le plancher de qualité est une mauvaise réponse.

## Fiche de révision

| À savoir | Valeur ou règle |
|---|---|
| Le chiffre à suivre | Coût par tâche réussie |
| Cinq compteurs | Entrée hors cache, écriture de cache (5 minutes ou 1 heure), lecture de cache, sortie |
| Thinking | Il est facturé en sortie, puis en entrée s'il reste dans l'historique |
| Batch | Moitié prix, en 24 heures au maximum, sans boucle avec tes outils. Il se cumule avec le cache, sans garantie de lecture. Il ajoute une seconde chaîne à maintenir |
| Ordre des leviers | Active le cache, retire les tokens inutiles, passe en batch. Puis, avec une eval : effort et budgets, et le modèle en dernier |
| Quoi réduire | L'étape qui pèse le plus en dollars (ou en secondes), pas la plus appelée. Le bloc au plus grand coût pondéré (tokens × prix), pas le plus long |
| Routeur ou cascade | Le routeur choisit le modèle avant l'appel, sur un signal connu. La cascade essaie le petit, puis passe au grand si une vérification fiable le rejette |
| Seuil de la cascade | Elle est rentable si la part renvoyée au grand modèle reste sous 1 − (petit modèle + vérification) / grand modèle, en prix |
| Prévision | Volume × coût moyen, au mois de pointe si le plafond est mensuel. Volume maximal = plafond / coût par tâche |
| Piloter ou réconcilier | Suis la dépense avec tes traces. Vérifie-la avec la Usage and Cost Analytics API d'Anthropic |
| Budget strict par client | Avant l'appel, ta gateway vérifie le solde et réserve le montant, en une seule opération (atomique) |

**Le réflexe** : mesure où part l'argent, applique les leviers gratuits, puis juge chaque compromis avec une eval.
