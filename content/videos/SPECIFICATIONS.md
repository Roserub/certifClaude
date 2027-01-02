# Spécifications d'un cours vidéo

Ce document s'adresse à l'agent qui écrit une vidéo. Il dit ce qu'elle doit raconter et comment. La fabrication technique (format du scénario, voix, contrôles) est dans le `README.md`, section « Ajouter une leçon en vidéo ».

**Ne prends pas les scénarios existants comme modèle d'écriture.** Ils récitent la leçon au lieu de l'expliquer, c'est ce qu'on veut corriger.

## 1. À quoi sert la vidéo

Le site prépare aux certifications Claude avec beaucoup de petites leçons. Chacune a déjà un texte complet, une fiche, des questions et des flashcards. La vidéo n'a donc pas à tout définir : **elle fait comprendre**, le reste sert à réviser.

Le spectateur est intelligent, mais il découvre le sujet. À la fin, il doit pouvoir :

- raconter l'idée à un collègue avec ses propres mots ;
- reconnaître la situation dans une question d'examen ;
- dire pourquoi la mauvaise réponse est tentante, et pourquoi elle est fausse.

Si une vidéo peut être remplacée par la fiche sans rien perdre, elle est ratée.

## 2. La règle principale : une situation d'abord, le terme ensuite

On montre quelqu'un qui a un problème. On comprend le problème. Alors seulement, on donne le nom de la solution.

**À ne pas faire :**

> L'API est stateless : elle ne retient rien. À chaque tour, tu renvoies les outils, le system prompt et l'historique. Le coût d'entrée augmente comme le carré du nombre de tours.

Tout est exact, et on ne retient rien.

**À faire :**

> Virginie demande à l'assistant : « Où est ma commande 412 ? » Il répond très bien. Elle ajoute : « Et je peux changer l'adresse ? » Là, il demande : « Quelle commande ? »
>
> Il n'a pas de bug. Imagine un collègue très compétent, qui oublie tout dès que tu raccroches. Pour qu'il te suive, tu dois lui relire toute la conversation à chaque appel.
>
> L'API fait exactement ça : elle ne garde rien entre deux appels. On dit qu'elle est stateless.
>
> Et relire, ça se paie. Au deuxième message, tu relis une page. Au vingtième, tu en relis dix-neuf. Voilà pourquoi une longue conversation coûte bien plus cher que prévu.

**Le test du signe égal :** si tu peux résumer trois phrases de suite par « terme = définition », réécris le passage.

## 3. La construction d'une vidéo

Une vidéo répond à **une seule question**, formulée comme une vraie personne la poserait. Par exemple « Pourquoi mon assistant oublie-t-il tout ? », et non « Les caractéristiques de l'API Messages ».

1. **L'accroche (15 secondes).** Un problème arrive à quelqu'un. Pas de « Dans cette vidéo, nous allons voir », pas de plan annoncé.
2. **La mauvaise intuition.** Ce que presque tout le monde essaierait, et ce qui se passe alors. C'est souvent le piège de l'examen.
3. **L'explication.** L'idée centrale, avec une métaphore ou un exemple chiffré, puis son vrai nom.
4. **La même histoire, qui se complique.** Chaque notion suivante arrive parce que la solution précédente ne suffit plus. Si deux passages peuvent être échangés sans rien casser, il manque un lien entre eux.
5. **Le cas d'examen.** Une situation courte, un silence pour laisser réfléchir, puis la réponse et le raisonnement.
6. **La phrase à retenir.** Une seule, assez simple pour être répétée le lendemain.
7. **Pour aller plus loin.** Un encart d'une quinzaine de secondes : les leçons qui prolongent ce qu'on a croisé, trois au plus. C'est le seul endroit où l'on cite d'autres leçons (voir la section 5).
8. **La fin commune.** Les rideaux se ferment et une des répliques de Corentin s'écrit dessus (« Affine ton savoir », « Racle ton potentiel »…, dans `repliques.donnees.json`). La voix ne la dit pas, puis les boutons apparaissent. Dans une leçon sans Raclette Palace, rien ne s'écrit.

