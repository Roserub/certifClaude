---
id: deux-examens
title: Les deux examens, mode d'emploi
summary: "Ce que demandent Architect Professional et Developer Professional, et comment ce site t'y prépare."
intro: "Avant d'apprendre, regarde où tu vas : les deux examens, puis les outils de la ville."
minutes: 8
horsExamen: true
objectives: []
sources:
  - title: CCAR-P Exam Guide, version 1.1 (PDF)
    url: https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946420/Claude_Certified_Architect_-_Professional_Exam_Guide_Updated_Dec_7.pdf
  - title: CCDV-P Exam Guide, version 1.0 (PDF)
    url: https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794947325/Claude_Certified_Developer-Professional_Exam_Guide.pdf
---

## En une minute

- Deux certifications : **Architect Professional** (CCAR-P) demande **quoi construire**, **Developer Professional** (CCDV-P) **comment le faire tourner**.
- Le même format pour les deux : **70 questions**, **120 minutes**, seuil de **720 sur 1 000**.
- Chaque examen est découpé en **domaines**, et chaque domaine a son **poids** dans la note.
- Une question raconte une situation : trouve la **contrainte**, puis l'action qui traite la **cause**.
- Ce site est une ville : tu **apprends**, tu réponds, des fenêtres s'allument, puis tu **te mets à l'épreuve**.

## Deux examens, deux métiers

Les deux portent sur des systèmes construits avec Claude, et ils se recouvrent beaucoup. La différence est dans la question qu'ils posent.

```flow
title: Un même système, deux questions différentes
caption: Évaluation, coût, contexte, retrieval, sécurité et fiabilité sont dans les deux.
dir: TB
node s "Un système\navec Claude" claude
node a "Architect, CCAR-P\nQuoi construire, avec quels compromis ?" data
node d "Developer, CCDV-P\nComment le faire tourner à grande échelle ?" code
s -> a
s -> d
```

**Architect Professional** vise les architectes et les tech leads : répartir le travail entre Claude et l'humain, choisir un pattern et une surface de déploiement, placer les guardrails, écrire un ADR, tenir un SLA. Le guide suggère trois ans d'architecture et six mois de pratique de Claude en production.

**Developer Professional** vise les ingénieurs qui ont déjà mis en production au moins un agent qui fait du tool use : multi-agents, durable execution, observabilité, incidents, coût, flottes d'agents de code.

Avec un profil plateforme ou SRE, commence par Developer Professional, puis complète pour l'Architect. Avec un profil conseil ou avant-vente, fais l'inverse.

## Le même format pour les deux

```stack
title: 70 questions à répondre en 120 minutes
caption: Le découpage du temps est un conseil du site, pas une règle de l'examen.
row "Les 70 questions"
seg "Notées" 60 claude "60"
seg "Non notées" 10 plain "10, que rien ne signale"
row "Les 120 minutes"
seg "Premier passage" 75 code "75 min"
seg "Questions marquées" 30 data "30 min"
seg "Vérification" 15 ok "15 min"
```

Les questions sont des scénarios, à une ou plusieurs réponses, et l'énoncé dit combien en cocher. L'examen est surveillé par Pearson VUE, en ligne ou en centre. Chaque passage coûte 175 dollars. Aucun prérequis n'est obligatoire : le niveau Foundations est recommandé et supposé connu. La certification vaut 12 mois, et son renouvellement est gratuit s'il est fait à temps.

En cas d'échec, tu attends 14 jours après le premier, 30 après le deuxième, 90 après le troisième, avec quatre passages au plus sur 12 mois glissants. Le résultat donne un score et un pourcentage par domaine.

::: trap Des sites décrivent encore l'ancien examen Architect
Avant le 7 décembre 2026, il comptait 63 questions, avec d'autres poids. Si une ressource parle de 63 questions, ne te fie pas à ses pourcentages.
:::

## Ce qui pèse dans la note

Le programme officiel de chaque examen est une liste de domaines. Leur poids dit quelle part des questions notées ils prennent.

```stack
title: Les poids officiels des domaines
caption: Les barres suivent les poids des deux guides.
row "Architect, 7 domaines"
seg "Intégration" 21 claude "21 %"
seg "Conception" 18 data "18 %"
seg "Évaluation" 17 code "17 %"
seg "Sécurité et gouvernance" 16 danger "16 %"
seg "Modèles, prompts, contexte" 13 human "13 %"
seg "Productivité des développeurs" 8 ok "8 %"
seg "Parties prenantes" 7 ext "7 %"
row "Developer, 8 domaines"
seg "Intégration et fiabilité" 20 claude "20 %"
seg "Architecture d'agents" 17 data "17 %"
seg "Observabilité" 12 code "12 %"
seg "Évaluation" 12 human "12 %"
seg "Sécurité" 11 danger "11 %"
seg "Diagnostic et incidents" 10 ok "10 %"
seg "Flottes d'agents" 10 ext "10 %"
seg "Coût et latence" 8 plain "8 %"
```

Sous les domaines, les guides listent 64 objectifs : 39 pour l'Architect, 25 pour le Developer. Le site les reformule en français et relie chacun à ses leçons, sur la page [Programme officiel](#/programme). Les numéros comme A3.5 ou D2.1 que tu verras sur les leçons sont les nôtres : ils désignent un objectif.

## Lire une question

Un énoncé donne un symptôme et une contrainte, puis plusieurs actions raisonnables. La bonne traite la cause sans casser la contrainte.

