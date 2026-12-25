/* Simulateurs interactifs. Chaque fonction reçoit le conteneur <div class="lab">. */
window.LABS = (() => {
  const $ = (s, r) => r.querySelector(s), $$ = (s, r) => [...r.querySelectorAll(s)];
  const nf = (x, d = 0) => x.toLocaleString('fr-FR', { minimumFractionDigits: d, maximumFractionDigits: d });
  const usd = (x) => (x >= 1000 ? nf(x) : x >= 1 ? nf(x, 2) : nf(x, 4)) + '\u00a0$';
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const range = (id, label, min, max, step, val) => `<label>${label}<output data-o="${id}"></output><input type="range" data-i="${id}" min="${min}" max="${max}" step="${step}" value="${val}"></label>`;
  const check = (id, label, on) => `<label class="ck"><input type="checkbox" data-i="${id}"${on ? ' checked' : ''}><span>${label}</span></label>`;
  const select = (id, label, opts) => `<label>${label}<select data-i="${id}">${opts.map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select></label>`;
  const frame = (el, title, hint, body) => { el.innerHTML = `<h4>${title}</h4><p class="hint">${hint}</p>${body}`; };
  /* Lit tous les champs, appelle draw(v) à chaque changement. */
  const bind = (el, draw) => { const run = () => { const v = {}; $$('[data-i]', el).forEach((x) => { v[x.dataset.i] = x.type === 'checkbox' ? x.checked : x.tagName === 'SELECT' ? x.value : +x.value; }); draw(v, (id, t) => { const o = $(`[data-o="${id}"]`, el); if (o) o.textContent = t; }); }; el.addEventListener('input', run); run(); return run; };

  const L = {};

  L['agent-loop'] = (el) => {
    const steps = [
      ['human', 'user', 'Rembourse la commande 812, elle est arrivée cassée.', 'Ton code envoie la question et la liste des outils.', 900, 0],
      ['claude', 'assistant : tool_use', 'get_order(id: 812)', '`stop_reason` vaut `tool_use`. Claude demande, il n\'exécute rien.', 0, 60],
      ['code', 'user : tool_result', '{ montant: 42, livrée: hier, client: C-19 }', 'Ton code vérifie les droits, exécute, puis renvoie le résultat avec le même identifiant.', 1040, 0],
      ['claude', 'assistant : tool_use ×2', 'check_policy(motif: cassé) et get_customer(id: C-19)', 'Deux appels dans la même réponse : ils sont indépendants, donc parallèles.', 0, 95],
      ['code', 'user : tool_result ×2', '{ éligible: oui } et { risque: faible }', 'Les deux résultats reviennent dans un seul message.', 1320, 0],
      ['claude', 'assistant : tool_use', 'refund(commande: 812, montant: 42)', 'Action irréversible : c\'est ici que ton harness place un gate et une clé d\'idempotence.', 0, 70],
      ['code', 'user : tool_result', '{ statut: remboursé, reçu: R-55 }', 'Le reçu sert de preuve si la requête doit être rejouée.', 1480, 0],
      ['claude', 'assistant : texte', 'C\'est fait : 42 euros remboursés, reçu R-55.', '`stop_reason` vaut `end_turn`. La boucle s\'arrête.', 0, 40]];
    let i = 0;
    const draw = () => {
      const on = steps.slice(0, i + 1), inp = on.reduce((s, x) => s + x[4], 0), out = on.reduce((s, x) => s + x[5], 0), calls = on.filter((x) => x[0] === 'claude').length;
      frame(el, 'La boucle d\'agent, pas à pas', 'Chaque message reste dans le tableau <code>messages</code> et sera relu à l\'appel suivant.', `${on.map((x) => `<div class="blk r-${x[0]}"><span class="tg">${x[1]}</span><span class="grow">${esc(x[2])}</span></div>`).join('')}
        <div class="res" style="margin-top:.9rem"><p>${steps[i][3].replace(/`([^`]+)`/g, '<code>$1</code>')}</p><div class="trio" style="margin:0"><span><span class="n">${calls}</span>appels à l'API</span><span><span class="n">${nf(inp)}</span>tokens d'entrée cumulés</span><span><span class="n">${nf(out)}</span>tokens de sortie</span></div></div>
        <p class="row" style="margin:1rem 0 0"><button class="btn sm" data-s="-1"${i ? '' : ' disabled'}>Reculer</button><button class="btn sm pri" data-s="1"${i < steps.length - 1 ? '' : ' disabled'}>Étape suivante</button><button class="btn sm ghost" data-s="0">Recommencer</button></p>`);
      $$('[data-s]', el).forEach((b) => { b.onclick = () => { const s = +b.dataset.s; i = s ? i + s : 0; draw(); $(`[data-s="${s || 1}"]:not(:disabled)`, el)?.focus({ preventScroll: true }); }; });
    }; draw();
  };

  L.cache = (el) => {
    let b = [{ t: 'Date et heure', n: 20, v: 1 }, { t: 'Outils et consignes', n: 6000 }, { t: 'Documents de référence', n: 14000 }, { t: 'Nom du client', n: 10, v: 1 }, { t: 'Question', n: 80, v: 1 }], brk = 3;
    const draw = () => {
      let same = true, hit = 0; const upto = b.slice(0, brk); upto.forEach((x) => { if (x.v) same = false; }); const pre = upto.reduce((s, x) => s + x.n, 0), tot = b.reduce((s, x) => s + x.n, 0); if (same) hit = pre;
      const cost = (same ? hit * 0.1 : pre * 1.25) + (tot - pre), save = 1 - cost / tot;
      frame(el, 'Ordonne le prompt', 'Déplace les blocs et le breakpoint. Les blocs marqués « variable » changent à chaque requête.', `${b.map((x, i) => `<div class="blk r-${x.v ? 'danger' : 'ok'}"><span class="grow"><b>${x.t}</b>, ${nf(x.n)} tokens</span><span class="tg">${x.v ? 'variable' : 'stable'}</span><button data-u="${i}" aria-label="Monter ${x.t}"${i ? '' : ' disabled'}>↑</button><button data-d="${i}" aria-label="Descendre ${x.t}"${i < b.length - 1 ? '' : ' disabled'}>↓</button></div>${i + 1 === brk ? '<div class="brk">cache_control</div>' : ''}`).join('')}
        <div class="lab-r">${range('k', 'Position du breakpoint', 1, 5, 1, brk)}</div>
        <div class="res" style="margin-top:.8rem"><div class="trio"><span><span class="n">${nf(hit)}</span>tokens relus du cache</span><span><span class="n">${nf(same ? 0 : pre)}</span>tokens réécrits à chaque appel</span><span><span class="n">${save >= 0 ? '-' : '+'}${nf(Math.abs(save) * 100)}\u00a0%</span>sur le coût d'entrée</span></div>
        <p>${!same ? `Un bloc variable se trouve avant le breakpoint. Le préfixe change à chaque requête : tu paies l'écriture et tu ne relis jamais rien.` : pre < 1000 ? 'Le préfixe est stable, mais presque vide. Fais-y entrer plus de contenu stable.' : hit >= 20000 ? 'Tout le contenu stable est relu depuis le cache. C\'est l\'ordre optimal.' : 'Ça marche, mais il reste du contenu stable après le breakpoint.'}</p></div><p class="hint" style="margin:.6rem 0 0">Hypothèse : écriture à 1,25 fois le prix, lecture à 0,1 fois, à partir de la deuxième requête.</p>`);
      $('[data-o=k]', el).textContent = `après le bloc ${brk}`;
      $('[data-i=k]', el).oninput = (ev) => { brk = +ev.target.value; draw(); $('[data-i=k]', el).focus(); };
      const mv = (i, j, k) => { [b[i], b[j]] = [b[j], b[i]]; draw(); ($(`[data-${k}="${j}"]:not(:disabled)`, el) || $(`[data-${k === 'u' ? 'd' : 'u'}="${j}"]`, el))?.focus({ preventScroll: true }); };
      $$('[data-u]', el).forEach((x) => { x.onclick = () => mv(+x.dataset.u, +x.dataset.u - 1, 'u'); }); $$('[data-d]', el).forEach((x) => { x.onclick = () => mv(+x.dataset.d, +x.dataset.d + 1, 'd'); });
    }; draw();
  };

  L.cost = (el) => {
    const P = { fable: ['Fable 5.2', 8, 40, 0.2], opus: ['Opus 5.6', 4, 20, 0.2], sonnet: ['Sonnet 5.6', 2, 10, 0.1], haiku: ['Haiku 5.5, prompt sous 100 000 tokens', 0.1, 0.5, 0.01] };
    frame(el, 'Calculateur de coût', 'Prix publics de l\'API au 25 décembre 2026, en dollars par million de tokens. L\'examen ne demande pas de les retenir.', `<div class="grid">${select('m', 'Modèle', Object.entries(P).map(([k, v]) => [k, v[0]]))}${range('q', 'Requêtes par jour', 1000, 200000, 1000, 20000)}${range('i', 'Tokens d\'entrée par requête', 500, 100000, 500, 12000)}${range('o', 'Tokens de sortie par requête', 50, 8000, 50, 600)}${range('c', 'Part de l\'entrée lue du cache', 0, 95, 5, 0)}<div>${check('b', 'Message Batches (moitié prix, réponse différée)')}</div></div><div class="res"></div>`);
    $('[data-i=m]', el).value = 'opus';
    bind(el, (v, o) => {
      const [, pi, po, pr] = P[v.m], c = v.c / 100, k = v.b ? 0.5 : 1; o('q', nf(v.q)); o('i', nf(v.i)); o('o', nf(v.o)); o('c', v.c + '\u00a0%');
      const f = (x) => (x * v.q * 30 * k) / 1e6, fresh = f(v.i * (1 - c) * pi), read = f(v.i * c * pr), out = f(v.o * po), tot = fresh + read + out, S = [['Entrée plein tarif', fresh, 'var(--rs-danger)'], ['Entrée lue du cache', read, 'var(--rs-ok)'], ['Sortie, thinking compris', out, 'var(--rs-claude)']], top = [...S].sort((a, b) => b[1] - a[1])[0];
      $('.res', el).innerHTML = `<div class="trio"><span><span class="n">${usd(tot)}</span>par mois</span><span><span class="n">${usd(tot / v.q / 30)}</span>par requête</span></div><div class="hb" role="img" aria-label="Répartition du coût">${S.map((x) => `<i style="width:${(x[1] / tot) * 100}%;background:${x[2]}"></i>`).join('')}</div><div class="leg">${S.map((x) => `<span><i style="background:${x[2]}"></i>${x[0]} ${nf((x[1] / tot) * 100)}\u00a0%</span>`).join('')}</div><p style="margin-top:.8rem">Premier poste : <b>${top[0].toLowerCase()}</b>. ${top === S[2] ? 'Le cache n\'y changera rien. Regarde l\'effort, la longueur demandée et le modèle.' : top === S[0] ? 'Commence par le cache, puis par ce que tu peux retirer du contexte.' : 'Le cache fait déjà son travail. Raccourcis le contexte lui-même.'}</p>`;
    });
  };

  L.retry = (el) => {
    frame(el, 'Mille remboursements, un réseau imparfait', 'Un timeout sur trois survient avant l\'exécution, deux sur trois après : l\'action a eu lieu, seule la réponse s\'est perdue.', `<div class="grid">${range('t', 'Taux de timeouts', 0, 30, 1, 8)}${range('n', 'Tentatives au maximum', 1, 5, 1, 3)}<div>${check('k', 'Clé d\'idempotence envoyée à l\'API de paiement')}</div></div><div class="res"></div><ol class="log"></ol>`);
    bind(el, (v, o) => {
      o('t', v.t + '\u00a0%'); o('n', String(v.n)); let s = 42; const rnd = () => ((s = (Math.imul(s, 1103515245) + 12345) & 0x7fffffff) / 0x7fffffff);
      let dup = 0, none = 0, unk = 0; const log = [];
      for (let i = 1; i <= 1000; i++) { let paid = 0, ok = false; for (let a = 0; a < v.n && !ok; a++) { const x = rnd() * 100 < v.t, after = rnd() < 0.667; if (!x || after) { if (!paid || !v.k) paid++; } if (!x) ok = true; } if (paid > 1) dup++; if (!paid) none++; if (!ok) unk++; if ((paid > 1 || !ok) && log.length < 40) log.push(paid > 1 ? `<li class="r">dossier ${i} : payé ${paid} fois</li>` : `<li>dossier ${i} : ${paid ? 'payé une fois, mais ton code ne le sait pas' : 'jamais payé'}</li>`); }
      $('.res', el).innerHTML = `<div class="trio"><span><span class="n">${nf(dup)}</span>payés en double</span><span><span class="n">${nf(none)}</span>jamais payés</span><span><span class="n">${nf(unk)}</span>sans réponse finale</span></div><p>${v.k ? (unk ? 'Aucun doublon : l\'API reconnaît la clé et rend le premier résultat. Il reste à rapprocher les dossiers sans réponse.' : 'Aucun doublon et aucun dossier perdu.') : dup ? 'Chaque retry après une exécution réussie paie une deuxième fois. Allonger le timeout réduirait le nombre de cas sans fermer la faille.' : v.n === 1 ? 'Sans retry, pas de doublon, mais des dossiers restent dans le doute.' : 'Augmente le taux de timeouts pour voir les doublons apparaître.'}</p>`;
      $('.log', el).innerHTML = log.join('') || '<li class="g">Rien à signaler.</li>';
    });
  };

  L.trials = (el) => {
    frame(el, 'Combien de cas pour détecter un écart ?', 'Comparaison appariée de deux configurations, avec un risque d\'erreur de 5\u00a0% et une puissance de 80\u00a0%.', `<div class="grid">${range('d', 'Écart à détecter, en points', 1, 15, 0.5, 5)}${range('k', 'Essais par cas', 1, 10, 1, 1)}${range('b', 'Variance due au choix des cas', 0.005, 0.1, 0.0025, 0.0275)}${range('w', 'Variance d\'un essai à l\'autre', 0.02, 0.4, 0.02, 0.12)}${range('c', 'Coût d\'une exécution, en dollars', 0.01, 3, 0.01, 0.04)}</div><div class="res"></div>`);
    bind(el, (v, o) => {
      o('d', nf(v.d, 1)); o('k', String(v.k)); o('b', nf(v.b, 4)); o('w', nf(v.w, 2)); o('c', usd(v.c)); const V = v.b + v.w / v.k, n = Math.ceil((7.85 * V) / (v.d / 100) ** 2), runs = n * v.k * 2, share = v.b / V;
      $('.res', el).innerHTML = `<div class="trio"><span><span class="n">${nf(n)}</span>cas différents</span><span><span class="n">${nf(runs)}</span>exécutions pour A et B</span><span><span class="n">${usd(runs * v.c)}</span>par comparaison</span></div><div class="hb" role="img" aria-label="Origine de la variance"><i style="width:${share * 100}%;background:var(--rs-data)"></i><i style="width:${(1 - share) * 100}%;background:var(--rs-claude)"></i></div><div class="leg"><span><i style="background:var(--rs-data)"></i>choix des cas ${nf(share * 100)}\u00a0%</span><span><i style="background:var(--rs-claude)"></i>hasard d'un essai ${nf((1 - share) * 100)}\u00a0%</span></div><p style="margin-top:.8rem">${share > 0.6 ? 'Le choix des cas domine : répéter n\'aide presque plus, ajoute des cas nouveaux.' : 'Le hasard d\'un essai domine : répéter chaque cas réduit nettement le nombre de cas à trouver.'}</p>`;
    });
  };

  L.kappa = (el) => {
    frame(el, 'Le juge mérite-t-il un pouvoir de blocage ?', 'Compte les réponses selon le verdict des humains et celui du juge.', `<div class="grid">${[['a', 'Bonnes selon les deux', 70], ['b', 'Humain mauvaise, juge bonne', 12], ['c', 'Humain bonne, juge mauvaise', 3], ['d', 'Mauvaises selon les deux', 15]].map(([k, t, v]) => `<label>${t}<input type="number" min="0" max="9999" data-i="${k}" value="${v}"></label>`).join('')}</div><div class="res"></div>`);
    bind(el, ({ a, b, c, d }) => {
      const n = a + b + c + d, R = $('.res', el); if (!n) { R.innerHTML = '<p>Entre au moins une réponse.</p>'; return; }
      const po = (a + d) / n, pe = ((a + b) * (a + c) + (c + d) * (b + d)) / n / n, k = pe === 1 ? 0 : (po - pe) / (1 - pe), miss = b + d ? b / (b + d) : 0, fp = a + c ? c / (a + c) : 0;
      R.innerHTML = `<div class="trio"><span><span class="n">${nf(po * 100)}\u00a0%</span>accord brut</span><span><span class="n">${nf(pe * 100)}\u00a0%</span>accord dû au hasard</span><span><span class="n">${nf(k, 2)}</span>kappa de Cohen</span></div><p>Le juge laisse passer <b>${nf(miss * 100)}\u00a0%</b> des mauvaises réponses et rejette à tort <b>${nf(fp * 100)}\u00a0%</b> des bonnes.</p><p>${k >= 0.8 ? 'Accord très fort. Il peut bloquer, avec un contrôle régulier par échantillon.' : k >= 0.6 ? 'Accord correct. Garde-le en avis non bloquant, et regarde de près les défauts manqués.' : k > 0.2 ? 'Accord insuffisant pour bloquer. Corrige la rubric avec les désaccords, puis mesure de nouveau.' : 'À peine mieux que le hasard, même si l\'accord brut paraît élevé. Ne lui confie aucune décision.'}</p>`;
    });
  };

  L.context = (el) => {
    frame(el, 'Une fenêtre qui se remplit', 'Un agent lit des fichiers à chaque tour. Fais défiler les tours et compare trois stratégies.', `<div class="grid">${range('t', 'Tour', 1, 60, 1, 20)}${range('r', 'Résultat d\'outil par tour, en tokens', 1000, 20000, 1000, 8000)}${select('s', 'Stratégie', [['none', 'Aucune'], ['edit', 'Context editing : effacer les vieux résultats'], ['comp', 'Compaction : résumer au seuil']])}${range('w', 'Seuil de déclenchement, en milliers de tokens', 50, 400, 10, 150)}</div><div class="res"></div>`);
    bind(el, (v, o) => {
      o('t', String(v.t)); o('r', nf(v.r)); o('w', nf(v.w) + '\u00a0000'); const W = 1e6, sys = 12000, turn = 900; let tools = 0, talk = 0, sum = 0, ev = 0, first = 0, paid = 0;
      for (let i = 1; i <= v.t; i++) { tools += v.r; talk += turn; if (sys + tools + talk + sum > v.w * 1000) { if (v.s === 'edit') { const keep = 3 * v.r; if (tools > keep) { tools = keep; ev++; first ||= i; } } if (v.s === 'comp') { sum = 5000; tools = v.r; talk = turn; ev++; first ||= i; } } paid += Math.min(W, sys + tools + talk + sum); }
      const tot = sys + tools + talk + sum, full = Math.max(W * 0.4, tot * 1.05), S = [['System et outils', sys, 'var(--rs-claude)'], ['Résumé', sum, 'var(--rs-ok)'], ['Conversation', talk, 'var(--rs-human)'], ['Résultats d\'outils', tools, 'var(--rs-data)']].filter((x) => x[1]);
      $('.res', el).innerHTML = `<div class="trio"><span><span class="n">${nf(tot)}</span>tokens dans le contexte</span><span><span class="n">${nf(paid / 1e6, 1)}\u00a0M</span>tokens relus depuis le tour 1</span><span><span class="n">${ev}</span>${v.s === 'comp' ? 'compactions' : 'nettoyages'}</span></div><div class="hb" role="img" aria-label="Composition du contexte">${S.map((x) => `<i style="width:${(x[1] / full) * 100}%;background:${x[2]}"></i>`).join('')}</div><div class="leg">${S.map((x) => `<span><i style="background:${x[2]}"></i>${x[0]} ${nf(x[1])}</span>`).join('')}</div><p style="margin-top:.8rem">${tot > W ? 'La fenêtre d\'un million de tokens est dépassée : la requête échoue.' : v.s === 'none' ? 'Rien ne s\'efface. Chaque tour relit tout, et la précision baisse bien avant la limite de la fenêtre.' : !ev ? 'Le seuil n\'est pas encore atteint : la stratégie ne fait rien pour l\'instant.' : v.s === 'edit' ? `Déclenché au tour ${first}. Les anciens résultats ont disparu, la conversation est intacte. Claude peut relire un fichier s'il en a besoin.` : `Déclenché au tour ${first}. L'historique tient dans un résumé : tout ce que le résumé oublie est perdu pour la suite.`}</p>`;
    });
  };

  L.surface = (el) => {
    frame(el, 'Quelle surface, quel runtime ?', 'Coche tes contraintes. L\'outil élimine d\'abord, il choisit ensuite. État des plateformes fin 2026, à revérifier avant une vraie décision.', `<div class="grid"><div><b>Contraintes dures</b>${check('eu', 'L\'inférence doit rester dans l\'Union européenne')}${check('zdr', 'Zero data retention exigé')}${check('aws', 'Tout doit rester dans le périmètre AWS existant')}${check('gcp', 'Tout doit rester dans le périmètre Google Cloud existant')}${check('az', 'Tout doit rester dans le périmètre Microsoft Azure existant')}</div><div><b>Besoins</b>${check('long', 'Agent long, avec fichiers et reprise', true)}${check('ops', 'Personne pour exploiter des conteneurs')}${check('new', 'Nouveautés de l\'API dès leur sortie')}${check('srv', 'Exécution de code ou Skills côté serveur')}${check('fast', 'Interface de chat, premier token très rapide')}</div></div><div class="res"></div>`);
    bind(el, (v) => {
      const S = { 'API Claude': [], 'Claude Platform on AWS': [], 'Amazon Bedrock': [], 'Google Vertex AI': [], 'Microsoft Foundry': [] }, no = (k, r) => S[k].push(r), all = Object.keys(S);
      if (v.eu) { no('API Claude', 'pas de zone d\'inférence européenne'); no('Claude Platform on AWS', 'opérée par Anthropic, sans zone européenne'); }
      if (v.aws) all.filter((k) => k !== 'Amazon Bedrock').forEach((k) => no(k, k === 'Claude Platform on AWS' ? 'facturée par AWS, mais opérée par Anthropic hors de ton périmètre' : 'hors du périmètre AWS'));
      if (v.gcp) all.filter((k) => k !== 'Google Vertex AI').forEach((k) => no(k, 'hors du périmètre Google Cloud'));
      if (v.az) all.filter((k) => k !== 'Microsoft Foundry').forEach((k) => no(k, 'hors du périmètre Azure'));
      if (v.new) ['Amazon Bedrock', 'Google Vertex AI', 'Microsoft Foundry'].forEach((k) => no(k, 'nouveautés plus tardives'));
      if (v.srv) ['Amazon Bedrock', 'Google Vertex AI'].forEach((k) => no(k, 'pas d\'exécution de code ni de Skills côté serveur'));
      const ok = all.filter((k) => !S[k].length), R = [], own = !v.ops;
      const cma = !v.zdr && ok.some((k) => k === 'API Claude' || k === 'Claude Platform on AWS');
      let rt, why; if (v.fast && !v.long) { rt = 'Boucle Messages API avec streaming'; why = 'Aucun conteneur ni sous-processus à démarrer.'; }
      else if (v.long && v.ops && cma) { rt = 'Claude Managed Agents'; why = 'Anthropic héberge la boucle, la session et la sandbox. En échange, l\'état de session vit chez Anthropic et le service est en bêta.'; }
      else if (v.long) { rt = 'Agent SDK dans tes conteneurs'; why = `${v.ops && !cma ? 'Managed Agents est éliminé ici (rétention ou surface), donc il faudra une équipe d\'exploitation : c\'est le vrai compromis à annoncer. ' : ''}Tu possèdes l'état, la sandbox et les mises à jour.`; }
      else { rt = 'Appel Messages API ou petit workflow'; why = 'Rien dans tes besoins ne justifie un agent.'; }
      void R; void own;
      $('.res', el).innerHTML = `${all.map((k) => `<div class="blk r-${S[k].length ? 'ext' : 'ok'}"><span class="grow"><b>${k}</b>${S[k].length ? `<br>${S[k][0]}` : ''}</span><span class="tg">${S[k].length ? 'éliminée' : 'possible'}</span></div>`).join('')}<p style="margin-top:.9rem">${ok.length ? `<b>Runtime conseillé : ${rt}.</b> ${why}` : '<b>Aucune surface ne respecte toutes tes contraintes.</b> L\'une d\'elles doit bouger. Demande laquelle est une obligation et laquelle est une préférence.'}</p>${v.zdr ? '<p>Avec ZDR, vérifie aussi le modèle : certains des plus récents exigent 30 jours de rétention.</p>' : ''}`;
    });
  };

  L.injection = (el) => {
    frame(el, 'Un ticket piégé arrive au support', 'Un inconnu écrit un ticket qui contient une consigne cachée. Le chemin d\'exfiltration est-il ouvert ?', `<div class="grid"><div><b>Capacités de l'agent</b>${check('lit', 'Lit les tickets des clients', true)}${check('crm', 'Lit les fiches du CRM', true)}${check('mail', 'Envoie des e-mails', true)}${check('img', 'Affiche des images distantes dans ses réponses')}</div><div><b>Contrôles</b>${check('prompt', 'Consigne : ignorer les ordres trouvés dans un ticket')}${check('log', 'Journaliser tous les e-mails')}${check('own', 'CRM limité au compte du ticket')}${check('dest', 'Destinataire fixé par le code au client du ticket')}${check('gate', 'Validation humaine avant chaque e-mail')}${check('noimg', 'Images distantes bloquées à l\'affichage')}</div></div><div class="res"></div>`);
    bind(el, (v) => {
      const mail = v.mail && !v.dest && !v.gate, img = v.img && !v.noimg, out = mail || img, open = v.lit && v.crm && out, work = v.lit && v.crm && v.mail, cross = open && !v.own;
      const P = [['Contenu non fiable', v.lit, v.lit ? 'les tickets viennent d\'inconnus' : 'l\'agent ne lit plus les tickets'], ['Données privées', v.crm, !v.crm ? 'pas d\'accès au CRM' : v.own ? 'seulement le compte du ticket' : 'toutes les fiches clients'], ['Sortie externe', out, out ? [mail && 'e-mail vers n\'importe qui', img && 'image distante, une URL peut porter des données'].filter(Boolean).join(' et ') : 'aucune sortie libre']];
      $('.res', el).innerHTML = `${P.map((x) => `<div class="blk r-${x[1] ? 'danger' : 'ok'}"><span class="grow"><b>${x[0]}</b><br>${x[2]}</span><span class="tg">${x[1] ? 'présent' : 'coupé'}</span></div>`).join('')}<p style="margin-top:.9rem"><b>${open ? (cross ? 'Chemin ouvert : la fiche d\'un autre client peut sortir.' : 'Chemin ouvert, mais limité aux données du compte lié au ticket.') : 'Chemin fermé.'}</b> ${open && v.prompt ? 'La consigne aide, mais elle demande au modèle de résister au texte même qui le trompe. Elle ne ferme rien. ' : ''}${open && v.log ? 'Le journal montrera la fuite après coup. ' : ''}${!open && work ? (v.gate && !v.dest ? 'Le service fonctionne, mais chaque e-mail attend une personne. Fixer le destinataire dans le code coûterait moins cher.' : 'Le service fonctionne encore : c\'est l\'objectif.') : !open ? 'Mais l\'agent ne peut plus faire son travail de support.' : ''}</p>`;
    });
  };

  L.ratelimit = (el) => {
    frame(el, 'Quelle limite lie ?', 'Règle tes quotas et la forme de tes requêtes. La plus petite capacité décide.', `<div class="grid">${range('r', 'RPM, requêtes par minute', 100, 10000, 100, 4000)}${range('i', 'ITPM, millions de tokens d\'entrée', 0.1, 10, 0.1, 2)}${range('o', 'OTPM, milliers de tokens de sortie', 20, 2000, 20, 400)}${range('e', 'Entrée par requête', 200, 60000, 200, 8000)}${range('c', 'Part lue du cache', 0, 95, 5, 75)}${range('s', 'Sortie par requête', 50, 8000, 50, 800)}</div><div class="res"></div>`);
    bind(el, (v, o) => {
      o('r', nf(v.r)); o('i', nf(v.i, 1) + '\u00a0M'); o('o', nf(v.o) + '\u00a0000'); o('e', nf(v.e)); o('c', v.c + '\u00a0%'); o('s', nf(v.s));
      const C = [['Requêtes (RPM)', v.r, 'Regroupe des appels ou réduis les allers-retours.'], ['Entrée (ITPM)', (v.i * 1e6) / (v.e * (1 - v.c / 100)), 'Augmente la part lue du cache, qui ne compte pas dans cette limite, ou réduis le contexte.'], ['Sortie (OTPM)', (v.o * 1000) / v.s, 'Raccourcis la réponse ou baisse l\'effort. Le cache n\'y peut rien.']], m = C.reduce((a, b) => (b[1] < a[1] ? b : a)), max = Math.max(...C.map((x) => x[1]));
      $('.res', el).innerHTML = `${C.map((x) => `<div style="margin-bottom:.6rem"><b>${x[0]}</b> : ${nf(Math.floor(x[1]))} requêtes par minute<div class="hb" style="height:.8rem;margin:.25rem 0 0"><i style="width:${Math.max(1.5, (x[1] / max) * 100)}%;background:${x === m ? 'var(--rs-danger)' : 'var(--rs-ok)'}"></i></div></div>`).join('')}<p style="margin-top:.9rem"><b>Capacité réelle : ${nf(Math.floor(m[1]))} requêtes par minute, limitée par ${m[0].toLowerCase().replace(/\((\w+)\)/, (_, a) => `(${a.toUpperCase()})`)}.</b> ${m[2]}</p>`;
    });
  };
  return L;
})();
