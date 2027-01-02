# Carte des leçons : qui explique quoi, et vers où renvoyer

Écrit par `node tools/videos.mjs --carte`. Ne pas modifier à la main : les choix sont dans `carte.donnees.json`, les titres et le glossaire viennent du cours.

**Mode d'emploi, avant d'écrire une vidéo :**

1. Lis la ligne de ta leçon : ses notions sont à expliquer, son image est réservée pour elle.
2. Une notion qui n'est pas dans ta liste ? Cherche-la dans l'index en bas. Si elle appartient à une autre leçon, rappelle-la en une phrase, sans citer la leçon.
3. Dans « Pour aller plus loin », prends les trois suites proposées, ou une autre si l'histoire l'appelle. Le titre exact est contrôlé.

## Introduction

### 1. Introduction (`intro`)

- **La citer pour** : reprendre les bases : ce qu'est un LLM et ce qu'il voit
- **Son image** : un collègue enfermé dans un bureau, qui ne voit que les feuilles posées devant lui
- **Ses notions** : LLM, contexte, vue d'ensemble
- **À proposer à la fin** : L'API Messages de bout en bout (`messages-api`) ; RAG, agentic search ou corpus complet (`rag`) ; Les outils et la boucle d'agent (`tool-use`)
- **Citée par** : aucune pour l'instant

## Le socle

### 2. La famille de modèles Claude (`modeles`)

- **La citer pour** : savoir quel modèle a le droit de passer, et ce qui le distingue
- **Son image** : une flotte de véhicules, du vélo au convoi exceptionnel
- **Ses notions** : tiers (Haiku, Sonnet, Opus, Fable), date de coupure, ID de modèle, Adaptive thinking, Covered Models, Snapshot, Token, Tokenizer
- **À proposer à la fin** : Choisir le modèle et l'effort (`choix-modele-effort`) ; Conformité : de l'obligation au contrôle d'architecture (`conformite`) ; Migrer d'un modèle à l'autre (`migration-modele`)
- **Citée par** : `choix-modele-effort`

### 3. L'API Messages de bout en bout (`messages-api`)

- **La citer pour** : comprendre une requête, une réponse et ce qui est facturé
- **Son image** : un expert sans mémoire à qui on écrit par courrier : tout le dossier repart à chaque lettre
- **Ses notions** : API sans mémoire (stateless), rôles, max_tokens, usage, erreurs HTTP, événements du streaming, images et PDF, Prefill, Stop reason, Structured outputs
- **À proposer à la fin** : Prompt caching et emballage réutilisable (`prompt-caching`) ; Fiabilité d'un service Claude (`fiabilite`) ; Les outils et la boucle d'agent (`tool-use`)
- **Citée par** : `intro`

### 4. Les outils et la boucle d'agent (`tool-use`)

- **La citer pour** : voir comment Claude fait agir ton code
- **Son image** : un chef en cuisine qui passe des commandes : il demande, un autre exécute
- **Ses notions** : boucle d'agent, tool_use et tool_result, tool_choice, appels parallèles, is_error, description d'un outil, Async tools, Programmatic tool calling, Server tools, Tool runner
- **À proposer à la fin** : Outils et moindre privilège (`outils-moindre-privilege`) ; MCP, le protocole de A à Z (`mcp-bases`) ; Injection, exfiltration et tests adverses (`injection-menaces`)
- **Citée par** : `intro`, `messages-api`, `sdk-managed-agents`, `patterns`

### 5. MCP, le protocole de A à Z (`mcp-bases`)

- **La citer pour** : brancher un même outil à plusieurs applications
- **Son image** : une prise électrique standard : un seul format, et chaque appareil se branche partout
- **Ses notions** : hôte, client, serveur, tools, resources, prompts, stdio, HTTP streamable, Elicitation, MCP (Model Context Protocol), MCP connector, MCP host, MCP tunnel, MRTR (Multi Round-Trip Requests)
- **À proposer à la fin** : Choisir comment brancher Claude (`connexions`) ; MCP en production (`mcp-production`) ; Identité, autorisation et secrets (`identite-secrets`)
- **Citée par** : `tool-use`, `connexions`

### 6. Claude Code, les règles testables (`claude-code-bases`)

- **La citer pour** : savoir ce qui oriente Claude Code et ce qui l'arrête vraiment
- **Son image** : un chantier : le panneau de consignes, le badge et le portique
- **Ses notions** : settings, permissions allow, ask et deny, claude -p, AGENTS.md, Auto memory, CLAUDE.md, Headless, Hook, Permission mode, Workspace trust
- **À proposer à la fin** : Déployer Claude Code dans une organisation (`config-entreprise`) ; Emballer et distribuer des workflows Claude Code (`plugins-distribution`) ; Guardrails à l'exécution (`garde-fous`)
- **Citée par** : `config-entreprise`, `plugins-distribution`

### 7. Agent SDK et Managed Agents (`sdk-managed-agents`)

- **La citer pour** : choisir qui fait tourner la boucle d'un agent
- **Son image** : se loger : construire sa maison, la monter en kit, louer un meublé ou aller à l'hôtel
- **Ses notions** : session, environnement et événements de Managed Agents, Agent SDK, Claude Managed Agents, Custom tool
- **À proposer à la fin** : Choisir la surface et le runtime (`surfaces-runtimes`) ; Exécution durable d'un agent (`execution-durable`) ; Les outils et la boucle d'agent (`tool-use`)
- **Citée par** : `surfaces-runtimes`

## Prompt et contexte

### 8. Diagnostiquer et corriger un prompt (`prompts`)

- **La citer pour** : corriger une consigne qui laisse deviner
- **Son image** : une commande au restaurant pour quelqu'un d'autre : ce que tu n'as pas dit, le serveur le devine
- **Ses notions** : balises XML, exemples, critères de sortie, Chain-of-thought, Few-shot, System prompt, Underspecified prompt, Zero-shot
- **À proposer à la fin** : Concevoir un système d'évaluation (`evals`) ; Guardrails à l'exécution (`garde-fous`) ; Diagnostiquer une panne complexe (`diagnostic`)
- **Citée par** : `migration-modele`

### 9. Contexte et mémoire d'un agent long (`contexte-memoire`)

- **La citer pour** : garder un agent long lucide
- **Son image** : un plan de travail qu'on range : jeter, résumer, noter dans un carnet, confier ailleurs
- **Ses notions** : fenêtre saturée, budget de tokens, Append-only, Compaction, Context editing, Context rot, Context window, Memory tool, Path traversal, Preserved thinking
- **À proposer à la fin** : Découverte progressive ou tout charger (`decouverte-progressive`) ; Prompt caching et emballage réutilisable (`prompt-caching`) ; Orchestrateur et subagents (`multi-agents`)
- **Citée par** : `prompt-caching`, `decouverte-progressive`, `multi-agents`, `execution-durable`

### 10. Prompt caching et emballage réutilisable (`prompt-caching`)

