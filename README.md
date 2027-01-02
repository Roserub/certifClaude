# Claude City Certified

Cours complet en français pour préparer **Claude Certified Architect – Professional** (CCAR-P) et **Claude Certified Developer – Professional** (CCDV-P) : une intro et une vidéo sur les deux examens (hors examen), 52 modules, schémas, simulateurs, QCM corrigés, flashcards, fiches et huit examens blancs en anglais.

La page est `index.html` (1 Mo) ; ce qui est lourd (leçons avec leur décor et leur film, examens, cartes, glossaire, sons) est dans `donnees/` et n'arrive qu'au moment d'en avoir besoin. Aucune dépendance à l'exécution. GitHub Pages sert le tout depuis la racine de `main`.

Site indépendant, sans lien avec Anthropic. Les questions sont originales : aucune ne vient d'un examen réel.

Fait par Claude, pour Claude, avec Claude. Relu (vite fait) par [Corentin Ghyselinck](https://www.linkedin.com/in/corentin-ghyselinck).

**Tu reprends le projet ?** Lis [REPRISE.md](REPRISE.md) : ce qui n'est pas dans le dépôt (dont l'outil des voix), les tests et les décisions déjà prises.

## Réviser avec le site

- **Séance** (`#/seance`) : douze questions choisies. Les erreurs d'abord (la moitié au plus), puis les réponses justes arrivées à échéance (1, 3, 7, 16 puis 35 jours, sans jamais l'afficher), puis quelques neuves des leçons commencées. Dessous : un domaine précis, les points faibles, les erreurs, tout Architecte ou tout Développeur.
- **Vidéos** : la position est gardée par leçon (« Reprendre à 3:12 »). Les noms du bandeau se touchent pour changer de partie ; au clavier, Page préc. et Page suiv.
- **Clavier** : 1 à 9 répondent à la question à l'écran (Entrée valide un choix multiple) ; en ville, gauche, droite et Entrée ; sur une carte retournée, 1 et 2.
- **Téléphone** : sous la vidéo d'une leçon, trois volets (Questions, ouvert à l'arrivée, puis Détail et Cartes), un seul affiché à la fois ; le détail se lit partie par partie, comme sur PC. Une carte retournée se pousse à droite (acquis) ou à gauche (à revoir).
- **Détail d'une leçon** : la salle du film en fond et ses couleurs (`src/detail.js`, `src/detail.css`). Les scènes de la vidéo n'y sont pas recopiées : le détail doit montrer autre chose qu'elle. Une leçon peut redessiner ses schémas avec les objets de son film (`src/schemas/<id>.js`, pour l'instant « Supervision et SLO » seulement) : ses mots restent lus dans le schéma d'origine. Après avoir changé la salle d'un film, `node tools/salles.mjs` refait `content/salles.json`. Tout le cours d'une partie se lit sans rien déplier ; sur PC, il tient en deux colonnes du début à la fin : le schéma, le tableau ou l'exemple à gauche, le texte en face.
- **Glossaire** : un mot souligné en pointillé dans une leçon s'ouvre au toucher.
- **Recherche** (la loupe, ou Ctrl K) : d'abord la définition du glossaire, puis les leçons dont un titre répond, puis les passages du texte. Le mot entier passe avant un morceau de mot. Une définition choisie ouvre le glossaire sur ce terme.

## Modifier le cours

