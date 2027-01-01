---
id: surfaces-runtimes
title: Choisir la surface et le runtime
summary: Par où appeler Claude, qui fait tourner l'agent, et comment une contrainte de résidence, de conformité ou de fonctionnalité élimine les autres choix.
intro: "On peut appeler Claude par plusieurs chemins : l'API d'Anthropic ou celle d'un fournisseur cloud. Ils n'offrent pas tous la même chose."
minutes: 40
objectives: [A1.6, A5.5]
sources:
  - title: API and data retention (Claude Docs)
    url: https://platform.claude.com/docs/en/manage-claude/api-and-data-retention.md
  - title: Claude in Amazon Bedrock (Claude Docs)
    url: https://platform.claude.com/docs/en/build-with-claude/claude-in-amazon-bedrock.md
  - title: Claude Opus 5.5 sur Amazon Bedrock, régions du profil européen (AWS)
    url: https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-anthropic-claude-opus-5-5.html
  - title: Claude in Microsoft Foundry (Claude Docs)
    url: https://platform.claude.com/docs/en/build-with-claude/claude-in-microsoft-foundry.md
  - title: Claude Models on Google Cloud (Claude Docs)
    url: https://platform.claude.com/docs/en/build-with-claude/claude-models-on-google-cloud/overview.md
  - title: Self-hosted Claude Managed Agents (Claude Docs)
    url: https://platform.claude.com/docs/en/managed-agents/self-hosted.md
---

## En une minute

- Tu prends deux décisions distinctes. La **surface** est le service par lequel tu appelles le modèle. Le **runtime** est ce qui fait tourner la boucle d'agent.
- Commence par les contraintes **éliminatoires** (*hard constraints*) : résidence des données, contrat, conformité, fonction indispensable. Compare ensuite la latence et le confort.
- Demande toujours **qui opère** le service. « Sur AWS » ne suffit pas : Claude Platform on AWS est opéré par Anthropic, Amazon Bedrock par AWS.
- Les fonctions de base existent sur toutes les surfaces. Celles qui manquent hors de l'API Claude sont surtout les **outils exécutés côté serveur** (*server tools*), les Batches (envois groupés) et Managed Agents.
- Un runtime auto-hébergé (*self-hosted*) garde la boucle et l'état chez toi, mais le contexte part toujours vers le modèle.

## Deux axes, à décider dans l'ordre

Imagine deux équipes. La première a un contrat cadre et des rôles IAM chez AWS : elle pose une question de **surface**. La seconde veut un agent qui travaille une heure sur un dépôt : elle pose une question de **runtime**. Un même énoncé peut mêler les deux : traite d'abord celle qui bloque.

```flow
title: Élimine des surfaces d'abord, puis choisis le runtime parmi ceux qui restent
caption: La surface est le service par lequel tu appelles le modèle. Le runtime fait tourner la boucle d'agent. Chaque flèche dit ce qui passe à l'étape suivante.
dir: TB
node c1 "Obligations\nrésidence, contrat, conformité" danger
node c2 "Fonctions indispensables\npar exemple l'exécution de code" data
node s "Surface" claude
node c3 "Forme du travail\ndurée, fichiers, état" plain
node c4 "Équipe\nqui répond la nuit ?" human
node r "Runtime" code
c1 -> c2 "surfaces autorisées"
c2 -> s "surfaces restantes"
s -> r "runtimes disponibles"
c3 -> r
c4 -> r
```

Une équipe qui choisit d'abord Managed Agents, puis découvre que sa seule plateforme autorisée est Vertex AI, chez Google, doit tout refaire.

## Les surfaces

```matrix
title: Avec la même facture cloud, le sous-traitant peut être Anthropic ou le cloud
caption: Le sous-traitant est l'entreprise qui traite les données pour toi. Sur la ligne du haut, la facture et l'identité viennent du cloud dans les deux cases, mais le sous-traitant change.
x "Qui traite les données" "Anthropic" "le fournisseur cloud"
y "Identité et facture" "Anthropic" "le cloud"
tl "Claude Platform on AWS, Google Cloud géré par Anthropic, Foundry" "Le cloud facture, Anthropic traite." claude
tr "Amazon Bedrock, Vertex AI" "Le cloud facture et traite. Il choisit ses dates de sortie." data
bl "API Claude" "Anthropic facture et traite : c'est la surface de référence." claude
br "Aucune offre" "Personne ne vend cette combinaison." plain
```

