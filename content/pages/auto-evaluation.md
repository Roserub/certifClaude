# Auto-évaluation du site

Ce site a été écrit et relu par Claude. Voici sur quels critères il se note, ce que la relecture a corrigé, et ce qui reste fragile.

## Les critères, choisis avant de relire

| Critère | La question posée | Note visée |
|---|---|---|
| **Suffisance** | Peut-on répondre à une question d'examen avec ce seul site ? | 9 |
| **Exactitude** | Chaque fait vient-il d'une source ouverte et datée ? | 9 |
| **Visuel** | Chaque mécanisme a-t-il un schéma qui apporte plus que le texte ? | 9 |
| **Termes** | Un seul mot par notion, le même partout, expliqué à la première apparition ? | 9 |
| **Entraînement** | Les questions demandent-elles un raisonnement, sans indice de forme ? | 9 |
| **Usage** | Tout marche-t-il sur ordinateur, sur téléphone et au clavier ? | 9 |

## Ce que la première relecture a trouvé

Dix relecteurs ont repris les 48 modules sans avoir participé à leur écriture. Chacun a noté avant de corriger, puis après.

| Critère | Avant | Après | Principale correction |
|---|---|---|---|
| Suffisance | 8,1 | 9,0 | Mécanismes ajoutés, comme la réouverture progressive d'un circuit breaker |
| Exactitude | 7,6 | 8,6 | Calculs refaits par script, affirmations sans source coupées |
| Visuel | 6,0 | 8,9 | 331 schémas et une scène animée par module, tous regardés à l'écran |
| Termes | 6,8 | 9,0 | Un vocabulaire unique, contrôlé à chaque construction du site |
| Entraînement | 7,6 | 8,6 | Questions qui se devinaient à la longueur des réponses, réécrites |

## Le test du lecteur : le cours suffit-il ?

Quatre lecteurs ont ensuite passé chacun un examen blanc entier, avec ce cours pour seule source. Pour chaque question, ils ont noté si la réponse y était enseignée, seulement déductible, ou absente.

| Examen blanc | Score | Notion enseignée | Déductible | Absente |
|---|---|---|---|---|
| Architecte 1 | 70 / 70 | 55 | 13 | 2 |
| Architecte 2 | 70 / 70 | 56 | 13 | 1 |
| Développeur 1 | 70 / 70 | 61 | 8 | 1 |
| Développeur 2 | 70 / 70 | 56 | 13 | 1 |

Le score ne dit rien de la difficulté pour toi : les lecteurs sont des modèles Claude. Il prouve seulement que chaque question a une réponse défendable, et une seule. Ce qui compte ici, ce sont les notions absentes.

Les cinq notions absentes ont donc été écrites : les délais qui incluent des humains, l'unité que le métier accepte d'un bloc, l'annulation d'une suite d'actions chez plusieurs services, l'entretien de la mémoire d'un agent et le choix de la panne à réparer en premier. Les notions seulement déductibles ont reçu une quarantaine de passages, avec quinze questions et quinze flashcards. Ce second état n'a pas été mesuré à nouveau.

::: trap Ces notes ne prouvent pas que tu réussiras
Elles viennent de relecteurs qui sont eux aussi des modèles Claude, et qui ont corrigé leur propre copie. Le vrai juge reste ton résultat aux examens blancs, puis à l'examen.
:::

## Ce qui reste fragile

- **Les examens blancs ne sont pas calibrés.** Aucun humain ne les a passés avant toi. Leur niveau vise celui des exemples publiés dans les guides officiels, sans garantie.
- **Le produit bouge vite.** Modèles, prix, fonctions en bêta et tableaux de disponibilité datent du 26 décembre 2026. Les questions donnent ces faits dans l'énoncé quand elles en ont besoin.
- **Certaines règles de l'examen ne sont pas publiques** : points partiels, pénalité, calcul exact du score. Le site le dit au lieu de deviner.
- **Lire ne remplace pas pratiquer.** Les guides visent des gens qui ont déjà mis un système en production. Reproduis au moins une boucle d'agent, un eval et un canary.
