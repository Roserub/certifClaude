---
id: flotte-parallele
title: Lancer une flotte d'agents sur du code
summary: Découper une grosse tâche en unités indépendantes, les isoler, les intégrer dans le bon ordre et repérer les pannes de la flotte.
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

- Une flotte (*fleet*) est un groupe d'agents qui travaillent en même temps. Elle accélère un travail **découpable, vérifiable et fusionnable**. S'il manque une des trois propriétés, elle ajoute surtout des conflits.
- Le découpage suit les **frontières de fichiers et de contrats** : un seul agent écrit un fichier donné, et l'interface partagée est fusionnée **avant** le lancement en parallèle (*fan-out*).
- Un worktree est une copie de travail git propre à chaque agent. Il isole les fichiers, mais ni les ports, ni la base de données, ni les identifiants.
- L'intégration suit l'ordre des dépendances, passe par une file de merge (*merge queue*) et teste le résultat **combiné**.
- Le nombre d'agents utiles est fixé par le goulot d'étranglement (*bottleneck*), l'étape la plus lente : le plus souvent la CI ou la revue. Au-delà, tu fabriques une file d'attente.
- Une flotte se surveille comme un système distribué. Ses pannes typiques sont le travail en double, la boucle, la dérive de périmètre (*scope creep*), l'agent bloqué et l'échec corrélé (*correlated failure*).

## Quand le fan-out vaut le coup

Une équipe doit remplacer un client HTTP maison par une bibliothèque standard, dans 60 services d'un monorepo (un seul dépôt pour tous). Un seul agent y passerait la journée, et les 12 premiers services rempliraient son contexte avant le treizième. Ici, chaque service est une **unité** (*work unit*), la part de travail confiée à un agent. Soixante unités presque identiques, chacune avec ses tests, se prêtent très bien au **fan-out** : les distribuer à plusieurs agents qui travaillent en même temps.

Prends maintenant une refonte du modèle de données au cœur de ce même monorepo. Chaque choix dépend du précédent, et tous les fichiers dépendent les uns des autres. Dix agents produiraient dix schémas de données incompatibles. Un seul agent, avec un bon plan, ira plus vite.

| Question à poser | Si oui | Si non |
|---|---|---|
| Les unités touchent-elles des fichiers différents ? | Le fan-out est possible | Travailler en série, ou extraire d'abord la partie commune |
| Chaque unité a-t-elle un test qui dit « fini » sans humain ? | L'agent peut travailler seul jusqu'au bout | Écrire le test d'abord |
| Une unité peut-elle être fusionnée seule sans casser `main` ? | Ouvrir une PR (*pull request*) par unité | Prévoir un feature flag, ou une couche de compatibilité avant le fan-out |
| Le résultat d'une unité change-t-il le plan des autres ? | Travailler par vagues, avec un point de contrôle | Tout lancer d'un coup |

::: key
Le parallélisme multiplie à coup sûr les tokens et les occasions de conflit. Il n'augmente la vitesse que si les unités sont indépendantes.
:::

## Découper par fichiers et par contrats

La règle de base tient en une phrase : **un seul agent écrit un fichier à un instant donné**. C'est le principe du *single writer* des systèmes distribués. Deux agents qui lisent le même fichier ne posent aucun problème. Deux agents qui l'écrivent produisent un conflit, ou pire, deux changements corrects séparément et faux ensemble.

Les frontières de fichiers ne suffisent pas. Si l'agent A écrit un endpoint et l'agent B son client, leurs fichiers sont disjoints, mais ils partagent un **contrat** (*interface contract*) : le nom des champs, les codes d'erreur, la pagination. Si rien n'est écrit, chacun devinera le sien. Il faut donc figer le contrat (schéma OpenAPI, fichier protobuf, types) et le fusionner avant de lancer les agents qui en dépendent. Le travail avance alors par vagues, comme les *sync waves* d'Argo CD : une vague attend que la précédente soit saine.

