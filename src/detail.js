/* Le « Détail » d'une leçon dans le décor de son film (detail.css) : la salle en fond, les couleurs du film, et en tête de chaque partie
   les scènes du film qui la racontent, rejouées sans la voix et en quelques secondes. */
globalThis.DETAIL = (() => {
  const HORS = ['question', 'rideau', 'plusloin'], TAILLE = { paysage: [960, 540], portrait: [480, 720] };
  /* En secondes : la durée visée d'une scène rejouée, la pause avant la suivante, le temps pendant lequel la dernière reste vivante. */
  const DUREE = 9, TENUE = 2.4, VEILLE = 30;
  const calme = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
  const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  const ICO = { re: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12a7 7 0 1 0 2.5-5.4M5 4v4h4"/></svg>', voix: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>' };
  let exemplaire = 0;

  /* Quels plans racontent quelle partie : ceux qui la « couvrent ». Un plan sans partie suit le précédent.
     Une partie sans scène (les pièges) reprend la dernière image du film, « À retenir ». */
  function repartir(V, parties) {
    const jouables = V.plans.map((p, k) => k).filter((k) => !V.plans[k].blocs.some((b) => HORS.includes(b.t))), fin = jouables.at(-1);
    const out = parties.map(() => []); let avant = [];
    for (const k of jouables) {
      const c = V.plans[k].couvre || []; let ici = parties.flatMap((s, i) => (c.some((x) => s.has(x)) ? [i] : []));
      if (ici.length) avant = ici; else if (k !== fin) ici = avant;
      for (const i of ici) out[i].push(k);
    }
    return out.map((l) => (l.length ? l.slice(0, 5) : fin == null ? [] : [fin]));
  }

  function vignette(id, V, muet, plans, revoir) {
    const el = document.createElement('figure'); el.className = 'scn';
    el.innerHTML = `<div class="scn-ecran" role="img"><div class="v-film"></div></div><figcaption><b class="scn-t"></b>${plans.length > 1 ? `<span class="scn-points">${plans.map((_, i) => `<button type="button" data-sfx="suite" aria-label="Scène ${i + 1} sur ${plans.length}"><i></i></button>`).join('')}</span>` : ''}<button type="button" class="scn-re" data-sfx="suite" aria-label="Rejouer la scène">${ICO.re}</button>${revoir ? `<button type="button" class="scn-voix" data-sfx="suite">${ICO.voix}<span>Avec la voix</span><small></small></button>` : ''}</figcaption>`;
    const ecran = el.firstChild, hote = ecran.firstChild, points = [...el.querySelectorAll('.scn-points button')];
    let film = null, forme, cadre, i = 0, vu = false, image = 0, debut = 0, dernier = 0;
    const bornes = (k) => { const t0 = V.plans[k].t, t1 = V.plans[k + 1]?.t ?? V.duree, z = t1 - 0.35; return [Math.min(t0 + (FILM.films[id].dur || 0.9), z), z]; };
    const recadre = (v) => { const s = hote.firstChild; if (s.getAttribute('viewBox') !== v) { s.setAttribute('viewBox', v); s.removeAttribute('width'); s.removeAttribute('height'); } };
    const dessine = (t, ta) => { film.montre(t, plans[i], forme, ta); recadre(cadre); };
    /* Les films laissent du vide en haut (le bandeau de la vidéo) et parfois en bas : l'image se serre sur ce que les scènes de la partie montrent. */
    function mesure() {
      const [W, H] = TAILLE[forme]; let y0 = H, y1 = 0; ecran.style.aspectRatio = `${W} / ${H}`;
      for (const k of plans) for (const q of [0.35, 0.7, 1]) {
        const [a, z] = bornes(k); film.montre(a + (z - a) * q, k, forme); recadre(`0 0 ${W} ${H}`);
        const svg = hote.firstChild, R = svg.getBoundingClientRect(), e = R.width / W, scenes = svg.querySelectorAll(':scope>g')[1]; if (!e) return `0 0 ${W} ${H}`;
        /* Ce qui entre en scène et les textes : les murs, les lampes et leurs halos ne comptent pas. */
        for (const x of scenes.querySelectorAll('[data-fx] :is(rect,circle,ellipse,path,line,polygon),[data-id] :is(rect,circle,ellipse,path,line,polygon),text')) {
          if (x.closest('defs,clipPath')) continue; let o = 1;
          for (let y = x; y && y !== scenes; y = y.parentNode) { if (y.style?.opacity) o *= +y.style.opacity; const at = y.getAttribute('opacity'); if (at) o *= +at; }
          if (o < 0.3) continue; const r = x.getBoundingClientRect(); if (!r.height || r.width > R.width * 0.95) continue;
          /* Un élément à cheval sur un bord de la toile la tire jusqu'à ce bord ; un grand décor qui en déborde ne compte pas. */
          const haut = (r.top - R.top) / e, bas = (r.bottom - R.top) / e; if (bas <= 0 || haut >= H || ((haut < 0 || bas > H) && bas - haut > H / 3)) continue; y0 = Math.min(y0, Math.max(0, haut)); y1 = Math.max(y1, Math.min(H, bas));
        }
      }
      if (y1 <= y0) return `0 0 ${W} ${H}`;
      y0 = Math.max(0, y0 - 24); y1 = Math.min(H, y1 + 24); const mini = H * 0.62;
      if (y1 - y0 < mini) { const milieu = (y0 + y1) / 2; y0 = Math.max(0, Math.min(H - mini, milieu - mini / 2)); y1 = y0 + mini; }
      return `0 ${Math.round(y0)} ${W} ${Math.round(y1 - y0)}`;
    }
    function monte() {
      forme = ecran.clientWidth < 540 ? 'portrait' : 'paysage';
      film = FILM.monte(hote, id, muet, { suffixe: `-d${++exemplaire}` }); cadre = mesure();
      const [, , w, h] = cadre.split(' '); ecran.style.aspectRatio = `${w} / ${h}`;
    }
    const pas = (now) => {
      image = 0; if (!vu || !el.isConnected) return; image = requestAnimationFrame(pas); if (document.hidden || now - dernier < 30) return; dernier = now;
      const s = Math.max(0, (now - debut) / 1000), [a, z] = bornes(plans[i]), v = Math.max(1, (z - a) / DUREE), fin = (z - a) / v;
      dessine(Math.min(z, a + s * v), a + s); points[i]?.style.setProperty('--p', Math.min(1, s / fin).toFixed(3));
      if (s > fin + TENUE && i < plans.length - 1) va(i + 1); else if (s > fin + VEILLE) { cancelAnimationFrame(image); image = 0; }
    };
    function va(j) {
      i = j; debut = performance.now(); dernier = 0;
      const p = V.plans[plans[i]]; el.querySelector('.scn-t').textContent = p.titre; ecran.setAttribute('aria-label', `Scène du film : ${p.titre}`);
      const quand = el.querySelector('.scn-voix small'); if (quand) quand.textContent = mmss(p.t);
      points.forEach((b, k) => { b.toggleAttribute('aria-current', k === i); b.style.setProperty('--p', k < i ? 1 : 0); });
      if (!film) return;
      const [a, z] = bornes(plans[i]);
      if (calme()) { dessine(z, z); points[i]?.style.setProperty('--p', 1); return; }
      dessine(a, a); if (!image && vu) image = requestAnimationFrame(pas);
    }
    points.forEach((b, k) => { b.onclick = () => va(k); });
    el.querySelector('.scn-re').onclick = () => va(i); ecran.onclick = () => va(i);
    const voix = el.querySelector('.scn-voix'); if (voix) voix.onclick = () => revoir(V.plans[plans[i]].t);
    va(0);
    const io = new IntersectionObserver((es) => { const v = es.at(-1).isIntersecting; if (v === vu) return; vu = v;
      if (!v) { cancelAnimationFrame(image); image = 0; return; }
      try { if (!film) monte(); va(i); } catch (e) { console.error(id, e); io.disconnect(); el.remove(); }
    }, { threshold: 0.15 });
    return { el, observe: () => io.observe(el), arrete() { vu = false; cancelAnimationFrame(image); io.disconnect(); } };
  }

  function monte(id, V, { mod, couleurs, parties, revoir }) {
    const { h, m, s, o } = couleurs; for (const [k, v] of Object.entries({ h, m, s, o })) mod.style.setProperty(`--sl-${k}`, v);
    mod.classList.add('salle');
    const zone = mod.querySelector(':scope > .lecon') || mod.querySelector(':scope > .cours');
    if (zone && !zone.hidden) {
      const fond = document.createElement('div'); fond.className = 'salle-fond'; fond.setAttribute('aria-hidden', 'true');
      const s = FILM.salle(id, V, ...TAILLE[innerWidth < 700 ? 'portrait' : 'paysage']); if (s) { fond.append(s); zone.prepend(fond); }
    }
    const muet = { ...V, plans: V.plans.map((p) => ({ ...p, parle: [] })) };
    const slugs = parties.map((x) => new Set([...x.querySelectorAll('h2[id],h3[id]')].map((t) => t.id.split('--')[1])));
    const vues = repartir(V, slugs).map((plans, k) => {
      const x = parties[k]; if (!plans.length) return null;
      const g = vignette(id, V, muet, plans, revoir), gauche = x.querySelector(':scope > .cv');
      if (gauche) gauche.prepend(g.el); else (x.querySelector(':scope > .lien') || x.querySelector(':scope > h2')).after(g.el);
      g.observe(); return g;
    }).filter(Boolean);
    return { arrete: () => vues.forEach((g) => g.arrete()) };
  }
  return { monte, repartir };
})();
