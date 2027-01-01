---
id: changements
title: Changer un outil ou un prompt sans casser
summary: Traiter outils, prompts et modèles comme des versions, les essayer sur peu de monde, et garder un retour possible.
intro: "Une phrase changée dans la description d'un outil peut arrêter un service, sans une seule erreur. On construit donc le nouveau à côté de l'ancien, on l'essaie sur peu de monde, et on garde le chemin du retour."
minutes: 30
objectives: [D2.3, A4.7]
sources:
  - title: Versions et compatibilité MCP
    url: https://modelcontextprotocol.io/specification/2026-07-28/basic/versioning
  - title: MCP connector, figer la liste d'outils (Claude Docs)
    url: https://platform.claude.com/docs/en/agents-and-tools/mcp-connector
  - title: Prompt caching (Claude Docs)
    url: https://platform.claude.com/docs/en/build-with-claude/prompt-caching
---

## En une minute

- Une **description d'outil se traite comme du code** : la modifier change le comportement de l'agent, même si le schéma de ses arguments reste identique.
- Un changement qui casse les appels (*breaking change*) passe par un **ajout**, pas par un remplacement. La nouvelle version de l'outil cohabite avec l'ancienne. Chaque agent n'en voit qu'une, grâce à son allowlist, la liste des outils autorisés.
- Une nouvelle version se répartit par **conversation**, pas par requête. Une conversation finit sur la version où elle a commencé.
- On versionne **tout ce qui fait le comportement** : modèle, prompt, outils, Skills et réglages, sous un seul numéro.
- Un rollback, le retour à la version précédente, n'est possible que si l'ancienne version de **tout** (prompt, outils, modèle) est encore en service.

## Changer un outil sans casser les agents

### Pourquoi c'est différent d'une API classique

Une API a des clients écrits par des développeurs. Un outil a un client qui **relit la documentation à chaque requête** : le modèle. Il s'adapte donc à un champ de plus, là où un programme au typage strict peut échouer. Mais il réagit aussi à des changements qu'aucun compilateur ne voit, comme une phrase de description.

| Changement | Risque | Que faire |
|---|---|---|
| Ajouter un paramètre **optionnel** | Faible | Déployer, avec des **evals** de sélection : des cas de test qui vérifient quel outil est choisi |
| Reformuler la description | Le comportement change sans aucune erreur | La traiter comme un changement de prompt : evals, puis canary (petite part du trafic) |
| Ajouter un paramètre **obligatoire** | Les appels faits d'après l'ancien schéma échouent, comme ceux d'une conversation en cours ou d'un script | Nouvelle version de l'outil |
| Renommer ou retirer un outil, un champ, une valeur d'`enum` | Les consignes, les allowlists, les hooks et le code citent encore l'ancien nom | Nouvelle version de l'outil, puis retrait de l'ancienne plus tard |
| Changer le **sens** d'un champ : des euros deviennent des centimes, une date locale passe en UTC | **Panne silencieuse** (*silent failure*) : le schéma reste valide | Donner un nouveau nom au champ, dans une nouvelle version de l'outil |

Le changement de sens est le pire cas. `montant: 1500` passe toutes les validations, alors que l'agent compte en euros et le serveur en centimes. Le client reçoit 15 euros au lieu de 1 500. Mets l'unité dans le nom : `montant_centimes`.

### Séparer les environnements

Un agent de test branché par erreur sur la production écrit pour de vrai. Donne une identité différente à chaque environnement, et fais-la vérifier par **le serveur**. Il lit l'environnement dans le token et refuse, par une erreur 403, une identité de test sur la production. Une adresse différente dans la configuration ne suffit pas : elle se copie par erreur.

### Ajouter, basculer, retirer

Cette méthode vient des schémas de base de données, où elle s'appelle *expand and contract*. La version vit dans le **nom de l'outil**, par exemple `create_ticket_v2`.