| Dossier | Contenu |
|---|---|
| `content/modules/` | Un fichier Markdown par module ; `videoSeule: true` (hors examen) : une vidéo et des questions, sans cours, schéma ni flashcards |
| `content/quiz/` | QCM et flashcards de chaque module |
| `content/chrono.json` | Mode « Flash » : les secondes de réflexion de chaque question, calcul compris. La page y ajoute le temps de lecture (4,5 mots par seconde, 4 en anglais) et 3 s quand il faut cocher deux réponses, entre 20 et 60 s. « Chrono Chill », dans le menu, ajoute 20 s. Une question sans entrée compte 9 s de réflexion |
| `content/en/` | Énoncés et réponses des QCM en anglais (menu « Langue des questions » ; les explications restent en français). Une question dont le français change reste en français tant que sa traduction n'est pas refaite : efface son champ `src`, corrige le texte, puis `node tools/anglais.mjs --signe <id>`. `node tools/anglais.mjs` les contrôle |
| `content/salles.json` | Les couleurs de la salle de chaque film, reprises par le détail de la leçon (écrit par `tools/salles.mjs`) |
| `content/scenes/` | Schéma animé de chaque module : enseignes, tubes, lumières et écran |
| `content/textes/` | Cartes, portes, indices, moqueries et bravos de chaque module ; `lien` et `voir` (objet à toucher de chaque partie) |
| `content/exams/` | Examens blancs |
| `content/chaines.json` | Chaînes à savoir par cœur (ordre des permissions, du cache, d'un flux…), affichées sous la correction des questions qui les citent |
| `content/pages/` | Page « L'examen en clair » |
| `content/videos/` | Leçons en vidéo : texte dit, images et repères (`<id>.json`), heure de chaque mot (`<id>-homme.mots.json`) ; les voix sont dans `videos/` |
| `content/blueprint.json` | Domaines, poids et objectifs des guides officiels |
| `content/named.json` | Ce que chaque objectif officiel nomme (Vertex AI, permission modes, OWASP…) : `check.mjs --all` vérifie qu'un examen blanc l'emploie au moins une fois |
| `content/terms.json` | Vocabulaire imposé |
| `src/` | Interface (`app.js`), ville en WebGL (`ville.js`, `rue.js`, `batiments.js` pour l'hôtel et la peinture des bâtiments, `batiments-lecons.js` pour le bâtiment de chaque leçon, `espaces.js` pour ce qui sépare les quartiers), enseignes (`neon.js`), schémas animés (`scene.js`), façade des QCM (`facade.js` : pour chaque leçon, le haut de son bâtiment, sa forme de fenêtre, son mur et les objets de `vignettes.js` qu'une bonne réponse fait découvrir), son (`sound.js`, enregistrements dans `sons/`) et simulateurs (`labs.js`) et lecteur des leçons en vidéo (`video.js`) |
| `src/lancement.js`, `src/lancement/` | Animation jouée à l'ouverture de l'application installée sur un téléphone, et ses dessins. Pour la revoir dans un navigateur, sur une fenêtre étroite : `?lancement` au bout de l'adresse |
| `tools/` | Construction, schémas, icônes et contrôles |
| `manifest.webmanifest`, `sw.js`, `icons/` | Application installable, lisible sans réseau |

**Lisible partout.** Huit tailles (`--t1` à `--t8`) et cinq graisses (400 à 800) dans `src/styles.css` : on n'en ajoute pas. Une ligne de texte tient sous 75 signes environ, sur PC aussi. Dans un énoncé, rien n'est mis en avant, pas même la question : au vrai examen, tout est dans le même texte. Les espaces insécables, les apostrophes courbes et les lignes de code repliées sont posés à la construction (`tools/typo.mjs`, `tools/md.mjs`) : écris au clavier, sans y penser. Dans les vidéos, `tools/lisible.mjs` refuse un texte trop petit sur téléphone, un terme officiel reste 2,5 s à l'écran et un sous-titre ne dépasse pas 110 signes (`tools/videos.mjs`).

**Écrire clair.** Les textes courts (`content/textes/`) se lisent avant le texte complet : ils doivent se comprendre seuls. Des phrases entières, pas des notes ; une idée par phrase ; qui fait quoi ; un terme expliqué à sa première apparition ; une case de tableau qui se comprend avec son en-tête. Un fait se vérifie dans la documentation officielle avant d'être écrit.

```bash
npm install
npm run check   # qualité du contenu
npm run build   # produit index.html et donnees/ (les deux sont commités)
node tools/build.mjs --un          # la même page en un seul fichier, dans .cache/index-un.html
npm run scene -- prompt-caching    # contrôle un schéma animé et rend sa planche dans /tmp/scenes
npm run textes -- prompt-caching   # contrôle les textes courts d'un module
node tools/icones.mjs              # refait les icônes de l'application à partir de icons/source/
node tools/sound.mjs /tmp/sons   # contrôle les sons et les écrit en WAV pour les écouter
npm test        # contrôle, construction, puis test de toutes les pages dans Chromium
```

Le piano vient du Salamander Grand Piano d'Alexander Holm ([CC BY 3.0](https://creativecommons.org/licenses/by/3.0/)), l'orchestre de VSCO 2 Community Edition (CC0). Les autres instruments des touches viennent de FluidR3_GM ([CC BY 3.0](https://creativecommons.org/licenses/by/3.0/)). Des extraits de Kevin MacLeod (incompetech.com, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)) passent à l'entraînement. La boucle de piano des QCM est générée par IA avec [Soundza](https://soundza.com/). Détails dans `src/sons/SOURCES.md`.

**Les sons sont tirés selon leur note** (`e`, dans `src/sound.js`) : dans un même rôle, un 5 sur 5 sort 60 fois sur 100, un 4 sur 5 38 fois, un 3 sur 5 deux fois. Un son noté 1 ou 2 est supprimé. Les notes se donnent sur `sons.html`. `tools/sound.mjs` vérifie les proportions et les fichiers.

## Ajouter une leçon en vidéo

Rien n'est filmé : la page dessine les images et les cale sur la voix. Les leçons se font une par une, dans l'ordre de [`content/videos/AVANCEMENT.md`](content/videos/AVANCEMENT.md).

**Les images**

1. Écris `content/videos/<id>.json`. Pour chaque plan, les phrases dites (`dit`), les images (`blocs`, voir `BLOCS` dans `src/video.js`) et les sections de la leçon qu'il traite (`couvre`). Un repère (`a`, `on`, `mal`, `fin`…) est un bout de phrase du plan. `{dit|écrit}` sépare ce que la voix lit de ce que le sous-titre montre.
2. `node tools/videos.mjs <id>` vérifie les repères, les enseignes, le vocabulaire et qu'aucune section n'est oubliée.
3. `node tools/videos-images.mjs <id>` cherche ce qui déborde et les écrans vides, couché et debout, et rend deux planches à regarder dans `.cache/videos/`.
4. `node tools/videos.mjs --plan` met l'avancement à jour, puis `npm run build`.

**Toute la leçon doit y être.** La vidéo résume, mais chaque notion de chaque section y passe, quitte à durer 6 ou 7 minutes.

**Expliquer, pas énumérer.** Une idée par plan, avec un exemple concret, une image de la vie courante et un schéma (`porte`, `boucle`, `trajets`, `notes`, `mail`…). Jamais de liste de termes lue à la suite. Dans l'introduction, un terme qui a sa propre leçon plus loin attend cette leçon. `node tools/videos.mjs` signale les listes trop rapides.

**La fin est toujours la même** : le plan « La suite », les rideaux qui se ferment en trois secondes sur quelques cordes pincées (bloc `rideau`, `videos/rideau.mp3`), une réplique (`content/videos/repliques.donnees.json`), écrite sur les rideaux et jamais dite par la voix, dans les leçons qui se passent au Raclette Palace et rien dans les autres, puis un seul grand choix au milieu, « Allume le bâtiment » (il descend aux questions), avec Explications, Flashcards et Revoir en petit dessous. Aucun ne fait sortir de la leçon.

**L'hôtel a sa page**, `#/raclette-palace`, et son bâtiment tout à gauche de la ville, avant la leçon des deux examens (fonction `palace` de `src/app.js`). C'est la première étape, obligatoire : tant que sa question n'est pas réussie, toucher une leçon ramène la caméra sur l'hôtel, montré par une souris dessinée : « Celui-là en premier » (`montreHotel`). Il ne compte pas dans la progression. Elle s'ouvre, dans le décor du hall, sur une visite guidée en vidéo (`content/videos/raclette-palace.json`), dessinée avec le bloc `tableau` : décors, bonshommes et objets de `src/tableau.js`, animés par `src/tableau.css`. Sa façade, dessinée dans `src/batiments.js`, est la même dans la ville, sur la page et au début de la vidéo (`BATIMENTS.photo`). Derrière ses deux fenêtres du rez-de-chaussée, deux clients font une raclette, en ombres (`TABLEE`) ; leur fromage doré a sa propre teinte (`DORE`), à reconnaître aussi dans `ville.js`. Elle reste éteinte tant qu'on n'a pas trouvé la réponse à la seule question de la page, qui allume tout d'un coup. Tant qu'elle est éteinte, le bouton du bas de page est « Allumer le palace » (il remonte à la question) et non « Retour au menu ».

**Les personnages des vidéos** sont ceux dont la voix parle, et ils bougent (`tools/casting.mjs`, réglages dans `SPECIFICATIONS.md`, section 7).

**Chaque leçon a son bâtiment**, dessiné dans `src/batiments-lecons.js` (`LECONS_BAT` associe la leçon au dessin). Un dessin peut s'animer en six images (`image(i, …)`). Entre deux quartiers, la rue s’ouvre sur un espace (`src/espaces.js` : rivière, parc, marché, port, camping, étang, alpage, plage, terrain de basket), qui s’allume avec le quartier qu’il termine. Le ciel suit la progression : nuit jusque vers 20 %, plein crépuscule à 100 %. À partir de 50 %, un bouton lune permet de garder la nuit (`S.nuit`), et une annonce le dit une fois. La taille de chaque bâtiment est dans la table à la fin de `batiments-lecons.js` ; celle de l'hôtel, le plus grand, est avec son dessin dans `batiments.js` (`e`).

**Rien ne brille sans une bonne réponse** : ouvrir une leçon n'allume pas son bâtiment. La nuit, un bâtiment sur deux environ garde quand même un tout petit point de lumière, pour donner envie d'aller voir : les yeux du chat, la balise du phare, les points de la grande roue, la partie bleue de l'aéroport. La liste est à la fin de `batiments-lecons.js`. Elle reste minuscule et n'est pas sur tous : un bâtiment gagné doit toujours se voir bien davantage.

**Hors de la ville, un bâtiment éteint se voit au clair de lune** (`lune`, dans `photo` de `src/batiments.js`) : il garde ses couleurs, mates et refroidies, ses vitres reflètent le ciel et un trait sombre le détache du décor. Rien n'y brille ; un halo froid seulement derrière lui en haut d'une leçon (`.d-bat.nuit`). La ville n'est pas concernée.

**À la fin d'une leçon**, quand toutes ses questions sont réussies, son bâtiment s'allume en grand, comme l'hôtel : à la place de la façade des QCM sur PC, au-dessus de « Tout est allumé » sur téléphone (`allumage`, `src/app.js`).

**En bas de page**, tant que le bâtiment n'est pas allumé, « Allumer le bâtiment » (il remonte aux questions) passe devant « Retour au menu », qui reprend la première place ensuite. Seul le Raclette Palace cache le retour au menu avant l'allumage.

**Pour aller plus loin** : en bas de la leçon, avant les sources, les cours que sa vidéo conseille (blocs `plusloin` et `renvoi`), chacun montré par son bâtiment, allumé et cerclé s'il est fini, au clair de lune sinon (`plusLoin`, `src/app.js`).

**Chaque leçon a ses fenêtres de QCM** : la façade à côté des questions est le haut de son bâtiment, avec une forme de fenêtre, un mur et des objets à elle, un par question, cachés tant qu'elle n'est pas réussie (`src/facade.js`, dessins dans `src/vignettes.js`). Une nouvelle leçon doit y avoir sa ligne : `npm run check -- --all` le vérifie.

**Chaque leçon a son décor** (un dessin par leçon dans `src/decors/`, rangé à la construction dans les données de sa leçon, la trousse dans `src/decors.js`, la mise en page dans `src/decors.css`) : une scène qui donne l'ambiance de son bâtiment, sans le redessiner. Elle remplit tout l'écran à l'arrivée ; la vidéo est une zone interdite et rien d'important ne va dessous. « gens » n'y met que les personnages que la leçon présente pour la première fois. Le décor ne bouge jamais, même quand on affiche les sous-titres (`--st`, mesuré par `src/video.js`), mais la vidéo posée dedans garde ses animations : une règle `animation:none` ne doit viser que `.d-art` et `.d-gens`. Pas de classe ni d'id en « ad- » : les bloqueurs de publicité les masquent, et la construction du site les refuse. Pour vérifier un dessin : `node tools/decors-cache.mjs <leçon> --vues=<dossier>`. La page de l'hôtel garde son hall et ses hôtes, en plein écran aussi (`ambiance` dans `src/app.js`, `.ambiance.plein` dans `src/tableau.css`).

**Les essais** restent en local (voir `.gitignore`). Ils sont dans `content/videos/exemples/` et `videos/exemples/`. `node tools/exemples.mjs` écrit `exemples-lecons.html`, qui montre les versions successives de deux leçons, selon [`SPECIFICATIONS.md`](content/videos/SPECIFICATIONS.md).

Sans voix, la vidéo se lit déjà : la durée est estimée et les sous-titres s'affichent d'office.

**Les voix**

Un narrateur, le même partout (`homme`), et les personnages de l'hôtel. Dans `dit`, une phrase qui commence par `[albert] ` est dite par ce personnage ; sans balise, c'est le narrateur. Les balises possibles sont dans `VOIX` (`tools/videos.mjs`) : `virginie`, `albert`, `leon`, `claude`, `client`, `cliente`, `voleur`, `chef`, `auditeur`, `juriste`. Un personnage ne parle que s'il apporte quelque chose, une blague ou une meilleure compréhension : une leçon peut n'avoir que le narrateur. Les définitions et les termes d'examen restent au narrateur. Celui qui parle est mis à l'écran tout seul, éclairé, et nommé dans les sous-titres ; `node tools/videos.mjs` le vérifie. Toutes les voix d'une leçon sont mêlées dans un seul fichier. Les voix sont **générées par IA** avec [Qwen3-TTS](https://github.com/QwenLM/Qwen3-TTS), sur un ordinateur, sans compte ni quota. L'outil n'est pas dans le dépôt : [REPRISE.md](REPRISE.md) explique comment s'en servir. L'adresse de chaque voix porte l'empreinte du fichier, pour qu'un téléphone ne rejoue pas une ancienne version.

1. `node tools/videos.mjs --texte <id>` donne le texte à lire.
2. Range l'audio dans `videos/<id>-homme.mp3` et l'heure de chaque mot dans `content/videos/<id>-homme.mots.json`. `python3 tools/transcrire.py <id>-homme` calcule ces heures si tu ne les as pas. Les images se recalent toutes seules.
3. `node tools/videos.mjs --plan` vérifie que la voix suit le texte, puis `npm run build`. Le crédit est en bas de page (`FOOT` dans `src/app.js`).

`npm test` a besoin de Playwright. Si Playwright est installé globalement, indique son dossier dans `NODE_PATH`. `node tools/smoke.mjs 0/4` ne teste qu'une page sur quatre : quatre parts lancées ensemble couvrent tout, plus vite.

## Licence

Le code est sous [licence MIT](LICENSE), © 2026 Corentin Ghyselinck. Les sons, les musiques et les polices ne sont pas concernés : ils gardent leurs propres licences ([`src/sons/SOURCES.md`](src/sons/SOURCES.md) pour l'audio, SIL Open Font License pour les polices Mona Sans et JetBrains Mono).