```flow
title: Une vague part quand la précédente est fusionnée, pas quand elle est écrite
caption: En rose, les agents qui travaillent en parallèle, chacun dans son dossier.
dir: TB
node c "Vague 1 : le contrat\ntypes et schéma d'API" data
node a "Vague 2 : le service\nn'écrit que services/a" claude
node d "Vague 2 : le client\nn'écrit que web/" claude
node g "Vague 3 : fichiers partagés\nlockfile, registre, changelog" code
node t "Tests de bout en bout" ok
c -> a "contrat fusionné"
c -> d "contrat fusionné"
a -> g "PR fusionnée"
d -> g "PR fusionnée"
g -> t
```

### Les fichiers chauds

Un **fichier chaud** (*hot file*) est un fichier que toutes les unités veulent modifier. À lui seul, il provoque des conflits en série dans un découpage par ailleurs correct.

| Fichier chaud | Parade |
|---|---|
| Lockfile | Les agents n'y touchent pas. Une seule étape d'intégration ajoute les dépendances et le régénère |
| Registre, index, table de routage | Chaque unité a son fichier, découvert automatiquement ou assemblé au build |
| Migrations de base de données | L'orchestrateur, qui lance les agents, attribue les numéros. Sinon, une seule unité possède le schéma |
| Changelog | Chaque PR ajoute un fragment, assemblé à la release |
| Code généré, snapshots de tests | On les régénère après le merge, sans jamais les fusionner à la main |

### La fiche que reçoit chaque agent

Un sous-agent part d'un contexte neuf, sauf un *fork*, qui copie la conversation. Il reçoit en général le `CLAUDE.md`, mais il ne connaît ni la discussion ni le travail des autres agents. Donne-lui une fiche complète (*task spec*), versionnée dans le dépôt. En voici une. Le format est libre, car ce sont tes scripts qui la lisent :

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

La fiche est une consigne, donc l'agent peut l'oublier. Ajoute deux contrôles imposés hors du modèle. Un hook `PreToolUse` refuse tout de suite une écriture hors périmètre. Un check de CI requis compare ensuite le diff final au périmètre **lu sur la branche de base** : il voit aussi ce qui est passé par le shell, comme un `sed -i`.

```bash
# Check requis : échoue si la PR sort du périmètre de son unité ($UNIT)
# Le fichier .regex contient une ligne comme ^services/billing/
git show "origin/main:.fleet/$UNIT.regex" > /tmp/scope || exit 1
[ -s /tmp/scope ] || exit 1   # un périmètre vide laisserait tout passer
# --no-renames : un fichier déplacé compte aussi à son ancien emplacement
git diff --no-renames --name-only origin/main...HEAD > /tmp/files || exit 1
if grep -vE -f /tmp/scope /tmp/files; then
  echo "Fichiers hors périmètre pour $UNIT" >&2; exit 1
fi
```

### Le pilote avant la flotte

Une fiche fausse se paie autant de fois qu'il y a d'unités. Lance donc d'abord un **pilote** (*pilot*) : deux ou trois unités représentatives, dont la plus difficile. Relis leurs diffs en entier, puis corrige la fiche, les tests et le contrat. Lance le reste quand une unité neuve passe sans retouche humaine.

