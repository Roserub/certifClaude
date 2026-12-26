---
id: surfaces-runtimes
title: Choisir la surface et le runtime
summary: Par où appeler Claude, qui fait tourner l'agent, et comment une contrainte de résidence, de conformité ou de fonctionnalité élimine les autres choix.
minutes: 40
objectives: [A1.6, A5.5]
sources:
  - title: API and data retention (Claude Docs)
    url: https://platform.claude.com/docs/en/manage-claude/api-and-data-retention.md
  - title: Claude in Amazon Bedrock (Claude Docs)
    url: https://platform.claude.com/docs/en/build-with-claude/claude-in-amazon-bedrock.md
  - title: Claude in Microsoft Foundry (Claude Docs)
    url: https://platform.claude.com/docs/en/build-with-claude/claude-in-microsoft-foundry.md
  - title: Claude Models on Google Cloud (Claude Docs)
    url: https://platform.claude.com/docs/en/build-with-claude/claude-models-on-google-cloud/overview.md
  - title: Self-hosted Claude Managed Agents (Claude Docs)
    url: https://platform.claude.com/docs/en/managed-agents/self-hosted.md
---

## En une minute

- Deux décisions distinctes. La **surface** : par quelle porte tu appelles le modèle. Le **runtime** : qui fait tourner la boucle d'agent.
- Commence par les contraintes **éliminatoires** : résidence, contrat, conformité, fonction indispensable. Compare la latence et le confort ensuite.
- Demande toujours **qui opère** le service. « Sur AWS » ne suffit pas : Claude Platform on AWS est opéré par Anthropic, Amazon Bedrock par AWS.
- Les fonctions de base existent partout. Ce qui manque ailleurs, ce sont surtout les **outils exécutés côté serveur**, les Batches et Managed Agents.
- Un runtime auto-hébergé garde la boucle et l'état chez toi, mais le contexte part toujours vers le modèle.

## Deux axes, à décider dans l'ordre

Imagine deux équipes. La première tourne sur AWS, avec un contrat cadre et des rôles IAM. La seconde veut un agent qui travaille une heure sur un dépôt. La première pose une question de **surface**. La seconde pose une question de **runtime**. À l'examen, les deux sont souvent mêlées dans le même énoncé, et la bonne réponse traite celle qui bloque.

```flow
title: La contrainte dure élimine d'abord, le confort départage ensuite
dir: TB
node c1 "Contraintes dures\nrésidence, contrat, conformité" danger
node c2 "Fonctions indispensables\npar exemple exécution de code" data
node s "Surfaces restantes" claude
node c3 "Forme du travail\ndurée, fichiers, état" plain
node c4 "Équipe\nqui exploite, qui est d'astreinte" human
node r "Runtime" code
c1 -> c2 "ce qui survit"
c2 -> s "ce qui survit"
s -> r "offre ou non"
c3 -> r
c4 -> r
```

L'ordre compte. Une équipe qui choisit d'abord Managed Agents, puis découvre que sa seule plateforme autorisée est Vertex AI, doit tout refaire.

## Les surfaces

```matrix
title: Même facture cloud, pas le même sous-traitant
caption: La ligne du haut se ressemble pour l'acheteur. Elle diffère pour le juriste.
x "Qui traite les données" "Anthropic" "le fournisseur cloud"
y "Identité et facture" "Anthropic" "le cloud"
tl "Claude Platform on AWS, Google Cloud géré par Anthropic, Foundry" "IAM et facture du cloud, traitement par Anthropic" claude
tr "Amazon Bedrock, Vertex AI" "AWS ou Google traite, avec ses fonctions et son calendrier" data
bl "API Claude" "Clé ou identité fédérée, contrat Anthropic, la surface de référence" claude
br "Aucune offre" "Personne ne vend cette combinaison" plain
```

| Surface | Qui opère | Identité et facture | Fonctions |
|---|---|---|---|
| **API Claude** | Anthropic | Clé d'API ou identité fédérée, contrat Anthropic | La référence, à laquelle on compare les autres |
| **Claude Platform on AWS** | Anthropic | IAM (signature SigV4), AWS Marketplace | Parité avec l'API Claude, à quelques exceptions |
| **Amazon Bedrock** | AWS | IAM, facture AWS | Sous-ensemble, calendrier propre à AWS |
| **Claude sur Google Cloud, géré par Anthropic** | Anthropic | IAM Google, Google Cloud Marketplace | Proche de l'API Claude |
| **Vertex AI**, renommé Agent Platform (Claude sur Google Cloud, géré par Google) | Google | IAM Google, facture Google | Sous-ensemble, calendrier propre à Google |
| **Microsoft Foundry** | Anthropic traite les données, calcul chez Anthropic ou sur Azure selon le déploiement | Identité et facture Azure | Varie entre « Hosted on Anthropic » et « Hosted on Azure » |

