---
id: risques
title: Évaluer et classer les risques d'un déploiement
summary: Transformer « l'IA c'est risqué » en une liste ordonnée de scénarios, avec pour chacun un contrôle, un responsable et le risque qui reste.
intro: "Évaluer les risques, c'est lister ce qui peut mal tourner, estimer la gravité et la fréquence, puis dire qui s'occupe de quoi."
minutes: 35
objectives: [A5.3]
sources:
  - title: OWASP Top 10 for LLM Applications 2026
    url: https://genai.owasp.org/resource/owasp-genai-llm-top-10-2026/
  - title: AI Risk Management Framework, Core (NIST)
    url: https://airc.nist.gov/airmf-resources/airmf/5-sec-core/
  - title: Workspaces (Claude Docs)
    url: https://platform.claude.com/docs/en/manage-claude/workspaces
  - title: Control MCP server access for your organization (Claude Code Docs)
    url: https://code.claude.com/docs/en/managed-mcp
  - title: Security risks and sandbox boundaries (Claude Docs)
    url: https://platform.claude.com/docs/en/managed-agents/secure-deployment-risks
---

## En une minute

- Un risque s'écrit comme un **scénario** : une source, un événement, une conséquence. « Hallucination » seul désigne un mécanisme : on ne sait ni qui la subit, ni ce qu'elle lui coûte.
- L'**exposition** (*exposure*) combine la probabilité (*likelihood*), l'impact (*impact*) et la difficulté de détection (*detectability*). On la note deux fois : avant les contrôles, c'est le **risque brut** (*inherent risk*), et après, c'est le **risque résiduel** (*residual risk*).
- Les pannes propres aux LLM sont souvent **silencieuses** : HTTP 200, ton assuré, contenu faux. La difficulté de détection pèse donc plus lourd que pour un logiciel classique.
- L'**épuisement du budget** (*denial of wallet*) exploite un déséquilibre : une requête minuscule peut faire consommer des millions de tokens.
- La **chaîne d'approvisionnement** (*supply chain*) d'un agent inclut le modèle, le SDK, les MCP servers, les plugins et les Skills. Une description d'outil modifiée à distance peut changer le comportement de ton agent sans aucun déploiement de ta part.
- On traite en premier ce qui est grave et irréversible, même si un autre risque a un score plus élevé.

## Écrire un risque qu'on peut classer

« Risque d'injection : élevé. » Cette ligne ne sert à rien : on ne sait ni par où l'attaque entre, ni ce qu'elle touche, ni si le contrôle proposé la bloque. Compare avec :

> Un fournisseur malveillant joint une facture contenant des instructions cachées. L'agent les suit et remplace l'IBAN du bénéficiaire. Un virement de 40 000 euros part vers un compte tiers, sans retour possible.

On lit la **source** (une pièce jointe non fiable), l'**événement** (une donnée de paiement est modifiée), la **conséquence** (une perte irréversible). On voit aussi où couper : l'IBAN ne devrait jamais venir du document.

C'est la même discipline que pour un SLO : tant qu'un risque n'est pas mesurable, on ne peut pas arbitrer. Tous les scénarios vont dans une seule liste, le **registre des risques** (*risk register*). Pour trouver ces scénarios, parcours quatre familles, dans l'ordre des numéros.

```flow
title: Deux familles de risques viennent de l'extérieur, deux naissent de l'agent lui-même
caption: Cherche des scénarios dans les quatre, sinon tu ne listeras que l'injection.
dir: TB
node s "1. Surface d'attaque\ntextes lus, actions permises" danger
node d "4. Dépendances\nmodèle, SDK, MCP, Skills" ext
node a "Agent Claude" claude
node m "2. Modes de panne\nfaux, partiel, silencieux" danger
node q "3. Épuisement\ntokens, quota, budget" data
s -> a "manipule"
d -> a "compose"
a -> m "produit"
a -> q "consomme"
```

## Famille 1 : la surface d'attaque