- **La citer pour** : ne pas repayer ce qui ne change pas
- **Son image** : un marque-page : on reprend la lecture là où rien n'a bougé
- **Ses notions** : règle du préfixe, écriture et lecture du cache, durée de vie du cache, Cache breakpoint, Cache hit rate, Lookback, Prompt caching, TTL (time to live)
- **À proposer à la fin** : Contexte et mémoire d'un agent long (`contexte-memoire`) ; Le coût d'une flotte d'agents (`cout`) ; La latence, du premier token à la tâche finie (`latence`)
- **Citée par** : `messages-api`, `contexte-memoire`, `rag`, `latence`, `cout`

### 11. Découverte progressive ou tout charger (`decouverte-progressive`)

- **La citer pour** : ne montrer à Claude que ce dont il a besoin
- **Son image** : une bibliothèque : le catalogue à l'entrée, les livres en rayon
- **Ses notions** : SKILL.md, chargement différé, Progressive disclosure, Skill, Tool search
- **À proposer à la fin** : Contexte et mémoire d'un agent long (`contexte-memoire`) ; Outils et moindre privilège (`outils-moindre-privilege`) ; RAG, agentic search ou corpus complet (`rag`)
- **Citée par** : `contexte-memoire`, `connexions`, `rag`, `outils-moindre-privilege`

### 12. Choisir le modèle et l'effort (`choix-modele-effort`)

- **La citer pour** : régler l'effort et compter par tâche réussie
- **Son image** : une cuisine d'hôtel : le cuisinier le moins cher à l'heure n'est pas le moins cher une fois l'assiette réussie
- **Ses notions** : coût par tâche réussie d'un modèle, contrainte limitante du choix, Effort
- **À proposer à la fin** : La famille de modèles Claude (`modeles`) ; Le coût d'une flotte d'agents (`cout`) ; Concevoir un système d'évaluation (`evals`)
- **Citée par** : `modeles`, `cout`

## Concevoir

### 13. Déléguer : Claude, l'humain ou les deux (`delegation`)

- **La citer pour** : décider quelle étape confier à Claude
- **Son image** : un apprenti conducteur, qui gagne des trajets à mesure qu'il fait ses preuves
- **Ses notions** : critères de délégation, paliers d'autonomie, cadre AI Fluency, Automation bias, Rule of three, Stakes
- **À proposer à la fin** : L'humain dans la boucle (`hitl`) ; Workflow, agent ou Skill : choisir le patron (`patterns`) ; Choisir par la valeur (`valeur`)
- **Citée par** : `patterns`, `hitl`

### 14. Workflow, agent ou Skill : choisir le patron (`patterns`)

- **La citer pour** : choisir entre un parcours fixé et un agent qui décide
- **Son image** : un train sur ses rails, un taxi qui choisit sa route
- **Ses notions** : parallelization, choix entre workflow et agent, Agent, Augmented LLM, Delegation boundary, Evaluator-optimizer, Harness, Prompt chaining, Routing, Workflow
- **À proposer à la fin** : Orchestrateur et subagents (`multi-agents`) ; Déléguer : Claude, l'humain ou les deux (`delegation`) ; Les outils et la boucle d'agent (`tool-use`)
- **Citée par** : `delegation`

### 15. Orchestrateur et subagents (`multi-agents`)

- **La citer pour** : partager un travail entre plusieurs Claude
- **Son image** : une rédaction : la rédactrice en chef envoie des reporters, qui rapportent chacun un article
- **Ses notions** : synthèse, hiérarchie d'agents, Advisor, Brief, Context isolation, Error propagation, Orchestrator-workers, Straggler, Subagent
- **À proposer à la fin** : Lancer une flotte d'agents sur du code (`flotte-parallele`) ; Contexte et mémoire d'un agent long (`contexte-memoire`) ; Télémétrie et instrumentation (`telemetrie`)
- **Citée par** : `contexte-memoire`, `patterns`, `flotte-parallele`

### 16. Choisir la surface et le runtime (`surfaces-runtimes`)

- **La citer pour** : choisir par quelle porte appeler Claude, et où il tourne
- **Son image** : une ville à plusieurs gares : même destination, mais pas les mêmes quais ni les mêmes règles
- **Ses notions** : API Claude, Bedrock, Google Cloud, Microsoft Foundry, parité des fonctions, Inference profile, Runtime
- **À proposer à la fin** : Conformité : de l'obligation au contrôle d'architecture (`conformite`) ; Agent SDK et Managed Agents (`sdk-managed-agents`) ; Fiabilité d'un service Claude (`fiabilite`)
- **Citée par** : `sdk-managed-agents`, `conformite`

### 17. Évaluer une architecture : ce qui casse en premier (`architecture-valeur`)

- **La citer pour** : trouver le composant qui casse en premier
- **Son image** : une chaîne de seaux contre un incendie : le plus lent fixe le débit de tous
- **Ses notions** : goulot de la chaîne, contrôle d'accès dans la chaîne, maintenance, Loi de Little
- **À proposer à la fin** : Débit, quotas et planification de capacité (`debit-capacite`) ; Le coût d'une flotte d'agents (`cout`) ; Choisir par la valeur (`valeur`)
- **Citée par** : `valeur`, `exigences-sla`

### 18. Choisir par la valeur (`valeur`)

- **La citer pour** : choisir, entre plusieurs options, celle qui rapporte le plus à celui qui paie
- **Son image** : une balance : ce que ça coûte sur un plateau, ce que ça rapporte sur l'autre
- **Ses notions** : valeur nette, plafond de coût ou de SLA, résultat mesurable, pilote, ROI, Sensitivity analysis, Stopping criterion, Value pillars
- **À proposer à la fin** : Évaluer une architecture : ce qui casse en premier (`architecture-valeur`) ; Le coût d'une flotte d'agents (`cout`) ; Écrire une décision : l'ADR (`adr`)
- **Citée par** : `delegation`, `architecture-valeur`

## Brancher outils et données

### 19. Choisir comment brancher Claude (`connexions`)

- **La citer pour** : choisir entre MCP, API, CLI, outil natif ou autre agent
- **Son image** : aller au même endroit à pied, en bus ou en voiture, selon le trajet et la charge
- **Ses notions** : choix du mécanisme d'intégration, A2A (Agent2Agent), Agent Card
- **À proposer à la fin** : MCP, le protocole de A à Z (`mcp-bases`) ; Identité, autorisation et secrets (`identite-secrets`) ; Découverte progressive ou tout charger (`decouverte-progressive`)
- **Citée par** : `mcp-bases`

### 20. RAG, agentic search ou corpus complet (`rag`)

