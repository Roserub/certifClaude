# L'examen en clair

Deux examens séparés, même format. Voici ce qui est officiel, ce qui a changé en décembre 2026 et comment gérer tes deux heures.

## Les deux examens

| | CCAR-P, Architect Professional | CCDV-P, Developer Professional |
|---|---|---|
| Question centrale | **Quoi construire**, avec quels compromis | **Comment le faire tourner** à grande échelle |
| Public visé | Architectes, tech leads, 3 ans et plus en architecture | Ingénieurs seniors, SRE, plateforme, avec un agent déjà en production |
| Guide | Version 1.1, en vigueur depuis le 7 décembre 2026 | Version 1.0, novembre 2026 |
| Domaines | 7 | 8 |
| Domaine le plus lourd | Integration, 21 % | Production Integration, 20 % |

Le reste est commun aux deux :

| Règle | Valeur |
|---|---|
| Questions | 70, dont 60 notées et 10 non notées, que rien ne signale |
| Durée | 120 minutes, soit environ 1 minute 40 par question |
| Forme | Scénarios à choix unique ou multiple ; l'énoncé dit combien de réponses cocher |
| Seuil | 720 sur une échelle de 100 à 1 000 |
| Prix | 175 dollars |
| Surveillance | Pearson VUE, en ligne ou en centre |
| Prérequis | Aucun obligatoire ; le niveau Foundations est recommandé et supposé connu |
| Validité | 12 mois, renouvellement gratuit et non surveillé si tu le fais à temps |
| Échec | Nouvel essai après 14, 30 puis 90 jours, 4 passages au plus sur 12 mois glissants |
| Report ou annulation | En ligne : jusqu'à 1 heure avant. En centre : jusqu'à 48 heures avant |

::: trap Beaucoup de sites décrivent l'ancien examen Architecte
Avant le 7 décembre 2026, l'examen avait 63 questions et la communication pesait 14 %. Elle ne pèse plus que 7 %, au profit de l'intégration, de l'évaluation et de la gouvernance. Si une ressource parle de 63 questions, ses poids sont périmés.
:::

Les guides ne disent pas s'il existe une pénalité pour une mauvaise réponse, ni si une réponse multiple incomplète rapporte des points. Réponds à tout, et ne compte pas sur des points partiels.

## Lequel passer en premier

Le programme se recouvre largement : évaluation, coût, contexte, retrieval, sécurité et fiabilité sont dans les deux. Avec un profil plateforme ou SRE, commence par **Developer Professional** : l'observabilité, les incidents, les files et les déploiements progressifs te sont déjà familiers. Tu passes ensuite Architect Professional en ajoutant la délégation, les surfaces de déploiement, la conformité, les ADR et les SLA.

Avec un profil conseil ou avant-vente, fais l'inverse.

## Lire une question

Les exemples publiés dans les guides suivent la même logique. Un scénario donne un symptôme et une contrainte, puis quatre actions raisonnables. Une seule traite la cause sous cette contrainte.

```flow
title: La méthode en quatre temps, environ 100 secondes
dir: TB
node a "1. Lis la dernière phrase\nque demande-t-on exactement ?" plain
node b "2. Souligne la contrainte limitante\nrésidence, coût, latence, irréversible" human
node c "3. Nomme la cause\navant de lire les options" claude
node d "4. Élimine\nsymptôme, trop tard, simple consigne" danger
node e "Il en reste une\nréponds" ok
node f "Il en reste deux\nprends la plus proche de la cause, marque" data
a -> b
b -> c
c -> d
d -> e
d -> f
```

### Les réflexes qui tranchent

| Si l'énoncé montre | Cherche une réponse qui | Méfie-toi de celle qui |
|---|---|---|
| Une fuite, une injection, un abus | impose une limite **hors du modèle** | renforce le prompt ou journalise |
| Un outil dangereux inutile au rôle | le **retire** | ajoute une confirmation |
| Des échecs de natures différentes | les **distingue** avant d'agir | relance tout de la même façon |
| Une action exécutée deux fois | ajoute une **clé d'idempotence** | allonge le timeout |
| Un juge automatique douteux | le **calibre** sur des labels humains | prend un modèle plus gros |
| Des validations humaines partout | garde le gate sur l'**irréversible** | supprime tout contrôle |
| Une contrainte de résidence | choisit la **surface** en premier | propose le zero data retention |
| Un coût ou une latence en hausse | **mesure** où ça se concentre | change de modèle d'emblée |

### Les mots qui comptent

- **FIRST**, **most directly**, **best** : plusieurs options sont utiles, une seule vient avant les autres.
- **while preserving**, **without degrading** : une option qui casse l'usage légitime est fausse, même si elle est plus sûre.
- **already**, « the team has already added… » : ce contrôle existe et ne suffit pas. La réponse est ailleurs.
- **most likely** : on te demande un diagnostic, pas un correctif.

## Gérer deux heures

1. **Premier passage, 75 minutes.** Réponds à tout. Au-delà de deux minutes sur une question, choisis, marque et avance.
2. **Deuxième passage, 30 minutes.** Reprends seulement les questions marquées.
3. **Fin, 15 minutes.** Vérifie le nombre de réponses cochées sur les questions multiples. Ne change une réponse que si tu as trouvé un fait que tu avais manqué.

## Le jour J

- Pièce d'identité officielle en cours de validité, avec exactement le même nom que sur ton inscription.
- En ligne : bureau vide, un seul écran, pas de montre connectée, de casque ni de lunettes connectées. Fais le test système la veille.
- L'accord de confidentialité s'affiche avant la première question. Le refuser met fin à la session sans remboursement.
- Tu reçois un résultat réussi ou échoué, un score, et un pourcentage par domaine.

L'inscription se fait depuis l'Anthropic Partner Academy, qui renvoie vers Pearson VUE. Les conditions d'accès peuvent évoluer : vérifie-les avant de réserver.

Sources : [guide CCAR-P](https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946420/Claude_Certified_Architect_-_Professional_Exam_Guide_Updated_Dec_7.pdf), [guide CCDV-P](https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794947325/Claude_Certified_Developer-Professional_Exam_Guide.pdf).
