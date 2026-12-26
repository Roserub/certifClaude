---
id: identite-secrets
title: Identité, autorisation et secrets
summary: Savoir qui agit, avec quels droits et quelle preuve, sans jamais mettre un secret à portée du modèle.
minutes: 45
objectives: [A3.2, D7.3]
sources:
  - title: Security Best Practices (Model Context Protocol)
    url: https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/security_best_practices
  - title: Authorization (spécification MCP 2026-07-28)
    url: https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization
  - title: Workload Identity Federation (Claude Docs)
    url: https://platform.claude.com/docs/en/manage-claude/workload-identity-federation
  - title: WIF reference (Claude Docs)
    url: https://platform.claude.com/docs/en/manage-claude/wif-reference
  - title: Use WIF with Kubernetes (Claude Docs)
    url: https://platform.claude.com/docs/en/manage-claude/wif-providers/kubernetes
  - title: Use WIF with GitHub Actions (Claude Docs)
    url: https://platform.claude.com/docs/en/manage-claude/wif-providers/github-actions
  - title: OpenID Connect reference (GitHub Docs)
    url: https://docs.github.com/en/actions/reference/security/oidc
  - title: Remediating a leaked secret (GitHub Docs)
    url: https://docs.github.com/en/code-security/secret-scanning/working-with-secret-scanning-and-push-protection/remediating-a-leaked-secret
  - title: Authenticate with vaults (Claude Docs)
    url: https://platform.claude.com/docs/en/managed-agents/vaults
  - title: Developer API keys (Claude Docs)
    url: https://platform.claude.com/docs/en/manage-claude/api-keys
  - title: JWT/OIDC auth method, API (HashiCorp Vault)
    url: https://developer.hashicorp.com/vault/api-docs/auth/jwt
  - title: Audit devices (HashiCorp Vault)
    url: https://developer.hashicorp.com/vault/docs/audit
  - title: OAuth 2.0 Token Exchange (RFC 8693)
    url: https://www.rfc-editor.org/rfc/rfc8693
---

## En une minute

- Pour chaque appel, réponds à trois questions : **qui** agit, **au nom de qui**, avec **quels droits**.
- Un agent qui sert un simple utilisateur avec un compte puissant devient un **confused deputy** : il prête ses droits sans le vouloir.
- MCP interdit le **token passthrough** : un serveur n'accepte que les tokens émis pour lui, et ne transmet jamais un token qu'il a reçu.
- **Workload Identity Federation** remplace la clé API statique par un token court, échangé contre l'identité que ton cluster émet déjà.
- Un secret ne va ni dans un prompt, ni dans le contexte, ni dans la sandbox. Un proxy l'ajoute **à la sortie**, hors de portée du modèle.
- Le journal d'audit nomme l'**utilisateur et l'agent**, l'action, la décision et le résultat.

## Trois identités dans une seule requête

Marie demande à un assistant : « Quelles factures sont en retard ? » Derrière cette phrase, trois identités se croisent : Marie, ton application, et le serveur MCP qui interroge la comptabilité.

```flow
title: Chaque saut présente son propre token
caption: Aucun token n'est réutilisé d'un saut à l'autre.
dir: TB
node u "Marie\ngroupe finance" human
node app "Ton application\nl'agent tourne ici" code
node api "API Claude" claude
node mcp "Serveur MCP\nfactures" code
node sys "Comptabilité" data
u -> app "session OIDC"
app <-> api "token de workload"
app -> mcp "token pour ce serveur"
mcp -> sys "nouveau token, pour Marie"
```

**Authentifier**, c'est vérifier une identité. **Autoriser**, c'est décider si cette identité a droit à cette action. Le confused deputy vient de l'autorisation : tout le monde est bien authentifié, mais la décision se prend avec les droits du mauvais acteur.

Claude n'est aucune de ces identités. Il propose un appel, et ton code l'exécute avec un token. Une phrase du type « l'utilisateur est administrateur » dans le prompt est une **information**, pas une autorisation.

## Identité de l'agent ou identité de l'utilisateur

