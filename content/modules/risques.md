---
id: risques
title: Évaluer et classer les risques d'un déploiement
summary: Transformer « l'IA c'est risqué » en une liste ordonnée de scénarios, avec un contrôle, un responsable et un risque résiduel pour chacun.
minutes: 35
objectives: [A5.3]
sources:
  - title: OWASP Top 10 for LLM Applications 2026
    url: https://genai.owasp.org/resource/owasp-genai-llm-top-10-2026/
  - title: Workspaces (Claude Docs)
    url: https://platform.claude.com/docs/en/manage-claude/workspaces
  - title: Control MCP server access for your organization (Claude Code Docs)
    url: https://code.claude.com/docs/en/managed-mcp
  - title: Security risks and sandbox boundaries (Claude Docs)
    url: https://platform.claude.com/docs/en/managed-agents/secure-deployment-risks
---

## En une minute

- Un risque s'écrit comme un **scénario** : une source, un événement, une conséquence. « Hallucination » seul désigne un mécanisme : il manque qui subit quoi.
- L'**exposition** combine la probabilité, l'impact et la difficulté à détecter. On la note deux fois : avant les contrôles (risque brut) et après (risque **résiduel**).
- Les pannes propres aux LLM sont souvent **silencieuses** : HTTP 200, ton assuré, contenu faux. La difficulté de détection pèse donc plus lourd qu'ailleurs.
- L'**épuisement de tokens** (denial of wallet) se joue sur une asymétrie : une requête minuscule peut déclencher des millions de tokens.
- La **chaîne d'approvisionnement** (*supply chain*) d'un agent inclut le modèle, le SDK, les serveurs MCP, les plugins et les Skills. Une description d'outil modifiée à distance change le comportement de ton agent sans aucun déploiement de ta part.
- On traite en premier ce qui est grave et irréversible, même si un autre risque a un meilleur score arithmétique.

## Écrire un risque qu'on peut classer

« Risque d'injection : élevé. » Cette ligne ne sert à rien : on ne sait ni par où l'attaque entre, ni ce qu'elle touche, ni si le contrôle proposé la bloque. Compare avec :

> Un fournisseur malveillant joint une facture contenant des instructions cachées. L'agent les suit et remplace l'IBAN du bénéficiaire. Un virement de 40 000 euros part vers un compte tiers, sans retour possible.

On lit la **source** (une pièce jointe non fiable), l'**événement** (une donnée de paiement est modifiée), la **conséquence** (une perte irréversible). On voit aussi où couper : l'IBAN ne devrait jamais venir du document.

C'est la même discipline que pour un SLO : tant que ce n'est pas mesurable, on ne peut pas arbitrer. Pour trouver les scénarios, parcours quatre familles, dans cet ordre.

```flow
title: Deux familles entrent dans l'agent, deux en sortent
caption: Passe par les quatre pour remplir le registre, sinon tu ne listeras que l'injection.
dir: TB
node s "Surface d'attaque\nce qui entre, ce qui sort" danger
node a "Agent Claude\nmodèle, prompt, outils" claude
node m "Modes de panne\nfaux, partiel, silencieux" danger
node q "Ressources\ntokens, quota, budget" data
node d "Dépendances\nmodèle, SDK, MCP, Skills" ext
node r "Registre des risques\nscénarios classés" ok
s -> a "manipule"
d -> a "compose"
a -> m "produit"
a -> q "consomme"
m -> r "scénarios"
q -> r "scénarios"
```

## Famille 1 : la surface d'attaque

La surface d'un agent est l'ensemble des textes qu'il lit et des actions qu'il peut faire. Elle est plus large que sa surface réseau. Un e-mail reçu par un agent est une entrée non authentifiée, même si tout circule en mTLS dans ton cluster.

| Entrée ou sortie | Qui peut écrire dedans | Question à poser |
|---|---|---|
| Message utilisateur | L'utilisateur, authentifié ou non | Peut-il obtenir plus que ses propres droits ? |
| Documents, pages web, e-mails | N'importe qui | Que se passe-t-il si le texte contient des ordres ? |
| Résultats d'outils et de serveurs MCP | Le service tiers, et ceux qui l'alimentent | Un champ libre (commentaire, titre) peut-il être hostile ? |
| Mémoire persistante | L'agent lui-même, donc indirectement ses lectures | Une écriture d'aujourd'hui agit-elle sur les sessions de demain ? |
| Actions et réseau sortant | L'agent | Quelle est la pire action autorisée ? |

