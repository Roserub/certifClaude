/* Le « Détail » d'une leçon dans le décor de son film (detail.css) : la salle en fond et les couleurs du film. */
globalThis.DETAIL = (() => {
  const TAILLE = { paysage: [960, 540], portrait: [480, 720] };
  function monte(id, V, { mod, couleurs }) {
    const { h, m, s, o } = couleurs; for (const [k, v] of Object.entries({ h, m, s, o })) mod.style.setProperty(`--sl-${k}`, v);
    mod.classList.add('salle');
    const zone = mod.querySelector(':scope > .lecon') || mod.querySelector(':scope > .cours'); if (!zone || zone.hidden) return;
    const fond = document.createElement('div'); fond.className = 'salle-fond'; fond.setAttribute('aria-hidden', 'true');
    const salle = FILM.salle(id, V, ...TAILLE[innerWidth < 700 ? 'portrait' : 'paysage']); if (salle) { fond.append(salle); zone.prepend(fond); }
  }
  return { monte };
})();
