---
id: identite-secrets
title: Identité, autorisation et secrets
summary: Savoir qui agit, avec quels droits et quelle preuve, sans jamais mettre un secret à portée du modèle.
intro: "Quand un agent agit sur un système, il le fait au nom de quelqu'un. Il faut savoir qui, avec quels droits, et garder les mots de passe loin de lui."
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
  - title: Usage and Cost Analytics API (Claude Docs)
    url: https://platform.claude.com/docs/en/manage-claude/usage-cost-analytics-api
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
- Un agent qui sert un simple utilisateur avec un compte puissant devient un **confused deputy** (délégué trompé) : il prête ses droits sans le vouloir.
- MCP interdit le **token passthrough** (relais de token) : un serveur n'accepte que les tokens émis pour lui, et ne transmet jamais un token qu'il a reçu.
- **Workload Identity Federation** remplace la clé API statique par un token court, échangé contre l'identité que ton cluster émet déjà.
- Un secret ne va ni dans un prompt, ni dans le contexte, ni dans la sandbox. Un proxy l'ajoute **à la sortie**, hors de portée du modèle.
- Le journal d'audit nomme l'**utilisateur et l'agent**, l'action, la décision, le résultat et la trace.

## Trois identités dans une seule requête

Marie demande à un assistant : « Quelles factures sont en retard ? » Derrière cette phrase, trois identités se croisent : Marie, ton application, et le serveur MCP qui interroge la comptabilité. Dans ce module, un **token** est une preuve d'accès temporaire (*access token*), pas l'unité de texte que facture l'API.

```flow
title: Chaque saut présente son propre token
caption: Un saut est un appel d'un service au suivant. Aucun token ne sert à deux sauts.
dir: TB
node u "Marie\ngroupe finance" human
node app "Ton application\nl'agent tourne ici" code
node api "API Claude" claude
node mcp "Serveur MCP\nfactures" code
node sys "Comptabilité" data
u -> app "session de Marie"
app <-> api "token de l'application"
app -> mcp "token émis pour ce serveur"
mcp -> sys "nouveau token, au nom de Marie"
```

**Authentifier** (*authentication*), c'est vérifier une identité. **Autoriser** (*authorization*), c'est décider si cette identité a droit à cette action. Le confused deputy vient de l'autorisation : tout le monde est bien authentifié, mais la décision se prend avec les droits du mauvais acteur.

Claude n'est aucune de ces identités. Il propose un appel, puis ton code, ou la plateforme qui héberge l'agent, l'exécute avec un token. Écrire « l'utilisateur est administrateur » dans le prompt donne une **information**, pas une autorisation.

## Identité de l'agent ou identité de l'utilisateur

| L'agent agit | Identité à utiliser | Exemple | Risque à traiter |
|---|---|---|---|
| Pour une personne présente | Celle de l'utilisateur, par **délégation** (*delegation*) | Lire ses mails ou ses factures | L'agent fait plus que ce que la personne voulait |
| Pour une équipe, sans personne précise | Celle de l'agent, **dédiée** et avec peu de droits | Trier les tickets entrants | Le compte est partagé ou a trop de droits |
| Pour une personne, sur une action sensible | Celle de l'utilisateur, par délégation, **et** une approbation | Valider un paiement | Une instruction injectée déclenche l'action |

Il est tentant de donner à l'agent un compte de service qui voit tout, puis de filtrer les résultats. Un seul filtre oublié montre alors tout à tout le monde.

### La délégation, ou agir au nom de

Avec le flux **on-behalf-of** (au nom de), un service qui agit pour Marie n'emprunte pas son mot de passe et n'utilise pas les droits de son propre compte. Il obtient un token qui porte **les deux noms** : Marie reste le sujet (`sub`), et le champ `act` nomme l'acteur qui agit pour elle. Le standard OAuth de cet échange s'appelle *token exchange* (RFC 8693). C'est le fournisseur d'identité qui décide d'ajouter l'acteur, et le champ peut changer : dans ses tokens v2.0, Microsoft Entra ID met l'application dans `azp`. Le token nomme aussi le service auquel il est destiné, son **audience** (`aud`), et les droits accordés, ses **scopes**.

