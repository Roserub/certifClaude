---
id: delegation
title: "Déléguer : Claude, l'humain ou les deux"
summary: Découper un métier en étapes, donner chacune au bon acteur, et élargir l'autonomie de Claude avec des preuves.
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

- On ne délègue pas un métier à Claude. On délègue des **étapes**, une par une.
- Cinq critères décident : **réversibilité, enjeu, responsabilité, vérifiabilité, fréquence**.
- Trois répartitions sont possibles : Claude seul, Claude et l'humain ensemble, l'humain seul. Un calcul exact ou une règle fixe revient à un quatrième acteur, **ton code**.
- La tâche se délègue, la responsabilité reste à une personne nommée.
- L'autonomie s'élargit par paliers, type de cas par type de cas, sur des mesures. Elle se retire de la même façon.

## Pourquoi raisonner par étape

Prends un remboursement client. Dit comme ça, c'est une seule tâche, et la question « Claude peut-il s'en charger ? » n'a pas de bonne réponse. Regarde ce qu'il y a dedans :

1. lire la demande et retrouver la commande ;
2. vérifier que le délai de retour est respecté ;
3. juger si la photo montre bien un produit abîmé ;
4. décider d'un geste commercial hors règle ;
5. virer l'argent ;
6. écrire au client.

Lire et écrire sont des forces de Claude, et une erreur s'y corrige facilement. Le délai est une soustraction de dates : ton code la fait sans jamais se tromper. Juger la photo demande de l'interprétation, donc Claude, avec un doute possible. Le geste hors règle engage la politique commerciale. Le virement sort de l'argent et ne revient pas tout seul.

Six étapes, quatre réponses différentes. Une équipe qui répond « Claude » pour l'ensemble prend un risque inutile sur le virement. Une équipe qui répond « humain » perd tout le gain sur la lecture et la rédaction.

::: key
La bonne unité de décision est l'étape. Si une étape mélange un jugement et une action irréversible, coupe-la en deux avant de décider.
:::

## Les cinq critères

| Critère | La question à poser | Pousse vers Claude seul | Pousse vers l'humain |
|---|---|---|---|
| Réversibilité | Peut-on annuler, à quel prix, dans quel délai ? | Brouillon, label posé sur un ticket, branche Git | Virement, e-mail envoyé, suppression, résiliation |
| Enjeu | Que coûte une erreur, et à qui ? | Quelques minutes perdues | Santé, droits, emploi, sommes importantes, réputation |
| Responsabilité | Qui répond de la décision devant un juge, un client, un régulateur ? | Personne d'extérieur n'est affecté | Une loi ou un contrat exige une personne nommée |
| Vérifiabilité | Peut-on savoir vite et pour peu cher si c'est juste ? | Tests, schéma, rapprochement comptable | Seul un expert peut juger, et longtemps après |
| Fréquence | Combien de fois par jour, avec quelle régularité ? | Fort volume, cas semblables | Cas rare, unique, sans historique |

Trois de ces critères méritent une précision, car l'examen joue dessus.

**La réversibilité est une propriété de ton système.** Tu peux souvent la fabriquer. Un e-mail retardé de dix minutes dans une file s'annule. Une suppression qui passe par une corbeille de trente jours aussi. Un déploiement en canary se retire. Rendre l'action réversible coûte souvent moins cher que d'ajouter une validation humaine pour toujours.

**La responsabilité ne suit pas la tâche.** Claude peut rédiger l'avis, comparer les pièces, recommander. La personne qui signe répond du résultat. Pour qu'elle en réponde vraiment, il lui faut quatre choses : l'information, la compétence, le temps, et le pouvoir de dire non. Sans elles, tu as un tampon, pas un contrôle.

**La fréquence joue dans les deux sens.** Un gros volume rentabilise la mise en place et fournit des données pour mesurer la qualité. Il rend aussi la revue intégrale impossible. Un cas qui arrive deux fois par an ne justifie pas un agent, et tu n'auras jamais assez d'exemples pour prouver qu'il marche.