| L'agent agit | Identité à utiliser | Exemple | Risque à traiter |
|---|---|---|---|
| Pour une personne présente | Celle de l'utilisateur, par **délégation** | Lire ses mails ou ses factures | L'agent fait plus que ce que la personne voulait |
| Pour une équipe, sans personne précise | Celle de l'agent, **dédiée** et avec peu de droits | Trier les tickets entrants | Le compte est partagé ou a trop de droits |
| Pour une personne, sur une action sensible | Celle de l'utilisateur, par délégation, **et** une approbation | Valider un paiement | Une instruction injectée déclenche l'action |

On est tenté de donner à l'agent un compte de service qui voit tout, puis de filtrer après. Un seul filtre oublié montre alors tout à tout le monde.

### La délégation, ou agir au nom de

Avec le flux **on-behalf-of** (au nom de), l'agent n'emprunte pas le mot de passe de Marie et n'utilise pas son propre compte. Il obtient un token qui porte **les deux noms**. Le standard OAuth qui décrit cet échange est le *token exchange* (RFC 8693). Le token obtenu garde Marie comme sujet (`sub`) et ajoute l'acteur qui agit pour elle (`act`). Certains fournisseurs d'identité rangent l'acteur ailleurs : Microsoft Entra ID, par exemple, met l'application dans `azp`. Le token nomme aussi le service auquel il est destiné, son **audience** (`aud`), et les droits accordés, ses **scopes**.

```seq
title: Le serveur échange le token reçu, il ne le relaie pas
caption: Cas d'un fournisseur d'identité commun au serveur MCP et à la comptabilité.
actor a "Agent" code
actor i "Fournisseur d'identité" ext
actor m "Serveur MCP" code
actor c "Comptabilité" data
a -> i "demande un token pour le serveur MCP"
i --> a "sub Marie, aud MCP"
a -> m "lire_factures + token"
m -> m "vérifie aud et scope"
m -> i "échange, au nom de Marie"
i --> m "sub Marie, act MCP"
m -> c "token échangé"
c --> m "factures visibles par Marie"
```

La comptabilité applique **les droits de Marie**, et son journal dit « Marie, via le serveur MCP ». L'autre forme d'échange s'appelle *impersonation* : le token ne porte que le nom de Marie, et l'audit ne distingue plus l'agent de la personne.

```matrix
title: Déléguer donne l'intersection des droits, jamais leur somme
caption: Marie, du groupe finance. Son assistant n'a que le scope factures:read.
x "Marie a le droit" "non" "oui"
y "L'agent a le scope" "non" "oui"
tl "Lire les factures de la direction : refusé" "Le scope suffit, mais Marie n'y a pas accès."
tr "Lire ses factures : autorisé" "Les deux conditions sont réunies." ok
bl "Lire la paie : refusé" "Aucune des deux conditions n'est remplie."
br "Supprimer une facture : refusé" "Marie le peut, son assistant n'a pas le scope."
```

## Le confused deputy

Un *confused deputy* est un composant qui a plus de droits que son demandeur, et qui s'en sert pour lui sans vérifier. C'est une **escalade de privilèges** (*privilege escalation*). Un agent est un excellent candidat : il a des tokens, il obéit à du texte, et une partie de ce texte vient de documents écrits par d'autres.

```flow
title: Même demande, même agent : seule change l'identité qui décide
caption: Un prestataire demande les factures de la direction. À gauche, le serveur utilise son propre compte. À droite, il agit au nom du prestataire.
dir: TB
node p "Prestataire" human
node a "Agent" code
node m1 "Serveur MCP\navec son compte" danger
node m2 "Serveur MCP\nau nom du prestataire" code
node e1 "ERP\nvérifie erp-reader" data
node e2 "ERP\nvérifie le prestataire" data
node r1 "Factures livrées\nconfused deputy" danger
node r2 "Refus\net journal exact" ok
p -> a
a -> m1
a -> m2
m1 -> e1 "compte erp-reader"
m2 -> e2 "token échangé"
e1 -> r1
e2 -> r2
```

La parade tient en une phrase : **le système cible décide avec les droits du demandeur, à chaque appel**. Si tu dois garder un compte de service, ton code vérifie le droit avant l'appel, à partir de la session. Le module [outils et moindre privilège](#/m/outils-moindre-privilege) montre ce code.

