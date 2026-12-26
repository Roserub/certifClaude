---
id: flotte-parallele
title: Lancer une flotte d'agents sur du code
summary: Découper une grosse tâche en unités indépendantes, les isoler, les intégrer dans le bon ordre et repérer les pannes de la flotte.
intro: "Une flotte, ce sont plusieurs agents qui codent en même temps. Le gain de temps n'existe que si leur travail s'assemble sans conflit."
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

- Une flotte (*fleet*) est un groupe d'agents qui travaillent en même temps. Elle accélère un travail **découpable, vérifiable et fusionnable**. S'il manque une des trois propriétés, elle produit surtout du travail à refaire.
- Le découpage suit les **frontières de fichiers et de contrats** : un seul agent écrit un fichier donné, et l'interface partagée est fusionnée **avant** le lancement en parallèle (*fan-out*).
- Un worktree est une copie de travail git propre à chaque agent. Il isole les fichiers et la branche, mais ni les ports, ni la base de données, ni les identifiants.
- L'intégration suit l'ordre des dépendances, passe par une file de merge (*merge queue*) et teste le résultat **combiné**.
- Le nombre d'agents utiles est fixé par le goulot d'étranglement (*bottleneck*), l'étape la plus lente : souvent la CI ou la revue. Au-delà, tu fabriques une file d'attente.
- Les pannes typiques d'une flotte sont le travail en double, la boucle, la dérive de périmètre (*scope creep*), l'agent bloqué et l'échec corrélé (*correlated failure*).

## Quand le fan-out vaut le coup

Une équipe doit remplacer un client HTTP maison par une bibliothèque standard, dans les 60 services d'un même dépôt (*monorepo*). Un seul agent y passerait la journée, et son contexte se remplirait bien avant la fin. Ici, chaque service est une **unité** (*work unit*), la part de travail confiée à un agent. Soixante unités presque identiques, chacune avec ses tests, se prêtent très bien au **fan-out** : les distribuer à plusieurs agents qui travaillent en même temps.

Prends maintenant une refonte du modèle de données au cœur de ce même monorepo. Chaque choix dépend du précédent. Dix agents risqueraient de produire dix schémas de données incompatibles. Un seul agent, avec un bon plan, est le meilleur choix.

| Question à poser | Si oui | Si non |
|---|---|---|
| Les unités touchent-elles des fichiers différents ? | Le fan-out est possible | Travailler en série, ou extraire d'abord la partie commune |
| Chaque unité a-t-elle un test qui dit « fini » sans humain ? | L'agent peut travailler seul jusqu'au bout | Écrire le test d'abord |
| Une unité peut-elle être fusionnée seule sans casser `main` ? | Ouvrir une PR (*pull request*) par unité | Garder le nouveau code inactif derrière un feature flag, ou écrire d'abord une couche de compatibilité |
| Le résultat d'une unité change-t-il le plan des autres ? | Travailler par vagues, avec un point de contrôle | Tout lancer d'un coup |

::: key
Le parallélisme augmente la dépense de tokens et les occasions de conflit. Il ne fait gagner du temps que si les unités sont indépendantes.
:::

## Découper par fichiers et par contrats

La règle de base tient en une phrase : **un seul agent écrit un fichier à un instant donné**. C'est le principe du *single writer* des systèmes distribués. Lire à plusieurs ne pose pas de problème. Deux agents qui écrivent le même fichier risquent un conflit, ou pire, deux changements corrects séparément et faux ensemble.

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
| Lockfile | Les agents n'y touchent pas. Une seule étape ajoute les dépendances et le régénère |
| Registre, index, table de routage | Chaque unité a son fichier, découvert automatiquement ou assemblé au build |
| Migrations de base de données | L'orchestrateur, qui lance les agents, attribue les numéros. Sinon, une seule unité possède le schéma |
| Changelog | Chaque PR ajoute un fragment, assemblé à la release |
| Code généré, snapshots de tests | On les régénère après le merge, sans jamais les fusionner à la main |

### La fiche que reçoit chaque agent

Un sous-agent part d'un contexte neuf, sauf un *fork*, qui copie la conversation. Il reçoit en général le `CLAUDE.md`, mais il ne connaît ni la discussion ni le travail des autres agents. Donne-lui une fiche complète (*task spec*), versionnée dans le dépôt. En voici une. Son format est libre : ce sont tes agents et tes scripts qui la lisent.

