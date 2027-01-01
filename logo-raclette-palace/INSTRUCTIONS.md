# Nouveau logo, tablée à l'hôtel et nouveau nom

Demandé par Corentin le 1er janvier 2027. Lis d'abord `README.md` et `REPRISE.md`. Le logo et la scène sont choisis : ne propose pas d'autres versions, mets-les en place.

Fais trois commits séparés, dans cet ordre. Si une partie est déjà faite dans `main`, passe à la suivante.

## 1. Le logo

Les fichiers de ce dossier sont définitifs.

| Fichier | Usage |
|---|---|
| `logo.svg` | Le dessin source, carré, sans coins arrondis |
| `logo-masquable.svg` | La version pour Android, qui peut découper l'icône en rond |
| `icone-512.png`, `icone-192.png` | Coins arrondis, fond transparent autour |
| `icone-180.png` | iPhone, carré plein |
| `icone-masque-512.png` | Android, carré plein |

À faire :

- Copie les quatre PNG dans `icons/`, à la place des anciens. Mêmes noms, mêmes tailles : le manifest et `src/index.html` n'ont pas à changer pour ça.
- Range les deux SVG dans `icons/source/`.
- Réécris `tools/icones.mjs` pour qu'il fabrique les quatre PNG à partir de ces deux SVG, au lieu de dessiner les deux tours. Garde ses tailles et ses arrondis (rayon 112 sur 512 pour les icônes 512 et 192, aucun pour 180 et la version masquable).
- `sw.js` garde les icônes en cache : vérifie qu'un visiteur déjà venu reçoit bien les nouvelles.
- Le petit dessin au trait de l'en-tête (les deux tours) reste comme il est : le logo complet serait illisible à cette taille.

## 2. La tablée derrière les vitres de l'hôtel

Deux clients font une raclette, en ombres, derrière les deux grandes fenêtres du rez-de-chaussée. Le résultat voulu est sur `tablee-sur-l-hotel.png` ; le dessin seul est dans `tablee.svg` (case de 100 sur 115, le bas de la scène en bas de la fenêtre).

- L'endroit : plan `palace-hotel` de `src/batiments.js`, les deux `o.fenetreFixe(o.arche(u - 20, 0, 40, 46), OR, 0.6)` pour `u` = 40 et 300.
- Redessine la scène avec les outils de l'atelier (`o.noir`, `o.plat`, `o.lueur`, `o.trace`, `o.rond`), sans image ajoutée : deux têtes, deux bustes, la table, l'appareil et sa résistance rouge, le fil de fromage.
- Simplifie si un détail devient illisible à la taille de la ville. Les deux silhouettes et le fromage doivent rester reconnaissables.
- Hôtel éteint : rien ne brille, la scène se devine à peine. Elle s'éclaire avec le reste quand la question de l'hôtel est réussie.
- Rien d'autre ne change sur l'hôtel. **Pas de fromage qui coule sur le bâtiment** : Corentin l'a refusé.
- Vérifie les trois endroits où l'hôtel apparaît : la ville, la page `#/raclette-palace` et le début de sa vidéo.

## 3. Le nom

| Où | Texte |
|---|---|
| Titre | Claude City Certified |
| Nom court, sous l'icône (`short_name`, `apple-mobile-web-app-title`) | CC Certified |
| Sous-titre | RacletteMAXING pour tes certifications Claude |
| Juste dessous, petit mais lisible | Site indépendant, sans lien avec Anthropic |
| Onglet du navigateur | Claude City Certified : cours et examens blancs CCAR-P et CCDV-P |

- Remplace « TokenMAXING » dans `README.md`, `manifest.webmanifest`, `src/app.js`, `src/index.html` (le nom y est aussi coupé en deux par un `<wbr>`) et `src/sons/touches.html`. Cherche ensuite dans tout le dépôt, sans tenir compte des majuscules.
- Affiche le sous-titre sur l'accueil sans gêner la ville, sur téléphone comme sur ordinateur. Vérifie que le nouveau titre, plus long, tient dans l'en-tête sur un écran de 360 px.
- Refais les captures du manifest (`icons/ecran-*.jpg`) si l'ancien nom s'y voit.

## À ne pas changer

- La clé de sauvegarde `certifclaude.v1` : sinon tout le monde perd sa progression.
- L'adresse du site, le nom du dépôt et l'`id` du manifest (`/certifClaude/`).
- Les phrases dites dans les vidéos, les leçons et les questions.
- `index.html` à la racine et `donnees/` : jamais à la main, toujours par `node tools/build.mjs`.

## Pour finir

1. Lance les tests décrits dans `REPRISE.md`.
2. Note le nouveau nom, le logo et la tablée dans « Ce que Corentin a décidé », dans `REPRISE.md`, et mets `README.md` à jour.
3. Supprime ce dossier `logo-raclette-palace/` : tout ce qui sert est rangé ailleurs.
4. Ouvre une pull request vers `main`, avec des captures avant et après : accueil et hôtel (éteint, puis allumé), sur téléphone et sur ordinateur, et l'icône installée. Ne la fusionne pas : Corentin regarde d'abord.
