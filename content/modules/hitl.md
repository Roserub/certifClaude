---
id: hitl
title: L'humain dans la boucle
summary: Placer une validation humaine là où elle change l'issue, la rendre lisible, et laisser le reste avancer.
intro: "L'humain dans la boucle est une personne qui valide certaines actions avant qu'elles partent. Toute la question est de choisir lesquelles."
minutes: 38
objectives: [A5.4, D7.1]
sources:
  - title: Handle approvals and user input (Agent SDK)
    url: https://code.claude.com/docs/en/agent-sdk/user-input
  - title: Intercept and control agent behavior with hooks (Agent SDK)
    url: https://code.claude.com/docs/en/agent-sdk/hooks
  - title: Configure permissions (Agent SDK)
    url: https://code.claude.com/docs/en/agent-sdk/permissions
  - title: Create custom subagents (Claude Code)
    url: https://code.claude.com/docs/en/sub-agents
  - title: Permission policies (Claude Managed Agents)
    url: https://platform.claude.com/docs/en/managed-agents/permission-policies
  - title: Elicitation (spécification MCP 2026-07-28)
    url: https://modelcontextprotocol.io/specification/2026-07-28/client/elicitation
  - title: Session event stream (Claude Managed Agents)
    url: https://platform.claude.com/docs/en/managed-agents/events-and-streaming
  - title: How we built Claude Code auto mode (Anthropic)
    url: https://www.anthropic.com/research/claude-code-auto-mode
  - title: Making Claude Code safer with sandboxing (Anthropic)
    url: https://www.anthropic.com/engineering/claude-code-sandboxing
  - title: Exam guide 1.1, Claude Certified Architect - Professional
    url: https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946420/Claude_Certified_Architect_-_Professional_Exam_Guide_Updated_Dec_7.pdf
---

## En une minute

- Un **humain dans la boucle** (*human in the loop*, HITL) valide, corrige ou décide à un moment précis. Son attention est rare : réserve-la aux actions **irréversibles à fort enjeu**.
- Les autres actions s'exécutent sans attendre. Tu les notes dans un journal, tu gardes de quoi annuler quand c'est possible, et tu relis après coup.
- Avant d'ajouter un **gate** (un point d'arrêt où l'action attend une décision), demande-toi si l'action peut devenir **réversible**.
- L'humain approuve une **action exacte**, avec ses paramètres, et non un résumé écrit par Claude.
- Sans réponse, la demande passe à une autre personne : c'est l'**escalade** (*escalation*). À l'échéance, l'action est **refusée**.
- Un score de confiance donné par le modèle ne remplace **jamais** un gate sur l'irréversible.

## Deux questions pour placer un gate

Tu connais sans doute déjà des gates. Un déploiement en préproduction part seul, alors qu'une migration destructive attend l'accord de quelqu'un.

Deux questions suffisent. La première porte sur la **réversibilité** (*reversibility*) : peut-on annuler l'action, en combien de temps et à quel prix ? La seconde porte sur l'**enjeu** (*stakes*) : que perd-on si l'action est une erreur ?

```matrix
title: Seul l'irréversible à fort enjeu mérite de bloquer l'agent
caption: Gate : point d'arrêt où l'action attend une décision. Les actions des trois autres cases avancent sans attendre personne.
x "Réversibilité" "facile à annuler" "impossible à annuler"
y "Enjeu" "faible" "élevé"
tl "Exécuter puis relire" "Garde un journal et de quoi annuler." code
tr "Gate avant l'exécution" "Un humain décide sur l'action exacte." human
bl "Automatique" "Un journal suffit." ok
br "Règle ou plafond" "Limite le volume et les destinataires, relis un échantillon." ext
```