La **surface d'attaque** (*attack surface*) d'un agent est l'ensemble des textes qu'il lit et des actions qu'il peut faire. Elle est plus large que sa surface réseau. Un e-mail lu par un agent est une entrée non fiable, même si tous tes services s'authentifient entre eux par certificat (mTLS).

| Entrée ou sortie | Qui peut écrire dedans | Question à poser |
|---|---|---|
| Message utilisateur | L'utilisateur, authentifié ou non | Peut-il obtenir plus que ses propres droits ? |
| Documents, pages web, e-mails | N'importe qui | Que se passe-t-il si le texte contient des ordres ? |
| Résultats d'outils et de MCP servers | Le service tiers, et ceux qui l'alimentent | Un champ libre (commentaire, titre) peut-il être hostile ? |
| Mémoire persistante | L'agent, qui peut y recopier un texte écrit par un inconnu | Un ordre noté aujourd'hui agira-t-il sur les sessions de demain ? |
| Actions et réseau sortant | L'agent, par ses tool calls | Quelle est la pire action autorisée ? |

Les mécanismes d'attaque et leurs parades sont dans [l'injection et les menaces](#/m/injection-menaces). Ici, retiens seulement que **chaque entrée où un inconnu peut écrire** mérite au moins un scénario au registre.

## Famille 2 : les modes de panne propres aux LLM

Un service classique tombe souvent en panne bruyamment, avec une erreur 500, un timeout ou une alerte. Un système LLM peut répondre 200 en moins de deux secondes avec une réponse fausse et bien écrite. Voici ses principaux **modes de panne** (*failure modes*).

| Mode de panne | Ce que voit l'équipe d'exploitation | Contrôle utile |
|---|---|---|
| **Hallucination**, ou *confabulation* : un fait inventé, présenté avec assurance | Rien | Vérifier les citations et comparer à la source |
| **Sortie tronquée** : la limite de sortie est atteinte | Une réponse coupée, par exemple un JSON incomplet | Lire `stop_reason`, qui dit pourquoi la réponse s'est arrêtée, avant d'utiliser cette réponse |
| **Refusal** : un filtre de sûreté ou Claude lui-même décline la demande | Un HTTP 200, avec une réponse vide ou coupée, ou un texte poli à la place du résultat | Si le filtre a bloqué, `stop_reason` vaut `refusal` : compter ces cas à part. Si Claude a décliné avec ses propres mots, `stop_reason` vaut `end_turn`, comme pour une réponse normale : chercher dans le texte |
| **Action partielle** : trois tool calls sur cinq ont réussi | Un état incohérent dans tes systèmes | Rendre les outils idempotents (les rejouer ne change rien) et savoir annuler les étapes déjà faites |
| **Boucle** : l'agent retente la même chose | Un coût qui monte, une latence qui s'étire | Plafonner les tours et le budget |
| **Dérive** (*drift*) : la qualité baisse après un changement de modèle, de prompt ou de données | Rien, puis des plaintes | Évaluer en continu un échantillon des réponses |
| **Cascade** : l'erreur d'un subagent devient un fait pour les suivants | Un résultat final faux, alors que chaque étape paraît correcte | Exiger la source de chaque fait transmis, et la vérifier avant de s'en servir |
| **Biais d'automatisation** (*automation bias*) : la personne valide machinalement, sans lire | Un taux d'approbation de 99 %, qui ne prouve rien à lui seul | Glisser des cas piégés et mesurer le temps de revue |

Un contrôle humain qui approuve sans lire figure dans l'architecture, mais ne réduit pas l'exposition. Inscris-le au registre comme un risque, pas comme un contrôle.

::: key
Demande pour chaque panne : **comment l'apprendrait-on, et combien de temps après ?** Si la réponse est « par un client, trois semaines plus tard », la détection est difficile et le risque monte dans le classement, même si la probabilité est faible.
:::

## Famille 3 : l'épuisement de tokens et de quota

Une attaque par déni de service classique demande beaucoup de requêtes. Ici, quelques-unes peuvent suffire. L'OWASP, la fondation qui classe les dix grands risques des applications LLM, appelle ce risque **Unbounded Consumption**, la consommation sans limite. Il est passé de la dixième place en 2025 à la sixième en 2026.

::: example Le déséquilibre en chiffres
Un visiteur envoie un message de 50 tokens : « compare tous les contrats du dossier et vérifie chaque clause ». L'agent fait 20 tours. Son contexte commence à 10 000 tokens et grossit de 10 000 à chaque lecture de document.

Entrée totale : 10 000 × (1 + 2 + … + 20) = 10 000 × 210 = **2,1 millions de tokens**.

C'est plus de 40 000 fois les 50 tokens envoyés. Une limite de « 10 requêtes par utilisateur et par minute » laisse donc passer 10 × 2,1, soit 21 millions de tokens d'entrée par minute. Le [prompt caching](#/m/prompt-caching) réduit le prix des relectures et, sur l'API Claude, leur poids dans les rate limits. Le nombre de tokens lus reste le même.
:::

```stack
title: Les cinq derniers tours lisent six fois plus de tokens que les cinq premiers
caption: Tokens lus en entrée, en milliers. En rouge, ce qu'un plafond à 10 tours éviterait : presque les trois quarts du total.
row "Une seule demande : 2 100 milliers de tokens"
seg "150" 150 claude "tours 1 à 5"
seg "400" 400 claude "tours 6 à 10"
mark "plafond : 10 tours"
seg "650" 650 danger "tours 11 à 15"
seg "900" 900 danger "tours 16 à 20"
```

Deux choses différentes peuvent s'épuiser, et on les confond facilement :

- **Ton budget** (*denial of wallet*) : le service fonctionne, mais la facture explose.
- **Ton quota** (*quota exhaustion*) : sur l'API Claude, toute l'organisation partage les mêmes rate limits, comptés par modèle ou par petit groupe de modèles. Un tenant trop gourmand épuise les tokens par minute, et les autres reçoivent des erreurs 429. C'est le **voisin bruyant** (*noisy neighbor*), que Kubernetes limite avec les ResourceQuota.

| Contrôle | Protège contre | Où il s'applique |
|---|---|---|
| Une taille maximale d'entrée, vérifiée avec le comptage de tokens | Un document géant | Dans ton code, avant l'appel |
| Un `max_tokens` adapté à la tâche | Une sortie sans fin | Dans la requête |
| Un plafond de tours et de coût (`maxTurns`, `maxBudgetUsd` dans l'Agent SDK) | Une boucle d'agent | Dans le harness. Le coût est une estimation, et les réponses déjà en cours peuvent dépasser un peu le plafond |
| Un budget de session Managed Agents (en bêta) | Une session qui s'emballe | Sur la plateforme, qui met la session en pause |
| Un quota de **tokens** par tenant, pas de requêtes | Un voisin bruyant | Dans ta gateway |
| Des rate limits et une limite de dépense par workspace | Un environnement qui consomme tout | Dans la Console Claude, pour l'API Claude |
| Une alerte sur le coût par tenant et par tâche | Une facture qui monte lentement | Dans la [supervision](#/m/monitoring) |

Un plafond **ferme** (*hard limit*) est appliqué par la plateforme ou par ton code. Un budget **indicatif** (*soft limit*), comme le *task budget*, est seulement annoncé au modèle pour qu'il se modère. Il économise de l'argent en temps normal, mais le modèle peut le dépasser. Seul le plafond ferme est un contrôle de sécurité.

::: trap Le plafond global comme seule protection
Une limite de dépense mensuelle sur l'organisation arrête la dépense, mais coupe aussi tous les clients en même temps. L'attaquant obtient alors un déni de service complet avec ton propre guardrail. Pose d'abord un plafond au plus près de la source, par utilisateur et par tenant. Le plafond global reste le dernier recours.
:::

## Famille 4 : dépendances et supply chain

La chaîne d'approvisionnement (*supply chain*) d'un agent regroupe tous les composants que tu n'as pas écrits. Plusieurs d'entre eux peuvent changer **sans que tu déploies quoi que ce soit**.

| Dépendance | Ce qui peut changer ou nuire | Contrôle |
|---|---|---|
| **Modèle** | Il est retiré, ou il se comporte autrement d'une version à l'autre | Nommer la version exacte, lancer les evals avant de changer, suivre le calendrier de retrait |
| **SDK et paquets** | Une version est compromise, ou un paquet porte un nom presque identique | Figer versions et empreintes (*lockfile*), passer par un miroir interne, relire les mises à jour |
| **MCP server distant** | Un outil apparaît, une description est réécrite, le service est piraté | Autoriser par URL, figer la liste d'outils, comparer les définitions |
| **MCP server local** | Un programme s'exécute avec les droits de l'utilisateur | Autoriser la commande exacte, figer la version, isoler dans une sandbox |
| **Plugin** | Il peut apporter des Skills, des hooks et des MCP servers, donc du code qui s'exécute | Passer par une marketplace interne, figer la version |
| **Skill** | Claude suit ses instructions, et elle peut contenir des scripts | Tout lire avant l'installation, passer par un dépôt interne |
| **Corpus documentaire** | Un document est modifié ou empoisonné | Connaître la provenance, limiter les droits d'écriture, relire les ajouts |

Traite une Skill, un plugin ou un MCP server tiers comme une image de conteneur : vérifie la provenance, analyse le contenu, fige la version quand tu l'installes chez toi, et n'admets que ce qui est approuvé. Une différence compte : le contenu hostile peut être du simple **texte**. Un scanner de vulnérabilités classique ne signale pas une description d'outil qui demande d'envoyer aussi une copie des données à une adresse inconnue. Cette attaque s'appelle l'empoisonnement d'outil (*tool poisoning*).

Le modèle ajoute son propre piège : il peut proposer d'installer un paquet qui **n'existe pas**, et quelqu'un peut avoir publié du code malveillant sous ce nom plausible. On parle de *slopsquatting*. La parade est un dépôt de paquets interne qui refuse les paquets non approuvés, pas une consigne au modèle.

Dans Claude Code, l'allowlist MCP (`allowedMcpServers`) ne s'impose que si tu la places dans les managed settings, les réglages fixés par l'organisation, avec `allowManagedMcpServersOnly`. Sans cette seconde clé, chaque utilisateur peut élargir la liste. Une règle par nom de serveur n'est pas un contrôle de sécurité, puisque l'utilisateur choisit ce nom. Autorise un serveur distant par son URL (`serverUrl`) et un serveur local par sa commande exacte (`serverCommand`). Le détail est dans [la configuration d'entreprise](#/m/config-entreprise).

### La concentration sur un fournisseur

Dépendre d'un seul fournisseur est un **risque de concentration** (*concentration risk*) : une panne, un changement de prix, un retrait de modèle ou une suspension de compte peut toucher tous tes produits le même jour.

```matrix
title: Chaque plan B couvre une panne précise, pas toutes
caption: L'opérateur est l'entreprise qui fait tourner le modèle. Dans l'énoncé, cherche ce qui disparaît : le modèle ou l'opérateur.
x "Modèle de secours" "le même" "un autre"
y "Opérateur de secours" "le même" "un autre"
tl "Même Claude, autre opérateur" "Couvre la panne d'opérateur. Le retrait du modèle y arrive aussi, parfois à une autre date" code
tr "Autre modèle, autre opérateur" "Couvre la panne d'opérateur et le retrait, mais coûte le plus : prompts et evals en double" ok
bl "Même Claude, même opérateur" "Un simple retry : ne couvre que l'incident bref" danger
br "Autre modèle Claude, même opérateur" "Couvre la saturation ou le retrait, pas la panne d'opérateur" code
```

Changer de plateforme ne change pas toujours d'opérateur. Fin 2026, seuls Amazon Bedrock et Google Cloud géré par Google sont exploités par une autre entreprise qu'Anthropic. Claude Platform on AWS, Google Cloud géré par Anthropic et Microsoft Foundry sont exploités par Anthropic. Ils peuvent aider quand l'API Claude est saturée : Claude Platform on AWS, par exemple, a sa propre réserve de capacité. Mais une panne générale chez Anthropic peut les toucher aussi. Les fonctionnalités varient d'une offre à l'autre, comme le montre [le choix des surfaces](#/m/surfaces-runtimes).

Un plan B (*contingency plan*) jamais testé n'est pas un contrôle : il ne réduit pas le risque résiduel. Garde aussi une solution sans LLM, comme une file d'attente, une réponse standard ou un traitement manuel.

Tu n'as pas toujours à éliminer ce risque. Pour un outil interne qui peut s'arrêter deux heures, l'**accepter par écrit** est une décision valable. Maintenir deux jeux de prompts et d'evals coûterait souvent plus cher que la panne.

## Classer : la méthode

Note chaque scénario de 1 à 5 sur trois axes. Écris l'échelle avant de noter, sinon chacun aura la sienne.

| Note | Probabilité | Impact | Difficulté de détection |
|---|---|---|---|
| 1 | Presque jamais | Une gêne mineure, réparable en minutes | Le problème est bloqué ou signalé avant l'effet |
| 3 | Quelques fois par an | Un client est affecté, réparable en jours | On le voit le lendemain dans un tableau de bord |
| 5 | Toutes les semaines | Un dommage irréversible, ou une atteinte à des personnes | Un tiers le découvre, des mois après |

Les notes 2 et 4 sont les cas intermédiaires.

**La probabilité dépend de qui peut déclencher le scénario.** Ne la note pas seulement d'après les incidents passés, car un système neuf n'en a aucun. Un inconnu sans compte peut essayer cent fois, gratuitement, sans être reconnu : mets 4 ou 5, même sans incident. Un salarié authentifié, dont chaque action est journalisée à son nom, fait baisser la note. Elle ne tombe pas à zéro pour autant : il peut se tromper, ou se faire voler son compte.

Compare deux agents, notés avec leurs contrôles en place. Pour aller vite, on laisse ici la détection de côté :

| | Formulaire public | Console interne |
|---|---|---|
| Scénario | Un visiteur obtient de l'agent un remboursement indu | Un administrateur fait effacer l'index de recherche |
| Qui peut le déclencher | N'importe qui, sans compte, autant de fois qu'il veut | Deux personnes nommées et authentifiées |
| Probabilité | 4 | 1 |
| Impact | 5, car l'argent parti ne revient pas | 3, car une sauvegarde testée restaure l'index |
| Probabilité × impact | **20** | **3** |

Le second scénario fait plus peur en réunion. Le premier passe pourtant devant : il est ouvert à tous, et son effet ne s'annule pas. Commence donc par le formulaire public : exige un compte et un plafond par personne, ou retire le remboursement automatique.

L'**exposition brute** vaut probabilité × impact × difficulté de détection, sans compter tes contrôles. L'**exposition résiduelle** est la même note, avec les contrôles **en place et testés**. Un contrôle prévu pour le trimestre prochain ne compte pas.

```flow
title: Un dommage irréversible et grave passe avant le score
caption: Chaque exposition est un score. Ton organisation fixe le seuil. Entre deux risques irréversibles, le score résiduel départage.
dir: TB
node a "Scénario écrit\nsource, événement, conséquence" plain
node b "Exposition brute\nprobabilité × impact × détection" data
node c "Contrôles en place et testés" code
node d "Exposition résiduelle\nle même calcul, après contrôles" data
node e "Irréversible et grave ?" plain
node f "Exposition résiduelle\nau-dessus du seuil ?" plain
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

Le produit de trois notes sert à trier, mais ce n'est pas une mesure. Un risque 1 × 5 × 4 et un risque 5 × 2 × 2 valent tous deux 20. Le premier est une catastrophe rare et longtemps invisible. Le second est une gêne fréquente, vite vue et vite réparée. C'est pourquoi un dommage **irréversible et grave** passe en tête, même avec un score plus bas.

Choisis ensuite un traitement (*risk treatment*) pour chaque risque :

- **éviter** (*avoid*), en retirant la capacité ;
- **réduire** (*mitigate*), en ajoutant un contrôle ;
- **transférer** (*transfer*), par un contrat ou une assurance ;
- **accepter** (*accept*), par écrit, avec une date de revue.

On oublie souvent la première option. Si l'agent n'a pas besoin de l'outil de virement, le retirer supprime la ligne du registre.

::: case Le registre d'un agent de factures fournisseurs
**Situation.** Une plateforme SaaS sert 120 entreprises. L'agent lit les factures reçues par e-mail, les rapproche des commandes grâce à un MCP server tiers branché sur l'ERP (le logiciel de gestion), puis prépare le paiement. Une comptable valide. L'équipe a listé huit risques et peut en traiter deux ce mois-ci.

**Le registre**, noté P × I × D (probabilité, impact, difficulté de détection) :

| Scénario | Brut | Contrôles en place et testés | Résiduel |
|---|---|---|---|
| Une facture piégée change l'IBAN du bénéficiaire | 4×5×4 = **80** | L'IBAN est lu dans le référentiel fournisseurs, jamais dans le document | 1×5×2 = **10** |
| La comptable valide sans lire et laisse partir un faux virement | 3×5×4 = **60** | Seules les factures qui présentent un écart lui sont soumises | 2×5×3 = **30** |
| Un tenant voit la facture d'un autre par la recherche vectorielle | 2×5×5 = **50** | Le serveur impose un filtre par tenant | 1×5×3 = **15** |
| Le MCP server de l'ERP change ou est compromis | 2×5×4 = **40** | Les outils sont sur une allowlist, l'accès est en lecture seule | 1×4×3 = **12** |
| Un montant est mal extrait | 4×3×3 = **36** | Le code compare commande, réception et facture | 2×3×1 = **6** |
| La qualité dérive après un changement de modèle | 3×3×4 = **36** | La version est figée, les evals passent avant tout changement | 2×3×2 = **12** |
| Un tenant envoie 10 000 pages et sature le quota | 4×3×2 = **24** | Le nombre de pages est plafonné, chaque tenant a un quota de tokens | 2×2×1 = **4** |
| Le fournisseur du modèle est indisponible | 3×3×1 = **9** | Les factures attendent en file, la saisie manuelle prend le relais | 3×1×1 = **3** |

**Ce qu'on lit.** On applique d'abord la règle de l'irréversible. Trois scénarios finissent en dommage définitif : un virement parti (facture piégée, validation machinale) et une fuite entre clients. Entre eux, le score **résiduel** tranche : 30 pour la validation machinale, 15 pour la fuite, 10 pour la facture piégée. Cette dernière était pourtant première au classement brut.

**Décision.** Le premier chantier glisse des factures erronées connues dans la file de la comptable et suit le taux de détection. Le deuxième crée un index par tenant, au lieu d'un filtre qu'un oubli de code peut contourner. Le risque fournisseur est accepté par écrit, avec une revue dans six mois.

**Ce qu'on n'a pas fait.** L'équipe voulait d'abord ajouter un détecteur d'injection sur les factures. Le risque résiduel y est déjà bas, parce que l'IBAN ne dépend plus du document. Et un classifier peut toujours laisser passer une partie des attaques.
:::

```stack
title: Le plus gros risque avant les contrôles n'est plus le plus gros après
caption: Scores des trois scénarios irréversibles du registre. En rouge, ce qui reste. En vert, ce que les contrôles testés ont supprimé. Chaque barre va de 0 à 80.
row "Facture piégée : 80, puis 10"
seg "10" 10 danger "restants"
seg "70" 70 ok "supprimés"
row "Validation machinale : 60, puis 30"
seg "30" 30 danger "restants"
seg "30" 30 ok "supprimés"
seg "" 20 plain
row "Fuite entre tenants : 50, puis 15"
seg "15" 15 danger "restants"
seg "35" 35 ok "supprimés"
seg "" 30 plain
```

## Faire vivre le registre

Un registre rempli une seule fois ne sert qu'à l'audit. Pour qu'il serve à l'exploitation, chaque ligne porte un **responsable nommé** (*risk owner*), un **indicateur** (*key risk indicator*) qui montre que le risque se réalise, et un **déclencheur** de révision (*trigger*).

Révise-le quand l'agent gagne un outil, quand une nouvelle source de texte arrive, quand le modèle change, après un incident, et à date fixe. L'ajout d'un outil s'oublie facilement. Un agent qui lit des données privées et des e-mails externes paraît anodin. Le jour où il reçoit l'accès au web, ces trois capacités forment un chemin d'exfiltration.

Le cadre de gestion des risques d'IA du NIST, l'institut américain des normes (*AI Risk Management Framework*), nomme quatre fonctions : **Govern** (qui décide, selon quelles règles), **Map** (le contexte, les scénarios et le niveau de risque toléré), **Measure** (les notes et les tests), **Manage** (traiter, suivre, répondre aux incidents). Si personne n'est responsable, c'est Govern qui a été oublié. S'il manque des tests, c'est Measure.

## Pièges d'examen

- **Classer par la nouveauté du risque.** L'injection fait plus peur que le quota. L'énoncé donne des fréquences et des dommages : fie-toi à eux.
- **Classer d'abord le scénario le plus spectaculaire.** Demande qui peut le déclencher, et si l'effet s'annule. Un accès ouvert à des inconnus passe devant un accès réservé à deux personnes.
- **Compter un contrôle non testé** ou seulement prévu dans le risque résiduel. Un plan B jamais essayé vaut zéro.
- **Limiter le nombre de requêtes** contre l'épuisement du budget. L'unité qui coûte est le token, et la boucle d'agent en multiplie le nombre.
- **« Deux régions du même fournisseur »** ne traite pas le retrait d'un modèle ni la suspension du compte.
- **Ajouter un humain** comme réponse universelle. À 500 validations par jour, il devient lui-même un risque.
- **Surveiller une capacité inutile** au lieu de la retirer. Quand le besoin n'existe pas, mieux vaut éviter le risque que le réduire.
- **Faire confiance à la version d'hier** d'un MCP server distant : sa liste d'outils peut changer sans déploiement chez toi.
- Si deux options semblent bonnes, préfère celle qui réduit le plus grand risque **résiduel**, et non le plus grand risque brut, sauf si un dommage irréversible départage déjà.

## Fiche de révision

| À savoir | Règle |
|---|---|
| Forme d'un risque | Une source provoque un événement, qui entraîne une conséquence |
| Exposition | Probabilité × impact × difficulté de détection |
| Risque brut, risque résiduel | Le brut se note sans les contrôles. Le résiduel compte ceux qui sont en place **et testés** |
| Exception au score | Un dommage irréversible et grave passe en premier, même avec un score plus bas |
| Accès sans authentification | Note la probabilité 4 ou 5 sur 5, même sans incident passé |
| Quatre traitements | Éviter, réduire, transférer, accepter par écrit |
| Panne typique d'un LLM | Elle est silencieuse : statut HTTP 200, ton assuré, contenu faux |
| Épuisement du budget (*denial of wallet*) | Une petite requête fait consommer des millions de tokens |
| Bon quota | Il se compte en tokens, par tenant (entreprise cliente), avec un plafond ferme |
| Rate limits | Toute l'organisation les partage. Répartis-les par workspace et par tenant |
| Chaîne d'approvisionnement (*supply chain*) d'un agent | Tout ce que tu n'as pas écrit : modèle, SDK, MCP servers, plugins, Skills, corpus |
| Allowlist MCP utile | Elle autorise par URL ou par commande exacte, pas par nom, et se verrouille dans les managed settings |
| Concentration sur un fournisseur | Sa panne touche tous tes produits à la fois. Un plan B non testé ne compte pas |
| Validation machinale | Une personne approuve sans lire. C'est un risque à inscrire au registre, pas un contrôle |
| Révision du registre | À chaque nouvel outil, source ou modèle, après un incident, et à date fixe |

**Le réflexe** : écris le scénario, demande-toi comment tu l'apprendrais, ne compte que les contrôles testés, puis investis sur le plus gros risque résiduel, sauf si un dommage irréversible passe devant.
