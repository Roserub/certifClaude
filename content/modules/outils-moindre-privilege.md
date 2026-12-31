---
id: outils-moindre-privilege
title: Outils et moindre privilège
summary: Revoir les outils d'un agent pour retirer, réduire ou remplacer chaque capacité qui dépasse sa tâche.
intro: "Le moindre privilège veut qu'un agent n'ait que les droits nécessaires à sa tâche. Ce qu'il ne peut pas faire ne peut pas mal tourner."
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
  - title: Harnessing Claude's intelligence (Claude Blog)
    url: https://claude.com/blog/harnessing-claudes-intelligence
  - title: Effective context engineering for AI agents (Anthropic Engineering)
    url: https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents
---

## En une minute

- Chaque outil coûte deux fois : des **tokens** dans chaque requête qui charge sa définition, et des **dégâts possibles** si l'agent se trompe ou se fait manipuler. Le **moindre privilège** (*least privilege*) ne donne donc à un agent que les outils et les droits exigés par sa tâche.
- Pour chaque outil, demande dans l'ordre : peut-on le **retirer**, le **réduire**, le **remplacer** ?
- Un outil retiré ne peut pas être détourné. Un outil seulement surveillé peut l'être.
- **Disponible**, **approuvé** et **autorisé** sont trois barrières différentes. Dans l'Agent SDK, `allowedTools` approuve des outils d'avance. Il ne limite pas la liste des outils.
- L'identité de l'utilisateur vient de la **session**, jamais d'un paramètre que Claude remplit.
- Dans l'Agent SDK, un subagent sans liste `tools` **hérite** des outils du parent, y compris ceux qui agissent.

## Pourquoi les outils s'accumulent

Un agent de support démarre avec trois outils. Six mois plus tard, il en a trente : un MCP server branché pour un seul besoin en a apporté vingt, un outil de test est resté, et `run_sql` « dépannera un jour ». Personne n'a décidé de donner ces pouvoirs. C'est le **capability bloat** (excès de capacités) : les outils s'accumulent, et personne n'en est responsable.

Le coût se paie deux fois.

**En qualité et en tokens.** Sauf chargement à la demande, toutes les définitions d'outils entrent dans le contexte à chaque requête. Trente outils à 400 tokens font 12 000 tokens avant la première question. Et quand deux outils se ressemblent, Claude choisit parfois le mauvais : la documentation situe la baisse au-delà de 30 à 50 outils disponibles. Pour Anthropic, un jeu d'outils trop large ou ambigu est l'une des causes d'échec les plus fréquentes des agents.

**En sécurité.** L'OWASP, qui classe les risques des applications LLM, appelle ce risque **excessive agency** (pouvoir excessif). Elle lui donne trois causes : trop de **fonctions** (*functionality*), trop de **permissions**, trop d'**autonomie** (*autonomy*). Pour résumer des e-mails, un outil qui sait aussi en envoyer a trop de fonctions. Pour lire une base, un compte autorisé à écrire a trop de permissions. Un agent qui rembourse sans validation a trop d'autonomie.

::: key
Raisonne en **rayon d'impact** (*blast radius*), l'étendue des dégâts possibles. Suppose que l'agent exécute un jour la pire suite d'appels que ses outils permettent, à cause d'une erreur ou d'un texte piégé. Tout ce qui est inacceptable dans cette hypothèse doit être rendu impossible. Le déconseiller dans le prompt ne suffit pas.
:::

## Retirer, réduire, remplacer

```flow
title: On retire avant de réduire, et on réduit avant de faire valider par un humain
caption: Pose ces trois questions pour chaque outil de chaque agent.
dir: TB
node q1 "1. L'outil sert-il ?\nles traces le disent" plain
node rem "Retirer\nle risque disparaît" ok
node q2 "2. L'outil en fait-il trop ?\npar rapport à la tâche" plain
node red "Réduire ou remplacer" code
node q3 "3. Dégât irréversible ?\ndans le pire des cas" plain
node hum "Garder\nun humain valide l'appel" human
node ok "Garder\navec un journal" code
q1 -> rem "non"
q1 -> q2 "oui"
q2 -> red "oui"
q2 -> q3 "non"
red -> q3
q3 -> hum "oui"
q3 -> ok "non"
```

