---
id: delegation
title: "Déléguer : Claude, l'humain ou les deux"
summary: Découper un métier en étapes, donner chacune au bon acteur, et élargir l'autonomie de Claude avec des preuves.
intro: "Avant de confier un travail à Claude, on le découpe en étapes. Certaines lui vont, d'autres doivent rester à un humain ou à du code."
minutes: 30
objectives: [A1.1, A1.5]
sources:
  - title: Building effective agents (Anthropic)
    url: https://www.anthropic.com/engineering/building-effective-agents
  - title: "AI Fluency: Framework & Foundations (Anthropic Academy)"
    url: https://academy.claude.com/courses/ai-fluency-framework-foundations
  - title: Permission policies (Claude Docs)
    url: https://platform.claude.com/docs/en/managed-agents/permission-policies
---

## En une minute

- On ne délègue pas un métier entier à Claude. On lui délègue des **étapes**, une par une (*task delegation*).
- Cinq critères décident : **réversibilité, enjeu, responsabilité, vérifiabilité, fréquence**.
- Trois répartitions sont possibles : Claude seul, Claude et l'humain ensemble, l'humain seul. Pour un calcul exact ou une règle fixe, il y a un quatrième acteur : **ton code**.
- La tâche se délègue, mais la responsabilité reste à une personne nommée.
- L'autonomie s'élargit par paliers, un type de cas à la fois, quand des mesures le justifient. Elle se retire de la même façon.

## Pourquoi raisonner par étape

Prends un remboursement client. Vu de loin, c'est une seule tâche, et la question « Claude peut-il s'en charger ? » n'a pas de bonne réponse. Vue de près, cette tâche contient six étapes :

1. lire la demande et retrouver la commande ;
2. vérifier que le délai de retour est respecté ;
3. juger si la photo montre bien un produit abîmé ;
4. décider d'un geste commercial hors règle ;
5. virer l'argent ;
6. écrire au client.

Lire et écrire sont des forces de Claude, et une erreur s'y corrige facilement. Vérifier le délai revient à soustraire deux dates : ton code le fait à l'identique à chaque fois. Juger la photo demande de l'interprétation : Claude donne un avis, et une personne tranche les cas douteux. Le geste hors règle engage la politique commerciale, donc un responsable le décide. L'argent viré ne revient pas tout seul, donc ton code bloque tout virement au-dessus d'un plafond.

Une équipe qui répond « Claude » pour l'ensemble prend un risque inutile sur le virement. Une équipe qui répond « humain » perd tout le gain sur la lecture et la rédaction.

::: key
La bonne unité de décision est l'étape. Si une étape mélange un jugement et une action irréversible, coupe-la en deux avant de décider.
:::

## Les cinq critères

| Critère | La question à poser | Pousse vers Claude seul | Pousse vers l'humain |
|---|---|---|---|
| Réversibilité (*reversibility*) | Peut-on annuler, à quel prix, dans quel délai ? | Brouillon, étiquette posée sur un ticket, branche Git | Virement, e-mail envoyé, suppression, résiliation |
| Enjeu (*stakes*) | Que coûte une erreur, et à qui ? | Quelques minutes perdues | Santé, droits, emploi, sommes importantes, réputation |
| Responsabilité (*accountability*) | Qui répond de la décision devant un juge, un client, un régulateur ? | La décision ne touche personne à l'extérieur | Une loi ou un contrat exige une personne nommée |
| Vérifiabilité (*verifiability*) | Peut-on savoir vite et pour peu cher si le résultat est juste ? | Un test ou un rapprochement comptable révèle l'erreur | Seul un expert verrait l'erreur, parfois des mois après |
| Fréquence (*frequency*) | Combien de fois par jour, avec quelle régularité ? | Beaucoup de cas semblables | Un cas rare, sans historique |

Le guide d'examen cite les trois premiers critères. Les deux autres sont des repères pratiques. Trois des cinq méritent une précision.

**La réversibilité est une propriété de ton système.** Tu peux souvent la fabriquer. Un e-mail qui attend dix minutes avant de partir peut encore être annulé. Un fichier supprimé qui reste trente jours dans une corbeille se récupère. Un déploiement en canary se retire. Rendre l'action réversible coûte souvent moins cher que de faire valider chaque action par une personne.

