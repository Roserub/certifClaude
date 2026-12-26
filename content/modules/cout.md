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
- Une requête a cinq compteurs de tokens : entrée non cachée, écriture 5 minutes, écriture 1 heure, lecture de cache, sortie. Le **thinking est facturé en sortie**.
- Mesure d'abord **où** va l'argent. Le levier utile dépend de la forme de la dépense.
- Applique les leviers **gratuits** en premier (cache, tokens inutiles, batch), puis les **compromis** (effort, budgets, modèle), avec un eval.
- Un budget affiché dans un tableau de bord ne bloque rien. Un plafond strict se vérifie **avant** l'appel, dans ton code ou ta gateway.

## Le coût par tâche réussie

Deux configurations traitent des tickets. La première coûte 0,04 $ par essai et réussit 55 % du temps. La seconde coûte 0,09 $ et réussit 95 %. Au token, la première gagne. Mais chaque échec part chez un humain, à 3 $ la reprise.

```stack
title: L'échec coûte plus cher que les tokens
caption: Coût moyen par ticket traité. À gauche, la tranche fine est l'appel au modèle : 0,04 $ puis 0,09 $.
row "Configuration 1 : 0,04 $ + 45 % d'échecs × 3 $ = 1,39 $"
seg "" 4 claude
seg "Reprise humaine" 135 danger "1,35 $"
row "Configuration 2 : 0,09 $ + 5 % d'échecs × 3 $ = 0,24 $"
seg "" 9 claude
seg "Reprise" 15 danger "0,15 $"
seg "économisé" 115 plain "1,15 $"
```

Le raisonnement tient même sans humain : une tâche ratée paie ses tokens, puis ceux de la nouvelle tentative. Toute comparaison de coût sans taux de réussite à côté est incomplète.

## La formule complète

Pour une requête, avec `P_in` et `P_out` les prix du modèle :

```text
coût = ( entrée non cachée × 1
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

Le facteur `r` dépend du modèle, de 0,025 à 0,1. Un seuil peut aussi changer le prix de base : sur Haiku 5.5, une requête dont le prompt dépasse 100 000 tokens, cache compris, coûte cinq fois plus par token. Ces coefficients sont ceux de décembre 2026 : l'examen teste la structure, pas les valeurs. Retiens que la sortie coûte **cinq fois** l'entrée sur la gamme actuelle, et que la lecture de cache est presque gratuite.

Pour passer à la flotte :

```text
coût par tâche         = somme de toutes ses requêtes
                         (tours, sous-agents, compaction, juge, retries)
coût par tâche réussie = coût par tâche / taux de réussite
coût mensuel           = tâches par mois × coût par tâche
```

La première formule suppose qu'une tâche ratée est rejouée. Si elle part ailleurs, ajoute le coût de cette sortie, comme dans le tableau du début.

::: example Un agent de support, compté de bout en bout
Une tâche fait 8 requêtes. Le préfixe stable pèse 12 000 tokens, chaque tour ajoute 2 000 tokens d'historique et produit 600 tokens de sortie, dont 400 de thinking. Une tâche sur deux fait une recherche web à 0,01 $. Prix : 4 $ et 20 $ par million de tokens, lecture à 0,05. Le trafic est assez dense pour que le préfixe stable soit déjà en cache quand la tâche commence.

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
caption: Coût d'une tâche, même échelle. Le liseré vert regroupe les lectures de cache et la recherche web (0,035 $).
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
seg "économisé" 730 plain "0,73 $"
```

