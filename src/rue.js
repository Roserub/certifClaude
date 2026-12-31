/* La ville sur la page d'accueil : on la fait glisser, on touche un bâtiment, on y entre.
   RUE.monte(zone, o) réutilise la même toile à chaque visite. o : { mods, niveaux(), progres(), depart, dit(i), entre(i), quartier(q) }.
   Rend { maj(), va(i), pas(±n), quitte() }, ou null si l'appareil n'a pas WebGL. */
globalThis.RUE = (() => {
  const borne = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), doux = (t) => t * t * (3 - 2 * t);
  let V = null, essai = false, cam = null, vise = -1;
  function ville(mods) {
    if (V || essai) return V; essai = true;
    try { const c = document.createElement('canvas'); c.setAttribute('aria-hidden', 'true'); V = globalThis.VILLE.monter(c, globalThis.VILLE.quartiers(mods)); } catch (x) { console.warn('La ville reste éteinte :', x.message); V = null; }
    /* Un téléphone peut reprendre la mémoire graphique en arrière-plan : on repart alors d'une toile neuve. */
    V?.canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); V = null; essai = false; document.dispatchEvent(new CustomEvent('cc:ville-perdue')); });
    return V;
  }
  function monte(zone, o) {
    const v = ville(o.mods); if (!v) return null;
    const T = v.tours, toile = v.canvas, calme = matchMedia('(prefers-reduced-motion:reduce)').matches, etiq = zone.querySelector('.etiq'), logo = zone.querySelector('.logo-rue');
    let onde = 0, elan = 0, roule = false, but = null, prise = null, bouge = 0, vu = false, der = 0, t = 0, lent = 0, vus = 0, actif = 0, q = -1, vivant = true, passe = false, survol = false, pos = null;
    zone.prepend(toile); toile.className = ''; const premier = cam == null || calme;
    const large = () => toile.clientWidth, milieu = () => { const m = (v.etat.cam + large() * (large() < 900 ? 0.5 : 0.6)) / v.FS; return T.reduce((a, x, i) => (Math.abs(x.x + x.w / 2 - m) < Math.abs(T[a].x + T[a].w / 2 - m) ? i : a), 0); }, centre = (i) => { const b = T[i], W = large(); return borne((b.x + b.w / 2) * v.FS - W * (W < 900 ? 0.5 : 0.6), v.min(), v.max()); };
    const choisis = (i) => { vise = i; onde = 0; roule = false; if (T[i].q !== q) { q = T[i].q; o.quartier(q); } const d = o.dit(i); etiq.innerHTML = `<b></b><span></span>`; etiq.firstChild.textContent = d.nom; etiq.lastChild.textContent = d.etat; etiq.href = d.href; etiq.hidden = false; logo.innerHTML = d.logo; actif = t; if (calme) { onde = 1; peint(0); } };
    function peint(d) {
      const e = v.etat, p = o.progres(); e.progres += (p - e.progres) * (d ? borne(d * 1.1) : 1); if (Math.abs(p - e.progres) < 1e-4) e.progres = p;
      if (but != null) { const k = but - e.cam; e.cam += k * borne(d * 3.4); if (Math.abs(k) < 0.6) but = null; } else if (!prise) { e.cam += elan * d; elan *= Math.pow(0.04, d); if (Math.abs(elan) < 2) elan = 0; }
      v.borne(); cam = e.cam; onde = borne(onde + d * 1.5); const b = T[vise];
      if (b) e.sel = [b.x / v.FW, (b.x + b.w) / v.FW, ((b.h + 90) / globalThis.VILLE.FH) * (calme ? 1 : doux(onde))];
      v.dessine(calme ? 12 : t, d);
      const W = large(); if (prise || elan || roule) { const k = milieu(); if (T[k].q !== q) { q = T[k].q; o.quartier(q); } }
      if (!b) return; const cx = (b.x + b.w / 2) * v.FS - e.cam, w = etiq.offsetWidth, x = borne(cx - w / 2, 12, Math.max(12, W - w - 12)), y = Math.max(76, v.HL - (b.h + 132) * v.FS - etiq.offsetHeight - 14);
      etiq.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; etiq.style.setProperty('--x', borne(cx - x, 14, w - 14).toFixed(1) + 'px'); etiq.style.opacity = cx < -30 || cx > W + 30 ? 0 : 1; etiq.style.pointerEvents = cx < 0 || cx > W ? 'none' : '';
      if (!logo.hidden) logo.style.transform = `translate(${(cx - logo.offsetWidth / 2).toFixed(1)}px,${(v.HL - (b.h + 8) * v.FS - logo.offsetHeight).toFixed(1)}px)`;
    }
    /* L'enseigne d'un bâtiment ne s'allume que sous la souris ou le clavier, jamais au doigt. */
    const montre = (oui) => { if (survol === oui) return; survol = oui; logo.hidden = !oui; actif = t; if (calme) peint(0); };
    /* Entre le bâtiment et son étiquette, l'enseigne reste allumée. */
    const entre = (e) => { if (!survol) return false; const a = etiq.getBoundingClientRect(), b = logo.getBoundingClientRect(); return e.clientX >= a.left && e.clientX <= a.right && e.clientY >= a.top && e.clientY <= b.bottom; };
    function pose() { const r = v.etat.cam / v.FS; v.taille(); v.etat.cam = r * v.FS; v.borne(); }
    /* Une image sur deux quand rien ne bouge : l'eau et les enseignes n'en demandent pas plus, la batterie dit merci. */
    const tour = (n) => {
      if (!vivant || !vu || document.hidden) { der = 0; return; } requestAnimationFrame(tour); if (but == null && !prise && !elan && t - actif > 2.5 && (passe = !passe)) return;
      const d = der ? Math.min(0.1, (n - der) / 1000) : 0.001; der = n; t += d; peint(d);
      if (++vus > 20) { lent = Math.max(0, lent + (d > 0.05 ? 1.5 : d > 0.036 ? 0.4 : -0.5)); if (lent > 24 && v.finesse > 0.5) { v.finesse *= 0.8; lent = 0; vus = 0; pose(); } }
    };
    const pars = () => { if (calme) { if (vu) peint(0); } else if (vu && !der && !document.hidden) { der = 0.001; requestAnimationFrame((n) => { der = n; tour(n); }); } };
    const sous = (ev) => { const r = toile.getBoundingClientRect(), x = (ev.clientX - r.left + v.etat.cam) / v.FS, y = (v.HL - (ev.clientY - r.top)) / v.FS; return y < -90 ? -1 : T.findIndex((b) => x >= b.x - 4 && x <= b.x + b.w + 4 && y <= b.h + 80); };
    const ac = new AbortController(), ecoute = (el, n, f, x) => el.addEventListener(n, f, { signal: ac.signal, ...x });
    ecoute(toile, 'pointerdown', (e) => { montre(false); prise = { x: e.clientX, cam: v.etat.cam, t: performance.now(), v: 0, px: e.clientX }; bouge = 0; but = null; elan = 0; try { toile.setPointerCapture(e.pointerId); } catch { /* pointeur déjà levé */ } });
    ecoute(toile, 'pointermove', (e) => {
      if (prise) { const n = performance.now(); bouge = Math.max(bouge, Math.abs(e.clientX - prise.x)); if (bouge > 5) { pos = null; toile.classList.add('prise'); v.etat.cam = prise.cam - (e.clientX - prise.x); v.borne(); prise.v = 0.7 * prise.v + 0.3 * (-(e.clientX - prise.px) / Math.max(1, n - prise.t)) * 1000; if (calme) peint(0); } prise.px = e.clientX; prise.t = n; actif = t; }
      else if (e.pointerType === 'mouse') { const i = sous(e); toile.classList.toggle('vise', i >= 0); if (i >= 0 && i !== vise) choisis(i); if (i >= 0) montre(true); else if (!entre(e)) montre(false); }
    });
    const lache = (e) => { if (!prise) return; if (bouge < 6 && e.type === 'pointerup') { const i = sous(e); if (i >= 0) { if (i === vise) o.entre(i); else { pos = i; choisis(i); document.dispatchEvent(new CustomEvent('cc:sfx', { detail: { name: 'batiment' } })); } } } else elan = performance.now() - prise.t < 80 ? borne(prise.v, -2600, 2600) : 0; prise = null; toile.classList.remove('prise'); };
    ecoute(toile, 'pointerup', lache); ecoute(toile, 'pointercancel', lache);
    ecoute(toile, 'pointerleave', (e) => { if (e.relatedTarget && etiq.contains(e.relatedTarget)) return; montre(false); });
    ecoute(etiq, 'pointerenter', (e) => { if (e.pointerType === 'mouse') montre(true); });
    ecoute(etiq, 'pointerleave', (e) => { if (e.relatedTarget !== toile) montre(false); });
    ecoute(etiq, 'focus', () => { if (etiq.matches(':focus-visible')) montre(true); }); ecoute(etiq, 'blur', () => montre(false));
    ecoute(toile, 'wheel', (e) => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) { e.preventDefault(); montre(false); but = pos = null; roule = true; v.etat.cam += e.deltaX; v.borne(); actif = t; if (calme) peint(0); } }, { passive: false });
    ecoute(document, 'visibilitychange', pars);
    const vers = (c) => { actif = t; if (calme) { v.etat.cam = c; peint(0); } else but = c; };
    const ro = new ResizeObserver(() => { pose(); peint(premier ? 0 : 1e-4); }), io = new IntersectionObserver(([e]) => { vu = e.isIntersecting; pars(); });
    v.niveaux(o.niveaux()); if (cam == null) v.etat.progres = o.progres(); v.taille(); if (vise < 0 || o.neuf) vise = o.depart; choisis(vise); pos = vise; v.etat.cam = centre(vise); pose(); ro.observe(toile); io.observe(toile);
    return {
      maj() { v.niveaux(o.niveaux()); choisis(vise); actif = t; if (calme) peint(0); }, va(i) { pos = i; choisis(i); vers(centre(i)); },
      /* On part du dernier bâtiment choisi. Après un glissement, on part de celui qui est au milieu de l'écran. Le survol ne compte pas : la souris croise des bâtiments en allant vers la flèche. */
      pas(n) { montre(false); elan = 0; this.va(borne((pos ?? milieu()) + n, 0, T.length - 1)); return vise; },
      quitte() { vivant = false; ac.abort(); ro.disconnect(); io.disconnect(); toile.remove(); },
    };
  }
  return { monte };
})();