```stack
title: Ajouter v2, basculer agent par agent, retirer v1 en dernier
caption: v1 et v2 sont deux versions d'un même outil. Le temps va de gauche à droite. Le serveur montre les deux, chaque agent n'en voit qu'une.
row "Le serveur expose"
seg "v1" 15 code
seg "v1 et v2" 65 data
seg "v2" 20 claude
row "L'agent support voit"
seg "v1" 35 code
seg "v2" 65 claude
row "L'agent facturation voit"
seg "v1" 55 code
seg "v2" 45 claude
row "Appels à v1"
seg "habituels" 35 code
seg "en baisse" 20 human
seg "aucun" 25 ok
seg "v1 retirée" 20 danger
```

1. **Ajouter** v2 à côté de v1.
2. **Isoler** : l'allowlist de chaque agent ne montre qu'une version.
3. **Basculer** un agent à la fois, après ses evals.
4. **Mesurer** les appels à v1. S'il en reste, cherche qui appelle : un agent oublié, un script, une conversation longue.
5. **Retirer** v1 après une période sans aucun appel, par exemple 30 jours.

L'isolation (étape 2) est propre aux agents. Si tu montres `create_ticket` et `create_ticket_v2` ensemble, le modèle peut choisir le mauvais, et les deux définitions occupent son contexte. L'allowlist choisit donc : l'agent en version 7 voit v1, l'agent en version 8 voit v2.

### Une conversation garde ses outils

Changer la liste d'outils au milieu d'une conversation a deux coûts. D'abord, le champ `tools` est placé en tête du prompt, donc **tout le cache de la conversation est perdu** ([pourquoi](#/m/prompt-caching)). Ensuite, certains modèles, comme Opus 5.6 et Sonnet 5.6, conservent leur raisonnement (*thinking*) d'un tour à l'autre (*preserved thinking*). Chaque bloc de thinking est lié à l'historique et aux définitions d'outils qui le précédaient. Une seule description modifiée peut faire échouer la requête suivante avec une **erreur 400**.

Pour offrir ou retirer un outil en cours de route, laisse `tools` intact et ajoute un message de rôle `system` (*mid-conversation tool changes*, en bêta sur les modèles récents). Son bloc `tool_addition` offre un outil, son bloc `tool_removal` en retire un. Le plus simple est de déclarer dès le départ l'outil que tu offriras plus tard, avec `defer_loading: true` : il reste masqué jusque-là. Le cache et le thinking restent valides.

Avec le MCP connector, l'API interroge elle-même le serveur distant, et ce serveur peut changer sa liste sans te prévenir. L'en-tête bêta `mcp-client-2026-11-21` t'en protège : l'API place la liste reçue dans un bloc `mcp_tool_listing`, au début de sa réponse. Renvoie cette réponse telle quelle, avec le même en-tête, et la liste reste la même pour toute la conversation. Avec cet en-tête, tu peux aussi **figer** la liste (*pin*) toi-même, dans le champ `tools` du `mcp_toolset` :

```json
{
  "type": "mcp_toolset",
  "mcp_server_name": "crm",
  "default_config": { "enabled": false },
  "configs": { "crm_search_customers": { "enabled": true } },
  "tools": [
    {
      "name": "crm_search_customers",
      "description": "Cherche un client par nom ou par email.",
      "input_schema": {
        "type": "object",
        "properties": { "query": { "type": "string" } },
        "required": ["query"]
      }
    }
  ]
}
```

C'est le format de l'API Messages. Dans Managed Agents, `configs` est une liste d'objets qui portent chacun un `name`.

Garde cette configuration dans Git : elle sert de **lockfile**.

```flow
title: La liste figée sert de témoin : tout écart passe par une personne
caption: Les agents continuent sur la liste figée pendant la revue.
dir: TB
node l "Liste figée, dans Git\nnoms, descriptions, schémas" ok
node r "Liste réelle du serveur\nlue chaque nuit" ext
node q "Identiques ?" plain
node ok "Rien à faire" ok
node p "Demande de revue\navec l'écart ligne par ligne" human
node e "Evals de sélection d'outil" claude
node n "Nouvelle liste figée" code
l -> q
r -> q
q -> ok "oui"
q -> p "non"
p -> e "écart accepté"
e -> n "seuils tenus"
```
Ce contrôle protège aussi d'un serveur tiers qui glisse une consigne malveillante dans une description.