| Action de l'agent | Réversible ? | Enjeu | Traitement |
|---|---|---|---|
| Lire un dossier | Rien à annuler | Faible | Automatique, avec des droits limités |
| Écrire un brouillon | Oui | Faible | Automatique |
| Modifier une adresse | Oui, si l'on garde l'ancienne valeur | Moyen | Automatique, avec un journal qui garde l'ancienne valeur |
| Envoyer un rappel de rendez-vous | Non | Faible | Automatique, avec des destinataires et un volume limités |
| Prélever un client ou supprimer sans copie | Non, ou au prix d'un litige | Élevé | Gate avant l'exécution |
| Effacer une base de production | Non | Extrême | Outil retiré à l'agent |

Effacer une base de production est un cas à part. Un humain qui valide « effacer la production » peut un jour se tromper. Si la tâche n'a pas besoin de cet outil, ne le donne pas à l'agent.

L'enjeu dépend aussi des **paramètres**. Un remboursement de 8 euros et un remboursement de 8 000 euros passent par le même outil. Le gate porte donc sur une condition calculée par ton code : montant, nouveau bénéficiaire, nombre d'objets touchés.

## L'exemple officiel : six étapes, un seul gate

Le guide de l'examen Architecte donne cette question d'exemple. Un agent d'opérations traite des demandes de clients en six étapes : lire la demande, consulter le compte, rédiger le plan, changer les coordonnées, changer l'abonnement, envoyer la confirmation. L'équipe a mis une validation sur **chaque** tool call. Les demandes attendent en moyenne plusieurs heures.

```flow
title: Trois questions trient les six étapes, et seule l'étape 5 garde un gate
caption: Chaque étape descend jusqu'à la réponse qui la laisse avancer. Le changement d'abonnement n'en trouve aucune : il attend un humain.
dir: TB
node q1 "Effet réel ?\nl'étape change ou envoie\nquelque chose" plain
node a "Étapes 1, 2 et 3\nlire, consulter, rédiger" ok
node q2 "Effet annulable ?\nsans dommage" plain
node b "Étape 4, coordonnées\njournal et relecture" code
node q3 "Une règle suffit ?\npour écarter le risque" plain
node c "Étape 6, confirmation\nseulement à l'adresse du dossier" code
node d "Étape 5, abonnement\ngate avant la facturation" human
q1 -> a "non"
q1 -> q2 "oui"
q2 -> b "oui"
q2 -> q3 "non"
q3 -> c "oui"
q3 -> d "non"
```

Voici le raisonnement :

- **Les étapes 1 à 3** ne produisent aucun effet, et **l'étape 4** se corrige, car le journal garde l'ancienne valeur.
- **L'étape 5** facture tout de suite le client, au prorata (*pro-rated charge*). L'agent ne peut pas annuler cet effet, et aucune règle n'écarte le risque. **Le gate reste ici**, avant l'exécution (*pre-execution gate*).
- **L'étape 6** envoie un e-mail, qu'on ne peut pas reprendre. Mais le danger vient du **destinataire**, et une règle suffit à l'écarter : le message part uniquement à l'adresse enregistrée au dossier.

Le guide écarte aussi un gate posé sur le **plan** seul (étape 3). Chaque demande attendrait encore, et l'exécution peut s'écarter du plan relu.

::: note Un ajout de ce cours, absent du cas officiel
La règle « adresse enregistrée » a un angle mort : l'étape 4 vient peut-être de modifier cette adresse. Un fraudeur choisirait alors lui-même où part la confirmation. Écris donc à l'adresse d'**avant** la modification, ou aux deux. À l'examen, la règle simple suffit si l'énoncé ne parle pas de ce scénario.
:::

::: example Ce que le changement fait à la file d'attente
Suppose 200 demandes par jour, 45 secondes par validation et deux relecteurs disponibles 6 heures chacun, soit **12 heures** de capacité.

- **Avec six gates**, il faut 200 × 6 = 1 200 validations de 45 secondes, soit **15 heures** de travail par jour. La file grandit chaque jour.
- **Avec un seul gate**, sur les 25 % de demandes qui changent l'abonnement, il reste 50 validations. Même à 2 minutes chacune, cela fait 100 minutes, soit **1 h 40**.