- **La citer pour** : donner les bons passages de tes documents
- **Son image** : un examen à livre ouvert, avec quelqu'un qui choisit les pages
- **Ses notions** : droits d'accès par document, corpus complet, Agentic search, BM25, Chunking, Contextual retrieval, Embedding, Fine-tuning, Hybrid search, RAG, Reranker, Reranking, Top-k
- **À proposer à la fin** : Ancrage, citations et diagnostic du retrieval (`ancrage`) ; Découverte progressive ou tout charger (`decouverte-progressive`) ; Prompt caching et emballage réutilisable (`prompt-caching`)
- **Citée par** : `intro`, `decouverte-progressive`, `ancrage`

### 21. Ancrage, citations et diagnostic du retrieval (`ancrage`)

- **La citer pour** : vérifier qu'une réponse repose sur une source
- **Son image** : un journaliste qui doit montrer la phrase de son témoin
- **Ses notions** : dire « je ne sais pas », métriques de retrieval, Abstention threshold, Citations, Groundedness, Hallucination, Oracle context, Recall@k
- **À proposer à la fin** : RAG, agentic search ou corpus complet (`rag`) ; Concevoir un système d'évaluation (`evals`) ; Diagnostiquer une panne complexe (`diagnostic`)
- **Citée par** : `rag`, `evals`, `diagnostic`

### 22. Outils et moindre privilège (`outils-moindre-privilege`)

- **La citer pour** : retirer à un agent les droits en trop
- **Son image** : une carte d'hôtel : elle ouvre ta chambre, pas toutes les autres
- **Ses notions** : audit des outils, retirer, réduire, remplacer, Blast radius, Capability bloat, Excessive agency, Least privilege, Minimal footprint
- **À proposer à la fin** : Injection, exfiltration et tests adverses (`injection-menaces`) ; Identité, autorisation et secrets (`identite-secrets`) ; Découverte progressive ou tout charger (`decouverte-progressive`)
- **Citée par** : `tool-use`, `decouverte-progressive`, `identite-secrets`, `injection-menaces`

### 23. Identité, autorisation et secrets (`identite-secrets`)

- **La citer pour** : savoir au nom de qui un agent agit
- **Son image** : une procuration : qui signe, pour qui, et jusqu'à quel montant
- **Ses notions** : OAuth, clé API statique, identité de l'agent ou de l'utilisateur, Audience (aud), Audit log, Claim, Confused deputy, JWT (JSON Web Token), On-behalf-of, Scope, Secret scanning, Step-up, Token passthrough, Vault, Workload Identity Federation (WIF), Workspace
- **À proposer à la fin** : Outils et moindre privilège (`outils-moindre-privilege`) ; MCP en production (`mcp-production`) ; Conformité : de l'obligation au contrôle d'architecture (`conformite`)
- **Citée par** : `mcp-bases`, `connexions`, `outils-moindre-privilege`, `mcp-production`, `conformite`, `sans-surveillance`

## Tenir en production

### 24. Fiabilité d'un service Claude (`fiabilite`)

- **La citer pour** : réagir quand un appel échoue
- **Son image** : un standard téléphonique occupé, qu'on rappelle en attendant un peu plus à chaque fois
- **Ses notions** : retry, erreurs 429 et 529, dégradation, Backoff, Circuit breaker, Fallback, Idempotency key, Refusal, Saga
- **À proposer à la fin** : Débit, quotas et planification de capacité (`debit-capacite`) ; Exécution durable d'un agent (`execution-durable`) ; Supervision et SLO (`monitoring`)
- **Citée par** : `messages-api`, `surfaces-runtimes`, `execution-durable`, `debit-capacite`, `incidents`

### 25. Exécution durable d'un agent (`execution-durable`)

- **La citer pour** : faire survivre un agent long à un crash
- **Son image** : la sauvegarde d'un jeu vidéo : on repart du dernier point, pas du début
- **Ses notions** : reprise de session, fenêtre entre l'effet et la note, Checkpoint, Durable execution, Durable workflow engine, Event sourcing, Fencing token, Graceful shutdown, Lease
- **À proposer à la fin** : Fiabilité d'un service Claude (`fiabilite`) ; Agents sans surveillance, planifiés ou déclenchés (`sans-surveillance`) ; Contexte et mémoire d'un agent long (`contexte-memoire`)
- **Citée par** : `sdk-managed-agents`, `fiabilite`, `hitl`, `sans-surveillance`

### 26. Débit, quotas et planification de capacité (`debit-capacite`)

- **La citer pour** : tenir la charge sans se faire bloquer
- **Son image** : les caisses d'un supermarché : articles, clients et files
- **Ses notions** : quotas, files et priorités, Backpressure, Binding constraint, Burndown rate, Gateway, ITPM, OTPM, RPM, Message Batches, Noisy neighbor, Ramp limit, Rate limit, Tenant, Usage tier
- **À proposer à la fin** : Fiabilité d'un service Claude (`fiabilite`) ; Le coût d'une flotte d'agents (`cout`) ; La latence, du premier token à la tâche finie (`latence`)
- **Citée par** : `architecture-valeur`, `fiabilite`, `latence`, `cout`

### 27. La latence, du premier token à la tâche finie (`latence`)

- **La citer pour** : réduire l'attente qui gêne
- **Son image** : une commande au restaurant : l'entrée arrive vite, même si le plat est long
- **Ses notions** : décomposition de l'attente, Fast mode, Hedged request, p50, p95, p99, Streaming, Tail latency, Time to first token (TTFT)
- **À proposer à la fin** : Prompt caching et emballage réutilisable (`prompt-caching`) ; Débit, quotas et planification de capacité (`debit-capacite`) ; Le coût d'une flotte d'agents (`cout`)
- **Citée par** : `prompt-caching`, `debit-capacite`

### 28. Le coût d'une flotte d'agents (`cout`)

- **La citer pour** : savoir ce que coûte vraiment une tâche réussie
- **Son image** : la note d'un restaurant partagée entre tables : qui a commandé quoi
- **Ses notions** : coût par tâche réussie d'une flotte, budgets par tenant, Cascade, Cost per successful task, Escalation rate, Task budget
- **À proposer à la fin** : Prompt caching et emballage réutilisable (`prompt-caching`) ; Débit, quotas et planification de capacité (`debit-capacite`) ; Choisir le modèle et l'effort (`choix-modele-effort`)
- **Citée par** : `prompt-caching`, `choix-modele-effort`, `architecture-valeur`, `valeur`, `debit-capacite`, `latence`

### 29. MCP en production (`mcp-production`)

- **La citer pour** : brancher un serveur MCP pour toute une entreprise
- **Son image** : la cuisine de chez toi, puis celle du restaurant
- **Ses notions** : serveur MCP sans état, tunnel vers un serveur privé, allowlists MCP, parité entre plateformes
- **À proposer à la fin** : Identité, autorisation et secrets (`identite-secrets`) ; Changer un outil ou un prompt sans casser (`changements`) ; Télémétrie et instrumentation (`telemetrie`)
- **Citée par** : `mcp-bases`, `identite-secrets`

## Évaluer et faire évoluer

### 30. Concevoir un système d'évaluation (`evals`)