**La responsabilité ne suit pas la tâche.** Claude peut rédiger l'avis, comparer les pièces, recommander. Mais c'est la personne qui signe qui répond du résultat. Il lui faut pour cela quatre choses : l'information, la compétence, le temps, et le pouvoir de dire non. Sinon, sa validation n'est qu'un coup de tampon (*rubber stamp*).

**La fréquence joue dans les deux sens.** Un gros volume rentabilise la mise en place et fournit des données pour mesurer la qualité. Mais il empêche souvent de tout relire. Un cas qui arrive deux fois par an justifie rarement un agent : tu manqueras longtemps d'exemples pour prouver qu'il marche.

```matrix
title: L'enjeu et la réversibilité donnent la première réponse
caption: La responsabilité et la vérifiabilité peuvent encore déplacer cette réponse vers l'humain.
x "Réversibilité" "facile à annuler" "impossible à annuler"
y "Enjeu" "faible" "fort"
tl "Claude agit, l'humain contrôle" "Revue après coup, rollback prêt" claude
tr "L'humain décide" "Claude prépare le dossier et les arguments" human
bl "Claude seul" "Contrôle par échantillon" ok
br "Claude agit dans des bornes" "Plafond, cas autorisés, idempotency key pour ne pas agir deux fois" code
```

::: trap Le score de confiance de Claude comme critère de délégation
« Claude agit seul quand il se dit sûr à plus de 90 %. » Cette règle est mauvaise, car une confiance déclarée par le modèle n'est pas une probabilité mesurée. Tant que tu ne l'as pas comparée à des cas dont tu connais la bonne réponse (*calibration*), elle ne te renseigne pas sur le taux d'erreur réel. Décide plutôt d'après des faits que ton code vérifie : le montant, le type de dossier, une pièce manquante.
:::

## Ce que « les deux » veut dire

Claude et l'humain se partagent une étape de quatre façons courantes, et elles ne se valent pas.

| Partage | Exemple | Convient quand | Limite |
|---|---|---|---|
| Claude propose, l'humain décide | Claude rédige un projet de réponse à un litige | L'enjeu est fort, et vérifier va plus vite que faire | Le relecteur se fatigue et approuve tout |
| Claude agit, l'humain traite les exceptions | Claude classe les factures, sauf celles sans numéro de commande | Le volume est fort, et le code sait repérer les exceptions | Une erreur que le code ne repère pas passe inaperçue |
| L'humain fait, Claude relit | Un juriste écrit un contrat, Claude cherche les clauses oubliées | Le travail exige un expert, et on craint surtout un oubli | Claude ajoute un coût, sans faire gagner de temps |
| Claude agit, l'humain relit un échantillon | Claude clôt les dossiers, une personne en relit 5 % | L'action est réversible, et le taux d'erreur est connu | On découvre l'erreur après coup |

« Claude propose, l'humain décide » paraît le partage le plus sûr. Il ne l'est que si les relecteurs ont le temps de relire, alors fais le calcul. Par exemple, 2 000 dossiers par jour à 3 minutes de relecture font 100 heures. À 7 h 30 de travail par jour, il faudrait plus de treize personnes qui ne font que cela.

```stack
title: Une validation ne protège que si l'équipe a le temps de la faire
caption: 2 000 dossiers par jour, 3 minutes de relecture chacun, une équipe de trois personnes à 7 h 30 par jour.
row "Il faudrait 100 heures : 3 minutes par dossier"
seg "lire, comparer, décider" 100 human "plus de treize personnes"
row "L'équipe a 22 h 30 : 40 secondes par dossier"
seg "22 h 30 de relecture" 22.5 human
seg "77 h 30 qui manquent" 77.5 danger "chaque validation devient un clic"
```

Une équipe de trois personnes dispose de 22 h 30 par jour, soit 40 secondes par dossier. La validation devient un clic. On appelle cet effet le **biais d'automatisation** (*automation bias*) : on approuve ce que propose la machine sans le vérifier, surtout quand le temps manque.

Une vérification a donc un prix. Compte-le avant de dire qu'une délégation rapporte :

> gain = coût sans Claude − coût de Claude − coût de la relecture − coût des erreurs restantes

