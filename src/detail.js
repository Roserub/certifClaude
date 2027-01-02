/* Le « Détail » d'une leçon dans le décor de son film (detail.css) : la salle en fond, les couleurs du film et,
   quand la leçon en a (src/schemas/<id>.js), ses schémas redessinés avec les objets du film. */
globalThis.DETAIL = (() => {
  const TAILLE = { paysage: [960, 540], portrait: [480, 720] };
  function monte(id, V, { mod, couleurs }) {
    const { h, m, s, o } = couleurs; for (const [k, v] of Object.entries({ h, m, s, o })) mod.style.setProperty(`--sl-${k}`, v);
    mod.classList.add('salle');
    for (const x of mod.querySelectorAll('.cours section, .suite-cours')) papier(x);
    decor(id, V, mod);
  }
  /* Une seule salle, tendue du haut du Détail au bas des cartes : posée deux fois, elle se coupait au milieu. */
  function decor(id, V, mod) {
    const salle = FILM.salle(id, V, ...TAILLE[innerWidth < 700 ? 'portrait' : 'paysage']); if (!salle) return;
    const fond = document.createElement('div'); fond.className = 'salle-fond'; fond.setAttribute('aria-hidden', 'true'); fond.append(salle); mod.append(fond);
    const zones = [...mod.querySelectorAll(':scope > .lecon, :scope > .cours, :scope > .retourne')];
    const cale = () => { const vues = zones.filter((z) => z.offsetHeight); fond.hidden = !vues.length; if (!vues.length) return;
      const haut = Math.min(...vues.map((z) => z.offsetTop)) - 22, bas = Math.max(...vues.map((z) => z.offsetTop + z.offsetHeight)); fond.style.top = `${haut}px`; fond.style.height = `${bas - haut}px`; };
    const suit = new ResizeObserver(cale); for (const z of zones) suit.observe(z); suit.observe(mod); cale();
  }
  /* Le texte qui se suit se pose sur un même papier : sur le décor, il se lisait mal. */
  function papier(bloc) {
    let feuille = null;
    for (const x of [...bloc.children].flatMap((c) => (c.matches('.ct') ? [] : [c]))) {
      if (x.matches('p:not(.etape),ul,ol,h3,h4')) { if (!feuille) { feuille = document.createElement('div'); feuille.className = 'sch-papier'; x.before(feuille); } feuille.append(x); } else feuille = null;
    }
  }

  /* ---------- Les schémas redessinés ---------- */
  /* Les dégradés d'un film sont renommés : la vidéo de la même page porte les mêmes noms. Ceux des cuves (« sch- ») restent. */
  const peint = (t) => t.replace(/url\(#(?!sch-)([^)]+)\)/g, 'url(#$1-d)');
  const dessin = (vue, html, classe = '') => peint(`<svg viewBox="${vue}" class="sch-d ${classe}" aria-hidden="true" focusable="false">${html}</svg>`);
  const noeud = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  /* Une cuve dont le niveau monte et descend. */
  let cuves = 0;
  const cuve = (w, h) => { const id = `sch-c${++cuves}`, R = FILM.R, laiton = 'url(#fmo-laiton)'; return R(-w / 2 - 6, -h / 2 - 11, w + 12, 12, '#c79a3c', 'rx="4" stroke="#1a0b2e" stroke-width="3"') + R(-w / 2, -h / 2, w, h, '#0b1232', 'rx="12"')
    + `<clipPath id="${id}"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="12"/></clipPath><g clip-path="url(#${id})"><g data-niv>${R(-w / 2, 0, w, h + 20, '#3f86d8')}${FILM.L(`M${-w / 2} 1.500H${w / 2}`, '#dff4ff', 3)}</g></g>`
    + R(-w / 2, -h / 2, w, h, 'none', 'rx="12" stroke="#1a0b2e" stroke-width="4"') + FILM.L(`M${-w / 2 + 10} ${-h / 2 + 12}V${h / 2 - 14}`, '#fff', 5, 'opacity=".22"') + R(-w / 2 - 6, h / 2 - 1, w + 12, 12, '#c79a3c', 'rx="4" stroke="#1a0b2e" stroke-width="3"'); };
  const niveau = (el, h, v) => { el.querySelector('[data-niv]').style.transform = `translateY(${(h / 2 - Math.max(0, Math.min(1, v)) * h).toFixed(1)}px)`; };

  /* La notion à toucher (« voir ») : les enseignes ou les jauges cèdent la place au dessin de la leçon, qui suit les mêmes boutons. */
  function voir(el, V, habit) {
    const avant = el.querySelector('.voyants, .jauges'); if (!avant) return;
    const { node, maj } = habit(V); avant.hidden = true; avant.after(node);
    const boutons = [...el.querySelectorAll('.cas button')];
    boutons.forEach((b) => b.addEventListener('click', () => maj(V.cas[+b.dataset.k])));
    maj(V.cas[+(boutons.find((b) => b.getAttribute('aria-pressed') === 'true') || boutons[0]).dataset.k]);
  }
  /* « S » : { defs, voir: { partie: fn }, dg: { partie: { flow, stack } }, scene }. « portes » : content/textes. */
  function habille(S, { id, cours, cartes, portes }) {
    if (!S) return;
    if (!document.getElementById(`sch-defs-${id}`)) document.body.append(noeud(`<div id="sch-defs-${id}" class="sch-defs" aria-hidden="true"><svg width="0" height="0"><defs>${S.defs.replace(/(\sid=")([^"]+)"/g, '$1$2-d"').replace(/url\(#([^)]+)\)/g, 'url(#$1-d)')}</defs></svg></div>`));
    /* Les cartes à retourner prennent les objets du film à la place des enseignes. */
    if (S.cartes) cartes.querySelectorAll('.flip .f1').forEach((f, k) => { const n = S.cartes[k] && f.querySelector('svg'); if (n) n.replaceWith(noeud(S.cartes[k])); });
    for (const sec of cours.querySelectorAll('section')) {
      const titre = sec.querySelector('h2[id]'); if (!titre) continue; const k = titre.id.split('--')[1];
      const v = sec.querySelector('.voir'); if (v && S.voir?.[k]) voir(v, portes[k].voir, S.voir[k]);
      for (const fig of sec.querySelectorAll('figure.dg')) {
        const genre = fig.classList.contains('dg-flow') ? 'flow' : 'stack', habit = S.dg?.[k]?.[genre]; if (!habit) continue;
        /* Le dessin lit ses mots dans le schéma d'origine : le texte de la leçon reste écrit à un seul endroit. */
        try { const node = noeud(habit(fig)); fig.querySelector('.dg-scroll').replaceWith(node); fig.classList.add('sch-fig'); } catch (e) { console.error(id, k, e); }
      }
    }
  }
  /* Les boîtes d'un schéma « flow », dans l'ordre où la leçon les écrit : titre et précision. */
  const boites = (fig) => { const o = []; for (const t of (fig.querySelector('svg.pc') || fig.querySelector('svg')).querySelectorAll('text.nt, text.ns')) { const mots = [...t.querySelectorAll('tspan')].map((x) => x.textContent).join(' '); if (t.classList.contains('nt')) o.push({ t: mots, s: '' }); else o.at(-1).s = mots; } return o; };
  /* Les rangées d'un schéma « stack » : titre, puis parts avec leur largeur et leur précision. */
  const rangees = (fig) => [...fig.querySelectorAll('.st-row')].map((r) => ({ t: r.querySelector('.st-l').textContent, parts: [...r.querySelectorAll('.st-s')].map((s, i) => { const li = r.querySelectorAll('.st-t li span')[i], nom = li?.querySelector('b')?.textContent || s.textContent; return { n: parseFloat(s.style.flexGrow) || 1, role: [...s.classList].find((c) => c.startsWith('r-'))?.slice(2) || 'plain', nom, note: (li?.textContent || '').slice(nom.length).trim() }; }) }));

  return { monte, habille, dessin, peint, noeud, cuve, niveau, boites, rangees };
})();
