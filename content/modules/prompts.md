---
id: prompts
title: Diagnostiquer et corriger un prompt
summary: Partir de l'échec observé, trouver ce que le system prompt ne dit pas, puis choisir la technique qui répond à cet échec et pas à un autre.
intro: "Un prompt est la consigne donnée à Claude. Quand le résultat est mauvais, on cherche ce qu'elle ne dit pas avant de la réécrire."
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

- Une sortie irrégulière vient souvent d'un prompt **sous-spécifié** (*underspecified*) : il manque une information que Claude ne peut pas deviner. Claude fait alors une hypothèse, qui peut changer à chaque essai.
- Cherche quatre trous : le **périmètre** (ce que Claude traite), le **format** (la forme de la réponse), le **comportement** (quand agir, quand demander) et les **cas limites** (quoi faire si une donnée manque).
- Corrige en ajoutant l'information et sa raison. Une règle trop large casse des réponses qui étaient bonnes.
- Chaque technique répond à **un** motif d'échec. Le few-shot (quelques exemples) montre une forme difficile à décrire. Le thinking (réfléchir avant de répondre) corrige un raisonnement faux. Les structured outputs imposent la forme d'un JSON. Le découpage en plusieurs appels évite les étapes sautées.
- Les modèles récents suivent les consignes de près. Un prompt trop directif, écrit pour un ancien modèle, peut donc dégrader leurs réponses. Et depuis les modèles 4.6, l'API refuse le **prefill**, qui consistait à commencer la réponse à la place de Claude.

## Ce qu'est un prompt sous-spécifié

Prends ce system prompt, en production chez un marchand en ligne :

```text
Tu es un assistant utile. Réponds aux questions des clients.
```

Envoie trois fois le même message. Tu peux obtenir trois réponses différentes, et aucune n'est absurde.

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

Rien dans le prompt ne dit laquelle est la bonne. C'est à cela qu'on reconnaît la **sous-spécification** (*underspecification*) : deux réponses incompatibles respectent toutes les deux le prompt. Claude comble le vide avec un choix raisonnable et générique. Kubernetes fait pareil : si tu oublies `replicas` dans un Deployment, tu n'as pas d'erreur, tu as un seul Pod.

Pour trouver les trous, donne ton prompt et trois messages réels à un collègue compétent qui ne connaît pas le projet. Chaque question qu'il pose en montre un.

### Les quatre trous

| Trou | Ce que tu observes | Question à laquelle le prompt doit répondre |
|---|---|---|
| **Périmètre** (*scope*) | Claude répond à des sujets qui ne le regardent pas, ou refuse des demandes normales | Que traite Claude, que ne traite-t-il pas, et où envoie-t-il le reste ? |
| **Format** | La longueur, la structure ou la langue change d'un appel à l'autre | Qui lit la sortie, une personne ou un programme, et sous quelle forme ? |
| **Comportement** (*behavior*) | Claude agit quand il devrait demander, ou l'inverse. Le ton passe du familier au formel d'une réponse à l'autre | Quand agir seul, quand demander ? À qui Claude parle-t-il, et dans quelle situation ? |
| **Cas limites** (*edge cases*) | Les cas simples sont bons, mais Claude invente une date ou un montant quand la donnée manque | Que faire si l'information manque, si deux sources divergent, si la demande sort de l'ordinaire ? |

Deux de ces symptômes mènent souvent au mauvais remède.

- **Le ton change.** Le prompt ne nomme pas le public (*audience*), donc Claude en imagine un à chaque appel. « Sois chaleureux » aide peu, car chacun comprend ce mot à sa façon. Écris qui lit et dans quelle situation : « des clients, sur leur téléphone, souvent agacés par un retard ».
- **Claude invente.** Le prompt réclame une valeur et ne dit pas quoi répondre quand elle est absente. « N'invente rien » interdit, sans dire quoi faire à la place. Écris-le : « si la date n'est pas dans le dossier, dis-le et propose un conseiller ».

::: key
Avant de réécrire un prompt, nomme le trou. « Il manque la conduite à tenir quand le numéro de commande est absent » se corrige. « Le prompt n'est pas assez bon » ne se corrige pas.
:::

