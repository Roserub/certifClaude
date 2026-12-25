# Certif Claude

Cours complet en français pour préparer **Claude Certified Architect – Professional** (CCAR-P) et **Claude Certified Developer – Professional** (CCDV-P) : 48 modules, schémas, simulateurs, QCM corrigés, flashcards, fiches et quatre examens blancs en anglais.

Tout tient dans `index.html`, sans dépendance à l'exécution. GitHub Pages sert ce fichier depuis la racine de `main`.

Site indépendant, sans lien avec Anthropic. Les questions sont originales : aucune ne vient d'un examen réel.

## Modifier le cours

| Dossier | Contenu |
|---|---|
| `content/modules/` | Un fichier Markdown par module |
| `content/quiz/` | QCM et flashcards de chaque module |
| `content/films/` | Film animé, cartes, portes et moqueries de chaque module |
| `content/exams/` | Examens blancs |
| `content/pages/` | Pages « L'examen en clair » et « Auto-évaluation » |
| `content/blueprint.json` | Domaines, poids et objectifs des guides officiels |
| `content/terms.json` | Vocabulaire imposé |
| `src/` | Interface, dessins (`kit.js`), moteur de films (`film.js`), ville (`ville.js`), son (`sound.js`, calculé dans le navigateur, sans fichier audio) et simulateurs |
| `tools/` | Construction, schémas et contrôles |

```bash
npm install
npm run check   # qualité du contenu
npm run build   # produit index.html
npm run film -- prompt-caching   # contrôle un film et rend sa planche dans /tmp/films
node tools/sound.mjs /tmp/sons   # contrôle les sons et les écrit en WAV pour les écouter
npm test        # contrôle, construction, puis test de toutes les pages dans Chromium
```

`npm test` a besoin de Playwright. Si Playwright est installé globalement, indique son dossier dans `NODE_PATH`.