```flow
title: Quatre gestes, dans cet ordre
dir: TB
node a "1. La dernière phrase\nqu'est-ce qu'on demande ?" plain
node b "2. La contrainte\nrésidence, coût, latence, irréversible" human
node c "3. La cause\nnomme-la avant de lire les options" claude
node d "4. Élimine\nsymptôme, trop tard, simple consigne" danger
node e "Réponds\nou marque et avance" ok
a -> b
b -> c
c -> d
d -> e
```

Certains mots changent la réponse. **first** et **most directly** veulent une seule action, celle qui vient avant les autres. **while preserving** exclut une réponse qui casse l'usage normal. **already** dit qu'un contrôle existe et ne suffit pas. **most likely** demande un diagnostic, pas un correctif.

::: case L'outil qui efface trop
**Situation.** Un agent qui répond au support a un outil qui supprime des comptes. Un mail contenant un ordre caché le pousse à s'en servir. L'équipe a déjà ajouté une mise en garde dans le system prompt.

**Ce qui s'est passé.** Le texte du mail est entré dans le contexte, et le modèle l'a suivi. Une consigne de plus ne le garantit jamais.

**Décision.** Retirer l'outil si le rôle n'en a pas besoin. Sinon, faire contrôler la suppression par une règle hors du modèle ou par un humain.
:::

## La ville et les leçons

Chaque leçon a son bâtiment, et chacune de ses questions a sa fenêtre. Une réponse juste du premier coup l'allume. Une erreur l'éteint, et la question revient.

```flow
title: Apprendre, répondre, allumer
dir: TB
node b "Un bâtiment\nune leçon" data
node h "L'histoire et les parties\nune idée à la fois" claude
node q "Les questions\ncorrigées tout de suite" code
node f "Une fenêtre s'allume\nla ville passe au crépuscule" ok
b -> h
h -> q
q -> f
```

Dans une leçon : souvent une vidéo, une histoire animée qu'on fait avancer à la main, des parties numérotées avec un objet à toucher, des cartes à retourner, puis les questions. Après une erreur, un bouton « Revoir ce point dans la leçon » te ramène à la bonne partie.

Sur l'accueil, « Où tu en es » donne un pourcentage par examen. Il est calculé avec tes réponses et le poids officiel de chaque domaine. Juste en dessous : une question surprise, « Me venger » pour tes questions ratées, et une carte à tirer.

## Réviser sans oublier

Une notion comprise une fois s'efface vite. [Ma séance](#/seance) la fait revenir.

```flow
title: Ce que Ma séance met devant toi
dir: TB
node e "Tes erreurs\nd'abord" danger
node r "Ce qui risque de s'oublier\ndes réussites à revoir" human
node n "Un peu de neuf\ndes leçons commencées" claude
node s "12 questions\nLancer ma séance" ok
e -> r
r -> n
n -> s
```

La page a un bouton « Lancer ma séance » pour ces 12 questions. Dessous, « Ou un domaine précis » lance une série de 10, 20 ou 40 questions. Quatre raccourcis complètent : tes points faibles, tes erreurs, tout Architect, tout Developer. En bas, tes cinq objectifs les plus faibles renvoient à leur leçon.

Les [flashcards](#/flashcards) sont rangées par bâtiment. Une carte sue revient plus tard, une carte ratée plus vite. Les [fiches de révision](#/fiches), une par leçon, résument l'essentiel pour la veille.

## Te mettre à l'épreuve

Quatre [examens blancs](#/examens-blancs), deux par certification : 70 questions en 120 minutes, réparties comme les domaines officiels. Les énoncés sont en anglais, comme à l'examen, et les corrections en français.

```flow
title: Un examen blanc dit quoi revoir
dir: TB
node x "Examen blanc\n70 questions, 120 minutes" claude
node r "Résultat\npar domaine" data
node f "Les domaines faibles\nleurs leçons en lien" danger
node ok "Marge atteinte\ntu peux réserver" ok
x -> r
r -> f "sous 80 %"
r -> ok "au-dessus"
f --> x "on recommence"
```

Tu peux marquer une question, mettre en pause et reprendre plus tard. Les questions sont originales : aucune ne vient d'un examen réel.

Le seuil officiel, 720 sur 1 000, est une échelle calibrée : il ne veut pas dire 72 % de bonnes réponses. Le site conseille de viser au moins 80 % aux examens blancs, et aucun domaine sous 65 %, pour garder de la marge.

## Sous la main

Le bouton **Menu** mène à toutes les pages, et son filtre « Les deux, Architecte, Développeur » limite la ville à l'examen que tu prépares. La loupe cherche dans tout le cours (Ctrl + K). Un mot souligné en pointillé ouvre sa définition, et le [glossaire](#/glossaire) les rassemble.

Au clavier, les touches 1 à 9 répondent à la question affichée. Sur téléphone, une carte retournée se pousse à droite si tu la savais, à gauche sinon.

Le site s'installe sur le téléphone et se lit sans réseau. Ta progression reste dans ce navigateur : exporte-la depuis l'accueil pour la retrouver sur un autre appareil. La flèche en rond, en haut, va chercher la dernière version. À partir de la moitié de la ville allumée, une lune permet de garder la nuit.

## Fiche de révision

| | CCAR-P, Architect | CCDV-P, Developer |
|---|---|---|
| Question | Quoi construire | Comment le faire tourner |
| Domaines | 7, le plus lourd : Integration 21 % | 8, le plus lourd : Production Integration 20 % |
| Objectifs | 39 | 25 |

| Commun aux deux | Valeur |
|---|---|
| Questions | 70, dont 60 notées |
| Durée | 120 minutes |
| Seuil | 720 sur 1 000 |
| Prix | 175 dollars |
| Validité | 12 mois |
| Échec | 14, 30 puis 90 jours, 4 passages sur 12 mois |

**Lire une question** : la dernière phrase, la contrainte, la cause, puis éliminer.