::: example Ce que rapporte un pilote de trois unités
Pour 60 services, une unité coûte 1,50 $ et 10 minutes de revue. La fiche oublie de fixer le timeout du nouveau client. Sans pilote, on le découvre après 90 $ et 10 heures de revue, avec 60 PR à refaire. Avec un pilote, cet oubli coûte 4,50 $ et 30 minutes. (Montants d'exemple.)
:::

Le pilote donne aussi les vrais chiffres du dimensionnement : durée d'une unité, coût, temps de revue. Il vérifie aussi la **taille d'une unité**, qui se mesure au diff : une personne doit pouvoir le relire d'une traite. Vise moins de 400 lignes environ, le plafond du [module sur la revue](#/m/revue-responsabilite). Au-dessus, coupe par dossier ou par étape. Regroupe à l'inverse trois unités de 20 lignes : chaque PR paie un passage en CI et en revue.

## Isoler avec des worktrees

Un **worktree** git est un second dossier de travail, sur sa propre branche, qui partage l'historique du dépôt. Chaque agent a le sien, donc aucun n'écrase les fichiers non commités d'un autre. Dans Claude Code, tu l'obtiens avec `claude --worktree <nom>` pour une session, et `isolation: "worktree"` pour un sous-agent. Une session en arrière-plan en reçoit un automatiquement, dès qu'elle veut modifier un fichier.

```flow
title: Un worktree sépare les fichiers, tout le reste est encore commun
caption: Comme deux pods sur un même nœud avec un hostPath commun : ce n'est pas une frontière de sécurité.
dir: TB
node a "Worktree A\nses fichiers\nsa branche" ok
node b "Worktree B\nses fichiers\nsa branche" ok
node m "Commun aux deux\nhistorique git, ports, réseau,\nbase de données, identifiants" danger
a <-> m
b <-> m
```

| Ressource commune | Risque | Isolation |
|---|---|---|
| Ports, serveurs de dev | Les tests d'un agent parlent au serveur d'un autre | Un port calculé à partir de l'identifiant d'unité |
| Base de données, files de messages | Deux migrations se croisent, les données de test se mélangent | Une base ou un schéma par worktree |
| Autorisations Claude Code | « Oui, ne plus demander » accepté dans un worktree vaut pour tous ceux du dépôt, sauf sous Windows | Des droits fixés d'avance dans les réglages du projet |
| Réseau, identifiants, `$HOME` | Un agent agit avec les droits de tous | Une sandbox, un conteneur ou une session cloud par agent |

À l'inverse, les fichiers ignorés par git (`.env`) **manquent** dans un worktree neuf, d'où des tests rouges sans raison apparente. Le fichier `.worktreeinclude`, au format de `.gitignore`, liste ceux que Claude Code doit copier. N'y mets que des secrets de test. Les autres protections sont dans [l'exécution sans surveillance](#/m/sans-surveillance) et [les garde-fous](#/m/garde-fous).

### De quel commit part chaque agent

Le réglage `baseRef`, dans `settings.json`, en décide. Ses deux voisins règlent ce que contient le dossier de l'agent :

```json
{
  "worktree": {
    "baseRef": "fresh",
    "sparsePaths": [".claude", ".fleet", "services/billing", "libs/contracts"],
    "symlinkDirectories": ["node_modules"]
  }
}
```

- `baseRef: "fresh"`, la valeur par défaut, part de la branche principale du dépôt distant. `"head"` part de ton `HEAD` local, avec tes commits non poussés.
- `sparsePaths` n'écrit sur disque que les dossiers listés et les fichiers de la racine, ce qui aide dans un gros monorepo. Liste aussi `.claude` et le dossier des fiches, sinon l'agent n'a ni ses règles ni sa mission.
- `symlinkDirectories` partage un dossier lourd au lieu de le dupliquer. En échange, un agent qui installe un paquet modifie le dossier de tous les autres.

Attention, `fresh` lit la copie locale d'`origin/main`, que Claude Code ne rafraîchit que si le dernier `fetch` date de plus de 24 heures. Un contrat fusionné il y a dix minutes peut donc y manquer.

```seq
title: Sans git fetch, la vague 2 part sans le contrat pourtant fusionné
caption: En haut, les agents partent d'une copie périmée. En bas, un git fetch corrige la base avant leur départ.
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

## Choisir le bon mécanisme

Une question départage les options : **qui pilote ?** Ce peut être Claude, un agent chef, un script, ou toi.

| Mécanisme | Qui pilote | Isolation des fichiers | À choisir quand |
|---|---|---|---|
| Sous-agents | Claude, dans la conversation | Un worktree chacun, si tu le demandes | Tu délègues quelques tâches dont seul le résumé compte |
| Agent team | Un agent chef (*lead*), avec une liste de tâches partagée | **Aucune** : à toi de répartir les fichiers | Les agents doivent échanger ou se contredire |
| Dynamic workflow | Un script | Un worktree par agent, si le script le demande | Des dizaines d'unités se ressemblent, et l'opération se refera |
| Sessions en arrière-plan et agent view | Toi | Un worktree par session, par défaut | Tu veux suivre plusieurs tâches sans lien sur un seul écran |
| Sessions cloud | Toi, un déclencheur, ou Claude dans un projet | Une machine virtuelle par session | Le travail doit continuer sans ton ordinateur |

```matrix
title: Le besoin d'échange et le nombre d'unités désignent le mécanisme
caption: Une unité est la part de travail confiée à un agent.
x "Les agents doivent se parler" "non" "oui"
y "Nombre d'unités" "quelques-unes" "des dizaines"
tl "Dynamic workflow" "Un script distribue le travail. Exemple : 180 composants à migrer." ok
tr "Redécouper d'abord" "Tant d'échanges cachent un contrat manquant. Fige-le, et tu reviens à la case de gauche." danger
bl "Sous-agents" "Claude délègue et reçoit des rapports. Exemple : explorer trois modules."
br "Agent team" "Les agents confrontent leurs idées. Exemple : trois théories sur une même panne."
```

**Sous-agents.** Chacun a son propre contexte et ne renvoie que son rapport. Tous les rapports arrivent dans la conversation qui les a lancés : cinquante rapports détaillés rempliraient son contexte. La commande `/batch` applique ce mécanisme à un grand changement : elle le découpe en 5 à 30 unités, confiées chacune à un sous-agent dans son worktree.

**Agent teams** (fonction expérimentale, désactivée par défaut, absente de `claude -p`). Un chef et des coéquipiers (*teammates*), tous des sessions complètes, se coordonnent par messages et par une liste de tâches avec dépendances. Les hooks `TaskCreated`, `TaskCompleted` et `TeammateIdle` peuvent refuser un changement d'état en sortant avec le code 2 : par exemple, empêcher une tâche d'être marquée terminée tant que ses tests sont rouges. Dans Kubernetes, un *admission webhook* joue le même rôle. Chaque coéquipier est une session entière, donc le coût en tokens grimpe vite.

**Dynamic workflows.** Claude écrit un script JavaScript qui lance les agents. La boucle, les conditions et les résultats intermédiaires restent dans le script, hors du contexte de Claude. Ici, un premier agent applique la fiche d'une unité, et un second relit sa branche :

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
return resultats.filter(Boolean)   // null : agent arrêté, ou en erreur définitive
```

`pipeline()` fait avancer chaque unité à son rythme. `parallel()` lance plusieurs agents et les attend **tous**, donc le plus lent fixe la durée. Claude Code plafonne le nombre d'agents simultanés et leur total par exécution.

**Sessions en arrière-plan.** `claude --bg "…"` lance une session. `claude agents` ouvre l'**agent view**, encore en aperçu (*research preview*). C'est l'écran qui montre quelle session travaille, laquelle attend une réponse et laquelle a fini. `claude agents --json --all` donne cette liste à un script de supervision. Sans `--all`, les sessions terminées n'y figurent pas.

**Sessions cloud.** Chacune tourne par défaut sur une machine virtuelle gérée par Anthropic. Dans un **projet** Claude Code (*project*), une conversation qui dure, Claude lance lui-même ces sessions en parallèle et te signale celles qui ont besoin de toi.

### Rendre la flotte rejouable

Un orchestrateur peut s'arrêter : portable fermé, quota atteint, script planté. S'il garde l'avancement en mémoire, il refait tout ou oublie des unités. Un dynamic workflow enregistre ses résultats, mais il ne les retrouve que dans la même session. Conçois donc ton orchestrateur comme un contrôleur GitOps : l'état voulu (*desired state*) est dans les fiches, l'état observé (*observed state*) se lit dans Git, et son seul travail est de réduire l'écart.

```flow
title: L'avancement se lit dans Git, pas dans la mémoire de l'orchestrateur
caption: L'orchestrateur décide unité par unité. Le relancer dix fois donne le même résultat.
dir: TB
node v "État voulu\nune fiche par unité" data
node r "État observé\nbranches et PR dans Git" data
node o "Orchestrateur\ncompare, puis décide" code
node l "Lancer un agent\nbranche nommée d'après l'unité" claude
node d "Ne rien faire" ok
node s "Attendre\nagent au travail ou dépendance non fusionnée" plain
v -> o
r -> o
o -> d "PR fusionnée"
o -> l "prête, sans branche"
o -> s "autre cas"
```

Le nom de branche, dérivé de l'identifiant d'unité, sert de clé d'idempotence (*idempotency key*) : il empêche de lancer deux fois la même unité. Dans un même dépôt, worktrees compris, Git refuse de créer deux fois la même branche. Entre deux clones ou deux sessions cloud, chacun peut la créer chez lui, et le second push est refusé. L'orchestrateur regarde donc les branches distantes avant de lancer un agent.

## Intégrer : l'ordre, la file, l'agent d'intégration

Le vrai travail commence quand douze branches veulent entrer dans `main`. Trois sortes de conflits t'attendent :

1. **Textuel** : deux branches modifient les mêmes lignes. Git le voit.
2. **Sémantique** (*semantic conflict*) : chaque branche est verte seule, l'ensemble est rouge. Git ne voit rien.
3. **D'intention** : deux agents ont résolu le même problème de deux façons. Tout est vert, mais le code contient deux solutions concurrentes. Seuls le découpage et la revue évitent ce conflit.

La **file de merge** (*merge queue* chez GitHub, *merge train* chez GitLab) teste chaque PR sur l'état qu'aura `main` **après** celles qui la précèdent. C'est la parade au conflit sémantique, pour tout ce que tes tests savent voir.

```seq
title: Vertes séparément, rouges ensemble : la file de merge le voit avant main
caption: Vert : les tests passent. Rouge : au moins un échoue. Ici, la PR 2 appelle une fonction que la PR 1 a renommée.
actor a "PR 1\nrenomme total()" claude
actor b "PR 2\nappelle total()" claude
actor q "File de merge" code
actor m "main" ok
a -> q "verte seule, approuvée"
b -> q "verte seule, approuvée"
q -> q "main + PR 1 : vert"
q -> m "fusionne la PR 1"
q -> q "main + PR 1 + PR 2 : rouge"
q --> b "refusée"
note m "jamais cassé" ok
```

::: trap La file qui ne fusionne plus rien
La file crée ses propres commits de test, qui ne sont ceux d'aucune PR. Un check requis qui ne se déclenche qu'à l'ouverture d'une PR n'y rend jamais de résultat. La file attend son délai maximal, puis refuse la PR, et la suivante aussi. Avant d'activer la file, vérifie que chaque check requis s'exécute sur ses commits : dans GitHub Actions, c'est l'événement `merge_group`.
:::

**L'ordre.** Suis d'abord les dépendances. À égalité, fusionne en premier les petites PR et celles qui touchent un fichier chaud. Une PR qui reste ouverte s'éloigne de `main` : chaque heure d'attente augmente son risque de conflit.

**L'agent d'intégration** (*integration agent*) répare les branches refusées par la file. Il reçoit **les deux fiches et les deux diffs**. Avec les seuls marqueurs de conflit, il verrait deux versions d'une ligne sans savoir ce que chacune cherchait à obtenir, et il risquerait d'en effacer une. Son mandat est étroit : dans son propre worktree, il résout le conflit sans changer le comportement ni le contrat. Il relance ensuite les tests des deux unités.

```flow
title: L'agent d'intégration résout le conflit, il ne tranche pas entre deux intentions
caption: Textuel : les mêmes lignes ont changé. Sémantique : les tests échouent une fois les PR réunies. D'intention : deux solutions au même problème.
dir: TB
node q "PR en conflit\nrepérée par la file ou en revue" danger
node i "Quelle sorte de conflit ?" plain
node r "Agent d'intégration\nrésout le conflit" claude
node ci "Retour dans la file\naprès une CI complète" ok
node o "Orchestrateur ou humain\nchoisit, ou corrige le contrat" human
q -> i
i -> r "textuel ou sémantique"
i -> o "d'intention"
r -> ci "conflit résolu"
r --> o "contrat à modifier"
```

Tu peux aussi **jeter la branche et rejouer la tâche** sur la base à jour, puisque la fiche est dans le dépôt.

| Situation | Choix |
|---|---|
| Le conflit est court, et l'unité serait longue à refaire | Faire résoudre par l'agent d'intégration |
| L'unité est petite, le conflit étendu, ou la base a beaucoup changé | Jeter la branche, rejouer la fiche sur `main` à jour |
| Le même fichier revient dans plusieurs conflits | Suspendre les départs et **redécouper** : ce fichier va à une seule unité, ou à l'intégration |

La dernière ligne signale un mauvais découpage. Un modèle plus puissant résoudrait le même conflit à chaque fusion, sans le faire disparaître.

::: note Intégrer au fil de l'eau
Garder douze branches pour une fusion finale fait arriver tous les conflits d'un coup. Préfère des merges petits et fréquents, protégés par un feature flag si besoin.
:::

## Dimensionner la flotte

Le débit (*throughput*) d'une chaîne est celui de son goulot d'étranglement. Fais le calcul avant de lancer.

::: example Combien d'agents sont vraiment utiles ?
Une unité occupe un agent 40 minutes, soit 1,5 PR par heure et par agent. Avec 12 agents :

| Étape | Capacité | Calcul |
|---|---|---|
| Agents | 18 PR/h | 12 × 1,5 |
| CI (15 min, 5 jobs en parallèle) | 20 PR/h | 5 × 4 |
| Revue (10 min, 2 personnes) | **12 PR/h** | 2 × 6 |
| File de merge (un lot de 4 à la fois, 15 min) | 16 PR/h | 4 × 4 |

La revue est le goulot. Le débit réel est de 12 PR par heure, que **8 agents** suffisent à alimenter (12 ÷ 1,5). Avec 12 agents, 6 PR de plus attendent chaque heure, vieillissent et entrent en conflit.
:::

```stack
title: Douze agents ne livrent pas plus que huit, ils remplissent la file d'attente
caption: PR produites en 8 heures, quand un agent en ouvre 1,5 par heure et que la revue en relit 12.
row "8 agents : 96 PR"
seg "96 relues" 96 ok
seg "aucune en attente" 48 plain
row "12 agents : 144 PR"
seg "96 relues" 96 ok
seg "48 en attente" 48 danger
```

Les conflits, eux, croissent avec le nombre de **paires** de PR ouvertes, donc à peu près avec le carré du nombre de PR. Si deux PR ont une chance sur vingt de se gêner, 10 PR forment 45 paires et donnent 2,25 conflits en moyenne. Avec 20 PR, on passe à 190 paires et 9,5 conflits.

```stack
title: Deux fois plus de PR ouvertes, quatre fois plus de conflits possibles
caption: Une paire est un couple de PR ouvertes en même temps, donc un conflit possible.
row "10 PR ouvertes"
seg "45 paires" 45 danger
seg "" 145 plain
row "20 PR ouvertes"
seg "190 paires" 190 danger
```

Trois autres plafonds comptent :

- **Les rate limits**, partagés par toute la flotte. Trente agents qui démarrent ensemble consomment le quota en rafale, puis ralentissent tous. Échelonne les départs et garde une marge pour la production (voir [débit et capacité](#/m/debit-capacite)).
- **Le prompt caching.** Des agents qui ont le même modèle, le même effort, les mêmes outils et le même dossier partagent un préfixe. Le cache n'est lisible qu'une fois la première réponse commencée : lance un agent, attends ce moment, puis lance les autres. Un dynamic workflow le fait tout seul. Avec des worktrees, tu perds une partie de ce gain, puisque chacun est un dossier différent.
- **La machine locale** : CPU, mémoire, disque et builds simultanés.

::: key
Quand la revue est le goulot, on n'ajoute pas d'agents. On réduit la taille des PR, on réserve la revue humaine aux changements risqués et on automatise le reste.
:::

## Lire les pannes de flotte dans la télémétrie

Une panne de flotte se voit en comparant les agents. Mets un identifiant de flotte et d'unité sur chaque trace. Une session Claude Code lit ces identifiants dans la variable `OTEL_RESOURCE_ATTRIBUTES`. Demande-toi ensuite **combien d'unités sont touchées**.

```flow
title: Le nombre d'unités touchées oriente vers la cause
caption: En rouge, chaque cause et son remède. Une erreur 429 signale un quota dépassé.
dir: TB
node q "Combien d'unités\nsont touchées ?" plain
node u "Une seule\nque fait-elle ?" plain
node p "Beaucoup, ensemble\nque partagent-elles ?" plain
node bl "Bloquée\naccorder les droits d'avance" danger
node bo "Boucle\ncouper, revoir le critère" danger
node ba "Base cassée\narrêter, réparer main" danger
node rl "Rate limit\néchelonner les départs" danger
q -> u
q -> p
u -> bl "attend une réponse"
u -> bo "même appel répété"
p -> ba "même test rouge"
p -> rl "mêmes erreurs 429"
```

| Panne | Signature dans les données | Cause habituelle | Remède |
|---|---|---|---|
| Travail en double (*duplicate work*) | Deux unités écrivent les mêmes fichiers, avec des diffs semblables | Les unités se recouvrent, ou deux agents ont pris la même tâche | Une seule unité par fichier, et une tâche marquée « prise » avant de commencer |
| Boucle | Le même appel d'outil revient, les tokens montent, le diff ne change pas | Le critère de fin est inatteignable, ou un test est cassé hors du périmètre | Couper après N répétitions, corriger le critère |
| Dérive de périmètre | Le diff touche des fichiers absents de la fiche, ou fait plus de cinq fois la taille médiane | La fiche est vague, ou le contrat incomplet | Contrôler le périmètre (hook et CI), compléter le contrat |
| Agent bloqué | Aucun événement depuis X minutes, et le statut « attend une réponse » | Personne ne répond à une demande d'autorisation, ou une dépendance n'est pas fusionnée | Accorder les droits d'avance, attendre les dépendances avant de lancer |
| Conflits en série | Le même fichier revient dans la plupart des conflits | Un fichier chaud a été oublié | Le retirer aux agents, le générer à l'intégration |
| Échec corrélé | Beaucoup d'unités échouent sur le **même** test au même moment | `main` est cassé, ou le contrat est faux | Arrêter la flotte, réparer la base, repartir |

::: trap Lent n'est pas bloqué
Un agent silencieux peut attendre une autorisation, un build de vingt minutes ou la fin d'une erreur 429. Regarde son dernier événement avant de le relancer : s'il attend après une erreur 429, une relance ajoute une requête à un quota déjà dépassé.
:::

L'échec corrélé mérite un disjoncteur (*circuit breaker*) : si plus d'un tiers des unités échouent de la même façon, l'orchestrateur suspend les départs. Sans lui, vingt agents dépensent chacun une heure à contourner la même base cassée, et certains désactivent le test.

### Les métriques qui comptent

- **Taux de merge** : PR fusionnées ÷ unités lancées. S'il baisse, le découpage ou les fiches sont en cause.
- **Coût par PR fusionnée**, et pas par PR ouverte : les tokens des unités jetées comptent.
- **Durée en file**, de « CI verte » à « fusionné » : si elle s'allonge, la revue ou la file de merge est saturée.
- **Rebases par PR** et **conflits par fichier** : ils mesurent la qualité du découpage.
- **Taux de rollback à 14 jours** : une vitesse payée en incidents n'est pas un gain.

Le nombre de PR ouvertes, de lignes produites ou d'agents actifs ne mesure que l'activité. Une flotte qui boucle peut faire monter les trois.

::: case Vingt agents, neuf PR fusionnées
**Situation.** Une équipe migre 60 services vers un nouveau client HTTP avec 20 agents, chacun dans son worktree. Au bout de trois heures, 41 PR ont été ouvertes : 9 sont fusionnées, les 32 autres sont en conflit. Le responsable propose de passer à 40 agents pour rattraper le retard. La CI répond en 12 minutes et le quota API est utilisé à 35 %.

**Ce qu'on élimine.** Le quota et la CI ont de la marge, donc la production de code ne limite pas. Les worktrees jouent leur rôle : aucun agent n'a perdu de fichier. Le problème est entre les PR et `main`.

**Ce qu'on vérifie.** On compte les conflits par fichier. `pnpm-lock.yaml` apparaît dans 88 % des cas et `libs/http/index.ts` dans 31 %. Chaque agent ajoute la dépendance lui-même et réexporte son adaptateur dans le même index. Dès qu'une PR est fusionnée, les autres sont à rebaser : 4,2 fois par PR en moyenne. La flotte dépense plus à rebaser qu'à migrer.

**Décision.** On suspend les départs. Une PR unique ajoute la dépendance, régénère le lockfile et fige l'export du client. Une fois qu'elle est fusionnée, le périmètre des unités est réduit à `services/<nom>/**`, contrôlé par un hook et par un check de CI. Un agent d'intégration rebase les branches ouvertes en prenant la version de `main` pour ces deux fichiers. Les PR suivantes passent par une file de merge. La flotte repart avec 8 agents, ce que la revue peut absorber.

**Ce qu'on n'a pas fait.** Quarante agents auraient quadruplé les paires en conflit. Un « ne touche pas au lockfile » dans le prompt aurait réduit le symptôme sans garantie, et les agents auraient toujours eu besoin de la dépendance.
:::

## Pièges d'examen

- **« Ajouter des agents »** alors que l'énoncé décrit une file d'attente en CI, en revue ou au merge : le goulot est là.
- **« Les worktrees évitent les conflits »** : ils évitent l'écrasement pendant le travail. Les conflits reviennent au merge si deux unités écrivent le même fichier.
- **« Chaque branche est verte, donc on peut fusionner »** : le conflit sémantique n'apparaît que sur le résultat combiné, donc dans une file de merge.
- **« Demander aux agents de se coordonner »** pour un fichier partagé. Mieux vaut supprimer le partage.
- **Relancer les unités rouges une par une** quand elles échouent toutes sur le même test. La cause est commune : répare la base.
- **Une agent team pour une tâche répétitive** : des unités indépendantes n'ont rien à se dire. Un script fait mieux et se relance.
- **Mesurer les PR ouvertes**, au lieu du coût et du délai des PR fusionnées.

## Fiche de révision

| À savoir | Règle ou repère |
|---|---|
| Conditions du fan-out | Le travail est découpable, vérifiable et fusionnable |
| Découpage | Un seul agent écrit chaque fichier, et le contrat est fusionné avant |
| Fichiers chauds | Lockfile, registre et migrations sont retirés aux agents et traités à l'intégration |
| Pilote | Deux ou trois unités variées, puis corriger la fiche, les tests et le contrat avant le reste |
| Taille d'une unité | Un diff relu d'une traite, sous 400 lignes environ |
| Worktree | Isole les fichiers et la branche, pas les ports, la base ni les droits |
| Avant une vague | Fusionner le contrat, faire un `git fetch`, puis lancer |
| Qui pilote | Sous-agents : Claude. Agent team : un agent chef. Dynamic workflow : un script. Agent view : toi |
| Rejouer la flotte | L'état se lit dans Git, le nom de branche dérive de l'unité |
| Conflits | Textuel (git le voit), sémantique (file de merge), d'intention (découpage et revue). Leur nombre suit le carré des PR ouvertes |
| Agent d'intégration | Il reçoit les deux fiches et les deux diffs, et rend la main si le contrat est en cause |
| Conflits répétés sur un fichier | Redécouper, au lieu de résoudre à chaque fois |
| Taille utile | Débit du goulot ÷ débit d'un agent |
| Échec corrélé | Le même test est rouge partout : arrêter la flotte, réparer la base |

**Le réflexe** : avant d'ajouter un agent, demande quelle étape limite le débit et quel fichier revient dans les conflits.
