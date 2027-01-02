/* Aperçu « Dialogues » : la barre du bas des leçons, pour dire ce qui va et ce qui ne va pas, puis tout copier d'un coup.
   Les notes restent dans ce navigateur, à part de la progression. À retirer avant de mettre les dialogues en ligne. */
globalThis.NOTES = (() => {
  const CLE = 'certifclaude.dialogues.1', NOM = { oui: 'ÇA VA', non: 'À REVOIR' };
  let R = {}, replie = false;
  try { R = JSON.parse(localStorage.getItem(CLE) || '{}'); } catch { /* sans stockage, la barre marche le temps de la visite */ }
  const garde = () => { try { localStorage.setItem(CLE, JSON.stringify(R)); } catch { /* idem */ } };
  const rempli = (id) => R[id] && (R[id].v || R[id].com?.trim()), mmss = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
  function texte(ordre, titre) {
    const faits = ordre.filter(rempli), sans = ordre.filter((id) => !rempli(id)), compte = (v) => ordre.filter((id) => R[id]?.v === v).length;
    return [`Notes des leçons (aperçu dialogues) : ${compte('oui')} ça va, ${compte('non')} à revoir, sur ${ordre.length} leçons.`, '', ...faits.map((id) => `- ${titre(id)} (${id}) : ${NOM[R[id].v] || 'pas de verdict'}${R[id].com?.trim() ? `\n   Commentaire : ${R[id].com.trim().replace(/\n+/g, ' / ')}` : ''}`), ...(sans.length ? ['', `Pas encore notées : ${sans.join(', ')}`] : [])].join('\n');
  }
  /* Les débuts de réplique d'un personnage, pour les écouter sans regarder toute la leçon. */
  const repliques = (V) => (V?.sous || []).filter((s, i, L) => s[2] && L[i - 1]?.[2] !== s[2]).map((s) => s[0]);
  function barre({ id, ordre, titre, lien, film, V, ou }) {
    const i = ordre.indexOf(id), rep = film ? repliques(V) : [], z = document.createElement('section');
    z.className = 'notes no-print'; z.setAttribute('aria-label', 'Noter cette leçon');
    z.innerHTML = `<div class="no-corps">
        <div class="no-nav"><button type="button" data-va="-1" aria-label="Leçon précédente">‹</button><span>${i + 1} / ${ordre.length}</span><button type="button" data-va="1" aria-label="Leçon suivante">›</button></div>
        <button type="button" class="no-rep" title="Lance la vidéo juste avant la prochaine réplique d'un personnage">${rep.length ? '' : 'Narrateur seul'}</button>
        <div class="no-nav" role="group" aria-label="Verdict"><button type="button" data-v="oui">Ça va</button><button type="button" data-v="non">À revoir</button></div>
        <textarea class="no-com" rows="1" aria-label="Commentaire sur cette leçon" placeholder="Commentaire…"></textarea>
        <button type="button" class="no-ici" title="Ajoute l'heure de la vidéo dans le commentaire">+ 0:00</button>
        <button type="button" class="no-copie"></button>
        <textarea class="no-tout" rows="5" readonly hidden aria-label="Toutes les notes, à copier"></textarea>
      </div><button type="button" class="no-plie"></button>`;
    const q = (s) => z.querySelector(s), com = q('.no-com'), tout = q('.no-tout'), copie = q('.no-copie'), plie = q('.no-plie'), suite = q('.no-rep'), ici = q('.no-ici');
    const peint = () => {
      z.querySelectorAll('[data-v]').forEach((b) => b.setAttribute('aria-pressed', R[id]?.v === b.dataset.v));
      copie.textContent = `Copier tout (${ordre.filter(rempli).length})`;
      z.classList.toggle('replie', replie); plie.textContent = replie ? 'Noter la leçon ▴' : '▾'; plie.setAttribute('aria-label', replie ? 'Afficher la barre' : 'Masquer la barre');
    };
    const ecrit = (x) => { com.value = x; (R[id] ||= {}).com = x; garde(); tout.hidden = true; peint(); };
    suite.disabled = !rep.length; if (!film) { suite.hidden = true; ici.hidden = true; }
    let k = -1; const nomme = () => { if (rep.length) suite.textContent = k < 0 ? `▶ Répliques (${rep.length})` : `▶ Réplique ${k + 1} / ${rep.length}`; }; nomme();
    /* On part trois secondes avant, pour entendre la phrase qui l'amène ; les répliques d'un même échange comptent pour une. */
    suite.onclick = () => { const t = film.ou(), n = t < 1 ? 0 : rep.findIndex((r) => r - 3 > t + 0.5); k = n < 0 ? 0 : n; nomme(); film.joue(Math.max(0, rep[k] - 3)); };
    ici.onclick = () => { ecrit(`${com.value.trimEnd()}${com.value.trim() ? ' ; ' : ''}${mmss(film.ou())} `); com.focus(); com.setSelectionRange(com.value.length, com.value.length); };
    const montre = setInterval(() => { if (!z.isConnected) return clearInterval(montre); if (film) ici.textContent = `+ ${mmss(film.ou())}`; }, 500);
    z.querySelectorAll('[data-v]').forEach((b) => b.addEventListener('click', () => { const r = (R[id] ||= {}); if (r.v === b.dataset.v) delete r.v; else r.v = b.dataset.v; garde(); peint(); }));
    com.value = R[id]?.com || ''; com.addEventListener('input', () => ecrit(com.value));
    z.querySelectorAll('[data-va]').forEach((b) => b.addEventListener('click', () => { location.hash = lien(ordre[(i + +b.dataset.va + ordre.length) % ordre.length]); }));
    plie.addEventListener('click', () => { replie = !replie; peint(); });
    copie.addEventListener('click', async () => {
      const t = texte(ordre, titre);
      try { await navigator.clipboard.writeText(t); tout.hidden = true; peint(); copie.textContent = 'Copié ✓'; } catch { tout.value = t; tout.hidden = false; tout.focus(); tout.select(); }
    });
    peint(); ou.append(z);
  }
  return { barre };
})();