| Surface | Qui fait tourner le service | Identité et facture | Fonctions de l'API Claude offertes |
|---|---|---|---|
| **API Claude** | Anthropic | Clé d'API ou identité fédérée, contrat Anthropic | Toutes : c'est la référence |
| **Claude Platform on AWS** | Anthropic | IAM (requêtes signées, SigV4) ou clé d'API créée chez AWS. Facture par AWS Marketplace | Presque toutes. Il manque par exemple le fast mode (réponses plus rapides, plus chères) et les tunnels MCP (accès à des MCP servers privés) |
| **Amazon Bedrock** | AWS | IAM, facture AWS | Une partie, ajoutée aux dates choisies par AWS |
| **Claude sur Google Cloud, géré par Anthropic** | Anthropic | IAM Google, sans clé d'API. Facture par Google Cloud Marketplace | Presque toutes, mais pas les tunnels MCP |
| **Vertex AI**, renommé Agent Platform (Claude sur Google Cloud, géré par Google) | Google | IAM Google, facture Google | Une partie, ajoutée aux dates choisies par Google |
| **Microsoft Foundry** | Anthropic, sur ses serveurs ou sur ceux d'Azure selon le déploiement | Identité et facture Azure | Une partie, et davantage si Anthropic héberge le déploiement |

**Deux offres par cloud.** AWS et Google Cloud proposent chacun une offre opérée par Anthropic et une offre qu'ils opèrent eux-mêmes. Une clause « AWS est notre seul sous-traitant » (*data processor*) mène à Bedrock, pas à Claude Platform on AWS. Sur Google Cloud, le choix touche aussi la résidence. Fin 2026, l'offre gérée par Anthropic peut limiter l'inférence (le calcul de la réponse) aux États-Unis, avec le paramètre `inference_geo`, et à aucune autre zone. Pour l'Union européenne, il faut l'endpoint `eu` de l'offre gérée par Google.

**Le mode d'hébergement de Foundry.** Un déploiement « Hosted on Azure » calcule sur les serveurs d'Azure, un déploiement « Hosted on Anthropic » sur ceux d'Anthropic. Dans les deux cas, c'est Anthropic qui opère le service et traite les données. L'exécution de code, les Skills, la Files API et certains modèles récents n'existent qu'en « Hosted on Anthropic ». Exiger « Hosted on Azure » réduit donc aussi le choix du modèle : fin 2026, Opus 5.6 n'y est pas offert.

**Le calendrier.** Bedrock et Vertex AI fixent leurs propres dates d'arrivée et de retrait des modèles. Si tu promets « le nouveau modèle le jour de sa sortie », vérifie d'abord ces dates. Vérifie aussi l'endpoint, l'adresse que tu appelles. Bedrock en a deux : fin 2026, Opus 5.6 et Sonnet 5.6 ne sont servis que par `bedrock-runtime`, pas par `bedrock-mantle`.

### Ce qui manque, et où

La disponibilité change souvent. Ce tableau reflète la documentation de fin 2026 : retiens la logique (qui exécute quoi), et vérifie le détail avant de t'engager. L'offre Google Cloud gérée par Anthropic suit la colonne « API Claude », à quelques exceptions près.