::: deep La variante propre aux proxys MCP
Un serveur MCP qui sert de proxy vers une API tierce utilise souvent **un seul** `client_id` auprès de cette API. L'utilisateur a déjà donné son accord une fois, et un cookie de consentement reste dans son navigateur. Un attaquant enregistre son propre client auprès du proxy, avec une adresse de retour à lui, puis envoie un lien à la victime. Le service tiers voit le cookie, saute l'écran d'accord, et le code d'autorisation du proxy finit chez l'attaquant.

La spécification impose au proxy de demander un consentement **par client**, avant de rediriger vers le tiers, de comparer l'adresse de retour à l'identique, et d'utiliser un `state` aléatoire à usage unique.
:::

## Le token passthrough, interdit par MCP

Le raccourci est tentant : le serveur MCP reçoit le token de Marie et le transmet tel quel à la comptabilité. La spécification l'interdit deux fois : un serveur MCP doit vérifier que le token a été **émis pour lui** (son audience, `aud`), et il ne doit **jamais relayer** un token reçu.

| Ce que casse le passthrough | Conséquence |
|---|---|
| L'audience | Un token volé sur un service ouvre tous les autres |
| Les contrôles du serveur | Un client peut appeler l'API directement et éviter les quotas et la validation |
| L'audit | Le journal ne montre pas que le serveur a relayé l'appel |
| L'évolution | Le jour où il faut ajouter une règle, le serveur ne peut pas l'imposer |

La correction utilise deux tokens. Le premier va du client au serveur MCP. Le second va du serveur MCP à l'API, avec sa propre audience, obtenu par échange ou par un flux OAuth distinct. Si tu connais le mTLS d'un service mesh, l'idée est la même : chaque service prouve son identité au suivant, et personne ne présente le certificat d'un autre.

## OAuth pour les serveurs MCP distants

Dans MCP, l'autorisation est facultative. Un serveur HTTP qui la met en place s'appuie en principe sur OAuth 2.1, où il joue le rôle de ressource protégée. Voici les étapes à connaître pour l'examen :

1. Le client appelle sans token et reçoit un **401**. L'en-tête de la réponse donne en général l'adresse des métadonnées de la ressource. Sinon, le client les cherche à une adresse standard.
2. Il y lit quel serveur d'autorisation utiliser, puis lance le flux avec **PKCE**, qui empêche un voleur de code d'obtenir le token.
3. Il envoie le paramètre `resource`, qui nomme le serveur MCP visé. Le token est lié à cette audience.
4. Le serveur valide le token à **chaque** requête.
5. Si un scope manque plus tard, le serveur répond **403** avec `insufficient_scope` et le scope demandé. Le client redemande un accord pour les scopes déjà obtenus **plus** celui qui manque, sinon il perdrait les premiers. C'est le *step-up*.

Demande donc peu de scopes au départ. Un token `files:*` volé ouvre tout, et le journal ne dit plus quelle opération était voulue.

| Situation | Mécanisme |
|---|---|
| Une personne connecte son assistant | Le flux OAuth interactif de la spécification |
| Un service ou une CI se connecte, sans personne | L'extension *OAuth Client Credentials* |
| L'entreprise règle l'accès de tous ses employés | L'extension *Enterprise-Managed Authorization*, avec le fournisseur d'identité (IdP) |
| Le serveur tourne en local, en `stdio` | Des identifiants d'accès lus dans l'environnement, sans OAuth |

## Appeler l'API Claude sans clé statique

Une clé `sk-ant-…` posée dans un Secret Kubernetes a les défauts que tu connais : elle dure, elle se copie, et personne ne sait qui l'utilise. **Workload Identity Federation** (WIF) la remplace. Ton pod possède déjà une identité signée par le cluster, un **JWT** (un token signé que chacun peut vérifier). Il l'échange contre un token Anthropic court : une heure par défaut, réglable d'une minute à 24 heures, sans dépasser deux fois la durée restante du JWT présenté.

WIF vaut pour l'API Claude appelée en direct. Si tu passes par le point d'accès d'un cloud, comme Bedrock ou Google Cloud, tu utilises l'identité de ce cloud, par exemple un rôle IAM.

```seq
title: Le pod échange son identité contre un token court, sans clé à stocker
actor k "API server\ndu cluster" ext
actor p "Pod + SDK" code
actor a "Anthropic" claude
k --> p "JWT projeté, aud api.anthropic.com"
p -> a "JWT + identifiant de la règle"
a -> a "signature, sub, aud"
a --> p "token court, compte de service"
p -> a "messages.create"
note p "Le SDK renouvelle seul"
```

