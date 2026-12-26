---
id: flotte-parallele
title: Lancer une flotte d'agents sur du code
summary: Découper une grosse tâche en unités qui ne se marchent pas dessus, les isoler, les intégrer dans le bon ordre et repérer les pannes de la flotte.
minutes: 45
objectives: [D8.1]
sources:
  - title: Run agents in parallel (Claude Code Docs)
    url: https://code.claude.com/docs/en/agents
  - title: Run parallel sessions with worktrees (Claude Code Docs)
    url: https://code.claude.com/docs/en/worktrees
  - title: Orchestrate subagents at scale with dynamic workflows (Claude Code Docs)
    url: https://code.claude.com/docs/en/workflows
  - title: Agent teams (Claude Code Docs)
    url: https://code.claude.com/docs/en/agent-teams
  - title: Agent view (Claude Code Docs)
    url: https://code.claude.com/docs/en/agent-view
---

## En une minute

- Une flotte accélère un travail **découpable, vérifiable et fusionnable**. S'il manque une des trois propriétés, elle ajoute surtout des conflits.
- Le découpage suit les **frontières de fichiers et de contrats** : un seul agent écrit un fichier donné, et l'interface partagée est fusionnée **avant** le fan-out.
- Un worktree isole les fichiers. Il n'isole ni les ports, ni la base de données, ni les identifiants.
- L'intégration est un travail à part entière : ordre des dépendances, file de merge, tests sur le résultat **combiné**.
- Le nombre d'agents utiles est fixé par l'étape la plus lente, presque toujours la CI ou la revue. Au-delà, tu fabriques une file d'attente.
- Une flotte se surveille comme un système distribué : travail en double, boucles, dérive de périmètre, agent bloqué, échec corrélé.

## Quand le fan-out vaut le coup

Une équipe doit remplacer un client HTTP maison par une bibliothèque standard dans 60 services d'un monorepo. Un seul agent y passerait la journée, et son contexte se remplirait des 12 premiers services avant d'attaquer le treizième. Soixante unités presque identiques, chacune avec ses tests, se prêtent très bien au **fan-out** : une tâche distribuée à plusieurs agents qui travaillent en même temps.

Prends maintenant une refonte du modèle de données au cœur de ce même monorepo. Chaque choix dépend du précédent, et tous les fichiers se touchent. Dix agents produiraient dix modèles incompatibles. Un seul agent, avec un bon plan, ira plus vite.

| Question à poser | Si oui | Si non |
|---|---|---|
| Les unités touchent-elles des fichiers différents ? | Fan-out possible | Séquentiel, ou extraire d'abord la partie commune |
| Chaque unité a-t-elle un test qui dit « fini » sans humain ? | L'agent peut boucler seul | Écrire le test d'abord |
| Une unité peut-elle être fusionnée seule sans casser `main` ? | Une PR par unité | Feature flag, ou couche de compatibilité avant le fan-out |
| Le résultat d'une unité change-t-il le plan des autres ? | Travailler par vagues, avec un point de contrôle | Tout lancer d'un coup |

::: key
Le parallélisme multiplie à coup sûr les tokens et les occasions de conflit. Il n'augmente la vitesse que si le travail est indépendant. Le coût est garanti, le gain dépend du découpage.
:::

## Découper par fichiers et par contrats

La règle de base tient en une phrase : **un fichier a un seul écrivain à un instant donné**. C'est le principe du *single writer* des systèmes distribués. Deux agents qui lisent le même fichier ne posent aucun problème. Deux agents qui l'écrivent produisent un conflit, ou pire, deux changements corrects séparément et faux ensemble.

Les frontières de fichiers ne suffisent pas. Si l'agent A écrit un endpoint et l'agent B son client, leurs fichiers sont disjoints, mais ils partagent un **contrat** : le nom des champs, les codes d'erreur, la pagination. Chacun devinera le sien. Il faut donc figer le contrat (schéma OpenAPI, fichier protobuf, types) et le fusionner avant de lancer les agents qui en dépendent. C'est la logique des *sync waves* d'Argo CD : une vague attend que la précédente soit saine.

