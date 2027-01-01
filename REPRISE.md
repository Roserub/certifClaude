# Reprendre le projet

Pour l'agent (ou la personne) qui continue ce cours. Le [README](README.md) explique le projet et comment le modifier. Ici : ce qui n'existe **que sur le PC de Corentin**, comment s'en servir, et les règles déjà décidées. État au 31 décembre 2026.

## Où travailles-tu ?

| | Dans le cloud (dépôt seul) | Sur le PC |
|---|---|---|
| Textes, questions, code, dessins | oui | oui |
| Construire et tester | oui, avec Playwright | oui, déjà installé |
| Enregistrer ou corriger une voix | **non** | oui |
| Pages d'essai de Corentin | non, elles ne sont pas sur GitHub | oui |

**Sans le PC, ne change pas une phrase dite** (`dit` dans `content/videos/*.json`) : la voix et l'image ne diraient plus la même chose. Note la correction à faire et laisse-la pour une session sur le PC.

## Ce qui n'est que sur le PC

**L'outil des voix** : `%USERPROFILE%\voix-qwen`, hors du dépôt, environ 19 Go. Qwen3-TTS 1.7B pour parler et Whisper medium pour vérifier, sur une carte graphique de 16 Go. Tout est gratuit et marche sans réseau.

| Dans `voix-qwen` | Rôle |
|---|---|
| `voix/homme.wav`, `voix/femme.wav` et leurs `.txt` | Les deux voix choisies par Corentin. **Elles ne sont pas sur GitHub : ne jamais les écraser.** |
| `groupes/` | La réserve : chaque groupe de phrases déjà lu. Une leçon retouchée ne fait relire que ce qui change. |
| `scenarios/` | Copie des `content/videos/<id>.json` à lire |
| `cours/` | Les lectures montées (mp3 et heure de chaque mot) |
| `remplir.py` | Lit ce qui manque à la réserve |
| `lire.py` | Monte une leçon à partir de la réserve |
| `commun.py` | Chargement des modèles et écoute de contrôle |

**Dans le projet, ignoré par Git :**

| Chemin | Rôle |
|---|---|
| `.cache/front-runtime`, `.cache/browsers` | Playwright et ses navigateurs |
| `.cache/assemble.sh` | Monte des leçons et les pose dans `videos/` et `content/videos/` |
| `.cache/voix-liste.txt` | Chaque leçon et sa voix (`id:homme` ou `id:femme`) |
| `.cache/images.sh` | Contrôle les images de plusieurs vidéos |
| `.cache/sauvegarde-31-12`, `avant-habillage`, `batiments-anciens`, `voix-avant-alternance` | Copies d'avant les grands changements |
| `sauvegardes/` | Progressions à 20, 50 et 100 %, à importer dans le site pour tester |
| `src/apercus-sons/`, `src/rideaux-essais/`, `content/videos/exemples/`, `videos/exemples/` | Matière des pages d'essai |

**Les pages de travail de Corentin**, à garder et à ne jamais commiter. Chacune est refaite par le script du même nom dans `tools/`, sauf mention contraire.

| Page | Contenu |
|---|---|
| `batiments.html` | Choix du bâtiment de chaque leçon |
| `ville-grande.html` | Essai : la ville avec des bâtiments bien plus gros. À relancer après `build.mjs`. Corentin n'a pas encore tranché. |
| `sons.html` | Notes des sons (`tools/catalogue-sons.mjs`) |
| `rideaux.html` | Choix du bruit de fin |
| `decoupage.html` | Découpage des leçons |
| `etapes.html` | Vidéo en étapes, **refusée** |
| `exemples-lecons.html` | Versions successives des deux premières leçons (`tools/exemples.mjs`) |
| `repliques.html` | Choix des répliques de fin (sans script) |

## Corriger une voix

Dans Git Bash, depuis le dossier du projet. Exemple avec `patterns`, lue par la femme :

```bash
cat .cache/voix-liste.txt                      # quelle voix lit cette leçon ?
cp content/videos/patterns.json ~/voix-qwen/scenarios/
(cd ~/voix-qwen && PYTHONIOENCODING=utf-8 env/Scripts/python -W ignore remplir.py patterns:femme)
bash .cache/assemble.sh patterns:femme         # pose le mp3 et le .mots.json
node tools/videos.mjs patterns                 # la voix suit-elle le texte ?
node tools/build.mjs
```