**Durée :** 3 à 7 minutes, soit environ 450 à 1 000 mots. Mieux vaut une minute de plus qu'une explication bâclée. Si une idée n'a pas la place d'être expliquée, ne la cite pas en vitesse : voir la section 5.

## 4. Rendre concret et humain

### Un fil rouge commun

Toutes les vidéos se passent dans la même entreprise fictive. Le spectateur connaît déjà le décor, et un rappel devient un souvenir (« la facture d'Albert ») au lieu d'une définition.

**Raclette Palace** est un hôtel 5 étoiles où le fromage est une affaire très sérieuse. La raclette se mange au restaurant, à volonté, de 19 h à 23 h : il n'y a pas d'appareil dans les chambres. L'entreprise, ses personnages et ses répliques ont été choisis par Corentin : on ne les change pas sans lui.

**L'hôtel a sa page**, `#/raclette-palace`, et son bâtiment tout à gauche de la ville, avant l'introduction (fonction `palace` de `src/app.js`). C'est la première étape, obligatoire : tant que sa question n'est pas réussie, chaque leçon affiche un renvoi vers l'hôtel (fonction `dabord`). Il ne compte pas dans la progression. Elle s'ouvre, dans un décor de hall (`AMBIANCES` de `src/app.js`, prévu pour d'autres leçons), sur une visite guidée en vidéo (`content/videos/raclette-palace.json`), dessinée avec le bloc `tableau` : décors, bonshommes et objets de `src/tableau.js`, animés par `src/tableau.css`. Sa façade, dessinée dans `src/batiments.js`, est la même dans la ville, sur la page et au début de la vidéo (`BATIMENTS.photo`). Elle reste éteinte tant qu'on n'a pas trouvé la réponse à la seule question de la page, qui allume tout d'un coup. Une vidéo ne présente donc plus l'hôtel : elle rappelle seulement le rôle d'un personnage en deux mots.

- **Virginie Fumée** dirige l'hôtel. Elle est obsédée par la satisfaction des clients et pose les questions que le spectateur n'ose pas poser.
- **Albert Ail des Ours** développe l'assistant. Il est persuadé que l'IA peut gérer tout l'hôtel, et ses erreurs sont celles de l'examen.
- **Léon AOP** répond de la sécurité. Paranoïaque, il traite la recette du fromage comme un secret d'État et demande « que se passe-t-il si ça tourne mal ? ».

| Pour l'histoire | Au Raclette Palace |
|---|---|
| Ce que fait l'assistant | Réserver les chambres, commander du fromage, répondre aux clients, gérer les remboursements |
| La règle précise | Raclette à volonté, mais seulement de 19 h à 23 h, au restaurant |
| Les documents | 3 000 recettes, fiches de fromages, procédures internes et réservations |
| Les données à protéger | Coordonnées bancaires, dossiers clients, allergies, recette secrète du fromage maison |
| Le moment de rush | La raclette party, le 13 décembre |
| La catastrophe | Une raclette illimitée à vie, livrée gratuitement, promise à chacun : 847 abonnements déjà confirmés |

Un ou deux personnages par vidéo suffisent. Ils ont un but, une contrainte et une réaction : « Albert reçoit une facture trois fois plus élevée que prévu » vaut mieux que « un utilisateur constate une hausse des coûts ». Si une leçon parle d'un autre secteur (santé, banque), l'entreprise peut avoir un client ou un partenaire dans ce secteur.

### Exemple, métaphore ou scénario ?

| Difficulté | Outil |
|---|---|
| L'idée est abstraite ou invisible | Une métaphore de la vie courante |
| L'idée est un calcul ou une quantité | Un exemple chiffré, avec de petits nombres |
| Il faut choisir entre deux options | Un scénario où l'on voit la conséquence de chaque choix |
| L'idée est un enchaînement | Une demande suivie du début à la fin |

### Règles pour les métaphores

- **Une seule métaphore centrale par vidéo**, tenue jusqu'au bout. En changer oblige à tout réapprendre.
- Elle vient d'un objet ou d'une situation que tout le monde connaît.
- **Elle explique le mécanisme**, elle ne fait pas que décorer. « Le cache, c'est comme un super-pouvoir » n'explique rien.
- On revient toujours au vrai fonctionnement et au vrai terme, car c'est lui qui tombe à l'examen.
- Si elle peut induire en erreur, on dit où elle s'arrête.

Quelques pistes, à remplacer si tu trouves mieux :

| Notion | Image | Là où elle s'arrête |
|---|---|---|
| Context window | Un bureau : plus il est encombré, plus il est dur d'y retrouver la bonne feuille | Claude ne range pas le bureau tout seul, c'est à l'application de le faire |
| Outils | Un chef en cuisine qui passe des commandes : il demande, un autre exécute | Rien ne se passe si ton code n'exécute pas la demande |
| RAG | Un examen à livre ouvert, avec quelqu'un qui choisit les pages | Si on lui donne la mauvaise page, la réponse est fausse mais convaincante |
| Injection de prompt | Un inconnu glisse un faux ordre du patron dans une pile de courrier | Claude peut résister, mais la vraie protection est de limiter ce qu'il a le droit de faire |
| Moindre privilège | Une carte d'hôtel : elle ouvre ta chambre, pas toutes les autres | Il faut aussi penser aux actions permises une fois dans la chambre |
| Retry avec backoff | Rappeler un standard occupé en attendant un peu plus à chaque fois | Inutile si le numéro est faux : une requête invalide reste invalide |
| Exécution durable | La sauvegarde d'un jeu vidéo : on repart du dernier point, pas du début | Un e-mail déjà envoyé ne se reprend pas : il faut éviter de l'envoyer deux fois |
| LLM-as-judge | Un correcteur à qui on fait d'abord noter des copies déjà notées | Il garde des biais, on doit le recontrôler |

## 5. Ne pas répéter : une notion, une leçon

**Chaque notion est expliquée à fond dans une seule leçon.** Partout ailleurs, on la rappelle en une phrase, et la leçon est citée à la fin.

Avant d'écrire, classe chaque notion de la leçon :

| Statut | Ce que fait la vidéo |
|---|---|
| **Elle appartient à cette leçon** | On l'explique avec une situation, une image et une conséquence |
| **Elle appartient à une autre leçon** | Un rappel d'une phrase, sans citer la leçon ; elle va dans l'encart final |
| **C'est un détail à consulter** (liste de codes, valeurs, noms de champs) | On joue un ou deux cas marquants dans l'histoire, le reste s'affiche brièvement et renvoie à la fiche |

Aucune notion n'est oubliée en silence : chacune a un de ces trois statuts. Pour les répartir, demande-toi dans quelle leçon une personne irait la chercher.

| Notion | Leçon qui l'explique |
|---|---|
| API sans mémoire, `stop_reason`, erreurs HTTP | `messages-api` |
| Boucle d'agent, appel d'outil | `tool-use` |
| Fonctionnement de MCP | `mcp-bases` |
| Workflow ou agent | `patterns` |
| Mise en cache | `prompt-caching` |
| Context window saturée, compaction, mémoire | `contexte-memoire` |
| Recherche documentaire | `rag` |
| Mise en production d'un serveur MCP | `mcp-production` |
| Changer un outil ou un prompt sans casser | `changements` |
| Écrire une décision | `adr` |
| Passer la main à une autre équipe | `handoff` |
| Droits des outils | `outils-moindre-privilege` |
| Retry, fallback, circuit breaker | `fiabilite` |
| Méthode d'évaluation | `evals` |
| Injection | `injection-menaces` |
| Validation humaine | `hitl` |

La liste complète, leçon par leçon, est dans [CARTE.md](CARTE.md), avec l'image réservée à chaque leçon et les trois suites à proposer à la fin. Consulte-la avant d'écrire. Pour la compléter : `carte.donnees.json`, puis `node tools/videos.mjs --carte`.

### Ne jamais couper l'histoire pour annoncer une leçon

Pendant le cours, on ne dit jamais « on le verra dans la leçon… » ni « on l'a vu dans… », et aucun titre de leçon ne s'affiche. Ces annonces sortent le spectateur de l'histoire.

Quand une notion est expliquée ailleurs, on la rappelle en une phrase, **assez claire pour continuer**, et l'histoire avance :

- À éviter : « Le prompt caching a été vu dans une autre leçon. »
- À éviter : quarante secondes pour réexpliquer le cache.
- À éviter : « Albert met le début du prompt en cache. Le réglage est dans la leçon Prompt caching. »
- Bien : « Albert met le début du prompt en cache, pour ne pas repayer plein tarif ce qui ne change pas. » Et l'histoire continue.

### L'encart « Pour aller plus loin »

Il vient une fois le cours terminé, après la phrase à retenir et avant les rideaux.

- Trois leçons au maximum, 15 secondes environ.
- Chacune est annoncée par un moment de l'histoire (« trouver la bonne feuille parmi trois mille »), pas par une définition.
- Le titre exact de la leçon s'affiche, avec un lien.
- Aucune notion nouvelle n'y apparaît.

La vidéo reste compréhensible pour quelqu'un qui n'a pas vu les autres. Ne dis donc jamais « comme tu le sais déjà ». On peut reprendre un personnage ou une image d'une autre leçon, mais pas refaire sa démonstration.

## 6. Écrire pour l'oreille

- Tutoie le spectateur et parle comme à un collègue, sans jouer un rôle ni forcer l'enthousiasme.
- Une idée par phrase. Varie les longueurs : une suite de phrases très courtes sonne comme une liste lue à voix haute.
- Relie les phrases avec « donc », « mais », « sauf que », « du coup ». Ce sont ces mots qui portent le raisonnement.
- Introduis un terme technique à la fois, après l'idée qu'il désigne. Garde le terme officiel, en anglais s'il est en anglais à l'examen.
- Préfère les nombres qu'on se représente : « deux euros par jour » plutôt que « 0,0021 euro par requête ».
- Laisse un vrai silence après une question ou une surprise.
- L'humour vient de la situation, jamais d'une blague ajoutée.

Relis tout à voix haute. Une phrase qui te fait buter ou que tu ne dirais jamais à quelqu'un est à réécrire.

## 7. Ce qu'on voit à l'écran

- **L'image montre ce qui se passe, la voix l'explique.** L'écran ne recopie pas la phrase prononcée.
- Montre l'histoire : le message reçu, la facture qui grimpe, le dossier vide, la conversation qui s'allonge.
- Une seule chose importante à la fois. Elle apparaît au moment où la voix en parle.
- En haut, chaque partie porte **la notion qu'elle explique** (`mot`) : « RAG », « Contexte », « Rate limit ». Jamais l'objet de l'histoire : « Feuille » ou « Archives » ne disent rien à qui relit la bande. Deux ou trois mots, 24 signes au plus. La première partie s'appelle « Le problème ». La bande défile d'une partie à l'autre, sans numéro.
- **Un terme important n'est jamais seulement dit : il s'écrit en grand**, au moment où la voix le donne (bloc `terme`). C'est encore plus vrai quand il conclut la démonstration : si toute la scène amène au RAG, le mot « RAG » doit rester à l'écran, avec quelques mots qui le relient à l'histoire. Avant ce moment, il n'apparaît pas, pour laisser deviner.
- **Un personnage peut dire lui-même sa phrase** : `[leon] Et s'il se trompe ?` dans `dit` (voir « Les voix » dans le `README.md`). Seulement si c'est plus drôle ou plus clair que dans la bouche du narrateur : aucun nombre à atteindre. Virginie est ferme et pressée, Albert trop sûr de lui, Léon méfiant et pince-sans-rire, Claude toujours poli, même quand il invente.
- **Un humain parle comme un adulte au travail**, à l'oral : « Attends, on a promis quoi, là ? », « J'ai pas confiance. », « Bah, j'ai pris le meilleur. » Pas d'exclamation de dessin animé (« Oh non ! », « C'est une catastrophe ! », « J'ai une idée ! »), pas de phrase écrite, presque jamais de point d'exclamation. Test : est-ce qu'un collègue dirait ça tel quel ? Claude, lui, peut rester trop poli.
- **Quand la voix parle d'une personne, on la voit.** Les personnages et la pièce de l'hôtel (bureau, cuisine, hall, coffre, salle de réunion, serveurs, restaurant) sont choisis tout seuls d'après le texte, par `tools/casting.mjs`. Quatre réglages corrigent ce choix : `qui` (les personnages du plan, dans l'ordre), `decor` (la pièce), `nomme` (dans un plan, donne un visage et une étiquette à un mot) et `sans` (en tête du scénario, un rôle à ne jamais montrer). Un métier nouveau s'ajoute à `ROLES` et `ETIQUETTES`. Regarde toujours les planches : « personne » ou « élevé » peuvent faire entrer quelqu'un qui n'a rien à faire là.
- **La vidéo se regarde d'un seul tenant.** Pas de pause, de question à cliquer, de points ni de note au milieu : les questions viennent après, sur la page.
- Garde le même objet à l'écran et transforme-le, plutôt que d'enchaîner des images sans rapport.
- Pas de grille de cartes « titre + définition ». Une liste n'est permise que pour récapituler ce qu'on vient de vivre, avec quatre éléments au plus.
- Montre du code seulement si une ligne précise change la compréhension, et mets cette ligne en valeur.

## 8. Rester exact

Simplifier, c'est retirer des détails, pas dire quelque chose de faux.

- Chaque fait, nombre et nom de paramètre vient de la leçon. S'il n'y est pas, vérifie-le dans la documentation officielle ou retire-le.
- Les nombres inventés pour l'histoire doivent être plausibles et présentés comme un exemple.
- Garde les nuances qui changent la bonne réponse : « en général », « sauf si », « par défaut ».
- Si la leçon et la documentation se contredisent, signale-le au lieu de choisir en silence.

## 9. Méthode de travail

1. Lis toute la leçon, avec ses pièges et ses questions.
2. Écris la question centrale et la phrase à retenir. Si tu n'y arrives pas, tu n'as pas encore trouvé le sujet.
3. Classe chaque notion : expliquée ici, citée dans l'encart final, ou à consulter.
4. Raconte l'histoire en cinq lignes, sans terme technique. Si elle n'a pas d'intérêt sous cette forme, change d'histoire.
5. Écris le texte parlé en entier, puis relis-le à voix haute.
6. Imagine les images à partir de l'histoire, jamais à partir des titres de la leçon.
7. Passe la liste de contrôle, corrige, puis seulement lance la fabrication.

À remettre avec le scénario : la question centrale, la phrase à retenir, la métaphore choisie et le classement des notions.

## 10. Liste de contrôle

Un seul « non » dans la première partie, et la vidéo est à réécrire.

**Obligatoire**

- [ ] La vidéo commence par un problème qui arrive à quelqu'un.
- [ ] Chaque notion propre à la leçon passe par une situation, un exemple ou une métaphore.
- [ ] Aucun passage n'échoue au test du signe égal.
- [ ] Les passages s'enchaînent par cause et conséquence.
- [ ] Aucune notion d'une autre leçon n'est réexpliquée en entier.
- [ ] Aucune autre leçon n'est citée avant l'encart « Pour aller plus loin ».
- [ ] Chaque notion de la leçon a un statut, aucune n'a disparu.
- [ ] Chaque terme important dit par la voix est aussi écrit à l'écran, surtout s'il est la conclusion d'une scène.
- [ ] Tous les faits sont vérifiés.

**Qualité**

- [ ] Une seule métaphore centrale, dont la limite est dite si elle peut tromper.
- [ ] La mauvaise intuition est montrée, avec sa conséquence.
- [ ] Le cas d'examen explique le raisonnement, pas seulement la réponse.
- [ ] Chaque personne dont parle la voix est à l'écran, avec la bonne étiquette.
- [ ] Trois leçons au plus dans l'encart « Pour aller plus loin ».
- [ ] L'écran montre l'action au lieu de recopier la voix.
- [ ] Quelqu'un qui ne connaît pas le sujet peut raconter l'idée après un seul visionnage.