```seq
title: Le serveur échange le token reçu, il ne le relaie pas
caption: Le serveur MCP et la comptabilité ont ici le même fournisseur d'identité. Dans un token, sub nomme la personne, act celui qui agit pour elle, aud le service destinataire.
actor a "Agent" code
actor i "Fournisseur d'identité" ext
actor m "Serveur MCP" code
actor c "Comptabilité" data
a -> i "demande un token pour le serveur MCP"
i --> a "sub Marie, aud MCP"
a -> m "appelle lire_factures, avec ce token"
m -> m "vérifie aud et scope"
m -> i "échange le token, au nom de Marie"
i --> m "sub Marie, act MCP, aud comptabilité"
m -> c "nouveau token"
c --> m "factures visibles par Marie"
```

La comptabilité applique **les droits de Marie**, et son journal dit « Marie, via le serveur MCP ». L'autre forme d'échange s'appelle *impersonation* : le token ne porte que le nom de Marie, et le journal de la comptabilité ne distingue plus l'agent de la personne.

```matrix
title: Déléguer donne l'intersection des droits, jamais leur somme
caption: Marie fait partie du groupe finance. Son assistant n'a que le scope factures:read, qui permet seulement de lire les factures.
x "Marie a le droit" "non" "oui"
y "L'agent a le scope" "non" "oui"
tl "Lire les factures de la direction : refusé" "Le scope suffit, mais Marie n'y a pas accès."
tr "Lire ses factures : autorisé" "Les deux conditions sont réunies." ok
bl "Lire la paie : refusé" "Aucune des deux conditions n'est remplie."
br "Supprimer une facture : refusé" "Marie en a le droit, mais son assistant n'a pas le scope."
```

## Le confused deputy

Un *confused deputy* est un composant qui a plus de droits que son demandeur, et qui s'en sert pour lui sans vérifier. C'est une **escalade de privilèges** (*privilege escalation*). Un agent est un excellent candidat : il a des tokens, il suit des consignes écrites, et une partie du texte qu'il lit vient de documents écrits par d'autres.

```flow
title: Même demande, même agent : seule change l'identité qui décide
caption: Un prestataire demande les factures de la direction. À gauche, le serveur interroge l'ERP (le logiciel de gestion) avec son propre compte, erp-reader, qui lit tout. À droite, il agit au nom du prestataire.
dir: TB
node p "Prestataire" human
node a "Agent" code
node m1 "Serveur MCP\navec son compte" danger
node m2 "Serveur MCP\navec un token échangé" code
node e1 "ERP\nvérifie erp-reader" data
node e2 "ERP\nvérifie le prestataire" data
node r1 "Factures livrées\nconfused deputy" danger
node r2 "Refus\net journal exact" ok
p -> a
a -> m1
a -> m2
m1 -> e1 "compte erp-reader"
m2 -> e2 "token au nom du prestataire"
e1 -> r1
e2 -> r2
```

La parade : **le système cible décide avec les droits du demandeur, à chaque appel**. Si tu dois garder un compte de service, ton code vérifie le droit avant l'appel, à partir de la session. Ce code est dans le module [outils et moindre privilège](#/m/outils-moindre-privilege).

::: deep La variante propre aux proxys MCP
Un serveur MCP qui sert de proxy vers une API tierce s'y présente souvent avec **un seul** `client_id`, son identifiant d'application. L'utilisateur a déjà donné son accord une fois, et un cookie de consentement reste dans son navigateur. Si le proxy laisse les clients s'enregistrer eux-mêmes, un attaquant y déclare le sien, avec sa propre adresse de retour, puis envoie un lien à la victime. Le service tiers voit le cookie et saute l'écran d'accord. Le code d'autorisation émis par le proxy arrive alors chez l'attaquant.

Les bonnes pratiques de sécurité de MCP imposent au proxy plusieurs mesures, dont trois à retenir : demander un consentement **par client** avant de rediriger vers le tiers, vérifier que l'adresse de retour est exactement celle enregistrée, et utiliser un `state`, une valeur aléatoire à usage unique qui relie la réponse à la demande.
:::

## Le token passthrough, interdit par MCP

Le raccourci est tentant : le serveur MCP reçoit le token de Marie et le transmet tel quel à la comptabilité. La spécification l'interdit deux fois. Un serveur MCP doit vérifier que le token a été **émis pour lui** (son audience, `aud`), et il ne doit **jamais relayer** un token reçu.