Trois pièges se cachent dans ce tableau.

**Deux portes par cloud.** Sur AWS et sur Google Cloud, il existe une offre opérée par Anthropic et une offre opérée par le fournisseur. Une clause « AWS est notre seul sous-traitant » mène à Bedrock, pas à Claude Platform on AWS. Sur Google Cloud, le choix touche aussi la résidence. Fin 2026, l'offre gérée par Anthropic peut limiter l'inférence aux États-Unis, avec `inference_geo`, et à aucune autre zone. Pour l'Union européenne, il faut l'endpoint `eu` de l'offre gérée par Google.

**Le mode d'hébergement de Foundry.** Un déploiement « Hosted on Azure » et un déploiement « Hosted on Anthropic » ne traitent pas les prompts au même endroit. Dans les deux cas, c'est Anthropic qui opère le service et traite les données. L'exécution de code, l'API Skills et l'API Files demandent le second, comme certains modèles récents. Exiger Azure, c'est donc aussi réduire le choix du modèle.

**Le calendrier.** Bedrock et Vertex AI fixent leurs propres dates d'arrivée et de retrait des modèles. Une architecture qui promet « le nouveau modèle le jour de sa sortie » ne peut pas s'appuyer dessus sans vérifier.

### Ce qui manque, et où

La disponibilité bouge. Le tableau reflète la documentation de fin 2026 : apprends la **forme** (qui exécute quoi), et vérifie le détail avant de t'engager. L'offre Google Cloud gérée par Anthropic suit la première colonne, à quelques exceptions près.

| Fonction | API Claude et Claude Platform on AWS | Bedrock | Vertex AI | Foundry |
|---|---|---|---|---|
| Messages, tool use, streaming, PDF | Oui | Oui | Oui | Oui |
| Prompt caching, structured outputs, citations | Oui | Oui | Oui | Oui |
| Compaction, context editing (bêta) | Oui | Oui | Oui | Oui |
| Tool search | Oui | Oui | Oui | Oui |
| Recherche web côté serveur | Oui | Non | Version de base | Oui, version de base si Hosted on Azure |
| Web fetch côté serveur | Oui | Non | Non | Oui, version de base si Hosted on Azure |
| Exécution de code, Skills par API, Files API | Oui | Non | Non | Hosted on Anthropic |
| MCP connector (bêta) | Oui | Non | Non | Oui |
| Message Batches | Oui | Non | Non | Non |
| Managed Agents, service hébergé (bêta) | Oui | Oui, moins de fonctions | Non | Non |
| `inference_geo` | Oui | Non | Non | Non |

La règle qui permet de reconstruire ce tableau : **ce que le modèle produit est partout, ce qu'un serveur doit exécuter ou stocker pour toi ne l'est pas.** Le tool use classique marche partout, parce que c'est ton code qui exécute l'outil.