```matrix
title: L'enjeu et la réversibilité donnent la première réponse
caption: La responsabilité et la vérifiabilité peuvent encore la déplacer vers l'humain.
x "Réversibilité" "facile à annuler" "impossible à annuler"
y "Enjeu" "faible" "fort"
tl "Claude agit, l'humain contrôle" "revue après coup, rollback prêt" claude
tr "L'humain décide" "Claude prépare le dossier et les arguments" human
bl "Claude seul" "contrôle par échantillon" ok
br "Claude agit dans des bornes" "plafond, cas autorisés, clé d'idempotence" code
```

::: trap Le score de confiance de Claude comme critère de délégation
« Claude agit seul quand il se dit sûr à plus de 90 %. » Une confiance déclarée par le modèle n'est pas une probabilité calibrée. Tant que tu ne l'as pas comparée à des cas étiquetés, elle ne dit rien du taux d'erreur réel. Décide plutôt d'après des faits que ton code vérifie : montant, type de dossier, pièce manquante, client protégé.
:::

## Ce que « les deux » veut dire

La répartition mixte a plusieurs formes, et elles ne se valent pas.

| Forme | Exemple | Convient quand | Limite |
|---|---|---|---|
| Claude propose, l'humain décide | Projet de réponse à un litige | L'enjeu est fort, vérifier va plus vite que faire | Le relecteur se fatigue et approuve tout |
| Claude agit, l'humain traite les exceptions | Classement de factures, doutes renvoyés | Le volume est fort, les exceptions se détectent en code | Une erreur sûre d'elle ne remonte pas |
| L'humain fait, Claude relit | Relecture d'un contrat avant signature | La compétence humaine est requise, l'oubli est le vrai risque | Coût ajouté, pas de temps gagné |
| Claude agit, l'humain échantillonne | 5 % des dossiers clos relus | L'action est réversible, le taux d'erreur est connu | On découvre l'erreur après coup |

La première forme paraît la plus sûre. Elle ne l'est que si la revue tient la charge. Fais toujours le calcul : 2 000 dossiers par jour à 3 minutes de relecture font 100 heures, donc plus de treize personnes à temps plein.

```stack
title: Une validation ne protège que si l'équipe a le temps de la faire
caption: 2 000 dossiers par jour, 3 minutes de relecture chacun, une équipe de trois.
row "Il faudrait 100 heures : 3 minutes par dossier"
seg "lire, comparer, décider" 100 human "plus de treize personnes"
row "L'équipe a 22 heures : 40 secondes par dossier"
seg "22 h" 22 human
seg "78 heures qui manquent" 78 danger "chaque validation devient un clic"
```

Avec trois personnes, chaque dossier reçoit 40 secondes et la validation devient un clic. C'est l'effet qu'on appelle **automation bias** : on fait confiance à la machine parce qu'on n'a pas les moyens de vérifier.

Une vérification a donc un prix, et la délégation rapporte seulement si ce prix reste sous le temps économisé :

> gain = temps humain sans Claude − temps de relecture − coût des erreurs restantes

Quand la relecture coûte autant que le travail, regarde à quoi elle passe avant de toucher au modèle. Un juriste relit une synthèse de contrat en vingt minutes, dont quinze à retrouver chaque clause citée. Le remède est un lien de chaque affirmation vers la clause qui la justifie. Un modèle un peu plus exact ne raccourcit presque pas cette relecture, car il faut toujours tout vérifier.

## Découper un processus, pas à pas

Voici la méthode sur un exemple d'assurance : traiter une déclaration de dégât des eaux.

1. **Écris les étapes réelles**, avec leurs entrées, leurs sorties et ce qu'elles modifient. Observe le travail, la procédure écrite oublie souvent des étapes.
2. **Sépare juger et agir.** « Décider du montant et payer » devient deux étapes.
3. **Retire ce qui est déterministe.** Un plafond, une date, un calcul de franchise vont dans le code.
4. **Applique les cinq critères** à chaque étape restante.
5. **Définis la passation** (handoff) : ce que reçoit l'humain, sous quel délai, et ce qui se passe s'il ne répond pas.
6. **Nomme un responsable** par étape, y compris pour celles que Claude fait seul.

