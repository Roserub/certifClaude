---
id: conformite
title: "Conformité : de l'obligation au contrôle d'architecture"
summary: Résidence, rétention, données personnelles, audit, isolation et chiffrement, traduits en réglages concrets et en preuves.
intro: "La conformité, ce sont les règles que ton système doit respecter, sur les données surtout. Chacune doit se traduire en réglage et en preuve."
minutes: 45
objectives: [A5.5]
sources:
  - title: API and data retention (Claude Docs)
    url: https://platform.claude.com/docs/en/manage-claude/api-and-data-retention
  - title: Enterprise Frontier Safeguards (Claude Docs)
    url: https://platform.claude.com/docs/en/manage-claude/enterprise-frontier-safeguards/overview
  - title: Activity Feed de la Compliance API (Claude Docs)
    url: https://platform.claude.com/docs/en/manage-claude/compliance-activity-feed
  - title: Data residency (Claude Docs)
    url: https://platform.claude.com/docs/en/manage-claude/data-residency
  - title: Workspaces (Claude Docs)
    url: https://platform.claude.com/docs/en/manage-claude/workspaces
  - title: Claude in Amazon Bedrock, regions and endpoint types (Claude Docs)
    url: https://platform.claude.com/docs/en/build-with-claude/claude-in-amazon-bedrock
  - title: Claude Models on Google Cloud, Google managed (Claude Docs)
    url: https://platform.claude.com/docs/en/build-with-claude/claude-models-on-google-cloud/google-managed
  - title: Customer-managed encryption keys (Claude Docs)
    url: https://platform.claude.com/docs/en/manage-claude/cmek
  - title: CMEK, data retention, and ZDR (Claude Docs)
    url: https://platform.claude.com/docs/en/manage-claude/cmek-data-retention
---

## En une minute

- La **résidence** (*data residency*) dit *où* la donnée est traitée et stockée. La **rétention** (*data retention*) dit *combien de temps* elle est gardée. Chacune a ses propres contrôles.
- Une obligation devient utile quand tu l'écris en trois colonnes : l'exigence vérifiable, le **contrôle** d'architecture (*control*) et la **preuve** (*evidence*).
- La **zero data retention** (ZDR) est un accord : une fois la réponse rendue, Anthropic ne garde ni les prompts ni les réponses, sauf exceptions (loi, abus). Elle ne couvre ni toutes les fonctions, ni tous les modèles, ni les services tiers que ton agent appelle. Une fonction qui garde un état, comme le traitement par lots (Batch) ou le dépôt de fichiers (Files), n'est en général pas couverte.
- Une requête qui réussit ne prouve pas qu'elle est couverte par l'accord. L'API ne bloque pas toujours une fonction non éligible.
- Claude n'est qu'un des endroits où la donnée est copiée. Tes logs, ton index vectoriel, ta mémoire d'agent et tes MCP servers comptent autant.

::: note Ce que ce module n'est pas
Il traite d'architecture. Dire si une loi s'applique, ou si une mesure suffit, revient à ton service juridique et à ton contrat. Les réglages cités ont été vérifiés le 1er janvier 2027. Relis les pages officielles avant de t'engager, car ils changent vite.
:::

## Traduire une obligation

Le service juridique écrit : « les données des clients doivent être protégées et ne pas quitter le territoire ». Personne ne peut configurer cette phrase. Découpe-la jusqu'à obtenir des réglages.

```flow
title: Une obligation n'est tenue que si la chaîne va jusqu'à la preuve
caption: La surface est la porte par laquelle tu appelles Claude : l'API Claude ou un cloud.
dir: TB
node a "Obligation\nphrase du contrat ou de la loi" human
node b "Exigence vérifiable\nquelle donnée, où,\ncombien de temps" plain
node c "Inventaire des copies\noù cette donnée se trouve" data
node d "Contrôle imposé\nréglage, code, droit" code
node e "Preuve\nréponse de l'API, journal" ok
node f "Écart\nchanger de surface ou renégocier" danger
a -> b
b -> c
c -> d "un contrôle existe"
c -> f "aucun contrôle"
d -> e
```

Côté Claude, beaucoup de réglages se posent sur un **workspace** : un espace isolé de ton organisation, comparable à un namespace Kubernetes, avec ses clés, ses limites et ses ressources.