| Ce que casse le passthrough | Conséquence |
|---|---|
| L'audience | Un token volé sur un service peut en ouvrir d'autres |
| Les contrôles du serveur | Un client peut appeler l'API directement et contourner les quotas et la validation |
| L'audit | Le journal de l'API peut attribuer l'appel à un autre que le serveur qui l'a relayé |
| L'évolution | Ajouter plus tard un contrôle dans le serveur devient difficile |

La correction utilise deux tokens. Le premier va du client au serveur MCP. Le second va du serveur MCP à l'API : il a sa propre audience, et s'obtient par échange ou par un flux OAuth distinct. C'est l'idée du mTLS (TLS mutuel) dans un service mesh : aucun service ne présente le certificat d'un autre.

## OAuth pour les serveurs MCP distants

Dans MCP, l'autorisation est facultative. Un serveur HTTP qui la met en place suit en principe OAuth 2.1, où il tient le rôle de ressource protégée (*resource server*). Voici les étapes à connaître :

1. Le client appelle sans token et reçoit un **401**. L'en-tête de la réponse donne en général l'adresse des métadonnées de la ressource. Sinon, le client les cherche à une adresse standard.
2. Dans ces métadonnées, il lit quel serveur d'autorisation utiliser, puis lance le flux avec **PKCE** (*Proof Key for Code Exchange*). Grâce à lui, voler le code d'autorisation ne suffit pas pour obtenir le token.
3. Il envoie le paramètre `resource`, qui nomme le serveur MCP visé. Un serveur d'autorisation qui gère ce paramètre lie le token à cette audience.
4. Le serveur MCP valide le token à **chaque** requête.
5. Si un scope manque plus tard, le serveur répond en principe **403** avec `insufficient_scope` et le scope requis. Le client redemande un accord pour les scopes déjà obtenus **plus** celui qui manque, sinon il risque de perdre les premiers. Cette étape s'appelle le *step-up*.

Demande donc peu de scopes au départ. Un token `files:*` volé donne tous les droits sur les fichiers, et le journal ne dit plus quelle opération était voulue.

| Situation | Mécanisme |
|---|---|
| Une personne connecte son assistant | Le flux OAuth interactif de la spécification |
| Un service ou une CI se connecte, sans personne | L'extension *OAuth Client Credentials* |
| L'entreprise règle l'accès de tous ses employés | L'extension *Enterprise-Managed Authorization*, avec le fournisseur d'identité (IdP) |
| Le serveur tourne en local, en `stdio` | Des identifiants d'accès lus dans l'environnement, sans OAuth |

## Appeler l'API Claude sans clé statique

Une clé `sk-ant-…` posée dans un Secret Kubernetes vit longtemps, se copie, et rien ne dit qui s'en sert. **Workload Identity Federation** (WIF) la remplace. Ton pod possède déjà une identité signée par le cluster, un **JWT** (un token signé, que l'on vérifie avec les clés publiques de l'émetteur). Il l'échange contre un token Anthropic court : une heure par défaut dans l'API, réglable d'une minute à 24 heures, sans dépasser deux fois la durée restante du JWT présenté.

WIF vaut pour l'API Claude appelée en direct. Si tu passes par le point d'accès d'un cloud, comme Bedrock ou Google Cloud, tu utilises l'identité de ce cloud, par exemple un rôle IAM.

```seq
title: Le pod échange son identité contre un token court, sans clé à stocker
caption: Dans le JWT, sub nomme le compte du pod, et aud le destinataire, ici Anthropic.
actor k "API server\ndu cluster" ext
actor p "Pod + SDK" code
actor a "Anthropic" claude
k --> p "JWT déposé dans le pod"
p -> a "JWT + identifiant de la règle"
a -> a "vérifie signature, sub et aud"
a --> p "token court d'un compte de service"
p -> a "messages.create"
note p "Le SDK renouvelle le token tout seul"
```

Trois objets se configurent chez Anthropic :

- l'**issuer** : qui signe le JWT ;
- le **compte de service** (*service account*) : au nom de qui on agit ;
- la **règle** (*federation rule*) : quels JWT donnent droit à quel compte, dans quel **workspace** (un espace isolé de ton organisation Claude), avec quel scope et pour combien de temps.