```yaml
id: billing-http-client
but: Remplacer LegacyHttp par StdClient dans services/billing
peut_ecrire: ["services/billing/**"]
interdit: ["pnpm-lock.yaml", "libs/contracts/**"]
depend_de: [contrat-std-client]
avant_de_commencer: "pnpm install --frozen-lockfile"
fini_quand:
  - "pnpm --filter billing test passe"
  - "aucune occurrence de LegacyHttp dans services/billing"
si_bloque: >
  Si le contrat ne suffit pas, arrête-toi et décris le manque.
  Ne modifie pas libs/contracts.
budget: { max_tours: 60 }
```

Les deux lignes les plus rentables sont `interdit` et `si_bloque`. Sans elles, un agent serviable « répare » le contrat partagé et casse les autres unités.

L'agent peut oublier une consigne. Ajoute donc deux contrôles imposés hors du modèle. Un hook `PreToolUse` refuse tout de suite une écriture hors périmètre. Un check de CI requis compare ensuite le diff final au périmètre **lu sur la branche de base**. Ce check voit aussi les écritures faites par le shell, comme un `sed -i`. Impose une revue humaine sur le fichier qui le définit : sinon, une PR pourrait modifier le check qui la contrôle.

```bash
# Check requis : échoue si la PR sort du périmètre de son unité ($UNIT)
# Le fichier .regex contient une ligne comme ^services/billing/
# grep . retire les lignes vides, qui laisseraient tout passer, et échoue s'il ne reste rien
git show "origin/main:.fleet/$UNIT.regex" | grep . > /tmp/scope || exit 1
# --no-renames : un fichier déplacé compte aussi à son ancien emplacement
git diff --no-renames --name-only origin/main...HEAD > /tmp/files || exit 1
if grep -vE -f /tmp/scope /tmp/files; then
  echo "Fichiers hors périmètre pour $UNIT" >&2; exit 1
fi
```

### Le pilote avant la flotte

Une erreur dans la fiche se répète dans chaque unité. Lance donc d'abord un **pilote** (*pilot*) : deux ou trois unités représentatives, dont la plus difficile. Relis leurs diffs en entier, puis corrige la fiche, les tests et le contrat. Lance le reste quand une unité neuve passe sans retouche humaine.

