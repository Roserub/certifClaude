# Origine des enregistrements

Chaque fichier est un extrait coupé, passé en mono, mis au niveau et compressé en MP3 à 32 kHz. `index.json` donne pour chacun l'instrument (`i`), la note MIDI (`m`) et l'écart de justesse en centièmes de demi-ton (`c`). Seule la boucle `qcm-suspense` est en stéréo à 44,1 kHz ; `l` est sa durée exacte, et le fichier déborde de 0,7 s de reprise pour que le raccord ne s'entende pas.

| Fichiers | Source | Licence |
|---|---|---|
| `piano-doux-*`, `piano-fort-*` | [Salamander Grand Piano V3](https://archive.org/details/SalamanderGrandPianoV3), Alexander Holm, couches 6 et 10 | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
| `qcm-sombre`, `qcm-violoncelle`, `qcm-epique`, `qcm-rebours`, `qcm-poursuite`, `qcm-horloge`, `qcm-calme`, `qcm-ville` | Autres musiques de stress **générées par IA** avec [Soundza](https://soundza.com/), chargées à la demande | [Conditions de Soundza, section 3.1](https://soundza.com/terms) |
| `qcm-suspense` | Piano à suspense **généré par IA** avec [Soundza](https://soundza.com/), calé et remis au niveau | [Conditions de Soundza, section 3.1](https://soundza.com/terms) ; ne pas s'en servir pour entraîner un modèle d'IA |
| `qcm-armies`, `qcm-volatile`, `qcm-heroic`, `qcm-clash`, `qcm-faceoff`, `qcm-getaway`, `qcm-legend`, `qcm-colossus`, `qcm-exotic` | Extraits de 45 s, mis au niveau et bouclés, de « Five Armies », « Volatile Reaction », « Heroic Age », « Clash Defiant », « Faceoff », « Mistake the Getaway », « Truth of the Legend », « Colossus » et « Exotic Battle », [Kevin MacLeod (incompetech.com)](https://incompetech.com/) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| `qcm-stress` | Extrait de 48 s d'une musique **générée par IA** avec [Soundza](https://soundza.com/), mis en boucle | [Conditions de Soundza, section 3.1](https://soundza.com/terms) |
| `qcm-rebours-2`, `qcm-choix`, `qcm-finale`, `qcm-ebauche-*`, `juste-*`, `rate-*`, `debut-*`, `fin-*` | Musiques et bruitages **générés par IA** avec Sound, pour ce site (branche `GPT-Certif-Cloud`), coupés, mis au niveau et, pour les musiques, mis en boucle | Créés pour le projet |
| `qcm-guerre` (« Veillée d'armes », 107 s en boucle), `fin-11`, `fin-12`, `fin-13` | Musique de QCM et fins de quiz **générées par IA** avec [Soundza](https://soundza.com/) le 31 décembre 2026 (modèles Lyria et Stable Audio), coupées, mises au niveau et, pour la première, bouclée | [Conditions de Soundza, section 3.1](https://soundza.com/terms) ; ne pas s'en servir pour entraîner un modèle |
| Tous les autres | [VSCO 2 Community Edition](https://versilian-studios.com/vsco-community/), Versilian Studios, en partie par le paquet npm `tiny-orchestra` | CC0 1.0 |

L'orchestre joué par-dessus la boucle, le nocturne de la correction et les bruitages sont écrits dans `src/sound.js`.

Touches : piano et harpe ci-dessus ; les autres instruments (`n-*`) viennent de la banque FluidR3_GM (Frank Wen), convertie par B. Gleitzman (midi-js-soundfonts), licence CC BY 3.0. Notes raccourcies et mises au même niveau.

Entrée dans un bâtiment (`entree-*`) : notes de FluidR3_GM (CC BY 3.0, comme ci-dessus) montées en petits carillons.

Voix des leçons en vidéo (`videos/*.mp3`), une femme et un homme : **générées par IA** avec [Qwen3-TTS](https://github.com/QwenLM/Qwen3-TTS) (licence Apache 2.0). Ce sont des voix inventées, qui n'imitent personne.

Fermeture des rideaux à la fin des vidéos (`videos/rideau.mp3`) : sept notes de cordes pincées montées pour le site, « Sur la pointe des pieds ». Violons pincés de FluidR3_GM (Frank Wen, CC BY 3.0, comme ci-dessus) et, pour la dernière note grave, VSCO 2 Community Edition (CC0).

## Sources possibles

Rien ne vient encore de là. À regarder si un son manque.

- [Openverse](https://openverse.org/) : moteur de recherche de sons et d'images sous licence libre ou du domaine public. La licence change d'un fichier à l'autre : la vérifier sur la page d'origine, préférer CC0 ou CC BY, écarter les licences NC et ND, et ajouter le crédit au tableau ci-dessus.