- **La citer pour** : mesurer si un système marche avant de le livrer
- **Son image** : l'examen du permis : des situations choisies d'avance, et une note qui autorise à rouler
- **Ses notions** : eval de capacité, eval de régression, couverture, Contamination, Eval, Eval saturation, Golden set, Grader, Holdout set, Outcome, pass@k, pass^k, Proxy metric, Slice, Trajectory, Transcript
- **À proposer à la fin** : Construire et calibrer un LLM-as-judge (`juge-llm`) ; Comparer deux configurations sans se tromper (`experiences`) ; Ancrage, citations et diagnostic du retrieval (`ancrage`)
- **Citée par** : `prompts`, `choix-modele-effort`, `ancrage`, `juge-llm`, `experiences`, `changements`, `traces`, `biais`

### 31. Construire et calibrer un LLM-as-judge (`juge-llm`)

- **La citer pour** : faire noter des réponses par un modèle
- **Son image** : un correcteur à qui on fait d'abord noter des copies déjà notées
- **Ses notions** : pouvoir de blocage du juge, Anchor set, Base rate, Calibration, Cohen's kappa, Confusion matrix, Control pair, Inter-rater reliability, Judge drift, LLM-as-judge, Position bias, Precision, Recall, Rubric, Self-preference, Verbosity bias
- **À proposer à la fin** : Concevoir un système d'évaluation (`evals`) ; Vérifier le code généré et garder un humain responsable (`revue-responsabilite`) ; Comparer deux configurations sans se tromper (`experiences`)
- **Citée par** : `evals`, `experiences`, `monitoring`, `garde-fous`, `revue-responsabilite`

### 32. Comparer deux configurations sans se tromper (`experiences`)

- **La citer pour** : savoir si un progrès est réel ou un coup de chance
- **Son image** : deux recettes goûtées par les mêmes personnes, à l'aveugle
- **Ses notions** : nombre de cas, comparaisons multiples, A/B test, Confidence interval, Discordant pairs, Interleaving, Minimum detectable effect, Multiple comparisons, Non-inferiority, Novelty effect, Paired comparison, Peeking, Power, Sample ratio mismatch, Standard error
- **À proposer à la fin** : Concevoir un système d'évaluation (`evals`) ; Construire et calibrer un LLM-as-judge (`juge-llm`) ; Télémétrie et instrumentation (`telemetrie`)
- **Citée par** : `evals`, `juge-llm`, `migration-modele`, `plugins-distribution`

### 33. Changer un outil ou un prompt sans casser (`changements`)

- **La citer pour** : changer un outil sans casser ceux qui s'en servent
- **Son image** : refaire un pont sans couper la circulation
- **Ses notions** : déploiement progressif, versions d'outils et de prompts, Breaking change, Canary, Expand and contract
- **À proposer à la fin** : Migrer d'un modèle à l'autre (`migration-modele`) ; Concevoir un système d'évaluation (`evals`) ; Télémétrie et instrumentation (`telemetrie`)
- **Citée par** : `mcp-production`, `migration-modele`

### 34. Migrer d'un modèle à l'autre (`migration-modele`)

- **La citer pour** : passer à un nouveau modèle sans surprise
- **Son image** : un déménagement : inventaire, double clé, puis on rend l'ancien logement
- **Ses notions** : retrait d'un modèle, bascule, refaire la baseline, Baseline
- **À proposer à la fin** : Comparer deux configurations sans se tromper (`experiences`) ; Diagnostiquer et corriger un prompt (`prompts`) ; Changer un outil ou un prompt sans casser (`changements`)
- **Citée par** : `modeles`, `changements`

## Observer et réparer

### 35. Télémétrie et instrumentation (`telemetrie`)

- **La citer pour** : reconstituer ce qu'un agent a fait
- **Son image** : le suivi d'un colis, étape par étape
- **Ses notions** : coût et cache dans les traces, capture du contenu, Context propagation, Flush, Head sampling, Observability, OpenTelemetry, Span, Trace
- **À proposer à la fin** : Supervision et SLO (`monitoring`) ; Diagnostiquer une panne complexe (`diagnostic`) ; Conformité : de l'obligation au contrôle d'architecture (`conformite`)
- **Citée par** : `multi-agents`, `mcp-production`, `experiences`, `changements`, `monitoring`, `traces`, `diagnostic`, `conformite`

### 36. Supervision et SLO (`monitoring`)

- **La citer pour** : voir une panne de qualité avant les utilisateurs
- **Son image** : le tableau de bord d'une voiture qui ne mesure que la vitesse, pas la direction
- **Ses notions** : seuils d'alerte, dérive et régression, Alert fatigue, Burn rate, Distribution drift, Error budget, Exemplar, SLI, SLO, SLA
- **À proposer à la fin** : Télémétrie et instrumentation (`telemetrie`) ; Réponse à incident et boucle d'apprentissage (`incidents`) ; Construire et calibrer un LLM-as-judge (`juge-llm`)
- **Citée par** : `fiabilite`, `telemetrie`, `traces`, `incidents`, `risques`, `exigences-sla`, `handoff`

### 37. Analyser des traces à grande échelle (`traces`)

- **La citer pour** : trouver, dans des milliers de traces, le groupe qui échoue et ce qu'il pèse
- **Son image** : un médecin voit un malade, jamais l'épidémie : elle se voit sur la carte où l'on reporte tous les cas
- **Ses notions** : échantillonnage selon la question, types d'échec et étiquetage, cohortes et échecs évitables, agrégation entre traces, Failure cohort, Lift, Tail sampling
- **À proposer à la fin** : Télémétrie et instrumentation (`telemetrie`) ; Concevoir un système d'évaluation (`evals`) ; Supervision et SLO (`monitoring`)
- **Citée par** : aucune pour l'instant

### 38. Diagnostiquer une panne complexe (`diagnostic`)

- **La citer pour** : remonter à la première étape fautive
- **Son image** : une fuite d'eau : la tache au plafond n'est pas l'endroit du trou
- **Ses notions** : modèle, harness, outil ou données
- **À proposer à la fin** : Télémétrie et instrumentation (`telemetrie`) ; Réponse à incident et boucle d'apprentissage (`incidents`) ; Ancrage, citations et diagnostic du retrieval (`ancrage`)
- **Citée par** : `prompts`, `ancrage`, `telemetrie`, `incidents`

### 39. Réponse à incident et boucle d'apprentissage (`incidents`)

- **La citer pour** : arrêter les dégâts, puis apprendre
- **Son image** : une fuite : on ferme l'arrivée d'eau avant de chercher le joint
- **Ses notions** : tri, mitigation, communication, Kill switch, Load shedding, Postmortem, Rollback, SEV1, SEV2, SEV3
- **À proposer à la fin** : Diagnostiquer une panne complexe (`diagnostic`) ; Supervision et SLO (`monitoring`) ; Fiabilité d'un service Claude (`fiabilite`)
- **Citée par** : `monitoring`, `diagnostic`, `handoff`