| Obligation | Contrôle d'architecture | Preuve |
|---|---|---|
| L'inférence (le calcul du modèle) reste aux États-Unis | Sur l'API Claude, deux champs du workspace : `allowed_inference_geos: ["us"]`, les zones permises, et `default_inference_geo: "us"`, la zone par défaut | `usage.inference_geo`, la zone de calcul écrite dans chaque réponse |
| Le fournisseur ne conserve rien | Accord de ZDR, modèle compatible, et blocage dans la gateway des fonctions qui gardent un état | Contrat, règle de la gateway, inventaire des appels |
| Les données de santé américaines (PHI, *protected health information*) sont protégées | Contrat BAA signé, organisation en mode HIPAA, et seulement les fonctions éligibles | Contrat, configuration, allowlist des fonctions |
| Les données d'une personne sont effacées à sa demande | Inventaire des copies, identifiant stable par personne, suppression par API | Journal des suppressions |
| Un client ne voit jamais les données d'un autre | Workspace, clé, index et mémoire séparés | Test en CI où un client essaie de lire les données d'un autre |
| On peut dire qui a fait quoi | Journal d'audit en ajout seul (*append-only*) | Extrait du journal pour un cas tiré au sort |
| Le client garde la main sur la clé | Clé CMEK (*customer-managed encryption key*) dans son propre service de clés (KMS) | Journaux d'usage du KMS |

Le contrat BAA, le mode HIPAA et CMEK sont expliqués plus bas.

La colonne « preuve » élimine les faux contrôles. « Le prompt demande à Claude de ne pas révéler de données personnelles » ne produit aucune preuve, donc ce n'est pas un contrôle de conformité.

## Résidence et rétention, deux axes

```matrix
title: « Où » et « combien de temps » sont deux questions, avec deux contrôles
caption: Lis l'énoncé : « ne doit pas quitter » parle de lieu, « ne doit pas être conservé » parle de durée.
x "Le lieu est imposé ?" "non" "oui"
y "Conserver est interdit ?" "non" "oui"
tl "Contrôle de durée" "ZDR, et seulement des fonctions sans état." claude
tr "Les deux contrôles" "Ils s'ajoutent. L'un ne remplace jamais l'autre." human
bl "Réglages par défaut" "Inférence sans lieu imposé, rétention standard."
br "Contrôle de lieu" "Géographie imposée. La donnée est gardée, au bon endroit." data
```

Une donnée traitée en Europe et gardée trente jours respecte peut-être la résidence, mais viole une interdiction de conservation. À l'inverse, une donnée traitée n'importe où puis aussitôt effacée n'est pas conservée, mais viole la résidence.

### La résidence

Sur l'API Claude, deux réglages séparés existent :

- **`inference_geo`** fixe où tourne le modèle, requête par requête. Deux valeurs existent à ce jour : `"global"` (par défaut) et `"us"`, qui coûte 10 % de plus. Le réglage demande un modèle de la génération 4.6 ou d'une génération plus récente : avec un modèle plus ancien, l'API répond par une erreur 400.
- **Workspace geo** fixe où les données sont stockées, et où tournent les traitements annexes comme l'exécution de code. Ce réglage se choisit à la création du workspace et **ne change plus ensuite**. Seule la valeur `"us"` existe aujourd'hui.

Deux champs du workspace règlent le lieu d'inférence pour toutes ses requêtes. Un seul des deux est une garantie :

| Champ | Effet | Est-ce une garantie ? |
|---|---|---|
| `default_inference_geo` | Valeur utilisée si la requête ne dit rien | Non, une requête peut demander une autre valeur autorisée |
| `allowed_inference_geos` | Liste des valeurs permises : toute autre valeur reçoit une erreur 400 | Oui |

**Avec une liste réduite à `us`, faut-il aussi régler la valeur par défaut ?** Oui. La valeur par défaut doit faire partie de la liste, donc elle ne peut valoir que `us`. À la création d'un workspace par l'Admin API, une valeur par défaut omise vaut `global`, qui n'est pas dans ta liste : envoie donc les deux champs ensemble.

Prenons un bureau d'études dont le workspace est réglé ainsi. Un vieux script, qui n'envoie jamais `inference_geo`, continue de marcher, et chaque réponse indique `us`. Un prototype qui demande `global` reçoit une erreur 400.

```python
r = client.messages.create(
    model="claude-sonnet-5-6",
    max_tokens=2000,
    inference_geo="us",
    messages=[{"role": "user", "content": texte}],
)
audit.ecrire(request_id=r._request_id, geo=r.usage.inference_geo)   # la preuve
```

**Et l'Europe ?** À ce jour, `inference_geo` ne propose pas de valeur européenne. L'obligation se règle alors par la **surface de déploiement**. Sur Amazon Bedrock, par exemple, c'est AWS qui traite la donnée (*data processor*), et non Anthropic. Le lieu dépend de l'endpoint que tu appelles.

Sur Google Cloud, Claude existe en **deux offres** :

- l'offre **gérée par Google** (*Google managed*) fonctionne comme Bedrock : Google traite la donnée, et l'endpoint fixe le lieu ;
- l'offre **gérée par Anthropic** (*Anthropic managed*) suit les règles de l'API Claude, donc sans zone européenne.

