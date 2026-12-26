---
id: hitl
title: L'humain dans la boucle
summary: Placer une validation humaine là où elle change l'issue, la rendre lisible, et laisser le reste avancer.
minutes: 38
objectives: [A5.4, D7.1]
sources:
  - title: Handle approvals and user input (Agent SDK)
    url: https://code.claude.com/docs/en/agent-sdk/user-input
  - title: Intercept and control agent behavior with hooks (Agent SDK)
    url: https://code.claude.com/docs/en/agent-sdk/hooks
  - title: Permission policies (Claude Managed Agents)
    url: https://platform.claude.com/docs/en/managed-agents/permission-policies
  - title: Elicitation (spécification MCP 2026-07-28)
    url: https://modelcontextprotocol.io/specification/2026-07-28/client/elicitation
  - title: How we built Claude Code auto mode (Anthropic)
    url: https://www.anthropic.com/research/claude-code-auto-mode
---

## En une minute

- Une validation humaine (**human in the loop**, HITL) est une ressource rare. Dépense-la sur l'**irréversible à fort enjeu**.
- Tout le reste avance : automatique, journalisé, annulable, relu après coup.
- Avant d'ajouter un gate, demande si l'action peut devenir **réversible**.
- L'humain approuve une **action exacte** avec ses paramètres, pas une intention résumée par Claude.
- Sans réponse, le défaut est le **refus**, puis l'escalade.
- La confiance que le modèle déclare ne remplace **jamais** un gate sur l'irréversible.

## Deux questions pour placer un gate

Un **gate** est un point d'arrêt : l'action attend une décision. Tu en utilises déjà. Un déploiement en préproduction part seul ; une migration destructive de base de données attend quelqu'un. Personne ne valide chaque `kubectl get`.

Deux questions suffisent. Peut-on **revenir en arrière**, en combien de temps et à quel prix ? Et si c'est faux, quel est l'**enjeu** ?

```matrix
title: Seul l'irréversible à fort enjeu mérite de bloquer l'agent
caption: Les trois autres cases avancent sans attendre personne.
x "Réversibilité" "facile à annuler" "impossible à annuler"
y "Enjeu" "faible" "élevé"
tl "Exécuter puis relire" "journal, bouton d'annulation, relecture rapide" code
tr "Gate avant l'exécution" "un humain décide sur l'action exacte" human
bl "Automatique" "journal seul" ok
br "Règle ou plafond" "limite de volume, délai d'envoi, échantillon" ext
```

| Action de l'agent | Réversible ? | Enjeu | Traitement |
|---|---|---|---|
| Lire un dossier | Rien à annuler | Faible | Automatique, droits bornés |
| Écrire un brouillon | Oui | Faible | Automatique |
| Modifier une adresse | Oui, avec l'ancienne valeur | Moyen | Automatique, journal, rollback |
| Envoyer un rappel de rendez-vous | Non | Faible | Automatique, destinataire et volume limités |
| Prélever un client, supprimer sans copie | Non, ou au prix d'un litige | Élevé | Gate avant l'exécution |
| Effacer une base de production | Non | Extrême | Retirer l'outil |

La dernière ligne compte. Un humain qui valide « effacer la production » finira un jour par se tromper. Si la tâche n'en a pas besoin, la bonne réponse est l'absence de l'outil.

L'enjeu dépend aussi des **paramètres**. Un remboursement de 8 euros et un de 8 000 euros passent par le même outil. Le gate porte donc sur une condition calculée par ton code : montant, nouveau bénéficiaire, nombre d'objets touchés.

## L'exemple officiel : six étapes, un seul gate

Le guide de l'examen Architecte propose un cas type. Un agent d'opérations traite des demandes de clients en six étapes : lire la demande, consulter le compte, rédiger le plan, changer les coordonnées, changer l'abonnement, envoyer la confirmation. L'équipe a mis une validation sur **chaque** appel d'outil. Les demandes attendent des heures.

