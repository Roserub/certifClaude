# TokenMAXING

Cours complet en français pour préparer **Claude Certified Architect – Professional** (CCAR-P) et **Claude Certified Developer – Professional** (CCDV-P) : une intro hors examen, 48 modules, schémas, simulateurs, QCM corrigés, flashcards, fiches et quatre examens blancs en anglais.

Tout tient dans `index.html`, sans dépendance à l'exécution. GitHub Pages sert ce fichier depuis la racine de `main`.

Site indépendant, sans lien avec Anthropic. Les questions sont originales : aucune ne vient d'un examen réel.

Fait par Claude, pour Claude, avec Claude. Relu (vite fait) par [Corentin Ghyselinck](https://www.linkedin.com/in/corentin-ghyselinck).

## Modifier le cours

| Dossier | Contenu |
|---|---|
| `content/modules/` | Un fichier Markdown par module |
| `content/quiz/` | QCM et flashcards de chaque module |
| `content/scenes/` | Schéma animé de chaque module : enseignes, tubes, lumières et écran |
| `content/textes/` | Cartes, portes, indices, moqueries et bravos de chaque module ; `lien` et `voir` (objet à toucher de chaque partie) |
| `content/exams/` | Examens blancs |
| `content/pages/` | Pages « L'examen en clair » et « Auto-évaluation » |
| `content/videos/` | Leçons en vidéo : texte dit, images et repères (`<id>.json`), heure de chaque mot (`<id>-homme.mots.json` ou `<id>-femme.mots.json`) ; les voix sont dans `videos/` |
| `content/blueprint.json` | Domaines, poids et objectifs des guides officiels |
| `content/terms.json` | Vocabulaire imposé |
| `src/` | Interface (`app.js`), ville en WebGL (`ville.js`, `rue.js`), enseignes (`neon.js`), schémas animés (`scene.js`), façade des QCM (`facade.js`), son (`sound.js`, enregistrements dans `sons/`) et simulateurs (`labs.js`) et lecteur des leçons en vidéo (`video.js`) |
| `tools/` | Construction, schémas, icônes et contrôles |
| `manifest.webmanifest`, `sw.js`, `icons/` | Application installable, lisible sans réseau |

```bash
npm install
npm run check   # qualité du contenu
npm run build   # produit index.html
npm run scene -- prompt-caching    # contrôle un schéma animé et rend sa planche dans /tmp/scenes
npm run textes -- prompt-caching   # contrôle les textes courts d'un module
node tools/icones.mjs              # redessine les icônes de l'application
node tools/sound.mjs /tmp/sons   # contrôle les sons et les écrit en WAV pour les écouter
npm test        # contrôle, construction, puis test de toutes les pages dans Chromium
```

Le piano vient du Salamander Grand Piano d'Alexander Holm ([CC BY 3.0](https://creativecommons.org/licenses/by/3.0/)), l'orchestre de VSCO 2 Community Edition (CC0). Les autres instruments des touches viennent de FluidR3_GM ([CC BY 3.0](https://creativecommons.org/licenses/by/3.0/)). Des extraits de Kevin MacLeod (incompetech.com, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)) passent à l'entraînement. La boucle de piano des QCM est générée par IA avec [Soundza](https://soundza.com/). Détails dans `src/sons/SOURCES.md`.

## Ajouter une leçon en vidéo

Rien n'est filmé : la page dessine les images et les cale sur la voix. Les leçons se font une par une, dans l'ordre de [`content/videos/AVANCEMENT.md`](content/videos/AVANCEMENT.md).

**Les images**

1. Écris `content/videos/<id>.json`. Pour chaque plan, les phrases dites (`dit`), les images (`blocs`, voir `BLOCS` dans `src/video.js`) et les sections de la leçon qu'il traite (`couvre`). Un repère (`a`, `on`, `mal`, `fin`…) est un bout de phrase du plan. `{dit|écrit}` sépare ce que la voix lit de ce que le sous-titre montre.
2. `node tools/videos.mjs <id>` vérifie les repères, les enseignes, le vocabulaire et qu'aucune section n'est oubliée.
3. `node tools/videos-images.mjs <id>` cherche ce qui déborde et les écrans vides, couché et debout, et rend deux planches à regarder dans `.cache/videos/`.
4. `node tools/videos.mjs --plan` met l'avancement à jour, puis `npm run build`.

**Toute la leçon doit y être.** La vidéo résume, mais chaque notion de chaque section y passe, quitte à durer 6 ou 7 minutes.

**Expliquer, pas énumérer.** Une idée par plan, avec un exemple concret, une image de la vie courante et un schéma (`porte`, `boucle`, `trajets`, `notes`, `mail`…). Jamais de liste de termes lue à la suite. Dans l'introduction, un terme qui a sa propre leçon plus loin attend cette leçon. `node tools/videos.mjs` signale les listes trop rapides.

**La fin est toujours la même** : le plan « La suite », les rideaux qui se ferment en trois secondes avec leur bruit (bloc `rideau`, `videos/rideau.mp3`), une réplique de Corentin (`content/videos/repliques.donnees.json`), écrite sur les rideaux et jamais dite par la voix, dans les leçons qui se passent au Raclette Palace et rien dans les autres, puis les boutons Explications, Questions, Flashcards et Revoir. Chacun descend dans la page : aucun ne fait sortir de la leçon.

**L'hôtel a sa page**, `#/raclette-palace`, et son bâtiment entre la deuxième et la troisième leçon (fonction `palace` de `src/app.js`). Il ne compte pas dans la progression. Elle s'ouvre sur une visite guidée en vidéo (`content/videos/raclette-palace.json`), dessinée avec le bloc `tableau` : décors, bonshommes et objets de `src/tableau.js`, animés par `src/tableau.css`.

**Les essais** restent en local (voir `.gitignore`). Ils sont dans `content/videos/exemples/` et `videos/exemples/`. `node tools/exemples.mjs` écrit `exemples-lecons.html`, qui montre les versions successives de deux leçons, selon [`SPECIFICATIONS.md`](content/videos/SPECIFICATIONS.md).

Sans voix, la vidéo se lit déjà : la durée est estimée et les sous-titres s'affichent d'office.

**Les voix**

Chaque leçon a une seule voix. On alterne dans l'ordre du cours : un homme pour la première leçon, une femme pour la deuxième, et ainsi de suite. `AVANCEMENT.md` dit qui lit quoi. Les voix sont **générées par IA** avec [Qwen3-TTS](https://github.com/QwenLM/Qwen3-TTS), sur un ordinateur, sans compte ni quota. Seule « La famille de modèles Claude » garde sa voix d'origine, générée avec [Soundza](https://soundza.com/).

1. `node tools/videos.mjs --texte <id>` donne le texte à lire.
2. Range l'audio dans `videos/<id>-<voix>.mp3` et l'heure de chaque mot dans `content/videos/<id>-<voix>.mots.json`, où `<voix>` est `homme` ou `femme`. `python3 tools/transcrire.py <id>-<voix>` calcule ces heures si tu ne les as pas. Les images se recalent toutes seules.
3. `node tools/videos.mjs --plan` vérifie que la voix suit le texte, puis `npm run build`. Le crédit est en bas de page (`FOOT` dans `src/app.js`).

`npm test` a besoin de Playwright. Si Playwright est installé globalement, indique son dossier dans `NODE_PATH`. `node tools/smoke.mjs 0/4` ne teste qu'une page sur quatre : quatre parts lancées ensemble couvrent tout, plus vite.

## Licence

Le code est sous [licence MIT](LICENSE), © 2026 Corentin Ghyselinck. Les sons, les musiques et les polices ne sont pas concernés : ils gardent leurs propres licences ([`src/sons/SOURCES.md`](src/sons/SOURCES.md) pour l'audio, SIL Open Font License pour les polices Mona Sans et JetBrains Mono).