« Nous sommes sur Google Cloud » ne suffit donc pas à répondre. Si le contrat exige l'Europe, seule l'offre gérée par Google peut convenir.

```flow
title: La résidence décide de la surface, pas l'inverse
caption: La zone est celle qu'exige le contrat. Google Cloud désigne ici l'offre gérée par Google.
dir: TB
node q "API Claude\ninference_geo propose-t-il la zone ?" plain
node us "Garder l'API Claude\nliste autorisée réduite à la zone" claude
node e "Bedrock ou Google Cloud\nun endpoint limité à la zone\nsert-il ton modèle ?" plain
node c "Prendre cet endpoint\nbloquer les autres\npar une règle du cloud" ok
node k "Signaler l'écart\nrenégocier, ou retirer la donnée" danger
node f "Reconstruire chez toi\nles fonctions absentes de ce cloud" code
q -> us "oui"
q -> e "non"
e -> c "oui"
e -> k "non"
c -> f
```

| Surface | Qui traite la donnée | Comment on fixe le lieu |
|---|---|---|
| API Claude | Anthropic | `inference_geo` et workspace geo |
| Claude Platform on AWS | Anthropic | `inference_geo`, workspace geo non configurable |
| Google Cloud, géré par Anthropic | Anthropic | `inference_geo` à chaque requête. Le workspace ne peut pas imposer de zone : pose ce verrou dans ta gateway |
| Microsoft Foundry | Anthropic | Type de déploiement. `US Data Zone Standard` garde l'inférence aux États-Unis, pour les modèles hébergés sur Azure. `Global Standard` ne fixe aucune zone. Aucun type n'est limité à l'Union européenne |
| Amazon Bedrock | AWS | Endpoint d'une seule région, ou *inference profile* : un identifiant qui limite le calcul à une géographie, comme l'UE. Fin 2026, Opus 5.5 et Sonnet 5.5 ont un profil européen, pas Opus 5.6 ni Sonnet 5.6 |
| Google Cloud, géré par Google | Google | Endpoint d'un groupe de régions (`us` ou `eu`), ou d'une seule région, pour Sonnet 4.6 et les modèles plus anciens |