## Sécurité et gouvernance

### 40. Injection, exfiltration et tests adverses (`injection-menaces`)

- **La citer pour** : empêcher un texte piégé de donner des ordres
- **Son image** : un inconnu glisse un faux ordre du patron dans une pile de courrier
- **Ses notions** : contenu non fiable, tests adverses, Canary token, Content Security Policy (CSP), DNS rebinding, Domain fronting, Exfiltration, Jailbreak, Lethal trifecta, Memory poisoning, OWASP Top 10 for LLM Applications, Prompt injection, Red teaming, SSRF (Server-Side Request Forgery), Taint tracking, Tool poisoning
- **À proposer à la fin** : Outils et moindre privilège (`outils-moindre-privilege`) ; Guardrails à l'exécution (`garde-fous`) ; Évaluer et classer les risques d'un déploiement (`risques`)
- **Citée par** : `tool-use`, `outils-moindre-privilege`, `garde-fous`, `risques`, `sans-surveillance`

### 41. Guardrails à l'exécution (`garde-fous`)

- **La citer pour** : bloquer un abus avec un contrôle solide
- **Son image** : une piscine : le panneau, la barrière, le maître nageur
- **Ses notions** : couches de contrôle, réglage d'un filtre, Allowlist, Chokepoint, Classifier, Defense in depth, Fail open, fail closed, Guardrail, Over-redaction, Sandbox
- **À proposer à la fin** : Injection, exfiltration et tests adverses (`injection-menaces`) ; L'humain dans la boucle (`hitl`) ; Construire et calibrer un LLM-as-judge (`juge-llm`)
- **Citée par** : `claude-code-bases`, `prompts`, `injection-menaces`

### 42. L'humain dans la boucle (`hitl`)

- **La citer pour** : placer une validation humaine au bon endroit
- **Son image** : le bouton d'arrêt d'une ligne : un seul, au bon poste, qu'on regarde vraiment
- **Ses notions** : fatigue d'approbation, délais et escalade, canUseTool, Gate, Human-in-the-loop (HITL), Seeded errors
- **À proposer à la fin** : Déléguer : Claude, l'humain ou les deux (`delegation`) ; Exécution durable d'un agent (`execution-durable`) ; Vérifier le code généré et garder un humain responsable (`revue-responsabilite`)
- **Citée par** : `delegation`, `garde-fous`, `biais`, `revue-responsabilite`

### 43. Évaluer et classer les risques d'un déploiement (`risques`)

- **La citer pour** : classer ce qui peut mal tourner
- **Son image** : la carte des risques d'une maison : ce qui arrive souvent, ce qui coûte cher
- **Ses notions** : probabilité et impact, supply chain, Denial of wallet, Residual risk, Risk register
- **À proposer à la fin** : Injection, exfiltration et tests adverses (`injection-menaces`) ; Déployer Claude Code dans une organisation (`config-entreprise`) ; Supervision et SLO (`monitoring`)
- **Citée par** : `injection-menaces`, `adr`

### 44. Conformité : de l'obligation au contrôle d'architecture (`conformite`)

- **La citer pour** : traduire une obligation en réglage
- **Son image** : un coffre de banque : où il est, combien de temps on garde, qui a signé le registre
- **Ses notions** : HIPAA, RGPD, chiffrement, BAA (Business Associate Agreement), CMEK, Data residency, Data retention, Enterprise Frontier Safeguards (EFS), HIPAA, PHI (Protected Health Information), PII, Pseudonymisation, Retention, Tenant isolation, Zero data retention (ZDR)
- **À proposer à la fin** : Choisir la surface et le runtime (`surfaces-runtimes`) ; Télémétrie et instrumentation (`telemetrie`) ; Identité, autorisation et secrets (`identite-secrets`)
- **Citée par** : `modeles`, `surfaces-runtimes`, `identite-secrets`, `telemetrie`, `config-entreprise`

### 45. Biais : mesurer un écart, trouver sa source, corriger au bon endroit (`biais`)

- **La citer pour** : mesurer un écart entre groupes et trouver sa source
- **Son image** : une balance mal réglée : deux colis identiques, deux poids différents
- **Ses notions** : métriques d'équité, sources d'un biais, Counterfactual test, Fairness metrics, Ground truth, Proxy variable
- **À proposer à la fin** : Concevoir un système d'évaluation (`evals`) ; L'humain dans la boucle (`hitl`) ; Écrire une décision : l'ADR (`adr`)
- **Citée par** : aucune pour l'instant

## Communiquer et passer la main

### 46. Exigences et SLA tenables (`exigences-sla`)

- **La citer pour** : repérer une promesse impossible à tenir
- **Son image** : un horaire de bus : on promet une fréquence, pas l'absence d'embouteillages
- **Ses notions** : promesses intenables, questions de discovery, Composite availability
- **À proposer à la fin** : Évaluer une architecture : ce qui casse en premier (`architecture-valeur`) ; Supervision et SLO (`monitoring`) ; Écrire une décision : l'ADR (`adr`)
- **Citée par** : `adr`

### 47. Écrire une décision : l'ADR (`adr`)

- **La citer pour** : écrire une décision et sa raison
- **Son image** : une page du carnet de bord : le cap, et la tempête qui l'explique
- **Ses notions** : preuves et incertitude, ADR (Architecture Decision Record), Hard constraint, Stakeholder, Trade-off
- **À proposer à la fin** : Exigences et SLA tenables (`exigences-sla`) ; Évaluer et classer les risques d'un déploiement (`risques`) ; Passer la main sans perdre le service (`handoff`)
- **Citée par** : `valeur`, `biais`, `exigences-sla`, `handoff`

### 48. Passer la main sans perdre le service (`handoff`)

- **La citer pour** : passer la main
- **Son image** : l'équipage qui change au port
- **Ses notions** : passage de relais, Handoff, Runbook
- **À proposer à la fin** : Écrire une décision : l'ADR (`adr`) ; Réponse à incident et boucle d'apprentissage (`incidents`) ; Supervision et SLO (`monitoring`)
- **Citée par** : `adr`

## Claude Code à l'échelle

### 49. Déployer Claude Code dans une organisation (`config-entreprise`)

- **La citer pour** : imposer une règle à toute une organisation
- **Son image** : le règlement d'un immeuble : le syndic fixe les communs, chacun décore chez soi
- **Ses notions** : routage vers le modèle, suivi de l'usage, Compensating control, Managed settings, MDM (Mobile Device Management), Waiver
- **À proposer à la fin** : Claude Code, les règles testables (`claude-code-bases`) ; Emballer et distribuer des workflows Claude Code (`plugins-distribution`) ; Conformité : de l'obligation au contrôle d'architecture (`conformite`)
- **Citée par** : `claude-code-bases`, `risques`, `plugins-distribution`

### 50. Emballer et distribuer des workflows Claude Code (`plugins-distribution`)

