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
- MCP interdit le **token passthrough** : un serveur n'accepte que les tokens émis pour lui et n'en transmet jamais un reçu.
- **Workload Identity Federation** remplace la clé API statique par un token court, échangé contre l'identité que ton cluster émet déjà.
- Un secret ne va ni dans un prompt, ni dans le contexte, ni dans la sandbox. Il est ajouté **à la sortie**, hors de portée du modèle.
- Le journal d'audit nomme l'**utilisateur et l'agent**, l'action, la décision et le résultat.

## Trois identités dans une seule requête

Marie demande à un assistant : « Quelles factures sont en retard ? » Derrière cette phrase, trois identités se croisent : Marie, ton application, et le serveur d'outils qui interroge la comptabilité.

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

**Authentifier**, c'est vérifier une identité. **Autoriser**, c'est décider si cette identité a droit à cette action. Le confused deputy vient du second point : tout le monde est bien authentifié, mais la décision se prend avec les droits du mauvais acteur.

Claude n'est aucune de ces identités. Il propose un appel, et ton code l'exécute avec un token. Une phrase du type « l'utilisateur est administrateur » dans le prompt est une **information**, pas une autorisation.

## Identité de l'agent ou identité de l'utilisateur

| L'agent agit | Identité à utiliser | Exemple | Risque à traiter |
|---|---|---|---|
| Pour une personne présente | Celle de l'utilisateur, par **délégation** | Lire mes mails, mes factures | L'agent fait plus que ce que la personne voulait |
| Pour une équipe, sans personne précise | Celle de l'agent, **dédiée** et étroite | Trier les tickets entrants | Un compte partagé et trop large |
| Pour une personne, sur une action sensible | Délégation **et** approbation | Valider un paiement | Une instruction injectée |

La tentation est de donner à l'agent un compte de service qui voit tout, puis de filtrer après. C'est rapide à livrer, mais un seul filtre oublié montre tout à tout le monde.

### La délégation, ou agir au nom de

Avec le flux **on-behalf-of** (au nom de), l'agent n'emprunte pas le mot de passe de Marie et n'utilise pas son propre compte. Il obtient un token qui porte **les deux noms**. Le standard OAuth qui décrit cet échange est le *token exchange* (RFC 8693). Le token obtenu garde Marie comme sujet (`sub`) et ajoute l'acteur qui agit pour elle (`act`).

```seq
title: Le serveur échange le token reçu, il ne le relaie pas
caption: Cas d'un fournisseur d'identité commun au serveur MCP et à la comptabilité.
actor a "Agent" code
actor i "Fournisseur d'identité" ext
actor m "Serveur MCP" code
actor c "Comptabilité" data
a -> i "token pour le serveur MCP"
i --> a "sub Marie, aud MCP"
a -> m "lire_factures + token"
m -> m "vérifie aud et scope"
m -> i "échange, au nom de Marie"
i --> m "sub Marie, act MCP"
m -> c "token pour la compta"
c --> m "factures visibles par Marie"
```

La comptabilité applique **les droits de Marie**, et son journal dit « Marie, via le serveur MCP ». L'autre forme d'échange s'appelle *impersonation* : le token ne porte que Marie, et rien ne distingue plus l'agent de la personne. L'audit devient aveugle.

```matrix
title: Déléguer donne l'intersection des droits, jamais leur somme
caption: Marie, du groupe finance. Son assistant n'a que le scope factures:read.
x "Marie a le droit" "non" "oui"
y "L'agent a le scope" "non" "oui"
tl "Lire les factures de la direction : refusé" "Le scope suffit, mais Marie n'y a pas accès."
tr "Lire ses factures : autorisé" "Les deux conditions sont réunies." ok
bl "Lire la paie : refusé" "Ni l'une ni l'autre."
br "Supprimer une facture : refusé" "Marie le peut, son assistant n'a pas le scope."
```

## Le confused deputy

Un *confused deputy* est un composant qui a plus de droits que celui qui lui parle, et qui s'en sert pour lui sans vérifier. Un agent est un excellent candidat : il a des tokens, il obéit à du texte, et une partie de ce texte vient de documents écrits par d'autres.