```flow
title: Trois questions trient les six étapes, une seule garde un gate
caption: Chaque étape descend jusqu'à la réponse qui la libère. L'abonnement est la seule qu'aucune réponse ne libère.
dir: TB
node q1 "L'étape a-t-elle\nun effet réel ?" plain
node a "Étapes 1, 2 et 3\navancent seules" ok
node q2 "On peut annuler ?" plain
node b "Étape 4, coordonnées\njournal, relecture après" code
node q3 "Une règle ferme\nle risque ?" plain
node c "Étape 6, confirmation\nadresse du dossier" code
node d "Étape 5, abonnement\ngate avant la facturation" human
q1 -> a "non"
q1 -> q2 "oui"
q2 -> b "oui"
q2 -> q3 "non"
q3 -> c "oui"
q3 -> d "non"
```

Le raisonnement, étape par étape :

- **1 à 3** ne produisent aucun effet. Un gate n'y protège de rien.
- **4** se corrige : le journal garde l'ancienne valeur. On relit après coup.
- **5** facture le client tout de suite. C'est le seul effet qu'on ne reprend pas proprement. **Le gate reste ici.**
- **6** ne se rappelle pas, mais son danger est le **destinataire**. Une règle le ferme : envoi uniquement à l'adresse enregistrée au dossier.

::: note Un ajout de ce cours, absent du cas officiel
La règle a un angle mort : l'étape 4 vient peut-être de modifier cette adresse. Une demande frauduleuse choisirait alors elle-même où part la confirmation. Nous conseillons donc d'écrire à l'adresse d'**avant** la modification, ou aux deux. À l'examen, la règle « adresse enregistrée » suffit si l'énoncé ne parle pas de ce scénario.
:::

::: example Ce que le changement fait à la file d'attente
Hypothèse : 200 demandes par jour, 45 secondes par validation, deux relecteurs disponibles 6 heures chacun, soit **12 heures** de capacité.

- **Six gates** : 1 200 validations, soit **15 heures** de travail par jour. La file grandit chaque jour, sans fin.
- **Un gate**, sur les 25 % de demandes qui changent d'abonnement : 50 validations. Même à 2 minutes chacune, cela fait **1 h 40**.

L'humain passe presque trois fois plus de temps sur chaque décision, et la file disparaît. La sécurité **augmente**, car les décisions sont enfin lues.
:::

```stack
title: Six gates dépassent la capacité des relecteurs, un seul en occupe un septième
caption: Travail de validation demandé chaque jour, en minutes, pour 720 minutes de relecteurs disponibles.
row "Six gates : 900 minutes demandées"
seg "720 traitées" 720 human
seg "180 en retard" 180 danger "chaque jour"
row "Un gate : 100 minutes demandées"
seg "100" 100 human
seg "620 libres" 620 plain "pour lire vraiment"
mark "capacité"
seg " " 180 plain
```

## Rendre l'action réversible plutôt que la bloquer

Le meilleur gate est parfois celui qu'on supprime. Quatre techniques déplacent une action vers la gauche de la matrice.

| Technique | Exemple | Ce qu'il faut garantir |
|---|---|---|
| Brouillon | Claude prépare l'e-mail, un humain l'envoie dans son outil | L'agent n'a pas l'outil d'envoi |
| Délai d'effet | Le virement part dans 30 minutes, annulable | Quelqu'un est prévenu pendant le délai |
| Suppression douce | Mise à la corbeille 30 jours | La restauration est testée |
| Déploiement progressif | 1 % des objets, puis la suite | Un arrêt automatique sur un indicateur |

Un délai sans notification n'est pas une protection. Un **rollback** (le retour à l'état précédent) jamais testé non plus.

### Valider sans bloquer

La **validation asynchrone** laisse l'agent continuer pendant que l'humain regarde. Elle a deux formes.

**Après coup.** L'action réversible est faite, puis relue. On relit tout si le volume est faible, sinon un échantillon renforcé sur les cas risqués.