Chaque décision reçoit presque trois fois plus de temps, et la file se vide chaque jour. Le contrôle devient **plus sûr**, car le relecteur a enfin le temps de lire.
:::

```stack
title: Six gates dépassent la capacité des relecteurs, un seul n'en prend qu'un septième
caption: Minutes de validation demandées chaque jour. Les deux relecteurs peuvent en traiter 720. En pointillé, la place du retard : avec un seul gate, il n'y en a pas.
row "Six gates : 900 minutes demandées"
seg "720 traitées" 720 human
mark "capacité : 720"
seg "180 en retard" 180 danger "chaque jour"
row "Un gate : 100 minutes demandées"
seg "100 traitées" 100 human
seg "620 libres" 620 ok "du temps en réserve"
mark "capacité : 720"
seg " " 180 plain
```

## Rendre l'action réversible plutôt que la bloquer

Le meilleur gate est parfois celui qu'on supprime. Quatre techniques rendent une action plus facile à annuler.

| Technique | Exemple | Ce qu'il faut garantir |
|---|---|---|
| Brouillon (*draft*) | Claude prépare l'e-mail, et un humain l'envoie depuis sa messagerie | L'agent n'a pas l'outil d'envoi |
| Délai avant effet | Le virement part dans 30 minutes et reste annulable d'ici là | Quelqu'un est prévenu pendant le délai |
| Suppression réversible (*soft delete*) | Le fichier reste 30 jours à la corbeille | La restauration est testée |
| Déploiement progressif (*staged rollout*) | L'agent modifie 1 % des objets, puis le reste | Un indicateur dégradé arrête tout automatiquement |

Un délai dont personne n'est prévenu ne protège pas. Un **rollback** (le retour à l'état précédent) jamais testé ne protège pas non plus.

### Valider sans bloquer

La **validation asynchrone** (*asynchronous review*) laisse l'agent continuer pendant que l'humain examine l'action. Elle a deux formes.

**Après coup** (*post-execution review*), l'action réversible est faite, puis relue. On relit tout si le volume est faible. Sinon, on relit un échantillon, avec davantage de cas risqués.

**En parallèle**, une action attend son gate, et l'agent avance sur ce qui n'en dépend pas. Pour cela, ton outil répond tout de suite « en attente de décision », au lieu de garder l'agent en pause.

```seq
title: Un gate n'arrête que l'action concernée et ce qui en dépend
caption: Cas d'un changement d'abonnement. En pointillé, les réponses de ton application.
actor ag "Agent" claude
actor app "Ton application" code
actor hu "Relecteur" human
ag -> app "demande à changer l'abonnement"
app -> hu "transmet le détail et l'échéance"
app --> ag "en attente de décision"
ag -> app "avance sur un autre dossier"
note ag,hu "L'e-mail de confirmation attend aussi" danger
hu -> app "approuve l'action exacte"
app -> app "revérifie, puis exécute"
app --> ag "résultat du changement"
ag -> app "envoie l'e-mail de confirmation"
```

## Ce que l'humain doit voir

Un écran qui affiche « Claude souhaite exécuter `update_plan`. Autoriser ? » ne permet pas de décider. Le relecteur a besoin de six éléments :

1. **L'action exacte** et ses paramètres, tirés du tool call.
2. **L'état avant et après**, sous forme de diff plutôt que de description.
3. **La conséquence**, par exemple 142 euros débités aujourd'hui sur la carte du client.
4. **La preuve**, c'est-à-dire l'extrait qui justifie l'action, avec sa source.
5. **Ce qui sort de l'ordinaire**, par exemple un premier virement vers ce compte ou un montant dix fois supérieur à l'habitude.
6. **Les options** : approuver, modifier, refuser avec une raison.

