# Faire le film d'une leçon

Chaque leçon a une vidéo : des voix (MP3) et une image dessinée en direct dans la page, calée sur les mots.
Un « film » remplace cette image par des scènes SVG sur mesure, dans la direction artistique de la page de la leçon.
Les deux premiers, validés par Corentin (« c'est excellent ») : `src/films/garde-fous.js` (bowling de nuit) et
`src/films/migration-modele.js` (grand voyage sur le viaduc). Lis-en un avant d'écrire le tien.

## Ce qui ne change jamais
- Les textes dits et les sons (`content/videos/<id>.json`, `videos/`). Un autre fil s'en occupe : tu ne les touches pas.
- Les rideaux de fin : le plan dont le premier bloc est `rideau` reste tel quel, ne le dessine pas.
- Les fichiers communs (`src/films.js`, `src/video.js`, `tools/`, `src/decors/`). Si le moteur te gêne, dis-le dans ta réponse.
- Pas de `npm run build`, pas de `npm test`, pas de `git` : d'autres travaillent dans le même dossier.

## Tes deux fichiers par leçon
(Un plan dont tout attendrait son mot s’ouvre quand même sur sa première image : le moteur la fait entrer au début.)
- `content/films/<id>.json` : `{ "Titre exact du plan": { "nomDuRepere": "bout de phrase" , …}, … }`.
  Un repère est un court bout de phrase **du texte dit de ce plan** (mots entiers, accents et majuscules ignorés).
  Avec `{dit|affiché}` dans le scénario, c’est la forme **dite** qui compte (les nombres sont écrits en lettres).
  Les titres de plan peuvent avoir l’apostrophe droite ou courbe.
  Il devient une heure en secondes : `k.nomDuRepere`. « a|b » : le premier trouvé. Choisis des bouts courts et distinctifs.
  Tous les plans sauf les rideaux doivent y être. Le texte peut encore être retouché : cale tout sur des repères,
  jamais sur des secondes en dur (un décalage de ± 1 s autour d'un repère est permis).
- `src/films/<id>.js` : une fonction immédiate, sur le modèle des pilotes :
  ```js
  /* « Titre », film « nom de la direction artistique » : l'idée en deux lignes. */
  (() => {
    const FM = globalThis.FILM, { n, cl, E, pr, lerp, des, R, C, EL, F, L, G, K, T, many, ct, IN, AMB, DRAW, perso, plaque, chip, bulle, ok, ko, piece } = FM;
    const defs = '<linearGradient id="xx-…">…';            // préfixe tous les id (et classes) par les initiales de la leçon
    const fond = ({ W, H, tel, duree, V }) => ({ html, tick(t, $, { k, p, W, H, tel, V }) {} });  // le décor permanent
    const dessus = …                                          // facultatif, par-dessus les scènes
    const plans = { 'Titre exact du plan': ({ k, blocs, t0, t1, W, H, tel, V }) => ({ html, tick(t, $, ctx) {} }), … };
    function passage({ p, k, t, W, H, tel, avant, cur, clip }) {}   // la transition d'un plan au suivant (p : 0 → 1)
    FM.films['<id>'] = { defs, fond, dessus, plans, passage, dur: 0.9 };
  })();
  ```
  Le fichier voyage avec sa leçon : rien ne doit être déclaré hors de la fonction.

## Le moteur (lis `src/films.js`, il est court)
- Toile : 960 × 540 sur PC, 480 × 720 sur téléphone debout (`tel`). Les deux doivent être composées.
- `IN(x, y, heure, corps, fx, { z: heureDeSortie, d: durée })` : un élément dessiné autour de (0,0), posé en (x,y).
  fx : pop, rise, drop, gauche, droite, haut, fade, stamp, etire, leve. Sur un groupe en coordonnées absolues : `fade` seulement.
- `DRAW(d, couleur, épaisseur, heure, durée)` : un trait qui se dessine. `AMB(bob|sway|pulse|flick|spin|dash|drift, amplitude, période, corps, phase)` : le mouvement continu.
- `T(x, y, texte, { s, f, w, a, max })` : texte, « | » passe à la ligne, `max` réduit le corps s'il le faut.
- `tick(t, $, ctx)` : ce que fx ne sait pas faire ; `$('nom')` trouve l'élément `data-id="nom"`. Tout se calcule à partir de `t`
  (on peut sauter n'importe où dans la vidéo) : aucun état gardé d'un appel à l'autre.
- `perso(qui, hauteur)` : les personnages (virginie, albert, leon, robot = Claude, chef, gardien, voleur, juge, expert, employe, client),
  les pieds en (0,0). `plaque(nom)`, `bulle(texte, couleur, 'g'|'d', corps)`, `chip`, `ok`, `ko`, `piece`.
- Aucune classe ni id commençant par « ad- » (les bloqueurs de publicité les masquent). Dans les attributs SVG, des guillemets doubles.

## Les personnages qui parlent
Beaucoup de phrases sont dites par un personnage (`[albert] …`) ; `node tools/film.mjs reperes <id>` les liste.
Quand l'un parle et que `perso(...)` le montre dans la scène, sa bouche bouge toute seule : c'est le mieux, mets-le en scène
(avec sa bulle courte ou son objet). Sinon, le moteur fait entrer son médaillon **en bas à gauche** : pendant une réplique,
garde cette place libre (PC : x < 160 et y > 390 ; téléphone : x < 140 et y > 575).
Dessins des voix : claude → `robot`, client et cliente → `client`, auditeur et juriste → `expert`, voleur, chef, virginie, albert, leon.

## La direction artistique
- Pars de la page : `node tools/film.mjs page <id> /tmp/<id>-page.png` (regarde l'image) et `src/decors/<id>.js`.
  Reprends sa matière, ses couleurs, son lieu, son objet, et raconte la leçon **dedans** : la vibe, jamais le décor recopié.
- Chaque leçon a la sienne, reconnaissable d'un coup d'œil, au moins aussi belle que sa page. Pas un fond avec des cartes posées :
  des objets et des lieux qui jouent l'idée (le pilote 1 : la consigne peinte sur la piste, le guardrail est un rail ; le pilote 2 :
  l'ancien modèle est une maison de pierre, le nouveau une cabane à ballons). Trouve l'image de TA leçon et tiens-la jusqu'au bout.
- Très visuel : à chaque phrase importante, quelque chose de nouveau se passe à l'écran, au moment où le mot est dit.
  Les termes officiels (en anglais) en grand. Le texte à l'écran est court et juste : n'invente aucun fait, reprends la leçon
  (les blocs du scénario `content/videos/<id>.json` et `content/modules/<id>.md` disent ce qu'il faut montrer).
- Les scènes varient de composition ; jamais d'écran vide plus de 2 s ; du mouvement discret en continu.
- « À toi » montre la question et ses choix (voir les pilotes) ; « À retenir » la règle ; « Pour aller plus loin » des liens `<a href="#/m/…">`.
  Le moteur redessine ensuite chaque lien en carte : la vignette de la leçon visée (prise dans le décor de sa page) et les couleurs
  de sa salle. Le film garde son décor, son titre et ses entrées. Quand un décor de page change : `node tools/affiches.mjs <id>
  --planche /tmp/vignettes.png`, regarder, et ajuster son cadrage dans `content/affiches.json` au besoin.

## Lisibilité
Titres des chapitres en haut (y 12 à 46) : le contenu commence sous y 60, avec un voile en `dessus` si le ciel est clair.
Textes ≥ 19 sur téléphone, ≥ 16 sur PC ; rien qui déborde du cadre ni qui se chevauche ; fort contraste.

## Contrôler, puis regarder
1. `node tools/film.mjs controle <id>` : corrige ce qu'il signale (un petit décor sans importance peut rester).
2. `node tools/film.mjs voir <id> /tmp/<id>` puis `node tools/film.mjs voir <id> /tmp/<id>-tel --tel`, et **regarde chaque planche**
   (outil Read). Juge avec sévérité : c'est beau ? on comprend sans le son ? la direction artistique se reconnaît ? Corrige et recommence
   sur les moments fautifs (`voir <id> /tmp/x 12.5 40`).