Trois objets se configurent chez Anthropic : un **issuer** (qui signe), un **compte de service** (*service account*, au nom de qui on agit) et une **règle** (quels JWT correspondent à quel compte, dans quel workspace, pour combien de temps). Un **workspace** est un espace isolé de ton organisation Claude. L'ensemble fonctionne comme la méthode d'authentification JWT de HashiCorp Vault.

| Vault, méthode d'auth JWT | WIF Anthropic |
|---|---|
| Configuration de l'issuer et de ses clés publiques (JWKS) | *Federation issuer* |
| Rôle : `bound_audiences`, `bound_subject`, `bound_claims` | `audience`, `subject_prefix`, `claims` de la règle |
| Policies attachées au rôle | Compte de service, scope et workspace |
| `token_ttl` | `token_lifetime_seconds` |

```yaml
# Pod : un token dédié à Anthropic, jamais celui par défaut
volumes:
  - name: anthropic-token
    projected:
      sources:
        - serviceAccountToken:
            audience: https://api.anthropic.com
            expirationSeconds: 600
            path: token
```

```json
{
  "name": "support-assistant",
  "issuer_id": "fdis_...",
  "match": {
    "subject_prefix": "system:serviceaccount:support:assistant",
    "audience": "https://api.anthropic.com"
  },
  "target": {"type": "service_account", "service_account_id": "svac_..."},
  "workspace_id": "wrkspc_...",
  "oauth_scope": "workspace:inference",
  "token_lifetime_seconds": 600
}
```

Le scope suit lui aussi le moindre privilège. `workspace:inference` suffit à un service qui appelle seulement Messages. `workspace:developer`, la valeur par défaut, donne autant de droits qu'une clé API de workspace.

Quatre erreurs reviennent souvent :

- **Une règle trop large.** `system:serviceaccount:*` laisse n'importe quel pod du cluster obtenir un token. Fixe le namespace et le compte.
- **Pas d'audience.** La règle ne distingue plus le token dédié du token par défaut, que chaque pod reçoit sauf réglage contraire.
- **L'ancienne clé oubliée.** `ANTHROPIC_API_KEY` et `ANTHROPIC_AUTH_TOKEN` passent **avant** la fédération dans l'ordre de résolution du SDK. Si l'une des deux reste définie, tu crois être passé à WIF et tu utilises toujours l'ancien secret. Supprime la variable au lieu de la vider : une valeur vide peut garder sa place dans cet ordre.
- **Un cluster privé.** Anthropic ne peut pas y lire les clés publiques. Tu les colles dans la configuration de l'issuer, et tu les mets à jour quand le cluster change de clé de signature.

### La même règle pour une CI GitHub Actions

Un job GitHub Actions qui a la permission `id-token: write` reçoit lui aussi un JWT signé, par l'issuer `https://token.actions.githubusercontent.com`. Son sujet nomme le dépôt et ce qui a lancé le job. La règle étroite accepte **un dépôt et une branche** :

```json
{
  "name": "notes-de-version",
  "issuer_id": "fdis_...",
  "match": {
    "subject_prefix": "repo:org/depot:ref:refs/heads/main",
    "audience": "https://api.anthropic.com"
  },
  "target": {"type": "service_account", "service_account_id": "svac_..."},
  "workspace_id": "wrkspc_...",
  "oauth_scope": "workspace:inference",
  "token_lifetime_seconds": 600
}
```

| Motif du sujet | Qui obtient le token |
|---|---|
| `repo:org/*` | Tous les dépôts de l'organisation, pull requests comprises |
| `repo:org/depot:*` | Toutes les branches et les pull requests du dépôt, donc un simple contributeur |
| `repo:org/depot:pull_request` | Une pull request, dont l'auteur a pu modifier le workflow avant toute relecture |
| `repo:org/depot:ref:refs/heads/main` | Le code déjà fusionné dans `main`. Protège cette branche |
| `repo:org/depot:environment:production` | Un job rattaché à cet *environment* GitHub, avec les relecteurs que tu y exiges |