```flow
title: Même demande, même agent : seule change l'identité qui décide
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
Un serveur MCP qui sert de proxy vers une API tierce utilise souvent **un seul** `client_id` auprès de cette API. L'utilisateur a déjà donné son accord une fois, et un cookie de consentement reste dans son navigateur. Un attaquant enregistre son propre client auprès du proxy, avec une adresse de retour à lui, puis envoie un lien à la victime. Le serveur tiers voit le cookie, saute l'écran d'accord, et le code d'autorisation du proxy finit chez l'attaquant.

La spécification impose au proxy de demander un consentement **par client**, avant de rediriger vers le tiers, de comparer l'adresse de retour à l'identique, et d'utiliser un `state` aléatoire à usage unique.
:::

## Le token passthrough, interdit par MCP

Le raccourci est tentant : le serveur MCP reçoit le token de Marie et le transmet tel quel à la comptabilité. Une ligne de code, et tout marche. La spécification l'interdit deux fois : un serveur MCP doit vérifier que le token a été **émis pour lui** (son audience, `aud`), et il ne doit **jamais relayer** un token reçu.

| Ce que casse le passthrough | Conséquence |
|---|---|
| L'audience | Un token volé sur un service ouvre tous les autres |
| Les contrôles du serveur | Un client peut appeler l'API directement et éviter quotas et validation |
| L'audit | Le journal montre une identité qui n'est pas celle qui a relayé l'appel |
| L'évolution | Le jour où il faut ajouter une règle, le serveur n'a aucune prise |

La correction garde deux tokens. Le premier va du client au serveur MCP. Le second va du serveur MCP à l'API, avec sa propre audience, obtenu par échange ou par un flux OAuth distinct. Si tu connais le mTLS d'un mesh, l'idée est la même : chaque saut prouve son identité au suivant, personne ne présente le certificat d'un autre.

## OAuth pour les serveurs MCP distants

Pour un serveur MCP en HTTP, l'autorisation s'appuie sur OAuth 2.1. Le serveur MCP est la ressource protégée. Voici le déroulé utile à l'examen :

1. Le client appelle sans token et reçoit un **401**. L'en-tête de la réponse donne en général l'adresse des métadonnées de la ressource. Sinon, le client les cherche à une adresse standard.
2. Il y lit quel serveur d'autorisation utiliser, puis lance le flux avec **PKCE**, qui empêche un voleur de code d'obtenir le token.
3. Il envoie le paramètre `resource`, qui nomme le serveur MCP visé. Le token est lié à cette audience.
4. Le serveur valide le token à **chaque** requête.
5. Un scope manque plus tard : **403** avec `insufficient_scope` et le scope demandé. Le client redemande un accord pour les scopes déjà obtenus **plus** celui qui manque, sinon il perdrait les premiers. C'est le *step-up*.

Demande donc peu de scopes au départ. Un token `files:*` volé ouvre tout, et le journal ne dit plus quelle opération était voulue.

| Situation | Mécanisme |
|---|---|
| Une personne connecte son assistant | Flux OAuth interactif de la spécification |
| Un service ou une CI, sans personne | Extension *OAuth Client Credentials* |
| Tous les employés, politique centrale | Extension *Enterprise-Managed Authorization*, via l'IdP |
| Serveur local en `stdio` | Identifiants lus dans l'environnement, pas d'OAuth |

## Appeler l'API Claude sans clé statique

Une clé `sk-ant-…` posée dans un Secret Kubernetes a les défauts que tu connais : elle dure, elle se copie, et personne ne sait qui l'utilise. **Workload Identity Federation** (WIF) la remplace. Ton pod possède déjà une identité signée par le cluster. Il l'échange contre un token Anthropic de courte durée : une heure par défaut, réglable d'une minute à 24 heures.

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

Trois objets se configurent chez Anthropic : un **issuer** (qui signe), un **compte de service** (*service account*, au nom de qui on agit) et une **règle** (quels JWT correspondent à quel compte, dans quel workspace, pour combien de temps). Si tu pratiques HashiCorp Vault, tu connais déjà la mécanique, c'est celle de sa méthode d'authentification JWT :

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

Le scope suit lui aussi le moindre privilège. `workspace:inference` suffit à un service qui appelle seulement Messages. `workspace:developer`, la valeur par défaut, ouvre autant de droits qu'une clé de workspace.

Quatre erreurs reviennent souvent :

- **Une règle trop large.** `system:serviceaccount:*` laisse n'importe quel pod du cluster obtenir un token. Fixe le namespace et le compte.
- **Pas d'audience.** La règle ne distingue plus le token dédié du token par défaut, que tous les pods possèdent.
- **L'ancienne clé oubliée.** `ANTHROPIC_API_KEY` et `ANTHROPIC_AUTH_TOKEN` passent **avant** la fédération dans l'ordre de résolution du SDK. Si l'une des deux traîne, tu crois être passé à WIF et tu utilises toujours l'ancien secret.
- **Un cluster privé.** Anthropic ne peut pas aller y lire les clés publiques. Tu les colles dans la configuration de l'issuer, et tu les mets à jour quand le cluster change de clé de signature.

::: key
WIF supprime le secret à stocker. Il ne corrige pas une règle trop large : la sécurité dépend alors de ton fournisseur d'identité et des conditions de ta règle (sujet, audience, claims).
:::

### Quand il faut une clé

Certains outils n'acceptent qu'une clé. Choisis alors une **clé de compte de service**, pas une clé personnelle qui meurt au départ de la personne. Limite-la à **un workspace**, donne-lui une expiration, range-la dans ton gestionnaire de secrets. Une clé par workload et par environnement : si une seule fuit, tu en coupes une seule.

Les **workspaces** servent de cloison. Sépare la production du reste, et les workloads de niveaux de confiance différents. Une clé ou une règle limitée à un workspace ne voit pas les ressources des autres.

**Rotation sans coupure** : crée la nouvelle clé, déploie-la, **désactive** l'ancienne, vérifie que tout passe, puis supprime-la. La désactivation est réversible, la suppression ne l'est pas. Pour une clé qui a fuité, l'ordre change : coupe d'abord, répare ensuite.

## Les secrets que l'agent doit utiliser

Un agent doit parfois appeler GitHub ou un CRM. La règle : l'agent peut **utiliser** le secret, jamais le **lire**. Un secret lu entre dans le contexte, dans les traces, et peut sortir par une réponse. Un proxy placé hors de la sandbox ajoute donc le secret au moment où la requête part.

### Les vaults de Managed Agents

Attention au nom : un *vault* Managed Agents est une collection d'identifiants liée à un utilisateur ou à un usage, que tu références par `vault_ids` à la création de la session. Ce n'est pas HashiCorp Vault. À ce jour, la fonction est en bêta.

| Type d'identifiant | Pour | Ce que voit l'agent |
|---|---|---|
| `mcp_oauth` | Serveur MCP avec OAuth, renouvelé seul si tu fournis le refresh token | Rien |
| `static_bearer` | Serveur MCP avec un token fixe | Rien |
| `wag` (bêta, accès sur demande) | Serveur MCP appelé sous l'**identité propre de l'agent**, sans secret à stocker | Rien |
| `environment_variable` | CLI, SDK ou API appelés depuis la sandbox | Un texte de remplacement opaque |

```seq
title: Le vrai secret n'apparaît qu'après la sortie
actor s "Code dans la sandbox" code
actor p "Proxy de sortie" claude
actor t "api.github.com" ext
s -> p "Authorization : texte opaque"
p -> p "hôte autorisé ? en-tête ?"
p -> t "Authorization : vrai secret"
t --> s "réponse, non masquée"
note s "Le secret n'est jamais ici"
```

Deux réglages réduisent l'exposition. `networking` limite les **hôtes** vers lesquels le secret peut être substitué. `injection_location` limite l'**endroit** : garde l'en-tête et coupe le corps, car le corps est souvent construit avec du contenu lu par l'agent. Si tu ne précises rien dans l'API, les deux sont ouverts. La Console, elle, n'ouvre que l'en-tête. L'hôte doit aussi être ouvert dans l'environnement : la première liste dit où le secret peut servir, la seconde où la sandbox peut aller.

Le mécanisme a des limites que l'examen peut exploiter :

- Un client qui **signe** la requête avec le secret, comme AWS SigV4, signe le texte opaque et échoue.
- Une réponse revient **telle quelle**. Si le code échange le secret contre un token de session, ce token arrive en clair dans la sandbox. Fais l'échange dehors et stocke le résultat.
- Un vault appartient au **workspace**. Qui peut y créer une session peut utiliser ses vaults : sépare les niveaux de confiance en workspaces.
- L'agent peut toujours **se servir** de la clé sur les hôtes autorisés. Réduis donc les droits de la clé chez son émetteur.
- Ne donne jamais à l'agent une clé de l'API Claude, même dans un vault : le code de la sandbox pourrait lancer d'autres sessions, hors de tes budgets et de tes approbations.
- Dans une sandbox que tu héberges, le type `environment_variable` n'est pas disponible. Passe par un outil exécuté par ton application, ou par ton propre proxy.

### Avec HashiCorp Vault

| Besoin | HashiCorp Vault | Vault Managed Agents |
|---|---|---|
| Produire un identifiant court, à la demande | Oui, secrets dynamiques | Non, il stocke ce que tu lui donnes (sauf le type `wag`) |
| Cacher le secret au code du workload | Non avec l'agent injector : il écrit le secret dans un fichier du pod | Oui, substitution hors de la sandbox |
| Journal de chaque lecture | Oui, audit devices | Non, des webhooks signalent seulement la création, la suppression ou un échec de renouvellement |

Le piège est dans la deuxième ligne. Injecter un secret dans un fichier du pod est correct pour un service classique. Pour un agent qui a `bash`, ce fichier est **lisible par le modèle**. HashiCorp Vault reste la source, mais la lecture se fait à l'extérieur de la sandbox :

```flow
title: HashiCorp Vault produit le secret, le proxy le porte, l'agent ne le voit pas
dir: TB
node hv "HashiCorp Vault\nidentifiant court" data
node o "Ton orchestrateur" code
node ag "Agent + bash\ndans la sandbox" claude
node p "Vault de session\n+ proxy de sortie" code
node crm "CRM" ext
hv -> o "bail court"
o -> p "met à jour"
ag -> p "texte opaque"
p -> crm "vrai secret"
```

La rotation est prise en compte par les sessions en cours, sans redémarrage.

## Le journal d'audit

Après un incident, trois questions tombent : qui a demandé, qui a exécuté, sur quelle autorisation. Un journal qui affiche `svc-agent` à chaque ligne ne répond à aucune.

```json
{"ts": "2026-12-25T09:14:03Z", "trace_id": "4bf9…",
 "utilisateur": "marie@exemple.fr", "agent": "assistant-compta", "agent_version": 12,
 "action": "facture.lire", "ressource": "F-2291", "arguments_hash": "9c1e…",
 "decision": "allow", "politique": "factures:read", "approbateur": null,
 "resultat": "ok"}