Quand la relecture coûte autant que le travail, cherche où part le temps du relecteur avant de changer de modèle. Par exemple, un juriste relit une synthèse de contrat en vingt minutes, dont quinze pour retrouver chaque clause citée. Le remède est un lien entre chaque affirmation et la clause qui la justifie. Un modèle un peu plus exact ne raccourcit presque pas cette relecture, car il faut toujours tout vérifier.

## Découper un processus, pas à pas

Voici la méthode sur un exemple d'assurance : traiter une déclaration de dégât des eaux.

1. **Écris les étapes réelles**, avec leurs entrées, leurs sorties et ce qu'elles modifient. Observe le travail réel : la procédure écrite oublie souvent des étapes.
2. **Sépare juger et agir.** « Décider du montant et payer » devient deux étapes.
3. **Donne au code ce qui suit une règle exacte** (*deterministic*) : un plafond, une date, un calcul de franchise.
4. **Applique les cinq critères** à chaque étape restante.
5. **Définis comment Claude passe la main** (*human handoff*) : ce que reçoit la personne, sous quel délai, et ce qui se passe si elle ne répond pas.
6. **Nomme un responsable** par étape, y compris pour celles que Claude fait seul.

Le résultat s'écrit en une page : ce que Claude décide seul, ce qu'il propose, ce qui reste à une personne. C'est la **limite de délégation** (*delegation boundary*).

```flow
title: Huit étapes, et une seule qui attend une personne
caption: En rose, Claude. En turquoise, ton code. En orange, une personne : elle traite les refus, les gros montants et les dossiers suspects.
dir: TB
node a "Lire la déclaration\nextraire les faits et les pièces" claude
node b "Vérifier la garantie\ncontrat, dates, franchise" code
node c "Demander les pièces manquantes" claude
node d "Estimer le montant\navec les justificatifs" claude
node e "Trier\nmontant, exclusion, soupçon" code
node f "Payer sous le plafond\nidempotency key" code
node g "Gestionnaire\ndécide et signe" human
node h "Rédiger la lettre" claude
a -> b
b --> c "pièce absente"
c --> a "pièce reçue"
b -> d "garantie valide"
d -> e
e -> f "petit montant, cas standard"
e -> g "refus, gros montant ou soupçon"
f -> h
g -> h
```

| Étape | Acteur | Critère qui a décidé |
|---|---|---|
| Lire et extraire | Claude seul | Vérifiabilité : on compare au document |
| Vérifier la garantie et trier les dossiers | Code | Aucun : la règle est exacte |
| Demander une pièce | Claude seul | Enjeu : il est faible, car une demande de trop se rattrape |
| Estimer | Claude propose un montant | Enjeu : une erreur coûte cher, donc le code ou le gestionnaire tranche |
| Payer un petit montant | Code, sous un plafond | Réversibilité : un paiement se récupère mal, donc le code le plafonne |
| Refuser, ou payer un gros montant | Gestionnaire | Responsabilité : quelqu'un doit répondre de cette décision devant l'assuré |
| Rédiger la lettre | Claude seul | Vérifiabilité : la lettre reprend une décision déjà prise |

Le contrôle qui protège l'argent est le plafond appliqué par le code. Une phrase du prompt qui dit « ne dépasse jamais 1 500 € » décrit une intention. L'outil de paiement qui refuse 1 501 € impose la règle. C'est la même différence qu'entre une page de wiki et un admission controller de Kubernetes.

## Les paliers d'autonomie

Entre « Claude propose » et « Claude fait seul », il y a des **paliers d'autonomie** (*levels of autonomy*). Traite-les comme un déploiement progressif : avant chaque palier, écris ce qui fera monter et ce qui fera redescendre.

```flow
title: On monte sur une preuve, on redescend sur un changement
caption: Chaque flèche pleine porte la preuve à fournir pour monter. La flèche pointillée porte ce qui fait redescendre, y compris depuis le palier 4. En orange, une personne fait ou approuve chaque action. En rose, Claude agit seul.
dir: TB
node p0 "0. Shadow mode" plain
node p1 "1. Prépare" human
node p2 "2. Agit sur accord" human
node p3 "3. Agit dans des bornes" claude
node p4 "4. Agit sous alerte" claude
p0 -> p1 "mêmes décisions que l'humain"
p1 -> p2 "corrections rares et stables"
p2 -> p3 "refus rares et sans gravité"
p3 -> p4 "taux d'erreur sous le seuil"
p3 --> p1 "incident, nouveau modèle"
```