```flow
title: Huit étapes, et une seule qui attend une personne
caption: L'humain apparaît là où la décision est défavorable, coûteuse ou suspecte. Le reste avance sans lui.
dir: TB
node a "Lire la déclaration\nextraire les faits et les pièces" claude
node b "Vérifier la garantie\ncontrat, dates, franchise" code
node c "Demander les pièces manquantes" claude
node d "Estimer le montant\navec les justificatifs" claude
node e "Router\nmontant, exclusion, soupçon" code
node f "Payer sous le plafond\nclé d'idempotence" code
node g "Gestionnaire\ndécide et signe" human
node h "Rédiger la lettre" claude
a -> b
b --> c "pièce absente"
c --> a "pièce reçue"
b -> d "garantie valide"
d -> e
e -> f "petit montant, cas standard"
e -> g "refus ou gros montant"
f -> h
g -> h
```

| Étape | Acteur | Critère qui a décidé |
|---|---|---|
| Lire et extraire | Claude seul | Réversible, vérifiable contre le document |
| Vérifier la garantie | Code | Règle exacte, aucune interprétation |
| Demander une pièce | Claude seul | Enjeu faible, une demande de trop se rattrape |
| Estimer | Claude propose | Vérifiable, mais une erreur coûte |
| Payer un petit montant | Code, sous plafond | Irréversible, donc borné et rejouable sans doublon |
| Refuser une indemnisation | Gestionnaire | Responsabilité et enjeu pour l'assuré |
| Rédiger la lettre | Claude seul, relu si refus | Réversible tant que rien n'est parti |

Le contrôle qui protège l'argent est le plafond appliqué par le code. Une phrase du prompt qui dit « ne dépasse jamais 1 500 € » décrit une intention. L'outil de paiement qui refuse 1 501 € impose la règle. C'est la même différence qu'entre un wiki et un admission controller.

## Les paliers d'autonomie

Entre « Claude propose » et « Claude fait seul », il y a des paliers. Traite-les comme un déploiement progressif : chaque palier est un canary dont tu connais les critères de passage et de rollback.

```flow
title: On monte sur une preuve, on redescend sur un changement
caption: Les flèches pleines portent la mesure exigée. La flèche pointillée s'applique dès que l'événement se produit.
dir: TB
node p0 "0. Shadow mode\npersonne n'utilise la réponse" plain
node p1 "1. Prépare\nl'humain corrige et exécute" human
node p2 "2. Agit sur accord\nl'humain approuve chaque action" human
node p3 "3. Agit dans des bornes\nl'humain relit un échantillon" claude
node p4 "4. Agit sous alerte\nl'humain audite" claude
p0 -> p1 "accord avec l'humain"
p1 -> p2 "corrections rares, stables"
p2 -> p3 "refus rares, sans gravité"
p3 -> p4 "taux d'erreur sous le seuil"
p3 --> p1 "incident, nouveau modèle"
```

| Palier | Ce que fait Claude | Ce que fait l'humain |
|---|---|---|
| 0. **Shadow mode** | Produit une décision que personne n'utilise | Travaille comme avant, on compare |
| 1. **Prépare** | Rédige | Corrige, puis fait l'action |
| 2. **Agit sur accord** | Exécute après une approbation | Approuve chaque action |
| 3. **Agit dans des bornes** | Exécute seul les cas autorisés | Relit un échantillon et les exceptions |
| 4. **Agit sous alerte** | Exécute seul plus de types de cas | Répond aux alertes, audite à dates fixes |

### Combien de cas faut-il pour monter

« Aucune erreur sur 50 dossiers » rassure à tort. Quand tu n'observes aucune erreur sur `n` cas, le vrai taux peut encore atteindre environ `3/n` avec 95 % de confiance. C'est la **règle de trois**.

| Cas observés sans erreur | Taux d'erreur encore possible |
|---|---|
| 50 | jusqu'à 6 % |
| 300 | jusqu'à 1 % |
| 3 000 | jusqu'à 0,1 % |

Si une erreur coûte 5 000 €, passer au palier 3 avec 50 dossiers propres revient à accepter jusqu'à 300 € de perte attendue par dossier. Le nombre de cas à exiger dépend donc de l'enjeu. Et la preuve vaut pour le **segment mesuré** : mille remboursements standards ne disent rien des remboursements de clients professionnels.

### Ce qui fait redescendre