::: case La description améliorée qui a perdu les remboursements
**Situation.** Un agent de support utilise un MCP server tenu par l'équipe paiement. Un mardi, le taux de remboursements traités passe de 31 % à 4 %. Il n'y a aucune erreur, la latence est normale, le modèle est le même et l'agent n'a pas été redéployé. Les clients reçoivent une réponse polie qui les renvoie vers un formulaire.

**Ce qu'on élimine.** Le modèle est inchangé et les réponses sont bien formées, ce qui écarte une panne d'API. Aucun outil n'a renvoyé `isError`, le signal d'échec des outils MCP, ce qui écarte un refus de droits. Les traces montrent que `refund_order` n'est **plus appelé du tout**, alors que les autres outils le sont normalement.

**Cause.** L'équipe paiement a « clarifié » la description : « Crée un avoir comptable après validation du service financier ». Ses tests de contrat comparaient seulement le schéma, qui n'a pas bougé : ils sont passés. Le modèle, lui, a compris que cet outil ne le concernait plus.

**Décision.** Tout de suite, l'équipe support fige la liste d'outils sur la version précédente, ce qui rétablit le service sans attendre l'équipe paiement. Ensuite, elle traite la description comme du code. La CI bloque tout écart de nom, de description ou de schéma, et lance les evals de sélection d'outil. Une alerte surveille la chute des appels à un outil clé.

**Ce qu'on n'a pas fait.** Ajouter « utilise toujours `refund_order` » au system prompt aurait corrigé ce cas et masqué le suivant. Changer de modèle n'aurait rien réparé, puisque la cause est dans le texte de l'outil.
:::

## Versionner ce qui fait le comportement

Le comportement d'un agent dépend de cinq éléments : modèle, system prompt, outils, Skills, paramètres comme l'effort. Si tu ne versionnes que le code, tu ne sauras pas ce qui tournait mardi à 14 h.

- **Prompt** : un fichier dans Git, relu comme du code. Écris son numéro de version dans chaque trace.
- **Agent complet** : Managed Agents crée une **nouvelle version** chaque fois que la configuration change. Une session en cours garde sa version, sauf si tu la changes toi-même. À la création, tu peux demander une version précise : sinon, la session prend la dernière.
- **Skills** de l'API : référence une version précise en production. La valeur par défaut est `latest`, donc une Skill modifiée par une autre équipe change ton agent sans déploiement.
- **API** : l'en-tête `anthropic-version` choisit, par une date, la version de l'API. Une version **majeure** du SDK peut changer cette date, donc traite-la comme un déploiement. La version 2 du SDK Python envoie `2026-10-21`. Avec cette version de l'API, une requête qui contient `temperature` reçoit une erreur 400, quel que soit le modèle.

```python
import hashlib
import anthropic

client = anthropic.Anthropic()
VERSION_STABLE, VERSION_CANARY = 7, 8

def version_pour(conversation_id: str, pourcent_canary: int) -> int:
    tirage = int(hashlib.sha256(conversation_id.encode()).hexdigest(), 16) % 100
    return VERSION_CANARY if tirage < pourcent_canary else VERSION_STABLE

# AGENT_ID, ENV_ID et conversation_id viennent de ton application
session = client.beta.sessions.create(
    agent={"type": "agent", "id": AGENT_ID,
           "version": version_pour(conversation_id, 5)},   # 5 % des conversations
    environment_id=ENV_ID,
)
```