```flow
title: Trois vagues : le contrat, les unités, puis les fichiers partagés
caption: Une vague part quand la précédente est fusionnée, pas quand elle est écrite.
dir: TB
node c "Vague 1 : le contrat\ntypes et schéma d'API" data
node a "Vague 2 : service A\nn'écrit que services/a" claude
node b "Vague 2 : service B\nn'écrit que services/b" claude
node d "Vague 2 : client web\nn'écrit que web" claude
node g "Vague 3 : fichiers partagés\nlockfile, registre, changelog" code
node t "Tests de bout en bout" ok
c -> a "fusionné"
c -> b "fusionné"
c -> d "fusionné"
a -> g "fusionnée"
b -> g "fusionnée"
d -> g "fusionnée"
g -> t
```

### Les fichiers chauds

Un **fichier chaud** est un fichier que toutes les unités veulent modifier. Il transforme un découpage propre en conflits en série.

| Fichier chaud | Parade |
|---|---|
| Lockfile | Interdit aux agents. Une seule étape d'intégration ajoute les dépendances et le régénère |
| Registre, index, table de routage | Un fichier par unité, découvert automatiquement ou assemblé au build |
| Migrations de base de données | Numéro attribué par l'orchestrateur, ou une seule unité propriétaire du schéma |
| Changelog | Un fragment par PR, assemblé à la release |
| Code généré, snapshots | Régénéré après le merge, jamais fusionné à la main |

### La fiche que reçoit chaque agent

Un sous-agent part d'un contexte neuf. Il reçoit en général le `CLAUDE.md`, mais il ne connaît ni la discussion ni le travail des autres agents. Donne-lui une fiche complète, versionnée dans le dépôt :

```yaml
id: billing-http-client
but: Remplacer LegacyHttp par StdClient dans services/billing
peut_ecrire: ["services/billing/**"]
interdit: ["pnpm-lock.yaml", "libs/contracts/**"]
depend_de: [contrat-std-client]
fini_quand:
  - "pnpm --filter billing test passe"
  - "aucune occurrence de LegacyHttp dans services/billing"
si_bloque: >
  Si le contrat ne suffit pas, arrête-toi et décris le manque.
  Ne modifie pas libs/contracts.
budget: { max_tours: 60 }
```

Les deux lignes les plus rentables sont `interdit` et `si_bloque`. Sans elles, un agent serviable « répare » le contrat partagé et casse les autres unités.

La fiche est une consigne, donc elle peut être oubliée. Double-la de deux contrôles imposés hors du modèle. Un hook `PreToolUse` refuse tout de suite une écriture hors périmètre. Un check de CI requis compare ensuite le diff final au périmètre **lu sur la branche de base** : il rattrape ce qui passe par le shell, comme un `sed -i`.

```bash
# Check requis : échoue si la PR sort de son périmètre
git show "origin/main:.fleet/$UNIT.regex" > /tmp/scope || exit 1
# --no-renames : un fichier déplacé compte aussi à son ancien emplacement
if git diff --no-renames --name-only origin/main...HEAD | grep -vE -f /tmp/scope; then
  echo "Fichiers hors périmètre pour $UNIT" >&2; exit 1
fi
```

## Isoler avec des worktrees

Un **worktree** git est un second dossier de travail, sur sa propre branche, qui partage l'historique du dépôt. Chaque agent a le sien, donc personne n'écrase les fichiers non commités d'un autre. Dans Claude Code, tu l'obtiens avec `claude --worktree <nom>` pour une session, `isolation: "worktree"` pour un sous-agent, et automatiquement pour une session en arrière-plan dès qu'elle veut éditer un fichier.

```flow
title: Un worktree sépare les fichiers, tout le reste est encore commun
caption: Comme deux pods sur un même nœud avec un hostPath commun : ce n'est pas une frontière de sécurité.
dir: TB
node a "Worktree A\nses fichiers\nsa branche" ok
node b "Worktree B\nses fichiers\nsa branche" ok
node m "Commun aux deux\ndossier .git, ports, base\nidentifiants, HOME, réseau" danger
a <-> m
b <-> m
```

| Ressource commune | Risque | Isolation |
|---|---|---|
| Ports, serveurs de dev | Les tests d'un agent parlent au serveur d'un autre | Port dérivé de l'identifiant d'unité |
| Base de données, files | Deux migrations concurrentes, données de test mélangées | Une base ou un schéma par worktree |
| Autorisations Claude Code | « Oui, ne plus demander » accepté dans un worktree vaut pour tous ceux du dépôt | Droits fixés d'avance dans les réglages du projet |
| Réseau, identifiants, `$HOME` | Un agent agit avec les droits de tous | Sandbox, conteneur ou session cloud par agent |

