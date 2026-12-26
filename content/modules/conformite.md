---
id: conformite
title: "Conformité : de l'obligation au contrôle d'architecture"
summary: Résidence, rétention, données personnelles, audit, isolation et chiffrement, traduits en réglages concrets et en preuves.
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

- La **résidence** (*residency*) dit *où* la donnée est traitée et stockée. La **rétention** (*retention*) dit *combien de temps* elle est gardée. Ce sont deux obligations distinctes, avec des contrôles distincts.
- Une obligation devient utile quand tu l'écris en trois colonnes : l'exigence vérifiable, le **contrôle** d'architecture et la **preuve**.
- La **zero data retention** (ZDR) ne couvre ni toutes les fonctions, ni tous les modèles, ni les services tiers que ton agent appelle. Une fonction qui garde un état (Batch, Files, exécution de code, Managed Agents) sort en général de cet accord.
- Une requête qui réussit ne prouve pas qu'elle est couverte. L'API ne bloque pas toujours une fonction non éligible.
- Claude n'est qu'un des endroits où la donnée est copiée. Tes logs, ton index vectoriel, ta mémoire d'agent et tes serveurs MCP comptent autant.

::: note Ce que ce module n'est pas
Il traite d'architecture. Dire si une loi s'applique, ou si une mesure suffit, revient à ton juridique et à ton contrat. Les réglages cités ont été vérifiés le 26 décembre 2026 et ce domaine change vite : relis les pages officielles avant de t'engager.
:::

## Traduire une obligation

Le juridique écrit : « les données des clients doivent être protégées et ne pas quitter le territoire ». Personne ne peut configurer cette phrase. Ton travail consiste à la découper jusqu'à obtenir des réglages.