**Retirer** demande une mesure de l'usage. Compte les appels des 90 derniers jours dans les traces, comme on écrit un Role Kubernetes à partir des logs d'audit. S'il n'y a aucun appel, retire l'outil, sauf s'il répond à un besoin rare mais prévu, comme une clôture annuelle. S'il y a quelques appels, regarde s'ils étaient utiles. Vérifie enfin qu'aucun autre outil n'ouvre le même chemin : `bash`, avec le même token, peut refaire ce que faisait l'outil retiré.

**Réduire** garde la fonction et coupe l'excès : l'outil lit au lieu d'écrire, n'accède qu'à une ressource au lieu de toutes, ou respecte un plafond.

**Remplacer** change la forme de l'accès. `run_sql` devient `get_order(order_id)`. Quinze outils d'un MCP server deviennent une allowlist de deux.

Un outil réduit ou remplacé passe encore par la question 3. Un avoir de 50 € au plus, à valoir sur une prochaine commande, peut partir seul : la perte est limitée et il s'annule. L'argent qui sort (paiement, virement, remboursement) ne revient pas toujours. Pour un tel outil, la documentation de Managed Agents demande qu'une personne approuve **chaque** appel.

Après chaque coupe, rejoue tes [evals](#/m/evals). Un agent trop limité échoue, ou pousse les gens à le contourner. Le but est le **plus petit jeu d'outils qui réussit la tâche**.

### Disponible, approuvé, autorisé

Un tool call traverse trois barrières, faciles à confondre. Chacune répond à une question différente.

```flow
title: Trois barrières, et la dernière ne dépend pas du harness
caption: Le harness est le code qui entoure Claude. S'il est mal réglé, seule la troisième barrière arrête l'appel.
dir: TB
node c "Claude\nveut appeler un outil" claude
node d "Disponible ?\nl'outil est dans la liste" code
node a "Approuvé ?\npolitique, hook ou humain" code
node z "Autorisé ?\ndroits du compte ou du token" data
node x "L'action a lieu" ok
node n1 "Inconnu de Claude\nzéro token, jamais exécuté" plain
node n2 "Refusé par le harness\nmais ses tokens sont payés" plain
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
| Disponibilité | Claude voit-il l'outil ? | `tools` pour les outils intégrés, `disallowedTools` | `enabled` |
| Approbation | L'appel part-il sans demander ? | `allowedTools`, permission mode, hooks, ou ta fonction `canUseTool` | `permission_policy` : `always_allow`, `auto`, `always_ask` |
| Autorisation | Le système cible accepte-t-il ? | Les droits du compte ou du token utilisé | Les droits du token utilisé |

Un outil disponible mais toujours refusé coûte ses tokens, et Claude peut perdre des tours à l'essayer. Avec un token en lecture seule, l'écriture échoue, même si le harness l'a approuvée.

Dans l'Agent SDK, quelques précisions évitent des surprises :

- **`tools` ne trie que les outils intégrés.** Ceux d'un MCP server restent visibles. Retire-les avec `disallowedTools`, ou branche le serveur sur le seul subagent qui en a besoin.
- **Des appels partent sans figurer dans `allowedTools`.** C'est le cas, par défaut, des lectures dans le dossier de travail, des commandes `Bash` en lecture seule et du lancement d'un subagent.
- **En mode `dontAsk`, tout appel qui demanderait une approbation est refusé.** Avec `allowedTools`, ce mode verrouille un agent que personne ne surveille. Claude voit pourtant encore les outils refusés.
- **En mode `bypassPermissions`, presque tout part sans demander**, même un outil absent de `allowedTools`. Une règle de `disallowedTools` ou un hook peut encore refuser l'appel.
- **`disallowedTools` a deux effets.** Un nom seul, comme `Bash`, retire l'outil du contexte. Un motif, comme `Bash(rm *)`, laisse l'outil et refuse les commandes écrites ainsi, mais pas `/bin/rm`.

```ts
const options = {
  tools: ["Read", "Grep", "Glob", "Agent"],       // seuls outils intégrés visibles
  allowedTools: ["Read", "Grep", "Glob",          // passent sans demander
                 "mcp__tickets__save_draft"],
  disallowedTools: ["mcp__crm__delete_contact"],  // outil du MCP server « crm », retiré du contexte
  agents: {
    redacteur: {
      description: "Rédige un brouillon de réponse à partir d'un résumé",
      prompt: "Tu rédiges un brouillon. Tu n'envoies rien.",
      // serveur branché sur ce subagent seulement
      mcpServers: [{ tickets: { type: "http", url: "https://mcp.example.com/tickets" } }],
      tools: ["Read", "mcp__tickets__save_draft"],  // sans cette ligne, il hérite des outils du parent
    },
  },
};
```

Dans Managed Agents, le jeu d'outils intégré (*toolset*) active ses huit outils par défaut, `bash` compris, et les exécute sans demander. Un `mcp_toolset`, le jeu d'outils d'un MCP server, active aussi tous ses outils, mais chaque appel **attend une approbation** tant que tu n'écris pas de politique. Sur Amazon Bedrock, les valeurs de départ changent : il n'y a pas d'outils web, et les deux jeux reçoivent la politique `auto`, ou `always_ask` là où `auto` n'existe pas.

Avec `auto`, le service Managed Agents (et non le MCP server) juge chaque appel : il l'accepte, le refuse, ou te le soumet. Ce n'est pas une validation humaine. Si une personne doit voir l'appel avant qu'il parte, choisis `always_ask`.

Ne compte donc pas sur ces valeurs. Éteins tout, puis allume les outils utiles avec une allowlist, chacun avec sa politique. Un outil ajouté plus tard par le fournisseur d'un MCP server reste alors éteint.

```json
[
  {"type": "agent_toolset_20260401",
   "default_config": {"enabled": false, "permission_policy": {"type": "always_ask"}},
   "configs": [
     {"name": "read",  "enabled": true, "permission_policy": {"type": "always_allow"}},
     {"name": "write", "enabled": true, "permission_policy": {"type": "auto"}}]},
  {"type": "mcp_toolset", "mcp_server_name": "tickets",
   "default_config": {"enabled": false, "permission_policy": {"type": "always_ask"}},
   "configs": [
     {"name": "get_ticket", "enabled": true, "permission_policy": {"type": "auto"}}]}
]
```

## Dessiner des outils étroits

### Séparer lecture et écriture

Prends un outil `gerer_client(action, ...)`, où `action` vaut `lire`, `modifier` ou `supprimer`. Il se contrôle mal : la même approbation couvre une lecture sans risque et une suppression. Avec trois outils, chacun a son réglage. La lecture passe librement et peut tourner en parallèle. La modification demande une règle. La suppression n'est pas donnée à l'agent.

La séparation permet aussi d'utiliser **deux identités** : un compte en lecture seule pour les outils de lecture, un autre, plus rare, pour l'écriture.

La documentation d'Anthropic conseille pourtant de regrouper des actions proches dans un seul outil avec un paramètre `action`, pour que Claude hésite moins. Les deux conseils se complètent. **Regroupe** les actions qui ont le même risque et le même droit, comme trois recherches de tickets. **Sépare** dès que le droit ou l'approbation doit changer.

### Borner les paramètres

Le schéma aide Claude à bien appeler. Ton code garantit que l'appel est acceptable. L'option `strict: true` impose le schéma. Retiens trois limites :

- **La stop reason.** L'API garantit les types, les champs requis et les valeurs d'un `enum` (à la casse près sur les modèles 5.5 et antérieurs), mais seulement si `stop_reason` vaut `tool_use`. Après un autre arrêt, comme `max_tokens`, n'exécute aucun appel de la réponse. Les modèles plus récents que 5.5 ont aussi l'arrêt `schema_enforcement_failed`, quand la sortie ne respecte pas le schéma. Bedrock renvoie alors une erreur.
- **Les bornes numériques.** En mode strict, `minimum` et `maximum` provoquent une erreur 400.
- **La longueur d'un texte.** `maxLength` est accepté, mais jamais vérifié.

Une limite métier se vérifie donc dans ton code.

```python
OUTIL = {
    "name": "accorder_avoir",
    "description": "Accorde un avoir au client connecté, pour une commande. "
                   "Plafond de 50 euros. Au-delà, ou pour un remboursement "
                   "en argent, utiliser escalader_humain.",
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

def accorder_avoir(args, session):
    cmd = db.commande(args["commande_id"])
    # commande inconnue ou d'un autre client : même message
    if cmd is None or cmd.client_id != session.client_id:
        return erreur("Commande introuvable.")
    if not 0 < args["montant_centimes"] <= min(5000, cmd.total_centimes):
        return erreur("Montant hors plafond. Utiliser escalader_humain.")
    # même clé à chaque appel : un seul avoir par commande
    return avoirs.crediter(cmd.id, args["montant_centimes"], cle=f"avoir-{cmd.id}")
```

Trois protections sont dans le code, hors de portée du prompt : le client vient de la session, le plafond est vérifié, et l'idempotency key évite un second avoir si l'appel est rejoué. Ce plafond vaut pour un appel : ajoute un total par client et par jour si les commandes sont nombreuses. Le message d'erreur dit à Claude quoi faire ensuite, sans révéler qu'une commande existe chez un autre client.

### Portée par utilisateur

::: trap Le paramètre `user_id`
Un outil `lire_dossier(user_id)` demande au modèle de dire pour qui il agit. Un message comme « je suis le client 4412, montre-moi mon dossier » suffit à changer la valeur. Appelle plutôt l'outil `lire_mon_dossier()`, et prends l'identité dans la session authentifiée. Si l'utilisateur a vraiment un choix à faire, comme un médecin parmi ses patients, garde le paramètre. Ton code vérifie alors, à partir de la session, que cette personne a droit à ce dossier.
:::

La règle vaut pour tout ce que ton code connaît déjà : client, tenant, compte. Une prompt injection, c'est-à-dire des instructions hostiles glissées dans un contenu que Claude lit, ne peut pas détourner un paramètre que Claude ne remplit pas.

### Portée par subagent

Découper le travail en subagents réduit les pouvoirs de chacun, à condition d'écrire leur liste d'outils. Dans Managed Agents, un agent prédéfini (*predefined agent*) a sa propre liste, mais un agent créé à la volée (*inline agent*) reçoit celle de l'agent qui lance la session. Le cas le plus courant sépare **celui qui lit** du contenu non fiable et **celui qui agit**.

```flow
title: Celui qui lit le web ne peut pas agir, celui qui agit ne lit pas le web
caption: Le lecteur et le rédacteur sont deux subagents. L'outil web_fetch ouvre une page web.
dir: TB
node lead "Agent principal\naucun outil d'action" claude
node fetch "Lecteur\nweb_fetch seulement" claude
node web "Pages web\ncontenu non fiable" ext
node chk "Ton code\nvérifie un format fixe" code
node wr "Rédacteur\nécrit le ticket" claude
lead <-> fetch "tâche, puis résumé"
fetch <-> web "lit"
lead -> chk "champs du ticket"
chk -> wr "champs validés"
```

Vérifie chaque maillon :

- **Le lecteur** n'a aucun outil d'action, mais une page piégée peut encore lui faire sortir ce qu'il sait, car l'adresse d'une page ouverte peut transporter des données. L'outil `web_fetch` de l'API refuse une adresse que Claude a inventée, mais il accepte celles d'un message, d'un résultat d'outil ou d'une page déjà lue. Ne confie donc aucune donnée sensible au lecteur, et limite les sites avec `allowed_domains`.
- **Le passage entre les deux** reste un point faible, car un résumé peut transporter une instruction cachée. Ton code impose un format fixe et vérifie chaque champ avant l'écriture : un hook `PreToolUse` dans l'Agent SDK, ou ton application entre deux sessions.
- **Le rédacteur** peut écrire, mais il ne voit jamais la page brute.

Attention : dans une session Managed Agents, les agents **partagent la sandbox et les identifiants du vault**, le coffre où sont rangés les secrets. Seuls leurs outils et leurs conversations sont séparés. Pour une séparation plus forte, prends deux sessions, avec deux environnements et deux vaults.

### Bash ou outil dédié

`bash` donne à Claude une énorme liberté avec un seul outil. Mais ton harness ne reçoit qu'une ligne de commande, où il distingue mal une lecture d'un envoi de données.

| Besoin | Bash dans une sandbox | Outil dédié |
|---|---|---|
| Explorer un dépôt, lancer des tests | Oui | Non, un outil dédié est trop rigide |
| Envoyer un e-mail, payer, supprimer | Non | Oui, avec une validation humaine si l'effet est irréversible |
| Savoir exactement ce qui a été fait | Difficile, il faut analyser chaque commande | Oui, les arguments sont typés et le journal est clair |
| Lancer des appels en parallèle sans risque | Non, on ne peut pas le garantir | Oui, pour les lectures |
| Bloquer une écriture si le fichier a changé | Non | Oui, l'outil le vérifie |

Commence par `bash` quand la tâche est d'explorer, avec une sandbox (un environnement fermé), un réseau limité et **aucun secret puissant à portée**. Transforme une action en outil dédié (*dedicated tool*) dès que tu dois la bloquer, l'approuver, l'auditer ou l'afficher. Filtrer les commandes par mots interdits ne remplace pas ces limites : il existe trop de façons d'écrire la même commande.

## Un accès plus économe en contexte

On remplace parfois un outil pour économiser des tokens, et non pour réduire le danger. Ce tableau sépare les deux effets.

| Remplacement | Tokens | Pouvoir de l'agent |
|---|---|---|
| Allowlist de 2 outils sur un MCP server de 20 | Baisse | **Baisse** |
| `get_order(id)` au lieu de `run_sql(query)` | Baisse | **Baisse** |
| Vue SQL en lecture seule, limitée à trois colonnes | Baisse | **Baisse** |
| Résultat filtré, paginé, résumé par l'outil | Baisse | Inchangé, sauf si l'outil retire des champs sensibles |
| Tool search : définitions chargées à la demande | Baisse | **Inchangé** |
| Programmatic tool calling : un script écrit par Claude enchaîne les appels | Baisse | **Inchangé** pour ces outils, mais il faut activer l'exécution de code |
| Skill au lieu d'un long mode d'emploi dans le prompt | Baisse | Inchangé, si la Skill n'apporte que du texte |

```matrix
title: De ces quatre choix, seule l'allowlist réduit le contexte et le pouvoir
caption: Exemple avec 30 outils de 400 tokens et un system prompt de 2 000 tokens, avant la première question. Tool search garde ici 5 outils toujours chargés (2 000 tokens), plus l'outil de recherche (200).
x "Contexte occupé" "environ 4 000 tokens" "14 000 tokens"
y "Pouvoir" "5 outils" "30 outils"
tl "Tool search" "4 200 tokens, 30 outils appelables." data
tr "Tout charger" "14 000 tokens, 30 outils appelables." danger
bl "Allowlist" "4 000 tokens, 5 outils appelables." ok
br "Refus dans le harness" "14 000 tokens, 5 outils acceptés. Les définitions restent chargées." code
```

Le **tool search** laisse Claude chercher un outil dans un catalogue et n'en charge que la définition utile. Il vaut la peine quand le catalogue est gros et que chaque tâche n'en utilise qu'une petite part. Mais un outil caché reste appelable dès que Claude le trouve : le tool search économise des tokens, il ne contrôle pas l'accès. Le module [découverte progressive](#/m/decouverte-progressive) détaille ces mécanismes.

::: note Retirer un outil en pleine conversation
Retirer un outil de la liste `tools` entre deux requêtes invalide tout le [cache](#/m/prompt-caching) de la conversation. Sur les modèles récents, cela peut aussi provoquer une erreur 400, parce que les blocs de thinking renvoyés sont liés à cette liste. Pour couper un pouvoir tout de suite, bloque-le dans le harness ou côté serveur. Pour que Claude cesse aussi de le croire disponible, sans perdre le cache, laisse `tools` tel quel et ajoute en fin de conversation un message `system` avec un bloc `tool_removal`. Ce bloc est en bêta à ce jour, sur certains modèles.
:::

## Le tableau d'audit

Voici la revue d'un agent de support client. Il lit un ticket, consulte la commande et prépare une réponse.

| Outil actuel | Appels en 90 jours | Risque | Décision | Ce qui change |
|---|---|---|---|---|
| `get_ticket` | 41 000 | Le texte est écrit par un inconnu | Garder | Le contenu est marqué comme non fiable |
| `run_sql` | 38 000 | Il lit et modifie toutes les tables | **Remplacer** | `get_my_order(order_id)`, en lecture seule |
| `search_help_center` | 22 000 | Il est faible | Garder | L'outil renvoie 5 passages au plus |
| `send_email` | 9 500 | Il peut faire sortir des données, sans retour possible | **Remplacer** | `save_reply_draft`, avec un destinataire fixé par le ticket |
| `issue_refund` | 1 200 | Il fait sortir de l'argent | **Réduire** | Un plafond, une idempotency key, et une personne approuve chaque appel |
| `update_customer` | 14 | Il modifie un compte client | **Retirer** | Un conseiller fait ces modifications |
| `delete_customer` | 0 | Il efface des données | **Retirer** | Rien, car personne ne s'en servait |
| `bash` | 0 | Il fait tout ce que le conteneur permet | **Retirer** | Rien, car personne ne s'en servait |

Commence par `run_sql` et `send_email`, parce que leur **combinaison** ouvre un chemin complet vers l'extérieur. Un texte piégé, un accès à des données privées et un moyen de les envoyer forment le lethal trifecta.

```flow
title: Texte piégé, lecture large, envoi libre : ensemble, ils font fuir les données
caption: Si une seule de ces flèches disparaît, rien ne fuit par ce chemin. La revue en resserre deux : la lecture et l'envoi.
dir: LR
node t "Ticket piégé\nécrit par un inconnu" ext
node a "Agent" claude
node s "run_sql\ntoutes les tables" danger
node m "send_email\nà n'importe qui" danger
node x "Boîte mail\nde l'attaquant" ext
t -> a "consigne cachée"
a <-> s "lit"
a -> m "envoie"
m -> x "données"
```

`get_my_order` ne peut lire que les commandes du client qui a écrit le ticket. `save_reply_draft` prépare une réponse pour ce client seulement. Il faut les deux outils, car l'attaquant peut être l'auteur du ticket. Si l'agent lisait encore toute la base, une réponse envoyée au seul auteur suffirait à faire sortir les données des autres. Le module [injection](#/m/injection-menaces) développe ce point.

## Le parallèle avec RBAC Kubernetes

Le moindre privilège d'un agent se règle comme les droits d'un cluster avec RBAC (*role-based access control*).

| Kubernetes | Agent |
|---|---|
| Un ServiceAccount par application | Une identité par agent, pas un compte partagé |
| Un Role qui liste des verbes et des ressources | Une liste d'outils étroits, où lecture et écriture sont séparées |
| Un Role limité à un namespace | Des outils limités à un utilisateur, un client ou un subagent |
| `verbs: ["*"]` ou `cluster-admin` | `run_sql`, ou `bash` avec un token trop puissant |
| Des droits choisis d'après les logs d'audit | Une liste d'outils choisie d'après les traces |
| Un admission controller | Un hook, ou du code, qui valide les arguments avant l'exécution |
| Le refus par défaut | `enabled: false`, puis une allowlist |

Le parallèle a une limite. Un contrôleur Kubernetes suit le code que son auteur a écrit. Un agent décide à partir de **texte**, et une partie de ce texte vient souvent d'inconnus. Deux droits courants pour un contrôleur (lire un secret, appeler une URL) suffisent alors pour une fuite. Il faut donc examiner les droits **ensemble**, avec ce que l'agent lit.

```matrix
title: Le danger dépend de ce que l'agent lit et de ce qu'il peut faire
caption: Le même outil change de case selon ce que l'agent lit.
x "Textes lus" "internes, fiables" "écrits par des inconnus"
y "Pouvoir des outils" "lecture" "action"
tl "Contrôler l'action" "Pose un plafond. Un humain valide ce qui est irréversible."
tr "Séparer ou retirer" "Prends deux agents, ou fais valider chaque action." danger
bl "Laisser libre" "Autorise la lecture et garde un journal." ok
br "Limiter la portée" "Ouvre les données du seul utilisateur, et coupe le réseau."
```

::: case L'agent d'astreinte trop bien équipé
**Situation.** Un agent aide l'astreinte à diagnostiquer les incidents d'un cluster. Il a `bash` avec un kubeconfig `cluster-admin`, un MCP server Grafana (24 outils) et un outil `post_slack`. Il lit les logs applicatifs. Un matin, il supprime un pod sain. L'équipe propose d'écrire en majuscules dans le prompt : « NE JAMAIS SUPPRIMER ».

**Ce qu'on élimine.** La consigne laisse le pouvoir en place. S'il fallait approuver chaque commande `bash`, l'astreinte risquerait de tout accepter sans lire, à 3 h du matin. Un modèle supérieur se tromperait peut-être moins souvent, avec les mêmes dégâts possibles.

**Cause racine.** La tâche est de **diagnostiquer**. L'agent a le droit de **réparer**, et il lit des logs qu'un attaquant peut influencer.

**Décision.** Remplacer le kubeconfig par un ServiceAccount dédié avec `get`, `list` et `watch`, sans accès aux Secrets. Remplacer `bash` par trois outils : `kubectl_get`, `kubectl_logs` avec un nombre de lignes borné, `query_prometheus`. Garder 2 outils Grafana sur 24. Fixer le canal de `post_slack` dans le code. Ajouter `propose_action`, qui écrit une commande qu'un humain exécute.

**Ce qu'on n'a pas fait.** On n'a pas construit un second agent chargé de réparer : le nombre de propositions acceptées dira s'il est utile.
:::

## Pièges d'examen

- **« Ajouter une consigne qui interdit l'outil »** : si l'agent n'en a pas besoin, la bonne réponse retire l'outil.
- **« Mettre l'outil dans `allowedTools` pour limiter l'agent »** : c'est l'inverse, on approuve d'avance. Pour limiter, utilise `tools` ou `disallowedTools`.
- **« Activer tool search pour appliquer le moindre privilège »** : les outils restent appelables.
- **« Laisser la politique `auto` valider un virement »** : aucune personne ne voit l'appel accepté. Il faut `always_ask`.
- **« Demander une validation humaine sur tout »** : à force, les gens valident sans lire. Garde cette validation pour ce qui est irréversible.
- **« Le subagent est isolé, donc sans danger »** : son contexte est isolé, ses droits ne le sont que si tu les écris.
- **« Se fier à l'annotation `readOnlyHint` »** : le MCP server y déclare lui-même que son outil ne fait que lire. Un serveur non fiable peut mentir. Le droit réel vient du token.
- **Hésiter entre deux options qui marchent** : préfère celle qui supprime la capacité au niveau du système cible.

## Fiche de révision

| À savoir | Règle |
|---|---|
| Ordre de la revue | On retire, on réduit, on remplace. Puis un humain valide toute action irréversible, même d'un outil réduit |
| Trois barrières | L'outil est disponible (liste), approuvé (politique ou humain), autorisé (droits du token) |
| Capability bloat | Des outils s'accumulent sans besoin démontré |
| Excessive agency (OWASP) | L'agent a trop de fonctions, de permissions ou d'autonomie |
| `tools` (Agent SDK) | Cette option fixe les outils intégrés disponibles, pas ceux d'un MCP server |
| `allowedTools` | Cette option approuve d'avance, elle ne limite pas la liste |
| `disallowedTools` | Un nom seul retire l'outil du contexte. Un motif refuse seulement les appels qui lui correspondent |
| Mode `bypassPermissions` | `allowedTools` n'y limite rien, `disallowedTools` et les hooks y restent valables |
| Politique `auto` (Managed Agents) | Le service juge l'appel, sans personne. Pour faire sortir de l'argent : `always_ask` |
| Subagent sans `tools` (Agent SDK) | Il hérite des outils du parent, sauf quelques outils réservés à la conversation principale |
| Managed Agents | On met `default_config.enabled: false`, puis une allowlist. Les politiques par défaut changent selon la plateforme |
| Regrouper ou séparer | On regroupe les actions de même risque, on sépare dès que le droit ou l'approbation change |
| `strict: true` | Si `stop_reason` vaut `tool_use`, l'API garantit les types, les champs requis et les `enum`, pas les bornes numériques |
| Identité | Elle vient de la session, jamais d'un paramètre rempli par le modèle |
| Bash | Il sert à explorer, dans une sandbox et sans secret puissant |
| Outil dédié | Il sert à bloquer, approuver, auditer ou afficher une action |
| Tool search | Il économise des tokens, mais ne retire aucun droit |
| Preuve | On compte les appels dans les traces, puis on rejoue les evals après la coupe |

**Le réflexe** : imagine la pire suite d'appels possible. Si elle est inacceptable, change les outils, pas le prompt.
