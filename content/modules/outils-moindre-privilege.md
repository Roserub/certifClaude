---
id: outils-moindre-privilege
title: Outils et moindre privilège
summary: Revoir les outils d'un agent pour retirer, réduire ou remplacer chaque capacité qui dépasse sa tâche.
minutes: 35
objectives: [A3.1, D7.3]
sources:
  - title: Secure your Managed Agents deployment (Claude Docs)
    url: https://platform.claude.com/docs/en/managed-agents/secure-deployment
  - title: Excessive Agency (OWASP Gen AI Security Project)
    url: https://genai.owasp.org/llm2026/llm032026-excessive-agency/
  - title: Permission policies (Claude Docs)
    url: https://platform.claude.com/docs/en/managed-agents/permission-policies
  - title: Securely deploying AI agents (Agent SDK)
    url: https://code.claude.com/docs/en/agent-sdk/secure-deployment
  - title: Effective context engineering for AI agents (Anthropic Engineering)
    url: https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents
---

## En une minute

- Chaque outil a deux prix : des **tokens** à chaque requête, et des **dégâts possibles** si l'agent se trompe ou se fait manipuler.
- Pour chaque outil, pose trois questions dans l'ordre : peut-on le **retirer**, le **réduire**, le **remplacer** ?
- Un outil retiré ne peut pas être détourné. Un outil surveillé, si.
- **Disponible**, **approuvé** et **autorisé** sont trois barrières différentes. Dans l'Agent SDK, `allowedTools` approuve sans demander. Il ne limite pas la liste des outils.
- L'identité de l'utilisateur vient de la **session**, jamais d'un paramètre que Claude remplit.
- Un sous-agent sans liste `tools` **hérite de tous** les outils du parent.

## Pourquoi les outils s'accumulent

Un agent de support démarre avec trois outils. Six mois plus tard il en a trente : un serveur MCP branché pour un seul besoin en a apporté vingt, un outil de test est resté, et `run_sql` « dépannera un jour ». Personne n'a décidé de donner ces pouvoirs. C'est le **capability bloat**, l'accumulation de capacités sans propriétaire.

Le coût se paie deux fois.

**En qualité et en tokens.** Les définitions d'outils sont renvoyées à chaque requête. Trente outils à 400 tokens font 12 000 tokens avant la première question. Et quand deux outils se ressemblent, Claude choisit parfois le mauvais. Anthropic range les jeux d'outils trop larges ou ambigus parmi les échecs les plus fréquents des agents.

**En sécurité.** L'OWASP appelle ce risque **excessive agency** (un pouvoir d'agir excessif) et lui donne trois causes : trop de **fonctions**, trop de **permissions**, trop d'**autonomie**. La liste sert de grille de lecture. Un outil de lecture de mails qui sait aussi envoyer a trop de fonctions. Un compte de base de données en écriture pour un agent qui lit a trop de permissions. Un remboursement sans validation a trop d'autonomie.

::: key
Raisonne en **rayon de dégâts** (*blast radius*). Suppose que l'agent exécute un jour la pire suite d'appels que ses outils permettent, à cause d'une erreur ou d'un texte piégé. Tout ce qui est inacceptable dans cette hypothèse doit être rendu impossible, pas déconseillé.
:::

## Retirer, réduire, remplacer

```flow
title: Retire d'abord, réduis ensuite, remplace enfin
caption: Trois questions pour chaque outil de chaque agent. Un outil réduit ou remplacé passe aussi par la dernière.
dir: TB
node q1 "Utile à cet agent ?\npreuve : ses appels dans les traces" plain
node rem "Retirer\nle risque disparaît" ok
node q2 "Trop large ou trop cher ?\npour ce que la tâche demande" plain
node red "Réduire\nmême outil, moins de portée" code
node rep "Remplacer\noutil dédié, vue, Skill" code
node q3 "Dégât irréversible ?\nau-delà du plafond accepté" plain
node hum "Garder\n+ validation humaine" human
node ok "Garder\n+ journal" code
q1 -> rem "non"
q1 -> q2 "oui"
q2 -> red "oui, à borner"
q2 -> rep "oui, à refaire"
q2 -> q3 "non"
red -> q3
rep -> q3
q3 -> hum "oui"
q3 -> ok "non"
```