## La méthode : de l'échec au correctif

```flow
title: On vérifie le contexte, puis la consigne, et on change de technique en dernier
dir: TB
node s "Sorties en échec\n10 à 30 exemples réels" data
node c "L'information nécessaire\nest-elle dans le contexte ?" plain
node r "Corriger hors du prompt\nrecherche, outil, historique" danger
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

Suis ces étapes dans l'ordre.

1. **Regroupe les échecs par motif.** Un seul échec ne suffit pas pour voir un motif. Vingt réponses trop longues et deux réponses fausses forment deux problèmes distincts.
2. **Vérifie que l'information était là.** Si la bonne politique de retour n'a jamais été mise dans le contexte, aucun prompt ne la fera apparaître. C'est souvent un problème de **retrieval** (la recherche des documents à fournir au modèle), traité dans [le RAG](#/m/rag) et [le diagnostic par étape](#/m/diagnostic).
3. **Corrige un seul trou à la fois.** Avec deux changements simultanés, tu ne sais plus lequel a compté.
4. **Rejoue aussi ce qui marchait.** Une correction peut réparer 10 cas et en casser 15. Si tu ne rejoues que les échecs, tu ne vois pas ces 15 cas. La construction du jeu de tests est dans [les evals](#/m/evals).

## Corriger sans bloquer les variations valides

Voici une correction naturelle, et mauvaise. Le bot de support a promis un remboursement hors politique. L'équipe ajoute : `NE PARLE JAMAIS DE REMBOURSEMENT.` La promesse disparaît. Mais quand un client demande simplement « où en est mon remboursement ? », Claude refuse maintenant de répondre.

La règle décrit le symptôme (le mot « remboursement ») au lieu de la limite réelle (la décision de rembourser). Une bonne consigne trace la frontière au bon endroit et laisse libre tout ce qui est du bon côté.

La bonne règle interdit la décision, pas le sujet :

| Règle écrite | Expliquer la politique | Donner le statut | Accorder le remboursement |
|---|---|---|---|
| Aucune | permis | permis | **promis à tort** |
| « Ne parle jamais de remboursement » | **refusé à tort** | **refusé à tort** | refusé |
| « Explique et informe. L'équipe retours décide » | permis | permis | refusé |

Une révision trop rigide se reconnaît à trois signes : une interdiction générale, un gabarit unique pour des demandes différentes, ou une règle de plus à chaque incident.

| Consigne trop rigide | Ce qu'elle casse | Consigne au bon niveau |
|---|---|---|
| « Réponds toujours en 3 puces » | Une réponse d'un mot, une procédure en 6 étapes | « Longueur adaptée à la question. Une procédure va en liste numérotée. » |
| « Demande toujours le numéro de commande » | Les questions générales sur les horaires | « Demande le numéro de commande quand la réponse dépend d'une commande précise. » |
| « Refuse les questions médicales » | « Ce coussin est-il lavable après une opération ? » | « Réponds sur le produit. Pour un avis de santé, renvoie vers un médecin. » |

Deux habitudes aident :

- **Donner la raison.** « Pas de listes à puces, la réponse est lue par une synthèse vocale » aide Claude à deviner qu'il faut aussi éviter les tableaux et les émoticônes. La règle seule ne couvre que les puces.
- **Dire quoi faire, pas seulement quoi éviter.** Une interdiction laisse ouvert tout ce qui n'est pas interdit.

### La liste de règles qui grandit à chaque incident

Chaque ajout semble raisonnable. Un canapé arrive taché : une règle. Un pied manque : une autre. Au bout d'un an, la liste compte 40 lignes. Des règles se recouvrent, la situation suivante n'est pas prévue, et un modèle qui suit les consignes de près peut appliquer une règle hors du cas pour lequel tu l'as écrite. Anthropic déconseille ces longues listes de cas limites.

Remplace-les par trois éléments :

- **le principe et sa raison** : « Un défaut constaté à la livraison ouvre un dossier de retour, car le transporteur peut en être responsable. » ;
- **deux ou trois exemples variés**, choisis près de la frontière ;
- **la conduite par défaut** : « Dans le doute, demande une photo et transmets à l'équipe retours. »

Garde une règle précise quand **un seul** comportement est acceptable : une mention légale au mot près, une procédure fragile dont l'ordre compte. Pour trier une vieille liste, retire une règle, rejoue les tests, et remets-la seulement si un cas échoue de nouveau.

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

« Sois précis » et « n'invente rien » ne disaient pas quoi faire. Le bloc `donnees_manquantes` les remplace par une conduite observable.
:::

Le prompt corrigé ne **garantit** pas l'absence de remboursement : il oriente un modèle probabiliste. Si un remboursement indu coûte cher, retire l'outil qui rembourse ou protège-le par une limite dans le code, comme expliqué dans [les guardrails](#/m/garde-fous). Le prompt améliore la qualité, le code impose la règle.

## Choisir la technique selon l'échec

Quand la consigne est complète et que la sortie reste mauvaise, change de technique.

| Motif d'échec observé | Technique adaptée | Pourquoi elle répond à cet échec |
|---|---|---|
| Aucun : la tâche est connue et la consigne claire | **Zero-shot** (une consigne sans exemple) | C'est le point de départ : sans exemple, Claude lit moins de tokens et n'a rien à copier par erreur |
| Le fond est bon, le public est déjà nommé, mais le ton, le style ou la frontière entre deux catégories varie encore | **Few-shot** (quelques exemples d'entrée et de sortie) | Un exemple montre une convention difficile à décrire |
| Le calcul ou la logique est faux, des conditions qui se croisent sont oubliées | **Thinking natif** et `effort` | Le modèle raisonne avant de répondre, et l'effort règle la durée de ce raisonnement |
| Le JSON est invalide, il lui manque un champ, ou du texte l'entoure | **Structured outputs** | La forme est imposée pendant la génération |
| Claude confond consignes, documents et données de l'utilisateur | **Balises XML** (*XML tags*) | Chaque partie a un début, une fin et un nom |
| Le vocabulaire ou le niveau d'expertise ne convient pas | **Rôle** (*role prompting*) et description du public | Le rôle fixe le vocabulaire et les priorités |
| Des étapes sont sautées dans une tâche longue, ou une erreur du début fausse la fin | **Découpage** en plusieurs appels (*prompt chaining*) | Chaque appel a un but unique et vérifiable |

```matrix
title: Une consigne incomplète se complète, une consigne complète demande une autre technique
caption: Si l'information manque dans le contexte, aucune de ces cases ne convient : corrige le retrieval ou l'outil.
x "Ce qui est raté" "la forme" "le fond"
y "Consigne" "incomplète" "complète"
tl "Structured outputs" "JSON cassé, champ manquant : le schéma impose la forme." claude
tr "Thinking, effort ou découpage" "Calcul faux, condition oubliée, étape sautée." claude
bl "Décrire le lecteur et la forme" "Avec des exemples si la convention se montre mieux qu'elle ne se dit." ok
br "Ajouter la règle et sa raison" "Cas limites, conduite à tenir quand une donnée manque." ok
```

### Zero-shot, puis few-shot

Commence sans exemple. Ajoute des exemples quand la forme attendue se montre mieux qu'elle ne se dit : un résumé « à la façon de l'équipe », une étiquette « urgent » qui a un sens propre à l'entreprise.

Les exemples sont l'un des moyens les plus fiables de fixer le format, le ton et la structure. Claude peut aussi en copier ce que tu ne voulais pas, comme la longueur. Suis donc trois règles : donne trois à cinq exemples **variés**, ajoute au moins un **cas limite**, et dis que ce sont des illustrations.

Claude peut aussi reprendre une **valeur** de l'exemple. Un e-mail modèle qui promet une livraison « sous 48 heures » peut faire réapparaître ces 48 heures chez un vrai client. Mets dans les exemples des valeurs impossibles à confondre, comme `[DÉLAI]`. Et quand une réponse contient une valeur inexpliquée, cherche-la mot pour mot dans tout ce que Claude a reçu, exemples compris, avant d'accuser le retrieval ou le modèle.

```text
<exemples>
Ces exemples montrent où passe la frontière, pas une longueur à imiter.
<exemple><ticket>Le site rame depuis ce matin</ticket><priorite>P3</priorite></exemple>
<exemple><ticket>Plus aucun paiement ne passe</ticket><priorite>P1</priorite></exemple>
<exemple><ticket>URGENT !!! changer mon logo</ticket><priorite>P4</priorite></exemple>
</exemples>
```

Le troisième exemple est le plus utile : il apprend à Claude que le mot « urgent » ne décide pas de la priorité.

::: trap Un few-shot déséquilibré crée un biais
Si quatre exemples sur cinq sont étiquetés P1 (la priorité la plus haute), Claude risque de classer trop de tickets en P1. Vérifie la répartition des exemples avant d'accuser le modèle. Voir [les sources de biais](#/m/biais).
:::

### Faire raisonner : dans le prompt ou avec le thinking natif

Le **raisonnement guidé** (*chain-of-thought*) consiste à demander dans le prompt de raisonner par étapes avant de conclure. Le **thinking natif** (*adaptive thinking* sur les modèles récents, *extended thinking* sur les anciens) fait la même chose dans des blocs séparés de la réponse. Avec l'adaptive thinking, l'[effort](#/m/choix-modele-effort) en règle la profondeur : `low`, `medium`, `high`, et selon le modèle `xhigh` et `max`.

Sur les modèles récents, préfère le thinking natif. Sur Claude Opus 5.6 et Sonnet 5.6, tu ne peux même pas le couper : Claude décide, à chaque requête, s'il réfléchit et combien. Si tu ajoutes « écris ton raisonnement étape par étape » ou une balise `<scratchpad>` (brouillon), Claude peut raisonner une deuxième fois, dans la réponse. Tu paies alors deux fois.

```stack
title: Redemander le raisonnement, c'est le payer deux fois
caption: Tokens de sortie facturés pour la même question. Proportions illustratives.
row "Thinking natif seul"
seg "thinking" 45 claude
seg "réponse" 20 code
seg "non dépensé" 35 plain
row "Thinking natif et « écris ton raisonnement »"
seg "thinking" 45 claude
seg "raisonnement recopié" 35 danger
seg "réponse" 20 code
```

Cette demande peut même déclencher un refusal : un filtre de sécurité arrête la réponse. L'API donne alors la catégorie `reasoning_extraction`, possible sur tous les modèles depuis Claude 5, sauf Sonnet 5. Demande donc autre chose, selon ton besoin :

- **Plus de réflexion** : monte l'effort.
- **Une explication pour l'utilisateur** : demande une courte justification de la réponse.
- **Suivre toi-même le raisonnement** : règle `display: "summarized"` dans le paramètre `thinking`, et l'API en renvoie un résumé.

Le raisonnement guidé reste utile pour décrire **sur quoi** réfléchir. « Compare la date d'achat à la date de réception avant de conclure sur le délai » apporte une connaissance métier. « Réfléchis bien » n'en apporte aucune : cette phrase peut allonger la réflexion, mais l'effort est un réglage plus fiable.

Surveille aussi les réponses limitées à un seul nombre. À l'effort `low` ou `medium`, Opus 5.6 saute parfois une étape de calcul. Demande-lui de poser le calcul avant le résultat, dans son thinking ou avec un outil, ou monte l'effort.

**Deux cas où les étapes ont leur place dans la réponse :**

- **Le modèle répond sans réfléchir.** Sur Haiku 4.5 ou Sonnet 4.6, le thinking est coupé tant que tu ne l'actives pas. Écrire les étapes avant la conclusion laisse alors au modèle la place de calculer. Haiku 5.5 et Opus 5 permettent aussi de couper le thinking, si l'effort ne dépasse pas `high`. Mais leur demander d'écrire leur raisonnement risque un refusal. Garde plutôt leur thinking, avec un effort plus bas.
- **Le lecteur doit voir les étapes.** Un élève lit un corrigé, un gestionnaire vérifie un calcul de pénalités ligne par ligne. Les étapes font alors partie du résultat.

Demande les étapes d'abord et la réponse ensuite, dans deux balises, pour que ton code ne lise que la seconde :

```text
Écris le détail du calcul dans <etapes>, une opération par ligne.
Écris ensuite le montant seul dans <reponse>.
```

Demande « le détail du calcul », pas « ton raisonnement » : c'est la seconde formule qui risque un refusal. Ces étapes sont des tokens de sortie, facturés à chaque appel : 300 tokens d'étapes sur 100 000 appels font 30 millions de tokens par jour. Et la conclusion arrive plus tard, puisqu'elle est écrite après les étapes.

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
if r.stop_reason == "end_turn":
    # le thinking arrive avant : lis le dernier bloc de texte, pas content[0]
    texte = [b.text for b in r.content if b.type == "text"][-1]
    donnees = json.loads(texte)
else:                                # refusal, max_tokens, schéma non respecté
    traiter_echec(r)
```