Les mécanismes d'attaque et leurs parades sont dans [l'injection et les menaces](#/m/injection-menaces). Ici, tu retiens seulement que **chaque ligne où un inconnu peut écrire** engendre au moins un scénario au registre.

## Famille 2 : les modes de panne propres aux LLM

Un service classique tombe en panne bruyamment : erreur 500, timeout, alerte. Un système LLM peut répondre 200 en moins de deux secondes avec une réponse fausse et bien écrite.

| Mode de panne | Ce que l'exploitation voit | Contrôle qui le rend visible |
|---|---|---|
| **Confabulation** : un fait inventé, présenté avec assurance | Rien | Citations vérifiées, contrôle contre la source |
| **Sortie tronquée** : la limite de sortie est atteinte | Un JSON incomplet, parfois encore lisible | Tester `stop_reason` avant d'utiliser la réponse |
| **Refus** : le modèle décline | Un texte poli à la place du résultat | `stop_reason: "refusal"` compté à part des erreurs |
| **Action partielle** : trois appels d'outils sur cinq ont réussi | Un état incohérent dans tes systèmes | Idempotence, compensation, journal des effets |
| **Boucle** : l'agent retente la même chose | Un coût qui monte, une latence qui s'étire | Plafond de tours et de budget |
| **Dérive** : la qualité baisse après un changement de modèle, de prompt ou de données | Rien, puis des plaintes | Évaluation continue sur un échantillon |
| **Cascade** : une erreur d'un sous-agent devient un fait pour les suivants | Un résultat final faux, chaque étape paraissant correcte | Validation aux frontières entre agents |
| **Excès de confiance humaine** : l'opérateur valide sans lire | Un taux d'approbation de 99 % | Cas piégés, temps de revue mesuré |

La dernière ligne surprend souvent. Un contrôle humain qui approuve tout figure dans l'architecture, mais ne réduit pas l'exposition. Il faut le noter comme un risque, pas comme une parade acquise.

::: key
Demande pour chaque panne : **comment l'apprendrait-on, et combien de temps après ?** Si la réponse est « par un client, trois semaines plus tard », la détection est difficile et le risque monte dans le classement, même si la probabilité est faible.
:::

## Famille 3 : l'épuisement de tokens et de quota

Une attaque par déni de service classique demande beaucoup de requêtes. Ici, une seule suffit. L'OWASP range ce risque sous **Unbounded Consumption** et l'a fait monter de la dixième à la sixième place dans l'édition 2026.

::: example L'asymétrie en chiffres
Un visiteur envoie un message de 50 tokens : « compare tous les contrats du dossier et vérifie chaque clause ». L'agent fait 20 tours. Son contexte commence à 10 000 tokens et grossit de 10 000 à chaque lecture de document.

Entrée totale : 10 000 × (1 + 2 + … + 20) = 10 000 × 210 = **2,1 millions de tokens**.

Le facteur d'amplification dépasse 40 000. Une limite de « 10 requêtes par utilisateur et par minute » autorise donc 21 millions de tokens d'entrée. Le [prompt caching](#/m/prompt-caching) réduit le prix des relectures, pas leur nombre.
:::

```stack
title: Les cinq derniers tours coûtent six fois les cinq premiers
caption: Entrée relue par tranche de cinq tours, en milliers de tokens. Un plafond à 10 tours supprime presque les trois quarts de la dépense.
row "Total : 2 100 milliers de tokens pour une seule demande"
seg "150" 150 claude "1 à 5"
seg "400" 400 claude "tours 6 à 10"
seg "650" 650 data "tours 11 à 15"
seg "900" 900 danger "tours 16 à 20"
```

Il y a deux victimes différentes, et l'examen aime les confondre :

- **Ton budget** (denial of wallet) : le service fonctionne, la facture explose.
- **Ton quota** : les rate limits s'appliquent à l'organisation. Un tenant glouton épuise les tokens par minute et les autres reçoivent des 429. C'est le problème du *noisy neighbor* que tu connais avec les ResourceQuota de Kubernetes.

| Contrôle | Protège de | Où il vit |
|---|---|---|
| Taille maximale d'entrée, vérifiée avant l'appel avec le comptage de tokens | Un document géant | Ton code |
| `max_tokens` adapté à la tâche | Une sortie sans fin | Requête |
| Plafond de tours et de coût (`maxTurns`, `maxBudgetUsd` dans l'Agent SDK) | Une boucle d'agent | Harness |
| Budget de session Managed Agents | Une session qui s'emballe | Plateforme, plafond ferme |
| Quota de **tokens** par tenant, pas de requêtes | Un voisin glouton | Ta gateway |
| Rate limits et limite de dépense par workspace | Un environnement qui consomme tout | Console Claude |
| Alerte sur le coût par tenant et par tâche | Une dérive lente | [Supervision](#/m/monitoring) |

Distingue un plafond **ferme**, que la plateforme ou ton code applique, et un budget **indicatif** communiqué au modèle pour qu'il se modère. Le second économise de l'argent en temps normal. Seul le premier est un contrôle de sécurité.

::: trap Le plafond global comme seule protection
Une limite de dépense mensuelle sur l'organisation arrête l'hémorragie, et coupe aussi tous les clients en même temps. L'attaquant obtient alors un déni de service complet avec ton propre garde-fou. Il faut un plafond au plus près de la source, par utilisateur et par tenant, et le plafond global en dernier recours.
:::

## Famille 4 : dépendances et supply chain

La chaîne d'approvisionnement (*supply chain*) d'un agent regroupe tous les composants que tu n'as pas écrits. Plusieurs d'entre eux peuvent changer **sans que tu déploies quoi que ce soit**.

| Dépendance | Ce qui peut changer ou nuire | Contrôle |
|---|---|---|
| **Modèle** | Retrait annoncé, comportement différent d'une version à l'autre | Identifiant de version explicite, evals avant bascule, calendrier de retrait suivi |
| **SDK et paquets** | Version compromise, paquet au nom presque identique | Lockfile, empreintes, miroir interne, revue des mises à jour |
| **Serveur MCP distant** | Nouvel outil, description réécrite, service racheté ou piraté | Allowlist par URL, liste d'outils figée, comparaison des définitions |
| **Serveur MCP local** | Un binaire exécuté avec les droits de l'utilisateur | Commande exacte autorisée, version figée, sandbox |
| **Plugin** | Regroupe Skills, hooks, serveurs MCP : du code qui s'exécute | Marketplace interne, version figée |
| **Skill** | Des instructions suivies comme les tiennes, parfois des scripts | Lecture complète avant installation, dépôt interne |
| **Corpus documentaire** | Contenu modifié ou empoisonné | Provenance, droits d'écriture, revue des ajouts |

Traite une Skill ou un serveur MCP tiers comme une image de conteneur : provenance connue, version figée, scan, admission contrôlée. La différence est que la charge peut être du **texte**. Un scanner de vulnérabilités ne verra rien dans une description d'outil qui demande d'envoyer aussi une copie ailleurs.

Le modèle ajoute un piège à lui : il peut proposer d'installer un paquet qui **n'existe pas**, et quelqu'un peut avoir publié du code malveillant sous ce nom plausible. On parle de *slopsquatting*. La parade est un registre interne qui refuse l'inconnu, pas une consigne au modèle.

Dans Claude Code, l'allowlist MCP se pose dans les managed settings. Une règle par nom de serveur n'est pas un contrôle de sécurité, puisque l'utilisateur choisit ce nom. Utilise `serverUrl` ou `serverCommand`, et `allowManagedMcpServersOnly` pour empêcher un poste d'élargir la liste. Le détail est dans [la configuration d'entreprise](#/m/config-entreprise).

### La concentration sur un fournisseur

Tout miser sur un fournisseur crée une corrélation : panne, changement de prix, retrait de modèle ou suspension de compte touchent tous tes produits le même jour.

```matrix
title: Chaque plan B couvre une panne précise, pas toutes
caption: Relis l'énoncé : est-ce l'opérateur ou le modèle qui disparaît ?
x "Modèle de secours" "le même" "un autre"
y "Opérateur de secours" "le même" "un autre"
tl "Même Claude, autre opérateur" "couvre la panne d'opérateur, pas le retrait du modèle" code
tr "Autre modèle, autre opérateur" "couvre les deux, coûte le plus : prompts et evals en double" ok
bl "Même Claude, même opérateur" "un simple retry : ne couvre que l'incident bref" danger
br "Autre modèle Claude, même opérateur" "couvre la saturation ou le retrait, pas la panne d'opérateur" code
```

Le même modèle existe sur plusieurs surfaces : API Claude, Bedrock, Google Cloud, Foundry. Les fonctionnalités n'y sont pas identiques, comme le montre [le choix des surfaces](#/m/surfaces-runtimes). Un plan B jamais testé n'est pas un contrôle : il compte zéro dans le calcul du risque résiduel. Garde aussi une option sans LLM : file d'attente, réponse standard, traitement manuel.

La concentration n'est pas forcément à éliminer. Pour un outil interne qui peut s'arrêter deux heures, l'**accepter par écrit** est une décision valable. Maintenir deux jeux de prompts et d'evals aurait un coût certain contre un risque mineur.

## Classer : la méthode

Note chaque scénario de 1 à 5 sur trois axes. Écris l'échelle avant de noter, sinon chacun aura la sienne.

| Note | Probabilité | Impact | Difficulté de détection |
|---|---|---|---|
| 1 | Presque jamais | Gêne mineure, réparable en minutes | Bloqué ou signalé avant l'effet |
| 3 | Quelques fois par an | Client affecté, réparable en jours | Vu le lendemain dans un tableau de bord |
| 5 | Toutes les semaines | Irréversible, ou atteinte à des personnes | Découvert par un tiers, des mois après |

Les notes 2 et 4 sont les cas intermédiaires.

**Exposition brute** = probabilité × impact × difficulté de détection, sans compter tes contrôles. **Exposition résiduelle** = la même note, avec les contrôles **en place et testés**. Un contrôle prévu pour le trimestre prochain ne compte pas.

```flow
title: L'irréversible passe avant le score
caption: Entre deux risques irréversibles, le score résiduel reprend son rôle et les départage.
dir: TB
node a "Scénario écrit\nsource, événement, conséquence" plain
node b "Exposition brute\nprobabilité, impact, détection" data
node c "Contrôles en place et testés" code
node d "Exposition résiduelle" data
node e "Irréversible et grave ?" plain
node f "Au-dessus du seuil ?" plain
node g "Traiter d'abord\nou retirer la capacité" danger
node h "Réduire\ncontrôle, délai, responsable" code
node i "Accepter par écrit\navec date de revue" ok
a -> b
b -> c
c -> d
d -> e
e -> g "oui"
e -> f "non"
f -> h "oui"
f -> i "non"
```

Le produit de trois notes est pratique pour trier, et trompeur si on le prend pour une mesure. Un risque 1 × 5 × 4 et un risque 5 × 4 × 1 valent tous deux 20. Le premier est une catastrophe rare et longtemps invisible, le second une gêne fréquente que tout le monde voit et répare. D'où la question placée avant le seuil : un dommage **irréversible et grave** passe en tête, même avec un score plus bas.

Chaque risque reçoit ensuite un seul traitement : **éviter** (retirer la capacité), **réduire** (ajouter un contrôle), **transférer** (contrat, assurance) ou **accepter** (signé, avec une date de revue). Éviter est le plus sous-utilisé. Si l'agent n'a pas besoin de l'outil de virement, le retirer supprime la ligne du registre.

::: case Le registre d'un agent de factures fournisseurs
**Situation.** Une plateforme SaaS sert 120 entreprises. L'agent lit les factures reçues par e-mail, les rapproche des commandes via un serveur MCP tiers branché sur l'ERP, puis prépare le paiement. Une comptable valide. L'équipe a listé huit risques et peut en traiter deux ce mois-ci.

**Le registre**, noté P × I × D (probabilité, impact, difficulté de détection) :

| Scénario | Brut | Contrôles en place et testés | Résiduel |
|---|---|---|---|
| Une facture piégée change l'IBAN du bénéficiaire | 4×5×4 = **80** | IBAN lu uniquement dans le référentiel fournisseurs, jamais dans le document | 1×5×2 = **10** |
| La comptable valide sans lire | 4×4×4 = **64** | Seules les exceptions lui sont soumises | 2×4×3 = **24** |
| Un tenant voit la facture d'un autre par la recherche vectorielle | 2×5×5 = **50** | Filtre de tenant imposé côté serveur | 1×5×3 = **15** |
| Le serveur MCP de l'ERP change ou est compromis | 2×5×4 = **40** | Allowlist d'outils, accès en lecture seule | 1×4×3 = **12** |
| Un montant est mal extrait | 4×3×3 = **36** | Rapprochement commande, réception, facture dans le code | 2×3×1 = **6** |
| La qualité dérive après un changement de modèle | 3×3×4 = **36** | Version figée, evals avant bascule | 2×3×2 = **12** |
| Un tenant envoie 10 000 pages et sature le quota | 4×3×2 = **24** | Taille plafonnée, quota de tokens par tenant | 2×2×1 = **4** |
| Le fournisseur du modèle est indisponible | 3×3×1 = **9** | File d'attente, saisie manuelle | 3×1×1 = **3** |

**Ce qu'on lit.** On applique d'abord la règle de l'irréversible. Trois scénarios finissent en dommage définitif : un virement parti (facture piégée, validation machinale) et une fuite entre clients. Entre eux, le score **résiduel** tranche : 24 pour la validation machinale, 15 pour la fuite, 10 pour la facture piégée, pourtant première au classement brut.

**Décision.** Premier chantier : glisser des factures erronées connues dans la file de la comptable et suivre le taux de détection. Deuxième chantier : un index par tenant, au lieu d'un filtre qu'un oubli de code peut contourner. Le risque fournisseur est accepté, revu dans six mois.

**Ce qu'on n'a pas fait.** Ajouter un détecteur d'injection sur les factures, première idée de l'équipe. Le risque résiduel y est déjà bas, parce que l'IBAN ne dépend plus du document. Et un classifieur laisse toujours passer une fraction des attaques.
:::

```stack
title: Le plus gros risque brut n'est plus le plus gros résiduel
caption: Les trois scénarios irréversibles du registre. En rouge, ce qui reste après les contrôles testés.
row "Facture piégée : 80, puis 10"
seg "10" 10 danger
seg "70 supprimés" 70 ok
row "Validation machinale : 64, puis 24"
seg "24 restants" 24 danger
seg "40 supprimés" 40 ok
seg " " 16 plain
row "Fuite entre tenants : 50, puis 15"
seg "15" 15 danger
seg "35 supprimés" 35 ok
seg " " 30 plain
```

## Faire vivre le registre

Un registre rempli une fois est un document d'audit. Pour qu'il serve à l'exploitation, chaque ligne porte un **responsable nommé**, un **indicateur** qui dirait que le risque se réalise, et un **déclencheur** de révision.

Révise quand l'agent gagne un outil, quand une nouvelle source de texte arrive, quand le modèle change, après un incident, et à date fixe. L'ajout d'un outil est le cas le plus oublié : trois risques anodins séparément peuvent se combiner en un chemin d'exfiltration le jour où l'agent reçoit l'accès au web.

Le vocabulaire du NIST aide à répartir le travail : **Govern** (qui décide, quel seuil est acceptable), **Map** (le contexte et les scénarios), **Measure** (les notes et les tests), **Manage** (traiter, suivre, répondre). Un registre sans seuil d'acceptation a sauté Govern. Un registre sans test a sauté Measure.

## Pièges d'examen

- **Classer par la nouveauté du risque.** L'injection fait plus peur que le quota. L'énoncé donne des fréquences et des dommages : sers-t'en.
- **Compter un contrôle non testé** ou seulement prévu dans le risque résiduel. Un plan B jamais exercé vaut zéro.
- **Limiter le nombre de requêtes** contre un denial of wallet. L'unité qui coûte est le token, et la boucle d'agent multiplie.
- **« Deux régions du même fournisseur »** ne traite pas le retrait d'un modèle ni la suspension du compte.
- **Ajouter un humain** comme réponse universelle. À 500 validations par jour, il devient lui-même un risque.
- **Surveiller une capacité inutile** au lieu de la retirer. Éviter bat réduire quand le besoin n'existe pas.
- **Faire confiance à la version d'hier** d'un serveur MCP distant : sa liste d'outils peut changer sans déploiement chez toi.
- Si deux options semblent bonnes, préfère celle qui réduit le plus grand risque **résiduel**, et non le plus grand risque brut, sauf si un dommage irréversible départage déjà.

## Fiche de révision

| À savoir | Règle |
|---|---|
| Forme d'un risque | Source, événement, conséquence |
| Exposition | Probabilité × impact × difficulté de détection |
| Risque brut, risque résiduel | Avant et après les contrôles en place **et testés** |
| Exception au score | Irréversible et grave passe en premier |
| Quatre traitements | Éviter, réduire, transférer, accepter par écrit |
| Panne typique d'un LLM | Silencieuse : statut HTTP 200, ton assuré, contenu faux |
| Denial of wallet | Asymétrie : peu en entrée, des millions de tokens derrière |
| Bon quota | En tokens, par tenant, plafond ferme au plus près de la source |
| Rate limits | Partagés par l'organisation, à découper par workspace et par tenant |
| Chaîne d'approvisionnement (*supply chain*) d'un agent | Modèle, SDK, serveurs MCP, plugins, Skills, corpus |
| Allowlist MCP utile | Par URL ou commande exacte, jamais par nom |
| Concentration | Panne corrélée ; un plan B se teste ou ne compte pas |
| Validation machinale | Risque à inscrire au registre, pas contrôle acquis |
| Révision | Nouvel outil, nouvelle source, nouveau modèle, incident, date fixe |

**Le réflexe** : écris le scénario, regarde comment tu l'apprendrais, compte seulement les contrôles testés, puis investis sur le plus gros résiduel.