```

| Source | Ce qu'elle prouve | Ce qui lui manque |
|---|---|---|
| Ton serveur d'outils | L'action réelle, l'utilisateur, le résultat | Pourquoi l'agent l'a demandée |
| Traces de l'agent | L'enchaînement, et la décision de permission de chaque appel (`evaluated_permission` dans Managed Agents) | L'effet dans le système cible |
| Journal du système cible | L'effet, avec `sub` et `act` si tu délègues | Le contexte de la conversation |
| Activity Feed de la Compliance API | Connexions, réglages, clés, administration | Tes utilisateurs finaux et tes propres outils |

Relie les quatre avec un même identifiant de trace. Écris le journal **depuis le code**, pas depuis un résumé de Claude. Envoie-le vers un stockage que l'agent ne peut pas modifier. N'y mets ni secret ni contenu personnel : un hash des arguments prouve l'appel sans le recopier. Le module [conformité](#/m/conformite) traite la durée de conservation.

## Risque et parade

| Risque | Comment il se voit | Parade |
|---|---|---|
| Secret dans un prompt ou une définition d'agent | Clé retrouvée dans les traces | Vault ou proxy, puis rotation immédiate |
| Clé statique partagée entre environnements | Une clé, plusieurs adresses IP | WIF, sinon une clé par workload et par workspace |
| Compte de service trop large | L'agent lit ce que l'utilisateur ne voit pas | Délégation, scopes étroits |
| Token passthrough | Le serveur relaie l'en-tête reçu | Vérifier `aud`, échanger le token |
| Secret lisible dans la sandbox | Fichier monté, variable en clair | Substitution à la sortie |
| Secret utilisable partout | Substitution vers tout hôte | Hôtes limités, en-tête seul |
| Règle de fédération trop large | `subject_prefix` terminé par `*` | Compte exact et audience |
| Escalade par sous-agent | Il hérite des outils et des tokens du parent | Liste explicite, session séparée |
| Départ ou révocation ignorés | Un token vit des semaines | Durée courte, révocation testée |
| Action sans auteur | Le journal ne montre que l'agent | `sub` et `act`, identifiant de trace commun |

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
- **« WIF, donc sécurisé »** : lis la règle. Un `*` ou une audience absente annule le bénéfice.
- **Tout journaliser**, secrets compris, crée une seconde fuite.

## Fiche de révision

| À savoir | Règle |
|---|---|
| Agent pour une personne | Délégation : `sub` utilisateur, `act` celui qui agit pour lui |
| Agent sans personne | Identité dédiée, scopes étroits |
| Droits effectifs | Intersection de l'utilisateur et de l'agent |
| Confused deputy | Le système cible décide avec les droits du demandeur |
| Token passthrough | Interdit : vérifier `aud`, obtenir un second token |
| Paramètre `resource` | Lie le token au serveur MCP visé |
| Scope manquant | 403 `insufficient_scope`, puis step-up : anciens scopes plus le nouveau |
| WIF | JWT du workload, règle, compte de service, token court (une heure par défaut) |
| Piège WIF | `ANTHROPIC_API_KEY` ou `ANTHROPIC_AUTH_TOKEN` présente l'emporte |
| Clé inévitable | Compte de service, un workspace, expiration |
| Fuite de clé | Couper d'abord, remplacer ensuite |
| Vault Managed Agents | Substitution à la sortie, l'agent ne lit pas le secret |
| Ses limites | Signatures, tokens renvoyés en clair, droits de la clé |
| Audit | Utilisateur, agent, action, décision, résultat, trace |

**Le réflexe** : demande avec les droits de **qui** le système cible prend sa décision. Si la réponse est « ceux de l'agent » alors qu'une personne demande, tu as trouvé la faille.