| Fonction | API Claude et Claude Platform on AWS | Bedrock | Vertex AI | Foundry |
|---|---|---|---|---|
| Messages, tool use, streaming, PDF | Oui | Oui, PDF en base64 | Oui, PDF en base64 | Oui |
| Prompt caching, structured outputs, citations | Oui | Oui | Oui | Oui |
| Compaction (résumer l'historique) et context editing (en retirer d'anciens blocs), en bêta | Oui | Oui | Oui | Oui |
| Tool search (charger les outils à la demande) | Oui | Oui | Oui | Oui |
| Recherche web côté serveur | Oui | Non | Oui, mais sans filtrage des résultats | Oui, mais sans filtrage si Hosted on Azure |
| Web fetch (lecture d'une page) côté serveur | Oui | Non | Non | Oui, mais sans filtrage si Hosted on Azure |
| Exécution de code, Skills par API, Files API | Oui | Non | Non | Seulement si Hosted on Anthropic |
| MCP connector : l'API appelle elle-même un MCP server (bêta) | Oui | Non | Non | Oui |
| Message Batches | Oui | Non : AWS a sa propre offre batch | Non : Google a sa propre offre batch | Non |
| Managed Agents, service hébergé (bêta) | Oui | Oui, moins de fonctions | Non | Non |
| `inference_geo` : choix de la zone d'inférence | Oui | Non | Non | Non |

Une règle permet de retrouver ce tableau : **ce que le modèle produit lui-même existe en général partout, ce qu'un serveur doit exécuter ou stocker pour toi manque souvent.** Le tool use classique marche partout, parce que c'est ton code qui exécute l'outil.

```flow
title: Trois questions, dans l'ordre, mènent à la surface
caption: Le sous-traitant est l'entreprise qui traite tes données. La zone d'inférence est le lieu où la réponse est calculée. Vérifie ensuite que la surface en vert offre les fonctions et le modèle visés.
dir: TB
node q1 "Sous-traitant\nle cloud, et lui seul ?" plain
node q2 "Zone d'inférence\nimposée hors des États-Unis ?" plain
node q3 "Achat\nidentité et facture du cloud ?" plain
node reg "Bedrock ou Vertex AI\nendpoint de la zone" ok
node op "Bedrock ou Vertex AI\nendpoint de la zone,\nsi elle est imposée" ok
node an "Offre du cloud\nopérée par Anthropic" ok
node api "API Claude" ok
q1 -> op "oui"
q1 -> q2 "non"
q2 -> reg "oui"
q2 -> q3 "non"
q3 -> an "oui"
q3 -> api "non"
```

::: key Une fonction absente n'élimine pas toujours la surface
Demande-toi si ton service peut la fournir.

- S'il manque la recherche web, déclare ton propre outil de recherche.
- S'il manque le MCP connector, fais tourner un client MCP dans ton service.
- S'il manque Managed Agents, héberge l'Agent SDK, ou le serveur Managed Agents lui-même.
- S'il manque les Batches, regarde si l'offre batch du cloud accepte ton modèle et ta zone. Sinon, monte une file et des workers.

Ce remplacement te coûte du code à écrire et à exploiter : compare ce coût à celui d'un changement de surface.
:::

## Résidence, rétention, garde : à chaque question son contrôle

Un juriste demande : « les données restent-elles en Europe ? ». Sépare la question en quatre.

| Question | Ce qui en décide |
|---|---|
| **Où la réponse est-elle calculée ?** | L'endpoint que tu appelles chez un cloud, ou le paramètre `inference_geo` chez Anthropic |
| **Où les données sont-elles stockées ?** | Les fonctions utilisées (certaines gardent un état), le réglage du workspace, ta propre base |
| **Combien de temps sont-elles gardées ?** | La politique de rétention, ou un accord **ZDR** (*zero data retention*) |
| **Qui y accède ?** | L'opérateur du service, ses sous-traitants, tes propres rôles |

**La résidence** (*data residency*) est le lieu où les données sont traitées ou stockées. Fin 2026, aucune surface opérée par Anthropic ne permet d'imposer l'Europe :

- le paramètre `inference_geo` n'accepte que `us` et `global`, et n'existe qu'à partir des modèles 4.6 ;
- le réglage du workspace, qui fixe le lieu de stockage, n'offre que `us` ;
- Foundry propose les deux mêmes zones de calcul, et la zone américaine y demande un déploiement « Hosted on Azure ».

Pour imposer un calcul dans l'Union européenne, il reste donc deux clouds. Choisis-y le bon endpoint, car un endpoint **global** ne garantit aucune région :

- **Amazon Bedrock** propose un inference profile européen (un identifiant qui fixe les régions de calcul) et, pour certains modèles, des endpoints d'une seule région. Appelle ce profil depuis une région de l'Union, comme Francfort. Depuis Londres ou Zurich, il peut aussi calculer sur place, donc hors de l'Union.
- **Vertex AI** propose l'endpoint multi-région `eu`. Ses endpoints d'une seule région n'offrent aucun modèle plus récent que Sonnet 4.6.

Vérifie enfin que ton modèle y est offert, sans le déduire d'un autre. Fin 2026, Opus 5.6 et Sonnet 5.6 n'ont pas de profil européen sur Bedrock, alors que Fable 5.2, Opus 5.5 et Sonnet 5.5 en ont un.

**La rétention** (*data retention*) est la durée pendant laquelle le fournisseur garde les données. Un accord **ZDR** se demande à Anthropic. Il s'active pour chaque organisation ou, sur Foundry, pour chaque abonnement Azure. Aucun paramètre de requête ne le déclenche. Il couvre l'API Messages, mais pas toutes les fonctions. Sont exclus :

- l'exécution de code, la Files API et les Batches ;
- par défaut, les versions récentes de la recherche web, car elles filtrent leurs résultats avec l'exécution de code ;
- le service Managed Agents, car ses sessions gardent un historique jusqu'à ce que tu l'effaces. Si tu héberges toi-même le serveur, les transcriptions restent chez toi et l'accord redevient possible.

L'accord ne couvre pas non plus tous les modèles. Les **Covered Models** exigent une rétention de 30 jours, sauf si Anthropic accorde une dérogation à ton organisation. Fin 2026, ce sont les modèles Fable, les modèles Mythos et Opus 5.6. Sur l'API Claude, une organisation en ZDR qui les appelle reçoit une erreur 400, ou 404 pour Mythos. Tu peux leur réserver un **workspace** à part, en rétention standard, pour les données qui le permettent. Le reste de l'organisation garde son accord.

L'accord ne suit pas une migration : Claude Platform on AWS et l'offre Google Cloud gérée par Anthropic créent une nouvelle organisation, sans l'accord de l'ancienne. Sur Bedrock ou Vertex AI, c'est la politique du fournisseur cloud qui s'applique. La règle des Covered Models y vaut aussi. Sans dérogation, un appel à Opus 5.6 est refusé tant que tu n'as pas activé un réglage. Chez AWS, c'est la conservation des échanges. Chez Google, c'est leur partage avec Anthropic.

**La garde** désigne ce qui reste physiquement chez toi. Une sandbox dans ton réseau garde les fichiers, mais tout ce que l'agent lit devient un résultat d'outil, puis du contexte envoyé au modèle. Agis donc **avant** : ne monte pas les données interdites dans la sandbox, ou masque-les avant l'appel.

Trois autres obligations accompagnent souvent la résidence. La surface n'y répond qu'en partie.

| Obligation | Ce que la surface apporte | Ce qui reste à ta charge |
|---|---|---|
| **Données personnelles** (*PII*) | Rien : une zone autorisée n'autorise pas tous les contenus | Masque-les ou retire-les avant l'appel |
| **Audit** | Les journaux du cloud (CloudTrail sur AWS) et l'identifiant de chaque requête | Relie chaque appel à un utilisateur, à une version de prompt et à une décision |
| **Isolation des tenants** | Des workspaces ou des comptes cloud séparés, avec leurs clés et leurs limites | Donne à chaque tenant son conteneur, sa session et ses identifiants |

Le module [conformité](#/m/conformite) détaille ces contrôles et la preuve à fournir.

```stack
title: Le contexte quitte ton réseau dans les trois cas
caption: Cinq éléments, chacun compte pour un cinquième de la barre. En vert, ce qui reste chez toi. En rose, ce qui part chez l'opérateur du service ou du modèle.
row "Agent SDK, boucle Messages API ou serveur Managed Agents auto-hébergé"
seg "fichiers, commandes, boucle, historique" 80 ok
seg "contexte" 20 claude
row "Managed Agents hébergé, environnement self_hosted"
seg "fichiers, commandes" 40 ok
seg "boucle, historique, contexte" 60 claude
row "Managed Agents hébergé, environnement cloud"
seg "fichiers, commandes, boucle, historique, contexte" 100 claude
```

## Les runtimes

Le module [Agent SDK et Managed Agents](#/m/sdk-managed-agents) décrit chaque runtime. Ici, on les compare sur les critères qui éliminent.

| Critère | Boucle Messages API | Agent SDK ou Claude Code headless (lancé par un script) | Managed Agents hébergé |
|---|---|---|---|
| Surfaces possibles | Toutes | Toutes, car l'appel au modèle est configurable | API Claude, Claude Platform on AWS, Google Cloud géré par Anthropic, Bedrock (moins de fonctions) |
| Où vit l'état de session | Dans ta base | Dans des fichiers locaux, à copier vers un stockage durable | Dans le service |
| Sandbox | À construire si besoin | Tes conteneurs | Fournie, ou la tienne. Sur Bedrock, toujours la tienne |
| Qui répond d'une panne de la boucle | Toi | Toi | Anthropic, ou AWS sur Bedrock, mais le service est en bêta |
| Time to first token, l'attente avant le premier mot | Le plus court | Il faut d'abord démarrer un sous-processus | L'attente est réduite : le conteneur se prépare dès la création de la session |
| Compatible avec un accord ZDR | Oui, selon le modèle et les fonctions | Oui, selon le modèle et les fonctions. Les transcriptions sont chez toi | Non |
| Effort de construction | Élevé dès qu'il faut des fichiers et une reprise | Moyen | Faible |

::: note Managed Agents : « auto-hébergé » peut désigner le cas 2 ou le cas 3
1. **L'environnement `cloud`** : tout tourne chez Anthropic.
2. **L'environnement `self_hosted`** : le shell et les fichiers sont chez toi, la boucle et l'historique restent chez Anthropic.
3. **Le serveur auto-hébergé** : tu héberges aussi le service, avec la même API à quelques fonctions près, sa base PostgreSQL et ses workers. L'inférence peut passer par l'API Claude, Bedrock, Vertex AI, Foundry ou ta gateway. Fin 2026, l'accès se demande à Anthropic.

Avec le serveur auto-hébergé, tu gardes les données, mais c'est ton équipe qui répond des pannes. Sans précision dans un énoncé, « Managed Agents » désigne le service hébergé, et `self_hosted` l'environnement du cas 2.
:::

**La latence.** Une interface de chat qui doit répondre vite n'a besoin ni d'un sous-processus ni d'un conteneur : prends une boucle Messages API en streaming. Sur une tâche d'une heure, quelques secondes de démarrage ne comptent pas.

**L'exploitation.** Demande qui sera réveillé la nuit. Avec l'Agent SDK, ton équipe gère les pods, les disques, les mises à jour de Claude Code et la purge des transcriptions. Avec Managed Agents, elle gère la configuration, le client qui reçoit les événements et les changements d'un service en bêta.

**La portabilité.** Isole les appels au modèle derrière une petite interface et garde les identifiants de modèle en configuration. Ne vise pas pour autant toutes les surfaces : tu te limiterais aux fonctions qu'elles ont en commun. Évite aussi de changer de surface au milieu d'une conversation : tu perds le cache, et parfois le raisonnement, comme l'explique [l'exécution durable](#/m/execution-durable).

Essaie le simulateur : coche une obligation européenne et un agent long, regarde ce qui est éliminé, puis retire la contrainte de résidence pour voir réapparaître Managed Agents.

::: lab surface
:::

::: case Un assureur européen et son agent de sinistres
**Situation.** Un assureur veut un agent qui lit des dossiers (PDF, photos, courriers), vérifie des garanties et prépare une décision. L'inférence doit se faire dans l'Union européenne. L'entreprise est sur AWS, avec un contrat cadre. Un dossier prend 20 à 40 minutes, et il doit pouvoir reprendre le lendemain. L'architecte propose Managed Agents sur Claude Platform on AWS, « puisque nous sommes sur AWS ».

**Ce qu'on élimine.** Sur Claude Platform on AWS, `inference_geo` ne propose pas l'Europe. Cette surface est donc éliminée, même si l'équipe la préfère. Un environnement `self_hosted` n'y change rien : il déplace les outils, pas l'inférence. L'API Claude est écartée pour la même raison.

**Décision.** La surface est Amazon Bedrock, avec l'inference profile européen appelé depuis Francfort. L'équipe voulait Opus 5.6, mais il n'y est pas offert : elle prend Opus 5.5, qui réussit déjà ses evals. Le runtime est l'Agent SDK, dans le cluster Kubernetes de l'assureur sur AWS (EKS). Chaque dossier a son pod, sa session est copiée vers un stockage externe, et ses fichiers sont sur un volume chiffré. Le PDF et le tool use existent sur Bedrock. La recherche web côté serveur manque, mais l'agent n'en a pas besoin.

**Ce qu'on n'a pas fait.** Managed Agents existe aussi sur Bedrock, dans des régions de l'Union européenne. L'équipe l'écarte aujourd'hui : il est en bêta, avec moins de fonctions, et elle veut garder l'historique des dossiers dans sa propre base. Le serveur Managed Agents auto-hébergé garderait l'historique chez l'assureur et calculerait dans l'Union par Bedrock, mais ce serait un service de plus à exploiter.
:::

::: trap Le fallback qui sort de la conformité
Un fallback hérite de toutes les contraintes du chemin principal. S'il change de région, de surface ou de modèle, il doit encore respecter la résidence, la rétention et le contrat. Si aucun secours ne les respecte, mieux vaut un service dégradé : une file d'attente ou un conseiller.
:::

Voici les secours possibles pour l'assureur, si Opus 5.5 ne répond plus dans le profil européen de Bedrock :

| Secours | Zone | Contrat et rétention | Retenu ? |
|---|---|---|---|
| Autre modèle, même profil européen | Union européenne | Rétention à vérifier pour ce modèle | Oui, s'il réussit les evals |
| Même modèle, profil global de Bedrock | Aucune région garantie | Inchangés | Non |
| Vertex AI, endpoint `eu` | Union européenne | Google devient sous-traitant | Non, sauf nouveau contrat |
| API Claude | États-Unis ou monde entier | Anthropic devient sous-traitant | Non |

## Pièges d'examen

- **Confondre identité cloud et opérateur.** L'IAM et la facture AWS ne disent pas qui traite les données.
- **Croire que Bedrock ou Vertex AI garantit la région.** Un endpoint global ne la garantit pas. Choisis l'endpoint de la zone, appelle-le depuis une région de cette zone, et interdis les autres par une politique IAM ou d'organisation.
- **Confondre résidence et rétention.** ZDR ne dit rien du lieu de calcul. Une région européenne ne dit rien de la durée de conservation.
- **Croire que l'auto-hébergement isole les données.** Le contexte part toujours vers le modèle. De plus, « auto-hébergé » peut désigner les outils seuls ou tout le service : cherche lequel dans l'énoncé.
- **Croire qu'un accord ZDR couvre tout.** Il dépend de la fonction, du modèle et de l'organisation.
- **Éliminer une surface pour une fonction que tu sais remplacer**, ou garder une surface interdite parce qu'une fonction te plaît.
- **Choisir sur la latence quand la contrainte est juridique.** Cherche d'abord ce qui est éliminatoire.
- **Bâtir un engagement contractuel sur une bêta.** Une bêta peut changer : son statut fait partie des critères de choix.

## Fiche de révision

| Signal dans l'énoncé | Ce qu'il implique |
|---|---|
| « AWS doit être le seul sous-traitant » | Amazon Bedrock, opéré par AWS |
| « Facture et IAM AWS, avec les fonctions de l'API Claude » | Claude Platform on AWS. Il y manque le fast mode, les tunnels MCP et la connexion OAuth |
| « Inférence dans l'Union européenne » | Profil européen de Bedrock, appelé depuis une région de l'Union, ou endpoint `eu` de Vertex AI. Foundry et `inference_geo` ne le permettent pas |
| « Inférence aux États-Unis » sur l'API Claude | Ajoute `inference_geo: "us"` |
| « Aucune rétention » | API Messages avec un accord ZDR. Vérifie qu'il couvre le modèle et les fonctions. Il exclut le service Managed Agents |
| « Exécution de code hébergée », « Skills par API » | Seulement l'API Claude, Claude Platform on AWS, Google Cloud géré par Anthropic ou Foundry « Hosted on Anthropic » |
| « Batches de l'API » | API Claude, Claude Platform on AWS ou Google Cloud géré par Anthropic. Bedrock et Vertex AI ont leur propre offre batch, Foundry n'en a pas |
| « Vertex AI imposé » et agent long | Managed Agents hébergé n'existe pas sur Vertex AI. Prends l'Agent SDK dans tes conteneurs, ou le serveur Managed Agents auto-hébergé |
| « Historique dans notre base » | Agent SDK, ou serveur Managed Agents installé chez toi. L'environnement `self_hosted` ne suffit pas : l'historique reste chez Anthropic |
| « Pas d'équipe d'exploitation », aucune contrainte bloquante | Managed Agents hébergé, qui fait tourner la boucle pour toi |
| « Réponse en une seconde », deux outils métier | Boucle Messages API : aucun conteneur à démarrer |
| « Nos fichiers restent chez nous » | Demande si cela vaut aussi pour le texte que l'agent y lit : il part vers le modèle |
| « Bascule en cas de panne » | Choisis un secours avec la même résidence, la même rétention et le même contrat |

**Le réflexe** : écris les contraintes éliminatoires, barre ce qu'elles interdisent, puis regarde ce qui reste. Si deux options restent possibles, demande-toi qui sera réveillé la nuit dans chacune.
