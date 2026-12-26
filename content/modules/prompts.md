---
id: prompts
title: Diagnostiquer et corriger un prompt
summary: Partir de l'échec observé, trouver ce que le system prompt ne dit pas, puis choisir la technique qui répond à cet échec et pas à un autre.
minutes: 40
objectives: [A2.2, A2.3]
sources:
  - title: Prompting Claude Opus 5.6 (Claude Docs)
    url: https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-6
  - title: Prompting best practices (Claude Docs)
    url: https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices
  - title: Structured outputs (Claude Docs)
    url: https://platform.claude.com/docs/en/build-with-claude/structured-outputs
  - title: Effort (Claude Docs)
    url: https://platform.claude.com/docs/en/build-with-claude/effort
  - title: Effective context engineering for AI agents (Anthropic)
    url: https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents
---

## En une minute

- Une sortie irrégulière vient souvent d'un prompt **sous-spécifié** (*underspecified*) : il manque une information que Claude ne peut pas deviner. Il la remplace par une hypothèse, qui peut changer à chaque essai.
- Cherche quatre trous : le **périmètre**, le **format**, le **comportement**, les **cas limites**.
- Corrige en ajoutant l'information et sa raison. Une règle trop large casse des réponses qui étaient bonnes.
- Chaque technique répond à **un** motif d'échec. Le few-shot montre une forme difficile à décrire. Le thinking corrige un raisonnement faux, les structured outputs un JSON cassé, le découpage des étapes sautées.
- Les modèles récents suivent les consignes à la lettre. Un prompt trop directif, écrit pour un ancien modèle, dégrade donc leurs réponses. Et ils refusent le **prefill**, qui consistait à commencer la réponse à la place de Claude.

## Ce qu'est un prompt sous-spécifié

Prends ce system prompt, en production chez un marchand en ligne :

```text
Tu es un assistant utile. Réponds aux questions des clients.
```

Envoie trois fois le même message. Tu obtiens trois réponses, dont aucune n'est absurde.

```flow
title: Un prompt vague accepte trois réponses incompatibles
dir: TB
node m "Le client écrit\n« Mon colis est abîmé,\nje veux être remboursé »" human
node p "Claude\nsa seule consigne :\n« un assistant utile »" claude
node a "Il promet\nle remboursement" plain
node b "Il demande une photo\navant toute décision" plain
node c "Il rappelle le droit\nde la consommation" plain
m -> p
p -> a "essai 1"
p -> b "essai 2"
p -> c "essai 3"
```

Rien dans le prompt ne dit laquelle est la bonne. C'est à cela qu'on reconnaît la **sous-spécification** : deux réponses incompatibles respectent toutes les deux le prompt. Claude comble le vide avec un choix raisonnable et générique. Dans Kubernetes aussi, un champ absent du manifeste ne provoque pas d'erreur : il prend une valeur par défaut que tu n'as pas choisie.

Pour trouver les trous, donne ton prompt et trois messages réels à un collègue compétent qui ne connaît pas le projet. Chaque question qu'il pose en montre un.

### Les quatre trous

| Trou | Ce que tu observes | Question à laquelle le prompt doit répondre |
|---|---|---|
| **Périmètre** (*scope*) | Claude répond à des sujets qui ne le regardent pas, ou refuse des demandes normales | Que traite-t-il, que ne traite-t-il pas, et où envoie-t-il le reste ? |
| **Format** | La longueur, la structure ou la langue change d'un appel à l'autre | Qui lit la sortie, une personne ou un programme, et sous quelle forme ? |
| **Comportement** | Claude agit quand il devrait demander, ou l'inverse | Quand agir seul, quand demander, quel ton, pour quel public ? |
| **Cas limites** (*edge cases*) | Les cas simples sont bons, mais la réponse devient imprévisible quand une donnée manque ou se contredit | Que faire si l'information manque, si deux sources divergent, si la demande sort de l'ordinaire ? |