L'ensemble fonctionne comme la méthode d'authentification JWT de HashiCorp Vault. Les *claims* sont les informations que porte le JWT.

| HashiCorp Vault, méthode JWT | WIF Anthropic |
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

Dans le pod, le SDK fait l'échange tout seul à partir de trois variables : `ANTHROPIC_IDENTITY_TOKEN_FILE` (le fichier du JWT), `ANTHROPIC_FEDERATION_RULE_ID` (la règle) et `ANTHROPIC_ORGANIZATION_ID`.

Le scope suit lui aussi le moindre privilège (*least privilege*). `workspace:inference` suffit à un service qui appelle seulement Messages. `workspace:developer`, la valeur par défaut, donne autant de droits qu'une clé API de workspace.

Cinq erreurs reviennent souvent :

- **Une règle trop large.** `system:serviceaccount:*` laisse n'importe quel pod du cluster obtenir un token. Fixe le namespace et le compte.
- **Pas d'audience.** La règle ne distingue plus le token dédié du token par défaut, que chaque pod reçoit sauf réglage contraire.
- **L'ancienne clé oubliée.** Une clé passée dans le code, puis `ANTHROPIC_API_KEY` et `ANTHROPIC_AUTH_TOKEN`, passent **avant** la fédération dans l'ordre où le SDK cherche ses identifiants. S'il en reste une, tu utilises toujours l'ancien secret sans le savoir. Supprime la variable au lieu de la vider : une valeur vide peut garder sa place dans cet ordre.
- **Un cluster privé.** Anthropic ne peut pas y lire les clés publiques. Colle-les dans la configuration de l'issuer, et mets-les à jour quand le cluster change de clé de signature.
- **Un JWT envoyé deux fois.** Par défaut, un JWT qui porte un numéro unique (`jti`) ne s'échange qu'une fois. Une boucle de retries qui renvoie le même est refusée.

### Finir la migration

Des appels qui réussissent ne prouvent pas que la fédération sert : ils réussissent aussi avec l'ancienne clé. Termine dans cet ordre :

1. **Retire la clé partout**, une fois la règle en place : les deux variables et toute clé écrite dans le code, dans le pod, l'image, la CI et les profils shell.
2. **Prouve l'identité utilisée.** Dans le conteneur, la commande `ant auth status` de la CLI d'Anthropic nomme la source retenue. Puis lis l'API *Usage and Cost Analytics* : l'usage de l'ancienne clé (`api_key_id`) tombe à zéro, et les appels apparaissent au nom du compte de service (`actor`), sans clé.
3. **Attends un cycle complet**, tâches hebdomadaires et mensuelles comprises.
4. **Désactive** la clé, observe, puis **supprime-la**. Une clé désactivée peut être réactivée, une clé supprimée non.

Exemple : l'ancienne clé ne sert plus depuis trois semaines, puis un CronJob de facturation l'utilise le 1er du mois. La supprimer plus tôt aurait fait échouer la facturation.

### La même règle pour une CI GitHub Actions

Un job GitHub Actions qui a la permission `id-token: write` peut demander un JWT, signé par l'issuer `https://token.actions.githubusercontent.com`. Son sujet nomme le dépôt et ce qui a lancé le job. Une règle étroite accepte **un dépôt et une branche**. Elle désigne cet issuer, et sa partie `match` devient :

```json
"match": {
  "subject_prefix": "repo:org/depot:ref:refs/heads/main",
  "audience": "https://api.anthropic.com"
}
```

| Motif du sujet | Qui obtient le token |
|---|---|
| `repo:org/*` | Tous les dépôts de l'organisation, pull requests comprises |
| `repo:org/depot:*` | Tous les jobs du dépôt, sur n'importe quelle branche ou pull request, donc aussi un simple contributeur |
| `repo:org/depot:pull_request` | Une pull request, dont l'auteur a pu modifier le workflow avant toute relecture |
| `repo:org/depot:ref:refs/heads/main` | Un job lancé depuis `main`, avec le workflow déjà fusionné. Protège cette branche |
| `repo:org/depot:environment:production` | Un job rattaché à cet *environment* GitHub, avec les relecteurs que tu y exiges |