**En parallèle.** Une action attend son gate, et l'agent avance sur ce qui n'en dépend pas.

```seq
title: Un gate qui ne bloque pas le reste
caption: Seul le changement d'abonnement attend. Le reste du travail continue.
actor ag "Agent" claude
actor app "Ton application" code
actor hu "Relecteur" human
ag -> app "changer l'abonnement"
app -> hu "demande avec détail et échéance"
app --> ag "en attente de décision"
ag -> app "rédiger la réponse, autre dossier"
hu -> app "approuve l'action exacte"
app -> app "revérifie l'état du compte"
app --> ag "résultat de l'action"
note ag,hu "Aucune étape dépendante ne part avant" danger
```

L'e-mail « votre abonnement a changé » **dépend** du changement, donc il attend aussi.

## Ce que l'humain doit voir

Un écran qui affiche « Claude souhaite exécuter `update_plan`. Autoriser ? » ne permet pas de décider. Le relecteur a besoin de six éléments :

1. **L'action exacte** et ses paramètres, tirés de l'appel d'outil.
2. **Avant et après** : un diff, pas une description.
3. **La conséquence** : 142 euros débités aujourd'hui sur la carte du client.
4. **La preuve** : l'extrait de la demande qui la justifie, avec sa source.
5. **Ce qui sort de l'ordinaire** : premier virement vers ce compte, montant dix fois supérieur à l'habitude.
6. **Les options** : approuver, modifier, refuser avec une raison.

Les éléments 1, 2, 3 et 5 sont calculés par **ton code**. Si l'écran montre surtout un résumé écrit par Claude, une [injection](#/m/injection-menaces) peut tromper le modèle, puis le résumé trompe l'humain. L'argumentaire de l'agent peut figurer, clairement étiqueté.

::: trap Approuver une chose, exécuter une autre
Un relecteur approuve à 10 h un remboursement de 120 euros. À 10 h 20, la commande a déjà été remboursée par un collègue. L'agent exécute l'accord, et le client est payé deux fois.

L'accord porte sur les paramètres, pas sur le monde autour. Trois protections : lier l'accord à une **empreinte** des paramètres exacts, lui donner une **date d'expiration**, et **revérifier l'état** au moment d'exécuter. Si quelque chose a changé, on redemande.
:::

## La fatigue d'approbation

Plus on demande, moins on lit. Anthropic rapporte que les utilisateurs de Claude Code acceptent environ **93 %** des demandes d'autorisation. Un gate presque toujours accepté forme un réflexe : le jour du vrai problème, la main clique avant l'œil.

C'est la fatigue d'alerte que tu connais en astreinte. Le remède est le même : moins de demandes, mieux choisies.

- **Retire** les gates sur le réversible.
- **Confine** plutôt que demander. Une sandbox a réduit de 84 % les demandes dans Claude Code.
- **Remplace** les cas mécaniques par une règle : si un humain accepte toujours sous 50 euros, écris la règle.
- **Regroupe** les actions semblables avec leur total et leurs exceptions. Un lot de 80 lignes sans mise en évidence recrée le problème.

Trois mesures disent si un gate est encore lu :

| Mesure | Signal d'alarme |
|---|---|
| Taux d'accord | 99 % ou plus : le gate est inutile, ou personne ne lit |
| Temps de décision médian | 3 secondes pour un diff de 40 lignes |
| Demandes témoins | Des actions fautives, inertes, glissées dans la file et acceptées |

Le taux d'accord seul est ambigu. Les **demandes témoins** tranchent : si les relecteurs acceptent une erreur évidente sur trois, ton gate est un décor. Préviens l'équipe que ces tests existent : on évalue le dispositif, pas les personnes.

## Délais, silence et escalade

Un gate sans échéance devient une panne silencieuse. Décide quatre choses par type d'action.