En GitOps, la commande `ant apply` crée et met à jour agents, environnements et Skills à partir de fichiers. Ta CI affiche le plan sur la pull request, puis applique au merge. Sans l'option `--force`, la commande refuse d'appliquer si une ressource a été modifiée hors du dépôt. Sur la pull request, `--dry-run` rend un code de succès même quand le plan est bloqué : lis le plan, pas seulement la couleur de la CI.

## Déployer progressivement

Chaque étape est un **gate** : une barrière que la nouvelle version franchit seulement si ses critères sont tenus.

```flow
title: Une nouvelle version franchit quatre gates avant de servir tout le trafic
caption: Chaque gate attrape des erreurs que le précédent ne voit pas.
dir: TB
node c "Tests de contrat\nnom, description, schéma" code
node e "Evals hors ligne\nbon outil, bons arguments" claude
node s "Shadow mode\ntrafic réel, écritures simulées" data
node k "Canary\n5 %, puis 25 % des conversations" ok
node f "Tout le trafic\nancienne version gardée" ok
node r "Rollback\nnouvelles conversations sur l'ancienne version" danger
c -> e
e -> s
s -> k
k -> f "critères tenus"
k -> r "seuil d'arrêt dépassé"
```

**Shadow mode.** La nouvelle version reçoit une copie du trafic réel, et ses réponses ne partent à personne. Avec un agent, il y a un piège : la copie **agit**. Sans précaution, elle envoie un deuxième e-mail et crée un deuxième ticket. Remplace chaque outil d'écriture par un simulateur qui enregistre l'appel et renvoie un résultat plausible. Tu compares alors les **intentions** des deux versions : quel outil chacune veut appeler, et avec quels arguments. Copier tout le trafic double aussi à peu près la dépense.

**Canary.** Une petite part du trafic utilise vraiment la nouvelle version. Attribue la version par conversation ou par utilisateur, jamais par requête. Une conversation qui alterne entre deux versions réécrit son cache à chaque bascule, risque une erreur 400 et rend la comparaison illisible. Choisis la version une seule fois, au premier message, et enregistre-la. Si tu refais le calcul à chaque tour, des conversations en cours basculent le jour où tu passes de 5 à 25 %.

```stack
title: Répartir par conversation évite de mélanger deux versions
caption: Deux conversations de quatre tours, A et B, de gauche à droite. La version 7 (v7) est stable, la version 8 (v8) est le canary.
row "Par requête, A alterne : cache réécrit, risque d'erreur 400"
seg "v7" 25 code
seg "v8" 25 claude
seg "v7" 25 code
seg "v8" 25 claude
row "Par conversation, A reste en v7"
seg "v7 aux quatre tours" 100 code
row "Par conversation, B reste en v8"
seg "v8 aux quatre tours" 100 claude
```