```flow
title: Une obligation n'est tenue que si la chaîne va jusqu'à la preuve
dir: TB
node a "Obligation\nphrase du contrat ou de la loi" human
node b "Exigence vérifiable\nquelle donnée, où,\ncombien de temps" plain
node c "Inventaire des copies\noù cette donnée se trouve" data
node d "Contrôle imposé\nréglage, code, droit" code
node e "Preuve\nchamp de réponse, journal" ok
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
| Inférence aux États-Unis seulement | `allowed_inference_geos: ["us"]` et `default_inference_geo: "us"` sur le workspace | `usage.inference_geo` dans chaque réponse |
| Aucune conservation par le fournisseur | Accord de ZDR, modèle compatible, et fonctions à état bloquées dans la gateway | Contrat, règle de la gateway, inventaire des appels |
| Données de santé américaines (PHI, *protected health information*) | Contrat BAA signé, organisation séparée en mode HIPAA, et seulement les fonctions éligibles | Contrat, configuration, allowlist des fonctions |
| Effacer une personne sur demande | Inventaire des copies, identifiant stable par personne, suppression par API | Journal des suppressions |
| Un client ne voit jamais les données d'un autre | Workspace, clé, index et mémoire séparés | Tests d'accès croisés en CI |
| Dire qui a fait quoi | Journal d'audit en ajout seul (*append-only*) | Extrait du journal pour un cas tiré au sort |
| Le client garde la main sur la clé | Clé CMEK (*customer-managed encryption key*) dans son propre service de clés (KMS) | Journaux d'usage du KMS |

Le BAA et le mode HIPAA, la loi américaine sur les données de santé, sont expliqués plus bas, tout comme CMEK.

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

Une donnée traitée en Europe et gardée trente jours respecte peut-être la résidence, mais viole une interdiction de conservation. C'est l'inverse pour une donnée traitée n'importe où et aussitôt effacée.

### La résidence

Sur l'API Claude, deux réglages séparés existent :

- **`inference_geo`** fixe où tourne le modèle, requête par requête. Deux valeurs existent à ce jour : `"global"` (par défaut) et `"us"`, qui coûte 10 % de plus. Il faut un modèle de la génération 4.6 ou plus récent : un modèle plus ancien répond par une erreur 400.
- **Workspace geo** fixe où les données sont stockées, et où tournent les traitements annexes comme l'exécution de code. Ce réglage se choisit à la création du workspace et **ne change plus ensuite**. Seule la valeur `"us"` existe aujourd'hui.

Le workspace peut imposer la règle d'inférence avec deux champs, et la différence entre eux est un piège :

| Champ | Effet | Est-ce une garantie ? |
|---|---|---|
| `default_inference_geo` | Valeur utilisée si la requête ne dit rien | Non, une requête peut demander une autre valeur autorisée |
| `allowed_inference_geos` | Liste fermée, une autre valeur reçoit une erreur 400 | Oui |

**Avec une liste réduite à `us`, faut-il aussi régler la valeur par défaut ?** Oui. La valeur par défaut doit faire partie de la liste, donc elle ne peut valoir que `us`. À la création d'un workspace par l'Admin API, une valeur par défaut omise vaut `global` : envoie les deux champs ensemble. Une requête qui ne précise rien prend ensuite cette valeur : elle est calculée aux États-Unis, sans erreur.

Prenons un bureau d'études qui répond à un appel d'offres fédéral américain. Son workspace a la liste `["us"]` et la valeur par défaut `us`. Un vieux script de calcul, qui n'envoie jamais `inference_geo`, continue de marcher, et chaque réponse indique `us`. Un prototype qui demande `global` reçoit un 400.

```python
r = client.messages.create(
    model="claude-sonnet-5-6",
    max_tokens=2000,
    inference_geo="us",
    messages=[{"role": "user", "content": texte}],
)
audit.ecrire(request_id=r._request_id, geo=r.usage.inference_geo)   # la preuve
```

**Et l'Europe ?** À ce jour, `inference_geo` ne propose pas de valeur européenne. L'obligation se règle alors par la **surface de déploiement**. Sur Amazon Bedrock et sur Google Cloud géré par Google, le lieu dépend de l'endpoint que tu appelles, et le fournisseur cloud est responsable du traitement.

```flow
title: La résidence décide de la surface, pas l'inverse
caption: La surface est la porte par laquelle tu appelles Claude, comme l'API Claude ou un cloud.
dir: TB
node q "inference_geo couvre-t-il\nla zone exigée au contrat ?" plain
node us "API Claude\nliste autorisée réduite à la zone" claude
node e "Un endpoint cloud existe-t-il\npour cette zone seulement ?" plain
node c "Prendre cet endpoint\nbloquer les autres par IAM" ok
node k "Signaler l'écart\nrenégocier, ou retirer la donnée" danger
node f "Fonctions manquantes\nles reconstruire chez toi" code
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
| Google Cloud, géré par Anthropic | Anthropic | `inference_geo` à chaque requête. Le workspace autorise toutes les zones et ce réglage est en lecture seule : le verrou se pose donc dans ta gateway |
| Microsoft Foundry | Anthropic | Type de déploiement. `US Data Zone Standard` garde l'inférence aux États-Unis, mais il demande un modèle hébergé sur Azure. Sinon, seul `Global Standard` existe. Aucune zone n'est limitée à l'Union européenne, et `inference_geo` n'a pas d'effet |
| Amazon Bedrock | AWS | Endpoint régional, ou profil d'inférence d'une géographie (UE par exemple), si ton modèle y est proposé. Fin 2026, Opus 5.6 et Sonnet 5.6 n'ont pas de profil européen, Opus 5.5 et Sonnet 5.5 en ont un |
| Google Cloud, géré par Google | Google | Endpoint d'un groupe de régions (`us` ou `eu`), ou d'une seule région pour les modèles plus anciens |