Si une règle doit accepter plusieurs déclencheurs, garde `repo:org/depot:*` et exige en plus le claim `ref` égal à `refs/heads/main`. Pour un dépôt créé après le 15 juillet 2026, le sujet contient aussi des identifiants numériques, comme `repo:org@123456/depot@456789:ref:refs/heads/main`. Décode donc un JWT réel et copie son `sub` exact. Ce JWT vit environ cinq minutes : par la règle du double, le token Anthropic dure dix minutes au plus, même si la règle autorise une heure.

::: key
WIF supprime le secret à stocker. Il ne corrige pas une règle trop large : la sécurité dépend alors de ton fournisseur d'identité et des conditions de ta règle (sujet, audience, claims).
:::

### Quand il faut une clé

Certains outils n'acceptent qu'une clé. Pour un outil partagé ou qui tourne sans personne, choisis une **clé de compte de service**, car une clé personnelle cesse de marcher au départ de la personne. Limite-la à **un workspace**, donne-lui une expiration, et range-la dans ton gestionnaire de secrets. Crée une clé par workload et par environnement : si l'une fuit, tu n'en coupes qu'une.

Les workspaces servent de cloisons. Sépare la production du reste, et les workloads de niveaux de confiance différents. Une clé ou une règle limitée à un workspace ne voit pas les ressources des autres.

**Rotation sans coupure** : crée la nouvelle clé, déploie-la, **désactive** l'ancienne, vérifie que tout passe, puis supprime-la. La désactivation est réversible, la suppression ne l'est pas.

**Clé qui a fuité** : l'ordre change, tu coupes d'abord et tu répares ensuite.

1. **Désactive** la clé tout de suite. Tant qu'elle marche, chaque minute d'enquête sert aussi au voleur. Seule exception défendable : un service vital, dont l'arrêt coûterait plus que l'abus, reçoit d'abord sa nouvelle clé.
2. **Cherche son usage** depuis la date de la fuite. L'API *Usage and Cost Analytics*, groupée par `api_key_id` et par heure, montre les modèles et les volumes. Les données peuvent arriver avec quelques heures de retard. L'Activity Feed, présenté plus bas, donne l'adresse IP de chaque action qu'il enregistre. Pour la clé d'un autre service, lis les journaux de ce service.
3. **Délimite** ce qu'elle ouvrait : workspace, scopes, fichiers. Une clé de l'API Claude permet aussi de créer des sessions avec les vaults de son workspace.
4. **Fais tourner les secrets voisins**, ceux que le même processus, le même fichier ou le même journal contenait. Le voleur les a sans doute lus aussi.
5. **Ferme la voie de fuite**, puis supprime la clé.

## Les secrets que l'agent doit utiliser

Un agent doit parfois appeler GitHub ou un CRM. L'agent peut **utiliser** le secret, jamais le **lire**. Un secret lu entre dans le contexte et dans les traces, et peut sortir par une réponse : c'est l'exposition d'identifiants d'accès (*credential exposure*). Un proxy placé hors de la sandbox ajoute donc le secret au moment où la requête part.

### Les vaults de Managed Agents

Attention au nom : un *vault* Managed Agents est une collection d'identifiants d'accès (*credentials*) liée à un utilisateur ou à un usage, que tu références par `vault_ids` à la création de la session. Ce n'est pas HashiCorp Vault. À ce jour, la fonction est en bêta.

| Type d'identifiant d'accès | À quoi il sert | Ce que voit l'agent |
|---|---|---|
| `mcp_oauth` | Un serveur MCP avec OAuth. Le token se renouvelle seul si tu fournis le refresh token | Rien |
| `static_bearer` | Un serveur MCP avec un token fixe | Rien |
| `wag` (bêta, accès sur demande) | Un serveur MCP appelé sous l'**identité propre de l'agent**, sans secret à stocker | Rien |
| `environment_variable` | Une CLI, un SDK ou une API appelés depuis la sandbox | Un texte de remplacement opaque |

```flow
title: Le vrai secret n'apparaît qu'après la sortie
caption: La réponse n'est pas filtrée : si le service y met un secret, l'agent le lit.
dir: TB
node s "Code dans la sandbox\nne voit qu'un texte opaque" code
node p "Proxy de sortie\nl'hôte est-il autorisé ?" claude
node t "api.github.com" ext
node x "Autre hôte\nl'appel échoue" ext
s -> p "texte opaque"
p -> t "oui : vrai secret"
p -> x "non : texte opaque"
t --> s "réponse telle quelle"
```