1. **L'échéance**, fixée par le métier : 5 minutes en incident, 4 heures pour un changement d'abonnement.
2. **Le défaut** : sans réponse, l'action n'a **pas** lieu. Le silence ne vaut jamais accord sur l'irréversible.
3. **L'escalade** : à mi-délai, la demande passe à un second relecteur. Puis à une personne d'astreinte.
4. **La sortie propre** : à l'expiration, l'agent rend un résultat partiel et l'indique, au lieu de rester suspendu.

Choisis aussi **qui** peut approuver. Celui qui a formulé la demande ne valide pas son propre paiement. Pour les enjeux extrêmes, exige deux accords indépendants. Et l'agent ne doit jamais détenir les identifiants qui permettent d'approuver : un script qu'il lance pourrait confirmer son propre appel. Pour la répartition des rôles, voir [revue et responsabilité](#/m/revue-responsabilite).

## La confiance déclarée ne fait pas un gate

L'idée revient souvent : « Claude donne un score de confiance, et on ne demande à l'humain que sous 0,8. » Elle pose trois problèmes.

- **Le score n'est pas calibré.** Rien ne garantit que 0,9 veut dire « juste 9 fois sur 10 ».
- **Il est faux au pire moment.** Un modèle trompé par un document piégé est souvent sûr de lui.
- **Il mesure la mauvaise chose.** Une action sûre à 99 % et irréversible fait encore un dégât sur cent.

Un score peut servir à **trier** la relecture d'actions réversibles, après calibration sur des cas étiquetés, comme pour un [juge LLM](#/m/juge-llm). Pour décider d'un gate, prends des signaux calculés hors du modèle : montant, nouveauté du bénéficiaire, champ manquant, désaccord entre deux sources.

## Les implémentations

| Mécanisme | Quand l'utiliser | Limite à connaître |
|---|---|---|
| `canUseTool` (Agent SDK) | L'humain est présent, réponse en minutes | Jamais appelé pour un outil déjà autorisé, ni en mode `dontAsk` |
| Hook `PreToolUse` avec `ask` ou `defer` | Le gate dépend des arguments, ou l'attente est longue | Un hook qui plante ne bloque pas : l'appel suit le circuit normal des permissions, sauf avec `onFailure: "block"` |
| `always_ask` et `user.tool_confirmation` (Managed Agents) | Session hébergée, réponse plus tard | L'accord couvre les paramètres, pas l'état du monde |
| Elicitation MCP | Le **serveur** a besoin d'une précision | Dépend d'un serveur honnête ; ne remplace pas ton gate |

### Agent SDK : attendre, ou suspendre

`canUseTool` met l'agent en pause pendant que ton application interroge quelqu'un. L'humain peut approuver, **modifier** les paramètres ou refuser avec un message que Claude lira.

```ts
const canUseTool = async (tool, input, { signal, decisionReason }) => {
  const d = await askReviewer({ tool, decisionReason, input, diff: await diffOf(input) }, signal);
  return d.ok
    ? { behavior: "allow", updatedInput: d.input ?? input }
    : { behavior: "deny", message: d.reason };   // Claude s'adapte à la raison
};
```

::: trap Le gate qui n'est jamais appelé
`canUseTool` arrive en **dernier** : après les hooks, les règles `deny` et `ask`, le mode de permission et les règles `allow`. Si l'outil figure dans `allowedTools`, ou si le mode `bypassPermissions` est actif, l'appel est approuvé avant lui. En mode `dontAsk`, c'est l'inverse : l'appel est refusé sans que personne soit consulté. Pour une règle qui doit voir **chaque** appel, utilise un hook `PreToolUse`.
:::

Quand la réponse peut prendre des heures, ne garde pas un processus ouvert. Un hook `PreToolUse` peut répondre `defer` : le tour se termine avec la raison `tool_deferred` et l'appel en attente est décrit dans le résultat.