Changer de surface a un prix : certaines fonctions n'y existent pas. À ce jour, la Messages API de Bedrock n'offre par exemple ni recherche web ni exécution de code côté serveur. Quand la résidence est la **contrainte principale**, on accepte ce compromis : on perd la fonction, ou on la reconstruit chez soi. Voir [les surfaces et runtimes](#/m/surfaces-runtimes).

::: trap Le nom de la région ne suffit pas
Bedrock et Google Cloud proposent plusieurs portées : une région, un groupe de régions, ou le monde entier. Avec la portée mondiale, une requête partie de Paris peut être traitée sur un autre continent. Vérifie le type d'endpoint, puis bloque les autres dans la politique IAM et dans l'allowlist réseau. La région de ton cluster ne dit rien de celle de l'inférence.
:::

### La rétention

Sous un accord de ZDR (la documentation dit aujourd'hui « Legacy ZDR »), Anthropic ne stocke ni les prompts ni les réponses une fois la réponse rendue. Cet accord a quatre limites :

1. L'accord s'active **par organisation**, ou par abonnement Azure sur Foundry. Une nouvelle organisation du même groupe n'en hérite pas.
2. Des exceptions subsistent : les obligations légales, et le contenu signalé par les systèmes de sécurité, qui peut être gardé jusqu'à deux ans.
3. Il ne couvre que certaines fonctions et certains modèles.
4. Il s'arrête à Anthropic. Un serveur MCP, un site ou un service **tiers** que l'agent appelle garde ce qu'il reçoit selon sa propre rétention.

La quatrième limite se rate facilement, parce que l'appel part de ton agent « sous ZDR ». Imagine un agent qui envoie un contrat client à un outil de traduction externe. Anthropic ne garde rien, mais le traducteur garde le texte 90 jours, si ses conditions le prévoient. Le même raisonnement vaut pour ton outil d'observabilité. Avant de promettre « rien n'est conservé », fais donc deux listes : chaque **fonction** Claude, à comparer au tableau d'éligibilité, et chaque **destinataire** hors d'Anthropic, à vérifier dans son propre contrat. Un destinataire qui conserve trop se retire, ou ne reçoit qu'un texte pseudonymisé.

Une variante de ZDR est en bêta : **Enterprise Frontier Safeguards** (EFS), qui ouvre les modèles les plus capables aux organisations éligibles sans qu'Anthropic garde les prompts ni les réponses. En échange, une copie de ces échanges part dans **ton** bucket, chiffrée dans un format que ton équipe ne peut pas lire. Ton équipe examine elle-même les cas signalés, et les données de santé (PHI) y sont interdites.

| Fonction | ZDR | HIPAA | Pourquoi |
|---|---|---|---|
| Messages API, PDF joint à la requête, citations | oui | oui | Rien n'est gardé après la réponse |
| Prompt caching | oui | oui | Le cache reste en mémoire, puis s'efface à l'expiration |
| Structured outputs | oui, avec réserve | oui, sans PHI dans le schéma | Le schéma JSON est mis en cache |
| Memory tool, bash, éditeur de texte | oui | oui | Ces outils s'exécutent chez toi, et tu gères le stockage |
| Compaction, context editing, tool search | oui | non | Rien n'est stocké, mais le mode HIPAA ne les couvre pas |
| Batch | non | non | Les résultats sont gardés 29 jours |
| Message threads (la conversation gardée côté serveur) | non | non | Le fil reste en mémoire jusqu'à une heure après son dernier usage |
| Files API | non | non | Les fichiers sont gardés jusqu'à leur suppression ou leur expiration |
| Exécution de code | non | non | Le conteneur est gardé jusqu'à 30 jours |
| Agent Skills par l'API, connecteur MCP | non | non | La rétention standard s'applique |
| Managed Agents | non | non | Les sessions sont gardées jusqu'à leur suppression. La version auto-hébergée fait exception pour la ZDR : tu y stockes toi-même les transcriptions |

Ne retiens pas le tableau par cœur, retiens sa logique. **Une fonction qui garde tes échanges d'une requête à l'autre sort en général de la ZDR.** Le prompt caching y reste éligible, car il ne garde pas le texte : seulement une représentation en mémoire, effacée à l'expiration.

```flow
title: Deux questions classent presque toutes les fonctions
caption: Prédis d'abord, vérifie ensuite dans la page officielle et dans ton contrat.
dir: TB
node q "S'exécute chez toi ?\ntu fournis l'environnement" plain
node s "Garde un état ?\ntes échanges ou tes fichiers restent" plain
node a "Hors du sujet ZDR\nmémoire, bash : à toi de gérer" ok
node b "En général éligible\nMessages, citations, cache" ok
node c "En général hors ZDR\nBatch, Files, exécution de code,\nManaged Agents" danger
q -> a "oui"
q -> s "non"
s -> b "non"
s -> c "oui"
```

Un piège de configuration : les versions récentes de la recherche web et de la lecture web filtrent les résultats avec de l'exécution de code, ce qui les fait sortir de la ZDR par défaut. Le réglage `"allowed_callers": ["direct"]` désactive ce filtrage.

**Certains modèles exigent 30 jours de rétention.** La documentation les appelle *Covered Models* : à cette date, les familles Fable 5 et Mythos 5, et Claude Opus 5.6. Une organisation en ZDR qui migre vers l'un d'eux voit chaque requête échouer (erreur 400, ou 404 pour les Mythos), sauf si Anthropic l'a déclarée éligible. L'exigence vaut aussi sur les plateformes cloud : sur Bedrock et Google Cloud géré par Google, les données gardées restent chez le fournisseur cloud. Tu as quatre solutions :

- garder un modèle qui n'est pas concerné, comme Claude Sonnet 5.6 ;
- demander à Anthropic l'éligibilité du modèle sous ta ZDR ;
- passer un workspace en EFS, si ton organisation y est éligible ;
- activer la rétention standard, donc 30 jours, sur **un workspace dédié**, si l'obligation le permet. Les autres workspaces gardent la ZDR, et ce réglage couvre toutes les requêtes du workspace, quel que soit le modèle.

::: key
Mets la liste des fonctions et des modèles autorisés dans ta **gateway**, par classe de données. L'API accepte souvent une requête qui sort de ton accord. Personne ne t'avertira.
:::

## Données de santé : HIPAA et BAA

Aux États-Unis, la loi HIPAA encadre les données de santé (PHI). Les confier à un prestataire demande un contrat, le **Business Associate Agreement** (BAA). Côté Claude, il faut le BAA signé **et** une organisation où le mode HIPAA est activé.

Six règles à connaître :

- **Le mode HIPAA et la ZDR sont deux accords différents.** Le premier autorise une conservation protégée (chiffrement, contrôle d'accès, audit). Le second supprime la conservation. Une organisation qui traite des PHI utilise le premier, sans avoir besoin du second.
- Le mode HIPAA s'applique à **toute l'organisation** et l'activation est définitive. Prévois donc une organisation pour les PHI, et une autre pour le reste.
- L'API refuse certaines fonctions non éligibles avec une erreur 400, mais une requête acceptée **ne prouve pas** la couverture. La référence est ton BAA.
- Jamais de PHI dans la **définition** d'un schéma JSON : ni nom de propriété, ni valeur d'`enum` ou de `const`, ni `pattern`. La règle vaut pour les structured outputs et pour les outils en `strict: true` : leurs schémas sont mis en cache à part, sans la même protection.
- Claude Code, les fonctions en bêta et l'usage dans la Console ne sont généralement pas couverts.
- Sur Bedrock et Google Cloud géré par Google, le contrat pertinent est celui du fournisseur cloud. Sur Foundry, il faut un BAA avec Anthropic et, si le déploiement est hébergé sur Azure, un autre avec Microsoft.

## Données personnelles : détecter et réduire

La donnée personnelle (*PII*) la mieux protégée est celle que tu n'envoies pas. Avant de chiffrer ou de négocier, demande-toi si la tâche a besoin du nom. Pour résumer une réclamation, il est inutile.

```flow
title: Les extraits de l'index contournent le filtre de la gateway
caption: Chaque copie a sa propre durée de vie. Le masquage se place avant la première.
dir: TB
node u "Utilisateur" human
node g "Gateway\ndétecte et remplace" code
node c "Claude\nrésidence, rétention" claude
node l "Traces et logs" data
node m "Mémoire d'agent" data
node i "Index vectoriel\ndocuments bruts" danger
node t "Serveurs MCP\net outils tiers" ext
u -> g "texte brut"
g -> c "texte pseudonymisé"
g -> l
c -> m
c -> t
i -> c "extraits non filtrés"
```

Nettoie donc aussi les documents, au moment de l'indexation. Filtrer les seuls messages des utilisateurs ne suffit pas.

| Technique | Ce qu'elle fait | Limite |
|---|---|---|
| **Règles** (format, somme de contrôle) | Elles trouvent les IBAN, les cartes, les numéros nationaux | Elles ne voient ni les noms ni le contexte |
| **Modèle de détection** | Il trouve les noms, les adresses et les situations dans du texte libre | Il rate des cas ; si c'est Claude, la donnée lui a déjà été envoyée |
| **Masquage** (*redaction*) | Il supprime la valeur | Il est irréversible et peut gêner la tâche |
| **Pseudonymisation** (*pseudonymization*) | Elle remplace la valeur par une étiquette stable, et la table reste chez toi | Le texte reste une donnée personnelle, puisqu'on peut revenir en arrière |

```python
def resumer(dossier):
    texte, table = pseudonymiser(dossier.texte)   # "[PERSONNE_1]", "[IBAN_1]"
    r = client.messages.create(
        model="claude-sonnet-5-6", max_tokens=1000,
        messages=[{"role": "user", "content": CONSIGNE + texte}])
    journal.ecrire(prompt=texte, request_id=r._request_id)   # déjà pseudonymisé
    if r.stop_reason != "end_turn":                          # réponse coupée ou refusée
        raise ResumeIncomplet(r.stop_reason)
    resume = next(b.text for b in r.content if b.type == "text")
    return restaurer(resume, table)                          # la table reste chez toi
```

Le code cherche le premier bloc de **texte**, et non `content[0]` : Sonnet 5.6 réfléchit par défaut, donc sa réponse peut commencer par un bloc `thinking`.

Mesure la détection **par type de donnée**, avec le *recall* (la part des vraies données personnelles que le détecteur trouve).

```stack
title: 97 % de recall en moyenne peut cacher 100 noms qui fuient
caption: Exemple sur 4 000 données personnelles. Chaque barre représente toutes les données d'un type.
row "3 500 IBAN : 99,4 % trouvés, 20 ratés"
seg "3 480 trouvés" 3480 ok
seg "" 20 danger
row "500 noms : 80 % trouvés, 100 ratés"
seg "400 trouvés" 400 ok
seg "100 envoyés en clair" 100 danger
```

Traite aussi les traces à part : beaucoup d'équipes nettoient le prompt, puis enregistrent la réponse restaurée en clair dans leur outil d'observabilité.

## Le journal d'audit

Un log sert à déboguer. Un journal d'audit sert à **répondre à une question posée par quelqu'un qui ne te croit pas** : qui a demandé cela, qu'a fait l'agent, avec quels droits, qui a approuvé ?

| Champ | Pourquoi |
|---|---|
| Identité humaine à l'origine, identité de l'agent | Distinguer la personne du compte de service |
| Tenant (le client concerné), workspace, `request-id` | Relier ton journal aux réponses de l'API |
| Modèle, version du prompt, version des outils | Reproduire le contexte de la décision |
| Outil appelé, arguments nettoyés, résultat | Savoir ce qui a été fait, pas seulement dit |
| Décision d'autorisation et règle appliquée | Prouver que le contrôle a joué |
| Approbateur et horodatage | Attribuer la responsabilité |
| Lieu d'inférence | Prouver la résidence |
| Lieu de stockage de chaque copie | Prouver l'autre moitié de la résidence |

La résidence demande donc deux preuves par requête. Sur l'API Claude, le lieu d'inférence se lit dans la réponse, avec `usage.inference_geo`. Le lieu de stockage ne s'y trouve pas : note toi-même, avec le même identifiant de requête, chaque stockage qui a reçu une copie (index, traces, sauvegarde) et sa région. Une capture des réglages le jour de l'audit montre l'état du jour, pas celui des douze mois passés.

Écris-le en ajout seul, dans un stockage que l'agent et ses développeurs ne peuvent pas modifier. Écris-le **depuis le harness** : un journal rédigé par le modèle raconte ce que le modèle croit avoir fait.

L'audit demande de garder, la minimisation des données (*data minimization*) demande d'effacer. On les concilie en séparant les métadonnées, qui prouvent, du contenu, qui expose.

```stack
title: La preuve se garde longtemps, le contenu presque pas
caption: Exemple de politique sur 12 mois. L'empreinte (hash) prouve quel texte a été traité, sans le montrer. Les durées réelles viennent de ton juridique.
row "Métadonnées : qui, quand, quelle règle, quel approbateur"
seg "gardées 12 mois" 12 ok
row "Contenu : le prompt et la réponse"
seg "1 mois" 1 danger "en clair"
seg "11 mois" 11 ok "texte effacé, seule son empreinte reste"
```

Côté Anthropic, l'Activity Feed de la Compliance API garde l'activité de l'organisation pendant six ans. L'enregistrement commence à l'activation, et le passé n'est pas récupéré. Cette API donne accès au contenu des produits Claude Enterprise, pas aux échanges de ta propre application : pour ceux-là, c'est à toi de tenir le journal.

## Isoler les tenants

Un **tenant** est un client de ta plateforme. Un workspace isole les ressources que tu crées chez Anthropic, mais il ne remplace pas tes propres contrôles d'accès.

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

| Ressource | Isolation fournie | Ce que tu ajoutes |
|---|---|---|
| Clé d'API | Limitée à un workspace si tu le choisis | Rotation, une clé par service |
| Fichiers, lots, Skills | Par workspace : **toute clé du workspace y accède** | Vérifier l'appartenance avant chaque accès |
| Prompt caching | Par workspace sur l'API Claude, Claude Platform on AWS et Foundry ; par organisation sur Bedrock et Google Cloud géré par Google | Rien pour la sécurité. Mais là où l'isolation est par workspace, deux workspaces ne partagent pas leur cache |
| Débit et dépense | Limites réglables par workspace | Quota par tenant si le workspace est partagé |
| Mémoire d'agent | Un espace de mémoire (*memory store*) est partagé par toutes les sessions qui l'utilisent | Un espace par tenant, jamais d'espace commun en écriture |
| Index vectoriel | Aucune, il est chez toi | Partition par tenant, filtre imposé côté serveur |
| Traces | Aucune, elles sont chez toi | Étiquette de tenant et droits de lecture |

Le nombre de workspaces par organisation est plafonné, à 1 000 par défaut. Avec 20 000 petits clients, on regroupe donc par classe d'exigence et on isole dans l'application.

::: trap Le filtre de tenant choisi par le modèle
Donner à Claude un outil `rechercher(requete, tenant_id)` revient à lui confier l'isolation. Une erreur ou une injection suffit à changer l'identifiant. Le code doit prendre le tenant dans la session authentifiée et le paramètre ne doit pas exister dans le schéma de l'outil.
:::

## Chiffrement et CMEK

Les données stockées sont chiffrées sans que tu aies rien à demander. La question de conformité est : **qui tient la clé ?** Avec les *customer-managed encryption keys* (CMEK), tu crées la clé dans ton propre service de clés (AWS KMS, Google Cloud KMS ou Azure Key Vault), et Anthropic l'utilise pour chiffrer certaines données stockées. Tu peux auditer son usage et couper l'accès. CMEK est réservé aux organisations éligibles et s'active avec ton contact chez Anthropic.

Quatre conséquences à prévoir avant de l'attacher :

- on ne peut **ni la retirer ni la remplacer** par une autre une fois attachée au workspace, mais tu peux en faire la rotation dans ton KMS ;
- elle ne protège que les données écrites **après** sa prise d'effet, qui peut prendre un jour dans un workspace déjà utilisé ;
- si tu la désactives, les requêtes échouent en une heure environ, et tu peux la réactiver. Si tu la supprimes, Anthropic ne peut plus récupérer les données ;
- sur Claude Platform, elle **ne se combine pas avec la Legacy ZDR** dans un même workspace : elle demande la rétention standard de 30 jours, que tu ne peux plus couper ensuite. Avec EFS, c'est possible : elle chiffre alors la copie qui part dans ton bucket.

La clé ne couvre pas tout. Par exemple, l'Activity Feed, les informations de compte et les données gardées moins de 24 heures, comme le cache, restent sous la clé d'Anthropic.

L'incompatibilité avec la Legacy ZDR est logique : une clé protège des données stockées, et la Legacy ZDR promet qu'il n'y en a pas. Exiger les deux au même endroit signale une obligation mal traduite. Demande laquelle des deux compte, ou sépare les données dans deux workspaces.

```flow
title: CMEK ne couvre que la dernière étape
dir: LR
node a "Transport\nTLS" plain
node b "Inférence\ntexte lisible par le modèle" danger
node c "Stockage\nchiffré avec ta clé" ok
a -> b
b -> c "si conservé"
```

CMEK ne répond donc ni à une exigence de résidence, ni à une interdiction d'envoyer la donnée.

::: case L'éditeur de santé qui se croyait couvert par la ZDR
**Situation.** Un éditeur américain fait résumer des dossiers patients. Son organisation Claude a un accord de ZDR et aucun BAA. Chaque nuit, il dépose les PDF par la Files API et lance un lot par la Batch API. L'inférence doit rester aux États-Unis. Un auditeur demande la preuve de conformité, et l'équipe répond : « nous sommes en ZDR ».

**Ce qui ne va pas.** Les PHI demandent un BAA et une organisation HIPAA. La Files API et la Batch API conservent des données et ne sont couvertes par aucun des deux accords. Elles fonctionnaient sans erreur, ce qui a masqué l'écart. Enfin, le workspace avait `us` comme valeur par défaut, avec `global` toujours autorisé.

**Décision.**
1. Arrêter l'envoi de PHI et prévenir le juridique, qui qualifie l'écart.
2. Créer une organisation séparée, avec BAA et mode HIPAA, réservée à ces dossiers.
3. Remplacer Files et Batch par des appels directs à la Messages API, PDF joints dans la requête, cadencés par une file de messages.
4. Régler `allowed_inference_geos` sur `us` seulement et journaliser `usage.inference_geo`.
5. Bloquer dans la gateway toute fonction absente de la liste du BAA, et vérifier qu'aucun schéma JSON ne contient de donnée patient.

**Compromis accepté.** Le tarif réduit des lots est perdu, et l'inférence américaine coûte un peu plus cher. L'obligation passe avant le coût.

**Ce qu'on n'a pas fait.** Ajouter une clé CMEK : elle n'aurait rendu éligible aucune des deux fonctions. Demander à Claude de masquer les noms : la donnée aurait déjà été transmise.
:::

## Pièges d'examen

- **Confondre lieu et durée.** ZDR ne dit rien du pays, `inference_geo` ne dit rien de la conservation.
- **`default_inference_geo` pris pour un verrou.** Seule la liste autorisée impose.
- **« La requête a réussi, donc c'est couvert. »** Faux pour la ZDR comme pour HIPAA.
- **« Nous sommes en ZDR »** alors que l'architecture utilise Batch, Files, l'exécution de code ou Managed Agents.
- **Étendre la ZDR aux tiers.** Un serveur MCP externe ou un outil d'observabilité garde ses données selon son propre contrat.
- **Oublier les composants autour du modèle.** Une inférence bien localisée avec des traces envoyées ailleurs viole quand même la résidence.
- **CMEK comme réponse universelle.** Elle répond à la question « qui tient la clé ? », et à rien d'autre.
- **Isoler par une consigne** (« ne montre que les données de ce client »). L'isolation se fait dans le code et les droits.
- **Migrer de modèle sans vérifier la rétention exigée.** Une évaluation de qualité réussie ne suffit pas.
- Quand aucune option ne satisfait l'obligation, la bonne réponse est de **changer de surface ou de le dire**, pas de promettre.

## Fiche de révision

| À savoir | Règle |
|---|---|
| Résidence | Elle dit où : `inference_geo`, workspace geo, ou région du cloud |
| Rétention | Elle dit combien de temps : rétention standard, ZDR, ou réglage par workspace |
| Verrou de lieu | `allowed_inference_geos` renvoie une erreur 400 hors de la liste. La valeur par défaut doit être dans la liste |
| Preuve du lieu d'inférence | `usage.inference_geo` dans chaque réponse |
| Preuve du lieu de stockage | Ton journal note chaque copie et sa région, par requête |
| Workspace geo | Il se fixe à la création et ne change plus |
| ZDR | L'accord vaut par organisation, avec des exceptions (loi, contenu signalé) |
| Hors ZDR | Batch, Files, message threads, exécution de code, Skills par API, connecteur MCP, Managed Agents |
| Tiers appelés par l'agent | La ZDR d'Anthropic ne les couvre pas. Vérifie la rétention dans le contrat de chacun |
| *Covered Models* | Ils exigent 30 jours de rétention : sous ZDR, la requête échoue sans éligibilité |
| HIPAA | Il faut un BAA signé et une organisation dédiée. Ce n'est pas la ZDR |
| PHI | On n'en met jamais dans un schéma JSON |
| Requête acceptée | Elle ne prouve aucune couverture |
| PII | On évite de les envoyer, sinon on pseudonymise avant la première copie |
| Détecteur de PII | Son recall se mesure par type de donnée |
| Journal d'audit | Le harness l'écrit en ajout seul, et sépare les métadonnées du contenu |
| Fichiers et lots | Toute clé du workspace y accède |
| Tenant | Ton code le prend dans la session authentifiée, jamais dans ce qu'écrit le modèle |
| CMEK | Le client tient la clé. Elle ne se retire plus, ne couvre pas tout, et exclut la Legacy ZDR du même workspace |

**Le réflexe** : demande quelle donnée est concernée, où elle se trouve, combien de temps, et qui le prouve. Cherche ensuite le réglage, et s'il n'existe pas, change de surface.