Deux réglages réduisent l'exposition. `networking` limite les **hôtes** vers lesquels le proxy ajoute le secret. `injection_location` limite l'**endroit** de la requête où il l'ajoute : autorise l'en-tête et interdis le corps, souvent construit avec du contenu lu par l'agent. Si tu ne précises rien dans l'API, l'en-tête et le corps sont autorisés. La Console, elle, n'autorise que l'en-tête par défaut. L'hôte doit aussi être ouvert dans les réglages réseau de la sandbox : `networking` dit où le secret peut servir, et ces réglages disent où la sandbox peut aller.

Le mécanisme a des limites que l'examen peut exploiter :

- Un client qui **signe** la requête avec le secret, comme AWS SigV4, signe le texte opaque et échoue.
- Une réponse revient **telle quelle**. Si le code échange le secret contre un token de session, ce token arrive en clair dans la sandbox. Fais l'échange dehors et stocke le résultat.
- Un vault appartient au **workspace**. Qui peut y créer une session peut utiliser ses vaults : sépare les niveaux de confiance en workspaces.
- L'agent peut toujours **se servir** de la clé sur les hôtes autorisés. Réduis donc les droits de la clé chez son émetteur.
- Ne donne jamais à l'agent une clé de l'API Claude, même dans un vault : le code de la sandbox pourrait lancer d'autres sessions, hors de tes budgets et de tes approbations.
- Dans une sandbox que tu héberges, le type `environment_variable` n'est pas encore disponible. Passe par un outil exécuté par ton application, ou par ton propre proxy.

### Avec HashiCorp Vault

| Besoin | HashiCorp Vault | Vault Managed Agents |
|---|---|---|
| Produire un identifiant d'accès court, à la demande | Oui, avec les secrets dynamiques | Non, il stocke ce que tu lui donnes. Il sait seulement renouveler un token `mcp_oauth`, et obtenir celui du type `wag` |
| Cacher le secret au code du workload | Non avec l'agent injector : il écrit le secret dans un fichier du pod | Oui, le proxy l'ajoute hors de la sandbox |
| Journaliser chaque lecture | Oui, dès qu'un *audit device* est activé | Non, des webhooks signalent seulement la création, l'archivage, la suppression ou un échec de renouvellement |

Le piège est dans la deuxième ligne. Injecter un secret dans un fichier du pod est correct pour un service classique. Pour un agent qui a `bash`, ce fichier est **lisible par le modèle**. HashiCorp Vault reste la source, mais la lecture se fait à l'extérieur de la sandbox :

```flow
title: HashiCorp Vault produit le secret, le proxy le porte, l'agent ne le voit pas
dir: TB
node hv "HashiCorp Vault\nsecret dynamique" data
node o "Ton orchestrateur" code
node ag "Agent + bash\ndans la sandbox" claude
node p "Vault de session\n+ proxy de sortie" code
node crm "CRM" ext
hv -> o "secret de courte durée"
o -> p "met à jour"
ag -> p "texte opaque"
p -> crm "vrai secret"
```

Quand le secret change dans le vault, les sessions en cours prennent le nouveau sans redémarrer, car le vault est relu régulièrement.

## Le journal d'audit

Après un incident, trois questions arrivent : qui a demandé, qui a exécuté, et avec quelle autorisation ? Un journal qui affiche `svc-agent` à chaque ligne ne répond à aucune.

```json
{"ts": "2026-12-25T09:14:03Z", "trace_id": "4bf9…",
 "utilisateur": "marie@exemple.fr", "agent": "assistant-compta", "agent_version": 12,
 "action": "facture.lire", "ressource": "F-2291", "arguments_hash": "9c1e…",
 "decision": "allow", "politique": "factures:read", "approbateur": null,
 "resultat": "ok"}
```