| Palier | Ce que fait Claude | Ce que fait l'humain |
|---|---|---|
| 0. **Shadow mode** | Produit une décision que personne n'utilise | Travaille comme avant, puis compare |
| 1. **Prépare** | Rédige une proposition | Corrige, puis fait l'action |
| 2. **Agit sur accord** | Exécute après une approbation | Approuve chaque action |
| 3. **Agit dans des bornes** | Exécute seul les cas autorisés | Relit un échantillon et les exceptions |
| 4. **Agit sous alerte** | Exécute seul davantage de types de cas | Répond aux alertes, audite à dates fixes |

### Combien de cas faut-il pour monter

« Aucune erreur sur 50 dossiers » rassure à tort. Quand tu n'observes aucune erreur sur `n` cas, le vrai taux peut encore atteindre environ `3/n` avec 95 % de confiance. C'est la **règle des 3/n** (*rule of three*). Elle vaut à partir d'une trentaine de cas, tirés au hasard parmi les dossiers réels.

| Cas observés sans erreur | Taux d'erreur encore possible |
|---|---|
| 50 | jusqu'à 6 % |
| 300 | jusqu'à 1 % |
| 3 000 | jusqu'à 0,1 % |

Suppose qu'une erreur coûte 5 000 €. Passer au palier 3 après 50 dossiers sans erreur, c'est accepter jusqu'à 300 € de perte moyenne par dossier (6 % × 5 000 €). Le nombre de cas à exiger dépend donc de l'enjeu. De plus, la preuve vaut seulement pour le **segment mesuré**, le type de cas que tu as testé : mille remboursements standards ne disent rien des remboursements de clients professionnels.

### Ce qui fait redescendre

Quatre événements au moins font redescendre : un taux de corrections au-dessus du seuil, un nouveau type de dossier, un incident, un changement de modèle ou de prompt. Un changement de modèle remet la preuve à zéro sur les cas sensibles, parce que tu avais mesuré l'ancien système.

### Où ça se règle dans les outils Claude

L'autonomie se règle **par action**, pas pour l'agent entier. Dans Managed Agents, le service d'Anthropic qui fait tourner ton agent, tu donnes une politique (*permission policy*) à un groupe d'outils ou à un seul outil :

- `always_allow` exécute l'appel sans demander ;
- `always_ask` retient l'appel jusqu'à la réponse de ton application ;
- `auto` laisse le serveur évaluer chaque appel, puis l'autoriser, le refuser ou te le soumettre.

Le mode `auto` n'est pas un contrôle humain : un appel jugé sûr part avant que quiconque l'ait vu. Pour une action qu'une personne doit voir, choisis `always_ask`, et montre-lui l'appel avant de répondre.

Écris toujours la politique dans ta configuration, car les valeurs par défaut varient. Sur l'API Claude, les outils intégrés et tes propres outils (*custom tools*) sont en `always_allow`, et les outils MCP en `always_ask`. Sur Amazon Bedrock, un groupe d'outils intégrés ou MCP sans politique est en `auto`, ou en `always_ask` si `auto` n'y est pas disponible.

Le piège vient de tes propres outils, car c'est ton application qui les exécute. Avant de lancer un appel, elle doit lire la décision du serveur dans le champ `evaluated_permission` (`allow`, `ask` ou `deny`). Sinon, elle peut exécuter un appel refusé, ou encore en attente d'un accord.