- `remplir.py … --compte` dit combien de groupes seront lus, sans rien lire. Une phrase prend quelques secondes, plus le chargement.
- Si une lecture s'éloigne du texte, `remplir.py` affiche « ecrit » et « entendu » : réécris la phrase ou relance.
- Un seul enregistrement à la fois.
- **Vérifie la voix avant de lancer.** Une leçon ne doit avoir qu'un seul fichier, `-homme` ou `-femme`.
- L'écoute automatique n'entend pas un accent étranger. Seul Corentin peut en juger.

L'adresse de chaque voix porte l'empreinte du fichier (`?v=…`, écrite par `tools/videos.mjs`). Sans elle, les téléphones rejouaient l'ancien enregistrement, gardé par `sw.js`. Ne la retire pas.

### Phrases à réenregistrer

Trouvées le 1er janvier 2027 en vérifiant les leçons dans la documentation officielle. Les textes des leçons sont corrigés, pas les voix. Rien d'urgent : ce sont des raccourcis, pas des erreurs graves.

| Vidéo, plan | Phrase dite | À dire |
|---|---|---|
| `claude-code-bases` (Deux noms qui trompent) | « Seul ce qui est prévu d'avance passe. » | « Seuls passent la lecture du dossier et ce qui est prévu d'avance. » |
| `config-entreprise` (Le mode sans frein) | « ce qui est sur la liste passe, le reste est refusé, sans attendre » | « il peut lire le dossier et faire ce qui est sur la liste, le reste est refusé, sans attendre » |
| `plugins-distribution` (D'abord la cuisine) | « Quand une deuxième équipe la demande, pas avant. » | « Quand une deuxième équipe ou un deuxième projet en a besoin, pas avant. » |
| `telemetrie` (Deux guichets) | « Il voit tes propres outils. » | « Il voit tes propres outils, quand c'est lui qui les lance. » |
| `cout` (Le homard, c'était le frigo) | « Claude relit tout, au plein tarif. » | « Claude relit tout, et tu paies même un peu plus que le plein tarif. » |

## Tester

```bash
export NODE_PATH="$(pwd -W)/.cache/front-runtime/node_modules" PLAYWRIGHT_BROWSERS_PATH="$(pwd -W)/.cache/browsers"
node tools/build.mjs
node tools/check.mjs --all; node tools/textes.mjs --all; node tools/videos.mjs; node tools/sound.mjs
node tools/scene.mjs --all --sans-image
for k in 0 1 2 3; do node tools/smoke.mjs $k/4 & done; wait
```

`index.html` et `donnees/` sont construits, puis commités : ce sont eux que GitHub Pages sert. Ne les modifie jamais à la main. Le site doit aussi marcher ouvert par un double-clic (`file://`).

## Ce que Corentin a décidé

**Méthode**
- Il choisit tout ce qui est créatif : propose plusieurs idées, souvent sur une page HTML locale, et attends son choix.
- Fais exactement la zone ou la leçon qu'il montre, pas plus.
- La liste « À faire » du README attend son signal.

**Vidéos** (détail dans [`SPECIFICATIONS.md`](content/videos/SPECIFICATIONS.md))
- Toute la leçon y est, une idée à la fois, avec un exemple concret. Jamais de liste de termes.
- D'un seul tenant. Aucune autre leçon citée en cours de route : les liens sont à la fin.
- Les voix alternent, l'homme en premier. Pas de bouton pour en changer.
- La réplique de fin est écrite sur les rideaux, jamais dite.

**Raclette Palace**
- L'hôtel, ses personnages et ses répliques viennent de lui.
- Raclette à volonté au restaurant, de 19 h à 23 h. Il n'y a **pas** d'appareil dans les chambres : c'était dit avant, et ça contredisait la règle.
- C'est la première étape, obligatoire. Tant que sa question n'est pas réussie, toucher une leçon ramène la caméra sur l'hôtel : « Celui-là en premier ».

**Ville**
- Rien ne s'allume sans bonne réponse, sauf de tout petits points de lumière sur certains bâtiments seulement, demandés le 1er janvier 2027 (« pas sur toutes », « pour que ça donne envie de cliquer »).
- Le titre d'un bâtiment disparaît quand la souris le quitte.
- Une pression sur une flèche avance d'un bâtiment, des pressions rapprochées vont de cinq en cinq.
- Une leçon finit toujours par « Retour au menu ».

**Sons**
- Seules ses notes comptent : 5 sur 5 joué 60 % du temps, 4 sur 5 38 %, 3 sur 5 2 %, le reste supprimé.