```seq
title: Avec defer, personne n'attend : la décision retrouve la session plus tard
caption: Entre la suspension et la reprise, aucun processus ne tourne. Un redéploiement ne perd rien.
actor ag "Agent" claude
actor hk "Hook PreToolUse" code
actor st "File d'approbation" data
actor hu "Relecteur" human
ag -> hk "appel sensible"
hk -> st "enregistre la demande"
hk --> ag "defer : le tour s'arrête"
note ag,hk "aucun processus en attente" ok
hu -> st "approuve, deux heures après"
ag -> hk "session reprise, même appel"
hk -> st "relit la décision"
hk --> ag "allow : l'outil s'exécute"
```

```ts
const billingGate = async (h) => {
  const key = sha256(h.session_id + h.tool_name + JSON.stringify(h.tool_input));
  const a = await approvals.get(key);
  if (!a) await approvals.request(key, h.tool_input, { expiresIn: "4h" });
  const permissionDecision = !a || (a.pending && !a.expired) ? "defer"
    : a.approved && !a.expired ? "allow" : "deny";   // expiré : refus
  return { hookSpecificOutput: { hookEventName: "PreToolUse", permissionDecision,
    permissionDecisionReason: a?.reason ?? "décision humaine requise" } };
};
```

La clé contient l'empreinte des paramètres : si Claude change le montant, l'ancien accord ne s'applique plus. Reprends la session **sans nouveau message** : avec un message, Claude y répond et l'appel en attente n'est pas exécuté tant que la réponse est `defer`. Un seul appel peut attendre à la fois.

### Managed Agents : la confirmation par événement