Changer de surface a un prix : certaines fonctions n'existent pas partout. À ce jour, la Messages API de Bedrock n'offre par exemple ni recherche web ni exécution de code côté serveur. Quand la résidence est la **contrainte principale**, accepte ce compromis : tu te passes de la fonction, ou tu la reconstruis chez toi. Voir [les surfaces et runtimes](#/m/surfaces-runtimes).

::: trap Le nom de la région ne suffit pas
Bedrock et Google Cloud proposent plusieurs portées : une région, un groupe de régions, ou le monde entier. Avec la portée mondiale, une requête de Paris peut être traitée sur un autre continent. Vérifie le type d'endpoint, puis bloque les autres par une règle du cloud : politique d'accès (IAM ou SCP) sur AWS, politique d'organisation (*organization policy*) sur Google Cloud. La région de ton cluster ne dit rien de celle de l'inférence.
:::

### La rétention

Sous un accord de ZDR (la documentation dit aujourd'hui « Legacy ZDR »), Anthropic ne stocke ni les prompts ni les réponses une fois la réponse rendue. Cet accord a quatre limites :

1. L'accord s'active **par organisation**, ou par abonnement Azure sur Foundry. Une nouvelle organisation du même groupe n'en hérite pas.
2. Des exceptions subsistent : les obligations légales, et le contenu signalé par les systèmes de sécurité, qui peut être gardé jusqu'à deux ans.
3. Il ne couvre que certaines fonctions et certains modèles.
4. Il s'arrête à Anthropic. Un MCP server, un site ou un service **tiers** que l'agent appelle garde ce qu'il reçoit selon sa propre rétention.

Les services tiers s'oublient facilement, parce que l'appel part d'un agent « sous ZDR ». Imagine un agent qui envoie un contrat client à un outil de traduction externe. Anthropic ne garde rien, mais le traducteur garde le texte 90 jours, si ses conditions le prévoient. Ton outil d'observabilité pose la même question. Avant de promettre « rien n'est conservé », dresse donc deux inventaires. L'un contient chaque **fonction** Claude utilisée, à comparer au tableau d'éligibilité plus bas. L'autre contient chaque **destinataire** hors d'Anthropic, à vérifier dans son propre contrat. Si un destinataire conserve trop, retire-le, ou ne lui envoie qu'un texte pseudonymisé, où une étiquette remplace chaque nom.

Une variante de ZDR est en bêta : **Enterprise Frontier Safeguards** (EFS). Une organisation éligible peut y utiliser les modèles les plus capables, qui exigent sinon 30 jours de rétention, sans qu'Anthropic garde les prompts ni les réponses. En échange, deux choses arrivent chez toi :

- **Une copie scellée des échanges** (*Sealed Safety Data*). Elle part dans **ton** bucket, chiffrée dans un format que ton équipe ne peut pas lire.
- **Un dossier par cas signalé** (*Safety Case*). La surveillance automatique d'Anthropic peut en ouvrir un quand elle repère un abus possible. Ton équipe l'examine avec tes logs et une version **lisible** des échanges concernés (*Transcript*), puis répond à Anthropic. La relecture humaine par Anthropic, elle, est toujours coupée.

Le piège : Anthropic ne te prévient pas quand un dossier s'ouvre. Surveille ton stockage ou interroge l'API prévue pour cela. Les données de santé (PHI) sont interdites sous EFS.

| Fonction | ZDR | HIPAA | Pourquoi |
|---|---|---|---|
| Messages API, PDF joint à la requête, citations | oui | oui | La fonction n'a rien à garder après la réponse |
| Prompt caching | oui | oui | Le cache reste en mémoire, puis s'efface à l'expiration |
| Structured outputs | oui, sauf le schéma | oui, sans PHI dans le schéma | Le schéma JSON reste en cache jusqu'à 24 heures après son dernier usage |
| Memory tool, bash, éditeur de texte | oui | oui | Ces outils s'exécutent chez toi, et tu gères le stockage |
| Compaction et context editing (alléger l'historique), tool search (charger les outils à la demande) | oui | non | Rien n'est stocké, mais le mode HIPAA ne couvre pas ces fonctions |
| Batch | non | non | Les résultats sont gardés 29 jours |
| Message threads (la conversation gardée côté serveur) | non | non | Le fil reste en mémoire jusqu'à une heure après son dernier usage |
| Files API | non | non | Les fichiers sont gardés jusqu'à leur suppression ou leur expiration |
| Exécution de code | non | non | Le conteneur est gardé jusqu'à 30 jours |
| Agent Skills par l'API, MCP connector (l'API appelle elle-même un MCP server) | non | non | La rétention standard s'applique |
| Managed Agents | non | non | Les sessions sont gardées jusqu'à leur suppression. La version auto-hébergée fait exception pour la ZDR : tu stockes toi-même les transcriptions des sessions |

N'apprends pas ce tableau par cœur, retiens sa logique. **Une fonction qui garde tes échanges d'une requête à l'autre n'est en général pas couverte par la ZDR.** Le prompt caching reste éligible, car il ne garde pas le texte. Il n'en garde qu'une représentation calculée, en mémoire, effacée à l'expiration.

```flow
title: Deux questions classent presque toutes les fonctions
caption: Prédis d'abord, vérifie ensuite dans la page officielle et dans ton contrat.
dir: TB
node q "La fonction s'exécute chez toi ?\ntu fournis l'environnement" plain
node s "Elle garde un état ?\ntes échanges ou tes fichiers restent" plain
node a "Éligible\nmemory tool, bash :\ntu gères le stockage" ok
node b "En général éligible\nMessages, citations, cache" ok
node c "En général hors ZDR\nBatch, Files, exécution de code,\nManaged Agents" danger
q -> a "oui"
q -> s "non"
s -> b "non"
s -> c "oui"
```

Un piège de configuration concerne la recherche web et la lecture web. À partir des versions `_20260209`, ces outils filtrent leurs résultats avec de l'exécution de code : par défaut, la ZDR ne les couvre donc plus. Le réglage `"allowed_callers": ["direct"]` désactive ce filtrage, et lève cet obstacle.

**Certains modèles exigent 30 jours de rétention**, sauf accord d'Anthropic. La documentation les appelle *Covered Models*. Fin 2026, ce sont les Fable et les Mythos des versions 5 à 5.2, et Claude Opus 5.6. Une organisation en ZDR qui migre vers l'un d'eux sans rien préparer voit ses requêtes échouer : sur l'API Claude, erreur 400, ou 404 pour les Mythos. L'exigence vaut aussi sur les clouds, chacun avec son propre réglage à activer. Sur l'API Claude, tu as quatre solutions :

- garder un modèle qui n'est pas concerné, comme Claude Sonnet 5.6 ;
- demander à Anthropic l'éligibilité du modèle sous ta ZDR ;
- passer un workspace en EFS, si ton organisation y est éligible ;
- activer la rétention standard, donc 30 jours, sur **un workspace dédié**, si l'obligation le permet. Cette rétention vaut alors pour toutes les requêtes de ce workspace, quel que soit le modèle. Les autres workspaces gardent la ZDR.

::: key
Mets la liste des fonctions et des modèles autorisés dans ta **gateway**, par classe de données. L'API peut accepter une requête qui sort de ton accord, sans t'avertir.
:::

## Données de santé : HIPAA et BAA

La loi américaine HIPAA (*Health Insurance Portability and Accountability Act*) encadre les données de santé (PHI) que détiennent notamment les soignants et les assureurs. Pour les confier à un prestataire, il faut un contrat, le **Business Associate Agreement** (BAA). Côté Claude, il faut le BAA signé **et** une organisation où le mode HIPAA est activé.

Six règles à connaître :

- **Le mode HIPAA et la ZDR sont deux accords différents.** Le mode HIPAA autorise une conservation protégée (chiffrement, contrôle d'accès, audit). La ZDR supprime la conservation. Une organisation qui traite des PHI utilise le mode HIPAA, sans avoir besoin de la ZDR.
- Le mode HIPAA s'applique à **toute l'organisation** et son activation est définitive. Prévois donc une organisation pour les PHI, et une autre pour le reste.
- L'API refuse certaines fonctions non éligibles avec une erreur 400, mais une requête acceptée **ne prouve pas** la couverture. La référence est ton BAA.
- Ne mets jamais de PHI dans la **définition** d'un schéma JSON : ni nom de propriété, ni valeur d'`enum` ou de `const`, ni `pattern`. La règle vaut pour les structured outputs et pour les outils en `strict: true`. Leurs schémas sont mis en cache à part, sans la même protection.
- Claude Code et l'usage dans la Console ne sont **pas couverts**. Une fonction en bêta ne l'est pas non plus, sauf si le tableau officiel la dit éligible.
- Sur Bedrock et Google Cloud géré par Google, le contrat pertinent est celui du fournisseur cloud. Sur Foundry, il faut un BAA avec Anthropic et, si le déploiement est hébergé sur Azure, un autre avec Microsoft.

## Données personnelles : détecter et réduire

La donnée personnelle (PII, *personally identifiable information*) la mieux protégée est celle que tu n'envoies pas. Avant de chiffrer ou de négocier, demande-toi si la tâche a besoin du nom de la personne. Pour résumer une réclamation, ce nom est inutile.

```flow
title: Les extraits de l'index contournent le filtre de la gateway
caption: En rouge, la source que rien ne filtre. Chaque endroit où la donnée arrive en garde une copie, avec sa propre durée de vie.
dir: TB
node u "Utilisateur" human
node g "Gateway\ndétecte et remplace" code
node c "Claude" claude
node l "Traces et logs" data
node m "Mémoire d'agent" data
node i "Index vectoriel\ndocuments bruts" danger
node t "MCP servers\net outils tiers" ext
u -> g "texte brut"
g -> c "texte pseudonymisé"
g -> l
c -> m
c -> t
i -> c "extraits non filtrés"
```

Filtre donc avant la première copie. Pour les messages, c'est dans la gateway. Pour les documents, c'est au moment de l'indexation.

| Technique | Ce qu'elle fait | Limite |
|---|---|---|
| **Règles** (format, somme de contrôle) | Elles trouvent les IBAN, les numéros de carte et les numéros d'identité | Elles ne voient ni les noms ni le contexte |
| **Modèle de détection** | Il trouve les noms, les adresses et les descriptions de personnes dans du texte libre | Il rate des cas. Et si ce modèle est Claude, la donnée lui a déjà été envoyée |
| **Masquage** (*redaction*) | Il supprime la valeur | Il est irréversible et peut gêner la tâche |
| **Pseudonymisation** (*pseudonymization*) | Elle remplace la valeur par une étiquette stable, et la table reste chez toi | Le texte reste une donnée personnelle, puisque la table permet de retrouver la personne |

```python
def resumer(dossier):
    texte, table = pseudonymiser(dossier.texte)   # "[PERSONNE_1]", "[IBAN_1]"
    r = client.messages.create(
        model="claude-sonnet-5-6", max_tokens=4000,
        messages=[{"role": "user", "content": CONSIGNE + texte}])
    journal.ecrire(prompt=texte, request_id=r._request_id)   # déjà pseudonymisé
    if r.stop_reason != "end_turn":                          # réponse coupée ou refusée
        raise ResumeIncomplet(r.stop_reason)
    resume = next(b.text for b in r.content if b.type == "text")
    return restaurer(resume, table)                          # la table reste chez toi
```

Le code cherche le premier bloc de **texte**, et non `content[0]` : Sonnet 5.6 décide lui-même s'il réfléchit, donc sa réponse peut commencer par un bloc `thinking`. Cette réflexion compte dans `max_tokens` : garde de la marge.

Mesure la détection **par type de donnée**, avec le recall : la part des vraies données personnelles que le détecteur trouve.

```stack
title: Un recall global de 97 % peut cacher 100 noms qui fuient
caption: Exemple sur 4 000 données personnelles, dont 3 880 trouvées. Chaque barre représente toutes les données d'un type. En vert, les données trouvées ; en rouge, les données ratées, donc envoyées en clair.
row "3 500 IBAN : 99,4 % trouvés, 20 ratés"
seg "3 480 trouvés" 3480 ok
seg "" 20 danger
row "500 noms : 80 % trouvés, 100 ratés"
seg "400 trouvés" 400 ok
seg "100 ratés" 100 danger
```

Vérifie aussi les traces. Beaucoup d'équipes nettoient le prompt, puis enregistrent dans leur outil d'observabilité la réponse où les vrais noms ont été remis.

## Le journal d'audit

Un log sert à déboguer. Un journal d'audit (*audit log*) sert à **répondre à une question posée par quelqu'un qui ne te croit pas** : qui a demandé cela, qu'a fait l'agent, avec quels droits, qui a approuvé ?

| Champ | Pourquoi |
|---|---|
| Identité humaine à l'origine, identité de l'agent | Distinguer la personne du compte de service |
| Tenant (le client concerné), workspace, `request-id` | Relier ton journal aux réponses de l'API |
| Modèle, version du prompt, version des outils | Reproduire le contexte de la décision |
| Outil appelé, arguments sans donnée personnelle, résultat | Savoir ce que l'agent a fait, pas seulement ce qu'il a dit |
| Décision d'autorisation et règle appliquée | Prouver que le contrôle a fonctionné |
| Approbateur et horodatage | Attribuer la responsabilité |
| Lieu d'inférence | Prouver la résidence du calcul |
| Lieu de stockage de chaque copie | Prouver la résidence des données gardées |

Voici une ligne de ce journal. Si elle affichait seulement `svc-agent`, un compte de service, elle ne dirait ni qui a demandé, ni quelle règle l'a permis.

```json
{"ts": "2026-12-25T09:14:03Z", "trace_id": "4bf9…",
 "utilisateur": "marie@exemple.fr", "agent": "assistant-compta", "agent_version": 12,
 "action": "facture.lire", "ressource": "F-2291", "arguments_hash": "9c1e…",
 "decision": "allow", "politique": "factures:read", "approbateur": null,
 "resultat": "ok"}
```

Le tableau demande aussi deux lieux. Sur l'API Claude, le lieu d'inférence se lit dans la réponse, avec `usage.inference_geo`. Le lieu de stockage n'y figure pas. Note donc toi-même, avec le même identifiant de requête, chaque stockage qui a reçu une copie (index, traces, sauvegarde) et sa région. Une capture des réglages faite le jour de l'audit ne dit rien des douze mois passés.

Écris ce journal en ajout seul, dans un stockage que ni l'agent ni ses développeurs ne peuvent modifier. Écris-le **depuis le harness**, le code qui entoure le modèle. Un journal rédigé par Claude raconterait ce que Claude croit avoir fait.

Aucune source ne suffit seule. Relie les trois premières de ce tableau par un même identifiant de trace.

| Source | Ce qu'elle prouve | Ce qui lui manque |
|---|---|---|
| Ton MCP server, ou le code qui exécute tes outils | L'action réelle, l'utilisateur, le résultat | La raison pour laquelle l'agent l'a demandée |
| Traces de l'agent | L'ordre des appels, et la décision de permission de chacun (`evaluated_permission` dans Managed Agents) | L'effet dans le système cible |
| Journal du système cible | L'effet. Si le token de l'agent est émis au nom de l'utilisateur, le journal nomme l'utilisateur (`sub`) et l'agent (`act`) | Le contexte de la conversation |
| Activity Feed (flux des événements de l'organisation) de la Compliance API | Les connexions, les réglages, la gestion des clés, la création de fichiers ou de conversations | Les prompts, les réponses et les actions métier de tes outils |

« Facture payée » ne figure donc pas dans l'Activity Feed : seuls ton code et le système cible peuvent l'écrire. Dans ton journal, ne mets ni secret ni donnée personnelle, sauf l'identité du demandeur. Une empreinte (hash) des arguments permet de vérifier l'appel sans les recopier.

L'audit demande de garder des traces, alors que la minimisation des données (*data minimization*) demande d'en effacer. Pour respecter les deux, sépare les métadonnées, qui servent de preuve, du contenu, qui expose les personnes.

```stack
title: La preuve se garde longtemps, le contenu presque pas
caption: Exemple de politique sur 12 mois. L'empreinte (hash) permet de vérifier plus tard qu'un texte est bien celui qui a été traité, sans le garder. Ton service juridique fixe les durées réelles.
row "Métadonnées : qui, quand, quelle règle, quel approbateur"
seg "gardées 12 mois" 12 ok
row "Contenu : le prompt et la réponse"
seg "1 mois" 1 danger "en clair"
seg "11 mois" 11 ok "texte effacé, son empreinte reste"
```

Côté Anthropic, la Compliance API fournit un fil d'activité, l'Activity Feed. Il enregistre par exemple les connexions et les changements d'administration, et garde chaque événement six ans. L'enregistrement commence quand tu actives cette API : active-la avant d'en avoir besoin. Côté contenu, elle donne accès aux conversations des produits Claude Enterprise, pas aux échanges de ta propre application. Pour ceux-là, c'est à toi de tenir le journal.

## Isoler les tenants

Un **tenant** est un client de ta plateforme. L'isolation des tenants (*tenant isolation*) empêche l'un de voir les données d'un autre. Un workspace sépare les ressources que tu crées chez Anthropic, mais il ne remplace pas tes propres contrôles d'accès.

```flow
title: Le contrat du client décide de son niveau d'isolation
caption: Dans les trois cas, ton code prend le tenant dans la session de l'utilisateur, jamais dans ce qu'écrit le modèle.
dir: TB
node q "Que demande le contrat ?" human
node a "Organisation à part\nPHI et mode HIPAA" data
node b "Un workspace par client\nclé, limites, rétention, CMEK" claude
node c "Workspace partagé\nisolation dans ton code" code
q -> a "régime HIPAA"
q -> b "réglage propre au client"
q -> c "rien de particulier"
```

Sauf mention contraire, ce tableau décrit l'API Claude :

| Ressource | Isolation fournie | Ce que tu ajoutes |
|---|---|---|
| Clé d'API | Limitée à un workspace si tu le choisis | Rotation, une clé par service |
| Fichiers, lots, Skills | Par workspace : **toute clé qui travaille dans ce workspace y accède** | Vérifier l'appartenance avant chaque accès |
| Prompt caching | Par workspace sur l'API Claude, Claude Platform on AWS et Foundry ; par organisation sur Bedrock et Google Cloud géré par Google | Rien pour la sécurité. Mais si l'isolation est par workspace, chaque workspace paie sa propre mise en cache du même préfixe |
| Débit et dépense | Limites réglables par workspace | Quota par tenant si le workspace est partagé |
| Mémoire d'agent (Managed Agents) | Par workspace. Un même espace de mémoire (*memory store*) peut servir à plusieurs sessions | Un espace par tenant, jamais d'espace commun en écriture |
| Index vectoriel | Aucune, il est chez toi | Partition par tenant, filtre imposé côté serveur |
| Traces | Aucune, elles sont chez toi | Étiquette de tenant et droits de lecture |

Le nombre de workspaces par organisation est plafonné, à 1 000 par défaut. Avec 20 000 petits clients, regroupe donc dans un même workspace ceux qui ont les mêmes exigences, et isole-les dans ton application.

::: trap Le filtre de tenant choisi par le modèle
Donner à Claude un outil `rechercher(requete, tenant_id)` revient à lui confier l'isolation. Une erreur ou une injection suffit à changer l'identifiant. Le code doit prendre le tenant dans la session authentifiée, et le schéma de l'outil ne doit pas contenir ce paramètre.
:::

## Chiffrement et CMEK

Les données stockées sont chiffrées sans que tu aies rien à demander. La question de conformité est : **qui tient la clé ?** Avec les *customer-managed encryption keys* (CMEK), tu crées la clé dans ton propre service de clés (AWS KMS, Google Cloud KMS ou Azure Key Vault), et Anthropic l'utilise pour chiffrer certaines données stockées. Tu peux auditer son usage et couper l'accès. CMEK est réservé aux organisations éligibles et s'active avec ton contact chez Anthropic.

Avant d'attacher la clé à un workspace, prévois quatre conséquences :

- une fois attachée, tu ne peux **ni la retirer ni la remplacer** par une autre, mais tu peux en faire la rotation dans ton KMS ;
- elle ne protège que les données écrites **après** sa prise d'effet, qui peut demander un jour dans un workspace déjà utilisé ;
- si tu la désactives, les requêtes échouent en une heure environ, et tu peux la réactiver. Si tu la supprimes, Anthropic ne peut plus récupérer les données ;
- sur l'API Claude, elle **ne se combine pas avec la Legacy ZDR** dans un même workspace : elle demande la rétention standard de 30 jours, que tu ne peux plus couper ensuite. Elle se combine en revanche avec EFS, et chiffre alors la copie qui part dans ton bucket.

La clé ne couvre pas tout. Par exemple, l'Activity Feed, les informations de compte et les données gardées moins de 24 heures, comme le cache, restent sous la clé d'Anthropic.

L'incompatibilité avec la Legacy ZDR est logique : une clé protège des données stockées, et la Legacy ZDR promet qu'il n'y en a pas. Si le contrat demande les deux au même endroit, fais préciser laquelle des deux exigences compte, ou sépare les données dans deux workspaces.

```flow
title: CMEK ne couvre que la dernière étape
caption: Avec CMEK, la clé qui chiffre les données stockées est la tienne. TLS chiffre la requête pendant son trajet.
dir: LR
node a "Transport\nTLS" plain
node b "Inférence\ntexte lisible par le modèle" danger
node c "Stockage\nchiffré avec ta clé" ok
a -> b
b -> c "si la donnée est gardée"
```

CMEK ne répond donc ni à une exigence de résidence, ni à une interdiction d'envoyer la donnée.

::: case L'éditeur de santé qui se croyait couvert par la ZDR
**Situation.** Un éditeur américain fait résumer des dossiers patients. Son organisation Claude a un accord de ZDR et aucun BAA. Chaque nuit, il dépose les PDF par la Files API et lance un lot par la Batch API. L'inférence doit rester aux États-Unis. À l'auditeur qui demande une preuve de conformité, l'équipe répond : « nous sommes en ZDR ».

**Ce qui ne va pas.** Les PHI demandent un BAA et une organisation HIPAA. La Files API et la Batch API ne sont couvertes par aucun des deux accords, mais elles fonctionnaient sans erreur, ce qui a masqué l'écart. Enfin, le workspace avait `us` comme valeur par défaut, avec `global` toujours autorisé.

**Décision.**
1. Arrêter l'envoi de PHI et prévenir le service juridique, qui dit si l'écart est une violation à déclarer.
2. Créer une organisation séparée, avec BAA et mode HIPAA, réservée à ces dossiers.
3. Remplacer Files et Batch par des appels directs à la Messages API, PDF joints dans la requête. Une file d'attente règle le rythme des appels.
4. Régler `allowed_inference_geos` sur `us` seulement et journaliser `usage.inference_geo`.
5. Bloquer dans la gateway toute fonction absente de la liste du BAA, et vérifier qu'aucun schéma JSON ne contient de donnée patient.

**Compromis accepté.** Le tarif réduit des lots est perdu, et l'inférence américaine coûte 10 % de plus.

**Ce qu'on n'a pas fait.** Ajouter une clé CMEK : elle n'aurait rendu éligible aucune des deux fonctions. Demander à Claude de masquer les noms : ils auraient déjà été transmis.
:::

## Pièges d'examen

- **Confondre lieu et durée.** ZDR ne dit rien du pays, `inference_geo` ne dit rien de la conservation.
- **« La requête a réussi, donc c'est couvert. »** Faux pour la ZDR comme pour HIPAA.
- **Oublier les composants autour du modèle.** Même si l'inférence a lieu au bon endroit, des traces envoyées ailleurs violent la résidence.
- **Isoler par une consigne** (« ne montre que les données de ce client »), au lieu d'isoler par le code et les droits.
- **Migrer de modèle sans vérifier la rétention exigée.** Une évaluation de qualité réussie ne suffit pas.
- **Promettre malgré tout.** Quand aucun réglage ne satisfait l'obligation, change de surface ou signale l'écart.

## Fiche de révision

| À savoir | Règle |
|---|---|
| Résidence | Elle dit où la donnée est traitée et stockée. Fixe `inference_geo`, workspace geo (choisi à la création) ou la région du cloud |
| Rétention | Elle dit combien de temps la donnée est gardée : rétention standard, ZDR (rien n'est conservé) ou réglage par workspace |
| Verrou de lieu | `allowed_inference_geos` impose la zone. `default_inference_geo` n'est qu'une valeur par défaut |
| Google Cloud | Deux offres : gérée par Google (l'endpoint fixe le lieu) ou par Anthropic (règles de l'API Claude) |
| Preuve du lieu | Pour le calcul, lis `usage.inference_geo`. Pour le stockage, ton journal note chaque copie et sa région |
| ZDR | L'accord vaut par organisation, avec des exceptions (loi, contenu signalé) |
| Hors ZDR, en général | Batch, Files, message threads, exécution de code, Skills par API, MCP connector, Managed Agents |
| Tiers appelés par l'agent | La ZDR d'Anthropic ne les couvre pas. Vérifie la rétention dans le contrat de chacun |
| *Covered Models* | Ils exigent 30 jours de rétention. Sous ZDR, la requête échoue, sauf accord d'Anthropic, EFS (variante de ZDR) ou workspace à 30 jours |
| HIPAA | Il faut un contrat BAA signé et une organisation en mode HIPAA, à part des autres usages. Aucune donnée de santé (PHI) dans la définition d'un schéma JSON |
| PII (données personnelles) | On évite de les envoyer, sinon on pseudonymise avant la première copie |
| Journal d'audit | Le harness l'écrit, pas Claude, en ajout seul. Il sépare les métadonnées, gardées longtemps, du contenu |
| CMEK (clé de chiffrement) | Tu tiens la clé. Elle ne se retire plus, ne couvre pas tout, et exclut la Legacy ZDR du même workspace |

**Le réflexe** : demande quelle donnée est concernée, où elle se trouve, combien de temps, et qui le prouve. Cherche ensuite le réglage. S'il n'existe pas, change de surface.