Si une règle doit accepter plusieurs déclencheurs, garde `repo:org/depot:*` et exige en plus le claim `ref` égal à `refs/heads/main`. Pour un dépôt créé, renommé ou transféré après le 15 juillet 2026, le sujet contient aussi des identifiants numériques (sauf sur GitHub Enterprise Server), comme `repo:org@123456/depot@456789:ref:refs/heads/main`. Décode donc un JWT réel et copie son `sub` exact. Ce JWT vit environ cinq minutes, donc le token Anthropic dure dix minutes au plus, même si la règle autorise une heure.

::: key
WIF supprime le secret à stocker. Il ne corrige pas une règle trop large : la sécurité dépend de ton fournisseur d'identité et des conditions de ta règle (sujet, audience, claims).
:::

### Quand il faut une clé

Certains outils n'acceptent qu'une clé. Choisis son type d'après ce qui se passe quand quelqu'un part :

| Type de clé | Au départ de la personne | Pour quoi |
|---|---|---|
| Personnelle (*personal key*) | Elle cesse de marcher | Un outil que toi seul lances |
| De compte de service (*service account key*) | Elle continue | Un outil partagé, ou qui tourne sans personne |
| De workspace, ancien type (*legacy*) | Elle continue, sans être rattachée à personne | À remplacer |

Limite la clé à **un workspace** et range-la dans ton gestionnaire de secrets. Donne-lui une expiration, fixée à la création, et prévois la clé suivante avant cette date. Crée une clé par workload et par environnement : si l'une fuit, tu n'en coupes qu'une.

Sur l'API Claude, une clé ou une règle limitée à un workspace ne voit pas les ressources des autres. Mets donc la production à part, et sépare les workloads de niveaux de confiance différents.

**Rotation sans coupure** : crée la nouvelle clé, déploie-la, **désactive** l'ancienne, vérifie que tout fonctionne, puis supprime l'ancienne.

**Départ ou passation** (*handoff*) : un agent peut s'arrêter le jour où l'on ferme le compte de son auteur. Transfère donc les accès avant ce jour :

1. **Inventorie** ce qui est au nom d'une personne : clés, tâches planifiées, connecteurs, comptes d'administration de la Console et du cloud.
2. **Recrée** les clés sous un compte de service, déploie-les, puis désactive et supprime les anciennes. Une tâche planifiée qui n'appartient qu'à une personne devient un job de ta CI.
3. **Ouvre** les accès de l'équipe qui reçoit, et fais-les essayer pendant que l'auteur est encore là.
4. **Retire** les droits de l'ancienne équipe à une date fixée. Le reste est dans [la passation](#/m/adr-handoff).

**Clé qui a fuité** : l'ordre change. Coupe d'abord, répare ensuite.

1. **Désactive** la clé tout de suite. Une exception se défend : un service vital, dont l'arrêt coûterait plus que l'abus, reçoit d'abord sa nouvelle clé.
2. **Cherche son usage** depuis la date de la fuite. L'API *Usage and Cost Analytics*, groupée par `api_key_id` et par modèle, montre les volumes heure par heure. Ces données ont quelques heures de retard, jusqu'à 24. L'Activity Feed, présenté plus bas, donne souvent l'adresse IP de l'auteur. Pour la clé d'un autre service, lis les journaux de ce service.
3. **Délimite** ce que la clé ouvrait : workspace, scopes, fichiers. Une clé de l'API Claude permet aussi de créer des sessions avec les vaults de son workspace.
4. **Remplace les secrets voisins**, ceux que contenait le même processus, le même fichier ou le même journal.
5. **Ferme la voie de fuite**, puis supprime la clé.

## Les secrets que l'agent doit utiliser

Pour appeler GitHub ou un CRM, un agent a besoin d'un secret. Il doit pouvoir l'**utiliser**, jamais le **lire**. Un secret lu entre dans le contexte et dans les traces, et peut sortir par une réponse : c'est l'exposition d'identifiants d'accès (*credential exposure*). Un proxy placé hors de la sandbox ajoute donc le secret au moment où la requête part.

### Les vaults de Managed Agents

Un *vault* Managed Agents n'est pas HashiCorp Vault. C'est une collection d'identifiants d'accès (*credentials*), en général ceux d'un utilisateur. Tu la désignes par `vault_ids` à la création de la session. À ce jour, la fonction est en bêta, et elle n'existe pas sur Amazon Bedrock.