Fais calculer l'action, l'avant et l'après, la conséquence et les anomalies par **ton code**. Si l'écran montre surtout un résumé écrit par Claude, une [injection](#/m/injection-menaces), c'est-à-dire un texte piégé, peut tromper le modèle, et son résumé trompe alors l'humain. L'explication de l'agent peut figurer à l'écran, si elle est clairement présentée comme telle.

::: trap Un accord juste à 10 h, faux à 10 h 20
Un relecteur approuve à 10 h un remboursement de 120 euros. À 10 h 20, un collègue a déjà remboursé la commande. L'agent exécute l'action approuvée, et le client est remboursé deux fois.

L'accord porte sur les paramètres, pas sur l'état du système au moment d'exécuter. Applique trois protections : lie l'accord à une **empreinte** (*hash*) des paramètres exacts, donne-lui une **date d'expiration** et **revérifie l'état du système** avant d'exécuter. Si quelque chose a changé, redemande un accord.
:::

## La fatigue d'approbation

Plus les demandes sont nombreuses, moins on les lit : c'est la **fatigue d'approbation** (*approval fatigue*). Anthropic rapporte que les utilisateurs de Claude Code acceptent **93 %** des demandes d'autorisation. Accepter peut devenir un réflexe : le jour du vrai problème, on clique avant d'avoir lu.

Comme pour les alertes d'astreinte, le remède est d'envoyer moins de demandes, mieux choisies.

- **Retire** les gates sur les actions réversibles.
- **Confine** l'agent dans une sandbox au lieu de tout demander. Chez Anthropic, elle a réduit de 84 % les demandes d'autorisation de Claude Code.
- **Remplace** les décisions mécaniques par une règle. Si un humain accepte toujours les montants sous 50 euros, écris cette règle dans le code.
- **Regroupe** les actions semblables, avec leur total et leurs exceptions en tête. Un lot de 80 lignes où rien ne ressort recrée le problème.

Trois mesures aident à voir si un gate est encore lu. Les chiffres sont des exemples, à adapter à ton cas :

| Mesure | Signal d'alarme |
|---|---|
| Taux d'accord | Il atteint 99 % : le gate est peut-être inutile, ou plus personne ne lit |
| Temps de décision médian | Il est de 3 secondes pour un diff de 40 lignes |
| Demandes témoins (*seeded errors*) acceptées | Des relecteurs acceptent ces fausses demandes, fautives mais sans effet réel, glissées dans la file |

Le taux d'accord seul est ambigu, et les **demandes témoins** lèvent le doute. Si les relecteurs acceptent une erreur évidente sur trois, ton gate laisse passer trop de choses. Préviens l'équipe que ces tests existent : on évalue le dispositif, pas les personnes.

## Délais, silence et escalade

Un gate sans échéance peut devenir une panne silencieuse. Fixe quatre choses pour chaque type d'action.

1. **L'échéance.** Le métier la choisit : 5 minutes pendant un incident, 4 heures pour un changement d'abonnement.
2. **Le comportement par défaut.** Sans réponse, l'action n'a **pas** lieu. Pour une action irréversible, le silence ne vaut jamais accord.
3. **L'escalade.** À mi-délai, la demande passe à un second relecteur, puis à une personne d'astreinte.
4. **La fin de l'attente.** À l'expiration, l'agent rend un résultat partiel et le signale, au lieu de rester suspendu.

Choisis aussi **qui** peut approuver. La personne qui demande un paiement ne le valide pas elle-même. Pour les enjeux extrêmes, exige deux accords indépendants. Enfin, l'agent ne doit jamais détenir les identifiants qui permettent d'approuver, car un script qu'il lance pourrait valider ses propres appels. Pour la répartition des rôles, voir [revue et responsabilité](#/m/revue-responsabilite).

## La confiance déclarée ne fait pas un gate

Une idée revient souvent : « Claude donne un score de confiance (*self-reported confidence*), et on ne consulte l'humain qu'en dessous de 0,8. » Cette idée pose trois problèmes.

- **Le score n'est pas calibré.** Rien ne garantit que 0,9 veut dire « juste 9 fois sur 10 ».
- **Il se trompe au pire moment.** Un modèle trompé par un document piégé peut se déclarer très sûr de lui.
- **Il ignore l'enjeu.** Même si l'agent a raison 99 fois sur 100, il reste en moyenne une action sur cent dont le dégât ne se répare pas.

Un score peut servir à **trier** la relecture d'actions réversibles, après calibration : tu le compares à des cas dont tu connais la bonne réponse, comme pour un [LLM-as-judge](#/m/juge-llm). Pour déclencher un gate, prends des signaux calculés hors du modèle : le montant, un bénéficiaire nouveau, un champ manquant ou un désaccord entre deux sources.

## Les implémentations

| Mécanisme | Quand l'utiliser | Limite à connaître |
|---|---|---|
| `canUseTool` (Agent SDK), la fonction qui demande un accord | L'humain est présent et répond en quelques minutes | En général, elle n'est pas appelée pour un outil déjà autorisé, ni en mode `dontAsk`, qui refuse au lieu de demander |
| Hook `PreToolUse` (ton code, lancé avant chaque appel d'outil), qui répond `ask` (demander) ou `defer` (suspendre) | Le gate dépend des paramètres, ou l'attente est longue | Par défaut, si le hook plante, l'appel continue vers les règles de permission. Avec `onFailure: "block"`, il est bloqué |
| `always_ask` et `user.tool_confirmation` (Managed Agents) | La session est hébergée, et la réponse peut venir plus tard | L'accord porte sur les paramètres, pas sur l'état du système |
| Elicitation MCP, une question posée par le MCP server | Le **serveur** a besoin d'une précision | Le serveur peut mentir ou ne rien demander. Elle ne remplace pas ton gate |

### Agent SDK : attendre, ou suspendre

`canUseTool` est une fonction de ton application. Elle met l'agent en pause pendant que quelqu'un décide. L'humain peut approuver, **modifier** les paramètres ou refuser avec un message que Claude lira. Dans ce code, `askReviewer` et `diffOf` sont à écrire.

```ts
const canUseTool = async (tool, input, { signal, decisionReason }) => {
  const d = await askReviewer({ tool, decisionReason, input, diff: await diffOf(input) }, signal);
  return d.ok
    ? { behavior: "allow", updatedInput: d.input ?? input }
    : { behavior: "deny", message: d.reason };   // Claude lit la raison
};
```

::: trap Le gate qui n'est jamais appelé
`canUseTool` arrive en **dernier** : après les hooks, les règles `deny` et `ask`, le permission mode et les règles `allow`. Si l'outil figure dans `allowedTools` (les outils autorisés d'avance), ou si le mode `bypassPermissions` (presque aucune demande) est actif, l'appel est en général approuvé avant. En mode `dontAsk`, c'est l'inverse : un appel que rien n'autorise est refusé sans que personne soit consulté. Pour une règle qui doit voir **chaque** appel, utilise un hook `PreToolUse`.
:::

Quand la réponse peut prendre des heures, ne garde pas un processus ouvert. Un hook `PreToolUse` peut répondre `defer`. L'appel est alors suspendu : le tour se termine avec la raison `tool_deferred`, et le résultat décrit l'appel en attente. Cette réponse demande un mode non interactif, comme l'Agent SDK ou `claude -p`. Dans un terminal interactif, l'appel suit le circuit normal des permissions.

```seq
title: Avec defer, aucun processus n'attend la décision
caption: Le hook, exécuté avant l'outil, répond defer pour suspendre l'appel, puis allow pour l'autoriser. La session est enregistrée dans un fichier : garde-le sur un stockage durable, pour qu'il survive à un redéploiement.
actor ag "Agent" claude
actor hk "Hook PreToolUse" code
actor st "File d'approbation" data
actor hu "Relecteur" human
ag -> hk "appel sensible"
hk -> st "enregistre la demande"
hk --> ag "defer : le tour s'arrête"
note ag,hk "Aucun processus en attente" ok
hu -> st "approuve, deux heures après"
ag -> hk "même appel, session reprise"
hk -> st "relit la décision"
hk --> ag "allow : l'outil s'exécute"
```

Dans ce code, `sha256` (l'empreinte) et `approvals` (la file d'approbation) sont à écrire :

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

La clé contient l'empreinte des paramètres. Si Claude change le montant, l'ancien accord ne s'applique plus. Marque aussi l'accord comme utilisé dès que tu réponds `allow`, sinon un second appel identique passerait sans demande.

Trois règles pour `defer` :

- Reprends la session **sans nouveau message**. Si tu en ajoutes un alors que le hook renvoie encore `defer`, Claude répond à ce message sans exécuter l'appel.
- Un seul appel peut attendre à la fois. Les autres appels suspendus sont refusés, et Claude doit les refaire.
- `allow` évite la demande d'accord, mais une règle `deny` ou `ask` s'applique toujours.

### Managed Agents : la confirmation par événement

La politique de permission dit si un appel attend un accord. Elle se fixe par **toolset** (un groupe d'outils), puis s'ajuste outil par outil. Pour un custom tool (un outil exécuté par ton application), elle est dans sa définition. Écris-la toujours, car la valeur par défaut varie selon l'outil et la plateforme. Sur l'API Claude, les outils intégrés et les custom tools sont par défaut en `always_allow`, donc exécutés sans question. Les outils MCP sont en `always_ask`, donc soumis à un accord. Pour un custom tool, ton application doit lire la décision avant d'agir.

Avec la politique `always_ask`, l'événement qui décrit l'appel porte `evaluated_permission: "ask"`. La session s'arrête sur `requires_action` quand il ne lui reste rien d'autre à faire. Ton application peut répondre sans attendre cet arrêt, avec cet événement :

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

Teste la permission **évaluée**, pas celle que tu as configurée. Confirmer un appel qui n'est pas en `ask` renvoie une erreur 400. La politique `auto` laisse le serveur juger chaque appel : il l'autorise, le refuse ou te le soumet. Cette politique réduit les demandes, mais ce n'est **pas** un contrôle humain. Garde `always_ask` pour un outil dont une personne doit approuver chaque appel.

### Elicitation MCP

Pendant un appel, un MCP server peut demander une information à l'utilisateur, par un formulaire simple ou par une URL à ouvrir. Le client doit prendre cette fonction en charge. Trois réponses existent : `accept` (l'utilisateur accepte), `decline` (il refuse) et `cancel` (il ferme sans choisir). Ne traite pas `cancel` comme un accord. Un secret (mot de passe, clé, token, moyen de paiement) ne passe jamais par le formulaire : la spécification impose le mode URL. Enfin, accepter d'ouvrir une URL ne prouve pas que l'opération est terminée.

### Chercher les chemins qui évitent le gate

Tu veux protéger une **action**, mais tu poses souvent le gate sur un **outil**. Si l'action peut passer par un autre chemin, elle s'exécute sans demande. Pour chaque action sensible, cherche ces cinq voies.

| Voie | Pourquoi elle évite le gate | Comment la fermer |
|---|---|---|
| **Règle d'autorisation large** : `allowedTools`, règle `allow`, bouton « toujours autoriser » | L'appel est approuvé avant `canUseTool` | Gate dans un hook `PreToolUse`, avec `onFailure: "block"` |
| **Outil équivalent** : Bash, second outil MCP, appel HTTP | Le gate surveille le nom d'un outil, pas l'effet | Contrôle dans le service qui agit, et identifiants hors de portée de l'agent |
| **Subagent** | Sans liste `tools`, il hérite de presque tous les outils du parent. Son mode de permission (`permissionMode`) peut aussi être plus permissif que celui du parent | Liste `tools` courte, et gate dans un hook, qui voit aussi les appels des subagents |
| **Reprise automatique** : retry, session reprise | L'action repart avec l'ancien accord | Accord à usage unique, lié aux paramètres exacts, et idempotency key (numéro unique par opération) contre le doublon |
| **Changement de mode** en cours de session, avec `setPermissionMode` | `acceptEdits` ou `bypassPermissions` approuve des appels que le mode précédent soumettait à un accord | Règle `deny` ou hook, qui valent dans tous les modes, et droit de changer de mode réservé à ton code |

La voie de l'outil équivalent s'oublie facilement. Un hook qui vise `mcp__billing__refund` ne voit pas un script Bash qui appelle la même API de paiement. Le service, lui, voit passer tous les chemins. Fais-lui exiger une preuve d'accord signée, que seul ton écran de validation délivre. Un appel sans accord échoue alors, d'où qu'il vienne. Le hook reste utile, car il arrête l'action plus tôt et l'explique à Claude.

Finis par un test. En préproduction, tente l'action par chacune des cinq voies : l'outil sous une règle `allow`, un script Bash, un subagent, une session reprise avec un accord déjà utilisé, un passage en `bypassPermissions`. Avec un remboursement de 1 €, tu dois compter cinq arrêts et zéro euro parti. Rejoue ce test à chaque nouvel outil, nouveau MCP server ou nouveau mode.

## Interrompre et reprendre

L'humain doit pouvoir **arrêter** l'agent, pas seulement répondre à ses questions. L'Agent SDK offre `interrupt()`, mais seulement si tu lui envoies les messages en streaming. Les Managed Agents offrent l'événement `user.interrupt` : la réponse en cours s'arrête tout de suite, mais un outil qui tourne peut retarder l'arrêt. Envoie ensuite un `user.message` qui explique la suite.

Trois précautions à la reprise :

- **Vérifie l'action en cours**, car elle a pu aboutir. Interroge le système cible avant de relancer.
- **Rends l'exécution idempotente** : si le service accepte une idempotency key, deux appels avec la même clé ne produisent qu'un seul effet.
- **Relis l'historique** avant de confirmer. Après une reconnexion, une décision a peut-être déjà été envoyée.

Voir aussi [l'exécution durable](#/m/execution-durable).

::: case L'agent d'astreinte qui attendait à 3 heures du matin
**Situation.** Un agent traite des incidents sur une plateforme cloud. Il peut lire les métriques, redémarrer des pods, revenir à la version précédente, basculer la base de données et supprimer des volumes. Toute action demande l'accord de l'astreinte. Le délai médian de résolution est de 38 minutes, dont 25 minutes d'attente. Le taux d'accord est de 99 %.

**Ce qu'on élimine.** Laisser l'agent agir seul quand il se dit sûr à plus de 90 % est trop dangereux, car une seule erreur peut détruire la base ou les volumes. Ajouter des relecteurs raccourcit l'attente, mais laisse chaque semaine des dizaines de validations inutiles. Tout automatiser la nuit revient à prendre le plus de risque quand personne ne regarde.

**Décision.** On classe les actions selon leur réversibilité et leur enjeu.

- **Lecture, redémarrage, retour de version** : automatiques, avec un plafond de trois actions par incident et un message dans le canal. Un redémarrage ne s'annule pas, mais son enjeu est faible. Un retour de version s'annule en une commande.
- **Bascule de la base** : gate. L'astreinte voit le retard de réplication, la perte de données estimée et l'effet attendu. Sans réponse en 5 minutes, on appelle la seconde personne. Sans accord, l'agent ne bascule jamais. Il continue le diagnostic pendant l'attente.
- **Suppression de volumes** : outil retiré. Aucun incident ne l'exige dans l'urgence.

Les demandes passent de 40 à 3 par semaine, et chacune arrive avec de quoi décider.

**Ce qu'on n'a pas fait.** On n'a pas supprimé le gate de la bascule, malgré les 99 % d'accords. Une seule bascule avec du retard de réplication peut perdre des transactions pour de bon.
:::

## Pièges d'examen

- **« Une validation à chaque étape, par prudence »** paralyse l'agent et use l'attention. Cherche l'étape irréversible à fort enjeu.
- **« Un seuil de confiance du modèle »** est presque toujours faux quand l'énoncé parle d'argent, de suppression ou d'envoi.
- **« Relire les actions chaque semaine »** ne convient pas à l'irréversible : on ne fait que constater le dégât.
- **« Valider seulement le plan »** retarde chaque demande, et l'agent peut ensuite s'écarter du plan relu.
- **« Ajouter des relecteurs »** augmente la capacité, mais laisse les demandes inutiles.
- Un e-mail est irréversible, mais une **règle sur le destinataire** suffit souvent à écarter le risque.
- Une validation humaine ne corrige pas des droits trop larges. Limite d'abord les droits, demande un accord ensuite. Voir [les guardrails](#/m/garde-fous).
- **« Le gate est posé sur l'outil, donc l'action est protégée »** : cherche dans l'énoncé un second outil, un Bash ou un subagent qui fait la même chose.
- **« Le mode `auto` valide les actions »** : ce mode et les classifiers réduisent les demandes, mais ne remplacent pas un humain.

## Fiche de révision

| À savoir | Règle |
|---|---|
| Action irréversible à fort enjeu | Un humain décide avant l'exécution |
| Action réversible à fort enjeu | L'agent l'exécute et la journalise. On la relit et on sait l'annuler |
| Action irréversible à faible enjeu | Une règle ou un plafond la limite, et on relit un échantillon |
| Outil destructeur dont la tâche n'a pas besoin | On le retire à l'agent |
| Cas officiel à six étapes | Un humain valide seulement le changement d'abonnement, qui facture. L'e-mail part à l'adresse du dossier (règle), et un journal suit les coordonnées modifiées |
| Validation asynchrone | Seules les étapes qui dépendent de la décision attendent |
| Écran de décision | Il montre l'action exacte, le diff, la conséquence, la preuve, les anomalies et les options |
| Validité d'un accord | Il vaut pour ces paramètres exacts (empreinte), il expire, et on revérifie l'état du système avant d'exécuter |
| Absence de réponse | La demande est escaladée à mi-délai, puis refusée à l'échéance |
| Fatigue d'approbation | Trop de demandes, et on accepte sans lire. Mesure le taux d'accord et le temps de décision, glisse de fausses demandes témoins |
| Score de confiance du modèle | Une fois calibré, il sert à trier la relecture d'actions réversibles, rien de plus |
| `canUseTool` | Fonction qui demande l'accord d'une personne, en dernier. En général, elle n'est pas appelée si l'outil est déjà autorisé ou en mode `dontAsk` |
| Voies qui évitent un gate | Règle d'autorisation large, outil équivalent (Bash), subagent, session reprise, changement de mode. Place le contrôle dans le service qui agit, puis teste chaque voie |
| `defer` | Réponse d'un hook qui suspend l'appel. Le processus peut s'arrêter, et la session reprend plus tard. Seulement en mode non interactif |
| Managed Agents | Trois politiques : `always_allow` (sans accord), `always_ask` (accord demandé) et `auto` (le serveur juge). Si `evaluated_permission` vaut `"ask"`, réponds par `user.tool_confirmation` |
| Elicitation | Un MCP server questionne l'utilisateur, qui répond `accept`, `decline` ou `cancel`. Un secret passe seulement par le mode URL |
| Reprise après interruption | On vérifie l'état réel, puis on relance avec la même idempotency key, pour ne pas agir deux fois |

**Le réflexe** : si l'action ne peut pas être annulée et que l'enjeu est élevé, un humain décide avant. Sinon, laisse l'agent avancer et garde de quoi annuler.