::: key
Avant de réécrire un prompt, nomme le trou. « Il manque la conduite à tenir quand le numéro de commande est absent » se corrige. « Le prompt n'est pas assez bon » ne se corrige pas.
:::

## La méthode : de l'échec au correctif

```flow
title: Vérifier le contexte, puis la consigne, et changer de technique en dernier
dir: TB
node s "Sorties en échec\n10 à 30 exemples réels" data
node c "L'information nécessaire\nest-elle dans le contexte ?" plain
node r "Hors du prompt\nrecherche, outil, historique" danger
node d "Consigne ambiguë ?\ndeux réponses incompatibles\nla respectent" plain
node sp "Sous-spécification\najouter la règle et sa raison" ok
node t "Consigne claire, mal suivie\nchoisir une technique" claude
node e "Rejouer les échecs\net les cas qui marchaient" code
s -> c
c -> r "non"
c -> d "oui"
d -> sp "oui"
d -> t "non"
sp -> e
t -> e
```

La méthode a quatre étapes, à suivre dans l'ordre.

1. **Regroupe les échecs par motif.** Un seul exemple ne prouve rien. Vingt réponses trop longues et deux fausses, ce sont deux problèmes.
2. **Vérifie que l'information était là.** Si la bonne politique de retour n'a jamais été mise dans le contexte, aucun prompt ne la fera apparaître. C'est un problème de **retrieval** (la recherche des documents à fournir au modèle), traité dans [le RAG](#/m/rag) et [le diagnostic par étape](#/m/diagnostic).
3. **Corrige un seul trou à la fois.** Avec deux changements simultanés, tu ne sais plus lequel a compté.
4. **Rejoue aussi ce qui marchait.** Une correction peut réparer 10 cas et en casser 15. Sans ce deuxième lot, tu ne le vois pas. La construction du jeu de tests est dans [les evals](#/m/evals).

## Corriger sans bloquer les variations valides

Voici une correction naturelle, et mauvaise. Le bot de support a promis un remboursement hors politique. L'équipe ajoute : `NE PARLE JAMAIS DE REMBOURSEMENT.` La promesse disparaît. Les clients qui demandent simplement « où en est mon remboursement ? » reçoivent maintenant un refus.

La règle décrit le symptôme (le mot « remboursement ») au lieu de la limite réelle (la décision de rembourser). Une bonne consigne trace la frontière au bon endroit et laisse libre tout ce qui est du bon côté.

```stack
title: La bonne règle bloque la décision, pas le sujet
caption: Vert : le comportement voulu. Rouge : une promesse abusive, ou une demande légitime refusée.
row "Sans règle"
seg "expliquer la politique" 1 ok "permis"
seg "donner le statut" 1 ok "permis"
seg "accorder" 1 danger "promis à tort"
row "« Ne parle jamais de remboursement »"
seg "expliquer la politique" 1 danger "refusé à tort"
seg "donner le statut" 1 danger "refusé à tort"
seg "accorder" 1 ok "bloqué"
row "« Explique et informe, la décision revient à l'équipe retours »"
seg "expliquer la politique" 1 ok "permis"
seg "donner le statut" 1 ok "permis"
seg "accorder" 1 ok "bloqué"
```

| Consigne trop large | Ce qu'elle casse | Consigne au bon niveau |
|---|---|---|
| « Ne parle jamais de remboursement » | Le suivi d'un remboursement déjà accordé | « Tu peux expliquer la politique et donner le statut d'un remboursement. Tu n'en accordes pas : la décision revient à l'équipe retours. » |
| « Réponds toujours en 3 puces » | Une réponse d'un mot, une procédure en 6 étapes | « Longueur adaptée à la question. Une procédure va en liste numérotée. » |
| « Demande toujours le numéro de commande » | Les questions générales sur les horaires | « Demande le numéro de commande quand la réponse dépend d'une commande précise. » |
| « Refuse les questions médicales » | « Ce coussin est-il lavable après une opération ? » | « Réponds sur le produit. Pour un avis de santé, renvoie vers un médecin. » |

Deux habitudes aident beaucoup :

- **Donner la raison.** « Pas de listes à puces, la réponse est lue par une synthèse vocale » permet à Claude de deviner aussi qu'il faut éviter les tableaux et les émoticônes. La règle seule ne couvre que les puces.
- **Dire quoi faire, pas seulement quoi éviter.** Une interdiction laisse ouvert tout ce qui n'est pas interdit.

::: example System prompt n° 1, avant et après
**Avant.** On observe trois symptômes : des promesses hors politique, des longueurs très variables, des réponses inventées quand la commande est introuvable.

```text
Tu es un assistant utile et professionnel. Réponds aux questions
des clients de façon claire. Sois précis. N'invente rien.
```

**Après.**

```text
Tu réponds aux clients de Boréal, une boutique de mobilier en ligne.
Ils écrivent depuis un téléphone, souvent agacés par un retard.

<perimetre>
Tu traites : suivi de commande, livraison, retours, entretien des produits.
Pour la facturation professionnelle, donne l'adresse pro@boreal.example.
</perimetre>

<decisions>
Tu peux expliquer la politique de retour et donner le statut d'un
remboursement. Tu n'accordes ni remboursement ni geste commercial :
l'équipe retours décide, car le montant dépend de l'état du produit.
</decisions>

<donnees_manquantes>
Si la réponse dépend d'une commande et que tu n'as pas son numéro,
demande-le. Si l'outil ne trouve pas la commande, dis-le et propose
un conseiller. Ne suppose jamais une date de livraison.
</donnees_manquantes>

<forme>
Commence par la réponse. Deux à quatre phrases pour une question simple,
une liste numérotée pour une procédure.
</forme>
```

« Sois précis » et « n'invente rien » ont disparu : ils ne disaient pas quoi faire. Le bloc `donnees_manquantes` les remplace par une conduite observable.
:::

Ce prompt ne **garantit** pas l'absence de remboursement : il oriente un modèle probabiliste. Si un remboursement indu coûte cher, retire l'outil `refund` ou protège-le par une limite dans le code, comme expliqué dans [les garde-fous](#/m/garde-fous). Le prompt améliore la qualité, le code impose la règle.

## Choisir la technique selon l'échec

Quand la consigne est complète et que la sortie reste mauvaise, tu changes de technique. Pars de l'échec observé.

| Motif d'échec observé | Technique adaptée | Pourquoi elle répond à cet échec |
|---|---|---|
| Aucun : la tâche est connue et la consigne claire | **Zero-shot** (une consigne sans exemple) | C'est le point de départ : moins de tokens, moins de biais |
| Le fond est bon, mais le ton, le style ou la frontière entre deux catégories varie | **Few-shot** (quelques exemples d'entrée et de sortie) | Un exemple montre une convention difficile à décrire |
| Le calcul ou la logique est faux, des conditions qui se croisent sont oubliées | **Thinking natif** et `effort` | Le modèle raisonne avant de répondre |
| Le JSON est invalide, incomplet ou entouré de texte | **Structured outputs** | La forme est imposée pendant la génération |
| Claude confond consignes, documents et données de l'utilisateur | **Balises XML** (*XML tags*) | Chaque partie a un début, une fin et un nom |
| Le vocabulaire ou le niveau d'expertise ne convient pas | **Rôle** et description du public | Le rôle fixe le registre et les priorités |
| Des étapes sont sautées dans une tâche longue, ou une erreur du début fausse la fin | **Découpage** en plusieurs appels (*prompt chaining*) | Chaque appel a un but unique et vérifiable |

```matrix
title: Une consigne incomplète se complète, une consigne complète demande une autre technique
caption: Si l'information manque dans le contexte, aucune de ces cases ne convient : corrige le retrieval ou l'outil.
x "Ce qui est raté" "la forme" "le fond"
y "Consigne" "incomplète" "complète"
tl "Structured outputs" "JSON cassé, champ manquant : le schéma impose la forme." claude
tr "Thinking, effort ou découpage" "Calcul faux, condition oubliée, étape sautée." claude
bl "Décrire le lecteur et la forme" "Avec des exemples si la convention se montre mieux qu'elle ne se dit." ok
br "Ajouter la règle et sa raison" "Cas limites, conduite à tenir quand une donnée manque." ok
```

### Zero-shot, puis few-shot

Commence sans exemple. Ajoute des exemples quand la forme attendue se montre mieux qu'elle ne se dit : un résumé « à la façon de l'équipe », une étiquette « urgent » qui a un sens propre à l'entreprise.

Un exemple est l'un des signaux les plus forts du prompt. Claude en copie la longueur, le ton et la structure, y compris ce que tu ne voulais pas transmettre. Suis donc trois règles : donne trois à cinq exemples **variés**, ajoute au moins un **cas limite**, et dis que ce sont des illustrations.

Claude peut aussi reprendre une **valeur** de l'exemple. Un e-mail modèle qui promet une livraison « sous 48 heures » peut faire réapparaître ces 48 heures chez un vrai client. Mets dans les exemples des valeurs impossibles à confondre, comme `[DÉLAI]`. Et quand une réponse contient une valeur inexpliquée, cherche-la mot pour mot dans tout ce que Claude a reçu, exemples compris, avant d'accuser le retrieval ou le modèle.

```text
<exemples>
Ces exemples montrent où passe la frontière, pas une longueur à imiter.
<exemple><ticket>Le site rame depuis ce matin</ticket><priorite>P3</priorite></exemple>
<exemple><ticket>Plus aucun paiement ne passe</ticket><priorite>P1</priorite></exemple>
<exemple><ticket>URGENT !!! changer mon logo</ticket><priorite>P4</priorite></exemple>
</exemples>
```

Le troisième exemple fait le travail : il apprend que le mot « urgent » ne décide pas de la priorité.

::: trap Un few-shot déséquilibré crée un biais
Si quatre exemples sur cinq sont étiquetés P1, Claude classe trop de tickets en P1. Vérifie la répartition des exemples avant d'accuser le modèle. Voir [les sources de biais](#/m/biais).
:::

### Faire raisonner : dans le prompt ou avec le thinking natif

Le **raisonnement guidé** (*chain-of-thought*) consiste à demander dans le prompt de raisonner par étapes avant de conclure. Le **thinking natif** fait la même chose dans des blocs séparés de la réponse, et l'`effort` en règle la profondeur (`low`, `medium`, `high`, `xhigh`, `max`).

Sur les modèles récents, préfère le thinking natif. Sur Claude Opus 5.6 et Sonnet 5.6, il est même toujours actif. Ajouter « réfléchis étape par étape » ou une balise `<scratchpad>` (brouillon) fait écrire le raisonnement une deuxième fois, dans la réponse.

```stack
title: Redemander le raisonnement, c'est le payer deux fois
caption: Tokens de sortie facturés pour la même question. Proportions illustratives.
row "Thinking natif seul"
seg "thinking" 45 claude
seg "réponse" 20 code
seg "non dépensé" 35 plain
row "Thinking natif et « réfléchis étape par étape »"
seg "thinking" 45 claude
seg "raisonnement recopié" 35 danger
seg "réponse" 20 code
```

Demander au modèle de recopier son raisonnement interne peut même déclencher un refus. Si tu veux plus de réflexion, monte l'effort. Si l'utilisateur a besoin de comprendre, demande une **courte justification** de la réponse.

Le raisonnement guidé reste utile pour décrire **sur quoi** réfléchir. « Compare la date d'achat à la date de réception avant de conclure sur le délai » apporte une connaissance métier. « Réfléchis bien » n'apporte rien. Surveille aussi les réponses limitées à un seul nombre : à effort bas ou moyen, Claude peut sauter une étape de calcul. Demande-lui alors de poser le calcul avant le résultat, confie ce calcul à du code, ou monte l'effort.

Le réglage de l'effort est traité dans [le choix du modèle et de l'effort](#/m/choix-modele-effort).

### Imposer la forme : structured outputs

Quand un programme lit la sortie, « réponds uniquement en JSON valide » marche presque toujours, donc casse de temps en temps. Les **structured outputs** contraignent la génération avec un JSON Schema :

```python
r = client.messages.create(
    model="claude-opus-5-6",
    max_tokens=4000,
    system=CONSIGNES,
    messages=[{"role": "user", "content": ticket}],
    output_config={"format": {"type": "json_schema", "schema": {
        "type": "object",
        "properties": {
            "priorite": {"type": "string", "enum": ["P1", "P2", "P3", "P4"]},
            "produit": {"type": ["string", "null"]},   # absent du ticket : null
        },
        "required": ["priorite", "produit"],
        "additionalProperties": False,
    }}},
)
if r.stop_reason != "end_turn":      # refus, max_tokens, schéma non respecté
    traiter_echec(r)
```

Cette technique a trois limites :

- Le schéma garantit la **forme**, jamais la **vérité**. Une priorité fausse reste une priorité valide.
- Prévois une place pour « je ne sais pas ». Sans `null` ni valeur `inconnu`, un champ obligatoire pousse Claude à inventer.
- Vérifie `stop_reason` avant de lire. Un refus ou une coupure à `max_tokens` peut laisser un JSON incomplet. Sur les modèles sortis après les Claude 5.5, la valeur `schema_enforcement_failed` signale les rares sorties qui ne respectent pas le schéma.

Pour des paramètres d'outil, l'équivalent est `strict: true` sur la définition de l'outil.

Une valeur fausse dans un schéma valide se corrige souvent dans la consigne. « 03/04/2026 » veut dire 3 avril à Paris et 4 mars à New York, et un champ de type date accepte les deux lectures. Écris la convention dans la consigne : dis à quoi on reconnaît chaque notation (pays, langue, en-tête du document), avec deux ou trois exemples tirés de vrais documents. Monter l'effort ou changer de modèle ne donne pas à Claude une règle que personne n'a écrite.

### Structurer : balises XML et rôle

Quand un prompt mélange consignes, contrat de 40 pages et question, une balise par partie lève l'ambiguïté : `<consignes>`, `<contrat>`, `<question>`. Les noms sont libres, choisis-les parlants et réutilise-les dans la consigne : « d'après `<contrat>` ». Avec un long document, mets-le **avant** la question.

Les balises aident Claude à distinguer les données des ordres. Elles ne forment pas une frontière de sécurité : un document piégé peut fermer la balise. Les vraies parades sont dans [l'injection et les menaces](#/m/injection-menaces).

Un rôle d'une phrase (« Tu révises des contrats de location pour des juristes ») règle le vocabulaire et les priorités. Il ne remplace pas le contexte. « Tu es un expert mondial » n'ajoute aucune connaissance.

### Découper

Un seul appel qui doit extraire, vérifier, calculer puis rédiger fait chaque étape à peu près, et personne ne voit laquelle a échoué. Le **découpage** fait un appel par étape, avec un contrôle en code entre deux appels. Il ajoute des allers-retours et de la latence. Ne découpe que si une étape intermédiaire mérite un contrôle, ou si les étapes se gênent. Les formes de workflows sont dans [les patterns](#/m/patterns).

```flow
title: Un contrôle entre deux appels arrête l'erreur avant la rédaction
dir: TB
node a "Appel 1 : extraire\nles exigences du document" claude
node v "Contrôle en code\nchaque exigence a sa page ?" code
node b "Appel 2 : rédiger\nà partir des exigences validées" claude
node h "Relancer l'extraction\npuis alerter quelqu'un" human
a -> v
v -> b "conforme"
v -> h "en échec"
```

## Ce qui change avec les modèles récents

Un prompt écrit il y a dix-huit mois compense souvent les faiblesses d'un modèle que tu n'utilises plus. Les modèles actuels suivent les consignes de près, donc ils appliquent aussi ces vieilles consignes, avec des effets non voulus.

| Vieille consigne ou vieux paramètre | Effet sur un modèle récent | Remplacement |
|---|---|---|
| `CRITIQUE : tu DOIS TOUJOURS utiliser l'outil X` | L'outil est appelé même quand il ne sert à rien | « Utilise X quand la question porte sur une commande » |
| Un script en 12 étapes pour une tâche de jugement | La réponse est rigide, moins bonne qu'avec un plan choisi par le modèle | Le but, les contraintes, la façon de vérifier |
| « Vérifie deux fois », « sois le plus exhaustif possible » | Il y a plus de tours et de tokens, souvent sans gain mesurable | Un contrôle précis (« lance les tests ») ou rien |
| « Si possible, ajoute un résumé », alors qu'il est requis | Le modèle le prend au mot, et le résumé manque parfois | « Ajoute un résumé » |
| Prefill, `tool_choice` qui force un outil | L'API renvoie une erreur 400 sur les modèles qui ne les acceptent plus | Pour le prefill, voir ci-dessous. Pour l'outil, `auto` et une consigne |
| `temperature`, `top_p`, `top_k` | L'API renvoie une erreur 400 avec la version `2026-10-21`, quel que soit le modèle | Retire ces paramètres et guide par le prompt |

Le **prefill** commençait la réponse à la place de Claude, par exemple avec `{`, pour forcer du JSON. Sur Opus et Sonnet depuis la génération 4.6, sur Haiku 5.5 et sur les Fable 5, un dernier message `assistant` renvoie une erreur 400. Les remplaçants dépendent de l'usage : structured outputs pour le JSON, une consigne « réponds sans introduction » pour supprimer un préambule, un message utilisateur pour reprendre une réponse interrompue. Des tours `assistant` **au milieu** de l'historique restent permis.

::: trap Tout supprimer est aussi une erreur
Raccourcir n'est pas le but. Garde le contexte que toi seul connais (public, règles métier, raisons) : il en faut souvent **plus**. Une procédure fragile où un seul ordre est sûr garde son script exact : migration de base, suppression, étape de conformité. On retire les consignes qui ne corrigent plus rien, puis on mesure.
:::

::: example System prompt n° 2, avant et après
Un agent de revue de code, migré tel quel vers un modèle récent. Il commente tout, relance ses recherches et coûte deux fois plus cher.

**Avant.**

```text
Tu es un expert mondial en revue de code. CRITIQUE : tu DOIS analyser
CHAQUE ligne. Réfléchis étape par étape dans <scratchpad>.
ÉTAPE 1 : liste les fichiers. ÉTAPE 2 : lis chaque fichier en entier.
ÉTAPE 3 : cherche les bugs. ÉTAPE 4 : vérifie deux fois.
Ne sois JAMAIS paresseux. Signale tout problème, même mineur.
```

**Après.**

```text
Tu relis des pull requests d'un service de paiement en Go. Tes
commentaires sont lus par l'auteur, qui décide seul de les suivre.

Signale ce qui peut casser en production : erreur ignorée, accès
concurrent, montant arrondi, secret dans un log. Le style est déjà
vérifié par le linter, donc n'en parle pas.

Pour chaque point, donne le fichier, la ligne et le scénario qui
échoue. Si tu ne peux pas décrire ce scénario, ne signale rien.
Aucun problème est une réponse normale.
```

Le premier prompt dicte une méthode et met la pression. Le second donne le contexte, la limite, la forme, et la réponse acceptable quand il n'y a rien à dire.
:::

::: case Un résumé juridique parfait à 80 %
**Situation.** Une assurance résume des dossiers de sinistre. Sur 200 dossiers, 160 résumés sont bons. Les 40 autres oublient de dire que l'expertise manque, et présentent un montant provisoire comme définitif. Le system prompt dit : « Résume le dossier en une page, avec le montant du sinistre. » L'équipe propose de passer au modèle supérieur.

**Ce qu'on élimine.** Le modèle n'est pas en cause : il réussit 160 dossiers de même difficulté. Le format non plus : la longueur d'une page est respectée partout. Le retrieval non plus : tout le dossier est dans le contexte des 40 échecs, et il indique bien « expertise en attente ».

**Le diagnostic.** Les 40 échecs ont un point commun : l'expertise n'est pas encore rendue. Le prompt exige un montant et ne dit rien du cas où il n'est pas définitif. C'est un trou de type cas limite.

**Décision.** Ajouter : « Si l'expertise n'est pas rendue, écris-le en première ligne et présente le montant comme une estimation, avec sa source. Le gestionnaire s'en sert pour provisionner : une estimation prise pour définitive fausse ses comptes. » Ajouter un exemple de dossier sans expertise. Rejouer les 40 échecs **et** les 160 succès.

**Ce qu'on n'a pas fait.** Rendre le bloc « expertise manquante » obligatoire partout aurait pollué les 160 bons résumés. Les structured outputs auraient donné un champ `montant` bien formé et tout aussi trompeur. Changer de modèle aurait coûté plus cher sans dire ce qu'il fallait écrire.
:::

## Pièges d'examen

- **« Passer à un modèle plus puissant »** ne corrige pas une consigne ambiguë. Un meilleur modèle devine mieux, mais il devine encore.
- **« Ajouter une interdiction stricte »** supprime le symptôme, mais bloque aussi des demandes légitimes. Cherche l'option qui trace la limite au bon endroit.
- **« Utiliser les structured outputs »** ne corrige pas une erreur de fond : ils ne garantissent que la forme.
- **« Ajouter des exemples »** ne corrige pas une erreur de calcul. Le few-shot transmet une convention, pas une capacité de raisonnement.
- **« Demander un raisonnement étape par étape »** n'apporte rien à un modèle qui raisonne déjà. Règle l'effort.
- **« Commencer la réponse par une accolade »** est un prefill, que les modèles récents rejettent.
- **« Écrire dans le prompt de ne jamais appeler l'outil de suppression »** ne garantit rien. Quand l'action est irréversible, retire l'outil.
- Si l'information n'était pas dans le contexte, aucune correction du prompt n'est la bonne réponse.

## Fiche de révision

| À savoir | Règle |
|---|---|
| Sous-spécification | Deux réponses incompatibles respectent le prompt |
| Quatre trous | Périmètre, format, comportement, cas limites |
| Bonne correction | Elle trace une limite précise, donne sa raison et dit quoi faire |
| Preuve | Rejoue les échecs et les cas qui marchaient avant |
| Zero-shot | C'est le point de départ |
| Few-shot | Pour une convention, un ton, une frontière entre catégories. Exemples variés et équilibrés |
| Thinking natif et effort | Pour un calcul, une logique, des conditions qui se croisent |
| Structured outputs | `output_config.format` garantit la forme, pas le fond |
| `stop_reason` | Lis-le avant de parser le JSON |
| Balises XML | Elles séparent consignes, documents et question. Ce n'est pas une sécurité |
| Rôle | Une phrase suffit. Il ne remplace jamais le contexte |
| Découpage | Pour contrôler une étape avant la suivante, au prix d'une latence plus longue |
| Consignes pour modèles récents | Moins de pression et de scripts, plus de contexte |
| Erreurs 400 des modèles récents | Prefill, outil forcé par `tool_choice` et, dès la version d'API `2026-10-21`, `temperature` |
| À garder dans un vieux prompt | Le contexte métier, les raisons, les scripts des opérations fragiles |

**Le réflexe** : l'information était-elle là ? Le prompt était-il clair ? Sinon, quelle technique répond à cet échec précis ?