| Type d'identifiant d'accès | À quoi il sert | Ce que voit l'agent |
|---|---|---|
| `mcp_oauth` | Un serveur MCP avec OAuth. Le token se renouvelle seul si tu fournis de quoi le renouveler (*refresh token*) | Rien |
| `static_bearer` | Un serveur MCP avec un token fixe | Rien |
| `wag` (*workload authorization grant*, en bêta, accès sur demande) | Un serveur MCP appelé sous l'**identité propre de l'agent**, sans secret à stocker | Rien |
| `environment_variable` | Une CLI, un SDK ou une API appelés depuis la sandbox | Un texte de remplacement opaque |

```flow
title: Le vrai secret n'apparaît qu'après la sortie
caption: Le texte opaque remplace le secret dans la sandbox. La réponse n'est pas filtrée : si le service y met un secret, l'agent le lit.
dir: TB
node s "Code dans la sandbox" code
node p "Proxy de sortie\nl'hôte est-il autorisé ?" claude
node t "api.github.com" ext
node x "Autre hôte\nl'appel échoue" ext
s -> p "texte opaque"
p -> t "oui : vrai secret"
p -> x "non : texte opaque"
t --> s "réponse telle quelle"
```

Deux réglages réduisent l'exposition. `networking` limite les **hôtes** vers lesquels le proxy ajoute le secret. `injection_location` limite l'**endroit** de la requête où il l'ajoute : autorise l'en-tête et interdis le corps, souvent construit avec du contenu lu par l'agent. Par défaut, l'API autorise les deux, et la Console seulement l'en-tête. L'hôte doit aussi être ouvert dans les réglages réseau de la sandbox.

Le mécanisme a des limites :

- Un client qui **signe** la requête avec le secret, comme AWS SigV4, signe le texte opaque et échoue.
- Une réponse revient **telle quelle**. Si le code échange le secret contre un token de session, ce token arrive en clair dans la sandbox. Fais cet échange hors de la sandbox et range le token obtenu dans le vault.
- Un vault appartient au **workspace**. Qui peut y créer une session peut utiliser ses vaults : sépare les niveaux de confiance en workspaces.
- L'agent peut toujours **se servir** de la clé sur les hôtes autorisés. Réduis donc les droits de la clé chez son émetteur.
- Évite de donner à l'agent une clé de l'API Claude, même dans un vault : le code de la sandbox pourrait lancer d'autres sessions, hors de tes budgets et de tes approbations.
- Dans une sandbox que tu héberges, le type `environment_variable` n'est pas encore disponible. Passe par un outil exécuté par ton application, ou par ton propre proxy.

### Avec HashiCorp Vault

| Besoin | HashiCorp Vault | Vault Managed Agents |
|---|---|---|
| Produire un identifiant d'accès court, à la demande | Oui, avec les secrets dynamiques (*dynamic secrets*) | Non, il stocke ce que tu lui donnes. Il sait seulement renouveler un token `mcp_oauth`, et obtenir celui du type `wag` |
| Cacher le secret au code du workload | Non avec son *Agent Injector*, qui écrit le secret dans un fichier du pod | Oui, le proxy l'ajoute hors de la sandbox |
| Journaliser chaque lecture | Oui, dès qu'un *audit device* (une sortie de journal) est activé | Non, des webhooks signalent seulement la création, l'archivage, la suppression ou un échec de renouvellement |

Le piège est dans la deuxième ligne. Écrire un secret dans un fichier du pod convient à un service classique. Pour un agent qui a `bash`, ce fichier est **lisible par le modèle**. HashiCorp Vault reste la source, mais on le lit hors de la sandbox :

```flow
title: L'agent se sert du secret sans jamais le voir
caption: Ton orchestrateur lit le secret dans HashiCorp Vault et le dépose dans le vault Managed Agents de la session. Il le remplace avant son expiration.
dir: TB
node hv "HashiCorp Vault\nsecret dynamique" data
node o "Ton orchestrateur" code
node ag "Agent avec bash\ndans la sandbox" claude
node p "Vault Managed Agents\net proxy de sortie" code
node crm "CRM" ext
hv -> o "secret de courte durée"
o -> p "dépose le secret"
ag -> p "texte opaque"
p -> crm "vrai secret"
```