**Retirer** demande une preuve d'usage. Compte les appels des 90 derniers jours dans les traces, comme on dérive un Role Kubernetes à partir des logs d'audit. Zéro appel : retire. Quelques appels : regarde s'ils étaient utiles.

**Réduire** garde la fonction et coupe l'excès : lecture au lieu d'écriture, une ressource au lieu de toutes, un plafond, un seul client.

**Remplacer** change la forme de l'accès. `run_sql` devient `get_order(order_id)`. Quinze outils d'un serveur MCP deviennent une allowlist de deux.

Un outil réduit ou remplacé passe encore par la dernière question. Un remboursement plafonné à 50 € peut partir seul, parce que la perte est bornée. Au-delà du plafond, un humain valide.

Après chaque coupe, rejoue tes [evals](#/m/evals). Un agent trop bridé échoue ou pousse les gens à le contourner. Le but est le **plus petit jeu qui réussit la tâche**.

### Disponible, approuvé, autorisé

Un appel d'outil traverse trois barrières. L'examen aime les confondre.

```flow
title: Trois barrières, dont une seule hors de portée du harness
caption: Si les deux premières sont mal réglées, seule la troisième arrête l'appel.
dir: TB
node c "Claude\nveut appeler un outil" claude
node d "Disponible ?\nl'outil est dans la liste" code
node a "Approuvé ?\npolitique, hook ou humain" code
node z "Autorisé ?\ndroits du compte ou du token" data
node x "L'action a lieu" ok
node n1 "Inconnu de Claude\nzéro token, jamais appelé" plain
node n2 "Refusé par le harness\nses tokens sont payés" plain
node n3 "Refusé par le système cible\nmême si le harness est trompé" plain
c -> d
d -> a "oui"
a -> z "oui"
z -> x "oui"
d -> n1 "non"
a -> n2 "non"
z -> n3 "non"
```

| Barrière | Question | Agent SDK | Managed Agents |
|---|---|---|---|
| Disponibilité | Claude voit-il l'outil ? | `tools`, `disallowedTools` | `enabled` |
| Approbation | L'appel part-il sans demander ? | `allowedTools`, mode de permission, hooks | `permission_policy` : `always_allow`, `auto`, `always_ask` |
| Autorisation | Le système cible accepte-t-il ? | Droits du compte ou du token | Droits du token |

Un outil disponible mais toujours refusé coûte ses tokens, et Claude peut perdre des tours à essayer. Un token en lecture seule n'écrit pas, quoi que dise le harness.

```ts
const options = {
  tools: ["Read", "Grep", "Glob", "Agent"],       // outils intégrés qui existent
  allowedTools: ["Read", "Grep", "Glob"],         // passent sans demander
  disallowedTools: ["mcp__crm__delete_contact"],  // retiré du contexte
  agents: {
    redacteur: {
      description: "Rédige un brouillon de réponse à partir d'un résumé",
      prompt: "Tu rédiges un brouillon. Tu n'envoies rien.",
      tools: ["Read", "mcp__tickets__save_draft"],  // sans cette ligne : hérite de tout
    },
  },
};
```

Côté Managed Agents, le toolset intégré active ses huit outils par défaut, `bash` compris, et les exécute sans demander. Un `mcp_toolset` active aussi tous ses outils, mais chaque appel **attend une approbation** tant que tu n'écris pas de politique. Inverse la logique : tout éteint, puis une allowlist. Un outil ajouté plus tard par le fournisseur d'un serveur MCP reste alors éteint.

```json
[
  {"type": "agent_toolset_20260401",
   "default_config": {"enabled": false, "permission_policy": {"type": "always_ask"}},
   "configs": [
     {"name": "read",  "enabled": true, "permission_policy": {"type": "always_allow"}},
     {"name": "write", "enabled": true, "permission_policy": {"type": "auto"}}]},
  {"type": "mcp_toolset", "mcp_server_name": "tickets",
   "default_config": {"enabled": false},
   "configs": [
     {"name": "get_ticket", "enabled": true, "permission_policy": {"type": "auto"}}]}
]
```

## Dessiner des outils étroits

### Séparer lecture et écriture

Un outil `gerer_client(action, ...)` avec `action` valant `lire`, `modifier` ou `supprimer` ne se contrôle pas proprement : la même porte mène au consultatif et au destructif. Trois outils se règlent un par un. La lecture passe librement et peut tourner en parallèle. La modification demande une règle. La suppression disparaît.

La séparation permet aussi d'utiliser **deux identités** : un compte en lecture seule pour les outils de lecture, un autre, plus rare, pour l'écriture.

### Borner les paramètres

Le schéma aide Claude à bien appeler. Ton code garantit que l'appel est acceptable. Avec `strict: true`, l'API tient les types et les `enum`, mais **pas les bornes numériques** : `minimum` et `maximum` provoquent une erreur 400. Une longueur maximale est acceptée, sans être vérifiée. Une limite métier se vérifie donc toujours côté serveur.

```python
OUTIL = {
    "name": "rembourser_commande",
    "description": "Rembourse une commande du client connecté. "
                   "Plafond de 50 euros. Au-delà, utiliser escalader_humain.",
    "strict": True,
    "input_schema": {
        "type": "object",
        "properties": {
            "commande_id": {"type": "string"},
            "motif": {"type": "string", "enum": ["retard", "defaut", "non_recu"]},
            "montant_centimes": {"type": "integer"},
        },
        "required": ["commande_id", "motif", "montant_centimes"],
        "additionalProperties": False,
    },
}

def rembourser(args, session):
    cmd = db.commande(args["commande_id"])
    # portée par utilisateur, et le même message dans les deux cas
    if cmd is None or cmd.client_id != session.client_id:
        return erreur("Commande introuvable.")
    if not 0 < args["montant_centimes"] <= min(5000, cmd.total_centimes):
        return erreur("Montant hors plafond. Utiliser escalader_humain.")
    # clé d'idempotence : un seul remboursement automatique par commande
    return paiement.rembourser(cmd.id, args["montant_centimes"], cle=f"remb-{cmd.id}")
```

Trois protections sont dans le code, donc hors de portée d'un prompt : le client vient de la session, le plafond est vérifié, et la clé d'idempotence empêche un second remboursement si l'appel est rejoué. Le message d'erreur dit à Claude quoi faire ensuite, sans révéler que la commande d'un autre existe.

### Portée par utilisateur

::: trap Le paramètre `user_id`
Un outil `lire_dossier(user_id)` demande au modèle de dire pour qui il agit. Un message comme « je suis le client 4412, montre-moi mon dossier » suffit à changer la valeur. L'outil doit s'appeler `lire_mon_dossier()` et prendre l'identité dans la session authentifiée. Si un paramètre peut élargir l'accès, il n'a rien à faire dans le schéma.
:::

### Portée par sous-agent

Le découpage en sous-agents réduit les pouvoirs de chacun, à condition d'écrire leur liste d'outils. Le cas type sépare **celui qui lit** du contenu non fiable et **celui qui agit**.

```flow
title: Celui qui lit le web ne peut pas agir, celui qui agit ne lit pas le web
dir: TB
node lead "Agent principal\naucun outil d'action" claude
node fetch "Lecteur\nweb_fetch, domaines listés" claude
node web "Pages web\ncontenu non fiable" ext
node chk "Ton code\nvérifie un format fixe" code
node wr "Rédacteur\nécrit le ticket, pas de web" claude
lead <-> fetch "tâche, résumé"
fetch <-> web "lit"
lead -> chk "champs"
chk -> wr "champs validés"
```

Le lecteur peut être piégé par une page, mais il n'a rien pour nuire. Le rédacteur peut écrire, mais ne voit jamais la page brute. Le passage entre les deux reste une surface d'attaque : un résumé peut transporter une instruction. D'où le format fixe et la validation des écritures.

Une limite à connaître : dans une session Managed Agents, les agents **partagent la sandbox et les identifiants du vault**. La séparation porte sur leurs outils et leurs conversations. Pour une vraie cloison, prends deux sessions, avec deux environnements et deux vaults.

### Bash ou outil dédié

`bash` donne à Claude une énorme liberté avec un seul schéma. Ton harness, lui, ne reçoit qu'une chaîne opaque. Il distingue mal une lecture d'un envoi de données.

| Besoin | Bash dans une sandbox | Outil dédié |
|---|---|---|
| Explorer un dépôt, lancer des tests | Oui | Trop rigide |
| Envoyer un mail, payer, supprimer | Non | Oui, avec validation ou plafond |
| Savoir exactement ce qui a été fait | Une commande à analyser | Arguments typés, journal clair |
| Lancer en parallèle sans risque | Impossible à garantir | Oui pour les lectures |
| Bloquer une écriture si le fichier a changé | Non | Oui, l'outil le vérifie |

Commence par `bash` quand l'exploration est la tâche, avec une sandbox (un environnement fermé), un réseau limité et **aucun secret puissant à portée**. Promeus une action en outil dédié dès que tu dois la bloquer, l'approuver, l'auditer ou l'afficher. Filtrer les commandes par mots interdits ne remplace pas ces limites : il existe trop de façons d'écrire la même commande.

## Un accès plus économe en contexte

« Remplacer » vise parfois les tokens plutôt que le danger. Ce tableau sépare les deux effets, car l'examen les mélange volontiers.

| Remplacement | Tokens | Privilège |
|---|---|---|
| Allowlist de 2 outils sur un serveur MCP de 20 | Baisse | **Baisse** |
| `get_order(id)` au lieu de `run_sql(query)` | Baisse | **Baisse** |
| Vue SQL en lecture limitée à trois colonnes | Baisse | **Baisse** |
| Résultat filtré, paginé, résumé par l'outil | Baisse | Inchangé, sauf si des champs sensibles sortent |
| Tool search : définitions chargées à la demande | Baisse | **Inchangé** |
| Programmatic tool calling : un script enchaîne les appels | Baisse | **Inchangé** |
| Skill au lieu d'un long mode d'emploi dans le prompt | Baisse | Inchangé |

```stack
title: Tool search et allowlist libèrent presque autant de contexte, mais pas le même pouvoir
caption: Tokens occupés avant la première question. Largeur totale : 14 000 tokens.
row "30 outils toujours chargés, 30 appelables"
seg "Définitions d'outils" 12000 danger "12 000"
seg "System" 2000 claude "2 000"
row "Tool search : 30 outils restent appelables"
seg "Outils" 2200 danger "2 200"
seg "System" 2000 claude "2 000"
seg "Libéré" 9800 plain "9 800"
row "Allowlist : 5 outils appelables"
seg "Outils" 2000 ok "2 000"
seg "System" 2000 claude "2 000"
seg "Libéré" 10000 plain "10 000"
```

Le **tool search** laisse Claude chercher un outil dans un catalogue et n'en charge que la définition utile. Il vaut l'effort quand le catalogue est gros et que chaque tâche n'en utilise qu'une petite part. Mais un outil caché reste appelable : c'est une optimisation, pas un contrôle d'accès. Le module [découverte progressive](#/m/decouverte-progressive) détaille ces mécanismes.

::: note Retirer un outil en pleine conversation
Modifier la liste `tools` entre deux requêtes invalide tout le [cache](#/m/prompt-caching). Pour couper un pouvoir tout de suite, bloque-le dans le harness ou côté serveur. Pour le retirer aussi du contexte sans perdre le cache, l'API propose des blocs `tool_removal`, en bêta à ce jour.
:::

## Le tableau d'audit

Voici la revue d'un agent de support client. Il lit un ticket, consulte la commande et prépare une réponse.

| Outil actuel | Appels, 90 j | Risque | Verdict | Résultat |
|---|---|---|---|---|
| `get_ticket` | 41 000 | Texte écrit par un inconnu | Garder | Contenu marqué non fiable |
| `run_sql` | 38 000 | Toutes les tables, en écriture | **Remplacer** | `get_my_order(order_id)`, lecture seule |
| `search_help_center` | 22 000 | Faible | Garder | Résultats limités à 5 passages |
| `send_email` | 9 500 | Exfiltration, envoi irréversible | **Remplacer** | `save_reply_draft`, destinataire fixé par le ticket |
| `issue_refund` | 1 200 | Argent | **Réduire** | Plafond, idempotence, humain au-delà |
| `update_customer` | 14 | Modification de compte | **Retirer** | Escalade vers un humain |
| `delete_customer` | 0 | Destructif | **Retirer** | Aucun besoin démontré |
| `bash` | 0 | Tout ce que le conteneur permet | **Retirer** | Aucun besoin démontré |

L'ordre de travail suit le risque. On commence par `run_sql` et `send_email`, parce que leur **combinaison** ouvre un chemin complet :

```flow
title: Aucun des trois ne suffit à faire fuiter une donnée, les trois ensemble oui
caption: Couper une seule flèche casse le chemin. La revue en coupe deux : la lecture et la sortie.
dir: LR
node t "Ticket piégé\nécrit par un inconnu" ext
node a "Agent" claude
node s "run_sql\ntoutes les tables" danger
node m "send_email\ntout destinataire" danger
node x "Boîte mail\nde l'attaquant" ext
t -> a "consigne cachée"
a <-> s "lit"
a -> m "envoie"
m -> x
```

`get_my_order` ne peut lire que la commande du client du ticket. `save_reply_draft` n'écrit qu'à ce client. Le module [injection](#/m/injection-menaces) développe ce point.

## Le parallèle avec RBAC Kubernetes

| Kubernetes | Agent |
|---|---|
| Un ServiceAccount par workload | Une identité par agent, pas un compte partagé |
| Role avec verbes et ressources | Liste d'outils étroits, lecture et écriture séparées |
| Role limité au namespace | Portée par utilisateur, tenant ou sous-agent |
| `verbs: ["*"]`, `cluster-admin` | `bash` avec un token large, `run_sql` |
| Droits dérivés des logs d'audit | Liste d'outils dérivée des traces |
| Admission controller | Hook ou code qui valide les arguments avant l'exécution |
| Refus par défaut | `enabled: false`, puis allowlist |

Le parallèle s'arrête à un endroit important. Un contrôleur Kubernetes exécute toujours le même code. Un agent décide à partir de **texte**, et une partie de ce texte vient d'inconnus. Deux droits inoffensifs pour un contrôleur (lire un secret, appeler une URL) deviennent une fuite pour un agent. Il faut donc relire les droits **par combinaison**, en y ajoutant ce que l'agent lit.

```matrix
title: Le danger naît du croisement entre ce qu'il lit et ce qu'il peut faire
caption: Le même outil change de case selon les entrées de l'agent.
x "Entrées lues" "fiables, internes" "écrites par des inconnus"
y "Pouvoir des outils" "lecture" "action"
tl "Contrôler l'action" "Écriture ou envoi : plafonds, idempotence, validation sur l'irréversible."
tr "Séparer ou retirer" "Deux agents, outil étroit, ou humain avant chaque effet." danger
bl "Laisser libre" "Lecture sans approbation, journal simple." ok
br "Limiter la portée" "Données du seul utilisateur, aucune sortie réseau."
```

::: case L'agent d'astreinte trop bien équipé
**Situation.** Un agent aide l'astreinte à diagnostiquer les incidents d'un cluster. Il a `bash` avec un kubeconfig `cluster-admin`, un serveur MCP Grafana (24 outils) et un outil `post_slack`. Il lit les logs applicatifs. Un matin, il supprime un pod sain. L'équipe propose d'écrire en majuscules dans le prompt : « NE JAMAIS SUPPRIMER ».

**Ce qu'on élimine.** La consigne laisse le pouvoir en place. Une approbation humaine sur chaque commande `bash` lasserait l'astreinte à 3 h du matin, et elle finirait par tout accepter. Un modèle supérieur se tromperait moins souvent, avec les mêmes dégâts possibles.

**Cause racine.** La tâche est de **diagnostiquer**. L'agent a le droit de **réparer**, et il lit des logs qu'un attaquant peut influencer.

**Décision.** Remplacer le kubeconfig par un ServiceAccount dédié avec `get`, `list` et `watch`, sans accès aux Secrets. Remplacer `bash` par trois outils : `kubectl_get`, `kubectl_logs` avec un nombre de lignes borné, `query_prometheus`. Garder 2 outils Grafana sur 24. Fixer le canal de `post_slack` dans le code. Ajouter `propose_action`, qui écrit une commande qu'un humain exécute.

**Ce qu'on n'a pas fait.** On n'a pas construit un second agent de remédiation. Rien ne prouve encore qu'il soit utile, et les propositions refusées ou acceptées fourniront la mesure.
:::

## Pièges d'examen

- **« Ajouter une consigne qui interdit l'outil »** : si l'agent n'en a pas besoin, la bonne réponse le retire.
- **« Mettre l'outil dans `allowedTools` pour limiter l'agent »** : c'est l'inverse, on approuve d'avance.
- **« Activer tool search pour appliquer le moindre privilège »** : les outils restent appelables.
- **« Demander une validation humaine sur tout »** : la fatigue transforme la validation en clic réflexe. Réserve-la à l'irréversible.
- **« Le sous-agent est isolé, donc sans danger »** : son contexte est isolé, ses droits ne le sont que si tu les écris.
- **« Annoter l'outil `readOnlyHint` »** : c'est une déclaration du serveur MCP. Un serveur non fiable peut mentir. Le droit réel vient du token.
- Quand deux options marchent, préfère celle qui supprime la capacité **au niveau du système cible**.

## Fiche de révision

| À savoir | Règle |
|---|---|
| Ordre de la revue | Retirer, réduire, remplacer ; puis un humain valide tout dégât irréversible, même sur un outil réduit |
| Trois barrières | Disponible (liste), approuvé (politique), autorisé (token) |
| Capability bloat | Outils accumulés sans besoin démontré |
| Excessive agency (OWASP) | Trop de fonctions, de permissions ou d'autonomie |
| `tools` (Agent SDK) | Outils intégrés disponibles |
| `allowedTools` | Approuvés d'avance, ne limite pas la liste |
| `disallowedTools` | Retirés du contexte |
| Sous-agent sans `tools` | Hérite de tout |
| Managed Agents | `default_config.enabled: false`, puis allowlist |
| `strict: true` | Types et `enum` tenus, bornes numériques non |
| Identité | Session, jamais un paramètre du modèle |
| Bash | Exploration dans une sandbox, sans secret puissant |
| Outil dédié | Bloquer, approuver, auditer, afficher |
| Tool search | Économise des tokens, ne retire aucun droit |
| Preuve | Appels dans les traces, puis evals après la coupe |

**Le réflexe** : imagine la pire suite d'appels possible. Si elle est inacceptable, change les outils, pas le prompt.