- **La citer pour** : partager un workflow Claude Code entre équipes
- **Son image** : une recette de chef devenue un kit : mêmes ingrédients, même étiquette, dans toutes les cuisines
- **Ses notions** : versions d'un plugin, catalogue, Hidden dependency, Marketplace, Pinning, Plugin
- **À proposer à la fin** : Claude Code, les règles testables (`claude-code-bases`) ; Déployer Claude Code dans une organisation (`config-entreprise`) ; Comparer deux configurations sans se tromper (`experiences`)
- **Citée par** : `claude-code-bases`, `config-entreprise`

### 51. Lancer une flotte d'agents sur du code (`flotte-parallele`)

- **La citer pour** : faire coder plusieurs agents en même temps
- **Son image** : plusieurs peintres dans une maison : une pièce chacun, et on s'accorde sur les portes
- **Ses notions** : découpage par fichiers et contrats, ordre d'intégration, Agent team, Bottleneck, Correlated failure, Dynamic workflow, Fan-out, Merge queue, Semantic conflict, Worktree
- **À proposer à la fin** : Orchestrateur et subagents (`multi-agents`) ; Vérifier le code généré et garder un humain responsable (`revue-responsabilite`) ; Agents sans surveillance, planifiés ou déclenchés (`sans-surveillance`)
- **Citée par** : `multi-agents`, `revue-responsabilite`

### 52. Vérifier le code généré et garder un humain responsable (`revue-responsabilite`)

- **La citer pour** : vérifier du code écrit par une IA
- **Son image** : une signature au bas d'un plan : quelqu'un en répond
- **Ses notions** : revue IA, faux contrôles, propriétaire humain, Code owner, Escaped defect, Rubber stamping, Separation of duties, Shadow mode
- **À proposer à la fin** : Construire et calibrer un LLM-as-judge (`juge-llm`) ; L'humain dans la boucle (`hitl`) ; Lancer une flotte d'agents sur du code (`flotte-parallele`)
- **Citée par** : `juge-llm`, `hitl`, `flotte-parallele`

### 53. Agents sans surveillance, planifiés ou déclenchés (`sans-surveillance`)

- **La citer pour** : laisser tourner un agent la nuit
- **Son image** : un gardien de nuit : une ronde précise, peu de clés, et un numéro à appeler
- **Ses notions** : déclencheur livré deux fois, planification, escalade, Alert storm, Dead man's switch
- **À proposer à la fin** : Exécution durable d'un agent (`execution-durable`) ; Injection, exfiltration et tests adverses (`injection-menaces`) ; Identité, autorisation et secrets (`identite-secrets`)
- **Citée par** : `execution-durable`, `flotte-parallele`

## Index : dans quelle leçon est expliquée une notion

