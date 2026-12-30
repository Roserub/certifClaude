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
| `content/videos/` | Leçons en vidéo : texte dit, images et repères (`<id>.json`), heure de chaque mot (`<id>.mots.json`) ; la voix est dans `videos/<id>.mp3` |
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

Rien n'est filmé : la page dessine les images et les cale sur la voix.

1. Écris `content/videos/<id>.json` : pour chaque plan, les phrases dites (`dit`) et les images (`blocs`). Un repère (`a`, `on`, `mal`…) est un bout de phrase du plan.
2. Enregistre la voix dans `videos/<id>.mp3`, avec ces phrases dans l'ordre.
3. `python3 tools/transcrire.py <id>` note l'heure de chaque mot.
4. `node tools/videos.mjs` vérifie que la voix suit le texte et que chaque repère existe, puis `npm run build`.

La voix de la première vidéo est **générée par IA** avec [Soundza](https://soundza.com/) (voix « narrateur grave et posé »).

`npm test` a besoin de Playwright. Si Playwright est installé globalement, indique son dossier dans `NODE_PATH`.

## Licence

Le code est sous [licence MIT](LICENSE), © 2026 Corentin Ghyselinck. Les sons, les musiques et les polices ne sont pas concernés : ils gardent leurs propres licences ([`src/sons/SOURCES.md`](src/sons/SOURCES.md) pour l'audio, SIL Open Font License pour les polices Mona Sans et JetBrains Mono).