La politique se fixe par **toolset** (un groupe d'outils), puis s'ajuste outil par outil. Écris-la toujours, car la valeur par défaut varie. Sur l'API Claude, les outils intégrés et les outils custom partent en `always_allow`, donc sans aucune question, et les outils MCP en `always_ask`. Un outil custom tourne chez toi : c'est ton application qui doit lire la décision avant de l'exécuter.

Avec la politique `always_ask`, l'appel arrive avec `evaluated_permission: "ask"`, et la session s'arrête sur `requires_action`. Ton application répond par un événement.

```ts
if (event.evaluated_permission === "ask") {
  await client.beta.sessions.events.send(session.id, { events: [{
    type: "user.tool_confirmation",
    tool_use_id: event.id,               // l'id de l'événement, pas celui du bloc
    result: ok ? "allow" : "deny",
    ...(ok ? {} : { deny_message: reason }),
  }] });
}
```

Teste la permission **évaluée**, pas celle que tu as configurée. Confirmer un appel qui n'est pas en `ask` renvoie une erreur 400. La politique `auto` laisse le serveur juger chaque appel : il l'exécute, le refuse ou te le soumet. Elle réduit les demandes, mais elle ne constitue **pas** un contrôle humain.

### Elicitation MCP

Un serveur MCP peut demander une information à l'utilisateur en cours d'appel : un formulaire simple, ou une URL à ouvrir. Trois réponses existent : `accept`, `decline` (refus explicite) et `cancel` (fermé sans choisir). Ne traite pas `cancel` comme un accord. Un secret ne passe jamais par le formulaire : la spécification impose le mode URL. Et accepter d'ouvrir une URL ne prouve pas que l'opération est terminée.

## Interrompre et reprendre

L'humain doit pouvoir **arrêter** l'agent, pas seulement répondre à ses questions. L'Agent SDK offre `interrupt()`. Les Managed Agents offrent l'événement `user.interrupt` : la réponse en cours s'arrête tout de suite, mais un outil qui tourne peut retarder l'arrêt. Envoie ensuite un `user.message` qui explique la suite.

Trois précautions à la reprise :

- **L'action en cours a pu aboutir.** Interroge le système cible avant de relancer.
- **Rends l'exécution idempotente** : une même clé d'opération ne produit qu'un seul effet.
- **Relis l'historique** avant de confirmer. Après une reconnexion, une décision a peut-être déjà été envoyée.

La mécanique complète est dans [l'exécution durable](#/m/execution-durable).

::: case L'agent d'astreinte qui attendait à 3 heures du matin
**Situation.** Un agent traite des incidents sur une plateforme cloud. Il lit les métriques, redémarre des pods, revient à la version précédente, bascule la base de données et supprime des volumes. Toute action demande l'accord de l'astreinte. Délai médian de résolution : 38 minutes, dont 25 d'attente. Le taux d'accord est de 99 %.

**Ce qu'on élimine.** Laisser l'agent agir seul au-dessus de 90 % de confiance expose la base et les volumes à une erreur sûre d'elle-même. Ajouter des relecteurs raccourcit l'attente, mais garde des centaines de validations sans valeur. Tout automatiser la nuit revient à prendre le plus de risque quand personne ne regarde.

**Décision.** On classe par réversibilité.

- **Lecture, redémarrage, retour de version** : automatiques, avec un plafond de trois actions par incident, un message dans le canal et une annulation en une commande.
- **Bascule de la base** : gate. L'astreinte voit le retard de réplication, la perte de données estimée et l'effet attendu. Sans réponse en 5 minutes, on appelle la seconde personne. L'agent ne bascule jamais par défaut, et continue le diagnostic pendant l'attente.
- **Suppression de volumes** : outil retiré. Aucun incident ne l'exige dans l'urgence.

**Résultat.** Les demandes passent de 40 à 3 par semaine. Chacune arrive avec de quoi décider.

**Ce qu'on n'a pas fait.** On n'a pas supprimé le gate de la bascule, malgré ses 99 % d'accords. Une seule bascule avec du retard de réplication perd des transactions qu'aucun journal ne rendra.
:::

## Pièges d'examen

- **« Une validation à chaque étape, par prudence »** paralyse l'agent et use l'attention. Cherche la seule étape irréversible.
- **« Un seuil de confiance du modèle »** est presque toujours faux quand l'énoncé parle d'argent, de suppression ou d'envoi.
- **« Relire les actions chaque semaine »** ne convient pas à l'irréversible : on constate le dégât.
- **« Ajouter des relecteurs »** traite la capacité, pas la cause.
- Un e-mail est irréversible, mais son risque se ferme souvent par une **règle sur le destinataire**.
- Une validation humaine ne corrige pas des droits trop larges. Borne d'abord, demande ensuite. Voir [les garde-fous](#/m/garde-fous).
- Le mode `auto` et les classifieurs réduisent les demandes. Ils ne sont pas un humain.

## Fiche de révision

| À savoir | Règle |
|---|---|
| Placement | Irréversible **et** fort enjeu : gate avant l'exécution |
| Réversible, fort enjeu | Exécuter, journaliser, relire, savoir annuler |
| Irréversible, faible enjeu | Règle, plafond, échantillon |
| Inutile et destructeur | Retirer l'outil |
| Cas à six étapes | Gate sur la facturation, règle sur l'e-mail, journal pour le contact |
| Asynchrone | Seules les étapes dépendantes attendent |
| Écran de décision | Action exacte, diff, conséquence, preuve, anomalie, options |
| Validité d'un accord | Empreinte des paramètres, expiration, état revérifié |
| Silence | Refus, puis escalade |
| Fatigue | Taux d'accord, temps de décision, demandes témoins |
| Confiance déclarée | Trier le réversible après calibration, rien de plus |
| `canUseTool` | Dernier maillon ; ignoré si l'outil est déjà autorisé ou en mode `dontAsk` |
| `defer` | Suspend le tour, le processus peut s'arrêter, reprise plus tard |
| Managed Agents | Politique par toolset, ajustable outil par outil (`always_allow`, `always_ask`, `auto`) ; `evaluated_permission: "ask"`, puis `user.tool_confirmation` |
| Elicitation | `accept`, `decline`, `cancel` ; secrets en mode URL seulement |
| Interruption | Vérifier l'état réel, clé d'idempotence, puis reprendre |

**Le réflexe** : si personne ne peut annuler et que ça fait mal, un humain décide avant. Sinon, laisse avancer et garde de quoi revenir.