::: example Ce que rapporte un pilote de trois unités
Pour 60 services, une unité coûte 1,50 $ et 10 minutes de revue. La fiche oublie de fixer le timeout du nouveau client. Sans pilote, on le découvre après 90 $ et 10 heures de revue, avec 60 PR à refaire. Avec un pilote, cet oubli coûte 4,50 $ et 30 minutes. (Chiffres d'exemple.)
:::

Le pilote donne aussi les vrais chiffres du dimensionnement : durée d'une unité, coût, temps de revue. Il vérifie enfin la **taille d'une unité**, qui se mesure au diff : une personne doit pouvoir le relire d'une traite. Vise par exemple moins de 400 lignes, comme dans le [module sur la revue](#/m/revue-responsabilite). Au-dessus, coupe par dossier ou par étape. Regroupe à l'inverse les unités de 20 lignes, car chaque PR passe en CI et en revue.

## Isoler avec des worktrees

Un **worktree** git est un second dossier de travail, sur sa propre branche, qui partage l'historique du dépôt. Chaque agent travaille dans le sien, au lieu d'écraser les fichiers non commités d'un autre. Dans Claude Code, tu l'obtiens avec `claude --worktree <nom>` pour une session, et `isolation: "worktree"` pour un sous-agent. Une session lancée en arrière-plan avec `claude --bg` en reçoit un par défaut, avant de modifier un fichier. Une session ouverte que tu passes en arrière-plan avec `/background` continue d'écrire là où elle travaillait.

```flow
title: Un worktree sépare les fichiers et la branche, pas le reste
caption: Comme deux pods sur un même nœud avec un hostPath commun : ce n'est pas une frontière de sécurité.
dir: TB
node a "Worktree A\nses fichiers\nsa branche" ok
node b "Worktree B\nses fichiers\nsa branche" ok
node m "Commun aux deux\nhistorique git, ports, réseau,\nbase, identifiants,\ncaches, quotas" danger
a <-> m
b <-> m
```

| Ressource commune | Risque | Isolation |
|---|---|---|
| Ports, serveurs de dev | Les tests d'un agent parlent au serveur d'un autre | Un port calculé à partir de l'identifiant d'unité |
| Base de données, files de messages | Deux migrations se croisent, les données de test se mélangent | Une base ou un schéma par worktree |
| Cache de build | Un agent réutilise le résultat périmé d'un autre | Un dossier de cache par worktree |
| Quotas d'API | Un agent gourmand ralentit les autres, et parfois la production | Des départs échelonnés, un plafond par agent |
| Autorisations Claude Code | « Oui, ne plus demander », accepté pour une commande, vaut dans tous les worktrees du dépôt, sauf sous Windows. Pour une modification de fichier, l'accord ne dure que la session | Des droits fixés d'avance dans les réglages du projet |
| Réseau, identifiants, `$HOME` | Un agent agit avec les droits de tous | Une sandbox, un conteneur ou une session cloud par agent |

Les autres protections sont dans [l'exécution sans surveillance](#/m/sans-surveillance) et [les garde-fous](#/m/garde-fous).

### Ce qui manque dans un worktree neuf

Un worktree neuf ne contient que les fichiers suivis par git. Il lui manque donc deux choses, et les tests échouent sans raison apparente :

- **La configuration ignorée par git**, comme `.env`. Le fichier `.worktreeinclude`, au format de `.gitignore`, liste les fichiers que Claude Code copie dans les worktrees qu'il crée. N'y mets que des secrets de test.
- **Les dépendances installées**, comme `node_modules` ou un environnement virtuel Python. Prévois une étape d'installation avant le travail de l'agent, dans la fiche ou dans le script qui le lance. Pars du lockfile sans le modifier, avec `npm ci` ou `pnpm install --frozen-lockfile`.

### De quel commit part chaque agent

Le réglage `baseRef`, dans `settings.json`, en décide. Ses deux voisins règlent ce que contient le dossier de l'agent :

```json
{
  "worktree": {
    "baseRef": "fresh",
    "sparsePaths": [".claude", ".fleet", "services", "libs/contracts"],
    "symlinkDirectories": ["node_modules"]
  }
}
```

- `baseRef: "fresh"`, la valeur par défaut, part de la branche par défaut du dépôt distant, souvent `main`. `"head"` part de ton `HEAD` local, avec tes commits non poussés.
- `sparsePaths` n'écrit sur disque que les dossiers listés et les fichiers de la racine, ce qui aide dans un gros monorepo. La liste vaut pour tous les worktrees de la session : mets-y les dossiers de toutes les unités, celui des fiches, et `.claude`, qui contient les réglages et les règles du dépôt.
- `symlinkDirectories` remplace un dossier lourd par un lien symbolique vers celui de ton dépôt principal, ce qui évite l'installation. Réserve ce raccourci aux flottes où aucun agent n'installe de paquet : un ajout modifierait le dossier de tous.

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

Une question départage les options : **qui pilote ?**

| Mécanisme | Qui pilote | Isolation des fichiers | À choisir quand |
|---|---|---|---|
| Sous-agents | Claude, dans la conversation | Un worktree chacun, si tu le demandes | Tu délègues quelques tâches dont seul le résumé compte |
| Agent team | Un agent chef (*lead*), qui répartit le travail et échange des messages | **Aucune** : à toi de répartir les fichiers | Les agents doivent échanger ou se contredire |
| Dynamic workflow | Un script | Un worktree par agent, si le script le demande | Des dizaines d'unités se ressemblent, surtout si l'opération se refera |
| Sessions en arrière-plan et agent view | Toi | Un worktree par session lancée en arrière-plan, par défaut | Tu veux suivre plusieurs tâches sans lien sur un seul écran |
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

**Sous-agents.** Chacun a son propre contexte et ne renvoie que son rapport. Tous les rapports arrivent dans la conversation qui les a lancés : cinquante rapports détaillés rempliraient son contexte. La commande `/batch` applique ce mécanisme à un grand changement : elle le découpe en 5 à 30 unités, te soumet le plan, puis confie chaque unité à un sous-agent dans son worktree.

**Agent teams** (fonction expérimentale, désactivée par défaut, absente de `claude -p`). Un chef et des coéquipiers (*teammates*), tous des sessions complètes, s'écrivent directement. Ils peuvent aussi partager une liste de tâches avec dépendances. Avec les modèles récents, cette liste est désactivée par défaut : la variable `CLAUDE_CODE_ENABLE_TODO_TOOLS=1` l'active. Deux hooks imposent un contrôle qualité en sortant avec le code 2. `TeammateIdle` renvoie au travail un coéquipier qui allait s'arrêter. `TaskCompleted`, utile seulement avec la liste, empêche de marquer une tâche terminée tant que ses tests sont rouges. Chaque coéquipier est une session entière, donc le coût en tokens grimpe vite.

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
  u => agent(`Applique la fiche .fleet/${u}.yaml et commite sur la branche fleet/${u}`,
             { label: u, isolation: 'worktree', schema: RAPPORT }),
  r => r?.statut === 'fait'
    ? agent(`Relis la branche ${r.branche} contre sa fiche. Cherche ce qui manque.`)
    : r,
)
return resultats.filter(Boolean)   // null : agent arrêté, ou en erreur définitive
```

`pipeline()` fait avancer chaque unité à son rythme. `parallel()` lance plusieurs agents et les attend **tous**, donc le plus lent fixe la durée. Claude Code plafonne le nombre d'agents simultanés et leur total par exécution.

**Sessions en arrière-plan.** `claude --bg "…"` lance une session qui travaille sans occuper ton terminal. `claude agents` ouvre l'**agent view**, encore en aperçu (*research preview*). Cet écran montre quelle session travaille, laquelle attend une réponse et laquelle a fini. `claude agents --json --all` donne cette liste à un script de supervision. `--all` y garde les sessions terminées.

**Sessions cloud.** Chacune tourne par défaut sur une machine virtuelle gérée par Anthropic. Dans un **projet** Claude Code (*project*, en bêta), tu décris le travail dans une seule conversation. Claude lance lui-même les sessions en parallèle et te signale celles qui ont besoin de toi.

### Rendre la flotte rejouable

Un orchestrateur peut s'arrêter : portable fermé, quota atteint, script planté. S'il garde l'avancement en mémoire, il refait tout ou oublie des unités. Un dynamic workflow enregistre ses résultats, mais seule la même session les retrouve, au besoin rouverte avec `claude --resume`. Conçois donc ton orchestrateur comme un contrôleur GitOps : l'état voulu (*desired state*) est dans les fiches, l'état observé (*observed state*) se lit dans Git, et son seul travail est de réduire l'écart.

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

Le nom de branche, dérivé de l'identifiant d'unité, sert de clé d'idempotence (*idempotency key*) : il évite de lancer deux fois la même unité. Dans un même dépôt, worktrees compris, `git worktree add -b` refuse une branche qui existe déjà. En revanche, `claude --worktree <nom>` rouvre le worktree existant sans erreur. Entre deux clones ou deux sessions cloud, chacun peut créer la branche chez lui, et le doublon n'apparaît qu'au second push, que Git refuse. L'orchestrateur regarde donc les branches distantes avant de lancer un agent.

## Intégrer : l'ordre, la file, l'agent d'intégration

Quand douze branches veulent entrer dans `main`, trois sortes de conflits t'attendent :

1. **Textuel** : deux branches modifient les mêmes lignes. Git le voit.
2. **Sémantique** (*semantic conflict*) : chaque branche est verte seule, l'ensemble est rouge. Git ne voit rien.
3. **D'intention** : deux agents ont résolu le même problème de deux façons. Tout est vert, mais le code contient deux solutions concurrentes. Le découpage évite ce conflit, la revue le trouve.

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
Dans GitHub, la file crée ses propres commits de test, qui ne sont ceux d'aucune PR. Un check requis qui ne réagit qu'à l'événement `pull_request` n'y rend jamais de résultat. La file attend son délai maximal, puis retire la PR, et la suivante aussi. Avant d'activer la file, ajoute l'événement `merge_group` au workflow de chaque check requis. Un check propre à une seule PR, comme celui du périmètre, y répond simplement « succès ».
:::

### Fusion directe ou branche d'intégration

| Stratégie | À choisir quand | À respecter |
|---|---|---|
| **Fusion directe** dans `main`, par la file. C'est le choix par défaut | Chaque unité peut être livrée seule, au besoin derrière un feature flag | Des PR petites et fréquentes |
| **Branche d'intégration** (*integration branch*) : les unités s'y réunissent, puis elle entre dans `main` | L'ensemble n'est cohérent qu'une fois complet, ou doit être validé d'un bloc | Un responsable, quelques jours au plus, `main` réintégrée souvent, tous les tests après chaque fusion |

La branche d'intégration a un risque : elle s'éloigne de `main`, et les conflits avec le travail des autres équipes arrivent tous à la fin. Soixante services migrés un par un vont donc directement dans `main`. Trois services qui doivent changer de format le même jour justifient une branche de deux jours.

**L'ordre.** Suis d'abord les dépendances. À égalité, fusionne en premier les petites PR et celles qui touchent un fichier chaud. Une PR qui reste ouverte s'éloigne de `main` : chaque heure d'attente augmente son risque de conflit.

### Résoudre un conflit

**L'agent d'intégration** (*integration agent*) répare les branches refusées par la file. Il reçoit **les deux fiches et les deux diffs**. Avec les seuls marqueurs de conflit, il ne saurait pas ce que chaque version cherchait à obtenir, et il risquerait d'en effacer une. Son mandat est étroit : dans son propre worktree, il résout le conflit sans changer le comportement ni le contrat. Il relance les tests des deux unités.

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

L'autre solution est de **jeter la branche et rejouer la fiche** sur la base à jour.

| Situation | Choix |
|---|---|
| Le conflit est court, et l'unité serait longue à refaire | Faire résoudre par l'agent d'intégration |
| L'unité est petite, le conflit étendu, ou la base a beaucoup changé | Jeter la branche, rejouer la fiche sur `main` à jour |
| Le même fichier revient dans plusieurs conflits | Suspendre les départs et **redécouper** : ce fichier va à une seule unité, ou à l'intégration |

Ce dernier cas signale un mauvais découpage. Un modèle plus puissant résoudrait le même conflit à chaque fusion, sans le faire disparaître.

## Dimensionner la flotte

Le débit (*throughput*) d'une chaîne est celui de son goulot d'étranglement. Calcule-le avant de lancer.

::: example Combien d'agents sont vraiment utiles ?
Une unité occupe un agent 40 minutes, soit 1,5 PR par heure et par agent. Avec 12 agents :

| Étape | Capacité | Calcul |
|---|---|---|
| Agents | 18 PR/h | 12 × 1,5 |
| CI (15 min, 5 jobs en parallèle) | 20 PR/h | 5 × 4 |
| Revue (10 min, 2 personnes) | **12 PR/h** | 2 × 6 |
| File de merge (4 PR testées à la fois, 15 min) | 16 PR/h | 4 × 4 |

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

- **Les rate limits.** Toute la flotte puise dans le même quota, celui de ton organisation, de ton abonnement ou de ton compte cloud. Trente agents qui démarrent ensemble peuvent l'épuiser, puis attendre tous. Échelonne les départs et garde une marge pour la production (voir [débit et capacité](#/m/debit-capacite)).
- **Le prompt caching.** Des agents identiques (même modèle, même effort, mêmes outils, même dossier) partagent un préfixe. Le cache n'est lisible qu'une fois la première réponse commencée : lance un agent, attends ce moment, puis lance les autres. Un dynamic workflow échelonne ces départs tout seul. Des agents placés dans des worktrees différents n'ont pas le même dossier, donc ils perdent ce partage.
- **La machine locale** : CPU, mémoire, disque et builds simultanés.

::: key
Quand la revue est le goulot, n'ajoute pas d'agents. Réduis la taille des PR, réserve la revue humaine aux changements risqués et automatise le reste.
:::

## Lire les pannes de flotte dans la télémétrie

Une panne de flotte se voit en comparant les agents. Mets un identifiant de flotte et d'unité sur chaque trace. Une session Claude Code lit ces identifiants dans la variable `OTEL_RESOURCE_ATTRIBUTES`. Les sous-agents d'une même session partagent cette valeur : l'attribut `agent_id` les distingue. Demande-toi ensuite **combien d'unités sont touchées**.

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
| Agent bloqué | Aucun événement depuis X minutes, et la session est à l'état `blocked` dans `claude agents --json` | Personne ne répond à une demande d'autorisation, ou une dépendance n'est pas fusionnée | Accorder les droits d'avance, attendre les dépendances avant de lancer |
| Conflits en série | Le même fichier revient dans la plupart des conflits | Un fichier chaud a été oublié | Le retirer aux agents, le générer à l'intégration |
| Échec corrélé | Beaucoup d'unités échouent sur le **même** test au même moment | `main` est cassé, ou le contrat est faux | Arrêter la flotte, réparer la base, repartir |

::: trap Lent n'est pas bloqué
Un agent silencieux peut attendre une autorisation, un build de vingt minutes ou la fin d'une erreur 429. Regarde son dernier événement avant de le relancer : s'il attend après une erreur 429, une relance ajoute une requête à un quota déjà dépassé.
:::

L'échec corrélé mérite un disjoncteur (*circuit breaker*) : par exemple, si plus d'un tiers des unités échouent de la même façon, l'orchestrateur suspend les départs. Sans lui, vingt agents peuvent perdre chacun une heure à contourner la même base cassée.

### Les métriques qui comptent

- **Taux de merge** : PR fusionnées ÷ unités lancées. S'il baisse, regarde d'abord le découpage et les fiches.
- **Coût par PR fusionnée**, unités jetées comprises.
- **Durée en file**, de « CI verte » à « fusionné » : si elle s'allonge, la revue ou la file de merge est saturée.
- **Rebases par PR** et **conflits par fichier** : ils mesurent la qualité du découpage.
- **Taux de rollback à 14 jours** : une vitesse payée en incidents n'est pas un gain.

Le nombre de PR ouvertes, de lignes produites ou d'agents actifs ne mesure que l'activité : une flotte qui boucle peut le faire monter.

::: case Vingt agents, neuf PR fusionnées
**Situation.** Une équipe migre 60 services vers un nouveau client HTTP avec 20 agents, chacun dans son worktree. Au bout de trois heures, 41 PR ont été ouvertes : 9 sont fusionnées, les 32 autres sont en conflit. Le responsable propose de passer à 40 agents pour rattraper le retard. La CI répond en 12 minutes et le quota API est utilisé à 35 %.

**Ce qu'on élimine.** Le quota et la CI ont de la marge, donc la production de code ne limite pas. Les worktrees jouent leur rôle : aucun agent n'a perdu de fichier.

**Ce qu'on vérifie.** On compte les conflits par fichier. `pnpm-lock.yaml` apparaît dans 88 % des cas et `libs/http/index.ts` dans 31 %. Chaque agent ajoute la dépendance lui-même et réexporte son adaptateur dans le même index. Dès qu'une PR est fusionnée, les autres sont à rebaser : 4,2 fois par PR en moyenne.

**Décision.** On suspend les départs. Une PR unique ajoute la dépendance, régénère le lockfile et fige l'export du client. Une fois qu'elle est fusionnée, le périmètre des unités est réduit à `services/<nom>/**`, contrôlé par un hook et par un check de CI. Un agent d'intégration rebase les branches ouvertes en prenant la version de `main` pour ces deux fichiers. Les PR suivantes passent par une file de merge. La flotte repart avec 8 agents, ce que la revue peut absorber.

**Ce qu'on n'a pas fait.** Quarante agents auraient à peu près quadruplé le nombre de paires de PR, donc les conflits. Un « ne touche pas au lockfile » dans le prompt aurait réduit le symptôme sans garantie, et les agents auraient toujours eu besoin de la dépendance.
:::

## Pièges d'examen

- **« Ajouter des agents »** alors que l'énoncé décrit une file d'attente en CI, en revue ou au merge : le goulot est là.
- **« Les worktrees évitent les conflits »** : ils évitent l'écrasement pendant le travail. Les conflits reviennent au merge si deux unités écrivent le même fichier.
- **« Chaque branche est verte, donc on peut fusionner »** : le conflit sémantique n'apparaît que sur le résultat combiné. C'est lui qu'il faut tester, avec une file de merge.
- **« Tout réunir dans une branche d'intégration, par prudence »** : elle s'éloigne de `main` et reporte les conflits à la fin. Réserve-la à un ensemble qui n'a de sens que complet.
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
| Worktree neuf | Copier la configuration avec `.worktreeinclude`, installer les dépendances depuis le lockfile |
| Avant une vague | Fusionner le contrat, faire un `git fetch`, puis lancer |
| Qui pilote | Sous-agents : Claude. Agent team : un agent chef. Dynamic workflow : un script. Agent view : toi |
| Rejouer la flotte | L'état se lit dans Git, le nom de branche dérive de l'unité |
| Stratégie de fusion | Directe dans `main` si chaque unité est livrable seule. Branche d'intégration courte si l'ensemble doit entrer d'un bloc |
| Conflits | Textuel (git le voit), sémantique (file de merge), d'intention (découpage et revue). Leur nombre suit le carré des PR ouvertes |
| Agent d'intégration | Il reçoit les deux fiches et les deux diffs, et rend la main si le contrat est en cause |
| Même fichier en conflit | Redécouper, au lieu de résoudre à chaque fois |
| Taille utile | Débit du goulot ÷ débit d'un agent |
| Échec corrélé | Le même test est rouge partout : arrêter la flotte, réparer la base |

**Le réflexe** : avant d'ajouter un agent, demande quelle étape limite le débit et quel fichier revient dans les conflits.