À l'inverse, les fichiers ignorés par git (`.env`) **manquent** dans un worktree neuf, d'où des tests rouges sans raison apparente. Le fichier `.worktreeinclude`, au format de `.gitignore`, liste ceux que Claude Code doit copier. N'y mets que des secrets de test. Le reste du sujet est dans [l'exécution sans surveillance](#/m/sans-surveillance) et [les garde-fous](#/m/garde-fous).

### De quel commit part chaque agent

```json
{
  "worktree": {
    "baseRef": "fresh",
    "sparsePaths": [".claude", ".fleet", "services/billing", "libs/contracts"],
    "symlinkDirectories": ["node_modules"]
  }
}
```

- `baseRef: "fresh"` (défaut) part de la branche par défaut du dépôt distant. `"head"` part de ton `HEAD` local, avec tes commits non poussés.
- `sparsePaths` n'écrit sur disque que les dossiers listés et les fichiers de la racine, utile dans un gros monorepo. Liste aussi `.claude` et le dossier des fiches, sinon l'agent n'a ni ses règles ni sa mission.
- `symlinkDirectories` partage un dossier lourd au lieu de le dupliquer. En échange, un agent qui installe un paquet modifie le dossier de tous les autres.

« Distant » veut dire la copie locale d'`origin/main`, que Claude Code ne rafraîchit que si le dernier `fetch` date de plus de 24 heures. Un contrat fusionné il y a dix minutes peut donc manquer à l'appel.

```seq
title: Le contrat est fusionné, mais la vague 2 ne le voit pas
caption: Avant chaque vague : contrat fusionné, puis git fetch, puis départ.
actor o "Orchestrateur" code
actor gh "Dépôt distant" ext
actor l "Copie locale\nd'origin/main" data
actor w "Worktrees\nde la vague 2" claude
o -> gh "fusionne le contrat"
note l "dernier fetch : ce matin" danger
l -> w "base sans le contrat"
note w "chacun réinvente les types" danger
o -> l "git fetch origin"
gh --> l "main à jour"
l -> w "base avec le contrat"
note w "un seul contrat" ok
```

## Choisir la bonne machinerie

La question qui départage les options : **qui tient le plan ?** Claude tour par tour, un agent chef, un script, ou toi.

| Mécanisme | Qui tient le plan | Isolation des fichiers | À choisir quand |
|---|---|---|---|
| Sous-agents | Claude, dans la conversation | Un worktree chacun, si tu le demandes | Quelques tâches déléguées dont seul le résumé compte |
| Agent team (équipiers qui se parlent) | Un agent chef, avec une liste de tâches partagée | **Aucune** : à toi de répartir les fichiers | Les agents doivent échanger ou se contredire |
| Dynamic workflow | Un script | Un worktree par agent, si le script le demande | Des dizaines d'unités répétitives, relançables |
| Sessions en arrière-plan et agent view | Toi | Un worktree par session | Des tâches sans lien, suivies d'un seul écran |
| Sessions cloud | Toi ou un déclencheur | Une machine par session | Le travail doit continuer sans ton ordinateur |

```matrix
title: Le besoin d'échange et le nombre d'unités désignent le mécanisme
x "Les agents doivent se parler" "non" "oui"
y "Nombre d'unités" "quelques-unes" "des dizaines"
tl "Dynamic workflow" "Un script distribue, vérifie et se relance. Exemple : 180 composants à migrer." ok
tr "Redécouper d'abord" "Autant d'échanges cachent un contrat manquant. Le figer ramène à la case de gauche." danger
bl "Sous-agents" "Claude délègue et reçoit des résumés. Exemple : explorer trois modules."
br "Agent team" "Hypothèses rivales, revue croisée. Exemple : trois théories sur une même panne."
```

**Sous-agents.** Chacun a son propre contexte et ne renvoie que son rapport. La limite est justement le contexte du parent : cinquante rapports détaillés y arrivent tous. La commande `/batch` emballe ce schéma pour un grand changement découpé en 5 à 30 sous-agents, chacun dans son worktree.

**Agent teams** (expérimental, désactivé par défaut). Des sessions complètes se coordonnent par messages et par une liste de tâches avec dépendances. Les hooks `TaskCreated`, `TaskCompleted` et `TeammateIdle` peuvent refuser une transition en sortant avec le code 2 : par exemple, empêcher une tâche d'être marquée terminée tant que ses tests sont rouges. C'est l'équivalent d'un admission webhook sur le changement d'état. Chaque équipier est une session entière, donc le coût en tokens grimpe vite.

**Dynamic workflows.** Claude écrit un script JavaScript qui lance les agents. La boucle, les branchements et les résultats intermédiaires vivent dans le script, pas dans un contexte. C'est l'outil naturel d'une migration répétitive.

```javascript
export const meta = {
  name: 'migrer-client-http',
  description: 'Migre chaque service puis vérifie le diff avec un second agent',
}
const RAPPORT = {
  type: 'object',
  required: ['statut', 'branche', 'fichiers'],
  properties: {
    statut: { enum: ['fait', 'bloque'] },
    branche: { type: 'string' },
    fichiers: { type: 'array', items: { type: 'string' } },
    blocage: { type: 'string' },
  },
}
const resultats = await pipeline(
  args.unites,
  u => agent(`Applique la fiche .fleet/${u}.yaml`,
             { label: u, isolation: 'worktree', schema: RAPPORT }),
  r => r?.statut === 'fait'
    ? agent(`Relis la branche ${r.branche} contre sa fiche. Cherche ce qui manque.`)
    : r,
)
return resultats.filter(Boolean)   // null : agent arrêté ou en échec définitif
```

`pipeline()` fait avancer chaque unité à son rythme. `parallel()` lance un lot et attend **tout le monde**, donc le plus lent fixe la durée. Le runtime plafonne le nombre d'agents simultanés et le total par exécution.

**Sessions en arrière-plan.** `claude --bg "…"` lance une session. `claude agents` ouvre l'**agent view** (en *research preview*), l'écran qui montre laquelle travaille, laquelle attend une réponse et laquelle a fini. `claude agents --json` donne la même liste à un script de supervision.

### Rendre la flotte rejouable

Un orchestrateur s'arrête aussi : portable fermé, quota atteint, script en erreur. S'il garde l'avancement dans sa mémoire, il refait tout ou oublie des unités. Traite la flotte comme un contrôleur GitOps : l'état voulu est dans les fiches, l'état observé se lit dans Git, et l'orchestrateur ne fait que réduire l'écart.

```flow
title: L'avancement se lit dans Git, pas dans la mémoire de l'orchestrateur
caption: Relancer dix fois donne le même résultat : une unité déjà fusionnée ne repart pas.
dir: TB
node v "État voulu\nfiches sur main" data
node r "État observé\nbranches et PR" data
node o "Orchestrateur\ncompare, puis décide" code
node l "Lancer un agent\nbranche nommée d'après l'unité" claude
node d "Ne rien faire" ok
node s "Attendre" plain
v -> o
r -> o
o -> d "PR fusionnée"
o -> l "prête, sans branche"
o -> s "dépendance ouverte"
```

Le nom de branche dérivé de l'identifiant d'unité sert de clé d'idempotence : deux agents ne peuvent pas créer la même.

## Intégrer : l'ordre, la file, l'agent d'intégration

Écrire en parallèle est facile. Le vrai travail commence quand douze branches veulent entrer dans `main`. Trois sortes de conflits t'attendent :

1. **Textuel** : deux branches modifient les mêmes lignes. Git le voit.
2. **Sémantique** : chaque branche est verte seule, l'ensemble est rouge. Git ne voit rien.
3. **D'intention** : deux agents ont résolu le même problème de deux façons. Tout est vert, et le code a maintenant deux solutions. Seuls le découpage et la revue l'évitent.

La **file de merge** (*merge queue* chez GitHub, *merge train* chez GitLab) teste chaque PR sur l'état qu'aura `main` **après** celles qui la précèdent. C'est la parade systématique au conflit sémantique.

```seq
title: Vertes séparément, rouges ensemble : la file de merge le voit avant main
actor a "PR 1\nrenomme total()" claude
actor b "PR 2\nappelle total()" claude
actor q "File de merge" code
actor m "main" ok
a -> q "verte seule, approuvée"
b -> q "verte seule, approuvée"
q -> q "main + PR 1 : vert"
q -> m "fusionne la PR 1"
q -> q "main + PR 1 + PR 2 : rouge"
q --> b "sortie de la file"
note m "jamais cassé" ok
```

::: trap La file qui attend pour toujours
La file crée ses propres commits de test, qui ne sont ceux d'aucune PR. Un check requis dont la CI ne se déclenche qu'à l'ouverture d'une PR n'y rend jamais de résultat, et plus rien ne se fusionne. Avant d'activer la file, vérifie que chaque check requis s'exécute aussi sur ses commits.
:::

**L'ordre.** Fusionne dans l'ordre des dépendances puis, à égalité, les petites PR et celles qui touchent un fichier chaud en premier. Une PR ouverte longtemps dérive de `main` : chaque heure d'attente augmente son risque de conflit.

**L'agent d'intégration** répare les branches refusées par la file. Son mandat est étroit : son propre worktree, le droit de résoudre le conflit, l'interdiction de changer le comportement ou le contrat.

```flow
title: Ce que l'agent d'intégration a le droit de décider
dir: TB
node q "PR sortie de la file" code
node i "Quelle sorte de conflit ?" plain
node r "Agent d'intégration\nrésout le conflit" claude
node ci "CI complète\npuis retour dans la file" ok
node o "Orchestrateur ou humain\nchoisit, ou corrige le contrat" human
q -> i
i -> r "textuel ou sémantique"
i -> o "d'intention"
r -> ci
r --> o "contrat à modifier"
```

::: note Intégrer au fil de l'eau
Garder douze branches pour une fusion finale maximise tous les conflits d'un coup. Des merges petits et fréquents, protégés par un feature flag si besoin, valent pour une flotte encore plus que pour une équipe humaine, parce qu'elle produit plus vite.
:::

## Dimensionner la flotte

Le débit d'une chaîne est celui de son étape la plus lente. Fais le calcul avant de lancer.

::: example Combien d'agents sont vraiment utiles ?
Une unité occupe un agent 40 minutes, soit 1,5 PR par heure et par agent. Avec 12 agents :

| Étape | Capacité | Calcul |
|---|---|---|
| Agents | 18 PR/h | 12 × 1,5 |
| CI (15 min, 5 jobs en parallèle) | 20 PR/h | 5 × 4 |
| Revue (10 min, 2 personnes) | **12 PR/h** | 2 × 6 |
| File de merge (un lot de 4 à la fois, 15 min) | 16 PR/h | 4 × 4 |

La revue est l'étape qui limite. Le débit réel est de 12 PR par heure, que **8 agents** suffisent à alimenter (12 ÷ 1,5). Avec 12 agents, il s'accumule 6 PR par heure, donc 48 au bout de 8 heures, qui vieillissent et entrent en conflit.
:::

```stack
title: La revue fixe le débit à 12 PR par heure, le reste est de la marge ou du stock
row "12 agents : 18 PR/h produites"
seg "12 relues" 12 claude
mark "débit réel : 12"
seg "6 en stock" 6 danger
seg "" 2 plain
row "CI : 20 PR/h"
seg "12 utilisées" 12 code
seg "8 de marge" 8 plain
row "Revue : 12 PR/h, saturée"
seg "12 utilisées" 12 human
seg "" 8 plain
row "File de merge : 16 PR/h"
seg "12 utilisées" 12 code
seg "4 de marge" 4 plain
seg "" 4 plain
```

Les conflits, eux, croissent avec le nombre de **paires** de PR ouvertes, donc avec le carré de la flotte. Avec une chance sur vingt que deux PR se gênent, 10 PR donnent 45 paires et 2,25 conflits attendus. Avec 20 PR, c'est 190 paires et 9,5 conflits.

```stack
title: Deux fois plus de PR ouvertes, quatre fois plus de conflits
row "10 PR ouvertes"
seg "45 paires" 45 danger
seg "" 145 plain
row "20 PR ouvertes"
seg "190 paires" 190 danger
```

Trois autres plafonds comptent :

- **Les rate limits**, partagés par toute la flotte. Trente agents qui démarrent ensemble consomment le quota en rafale, puis ralentissent tous. Échelonne les départs et garde une marge pour la production (voir [débit et capacité](#/m/debit-capacite)).
- **Le cache de prompts.** Des agents au même modèle, mêmes outils et même dossier partagent un préfixe : laisse le premier commencer à répondre avant de lancer les autres. Une flotte isolée en perd une partie, puisque chaque worktree est un dossier différent.
- **La machine locale** : CPU, mémoire, disque, builds simultanés.

::: key
Quand la revue est l'étape qui limite, on n'ajoute pas d'agents. On réduit la taille des PR, on route la revue selon le risque et on automatise ce qui peut l'être, comme le montre [le module sur la revue](#/m/revue-responsabilite).
:::

## Lire les pannes de flotte dans la télémétrie

Regarder un seul agent ne montre pas une panne de flotte. Mets un identifiant de flotte et d'unité sur chaque trace. Une session Claude Code les prend dans la variable `OTEL_RESOURCE_ATTRIBUTES`. Pose ensuite toujours la même première question : **combien d'unités sont touchées ?**

```flow
title: Le nombre d'unités touchées oriente vers la cause
dir: TB
node q "Combien d'unités\nsont touchées ?" plain
node u "Une seule\nque fait-elle ?" plain
node p "Presque toutes\nque partagent-elles ?" plain
node bl "Bloquée\naccorder les droits d'avance" danger
node bo "Boucle\ncouper, revoir le critère" danger
node ba "Base cassée\narrêter, réparer main" danger
node rl "Rate limit\néchelonner les départs" danger
q -> u "une"
q -> p "beaucoup, ensemble"
u -> bl "attend une réponse"
u -> bo "même appel répété"
p -> ba "même test rouge"
p -> rl "mêmes erreurs 429"
```

| Panne | Signature dans les données | Cause habituelle | Remède |
|---|---|---|---|
| Travail en double | Deux unités écrivent les mêmes fichiers, diffs semblables | Unités qui se recouvrent, tâche non réservée | Un propriétaire par fichier, réservation atomique |
| Boucle | Même appel d'outil, mêmes arguments, tokens en hausse, diff inchangé | Critère de fin inatteignable, test cassé hors de son périmètre | Couper après N répétitions, corriger le critère |
| Dérive de périmètre | Fichiers hors fiche, diff cinq fois plus gros que la médiane | Fiche vague, contrat insuffisant | Hook et check de périmètre, compléter le contrat |
| Agent bloqué | Aucun événement depuis X minutes, statut « attend une réponse » | Demande d'autorisation sans personne, dépendance non fusionnée | Droits accordés d'avance, départ seulement si les dépendances sont fusionnées |
| Conflits en série | Le même fichier dans la plupart des conflits | Fichier chaud oublié | Le retirer aux agents, le générer à l'intégration |
| Échec corrélé | Beaucoup d'unités rouges sur le **même** test au même moment | `main` cassé ou contrat faux | Arrêter la flotte, réparer la base, repartir |

::: trap Lent n'est pas bloqué
Un agent silencieux peut attendre une autorisation, un build de vingt minutes ou la fin d'un 429. Regarde son dernier événement avant de le relancer : une relance pendant un 429 ajoute une requête de plus au problème.
:::

L'échec corrélé mérite un disjoncteur : si plus d'un tiers des unités échouent de la même façon, l'orchestrateur suspend les départs. Sans lui, vingt agents dépensent chacun une heure à contourner la même base cassée, et certains désactivent le test.

### Les métriques qui comptent

- **Taux de merge** : PR fusionnées ÷ unités lancées. S'il baisse, le découpage ou les fiches sont en cause.
- **Coût par PR fusionnée**, et pas par PR ouverte : les tokens des unités jetées comptent.
- **Durée en file**, de « CI verte » à « fusionné » : la mesure directe de l'étape qui limite.
- **Rebases par PR** et **conflits par fichier** : la qualité du découpage.
- **Taux de rollback à 14 jours** : la vitesse gagnée est fausse si elle revient en incidents.

Le nombre de PR ouvertes, de lignes produites ou d'agents actifs mesure l'agitation. Une flotte qui boucle fait monter les trois.

::: case Vingt agents, neuf PR fusionnées
**Situation.** Une équipe migre 60 services vers un nouveau client HTTP avec 20 agents, chacun dans son worktree. Au bout de trois heures, 41 PR ont été ouvertes : 9 sont fusionnées, les 32 autres sont en conflit. Le responsable propose de passer à 40 agents pour rattraper le retard. La CI répond en 12 minutes et le quota API est utilisé à 35 %.

**Ce qu'on élimine.** Le quota et la CI ont de la marge, donc la production de code ne limite pas. Les worktrees fonctionnent : aucun agent n'a perdu de fichier. Le problème est entre les PR et `main`.

**Ce qu'on vérifie.** On regroupe les conflits par fichier. `pnpm-lock.yaml` apparaît dans 88 % des cas et `libs/http/index.ts` dans 31 %. Chaque agent ajoute la dépendance lui-même et réexporte son adaptateur dans le même index. Dès qu'une PR passe, les autres sont périmées. La télémétrie montre 4,2 rebases par PR : la flotte dépense plus à rebaser qu'à migrer.

**Décision.** Suspendre les départs. Une PR unique ajoute la dépendance, régénère le lockfile et fige l'export du client. Elle est fusionnée. Le périmètre des unités est réduit à `services/<nom>/**`, contrôlé par un hook et par un check de CI. Un agent d'intégration rebase les branches ouvertes en prenant la version de `main` pour ces deux fichiers. Une file de merge reçoit la suite. La flotte repart avec 8 agents, ce que la revue peut absorber.

**Ce qu'on n'a pas fait.** Quarante agents auraient quadruplé les paires en conflit. Un « ne touche pas au lockfile » dans le prompt aurait réduit le symptôme sans garantie, et les agents auraient toujours eu besoin de la dépendance. Une fusion finale de toutes les branches aurait reporté les 32 conflits au même après-midi.
:::

## Pièges d'examen

- **« Ajouter des agents »** alors que l'énoncé décrit une file d'attente en CI, en revue ou au merge. Cherche l'étape qui limite avant de toucher à la taille de la flotte.
- **« Les worktrees évitent les conflits »** : ils évitent l'écrasement pendant le travail. Les conflits reviennent au merge si deux unités écrivent le même fichier.
- **« Chaque branche est verte, donc on peut fusionner »** : le conflit sémantique n'apparaît que sur le résultat combiné, donc dans une file de merge.
- **« Demander aux agents de se coordonner »** pour un fichier partagé. Mieux vaut supprimer le partage : contrat fusionné avant, propriétaire unique, génération à l'intégration.
- **Relancer les unités rouges une par une** quand elles échouent toutes sur le même test. C'est une cause commune, donc on répare la base.
- **Une agent team pour une tâche répétitive** : la discussion n'apporte rien si les unités sont indépendantes. Un script fait mieux et se relance.
- **Mesurer les PR ouvertes.** La bonne mesure est le coût et le délai par PR fusionnée et restée en place.

## Fiche de révision

| À savoir | Règle ou repère |
|---|---|
| Conditions du fan-out | Découpable, vérifiable, fusionnable |
| Unité de découpage | Un seul écrivain par fichier, contrat figé et fusionné avant |
| Fichiers chauds | Lockfile, registre, migrations : retirés aux agents, traités à l'intégration |
| Worktree | Isole les fichiers et la branche, pas les ports, la base ni les droits |
| Avant une vague | Contrat fusionné, `git fetch`, puis départ |
| Qui tient le plan | Sous-agents : Claude. Agent team : un agent chef. Dynamic workflow : un script. Agent view : toi |
| Rejouer la flotte | L'état se lit dans Git, le nom de branche dérive de l'unité |
| Conflits | Textuel (git le voit), sémantique (file de merge), d'intention (découpage et revue) |
| Agent d'intégration | Mandat étroit, repasse par la CI, rend la main si le contrat est en cause |
| Taille utile | Débit de l'étape la plus lente ÷ débit d'un agent |
| Croissance des conflits | Avec le nombre de paires, donc le carré de la flotte |
| Échec corrélé | Même test rouge partout : arrêter, réparer la base |
| Métriques | Taux de merge, coût par PR fusionnée, durée en file, rebases, rollbacks |

**Le réflexe** : avant d'ajouter un agent, demande quelle étape limite le débit et quel fichier revient dans les conflits.