Claude Code et l'Agent SDK offrent des permission modes (le réglage d'autonomie de toute la session) et des règles par outil. Tu les verras dans [les bases de Claude Code](#/m/claude-code-bases). Le placement précis des validations est traité dans [le module HITL](#/m/hitl) (*human-in-the-loop*, l'humain dans la boucle).

## Choisir la répartition qui rapporte le plus

Souvent, plusieurs répartitions sont assez sûres. Pour comparer leur **valeur**, additionne trois coûts par dossier : le travail humain, le modèle et les erreurs.

::: example Quatre répartitions pour 10 000 dossiers par mois
Une heure de travail coûte 40 €, une erreur coûte 150 €, et Claude coûte 0,30 € par dossier. Un pilote a mesuré les temps et les taux d'erreur du tableau.

| Répartition | Temps humain par dossier | Taux d'erreur |
|---|---|---|
| Humain seul | 12 min | 2 % |
| Claude seul | aucun | 5 % |
| Claude propose, l'humain relit tout | 4 min | 1,5 % |
| Claude seul sur les cas standards (70 %), relecture des cas complexes (30 %) | 4 min par cas complexe | 1 % en standard, 2,5 % en complexe |

Prends la troisième ligne, où l'humain relit tout. Quatre minutes à 40 € l'heure coûtent 2,67 €. Un taux de 1,5 % d'erreurs à 150 € coûte 2,25 €. Claude ajoute 0,30 €, donc le total est de 5,22 €. Le schéma ci-dessous donne le même calcul pour les quatre lignes.
:::

```stack
title: L'attention humaine rapporte le plus quand elle vise les cas complexes
caption: Coût par dossier. La fine tranche rose, à gauche, est le coût de Claude : 0,30 €. En pointillé, l'économie par rapport à l'humain seul.
row "Humain seul : 11,00 €"
seg "travail" 800 human "8,00 €"
seg "erreurs" 300 danger "3,00 €"
row "Claude seul : 7,80 €"
seg "" 30 claude
seg "erreurs" 750 danger "7,50 €"
seg "économisé" 320 plain "3,20 €"
row "Claude propose, l'humain relit tout : 5,22 €"
seg "" 30 claude
seg "travail" 267 human "2,67 €"
seg "erreurs" 225 danger "2,25 €"
seg "économisé" 578 plain "5,78 €"
row "Claude seul sur le standard, relecture du complexe : 3,28 €"
seg "" 30 claude
seg "travail" 80 human "0,80 €"
seg "erreurs" 218 danger "2,18 €"
seg "économisé" 772 plain "7,72 €"
```

La dernière répartition demande 200 heures de relecture par mois : 3 000 dossiers complexes à 4 minutes. Tout relire en demande 667. Ce résultat suppose un tri fiable entre standard et complexe, et un taux de 1 % vraiment mesuré. Sans ces chiffres, commence au palier 1 pour les produire. Le calcul complet de la valeur, avec un plafond de coût et un SLA, est dans [le module sur l'architecture par la valeur](#/m/architecture-valeur).

## Le cadre AI Fluency en bref

Anthropic enseigne un cadre de quatre compétences, les **4D**, créé par les professeurs Rick Dakan et Joseph Feller. Il aide à vérifier qu'une délégation est complète.

| Compétence | Composantes nommées dans le cours | Question d'architecte |
|---|---|---|
| **Delegation** | Problem Awareness, Platform Awareness, Task Delegation | Quel est le problème, que sait faire l'outil, qui fait quoi ? |
| **Description** | Product, Process, Performance Description | Ai-je décrit le résultat, la méthode et le comportement attendus ? |
| **Discernment** | Évaluation des réponses, du processus et du comportement de l'IA | Comment saurai-je que c'est faux ? |
| **Diligence** | Creation, Transparency, Deployment Diligence | Qui répond de l'usage, et qui sait que l'IA intervient ? |

Description et Discernment forment une boucle (*Description-Discernment loop*) : tu décris, tu évalues, tu précises.

Le cours distingue aussi trois façons de travailler avec l'IA. Elle exécute une tâche que tu as définie (*Automation*), vous la faites ensemble (*Augmentation*), ou tu la configures pour agir seule par la suite (*Agency*).

::: case Les alertes de fraude validées d'un clic
**Situation.** Une banque traite 4 000 alertes par jour, à 6 minutes d'analyste chacune. Claude propose « clore » ou « escalader », et un analyste valide chaque clôture. Au bout d'un mois, le temps médian de validation est de 8 secondes et 99,8 % des propositions sont approuvées. Un audit trouve des clôtures erronées que personne n'a vues. La réglementation impose qu'une personne habilitée signe les déclarations à l'autorité.

**Ce qu'on élimine.** Demander aux analystes d'être plus attentifs ne change rien : 4 000 relectures sérieuses prendraient 400 heures par jour. Ajouter un second valideur double une étape qui ne contrôle presque rien. Laisser Claude tout traiter seul ignore l'obligation de signature.

**Ce qu'on observe.** Trois actions de nature différente sont mélangées. Une clôture peut être rouverte pendant 30 jours. Bloquer un compte gêne tout de suite un client. Déclarer un soupçon engage une personne nommée.

**Décision.** Le code sépare les alertes simples des autres. Claude clôt les premières seul, et un analyste en relit vraiment 5 %. Pour les autres, Claude prépare un dossier que l'analyste tranche en 3 minutes au lieu de 6. Le blocage et la déclaration restent humains, avec une signature nominative.

**Ce qu'on n'a pas fait.** On n'a pas retiré l'humain partout, sous prétexte que sa validation était inutile. On l'a retiré là où une clôture peut être rouverte et où l'erreur se mesure. On a renforcé son rôle là où la responsabilité l'exige.
:::

```flow
title: 83 heures de relecture utile remplacent 400 heures impossibles à fournir
caption: Les alertes de fraude après la décision. L'humain garde l'échantillon, le jugement et la signature. L'échantillon compte 130 alertes, à 6 minutes chacune : 13 h.
dir: TB
node a "4 000 alertes par jour" plain
node r "Règle en code\nmontant, historique, type" code
node s "Claude clôt\n2 600 alertes simples" claude
node p "Claude prépare\n1 400 dossiers" claude
node e "Échantillon relu\n5 %, 13 h par jour" human
node t "L'analyste tranche\n3 min chacun, 70 h par jour" human
node d "Bloquer, déclarer\nsignature nominative" human
node c "Dossier clos\npar l'analyste" ok
a -> r
r -> s "simple"
r -> p "à juger"
s -> e
p -> t
t -> d "soupçon"
t -> c "rien d'anormal"
```

## Pièges d'examen

- **« Ajouter une validation humaine sur chaque action »** semble prudent. Si l'énoncé donne un gros volume ou un délai court, c'est souvent la mauvaise réponse. Réserve l'humain aux actions irréversibles et à celles qui engagent quelqu'un.
- **« Claude est assez précis, donc il décide seul »** confond qualité et responsabilité. Quand une loi ou un contrat exige une personne, 99 % de précision n'y change rien.
- **« Écrire dans le prompt que Claude doit demander avant de payer »** protège moins qu'un outil qui refuse de payer sans approbation.
- **« Donner le calcul à Claude parce qu'il fait déjà le reste »** est une erreur. Une règle exacte va dans le code, qui coûte moins cher et donne chaque fois le même résultat.
- **« Le pilote n'a fait aucune erreur, on généralise »** : regarde combien de cas, et surtout lesquels.
- Une option qui **rend l'action réversible** (brouillon, file d'attente, corbeille, canary) bat souvent une option qui ajoute un contrôle.

## Fiche de révision

| À savoir | Règle |
|---|---|
| Unité de décision | Décide étape par étape. Sépare celle qui juge de celle qui agit |
| Cinq critères | Réversibilité, enjeu (coût d'une erreur), responsabilité (qui en répond), vérifiabilité, fréquence |
| Acteurs | Claude seul, l'humain seul, les deux ensemble, ou le code pour les règles exactes |
| Irréversible et enjeu fort | L'humain décide, Claude prépare |
| Irréversible et enjeu faible | Claude agit sous un plafond imposé par le code |
| Réversible et enjeu fort | Claude agit, l'humain contrôle après coup, le rollback est prêt |
| Réversible et enjeu faible | Claude agit seul, l'humain relit un échantillon |
| Validation utile | La personne a l'information, la compétence, le temps et le pouvoir de dire non |
| Signes d'une validation de façade | Chacune prend quelques secondes, et presque tout est approuvé |
| Paliers d'autonomie | Claude tourne sans effet (shadow mode), prépare, agit sur accord, agit dans des bornes, puis agit sous alerte |
| Règle des 3/n | Après zéro erreur sur `n` cas (30 au moins), le vrai taux peut atteindre `3/n` : 1 % pour 300 cas |
| Relecture trop chère | Avant de changer de modèle, relie chaque affirmation à sa source, en un clic |
| Preuve que Claude est fiable | Elle vaut pour le type de cas mesuré. Refais-la après un changement de modèle |
| 4D | Répartir (Delegation), décrire (Description), juger le résultat (Discernment), en répondre (Diligence) |

**Le réflexe** : lis l'énoncé en soulignant les verbes. « Envoyer, payer, supprimer, signer » appellent une limite imposée par le code, ou une personne. « Lire, trier, résumer, rédiger » vont en général à Claude.