**Seuils d'arrêt.** Fixe-les avant de démarrer, pour le taux de tâches réussies, le taux d'outils en échec (`isError`), les refus de Claude (*refusals*), le coût par tâche et la latence p95. Un canary à 5 % sur 2 000 conversations par jour voit 100 cas par jour. Une panne qui touche 1 % des cas n'y apparaît qu'une fois par jour en moyenne : garde le palier plusieurs jours, ou augmente la part. Le nombre de cas à attendre se calcule dans [les expériences](#/m/experiences).

### Ce qui rend un rollback possible

Un **rollback** consiste à renvoyer les **nouvelles** conversations vers la version précédente. Il échoue dans trois cas fréquents :

1. L'outil v1 a déjà été retiré du serveur, et l'ancien agent repart sans lui.
2. La nouvelle version a écrit dans un format que l'ancienne ne sait pas lire, dans une mémoire ou dans une base.
3. Personne ne sait quelle combinaison tournait, parce que prompt, outils et modèle changeaient séparément.

Le rollback se teste, comme une restauration de sauvegarde.

## Tests de migration

Un changement d'outil, de prompt ou de plateforme passe par les mêmes contrôles, du moins cher au plus cher.

| Test | Question posée | Bloquant ? |
|---|---|---|
| **Contrat** (*contract test*) | Le nom, le schéma ou la description ont-ils changé ? | Oui, jusqu'à ce qu'une revue accepte l'écart |
| **Rejeu** (*replay*) | Sur des conversations enregistrées, l'agent choisit-il le même outil avec les mêmes arguments ? | Oui, si le taux d'accord passe sous le seuil fixé |
| **Bout en bout** (*end-to-end*) | L'état final du système de test est-il correct ? | Oui, si le score du jeu de référence (*golden set*) passe sous le seuil |
| **Parité** | Le même jeu de tests donne-t-il les mêmes résultats sur une autre plateforme, par exemple Amazon Bedrock ? | Oui, avant de t'en servir comme secours (*fallback*) |
| **Rollback** | L'ancienne version repart-elle vraiment ? | Oui, à chaque version majeure |

Ne change qu'**un élément à la fois**. Si tu modifies ensemble le modèle, le prompt et un outil, tu ne sauras pas d'où vient une régression.

### Quand c'est le modèle qui change

Un identifiant de modèle désigne une version fixe (*pinned version*), sauf les alias courts d'anciens modèles, comme `claude-haiku-4-5`. Le modèle ne change donc pas sans toi, jusqu'à sa date de retrait. Les tests ci-dessus mènent à l'une de ces décisions :

| Ce que montrent les tests | Décision |
|---|---|
| Aucun gain n'est attendu, et aucun retrait n'est proche | **Figer** la version, et noter la date de la prochaine revue |
| L'agent choisit le mauvais outil, ou change de format ou de longueur | **Retoucher** prompts et descriptions, puis rejouer toute la suite |
| La qualité tient, mais les tokens, le coût ou la latence ont changé | **Refaire la baseline** (les mesures de référence), avec les seuils du canary et les alertes |
| Une tranche critique des cas de test (*slice*, par exemple une langue) échoue, et il reste du temps | **Reporter**, avec une condition de reprise et une date |
| Le retrait est proche | **Migrer** vers un modèle encore maintenu, en servant moins de cas si une tranche échoue |

Si tu acceptes un modèle plus cher, l'alerte de coût réglée sur l'ancien arrêtera le canary à tort. Recalcule donc les seuils **avant** de l'ouvrir. La méthode complète est dans [la migration de modèle](#/m/migration-modele).

## Pièges d'examen

- **« Le schéma n'a pas changé, donc c'est compatible »** oublie la description et le sens des champs.
- **« Montrer v1 et v2 au même agent »** crée de l'ambiguïté. Le serveur a les deux, chaque agent n'en voit qu'une.
- **« Envoyer 5 % des requêtes au canary »** est faux : on répartit des **conversations** ou des utilisateurs.
- **« Le shadow mode est sans risque »** est faux si les outils d'écriture sont réels.
- **« Changer le modèle, le prompt et un outil ensemble, pour gagner du temps »** rend toute régression impossible à attribuer.

## Fiche de révision

| À savoir | Règle |
|---|---|
| Changement qui casse les appels | Ajoute un outil `_v2`, bascule agent par agent, retire v1 quand plus rien ne l'appelle |
| Changement de sens ou d'unité | Donne un nouveau nom au champ, avec l'unité (`montant_centimes`) |
| Liste d'outils dans une conversation | Fige-la, sinon le cache est perdu et la requête risque une erreur 400 |
| Skills en production | Fixe une version précise, pas `latest` |
| Shadow mode | La nouvelle version traite une copie du trafic. Simule ses écritures. La dépense double à peu près |
| Canary | La version est tirée au premier message et gardée pour toute la conversation. Les seuils d'arrêt sont fixés avant |
| Rollback | Teste-le, et garde en service les anciens prompt, outils et modèle |
| Nouveau modèle | Selon les tests : figer l'ancien, retoucher les prompts, refaire les mesures de référence (baseline), reporter ou migrer |

**Le réflexe** : si le comportement change sans erreur et sans déploiement chez toi, compare la liste d'outils d'aujourd'hui à celle d'hier.