Les sessions en cours relisent le vault Managed Agents à intervalles réguliers : elles prennent le nouveau secret sans redémarrer.

## Le journal d'audit

Après un incident, le journal d'audit (*audit log*) doit répondre à trois questions : qui a demandé, qui a exécuté, et avec quelle autorisation ? Un journal qui affiche `svc-agent` à chaque ligne ne dit ni qui a demandé, ni quelle règle l'a permis.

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
| Journal du système cible | L'effet, avec l'utilisateur (`sub`) et celui qui agit pour lui (`act`) si le token est délégué | Le contexte de la conversation |
| Activity Feed (flux des événements de l'organisation) de la Compliance API | Les connexions, les réglages, la gestion des clés, la création de fichiers ou de conversations | Les prompts, les réponses et les actions métier de tes outils |

« Facture payée » n'y figure donc pas : seuls ton code et le système cible peuvent l'écrire. Active l'Activity Feed avant d'en avoir besoin, car il n'est pas rempli rétroactivement.

Relie les trois premières sources avec un même identifiant de trace. Écris le journal **depuis le code**, pas depuis un résumé de Claude. Envoie-le vers un stockage que l'agent ne peut pas modifier. N'y mets ni secret ni donnée personnelle, sauf l'identité du demandeur : une empreinte (hash) des arguments permet de vérifier l'appel sans les recopier. Le module [conformité](#/m/conformite) traite la durée de conservation.

## Risque et parade

| Risque | Comment il se voit | Parade |
|---|---|---|
| Secret dans un prompt ou une définition d'agent | La clé apparaît dans les traces | Révoquer la clé tout de suite, puis passer par un vault ou un proxy |
| Clé statique partagée entre environnements | La même clé est déployée à plusieurs endroits | WIF, sinon une clé par workload et par workspace |
| Compte de service trop large | L'agent lit ce que l'utilisateur ne peut pas voir | Délégation et peu de scopes |
| Token passthrough | Le serveur relaie l'en-tête reçu | Vérifier `aud`, puis échanger le token |
| Secret commité dans le dépôt (`.env`, `.mcp.json`, `CLAUDE.md`) | Un scanner de secrets (*secret scanning*) ou une relecture le trouve | Révoquer d'abord, puis mettre une référence comme `${CRM_TOKEN}` à la place de la valeur, et scanner en CI |
| Secret lisible dans la sandbox | Il est dans un fichier ou une variable d'environnement, que `bash` peut lire | L'ajouter à la sortie, par un proxy |
| Secret utilisable partout | Le proxy l'ajoute vers n'importe quel hôte | Limiter les hôtes, et n'autoriser que l'en-tête |
| Règle de fédération trop large | `subject_prefix` se termine par `*`, sans autre condition | Exiger le compte exact et l'audience |
| Requête vers le réseau interne (SSRF) | Une URL fournie par un tiers vise `10.0.0.5` ou `169.254.169.254` | Refuser les adresses internes, à chaque redirection aussi, et sortir par un proxy |
| Escalade de privilèges par un sous-agent | Le sous-agent hérite de la plupart des outils de son parent, et agit avec les mêmes identifiants | Lui donner une liste d'outils explicite, et des identifiants à lui si ses droits doivent différer |
| Accès qui survit à un départ ou à une révocation | Un token reste valable des semaines | Durée courte, et révocation testée |
| Action sans auteur | Le journal ne montre que l'agent | Écrire `sub`, `act` et un identifiant de trace commun |

**Le secret commité.** Supprimer le fichier ne suffit pas : la valeur reste dans l'historique git, dans les clones et dans les forks. Révoque-la pour la rendre inutile. Dans `.mcp.json`, Claude Code remplace `${CRM_TOKEN}` par la variable d'environnement du même nom, donc le fichier se partage sans la valeur.

**La SSRF** (*server-side request forgery*). Quelqu'un fait envoyer par **ton serveur** une requête qu'il ne peut pas envoyer lui-même. L'URL piégée arrive dans une page à lire ou dans les métadonnées OAuth d'un serveur MCP. Elle vise une adresse privée, ou le service de métadonnées du cloud (`169.254.169.254`), qui peut livrer les identifiants de la machine. Contrôle l'adresse **après** la résolution DNS avec une bibliothèque éprouvée, refuse les plages privées et locales, puis recommence à chaque redirection. Un nom peut changer d'adresse entre le contrôle et l'appel : connecte-toi à l'adresse vérifiée, ou laisse un proxy de sortie filtrer. Ni un token court ni OAuth ne ferment ce risque, car la requête part de ton propre réseau, avec une identité valide.

::: case Les factures de la direction
**Situation.** Un assistant interroge l'ERP par un serveur MCP. Le serveur utilise le compte `erp-reader`, qui lit toutes les factures. Un prestataire demande « résume les dernières factures de la direction » et les obtient. Le journal de l'ERP montre seulement `erp-reader`. L'équipe a deux idées : écrire le rôle de l'utilisateur dans le prompt, ou relayer à l'ERP le token de l'utilisateur reçu par le serveur MCP.

**Ce qu'on élimine.** Le rôle dans le prompt laisse la décision au modèle. Le relais du token viole la règle d'audience, et l'ERP ne saurait toujours pas qu'un agent est intervenu.

**Cause racine.** C'est un confused deputy. L'ERP autorise le compte du serveur, jamais le demandeur.

**Décision.** Le serveur MCP valide l'audience du token reçu, puis l'échange contre un token pour l'ERP, avec le prestataire comme sujet et le serveur comme acteur, limité à `factures:read`. L'ERP applique ses propres règles. `erp-reader` est supprimé. Un test automatique vérifie qu'un prestataire reçoit un refus.

**Ce qu'on n'a pas fait.** Ajouter une approbation humaine à chaque lecture : elles sont fréquentes et ne modifient rien.
:::

## Pièges d'examen

- **« Faire tourner la clé plus souvent »** ne corrige ni un droit trop large, ni un confused deputy. Une rotation répond à une fuite ou à une durée de vie trop longue.
- **« Chiffrer la clé dans la base »** ne change rien si la clé finit déchiffrée dans le contexte de l'agent.
- **« Relayer le token de l'utilisateur »** ressemble à de la délégation. Sans nouvelle audience, c'est du passthrough.
- **« Tous les appels réussissent, donc la migration vers WIF est finie »** : l'ancienne clé peut encore servir. Cherche dans l'énoncé quelle identité apparaît.

## Fiche de révision

| À savoir | Règle |
|---|---|
| Agent qui sert une personne | Délégation : `sub` porte l'utilisateur, `act` celui qui agit pour lui. Les droits sont l'intersection des deux |
| Agent sans demandeur | Il a une identité dédiée et peu de scopes |
| Confused deputy | Parade : le système cible décide avec les droits du demandeur |
| Token passthrough | MCP l'interdit : vérifie `aud`, puis obtiens un second token |
| Paramètre `resource` | Il nomme le serveur MCP visé, pour que le token lui soit réservé |
| Scope manquant | 403 `insufficient_scope`, puis step-up avec les anciens scopes plus le nouveau |
| WIF | Le JWT du workload s'échange contre un token court, lié à un compte de service |
| Piège de WIF | `ANTHROPIC_API_KEY` ou `ANTHROPIC_AUTH_TOKEN`, si elle est définie, l'emporte |
| Fin de migration | Retirer la clé partout, prouver l'identité utilisée, attendre un cycle complet, désactiver, puis supprimer |
| WIF en CI | Le sujet nomme un dépôt et une branche protégée, ou un environment. Ni `repo:org/*`, ni `pull_request` |
| Clé inévitable | Une clé de compte de service, limitée à un workspace, avec une expiration |
| Fuite de clé | Couper, chercher l'usage, délimiter, remplacer les secrets voisins, fermer la voie de fuite |
| Secret dans un dépôt | Révoque d'abord, puis mets une référence de variable et scanne en CI |
| SSRF | Refuse les adresses internes après le DNS et à chaque redirection |
| Vault Managed Agents | Un proxy ajoute le secret à la sortie. Il échoue avec les requêtes signées, et ne réduit pas les droits de la clé |

**Le réflexe** : demande avec les droits de **qui** le système cible prend sa décision. Si la réponse est « ceux de l'agent » alors qu'une personne demande, tu as trouvé la faille.