Écris les conditions de retour avant de monter : taux de corrections au-dessus du seuil, nouveau type de dossier, incident, changement de modèle ou de prompt. Un changement de modèle remet la preuve à zéro sur les cas sensibles, parce que tu avais mesuré l'ancien système.

### Où ça se règle dans les outils Claude

L'autonomie se règle **par action**, pas pour l'agent entier. Avec les Managed Agents, chaque outil reçoit une politique : `always_allow` exécute sans demander, `always_ask` met la session en pause jusqu'à ta réponse, et `auto` laisse le serveur évaluer chaque appel, puis l'exécuter, le refuser ou te le soumettre. Le mode `auto` n'est pas un contrôle humain : un appel jugé sûr part avant que quiconque l'ait vu. Pour une action qu'une personne doit voir, choisis `always_ask`. Écris ce choix toi-même : sur l'API Claude, les outils intégrés et les outils custom partent par défaut en `always_allow`, et les outils MCP en `always_ask`. Claude Code et l'Agent SDK offrent des permission modes et des règles par outil, vus dans [les bases de Claude Code](#/m/claude-code-bases). Le placement précis des validations est traité dans [le module HITL](#/m/hitl).

## Choisir la répartition qui rapporte le plus

Plusieurs répartitions passent les critères de risque. Il faut alors comparer leur **valeur**, avec un même calcul : coût du travail, coût du modèle, coût des erreurs.

::: example Quatre répartitions pour 10 000 dossiers par mois
Hypothèses mesurées : une heure de travail coûte 40 €, une erreur coûte 150 €, Claude coûte 0,30 € par dossier.

| Répartition | Travail humain | Erreurs | Coût par dossier |
|---|---|---|---|
| Humain seul, 12 min, 2 % d'erreurs | 8,00 € | 3,00 € | **11,00 €** |
| Claude seul, 5 % d'erreurs | 0 € | 7,50 € | **7,80 €** |
| Claude propose, humain relit tout en 4 min, 1,5 % | 2,67 € | 2,25 € | **5,22 €** |
| Claude seul sur 70 % de cas standards (1 %), relecture des 30 % complexes (2,5 %) | 0,80 € | 2,18 € | **3,28 €** |

La dernière ligne demande 200 heures de relecture par mois, contre 667 pour la relecture intégrale.
:::