Change le modèle, les volumes, le taux de cache (la part de l'entrée lue depuis le cache) et le batch, puis observe quel poste domine à chaque fois.

::: lab cost
:::

### Prévoir sans se tromper

- **Utilise des percentiles.** La moyenne cache la queue. Sur une série publiée de 20 problèmes de recherche, deux portaient 43 % de la dépense. Prévois avec la distribution réelle : p50, p95 et part des 10 % les plus lourds.
- **Compte les tokens avec le bon modèle.** Les modèles depuis la génération 4.7 utilisent un tokenizer qui produit environ 30 % de tokens de plus pour le même texte. Refais le compte avec `count_tokens` avant de comparer deux générations.
- **Ajoute ce qu'on oublie.** Le juge automatique, les evals en CI, les retries, les sous-agents, la compaction, qui apparaît dans `usage.iterations` et pas dans les compteurs du haut.
- **Fais un scénario dégradé.** Que devient la facture si le taux de cache tombe à zéro pendant une journée ? Si les sessions passent de 8 à 20 tours ?

## Trouver où se concentre la dépense

Le profil décide du levier. Sépare d'abord les **classes de trafic**, c'est-à-dire les usages qui n'ont ni la même forme ni la même urgence. Un chat interactif et un traitement de nuit appellent des réponses différentes, et leur moyenne ne décrit aucun des deux.

| Ce que montre le profil | Levier qui agit dessus | Levier qui n'y fera presque rien |
|---|---|---|
| Entrée non cachée élevée, préfixe commun | Prompt caching | Réduire l'effort |
| Écritures énormes alors que les requêtes sont rapprochées | Chercher ce qui casse le préfixe | Allonger la durée du cache |
| Résultats d'outils qui s'accumulent | Outils bornés, [gestion du contexte](#/m/contexte-memoire) | Raccourcir le system prompt |
| Sortie dominée par le thinking | Effort plus bas | Demander des réponses plus courtes |
| Sortie dominée par le texte | Forme de sortie imposée | Prompt caching |
| Trafic que personne n'attend | Batch | Fast mode |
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

Les outils font 78 % des tokens et 19 % du coût. Le dossier est quatre fois plus petit et coûte deux fois et demie plus.

- **Retirer la moitié des outils** économise 1 200 sur 12 400, soit 10 %.
- **N'envoyer que la moitié utile du dossier** économise 3 000, soit 24 %.
:::

```stack
title: Le plus gros bloc de la requête est le moins cher des trois
caption: La même requête, mesurée deux fois. Chaque barre représente 100 %. Dans la première, le petit segment de droite est la réponse, 3 %.
row "En tokens : 30 800"
seg "Outils en cache" 78 ok "78 %"
seg "Dossier" 19 danger "19 %"
seg "" 3 claude
row "En coût pondéré : 12 400"
seg "Outils en cache" 19.4 ok "19 %"
seg "Dossier" 48.4 danger "48 %"
seg "Réponse" 32.2 claude "32 %"
```

Le classement s'inverse si le cache casse : les outils reviennent au coefficient 1 et pèsent 24 000. Refais donc le calcul avec les compteurs réels de `usage`, pas avec la taille des fichiers.

### Savoir qui dépense

L'**attribution** répond à « qui dépense ». Deux sources, à utiliser ensemble :

| Source | Ce qu'elle donne | Sa limite |
|---|---|---|
| Tes traces, avec `usage` et tes étiquettes (tenant, fonction, version de prompt) | Coût par tâche, par tenant, par fonction, à la seconde | Tes prix doivent rester à jour |
| Usage and Cost Analytics API (`/v1/organizations/analytics/usage` et `/cost`) | Tokens et dollars de l'organisation, groupés par modèle, workspace, clé d'API, niveau de service | Ne connaît ni tes tâches ni tes tenants, arrive avec des heures de retard, demande un accès d'administration |

La première sert à piloter, la seconde à **réconcilier** : si tes traces annoncent 80 000 $ et l'API 110 000 $, il manque des appels dans ta télémétrie. Des clés ou des workspaces séparés par projet rendent la seconde lisible. Le trafic passé par Bedrock ou Vertex AI se lit dans la facturation du cloud concerné.

```python
def cout(u, p, batch=False):
    """u = response.usage, p = prix par million, lus dans ta configuration."""
    cc = u.cache_creation
    w5 = cc.ephemeral_5m_input_tokens if cc else 0
    w1h = cc.ephemeral_1h_input_tokens if cc else 0
    total = (u.input_tokens * p["in"]                  # partie NON cachée seulement
             + w5 * p["in"] * 1.25 + w1h * p["in"] * 2
             + (u.cache_read_input_tokens or 0) * p["read"]
             + u.output_tokens * p["out"]) / 1e6       # thinking inclus
    return total * (0.5 if batch else 1)

trace.set_attributes({"tenant": tenant, "feature": feature,
                      "prompt_version": VERSION, "cost_usd": cout(r.usage, PRIX[modele])})
```

## Les leviers, dans l'ordre

L'ordre compte. Un levier gratuit ne touche pas à la qualité, donc il se justifie vite. Un compromis échange de l'argent contre de l'intelligence, donc il demande un eval avant et après.

```flow
title: D'abord ce qui ne touche pas à la qualité, ensuite ce qui l'échange
caption: En vert, les leviers gratuits. En rose, les compromis, chacun jugé par un eval avant et après.
dir: TB
node m "Profil mesuré\npar classe de trafic" data
node g1 "1. Prompt caching" ok
node g2 "2. Tokens inutiles\nen entrée et en sortie" ok
node g3 "3. Batch\nsi personne n'attend" ok
node t1 "4. Effort et budgets\nsur le même modèle" claude
node t2 "5. Modèle\nen changer, ou en combiner" claude
node v "Sous le plancher ?\nannuler ce levier" code
m -> g1
m -> g2
m -> g3
g1 -> t1
g2 -> t1
g3 -> t1
t1 -> t2 "s'il reste un écart"
t1 --> v "eval"
t2 --> v "eval"
```

**1. Prompt caching.** Le plus gros levier dans presque toutes les boucles d'agent. La méthode est dans [le module dédié](#/m/prompt-caching).

**2. Tokens inutiles.** Outils bavards, documents collés que personne ne consulte, schémas de 200 outils, consignes d'un ancien modèle comme « vérifie deux fois ». Côté sortie, décris la forme attendue : une réponse d'une ligne et un mémo en six sections peuvent avoir la même justesse et un rapport de coût de un à trois.

**Le juge aussi se paie.** Un juge qui note chaque réponse peut coûter plus cher que la génération. Demande à quoi sert la note. Si elle bloque la réponse, il faut tout noter. Si elle alimente un taux hebdomadaire, un échantillon tiré au hasard suffit : avec 1 000 réponses notées à 95 %, la marge est d'environ 1,4 point, que le trafic soit de 10 000 ou de 1 million. Arrêter le juge parce que le score est stable revient à couper l'alarme quand tout va bien.

**Réponse stockée.** Pour une question fréquente dont la réponse est la même pour tous, comme les horaires, sers une réponse validée depuis ta propre base et n'appelle pas Claude. C'est différent du prompt caching, qui relance toujours une génération. Trois conditions : la clé contient la langue, le tenant et la version des sources, la réponse expire, et rien de personnel n'y entre.

**3. Batch.** Moitié prix sur tous les tokens, cache compris.

**4. Effort et budgets.** Baisse l'effort sur le **même** modèle avant de changer de modèle. Teste deux ou trois niveaux dans des sessions séparées.

**5. Modèle.** En dernier, car changer de modèle déplace le plafond d'intelligence. Une seule exception passe avant l'effort : si ton modèle a une version plus récente, teste-la d'abord. Dans les tests de code d'Anthropic, la plupart de ces mises à jour coûtent moins par tâche réussie.

::: trap `max_tokens` n'est pas un levier de coût
Claude ne voit pas `max_tokens`. Une limite basse coupe la réponse au milieu. Tu paies les tokens écrits, tu jettes le résultat, et la nouvelle tentative au même plafond échoue pareil. Pour dépenser moins, change la forme demandée ou l'effort. Garde `max_tokens` comme disjoncteur, avec de la marge pour le thinking.
:::

### Batch ou temps réel

```matrix
title: Batch seulement si personne n'attend et qu'une requête suffit
x "Quelqu'un attend le résultat" "non" "oui"
y "Plusieurs allers-retours avec des outils" "non" "oui"
tl "Précharger, puis batch" "Lire les données avant et tout mettre dans une requête. Sinon, agent en tâche de fond" data
tr "Temps réel" "Boucle d'agent : le cache est le premier levier" claude
bl "Batch" "Evals, rattrapage, classification de nuit : moitié prix" ok
br "Temps réel" "Une requête courte, avec le préfixe en cache" claude
```

| | Batch API | Temps réel |
|---|---|---|
| Prix | 50 % sur tous les tokens | Plein tarif |
| Délai | Souvent moins d'une heure, 24 heures au maximum avant expiration | Immédiat |
| Boucle avec tes outils | Non : ton résultat demanderait une nouvelle requête. Les outils serveur, eux, fonctionnent | Oui |
| Lecture de cache | Au mieux, car les requêtes partent ensemble | Fiable en séquence |
| Bon pour | Evals, rattrapage, classification de nuit, enrichissement | Tout ce qu'un utilisateur attend |

La fenêtre de 24 heures est une **expiration**, sans garantie de résultat. Un rapport dû à 7 heures peut partir en batch à 18 heures, à condition de prévoir un rattrapage en temps réel pour les requêtes non finies à 5 heures. Le batch ne se combine pas avec le fast mode ni avec les sessions Managed Agents. Son usage comme outil de débit est dans [le débit et la capacité](#/m/debit-capacite).

## Routage et cascades

Un **routeur** choisit le modèle **avant** l'appel, d'après la demande. Une **cascade** (model cascade) essaie le petit modèle, **vérifie**, puis passe au grand si la vérification échoue.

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

Le calcul d'une cascade, avec `c` le petit modèle, `v` la vérification, `C` le grand et `e` le taux d'escalade :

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

- **Pas de signal d'échec fiable.** Si la vérification laisse passer les erreurs, tu économises en livrant du faux. Si elle rejette du bon travail, tu paies deux fois. Des tests qui passent ou un total qui tombe juste valent mieux que l'avis du petit modèle sur lui-même.
- **Trop d'escalades.** Au-delà du seuil, tu paies les deux modèles.
- **Latence serrée.** Les demandes escaladées attendent les deux appels. Le p50 s'améliore, le p99 se dégrade.
- **Bascule en pleine conversation.** Le cache appartient à un modèle. Choisis le modèle par conversation, ou confie la sous-tâche à un sous-agent.

### Appliquer le seuil type par type

Un taux d'escalade global est une moyenne, et une moyenne cache les extrêmes. Calcule le taux **par type de demande**, puis compare chaque type au seuil. Sous le seuil, la cascade reste. Au-dessus, le type va droit au grand modèle.

::: example Le service client d'un transporteur
Mêmes prix que plus haut : petit modèle et vérification à 0,04 $, grand modèle à 0,20 $, seuil à 80 %. Le taux d'escalade global est de 44 %, donc la cascade paraît saine.

| Type | Part | Escalades | Coût en cascade | Décision |
|---|---|---|---|---|
| Suivi de colis | 60 % | 10 % | 0,04 + 0,10 × 0,20 = 0,06 $ | Garder la cascade |
| Litige douanier | 40 % | 95 % | 0,04 + 0,95 × 0,20 = 0,23 $ | Droit au grand modèle, 0,20 $ |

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

La première garde un seul modèle : tout passer à effort `low`, puis rejouer les seuls échecs à effort plus haut. Dans les mesures d'Anthropic sur du code, cela a coûté un peu plus de la moitié du prix de l'effort haut partout, pour le même taux de réussite. La seconde associe deux modèles : un exécutant qui consulte un conseiller plus fort (**advisor**), ou un orchestrateur qui délègue le volume. Compare toujours ces montages au modèle fort seul à effort réduit, qui gagne souvent.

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

Le plafond strict par tenant est chez toi. Il ressemble à un admission controller : la requête est acceptée ou refusée avant d'être exécutée.

```seq
title: La réserve est prise avant l'appel, le réel la remplace après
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

- **Réserve avant, régularise après.** Estime l'entrée avec `count_tokens` et prends `max_tokens` pour la sortie. Vérifier le solde sans réserver laisse passer 50 requêtes simultanées qui voient toutes le même reste.
- **Prévois la suite d'un refus.** À 80 % du budget, préviens. À 100 %, bascule sur un mode réduit (modèle plus léger, batch) ou renvoie une erreur explicite. Le comportement se décide avec le métier, avant l'incident.
- **Garde la limite de dépense de la plateforme en dernier filet**, et reconnais ses deux erreurs. Le plafond mensuel lié à ton palier d'usage renvoie une 429 avec le code `enforced_spend_limit_reached`, sans en-tête `retry-after`. Une limite que tu as fixée toi-même, sur l'organisation ou un workspace, renvoie une 400, sauf sur le workspace Claude Code, où elle peut renvoyer une 429. Dans les deux cas, une nouvelle tentative échoue aussi, contrairement à un [rate limit](#/m/fiabilite).

::: note Un workspace par tenant ?
C'est tentant : limites et rapports séparés sans code. Mais sur l'API Claude, le cache est isolé par workspace. Mille tenants dans mille workspaces, ce sont mille écritures du même préfixe. Réserve cette séparation aux tenants qui l'exigent pour leur isolation, et attribue les autres dans ta gateway.
:::

::: case La cascade plus chère que le grand modèle
**Situation.** Un cabinet analyse 30 000 contrats par mois. Le grand modèle coûte 0,20 $ par contrat, avec 96 % d'analyses acceptées. Pour réduire la facture, l'équipe a monté une cascade : petit modèle à 0,04 $, juge LLM à 0,05 $, escalade si le juge doute. Le taux d'escalade est de 78 %. Les juristes lisent les analyses dans les deux jours.

**Ce que dit le calcul.** 0,04 + 0,05 + 0,78 × 0,20 = **0,246 $**, soit 23 % de plus que le grand modèle seul. Le seuil était de 55 % d'escalades : 1 − 0,09 / 0,20.

**Ce qu'on observe.** 40 % des contrats sont des formulaires standards, connus dès le dépôt. Sur eux, le petit modèle a raison 96 fois sur 100, mais le juge rejette six bonnes analyses sur dix.

**Décision.**
1. **Batch d'abord.** Personne n'attend la réponse à la minute. Le grand modèle passe de 0,20 à 0,10 $, sans toucher à la qualité.
2. **Router au lieu de cascader.** Le type est connu : les formulaires vont au petit modèle, avec un contrôle en code des champs obligatoires. Les autres vont au grand modèle.
3. **Vérifier sur l'eval** que les formulaires restent à 96 %, puis suivre le coût par analyse acceptée.

Le coût moyen tombe à 0,4 × 0,04 + 0,6 × 0,10 = **0,076 $** par contrat, soit 2 280 $ par mois au lieu de 7 380 $.

**Ce qu'on n'a pas fait.** Tout confier au petit modèle aurait divisé le coût par cinq et fait chuter la qualité sur les contrats complexes. Assouplir le juge sans le [calibrer](#/m/juge-llm) aurait baissé l'escalade en laissant passer des erreurs.
:::

## Pièges d'examen

- **« Prendre le modèle au prix par token le plus bas »** sans regarder le taux de réussite. Cherche le coût par tâche réussie.
- **« Baisser `max_tokens` »** pour économiser : tu paies des réponses coupées.
- **« Relancer la requête »** sur une 429 de plafond de dépense : lis le code d'erreur, elle ne passera pas avant le mois suivant.
- **« Changer de modèle »** en premier geste alors que l'énoncé montre un cache cassé ou un traitement de nuit en temps réel.
- **« Passer en batch »** une boucle d'agent avec outils, ou un parcours où un utilisateur attend.
- **« Mettre une alerte »** quand l'énoncé demande d'**empêcher** un dépassement.
- **« Task budget »** présenté comme plafond strict : le modèle s'y adapte, rien ne l'arrête.
- **« Le rapport de l'API en temps réel »** pour couper un tenant : il arrive trop tard. Il sert à réconcilier.
- Une optimisation qui économise 30 % et fait passer la qualité sous le plancher demandé est une mauvaise réponse, même si l'énoncé insiste sur le coût.

## Fiche de révision

| À savoir | Valeur ou règle |
|---|---|
| Unité | Coût par tâche réussie |
| Cinq compteurs | Entrée non cachée, écriture 5 min, écriture 1 h, lecture, sortie |
| Thinking | Facturé en sortie, puis en entrée s'il reste dans l'historique |
| Sortie | Environ cinq fois le prix de l'entrée |
| Batch | Moitié prix, 24 heures au maximum, pas de boucle avec tes outils ; se cumule avec le cache |
| Leviers gratuits | Cache, tokens inutiles, batch |
| Compromis | Effort, budgets, modèle, avec eval |
| Premier compromis | L'effort, avant le modèle. Si une version plus récente existe, la tester d'abord |
| Quel bloc réduire | Le plus grand coût pondéré (tokens × coefficient), pas le plus gros |
| Routeur | Décide avant, sur un signal connu |
| Cascade | Décide après, sur une vérification fiable |
| Seuil de la cascade | Taux d'escalade < 1 − (petit + vérification) / grand, calculé type par type |
| Montage hybride | Les types qui escaladent presque toujours vont droit au grand modèle |
| Prévision | Percentiles, queue, retries, juge, scénario sans cache |
| Attribution fine | Tes traces, avec `usage` et étiquettes |
| Réconciliation | Usage and Cost Analytics API |
| Budget strict | Réservation atomique avant l'appel, dans la gateway |
| Juge en production | Tout noter si la note bloque, un échantillon si elle mesure |
| Dernier filet | Limite de dépense du workspace ou de l'organisation ; ne pas réessayer |

**Le réflexe** : mesurer où part l'argent, prendre ce qui est gratuit, puis payer chaque compromis avec un eval.