```flow
title: Choisir la surface : les questions qui éliminent, dans l'ordre
caption: Le vert désigne un point de départ. Vérifie ensuite les fonctions et le modèle visé.
dir: TB
node q1 "Le cloud doit-il être\nle seul sous-traitant ?" plain
node q2 "Zone d'inférence imposée,\nautre que les États-Unis ?" plain
node q3 "Faut-il l'identité et\nla facture du cloud ?" plain
node reg "Bedrock ou Vertex AI\nendpoint régional ou multi-région" ok
node op "Bedrock ou Vertex AI" ok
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
Demande-toi si tu peux la fournir côté client. Pas de recherche web sur Bedrock ? Déclare ton propre outil de recherche. Pas de MCP connector ? Fais tourner un client MCP dans ton service. Pas de Managed Agents sur Vertex AI ? Héberge l'Agent SDK, ou le serveur Managed Agents lui-même. Pas de Batches de l'API Claude ? Regarde l'offre batch du cloud, ou une file et des workers. Le coût est du code et de l'exploitation, à mettre en balance avec la contrainte.
:::

## Résidence, rétention, garde : à chaque question son contrôle

Un juriste demande : « les données restent-elles en Europe ? ». Sépare la question en quatre.

| Question | Ce qui répond |
|---|---|
| **Où l'inférence se calcule-t-elle ?** | Endpoint régional ou multi-région du cloud, ou `inference_geo` |
| **Où les données sont-elles stockées ?** | Fonctions à état utilisées, réglage du workspace, ta propre base |
| **Combien de temps ?** | Politique de rétention, ou accord **ZDR** (zero data retention) |
| **Qui y accède ?** | L'opérateur du service, ses sous-traitants, tes propres rôles |

**Résidence.** Le paramètre `inference_geo` accepte `us` et `global` au moment où ces lignes sont écrites. Il ne permet donc pas d'imposer l'Europe. Une obligation européenne sur le lieu de calcul conduit vers un endpoint régional ou multi-région d'un cloud. Et un endpoint **global** d'un cloud ne garantit aucune région : choisir Bedrock ne suffit pas, il faut choisir le bon endpoint. Bedrock en propose trois formes : global, multi-région par zone (un profil d'inférence, par exemple pour l'Union européenne) et région unique. Vérifie enfin que le modèle visé y est offert, car certains modèles récents ne sortent que sur un endpoint global ou multi-région.

**Rétention.** Un accord **ZDR** s'obtient auprès d'Anthropic et s'active organisation par organisation. Aucun paramètre de requête ne le déclenche. Il ne couvre que certaines fonctions : l'API Messages y est éligible, l'exécution de code non, ni le service Managed Agents, puisque ses sessions gardent un historique jusqu'à ce que tu l'effaces. Seule exception : le serveur Managed Agents que tu héberges entièrement, où les transcriptions restent chez toi.

Il ne couvre pas non plus tous les modèles. Les **Covered Models** exigent une rétention de 30 jours, sauf dérogation : fin 2026, c'est le cas des modèles Fable, des modèles Mythos et d'Opus 5.6. Sur l'API Claude, une organisation en ZDR reçoit alors une erreur : 400, ou 404 pour Mythos. La parade d'architecture est un **workspace** à part, avec la rétention standard, réservé aux données qui le permettent. Le reste de l'organisation garde son accord.

L'accord ne suit pas une migration : l'offre Google Cloud gérée par Anthropic crée une nouvelle organisation, sans l'accord de l'ancienne. Et sur Bedrock ou Vertex AI, c'est la politique du fournisseur cloud qui s'applique.

**Garde.** Une sandbox dans ton réseau garde les fichiers chez toi. Mais tout ce que l'agent lit devient un résultat d'outil, puis du contexte envoyé au modèle. Le contrôle efficace se place donc **avant** : ne pas monter les données interdites, ou les masquer avant l'appel.

Trois autres obligations reviennent dans les énoncés. La surface n'y répond qu'à moitié.

| Obligation | Ce que la surface apporte | Ce qui reste à ta charge |
|---|---|---|
| **Données personnelles** (PII) | Rien : une zone autorisée n'autorise pas tout le contenu | Masquer ou retirer avant l'appel, sur toutes les surfaces |
| **Audit** | Journaux du cloud (CloudTrail sur Bedrock), identifiant de chaque requête | Relier l'appel à un utilisateur, à une version de prompt et à une décision |
| **Isolation des tenants** | Workspaces ou comptes cloud séparés, avec leurs clés et limites | Un conteneur, une session et des identifiants par tenant |

Le module [conformité](#/m/conformite) détaille ces contrôles et la preuve à fournir.

```stack
title: Ce qui quitte ton réseau, du plus gardé au plus délégué
caption: Le contexte part dans tous les cas. Les trois barres ont la même longueur : seule la part gardée chez toi change.
row "Agent SDK, boucle Messages API ou Managed Agents auto-hébergé"
seg "Fichiers" 20 ok "chez toi"
seg "Exécution" 20 ok "chez toi"
seg "Boucle, historique" 30 ok "chez toi"
seg "Contexte" 30 claude "vers le modèle"
row "Managed Agents hébergé, environnement self_hosted"
seg "Fichiers" 20 ok "chez toi"
seg "Exécution" 20 ok "chez toi"
seg "Boucle, historique" 30 claude "chez Anthropic"
seg "Contexte" 30 claude "chez Anthropic"
row "Managed Agents hébergé, environnement cloud"
seg "Fichiers" 20 claude "chez Anthropic"
seg "Exécution" 20 claude "chez Anthropic"
seg "Boucle, historique" 30 claude "chez Anthropic"
seg "Contexte" 30 claude "chez Anthropic"
```

## Les runtimes

Un **runtime** est ce qui fait tourner la boucle d'agent. Le module [Agent SDK et Managed Agents](#/m/sdk-managed-agents) décrit chacun d'eux. Ici, on les compare sous contrainte.

| Critère | Boucle Messages API | Agent SDK ou Claude Code headless | Managed Agents hébergé |
|---|---|---|---|
| Surfaces possibles | Toutes | Toutes, l'appel au modèle est configurable | API Claude, Claude Platform on AWS, Google Cloud géré par Anthropic, Bedrock (réduit) |
| État de session | Ta base | Fichiers locaux, à externaliser | Fourni |
| Sandbox | À construire si besoin | Tes conteneurs | Fournie, ou la tienne. Sur Bedrock, toujours la tienne |
| Astreinte sur la boucle | Toi | Toi | Anthropic, ou AWS sur Bedrock, avec dépendance à une bêta |
| Délai du premier token | Le plus court | Démarrage d'un sous-processus | Conteneur préparé dès la création de la session |
| Éligible ZDR | Oui, selon modèle et fonctions | Dépend des fonctions utilisées, transcriptions chez toi | Non |
| Effort de construction | Élevé dès qu'il y a fichiers et reprise | Moyen | Faible |

::: note Trois sens de « auto-hébergé » avec Managed Agents
1. **Environnement `cloud`** : tout tourne chez Anthropic.
2. **Environnement `self_hosted`** : les outils tournent chez toi, la boucle et l'historique restent chez Anthropic.
3. **Serveur auto-hébergé** : tu héberges aussi le service, avec sa base PostgreSQL et ses workers. L'inférence peut passer par l'API Claude, Bedrock, Vertex AI, Foundry ou ta gateway. Fin 2026, l'accès se demande à Anthropic.

Dans le troisième cas, tu gardes les données et tu prends l'astreinte. Sans précision dans un énoncé, « Managed Agents » désigne le service hébergé, et `self_hosted` le deuxième cas.
:::


**Latence.** Une interface de chat qui doit répondre vite n'a pas besoin d'un sous-processus ni d'un conteneur. Une boucle Messages avec streaming gagne. À l'inverse, sur une tâche d'une heure, quelques secondes de démarrage ne comptent pas.

**Propriété.** Demande qui sera réveillé la nuit. Avec l'Agent SDK, tu possèdes les pods, les disques, la montée de version de Claude Code et la purge des transcriptions. Avec Managed Agents, tu possèdes la configuration, le client d'événements et la gestion d'une dépendance en bêta.

**Portabilité.** Isole les appels au modèle derrière une interface mince et garde les identifiants de modèle en configuration. Ne cherche pas pour autant à supporter toutes les surfaces : le plus petit dénominateur commun te prive des fonctions utiles. Et basculer une conversation en cours vers une autre surface perd le cache et peut perdre le raisonnement, comme l'explique [l'exécution durable](#/m/execution-durable).

Essaie maintenant : coche une obligation européenne et un agent long, regarde ce qui est éliminé, puis retire la contrainte de résidence pour voir réapparaître Managed Agents.

::: lab surface
:::

::: case Un assureur européen et son agent de sinistres
**Situation.** Un assureur veut un agent qui lit des dossiers (PDF, photos, courriers), vérifie des garanties et prépare une décision. Contraintes : l'inférence doit se faire dans l'Union européenne, l'entreprise est sur AWS avec un contrat cadre, un dossier prend 20 à 40 minutes avec reprise possible le lendemain. L'architecte propose Managed Agents sur Claude Platform on AWS, « puisque nous sommes sur AWS ».

**Ce qu'on élimine.** Claude Platform on AWS est opéré par Anthropic, et `inference_geo` n'y propose pas l'Europe. La contrainte dure n'est pas satisfaite, quel que soit le confort. Une sandbox `self_hosted` ne change rien : elle déplace les outils, pas l'inférence. L'API Claude est écartée pour la même raison.

**Décision.** Amazon Bedrock avec un endpoint régional de l'Union européenne, après vérification que le modèle retenu y est offert. Cette vérification peut changer le choix : un modèle sorti le mois dernier n'a pas toujours son endpoint européen, et l'équipe prend alors la version précédente, qui passe déjà ses evals. Pour le runtime, l'Agent SDK dans l'EKS de l'assureur : un pod par dossier, session copiée vers un stockage externe, fichiers sur un volume chiffré. Le PDF et le tool use existent sur Bedrock. La recherche web côté serveur manque, mais l'agent n'en a pas besoin.

**Ce qu'on n'a pas fait.** Managed Agents sur Bedrock existe dans des régions de l'Union européenne. C'est l'alternative sérieuse. L'équipe l'écarte aujourd'hui : il est en bêta, avec moins de fonctions, et elle veut garder l'historique des dossiers dans sa propre base. Le serveur Managed Agents auto-hébergé tiendrait les deux contraintes, au prix d'un service de plus à exploiter. Enfin, aucune bascule automatique vers l'API Claude n'est prévue en cas de panne : elle violerait la contrainte au pire moment.
:::

::: trap Le fallback qui sort de la conformité
Un fallback hérite de toutes les contraintes du chemin principal. Une bascule vers une autre région, une autre surface ou un autre modèle doit respecter la résidence, la rétention et le contrat. Sinon, mieux vaut dégrader le service. C'est la même règle que pour un cluster de reprise dans une région non autorisée.
:::

```flow
title: Le fallback reste dans la zone autorisée, ou le service se dégrade
dir: TB
node p "Endpoint principal\nen panne, zone européenne" danger
node q "Un autre endpoint\ndans la zone autorisée ?" plain
node a "Basculer\nmême contrat, même rétention" ok
node d "Se dégrader\nfile d'attente ou conseiller" human
node x "API Claude\nautre opérateur, autre zone" danger
p -> q
q -> a "oui"
q -> d "non"
q --> x "interdit"
```

## Pièges d'examen

- **Confondre identité cloud et opérateur.** IAM et facture AWS ne disent pas qui traite les données.
- **Croire que Bedrock ou Vertex AI garantit la région.** Un endpoint global ne le fait pas. La garantie vient de l'endpoint choisi, avec une politique IAM ou une politique d'organisation qui interdit les autres.
- **Confondre résidence et rétention.** ZDR ne dit rien du lieu de calcul. Une région européenne ne dit rien de la durée de conservation.
- **Prendre l'auto-hébergement pour de l'isolement.** Le contexte part toujours vers le modèle. Et « auto-hébergé » peut désigner les outils seuls ou tout le service : lis lequel.
- **Croire qu'un accord ZDR couvre tout.** Il dépend de la fonction, du modèle et de l'organisation.
- **Éliminer une surface pour une fonction qu'on sait remplacer**, ou l'inverse : garder une surface interdite parce qu'elle a une fonction agréable.
- **Choisir sur la latence quand la contrainte est juridique.** Cherche d'abord ce qui est éliminatoire.
- **Bâtir un engagement contractuel sur une bêta.** Le statut fait partie des critères de choix.

## Fiche de révision

| Signal dans l'énoncé | Ce qu'il implique |
|---|---|
| « AWS doit être le seul sous-traitant » | Amazon Bedrock |
| « Facture et IAM AWS, mais toutes les fonctions » | Claude Platform on AWS |
| « Inférence dans l'Union européenne » | Endpoint régional ou multi-région d'un cloud, pas `inference_geo` |
| « Inférence aux États-Unis » sur l'API Claude | `inference_geo: "us"` |
| « Aucune rétention » | ZDR, API Messages, vérifier modèle et fonctions, pas le service Managed Agents |
| « Exécution de code hébergée », « Skills par API » | API Claude, Claude Platform on AWS, Google Cloud géré par Anthropic, Foundry Hosted on Anthropic |
| « Batches de l'API » | API Claude, Claude Platform on AWS ou Google Cloud géré par Anthropic. Pas Foundry |
| « Vertex AI imposé » et agent long | Agent SDK dans tes conteneurs, ou serveur Managed Agents auto-hébergé |
| « Historique dans notre base » | Agent SDK ou serveur auto-hébergé, pas l'environnement `self_hosted` |
| « Pas d'équipe d'exploitation », aucune contrainte bloquante | Managed Agents |
| « Réponse en une seconde », deux outils métier | Boucle Messages API |
| « Nos fichiers restent chez nous » | Préciser : fichiers entiers, ou aussi ce que l'agent en lit ? |
| « Bascule en cas de panne » | Même résidence, même rétention, même contrat |

**Le réflexe** : écris la contrainte dure, élimine, puis regarde ce qui reste. Si deux options survivent, départage-les par celui qui portera l'astreinte.