```stack
title: L'attention humaine rapporte le plus quand elle vise les cas complexes
caption: Coût par dossier. La tranche fine de gauche est Claude, à 0,30 €. Le pointillé est l'économie face à l'humain seul.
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

Ce résultat tient à une condition : le tri entre standard et complexe doit être fiable, et le taux de 1 % doit être mesuré. Si tu n'as pas ces chiffres, la bonne décision est de commencer au palier 1 et de les produire. Le calcul complet de la valeur, avec plafond et SLA, est dans [le module sur l'architecture par la valeur](#/m/architecture-valeur).

## Le cadre AI Fluency en bref

Anthropic enseigne un cadre de quatre compétences, les **4D**. Il aide à vérifier qu'une délégation est complète.

| Compétence | Composantes nommées dans le cours | Question d'architecte |
|---|---|---|
| **Delegation** | Problem Awareness, Platform Awareness, Task Delegation | Quel est le problème, que sait faire l'outil, qui fait quoi ? |
| **Description** | Product, Process, Performance Description | Ai-je décrit le résultat, la méthode et le comportement attendus ? |
| **Discernment** | Évaluer les sorties, le processus et le comportement | Comment saurai-je que c'est faux ? |
| **Diligence** | Creation, Transparency, Deployment Diligence | Qui répond de l'usage, et qui sait que l'IA intervient ? |

Description et Discernment forment une boucle : tu décris, tu évalues, tu précises. Diligence couvre l'ensemble, avant et après la mise en service.

::: case Les alertes de fraude validées d'un clic
**Situation.** Une banque traite 4 000 alertes par jour, à 6 minutes d'analyste chacune. Claude propose « clore » ou « escalader », et un analyste valide chaque clôture. Au bout d'un mois, le temps médian de validation est de 8 secondes et 99,8 % des propositions sont approuvées. Un audit trouve des clôtures erronées que personne n'a vues. La réglementation impose qu'une personne habilitée signe les déclarations à l'autorité.

**Ce qu'on élimine.** Demander aux analystes d'être plus attentifs ne change rien : 4 000 relectures sérieuses prendraient 400 heures par jour. Ajouter un second valideur double une étape déjà vide. Laisser Claude tout clore ignore l'obligation de signature.

**Ce qu'on observe.** Trois actions de nature différente sont mélangées. Une clôture peut être rouverte pendant 30 jours. Bloquer un compte gêne tout de suite un client. Déclarer un soupçon engage une personne nommée.

**Décision.** Le code sépare 2 600 alertes simples des 1 400 autres. Claude clôt les premières seul, et 5 % sont relues pour de bon (13 heures). Pour les autres, il prépare un dossier que l'analyste tranche en 3 minutes (70 heures). Le blocage et la déclaration restent humains, avec une signature nominative.

**Ce qu'on n'a pas fait.** On n'a pas retiré l'humain partout parce que la validation était inutile. On l'a retiré là où l'action se rouvre et se mesure, et renforcé là où la responsabilité l'exige.
:::

```flow
title: 83 heures de relecture utile remplacent 400 heures impossibles à fournir
caption: Les alertes de fraude après la décision. L'humain garde l'échantillon, le jugement et la signature.
dir: TB
node a "4 000 alertes par jour" plain
node r "Règle en code\nmontant, historique, type" code
node s "Claude clôt\n2 600 alertes simples" claude
node p "Claude prépare\n1 400 dossiers" claude
node e "Échantillon relu\n5 %, 13 h par jour" human
node t "L'analyste tranche\n3 min chacun, 70 h par jour" human
node d "Bloquer, déclarer\nsignature nominative" human
a -> r
r -> s "simple"
r -> p "à juger"
s -> e
p -> t
t -> d "soupçon"
```

## Pièges d'examen

- **« Ajouter une validation humaine sur chaque action »** semble prudent. Si l'énoncé donne un gros volume ou un délai court, c'est la mauvaise réponse. Réserve l'humain à l'irréversible et à l'engageant.
- **« Claude est assez précis, donc il décide seul »** confond qualité et responsabilité. Quand une loi ou un contrat exige une personne, 99 % de précision n'y change rien.
- **« Écrire dans le prompt que Claude doit demander avant de payer »** est plus faible qu'un outil qui refuse sans approbation.
- **« Donner le calcul à Claude parce qu'il fait déjà le reste »** : une règle exacte va dans le code, moins cher et toujours juste.
- **« Le pilote n'a fait aucune erreur, on généralise »** : regarde combien de cas, et surtout lesquels.
- Une option qui **rend l'action réversible** (brouillon, file d'attente, corbeille, canary) bat souvent une option qui ajoute un contrôle.

## Fiche de révision

| À savoir | Règle |
|---|---|
| Unité de décision | L'étape. Séparer juger et agir |
| Cinq critères | Réversibilité, enjeu, responsabilité, vérifiabilité, fréquence |
| Acteurs | Claude seul, les deux, l'humain seul, et le code pour l'exact |
| Irréversible et enjeu fort | L'humain décide, Claude prépare |
| Irréversible et enjeu faible | Claude agit sous un plafond imposé par le code |
| Réversible et enjeu fort | Claude agit, contrôle après coup, rollback prêt |
| Réversible et enjeu faible | Claude seul, échantillon |
| Validation utile | Information, compétence, temps, pouvoir de dire non |
| Signe d'un tampon | Quelques secondes par validation, presque 100 % d'accords |
| Paliers | Shadow mode, prépare, agit sur accord, agit dans des bornes, agit sous alerte |
| Règle de trois | Zéro erreur sur `n` cas : le taux peut atteindre `3/n` |
| Relecture trop chère | Rendre chaque affirmation vérifiable en un clic, avant de changer de modèle |
| Preuve | Par segment, et à refaire après un changement de modèle |
| 4D | Delegation, Description, Discernment, Diligence |

**Le réflexe** : lis l'énoncé en soulignant les verbes. « Envoyer, payer, supprimer, signer » appellent une borne ou une personne. « Lire, trier, résumer, rédiger » vont à Claude.
