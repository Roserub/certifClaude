---
id: exigences-sla
title: Exigences et SLA tenables
summary: Repérer dans un cahier des charges la promesse que l'architecture ne peut pas tenir, ou qu'une autre exigence interdit, puis la réécrire ou changer l'architecture.
intro: "Un SLA est une promesse écrite au client : disponibilité, délai, qualité. Elle doit rester tenable avec les composants choisis."
minutes: 35
objectives: [A6.1]
sources:
  - title: Data residency (Claude Docs)
    url: https://platform.claude.com/docs/en/manage-claude/data-residency
  - title: Reduce hallucinations (Claude Docs)
    url: https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations
  - title: Model deprecations (Claude Docs)
    url: https://platform.claude.com/docs/en/about-claude/model-deprecations
  - title: Service Level Objectives (Google SRE Book)
    url: https://sre.google/sre-book/service-level-objectives/
---

## En une minute

- Une promesse est tenable si elle **s'appuie** sur ton code, sur une mesure statistique ou sur le contrat d'un fournisseur. Cherche toujours lequel des trois.
- Repère les promesses intenables (*unsupportable commitments*) : 100 % d'exactitude, zéro hallucination, réponse toujours identique, délai plus court que celui du fournisseur, disponibilité au-dessus de celle des dépendances, fonction absente de la **surface** (la plateforme par laquelle tu appelles Claude), données gardées dans une région que l'architecture ne garantit pas, comportement figé pendant des années.
- Il y a deux réparations honnêtes : **clarifier l'exigence** ou **changer l'architecture**. Durcir le prompt n'en est pas une.
- Compare aussi les exigences **entre elles** : l'une peut interdire ce que l'autre suppose. Le porteur de l'exigence tranche, par écrit.
- Un engagement sur la qualité précise un taux, les demandes concernées, une durée et une méthode de mesure.
- Des dépendances en série se **multiplient** : quatre services à 99,9 % donnent environ 99,6 %.

## Trois sources de garantie

Prends trois phrases d'un même cahier des charges :

1. « Aucun remboursement de l'agent ne dépassera 100 euros. »
2. « Les réponses sont exactes dans 97 % des cas. »
3. « Le service est disponible 99,9 % du temps. »

Elles se ressemblent, mais elles ne s'appuient pas sur la même chose. La première peut être vraie **à chaque fois**, parce que l'outil de remboursement refuse tout montant supérieur, quoi que demande le modèle. Lis bien la phrase : trois remboursements de 90 euros la respectent. Si tu promets un total par client, ton code doit compter ce total. La deuxième ne sera vraie qu'**en moyenne**, sur un jeu de cas défini. La troisième dépend d'entreprises que tu ne diriges pas.

| L'exigence s'appuie sur | Exemples | Tu peux écrire |
|---|---|---|
| Ton code (garantie **par construction**) | Un plafond vérifié par l'outil, des droits, un schéma vérifié par ton code | « Jamais » ou « toujours » |
| Une **mesure** du modèle | Des réponses exactes, un ton adapté | Un taux, avec sa méthode de mesure |
| Un **tiers** | L'API, le cloud, le CRM (le logiciel qui gère les clients) | Au mieux ce que ce tiers promet, sauf si tu as prévu sa panne |

Tu connais déjà cette distinction. Un admission controller **refuse** un pod non conforme : c'est une garantie par construction. Un SLO de latence s'appuie sur une mesure. La disponibilité promise pour un service cloud vient du SLA de son fournisseur. Avec un LLM, une grande partie du comportement métier passe de la première catégorie à la deuxième, car le modèle est **probabiliste** (*non-deterministic*) : la même demande peut donner deux réponses différentes. Beaucoup de cahiers des charges sont encore écrits comme si tout relevait de la première.

La fraîcheur des données dépend, elle aussi, d'un tiers : la source. Un index reconstruit chaque nuit ne peut pas tenir une promesse « à la minute près ». Si cette promesse compte, ton code doit lire la donnée à la source au moment de répondre.