Cette technique a quatre limites :

- Le schéma impose la **forme**, jamais la **vérité**. Une priorité fausse reste une priorité valide. Le schéma ne contrôle pas non plus la longueur d'un texte : vérifie-la dans ton code. Enfin, les modèles 5.5 et antérieurs peuvent changer une majuscule dans une valeur d'`enum` (une liste fermée de valeurs permises). Compare donc sans tenir compte des majuscules.
- Prévois une place pour « je ne sais pas ». Sans `null` ni valeur `inconnu`, un champ obligatoire peut pousser Claude à inventer.
- Vérifie `stop_reason`, la raison de l'arrêt, avant de lire le JSON. Un refusal ou une coupure à `max_tokens` peut laisser le JSON incomplet. Dans de rares cas, la sortie ne respecte pas le schéma. Opus 5.6 et Sonnet 5.6 peuvent alors le signaler par `schema_enforcement_failed` (sur Amazon Bedrock, par une erreur) : jette la réponse et relance l'appel. Les modèles 5.5 et antérieurs, Fable 5.2 compris, ne renvoient jamais cette valeur.
- Elle est **incompatible avec les citations** (*citations*), la fonction de l'API qui rattache chaque affirmation à son passage source. Si tu actives les citations sur tes documents et imposes un schéma dans le même appel, l'API renvoie une erreur 400, car des citations glissées dans le texte casseraient le JSON. Pour des champs avec leur source, demande une ligne par champ avec sa citation, puis construis le JSON dans ton code. Voir [l'ancrage](#/m/ancrage).

Pour des paramètres d'outil, l'équivalent est `strict: true` sur la définition de l'outil.

Une valeur fausse dans un schéma valide se corrige souvent dans la consigne. « 03/04/2026 » veut dire 3 avril à Paris et 4 mars à New York, et un champ de type date accepte les deux lectures. Écris la convention dans la consigne : dis à quoi Claude reconnaît chaque notation (pays, langue, en-tête du document), avec deux ou trois exemples tirés de vrais documents. Monter l'effort ou changer de modèle ne donne pas à Claude une règle que personne n'a écrite.

### Structurer : balises XML et rôle

Quand un prompt mélange consignes, contrat de 40 pages et question, une balise par partie lève l'ambiguïté : `<consignes>`, `<contrat>`, `<question>`. Les noms sont libres, choisis-les parlants et réutilise-les dans la consigne : « d'après `<contrat>` ». Mets un long document (à partir de 20 000 tokens environ) en tête du prompt, **avant** les consignes, les exemples et la question.

Les balises aident Claude à distinguer les données des ordres. Elles ne forment pas une frontière de sécurité : un document piégé peut fermer la balise. Les vraies parades sont dans [l'injection et les menaces](#/m/injection-menaces).

Un rôle d'une phrase (« Tu révises des contrats de location pour des juristes ») règle le vocabulaire et les priorités. Il ne remplace pas le contexte. « Tu es un expert mondial » n'ajoute aucune connaissance.

### Découper

Un seul appel qui doit extraire, vérifier, calculer puis rédiger peut négliger une étape, et le texte final ne dit pas laquelle. Le **découpage** fait un appel par étape, avec un contrôle en code entre deux appels. En échange, la réponse finale arrive plus tard. Avec le thinking, Claude enchaîne bien la plupart des étapes dans un seul appel. Découpe donc surtout quand une étape intermédiaire mérite un contrôle, ou quand l'ordre des étapes doit être imposé. Les formes de workflows sont dans [le choix du patron](#/m/patterns).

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

### Ce que chaque technique coûte au volume

Deux techniques corrigent parfois le même échec. Compare alors leur prix, multiplié par ton nombre d'appels. Sur la gamme actuelle, un token de sortie coûte cinq fois un token d'entrée. Un token relu depuis le cache en coûte au plus un dixième. Tu peux donc tout compter en tokens d'entrée :

| Technique | Ajouté à chaque appel | Équivalent en tokens d'entrée |
|---|---|---|
| 3 000 tokens d'exemples, sans cache | 3 000 × 1 | 3 000 |
| Les mêmes exemples, lus depuis le cache | 3 000 × 0,1 (0,05 sur Opus et Sonnet depuis la 5.5) | 300 (ou 150) |
| 600 tokens de thinking | 600 × 5 | 3 000 |
| Découpage : le premier appel écrit 200 tokens de plus pour le second, qui relit 2 000 tokens hors cache | 200 × 5 + 2 000 | 3 000 |

À gros volume, des exemples longs mais fixes coûtent donc peu grâce au cache. Le thinking, lui, se paie au prix de sortie à chaque appel. Les structured outputs n'ajoutent que quelques tokens d'entrée, pour décrire le format.

Le prix bas du cache suppose trois conditions. Les exemples sont **identiques** à chaque appel et placés avant le breakpoint, la marque qui termine la partie en cache. Le début commun dépasse la taille minimale du modèle, de 512 à 4 096 tokens. Et le trafic est assez dense : par défaut, le cache s'efface après cinq minutes sans lecture. Écrire dans le cache coûte 1,25 fois le prix d'entrée, mais une seule écriture sert alors à beaucoup d'appels. Le détail est dans [le prompt caching](#/m/prompt-caching).

## Ce qui change avec les modèles récents

Un prompt écrit il y a dix-huit mois compense souvent les faiblesses d'un modèle que tu n'utilises plus. Les modèles actuels suivent les consignes de près, donc ils appliquent aussi ces vieilles consignes, avec parfois des effets non voulus.

| Vieille consigne ou vieux paramètre | Effet sur un modèle récent | Remplacement |
|---|---|---|
| `CRITIQUE : tu DOIS TOUJOURS utiliser l'outil X` | L'outil risque d'être appelé même quand il ne sert à rien | « Utilise X quand la question porte sur une commande » |
| Un script en 12 étapes pour une tâche de jugement | La réponse risque d'être rigide, et moins bonne qu'avec un plan choisi par le modèle | Le but, les contraintes, la façon de vérifier |
| « Vérifie deux fois », « sois le plus exhaustif possible » | Claude fait plus d'allers-retours et dépense plus de tokens, sans savoir quand s'arrêter | Un contrôle précis (« lance les tests »). Sur Opus 5, retire la consigne : il se vérifie déjà seul |
| « Si possible, ajoute un résumé », alors qu'il est requis | Le modèle prend « si possible » au mot, et le résumé peut manquer | « Ajoute un résumé » |
| Prefill | L'API renvoie une erreur 400 depuis les modèles 4.6 | Voir sous ce tableau |
| `tool_choice` réglé sur `any` ou `tool`, qui force un tool call | L'API renvoie une erreur 400 sur Fable 5.1 et 5.2, et sur Opus et Sonnet depuis la 5.5 | `auto`, une consigne qui nomme l'outil, et un contrôle : l'appel a-t-il eu lieu ? |
| `temperature`, `top_p`, `top_k`, qui règlent la part de hasard | L'API renvoie une erreur 400 avec la version d'API `2026-10-21`, quel que soit le modèle. Avec l'ancienne version, `2023-06-01`, les modèles 4.7 et suivants n'acceptent déjà plus que la valeur par défaut | Retire ces paramètres et guide par le prompt |

Le **prefill** commençait la réponse à la place de Claude, par exemple avec `{`, pour forcer du JSON. Depuis les modèles 4.6, donc aussi sur Haiku 5.5 et les Fable 5, l'API renvoie une erreur 400 si la conversation finit par un message `assistant` à compléter. Le remplaçant dépend de l'usage : structured outputs pour le JSON, une consigne « réponds sans introduction » pour supprimer un préambule, un message utilisateur pour reprendre une réponse interrompue. Des tours `assistant` **au milieu** de l'historique restent permis.

::: trap Tout supprimer est aussi une erreur
Garde le contexte que toi seul connais (public, règles métier, raisons). Un modèle récent en demande souvent **plus**. Une procédure fragile où un seul ordre est sûr garde son script exact : migration de base, suppression, étape de conformité. Retire seulement les consignes qui ne corrigent plus rien, puis mesure.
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
- **« Ajouter des exemples du bon ton »** vient trop tôt si le prompt ne dit pas à qui Claude parle. Nomme d'abord le public.
- **« Ajouter des exemples »** n'est pas le premier remède à une erreur de calcul. Un exemple résolu peut montrer une méthode, mais le few-shot sert surtout à transmettre une convention. Commence par l'effort, ou mets le calcul dans du code.
- **« Demander un raisonnement étape par étape »** apporte peu à un modèle qui raisonne déjà. Règle l'effort.
- **« Commencer la réponse par une accolade »** est un prefill, que l'API refuse depuis les modèles 4.6.
- **« Écrire dans le prompt de ne jamais appeler l'outil de suppression »** ne garantit rien. Quand l'action est irréversible, retire l'outil.

## Fiche de révision

| À savoir | Règle |
|---|---|
| Sous-spécification | Le prompt n'en dit pas assez : deux réponses incompatibles le respectent |
| Quatre trous à chercher | Périmètre, format, comportement (agir ou demander), cas limites (donnée absente) |
| Bonne correction | Elle trace une limite précise, donne sa raison et dit quoi faire |
| Correction trop rigide | Elle interdit tout un sujet, impose un gabarit unique ou ajoute une règle par incident |
| Prouver une correction | Rejoue les échecs et les cas qui marchaient avant |
| Ton qui change | Nomme d'abord le public et sa situation. Ajoute des exemples seulement si le ton varie encore |
| Donnée inventée | Écris la conduite à tenir quand l'information manque |
| Few-shot | Montre des exemples, variés et équilibrés, pour une convention, un style ou une frontière entre catégories |
| Thinking natif et effort | Monte l'effort si Claude rate un calcul, une logique ou des conditions qui se croisent |
| Étapes écrites dans la réponse | Demande-les, avant la réponse, si le modèle ne réfléchit pas ou si le lecteur doit les vérifier |
| Coût à gros volume | Des exemples fixes se lisent en cache, au dixième du prix d'entrée ou moins. Le thinking se paie à chaque appel, au prix de sortie |
| Structured outputs | `output_config.format` impose la forme, pas le fond. Avec des citations, l'API répond 400 |
| `stop_reason` | Ne lis le JSON que si sa valeur est `end_turn` |
| Balises XML | Elles séparent consignes, documents et question. Ce n'est pas une sécurité |
| Rôle | Une phrase suffit. Il ne remplace jamais le contexte |
| Découpage | Fais plusieurs appels pour contrôler une étape avant la suivante. La réponse arrive plus tard |
| Consignes pour modèles récents | Mets moins d'ordres en majuscules et de scripts, et plus de contexte |
| Prefill (début de réponse écrit par toi) | Erreur 400 depuis les modèles 4.6 |
| Autres erreurs 400 | Forcer un outil par `tool_choice` (Fable depuis 5.1, Opus et Sonnet depuis 5.5), ou régler `temperature` avec la version d'API `2026-10-21` |

**Le réflexe** : l'information était-elle là ? Le prompt était-il clair ? Si la réponse est oui aux deux questions, quelle technique répond à cet échec précis ?
