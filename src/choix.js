/* Aperçu V3 : la barre du bas des leçons, pour comparer l'ancien décor et le nouveau, choisir, commenter, puis tout copier d'un coup.
   Les réponses restent dans ce navigateur, à part de la progression. À retirer avant de mettre les décors en ligne. */
globalThis.CHOIX = (() => {
  const CLE = 'certifclaude.choix.3'; /* troisième tour : les choix restent, les commentaires déjà traités repartent à zéro */
  let R = {}, replie = false;
  try { const ici = localStorage.getItem(CLE); R = JSON.parse(ici || localStorage.getItem('certifclaude.choix.2') || localStorage.getItem('certifclaude.choix') || '{}'); if (!ici) for (const id in R) delete R[id].com; } catch { /* sans stockage, la barre marche le temps de la visite */ }
  const garde = () => { try { localStorage.setItem(CLE, JSON.stringify(R)); } catch { /* idem */ } };
  const NOM = { ancien: 'Ancien', nouveau: 'Nouveau' };
  const rempli = (id) => R[id] && (R[id].choix || R[id].com?.trim());
  function texte(ordre, titre) {
    const faits = ordre.filter(rempli), sans = ordre.filter((id) => !R[id]?.choix);
    const lignes = faits.map((id) => `${ordre.indexOf(id) + 1}. ${titre(id)} (${id}) : ${R[id].choix ? `garder ${NOM[R[id].choix].toUpperCase()}` : 'pas de choix'}${R[id].com?.trim() ? `\n   Commentaire : ${R[id].com.trim().replace(/\n+/g, ' / ')}` : ''}`);
    const compte = (c) => ordre.filter((id) => R[id]?.choix === c).length;
    return [`Choix des décors (aperçu V3) : ${compte('nouveau')} nouveaux, ${compte('ancien')} anciens, ${sans.length} sans choix, sur ${ordre.length} leçons.`, '', ...lignes, ...(sans.length ? ['', `Sans choix : ${sans.join(', ')}`] : [])].join('\n');
  }
  function barre({ id, ordre, titre, lien, montre, ou }) {
    const i = ordre.indexOf(id), z = document.createElement('section');
    z.className = 'choix no-print'; z.setAttribute('aria-label', 'Choix du décor');
    z.innerHTML = `<div class="cx-corps">
        <div class="cx-nav"><button type="button" data-va="-1" aria-label="Leçon précédente">‹</button><span>${i + 1} / ${ordre.length}</span><button type="button" data-va="1" aria-label="Leçon suivante">›</button></div>
        <div class="cx-vues" role="group" aria-label="Décor affiché"><button type="button" data-vue="ancien">Ancien</button><button type="button" data-vue="nouveau">Nouveau</button></div>
        <button type="button" class="cx-garde"></button>
        <textarea rows="1" aria-label="Commentaire sur cette leçon" placeholder="Commentaire…"></textarea>
        <button type="button" class="cx-copie"></button>
        <textarea class="cx-tout" rows="5" readonly hidden aria-label="Résultat entier à copier"></textarea>
      </div><button type="button" class="cx-plie"></button>`;
    const q = (s) => z.querySelector(s), com = q('textarea'), tout = q('.cx-tout'), gardeB = q('.cx-garde'), copie = q('.cx-copie'), plie = q('.cx-plie');
    let vue = R[id]?.choix || 'nouveau';
    const peint = () => {
      z.querySelectorAll('[data-vue]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.vue === vue));
      const c = R[id]?.choix;
      gardeB.textContent = c === vue ? `✓ Choisi : ${NOM[c].toLowerCase()}` : c ? `Garder plutôt le ${NOM[vue].toLowerCase()}` : `Garder le ${NOM[vue].toLowerCase()}`;
      gardeB.setAttribute('aria-pressed', c === vue);
      copie.textContent = `Copier tout (${ordre.filter(rempli).length})`;
      z.classList.toggle('replie', replie); plie.textContent = replie ? 'Choisir le décor ▴' : '▾'; plie.setAttribute('aria-label', replie ? 'Afficher le menu' : 'Masquer le menu');
    };
    const voit = (v) => { vue = v; montre(v === 'ancien'); peint(); };
    z.querySelectorAll('[data-vue]').forEach((b) => b.addEventListener('click', () => voit(b.dataset.vue)));
    gardeB.addEventListener('click', () => { const r = (R[id] ||= {}); if (r.choix === vue) delete r.choix; else r.choix = vue; garde(); peint(); });
    com.value = R[id]?.com || '';
    com.addEventListener('input', () => { (R[id] ||= {}).com = com.value; garde(); tout.hidden = true; peint(); });
    z.querySelectorAll('[data-va]').forEach((b) => b.addEventListener('click', () => { location.hash = lien(ordre[(i + +b.dataset.va + ordre.length) % ordre.length]); }));
    plie.addEventListener('click', () => { replie = !replie; peint(); });
    copie.addEventListener('click', async () => {
      const t = texte(ordre, titre);
      try { await navigator.clipboard.writeText(t); tout.hidden = true; peint(); copie.textContent = 'Copié ✓'; } catch { tout.value = t; tout.hidden = false; tout.focus(); tout.select(); }
    });
    voit(vue); ou.append(z);
  }
  return { barre };
})();