::: key
« Jamais » et « toujours » sont réservés à ce que ton code impose. Dès que la phrase parle de ce que le modèle va répondre, il faut un taux.
:::

## Les sept promesses intenables

### 1. « 100 % d'exactitude » et « zéro hallucination »

Le modèle produit un texte plausible d'après son contexte. Donner les documents, demander des citations et autoriser « je ne sais pas » réduit nettement les inventions, sans les supprimer. Même avec une citation qui pointe vers un vrai passage, Claude peut mal l'interpréter. Le module [ancrage](#/m/ancrage) détaille ces techniques.

Un client dit parfois « nos conseillers ne se trompent pas ». Mesure leur taux d'erreur. La bonne référence (*baseline*) est souvent le **processus actuel**, avec ses erreurs réelles.

### 2. « La même question donnera toujours la même réponse »

Deux appels identiques peuvent donner deux formulations, et parfois deux conclusions. Régler `temperature` à 0 n'a jamais garanti une sortie identique, et les modèles récents refusent ce réglage avec une erreur 400.

Demande ce que « identique » veut dire. Les réponses possibles mènent à des architectures différentes.

| Ce que le client veut dire | Ce qui le garantit |
|---|---|
| La même **forme** : mêmes champs, mêmes types | Structured outputs, et une validation dans ton code |
| La même **décision** pour le même dossier | Une règle métier : Claude extrait les faits, le code décide |
| Le même **texte**, au mot près | Une réponse validée, stockée et resservie, sans nouvel appel au modèle |
| Le même **sens** | Un taux d'accord mesuré sur des essais répétés |

Le [prompt caching](#/m/prompt-caching) n'aide pas ici : il garde la lecture du prompt, pas la réponse.

### 3. « Réponse complète en moins de 2 secondes, garanti »

Le temps d'une tâche est la somme de trois durées : l'attente du premier token (**time to first token**, TTFT) à chaque appel, la génération des tokens de sortie, thinking compris, puis les outils et le réseau. Le **thinking** est le raisonnement que Claude écrit avant de répondre. Si la promesse est plus courte que cette somme, écrire « réponds vite » dans le prompt n'y change rien. Il faut réduire une de ces durées, ou promettre autre chose.

```stack
title: Deux secondes suffisent pour le premier token, pas pour la réponse entière
caption: Exemple d'une demande au p95 : 95 % des demandes vont plus vite. Index : la recherche de documents. Attente : Claude n'a encore rien écrit. Ici, il répond sans thinking.
row "Aujourd'hui : 8 s au total"
seg "Index" 0.6 data "0,6 s"
seg "Attente" 1.2 plain "1,2 s"
mark "premier token : 1,8 s"
seg "Génération" 5 claude "5 s"
seg "Écriture CRM" 1.2 ext "1,2 s"
row "Promesse d'origine : réponse complète en 2 s"
seg "Budget" 2 data "2 s"
seg "il manque 6 s" 6 danger
row "Promesse réécrite : premier token en 2 s, puis streaming"
seg "Tenu" 2 ok "1,8 s sur 2"
seg "le texte s'affiche à mesure" 6 claude
```

La promesse devient tenable si elle porte sur autre chose : un premier token visible en 2 secondes pour 95 % des demandes (le 95e centile, ou p95), avec du streaming. Elle le devient aussi si l'architecture change : modèle plus rapide, sortie plus courte, ou traitement asynchrone avec notification. Tu peux enfin **limiter l'attente** par construction : au bout de 10 secondes, un timeout dans ton code coupe l'appel et sert une réponse de **fallback**, prévue d'avance. Tu garantis alors que l'utilisateur obtient quelque chose, pas que Claude a répondu.

**Une promesse de délai inclut les personnes de la chaîne.** Une banque veut promettre « tout virement contesté est traité en une heure, jour et nuit ». Claude prépare le dossier en trois minutes, mais le remboursement attend la signature d'un analyste présent de 9 h à 17 h. Une contestation du samedi soir attend toujours le lundi, même avec un modèle plus rapide. Un taux de 95 % serait trompeur, car le retard touche toujours la même catégorie de demandes. Écris un engagement par parcours : ce que le code fait seul est promis à toute heure, ce qu'une personne signe est promis dans ses horaires.

### 4. « Disponibilité supérieure à celle des dépendances »

Si chaque requête doit passer par l'API du modèle, ton service tombe avec elle. La section sur la disponibilité composée fait le calcul.

### 5. « Une fonctionnalité que la surface n'a pas »

Les plateformes n'offrent pas toutes les mêmes fonctions. Exemple : un cahier des charges impose Amazon Bedrock pour des raisons de contrat cloud, puis décrit une architecture fondée sur l'exécution de code côté serveur et la Files API d'Anthropic. Au 26 décembre 2026, la Messages API de Bedrock n'offre ni l'une ni l'autre. La liste des fonctions change souvent : vérifie-la le jour où tu signes, et note la date. Voir [surfaces et runtimes](#/m/surfaces-runtimes).

### 6. « Les données restent dans l'Union européenne »

Deux questions se cachent derrière : où se fait l'**inférence**, et où les données sont **stockées**. Sur l'API Claude, le paramètre `inference_geo` n'accepte aujourd'hui que `us` et `global`, et le stockage d'un workspace est aux États-Unis. Une exigence d'inférence dans l'Union ne peut donc pas être tenue sur cette surface, et aucune ligne de prompt n'y changera rien. Il faut une plateforme où la région se choisit par l'adresse appelée (*endpoint*) ou par le **profil d'inférence** (*inference profile*), l'identifiant qui dit dans quelles régions la requête peut être traitée. Bedrock et Google Cloud géré par Google (l'ancien Vertex AI) le permettent.

Vérifie deux détails. Le modèle voulu est-il servi dans ta région ? Au 26 décembre 2026, le profil `eu` de Bedrock sert Opus 5.5 et Sonnet 5.5, mais pas Opus 5.6 ni Sonnet 5.6. Et d'où part l'appel ? Depuis Londres ou Zurich, ce profil peut aussi traiter la requête sur place, donc hors de l'Union.

La rétention pose le même problème. Certains modèles, dont Opus 5.6, exigent par défaut 30 jours de conservation, y compris sur les plateformes cloud. Une organisation sous **zero data retention** (ZDR), l'accord où Anthropic ne garde ni prompts ni réponses, sauf exceptions (loi, abus), voit donc ses appels à ces modèles refusés. Il y a deux exceptions : elle accepte les 30 jours dans un workspace dédié, ou Anthropic a confirmé son éligibilité. Voir [conformité](#/m/conformite).

### 7. « Le comportement ne changera pas pendant cinq ans »

Les modèles ont une date de retrait (*retirement*). Après cette date, l'appel échoue. Pour un modèle public, Anthropic l'annonce au moins 60 jours avant. Bedrock et Google Cloud géré par Google fixent leurs propres dates. Tu peux figer une version, mais pas la garder pour toujours. Un contrat long doit prévoir une procédure de migration : réévaluation, seuil d'acceptation, préavis. Voir [migrer de modèle](#/m/migration-modele).

**Deux autres promesses à refuser.**

- **« Répond à tout volume, tout de suite. »** Les limites par minute de ton organisation donnent des erreurs 429, et une surcharge du service donne des 529, même à petit trafic. Fais préciser le volume et la charge de pointe, ou ajoute une file d'attente et un modèle de fallback qui a son propre quota.
- **« Connaît toujours la règle en vigueur. »** Le modèle s'arrête à sa date de coupure, et un index de documents ne vaut que son dernier rafraîchissement. Promets un âge maximal de la source et une date affichée.

::: trap La promesse qui se cache dans une phrase banale
Les notes de **discovery**, la phase où tu recueilles le besoin, ne disent pas toujours « 100 % ». Cherche les équivalents : « le bot *remplace* la validation du juriste », « aucune erreur *ne pourra* parvenir au client », « réponses *certifiées* », « en temps réel », « comme aujourd'hui, mais automatique ». Traduis chaque phrase en chiffre avant de la juger.
:::

## Deux exigences qui s'excluent

Jusqu'ici, tu as comparé chaque clause à l'architecture. Deux clauses peuvent aussi être tenables séparément et impossibles **ensemble** : ce sont des exigences contradictoires (*conflicting requirements*). La méthode tient en trois gestes :

1. À côté de chaque exigence, écris ce qu'elle **interdit** et ce qu'elle **suppose**.
2. Lis les exigences deux à deux, et cherche celle qui interdit ce que l'autre suppose.
3. Chiffre chaque arbitrage (*trade-off*), puis fais trancher la bonne personne.

| Les deux exigences | Pourquoi elles s'excluent | Arbitrages possibles |
|---|---|---|
| ZDR, et traitement par lots (Batch API) ou dépôt de fichiers (Files API) | Ces fonctions stockent : 29 jours pour un lot, jusqu'à suppression ou expiration pour un fichier | Envoyer les documents dans des appels ordinaires, au plein tarif. Ou réserver ces fonctions aux données qui peuvent être conservées |
| Une région imposée, et un modèle précis | La plateforme retenue ne sert pas ce modèle dans cette région | Un autre modèle, validé par tes evals. Ou une autre plateforme qui le sert dans la région |
| Le premier mot en une seconde, et un raisonnement long | Le thinking passe avant le texte visible | Un effort plus bas, un message d'attente, ou une réponse en deux temps |
| Des citations de l'API, et un JSON strict (*structured outputs*) | L'API refuse les deux dans le même appel : erreur 400 | Demander une ligne de texte par champ, avec sa citation, puis construire le JSON dans ton code. Ou faire deux appels |

Le troisième couple se cache le mieux, car le streaming semble le résoudre. Or le streaming affiche le texte à mesure qu'il est écrit. Pendant le thinking, il n'y a pas encore de texte, et par défaut les modèles récents ne montrent pas leur raisonnement.

```stack
title: Même en streaming, le premier mot attend la fin du thinking
caption: Valeurs d'exemple, pour la même question, à la même échelle. Un effort bas raccourcit le thinking. La qualité est donc à remesurer.
row "Raisonnement long : premier mot à 9 s"
seg "Attente" 1 plain "1 s"
seg "Thinking" 8 claude "8 s"
mark "premier mot"
seg "Texte" 3 ok "3 s"
row "Effort bas : premier mot à 2 s"
seg "Attente" 1 plain "1 s"
seg "Thinking" 1 claude "1 s"
mark "premier mot"
seg "Texte" 3 ok "3 s"
seg "" 7 plain
```

Choisis selon le besoin réel :

- **La question est simple** : baisse l'effort, le réglage qui dit à Claude combien travailler, et vérifie la qualité sur tes evals. Si l'effort bas dépasse encore la seconde, il ne suffit pas.
- **L'utilisateur veut surtout savoir que la demande est prise** : ton code affiche un message d'attente. La clause promet alors ce message en une seconde, pas la réponse.
- **Une partie de la réponse est déjà connue** : réponds en deux temps. Ton code affiche aussitôt l'état du dossier, et l'analyse de Claude arrive ensuite.

::: example Un hôpital demande deux choses contraires
Le cahier des charges dit : « aucun compte rendu conservé par le fournisseur » et « 40 000 comptes rendus classés chaque nuit, au tarif réduit des lots ». La première exigence interdit le stockage, et la seconde le suppose. L'équipe chiffre deux voies. Avec la Batch API, la nuit coûte 200 €, mais les données restent 29 jours. Avec des appels ordinaires sous ZDR, elle coûte 400 €, et il faut vérifier que le débit autorisé suffit. Le délégué à la protection des données porte la première exigence, et le directeur financier la seconde. Ils retiennent les appels ordinaires, et la décision est écrite dans le contrat avec son coût.
:::

**Qui tranche ?** Pas toi, et surtout pas en silence. Le **porteur de l'exigence** (*requirement owner*) est la personne qui en répond : le juriste pour la région, le métier pour le délai. Montre-lui la contradiction et le prix de chaque voie, puis fais écrire laquelle des deux exigences cède, avant la signature.

::: trap L'appel réussit, donc c'est permis
Sous ZDR, l'API peut accepter un appel à une fonction qui stocke. Les données suivent alors la durée de conservation de cette fonction, hors de ton accord, sans erreur pour te prévenir. Bloque ces fonctions dans ta gateway.
:::

## Calculer la disponibilité composée

Quand une requête a besoin de **tous** les composants, leurs disponibilités se multiplient : c'est la disponibilité composée (*composite availability*). Prenons un assistant client, avec des chiffres d'exercice :

| Composant sur le chemin critique (*critical path*) | Disponibilité promise par contrat |
|---|---|
| Gateway API | 99,95 % |
| Base vectorielle | 99,9 % |
| CRM | 99,9 % |
| API du modèle | 99,5 % |
| **Produit** | **99,25 %** |

0,9995 × 0,999 × 0,999 × 0,995 = 0,9925. C'est plus de sept fois l'arrêt qu'autorise un SLA à 99,9 %, sans le moindre bug. Ce calcul suppose des pannes indépendantes. Si les composants tombent en même temps, le résultat est un peu meilleur, mais il ne dépasse jamais celui du composant le plus faible.

```stack
title: Même avec un modèle de secours, on reste à trois fois l'arrêt autorisé
caption: Minutes d'arrêt sur un mois de 30 jours, pour un service qui dépend de quatre composants.
row "Tout en série, 99,25 % : 323 min"
seg "arrêt possible" 323 danger "323 min"
row "Avec un modèle de secours, 99,70 % : 130 min"
seg "arrêt possible" 130 danger "130 min"
seg "évité" 193 plain "193 min"
row "Ce qu'autorise un SLA à 99,9 % : 43 min"
seg "autorisé" 43 ok "43 min"
seg "" 280 plain
```

**Ajouter un modèle de secours aide, mais moins qu'on le croit.** Avec deux chemins vraiment indépendants à 99,5 %, le calcul naïf donne 99,9975 %. En réalité, la bascule (*failover*) échoue parfois, le quota de secours peut être trop petit, et les deux chemins partagent ta gateway et ton code. Si la bascule réussit 9 fois sur 10, le modèle et son secours atteignent ensemble 99,95 %, et le service 99,70 %. La base vectorielle et le CRM causent alors plus d'arrêts que le modèle.

Il faut donc agir sur deux points : retirer des dépendances du chemin critique, et définir ce qui compte comme **service rendu**. « Le client reçoit une réponse ou un numéro de ticket en 10 secondes » peut tenir à 99,9 %, même quand le modèle est en panne.

```flow
title: Le SLA devient tenable quand la promesse s'arrête avant le modèle
caption: Une panne du modèle, de la recherche ou du CRM retarde la réponse. Elle ne casse plus l'engagement.
dir: TB
node d "Demande" human
group s "SLA à 99,9 %" ok
node p "Gateway et file\nton code" code
node n "Numéro de ticket\nen 10 secondes au plus" ok
end
group b "Hors du SLA" plain
node m "Modèle, recherche, CRM" ext
node r "Réponse complète" claude
node h "Conseiller\nsi la panne dure" human
end
d -> p
p -> n "tout de suite"
p --> m "quand c'est disponible"
m -> r "en marche"
m --> h "en panne"
```

::: trap Un HTTP 200 n'est pas un succès
Une réponse peut arriver avec un code 200 et être inutilisable : `stop_reason: "refusal"`, sortie coupée par `max_tokens`, contenu faux. Définis ce qu'est un **succès** (*good event*) : un code 200, le `stop_reason` attendu, un schéma valide, un délai respecté. Sinon, ton SLA paraît tenu pendant que les utilisateurs se plaignent.
:::

**Le même calcul vaut pour un agent.** S'il enchaîne 20 appels qui réussissent chacun à 99,5 %, la tâche entière aboutit dans environ 90 % des cas sans reprise. Précise donc si ton engagement porte sur un appel ou sur une tâche.

## Écrire un SLO probabiliste

Le **SLI** (*indicator*) est la mesure. Le **SLO** (*objective*) est l'objectif interne. Le **SLA** (*agreement*) est l'engagement envers le client, avec une conséquence. Fixe un SLO plus strict que le SLA, pour réagir avant de devoir payer.

Un SLO sur le comportement d'un modèle comporte six éléments. S'il en manque un, on ne peut plus le vérifier ou le faire respecter.

| Élément | Question | Exemple |
|---|---|---|
| Indicateur | Qu'est-ce qu'on compte ? | Réponse correcte selon une grille de notation (*rubric*) datée |
| Population | Sur quelles demandes ? | Questions de facturation, en français |
| Seuil | Quel taux ? | Au moins 95 % |
| Fenêtre | Sur quelle durée ? | Mois glissant |
| Méthode | Qui juge, sur combien de cas ? | Un juge LLM (un modèle qui note les réponses d'un autre) évalue 1 000 échanges tirés au hasard, et une personne en relit 100 |
| Conséquence | Que se passe-t-il sous le seuil ? | Rollback vers la version précédente, et revue sous 5 jours |

Sépare aussi les erreurs selon leur gravité. Un taux global de 97 % est acceptable si les 3 % restants sont des formulations maladroites. Il ne l'est pas si ce sont de mauvais montants. Écris un seuil par **classe d'erreur**. Quand une classe doit rester à zéro, comme un calcul, un plafond ou un droit d'accès, confie-la à du code.

Un taux ne vaut que pour la population mesurée. Un taux de 95 % en français ne promet rien en finnois. Engage-toi langue par langue, et ajoute une langue au contrat quand elle a été testée.

::: example Combien de cas pour oser un chiffre
Ton évaluation donne 97 bonnes réponses sur 100 cas tirés au hasard. L'intervalle de confiance (*confidence interval*) à 95 % va d'environ 91,5 % à 99 %. Promettre 97 %, c'est jouer à pile ou face.

Avec 970 bonnes réponses sur 1 000, l'intervalle va d'environ 95,7 % à 97,9 %. Un engagement à 95 % est sous la borne basse : il tient, pour la même population.

Et « zéro hallucination sur 300 cas testés » ne prouve pas zéro. La **règle des 3/n** (*rule of three*) dit que le vrai taux d'erreur peut encore atteindre environ 3 / 300, soit 1 %, avec 95 % de confiance. Sur 50 000 échanges par mois, cela ferait jusqu'à 500 erreurs.
:::

```stack
title: Avec 100 cas, promettre 95 % est un pari. Avec 1 000 cas, il y a de la marge
caption: Chaque barre va de 90 à 100 % de bonnes réponses. La zone colorée est l'intervalle de confiance à 95 %, en rouge sous le SLA.
row "97 bonnes réponses sur 100"
seg "" 15 plain
seg "dès 91,5 %" 35 danger
mark "SLA à 95 %"
seg "jusqu'à 99 %" 40 ok
seg "" 10 plain
row "970 bonnes réponses sur 1 000"
seg "" 50 plain
mark "SLA à 95 %"
seg "" 7 plain
seg "95,7 à 97,9 %" 22 ok
seg "" 21 plain
```

## Les questions de discovery

Une promesse intenable vient souvent d'une question qu'on n'a pas posée pendant la discovery.

| Si le client dit | Demande | Ce que la réponse décide |
|---|---|---|
| « Aucune erreur » | Si une réponse sur cent est fausse, qui la voit, en combien de temps, et peut-on la rattraper ? | Contrôle en code, revue humaine, ou simple taux |
| « Toujours pareil » | Même forme, même décision, même sens ou mêmes mots ? | Schéma, règle, eval ou réponse stockée |
| « Instantané » | Premier token ou réponse complète ? À quel centile, à quelle charge ? | Streaming, modèle, asynchrone |
| « Toujours disponible » | Que fait l'utilisateur pendant une panne ? | Mode dégradé et périmètre du SLA |
| « Données en Europe » | Inférence, stockage, journaux ou support ? Loi, contrat ou préférence ? | Surface, région, contrôles |
| « Comme nos experts » | Quel est leur taux d'erreur mesuré ? | Baseline et seuil |

## Clarifier ou changer l'architecture

Commence par séparer le besoin de sa formulation. Si ce que tu as déjà couvre le besoin, clarifie l'exigence. Si le besoin est ferme et non couvert, change l'architecture. Si aucune architecture ne peut le couvrir, retire l'engagement et dis-le.

```flow
title: Une promesse intenable a trois issues, et aucune n'est un meilleur prompt
caption: Un besoin est ferme quand la loi, la sécurité ou l'argent l'impose. Sinon, reformuler suffit.
dir: TB
node p "Promesse que rien ne garantit" danger
node b "Le besoin est-il ferme ?\nloi, sécurité, argent" human
node cl "Clarifier l'exigence\ntaux, centile, périmètre" ok
node a "Une autre architecture\nle garantit-elle ?" plain
node ch "Changer l'architecture\nsurface, code, fallback" ok
node re "Retirer l'engagement\net le dire au client" danger
p -> b
b -> cl "non"
b -> a "oui"
a -> ch "oui"
a -> re "non"
```

| Situation | Réparation | Pourquoi pas l'autre |
|---|---|---|
| « 100 % exact », pour un brouillon relu par un conseiller | Clarifier : on promet un taux de brouillons acceptés sans correction | Le contrôle humain existe déjà |
| « Aucun virement au-dessus du plafond » | Changer : le service de paiement vérifie le plafond | Un taux de 99 % serait inacceptable |
| « Inférence dans l'Union », exigée par la loi, sur l'API Claude | Changer : on passe à une surface avec une région européenne | L'obligation légale ne se négocie pas |
| « 99,9 % », avec un seul fournisseur à 99,5 % | Les deux : une file rend un ticket pendant la panne, et le contrat redéfinit le service rendu | L'une sans l'autre ne suffit pas |

### Clauses avant et après

| Avant | Après |
|---|---|
| Les réponses de l'assistant sont exactes. | Sur les questions de facturation, au moins 95 % des réponses sont jugées correctes selon la grille en annexe, sur un échantillon mensuel aléatoire d'au moins 1 000 échanges. |
| L'assistant n'hallucine pas. | Chaque réponse cite un passage de la base. Sans passage pertinent, l'assistant le dit et propose un conseiller. Le taux de réponses sans appui est inférieur à 2 %, mesuré chaque mois. |
| Deux demandes identiques reçoivent la même réponse. | L'éligibilité est calculée par le moteur de règles et ne dépend pas du modèle. La formulation de l'explication peut varier. |
| Réponse en moins de 2 secondes. | Premier token affiché en 2 secondes ou moins pour 95 % des demandes, jusqu'à 50 demandes simultanées. Au-delà de 15 secondes, une réponse de fallback est servie. |
| Service disponible à 99,9 %. | 99,9 % des demandes reçoivent sous 15 secondes une réponse ou un numéro de prise en charge. Les réponses générées par le modèle ont leur propre objectif, plus bas : 99 %. |

::: case Le projet de SLA d'un assureur
**Situation.** Un assureur européen prépare un assistant sinistres. Les notes de discovery contiennent cinq points : (1) l'assistant propose une réponse, un gestionnaire la valide ; (2) aucun paiement ne part sans validation humaine ; (3) premier token affiché en 3 secondes au 95e centile, mesuré à 1,4 seconde sur le pilote ; (4) disponibilité de 99,5 % pour la prise en charge des demandes, avec file d'attente en cas de panne du modèle ; (5) la loi applicable impose que l'inférence ait lieu dans l'Union européenne. L'architecture retenue appelle l'API Claude avec `inference_geo` réglé sur `global`.

**Ce qu'on élimine.** Le point 1 ne promet aucune exactitude. Le point 2 est tenu par construction si le paiement exige une approbation côté serveur. Le point 3 a de la marge. Le point 4 ne promet que la prise en charge, et la file absorbe la panne du modèle.

**Décision.** Le point 5 est contredit par l'architecture. `global` autorise n'importe quelle région, et cette surface n'offre pas de valeur européenne. L'obligation est légale, donc on ne la reformule pas : on change de surface pour un endpoint limité à l'Union (profil `eu` de Bedrock, appelé depuis une région de l'Union, ou multi-région `eu` de Google Cloud géré par Google). On vérifie ensuite que le modèle et les fonctions prévues y sont disponibles, et on refait les mesures de latence.

**Ce qu'on n'a pas fait.** On n'a pas choisi `inference_geo: "us"` : la région serait fixée, mais ce n'est pas l'Union. On n'a pas demandé à Claude de « ne pas transférer les données » : le modèle ne choisit pas où il s'exécute. On n'a pas non plus retouché les quatre autres clauses, qui tiennent.
:::

## Pièges d'examen

- **Une seule clause peut être intenable.** Compare chaque ligne à l'architecture décrite. La plus ambitieuse en apparence est parfois tenue par du code.
- **« Ajouter une consigne au system prompt »** ne transforme jamais un taux en garantie.
- **« Prendre le modèle le plus puissant »** améliore souvent un taux, sans l'amener à 100 %. Ce choix peut aussi casser la latence ou la rétention.
- **« Activer le streaming »** pour un premier mot rapide, quand Claude réfléchit longtemps avant d'écrire.
- **« Prendre l'exigence la plus stricte »** quand deux clauses se contredisent. Leur porteur choisit, une fois les voies chiffrées.
- **« Promettre et ajuster après la signature »** transforme un problème d'architecture en pénalité contractuelle.
- **« Refuser le projet »** est rarement juste quand une clarification couvre le besoin réel.
- Un SLA sur le **service** peut dépasser le SLA du **modèle**, si un mode dégradé (*graceful degradation*) est prévu et si le contrat dit ce qui compte comme service rendu.
- Quand l'obligation est légale, clarifier ne suffit pas : il faut une architecture qui la respecte.

## Fiche de révision

| Promesse | Pourquoi elle casse | Clarification | Changement d'architecture |
|---|---|---|---|
| 100 % exact | La sortie est probabiliste | Un taux par classe d'erreur, une population, une méthode | Règle en code, revue humaine sur l'irréversible |
| Zéro hallucination | On réduit les hallucinations, on ne les supprime pas | Un taux de réponses sans appui dans les sources | Citations, droit de dire « je ne sais pas », contrôle d'ancrage |
| Réponse identique | Deux appels peuvent différer | Même forme, décision, sens ou texte ? | Schéma, moteur de règles, réponse stockée |
| Délai garanti | Les étapes s'additionnent, et quelques demandes sont bien plus lentes | Un centile, une charge, le premier token | Streaming, modèle rapide, timeout avec fallback |
| Plus disponible que ses dépendances | Les disponibilités se multiplient | Ce qui compte comme service rendu | Fallback, file, dépendances hors du chemin critique |
| Fonction absente | La surface choisie ne l'offre pas | La fonction sort du périmètre | Autre surface, ou fonction réalisée par ton code |
| Résidence, ZDR | La région ou la rétention dépend de la surface et du modèle | Inférence ou stockage ? | Surface avec une région adaptée, autre modèle |
| Tout volume | Des limites par minute (429) et des surcharges (529) existent | Volume et charge de pointe chiffrés | File d'attente, fallback au quota séparé |
| Règle toujours à jour | Le modèle et l'index ont une date | Âge maximal de la source | Rafraîchissement, date affichée |
| Comportement figé | Chaque modèle est retiré un jour | Une clause de migration | Version figée et evals de non-régression |
| Deux exigences contraires | L'une interdit ce que l'autre suppose | Laquelle cède ? Son porteur l'écrit | Autre fonction, autre modèle, deux appels ou deux temps |
| Délai jour et nuit | Une personne signe aux heures ouvrées | Quels cas passent par elle ? | Un engagement par parcours |

**Le réflexe** : pour chaque phrase, demande « sur quoi s'appuie cette promesse ? ». Si la réponse est « le modèle », écris un taux. Si c'est « un fournisseur », ne promets pas plus que lui, sauf si tu as prévu sa panne. Si c'est « mon code », tu peux dire jamais.