| Source | Ce qu'elle prouve | Ce qui lui manque |
|---|---|---|
| Ton serveur MCP, ou le code qui exécute tes outils | L'action réelle, l'utilisateur, le résultat | La raison pour laquelle l'agent l'a demandée |
| Traces de l'agent | L'ordre des appels, et la décision de permission de chacun (`evaluated_permission` dans Managed Agents) | L'effet dans le système cible |
| Journal du système cible | L'effet, avec l'utilisateur (`sub`) et celui qui agit pour lui (`act`) si le token est délégué (*delegation*) | Le contexte de la conversation |
| Activity Feed (flux des événements de l'organisation) de la Compliance API | Les connexions, les réglages, la gestion des clés et des ressources de la plateforme | Les prompts, les réponses et les actions métier de tes outils |

Le journal du fournisseur couvre donc l'administration et la plateforme. « Facture payée » n'y figure pas : seuls ton code et le système cible peuvent l'écrire. Active-le avant d'en avoir besoin, car l'Activity Feed ne remonte pas avant son activation.

Relie les trois premières sources avec un même identifiant de trace. Écris le journal **depuis le code**, pas depuis un résumé de Claude. Envoie-le vers un stockage que l'agent ne peut pas modifier. N'y mets ni secret ni donnée personnelle, sauf l'identité du demandeur : un hash des arguments prouve l'appel sans les recopier. Le module [conformité](#/m/conformite) traite la durée de conservation.

## Risque et parade

| Risque | Comment il se voit | Parade |
|---|---|---|
| Secret dans un prompt ou une définition d'agent | La clé apparaît dans les traces | Remplacer la clé tout de suite, puis passer par un vault ou un proxy |
| Clé statique partagée entre environnements | La même clé sert depuis plusieurs adresses IP | WIF, sinon une clé par workload et par workspace |
| Compte de service trop large | L'agent lit ce que l'utilisateur ne peut pas voir | Délégation et peu de scopes |
| Token passthrough | Le serveur relaie l'en-tête reçu | Vérifier `aud`, puis échanger le token |
| Secret commité dans le dépôt (`.env`, `.mcp.json`, `CLAUDE.md`) | Un scanner de secrets (*secret scanning*) ou une relecture le trouve | Révoquer d'abord, puis mettre une référence comme `${CRM_TOKEN}` à la place de la valeur, et scanner en CI |
| Secret lisible dans la sandbox | Il est dans un fichier monté ou une variable | L'ajouter à la sortie, par un proxy |
| Secret utilisable partout | Le proxy l'ajoute vers n'importe quel hôte | Limiter les hôtes, et n'autoriser que l'en-tête |
| Règle de fédération trop large | `subject_prefix` se termine par `*` | Exiger le compte exact et l'audience |
| Requête vers le réseau interne (SSRF) | Une URL fournie par un tiers vise `10.0.0.5` ou `169.254.169.254` | Refuser les adresses internes, à chaque redirection aussi, et sortir par un proxy |
| Escalade de privilèges par un sous-agent | Il hérite des outils et des tokens du parent | Lui donner une liste d'outils explicite et une session séparée |
| Départ ou révocation sans effet | Un token reste valable des semaines | Durée courte, et révocation testée |
| Action sans auteur | Le journal ne montre que l'agent | Écrire `sub`, `act` et un identifiant de trace commun |

Deux lignes demandent une explication.

**Le secret commité.** Supprimer le fichier ne suffit pas : la valeur reste dans l'historique git, dans les clones et dans les forks. C'est la révocation qui la rend inutile. Une fois le secret révoqué, réécrire l'historique n'apporte en général plus rien. Dans `.mcp.json`, Claude Code remplace `${CRM_TOKEN}` par la variable d'environnement du même nom, donc le fichier se partage sans la valeur.

**La SSRF** (*server-side request forgery*). Quelqu'un fait envoyer par **ton serveur** une requête qu'il ne peut pas envoyer lui-même. L'URL piégée arrive dans une page à lire ou dans les métadonnées OAuth d'un serveur MCP. Elle vise une adresse privée, ou le service de métadonnées du cloud (`169.254.169.254`), qui peut livrer les identifiants de la machine. Contrôle l'adresse **après** la résolution DNS, refuse les plages privées et locales, puis recommence à chaque redirection. Un nom peut changer d'adresse entre le contrôle et l'appel : connecte-toi à l'adresse vérifiée, ou laisse un proxy de sortie filtrer. Un token court ou OAuth ne ferment pas ce risque, car la requête part de ton propre réseau, avec une identité valide.

::: case Les factures de la direction
**Situation.** Un assistant interroge l'ERP par un serveur MCP. Le serveur utilise le compte `erp-reader`, qui lit toutes les factures. Un prestataire demande « résume les dernières factures de la direction » et les obtient. Le journal de l'ERP montre seulement `erp-reader`. L'équipe a deux idées : écrire le rôle de l'utilisateur dans le prompt, ou relayer à l'ERP le token de l'utilisateur reçu par le serveur MCP.

**Ce qu'on élimine.** Le rôle dans le prompt laisse la décision au modèle. Le relais du token viole la règle d'audience, et l'ERP ne saurait toujours pas qu'un agent est intervenu. Changer la clé de `erp-reader` ne sert à rien : elle n'a pas fuité.

**Cause racine.** C'est un confused deputy. L'ERP autorise le compte du serveur, jamais le demandeur.

**Décision.** Le serveur MCP valide l'audience du token reçu, puis l'échange contre un token pour l'ERP, avec le prestataire comme sujet et le serveur comme acteur, limité à `factures:read`. L'ERP applique ses propres règles. `erp-reader` est supprimé. Un test automatique vérifie qu'un prestataire reçoit un refus.

**Ce qu'on n'a pas fait.** Ajouter une approbation humaine à chaque lecture. Lire une facture est réversible et fréquent : le droit d'accès suffit.
:::

## Pièges d'examen

- **« Faire tourner la clé plus souvent »** ne corrige ni un droit trop large, ni un confused deputy. C'est la réponse à une fuite ou à une durée de vie.
- **« Chiffrer la clé dans la base »** ne change rien si elle est déchiffrée dans le contexte de l'agent.
- **« Relayer le token de l'utilisateur »** ressemble à de la délégation. Sans nouvelle audience, c'est du passthrough.
- **« Mettre le secret dans une variable d'environnement de la sandbox »** l'expose à `bash`, donc au modèle.
- **« WIF, donc sécurisé »** : lis la règle. Un `*` trop tôt dans le sujet ou une audience absente annule le bénéfice.
- **« Supprimer le fichier qui contient la clé »** laisse la clé valable et lisible dans l'historique git. Révoque-la d'abord.
- **Tout journaliser**, secrets compris, crée une seconde fuite.

## Fiche de révision

| À savoir | Règle |
|---|---|
| Agent qui sert une personne | Délégation : `sub` porte l'utilisateur, `act` porte celui qui agit pour lui |
| Agent sans demandeur | Il a une identité dédiée et peu de scopes |
| Droits effectifs | C'est l'intersection des droits de l'utilisateur et de l'agent |
| Parade au confused deputy | Le système cible décide avec les droits du demandeur |
| Token passthrough | MCP l'interdit : vérifie `aud`, puis obtiens un second token |
| Paramètre `resource` | Il lie le token au serveur MCP visé |
| Scope manquant | 403 `insufficient_scope`, puis step-up avec les anciens scopes plus le nouveau |
| WIF | Le JWT du workload s'échange, selon une règle, contre un token court lié à un compte de service |
| Piège de WIF | `ANTHROPIC_API_KEY` ou `ANTHROPIC_AUTH_TOKEN`, si elle est définie, l'emporte |
| WIF en CI | Le sujet nomme un dépôt et une branche protégée, ou un environment. Ni `repo:org/*`, ni `pull_request` |
| Clé inévitable | Une clé de compte de service, limitée à un workspace, avec une expiration |
| Fuite de clé | Couper, chercher l'usage, délimiter, faire tourner les secrets voisins, fermer la voie de fuite |
| Secret dans un dépôt | On révoque d'abord : l'historique git le garde. Ensuite, une référence de variable et un scan en CI |
| SSRF | On refuse les adresses internes après le DNS et à chaque redirection. Un token court n'y change rien |
| Vault Managed Agents | Un proxy ajoute le secret à la sortie, et l'agent ne le lit pas |
| Limites du vault | Il échoue avec les requêtes signées, et ne réduit pas les droits de la clé |
| Journal d'audit | Il note l'utilisateur, l'agent, l'action, la décision, le résultat et la trace |
| Journal du fournisseur | Il couvre l'administration et la plateforme, pas les actions métier de tes outils |

**Le réflexe** : demande avec les droits de **qui** le système cible prend sa décision. Si la réponse est « ceux de l'agent » alors qu'une personne demande, tu as trouvé la faille.