| Notion | Leçon |
|---|---|
| A/B test | `experiences` |
| A2A (Agent2Agent) | `connexions` |
| Abstention threshold | `ancrage` |
| Adaptive thinking | `modeles` |
| ADR (Architecture Decision Record) | `adr` |
| Advisor | `multi-agents` |
| Agent | `patterns` |
| Agent Card | `connexions` |
| Agent SDK | `sdk-managed-agents` |
| Agent team | `flotte-parallele` |
| Agentic search | `rag` |
| AGENTS.md | `claude-code-bases` |
| agrégation entre traces | `traces` |
| Alert fatigue | `monitoring` |
| Alert storm | `sans-surveillance` |
| Allowlist | `garde-fous` |
| allowlists MCP | `mcp-production` |
| Anchor set | `juge-llm` |
| API Claude | `surfaces-runtimes` |
| API sans mémoire (stateless) | `messages-api` |
| appels parallèles | `tool-use` |
| Append-only | `contexte-memoire` |
| ask et deny | `claude-code-bases` |
| Async tools | `tool-use` |
| Audience (aud) | `identite-secrets` |
| audit des outils | `outils-moindre-privilege` |
| Audit log | `identite-secrets` |
| Augmented LLM | `patterns` |
| Auto memory | `claude-code-bases` |
| Automation bias | `delegation` |
| BAA (Business Associate Agreement) | `conformite` |
| Backoff | `fiabilite` |
| Backpressure | `debit-capacite` |
| balises XML | `prompts` |
| bascule | `migration-modele` |
| Base rate | `juge-llm` |
| Baseline | `migration-modele` |
| Bedrock | `surfaces-runtimes` |
| Binding constraint | `debit-capacite` |
| Blast radius | `outils-moindre-privilege` |
| BM25 | `rag` |
| Bottleneck | `flotte-parallele` |
| boucle d'agent | `tool-use` |
| Breaking change | `changements` |
| Brief | `multi-agents` |
| budget de tokens | `contexte-memoire` |
| budgets par tenant | `cout` |
| Burn rate | `monitoring` |
| Burndown rate | `debit-capacite` |
| Cache breakpoint | `prompt-caching` |
| Cache hit rate | `prompt-caching` |
| cadre AI Fluency | `delegation` |
| Calibration | `juge-llm` |
| Canary | `changements` |
| Canary token | `injection-menaces` |
| canUseTool | `hitl` |
| Capability bloat | `outils-moindre-privilege` |
| capture du contenu | `telemetrie` |
| Cascade | `cout` |
| catalogue | `plugins-distribution` |
| Chain-of-thought | `prompts` |
| chargement différé | `decouverte-progressive` |
| Checkpoint | `execution-durable` |
| chiffrement | `conformite` |
| choix du mécanisme d'intégration | `connexions` |
| choix entre workflow et agent | `patterns` |
| Chokepoint | `garde-fous` |
| Chunking | `rag` |
| Circuit breaker | `fiabilite` |
| Citations | `ancrage` |
| Claim | `identite-secrets` |
| Classifier | `garde-fous` |
| claude -p | `claude-code-bases` |
| Claude Managed Agents | `sdk-managed-agents` |
| CLAUDE.md | `claude-code-bases` |
| clé API statique | `identite-secrets` |
| client | `mcp-bases` |
| CMEK | `conformite` |
| Code owner | `revue-responsabilite` |
| Cohen's kappa | `juge-llm` |
| cohortes et échecs évitables | `traces` |
| communication | `incidents` |
| Compaction | `contexte-memoire` |
| comparaisons multiples | `experiences` |
| Compensating control | `config-entreprise` |
| Composite availability | `exigences-sla` |
| Confidence interval | `experiences` |
| Confused deputy | `identite-secrets` |
| Confusion matrix | `juge-llm` |
| Contamination | `evals` |
| Content Security Policy (CSP) | `injection-menaces` |
| contenu non fiable | `injection-menaces` |
| Context editing | `contexte-memoire` |
| Context isolation | `multi-agents` |
| Context propagation | `telemetrie` |
| Context rot | `contexte-memoire` |
| Context window | `contexte-memoire` |
| contexte | `intro` |
| Contextual retrieval | `rag` |
| contrainte limitante du choix | `choix-modele-effort` |
| Control pair | `juge-llm` |
| contrôle d'accès dans la chaîne | `architecture-valeur` |
| corpus complet | `rag` |
| Correlated failure | `flotte-parallele` |
| Cost per successful task | `cout` |
| couches de contrôle | `garde-fous` |
| Counterfactual test | `biais` |
| coût et cache dans les traces | `telemetrie` |
| coût par tâche réussie d'un modèle | `choix-modele-effort` |
| coût par tâche réussie d'une flotte | `cout` |
| couverture | `evals` |
| Covered Models | `modeles` |
| critères de délégation | `delegation` |
| critères de sortie | `prompts` |
| Custom tool | `sdk-managed-agents` |
| Data residency | `conformite` |
| Data retention | `conformite` |
| date de coupure | `modeles` |
| Dead man's switch | `sans-surveillance` |
| déclencheur livré deux fois | `sans-surveillance` |
| décomposition de l'attente | `latence` |
| découpage par fichiers et contrats | `flotte-parallele` |
| Defense in depth | `garde-fous` |
| dégradation | `fiabilite` |
| délais et escalade | `hitl` |
| Delegation boundary | `patterns` |
| Denial of wallet | `risques` |
| déploiement progressif | `changements` |
| dérive et régression | `monitoring` |
| description d'un outil | `tool-use` |
| dire « je ne sais pas » | `ancrage` |
| Discordant pairs | `experiences` |
| Distribution drift | `monitoring` |
| DNS rebinding | `injection-menaces` |
| Domain fronting | `injection-menaces` |
| droits d'accès par document | `rag` |
| Durable execution | `execution-durable` |
| Durable workflow engine | `execution-durable` |
| durée de vie du cache | `prompt-caching` |
| Dynamic workflow | `flotte-parallele` |
| échantillonnage selon la question | `traces` |
| écriture et lecture du cache | `prompt-caching` |
| Effort | `choix-modele-effort` |
| Elicitation | `mcp-bases` |
| Embedding | `rag` |
| Enterprise Frontier Safeguards (EFS) | `conformite` |
| environnement et événements de Managed Agents | `sdk-managed-agents` |
| erreurs 429 et 529 | `fiabilite` |
| erreurs HTTP | `messages-api` |
| Error budget | `monitoring` |
| Error propagation | `multi-agents` |
| escalade | `sans-surveillance` |
| Escalation rate | `cout` |
| Escaped defect | `revue-responsabilite` |
| Eval | `evals` |
| eval de capacité | `evals` |
| eval de régression | `evals` |
| Eval saturation | `evals` |
| Evaluator-optimizer | `patterns` |
| événements du streaming | `messages-api` |
| Event sourcing | `execution-durable` |
| Excessive agency | `outils-moindre-privilege` |
| Exemplar | `monitoring` |
| exemples | `prompts` |
| Exfiltration | `injection-menaces` |
| Expand and contract | `changements` |
| Fable) | `modeles` |
| Fail open, fail closed | `garde-fous` |
| Failure cohort | `traces` |
| Fairness metrics | `biais` |
| Fallback | `fiabilite` |
| Fan-out | `flotte-parallele` |
| Fast mode | `latence` |
| fatigue d'approbation | `hitl` |
| faux contrôles | `revue-responsabilite` |
| Fencing token | `execution-durable` |
| fenêtre entre l'effet et la note | `execution-durable` |
| fenêtre saturée | `contexte-memoire` |
| Few-shot | `prompts` |
| files et priorités | `debit-capacite` |
| Fine-tuning | `rag` |
| Flush | `telemetrie` |
| Gate | `hitl` |
| Gateway | `debit-capacite` |
| Golden set | `evals` |
| Google Cloud | `surfaces-runtimes` |
| goulot de la chaîne | `architecture-valeur` |
| Graceful shutdown | `execution-durable` |
| Grader | `evals` |
| Ground truth | `biais` |
| Groundedness | `ancrage` |
| Guardrail | `garde-fous` |
| Hallucination | `ancrage` |
| Handoff | `handoff` |
| Hard constraint | `adr` |
| Harness | `patterns` |
| harness | `diagnostic` |
| Head sampling | `telemetrie` |
| Headless | `claude-code-bases` |
| Hedged request | `latence` |
| Hidden dependency | `plugins-distribution` |
| hiérarchie d'agents | `multi-agents` |
| HIPAA | `conformite` |
| HIPAA | `conformite` |
| Holdout set | `evals` |
| Hook | `claude-code-bases` |
| hôte | `mcp-bases` |
| HTTP streamable | `mcp-bases` |
| Human-in-the-loop (HITL) | `hitl` |
| Hybrid search | `rag` |
| ID de modèle | `modeles` |
| Idempotency key | `fiabilite` |
| identité de l'agent ou de l'utilisateur | `identite-secrets` |
| images et PDF | `messages-api` |
| Inference profile | `surfaces-runtimes` |
| Inter-rater reliability | `juge-llm` |
| Interleaving | `experiences` |
| is_error | `tool-use` |
| ITPM, OTPM, RPM | `debit-capacite` |
| Jailbreak | `injection-menaces` |
| Judge drift | `juge-llm` |
| JWT (JSON Web Token) | `identite-secrets` |
| Kill switch | `incidents` |
| Lease | `execution-durable` |
| Least privilege | `outils-moindre-privilege` |
| Lethal trifecta | `injection-menaces` |
| Lift | `traces` |
| LLM | `intro` |
| LLM-as-judge | `juge-llm` |
| Load shedding | `incidents` |
| Loi de Little | `architecture-valeur` |
| Lookback | `prompt-caching` |
| maintenance | `architecture-valeur` |
| Managed settings | `config-entreprise` |
| Marketplace | `plugins-distribution` |
| max_tokens | `messages-api` |
| MCP (Model Context Protocol) | `mcp-bases` |
| MCP connector | `mcp-bases` |
| MCP host | `mcp-bases` |
| MCP tunnel | `mcp-bases` |
| MDM (Mobile Device Management) | `config-entreprise` |
| Memory poisoning | `injection-menaces` |
| Memory tool | `contexte-memoire` |
| Merge queue | `flotte-parallele` |
| Message Batches | `debit-capacite` |
| métriques d'équité | `biais` |
| métriques de retrieval | `ancrage` |
| Microsoft Foundry | `surfaces-runtimes` |
| Minimal footprint | `outils-moindre-privilege` |
| Minimum detectable effect | `experiences` |
| mitigation | `incidents` |
| modèle | `diagnostic` |
| MRTR (Multi Round-Trip Requests) | `mcp-bases` |
| Multiple comparisons | `experiences` |
| Noisy neighbor | `debit-capacite` |
| nombre de cas | `experiences` |
| Non-inferiority | `experiences` |
| Novelty effect | `experiences` |
| OAuth | `identite-secrets` |
| Observability | `telemetrie` |
| On-behalf-of | `identite-secrets` |
| OpenTelemetry | `telemetrie` |
| Opus | `modeles` |
| Oracle context | `ancrage` |
| Orchestrator-workers | `multi-agents` |
| ordre d'intégration | `flotte-parallele` |
| Outcome | `evals` |
| outil ou données | `diagnostic` |
| Over-redaction | `garde-fous` |
| OWASP Top 10 for LLM Applications | `injection-menaces` |
| p50, p95, p99 | `latence` |
| Paired comparison | `experiences` |
| paliers d'autonomie | `delegation` |
| parallelization | `patterns` |
| parité des fonctions | `surfaces-runtimes` |
| parité entre plateformes | `mcp-production` |
| pass@k, pass^k | `evals` |
| passage de relais | `handoff` |
| Path traversal | `contexte-memoire` |
| Peeking | `experiences` |
| Permission mode | `claude-code-bases` |
| permissions allow | `claude-code-bases` |
| PHI (Protected Health Information) | `conformite` |
| PII | `conformite` |
| pilote | `valeur` |
| Pinning | `plugins-distribution` |
| plafond de coût ou de SLA | `valeur` |
| planification | `sans-surveillance` |
| Plugin | `plugins-distribution` |
| Position bias | `juge-llm` |
| Postmortem | `incidents` |
| pouvoir de blocage du juge | `juge-llm` |
| Power | `experiences` |
| Precision | `juge-llm` |
| Prefill | `messages-api` |
| Preserved thinking | `contexte-memoire` |
| preuves et incertitude | `adr` |
| probabilité et impact | `risques` |
| Programmatic tool calling | `tool-use` |
| Progressive disclosure | `decouverte-progressive` |
| promesses intenables | `exigences-sla` |
| Prompt caching | `prompt-caching` |
| Prompt chaining | `patterns` |
| Prompt injection | `injection-menaces` |
| prompts | `mcp-bases` |
| propriétaire humain | `revue-responsabilite` |
| Proxy metric | `evals` |
| Proxy variable | `biais` |
| Pseudonymisation | `conformite` |
| questions de discovery | `exigences-sla` |
| quotas | `debit-capacite` |
| RAG | `rag` |
| Ramp limit | `debit-capacite` |
| Rate limit | `debit-capacite` |
| Recall | `juge-llm` |
| Recall@k | `ancrage` |
| Red teaming | `injection-menaces` |
| réduire | `outils-moindre-privilege` |
| refaire la baseline | `migration-modele` |
| Refusal | `fiabilite` |
| réglage d'un filtre | `garde-fous` |
| règle du préfixe | `prompt-caching` |
| remplacer | `outils-moindre-privilege` |
| reprise de session | `execution-durable` |
| Reranker | `rag` |
| Reranking | `rag` |
| Residual risk | `risques` |
| resources | `mcp-bases` |
| résultat mesurable | `valeur` |
| Retention | `conformite` |
| retirer | `outils-moindre-privilege` |
| retrait d'un modèle | `migration-modele` |
| retry | `fiabilite` |
| revue IA | `revue-responsabilite` |
| RGPD | `conformite` |
| Risk register | `risques` |
| ROI | `valeur` |
| rôles | `messages-api` |
| Rollback | `incidents` |
| routage vers le modèle | `config-entreprise` |
| Routing | `patterns` |
| Rubber stamping | `revue-responsabilite` |
| Rubric | `juge-llm` |
| Rule of three | `delegation` |
| Runbook | `handoff` |
| Runtime | `surfaces-runtimes` |
| Saga | `fiabilite` |
| Sample ratio mismatch | `experiences` |
| Sandbox | `garde-fous` |
| Scope | `identite-secrets` |
| Secret scanning | `identite-secrets` |
| Seeded errors | `hitl` |
| Self-preference | `juge-llm` |
| Semantic conflict | `flotte-parallele` |
| Sensitivity analysis | `valeur` |
| Separation of duties | `revue-responsabilite` |
| Server tools | `tool-use` |
| serveur | `mcp-bases` |
| serveur MCP sans état | `mcp-production` |
| session | `sdk-managed-agents` |
| settings | `claude-code-bases` |
| seuils d'alerte | `monitoring` |
| SEV1, SEV2, SEV3 | `incidents` |
| Shadow mode | `revue-responsabilite` |
| Skill | `decouverte-progressive` |
| SKILL.md | `decouverte-progressive` |
| SLI, SLO, SLA | `monitoring` |
| Slice | `evals` |
| Snapshot | `modeles` |
| Sonnet | `modeles` |
| sources d'un biais | `biais` |
| Span | `telemetrie` |
| SSRF (Server-Side Request Forgery) | `injection-menaces` |
| Stakeholder | `adr` |
| Stakes | `delegation` |
| Standard error | `experiences` |
| stdio | `mcp-bases` |
| Step-up | `identite-secrets` |
| Stop reason | `messages-api` |
| Stopping criterion | `valeur` |
| Straggler | `multi-agents` |
| Streaming | `latence` |
| Structured outputs | `messages-api` |
| Subagent | `multi-agents` |
| suivi de l'usage | `config-entreprise` |
| supply chain | `risques` |
| synthèse | `multi-agents` |
| System prompt | `prompts` |
| Tail latency | `latence` |
| Tail sampling | `traces` |
| Taint tracking | `injection-menaces` |
| Task budget | `cout` |
| Tenant | `debit-capacite` |
| Tenant isolation | `conformite` |
| tests adverses | `injection-menaces` |
| tiers (Haiku | `modeles` |
| Time to first token (TTFT) | `latence` |
| Token | `modeles` |
| Token passthrough | `identite-secrets` |
| Tokenizer | `modeles` |
| Tool poisoning | `injection-menaces` |
| Tool runner | `tool-use` |
| Tool search | `decouverte-progressive` |
| tool_choice | `tool-use` |
| tool_use et tool_result | `tool-use` |
| tools | `mcp-bases` |
| Top-k | `rag` |
| Trace | `telemetrie` |
| Trade-off | `adr` |
| Trajectory | `evals` |
| Transcript | `evals` |
| tri | `incidents` |
| TTL (time to live) | `prompt-caching` |
| tunnel vers un serveur privé | `mcp-production` |
| types d'échec et étiquetage | `traces` |
| Underspecified prompt | `prompts` |
| usage | `messages-api` |
| Usage tier | `debit-capacite` |
| valeur nette | `valeur` |
| Value pillars | `valeur` |
| Vault | `identite-secrets` |
| Verbosity bias | `juge-llm` |
| versions d'outils et de prompts | `changements` |
| versions d'un plugin | `plugins-distribution` |
| vue d'ensemble | `intro` |
| Waiver | `config-entreprise` |
| Workflow | `patterns` |
| Workload Identity Federation (WIF) | `identite-secrets` |
| Workspace | `identite-secrets` |
| Workspace trust | `claude-code-bases` |
| Worktree | `flotte-parallele` |
| Zero data retention (ZDR) | `conformite` |
| Zero-shot | `prompts` |
