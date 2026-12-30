/* La leçon en vidéo : une voix enregistrée (videos/<id>.mp3) et des images dessinées dans la page, calées sur elle.
   Rien n'est filmé : à chaque instant, l'image est recalculée à partir de l'heure du son, donc avancer, reculer et changer de vitesse sont immédiats.
   Le scénario vient de content/videos (voir tools/videos.mjs). VIDEO.monte(élément, données, options) rend { pause, arrete }. */
globalThis.VIDEO = (() => {
  const N = globalThis.NEON, e = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const VITESSES = [1, 1.25, 1.5, 2], TAILLE = { paysage: [960, 540], portrait: [540, 720] };
  const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`, virgule = (v) => String(v).replace('.', ',');
  const ICO = { joue: '<svg viewBox="0 0 24 24"><path d="M8 5.500v13l11-6.500z"/></svg>', pause: '<svg viewBox="0 0 24 24"><path d="M8.500 5v14M15.500 5v14"/></svg>', plein: '<svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>' };

  /* Les images. Chaque élément porte ses heures : data-a il apparaît, data-on il s'allume, data-mal il passe au rouge, data-barre il est barré. */
  const h = (o) => ['a', 'on', 'mal', 'barre'].map((k) => (o[k] == null ? '' : ` data-${k}="${o[k]}"`)).join('');
  const neon = (g, c) => `<span class="v-neon">${N.signe(g, { c, off: 1 }, 'eteinte')}${N.signe(g, { c }, 'vive')}${N.signe(g, { c: 'rouge' }, 'rougie')}</span>`;
  const signe = (x, k) => `<figure class="vi v-signe n-${x.c}" style="--i:${k}"${h({ a: x.a, on: x.on ?? x.a, mal: x.mal })}>${neon(x.g, x.c)}<figcaption><b>${e(x.nom)}</b>${x.sous ? `<small class="${x.sousA == null ? '' : 'vi'}"${h({ a: x.sousA })}>${e(x.sous)}</small>` : ''}${x.val ? `<em class="vi"${h({ a: x.valA })}>${e(x.val)}</em>` : ''}</figcaption></figure>`;
  const BLOCS = {
    gros: (b) => `<p class="v-gros ${b.cls || ''} n-${b.c || 'violet'}"><b class="vi"${h({ a: b.a, barre: b.barre })}>${e(b.txt)}</b>${b.sous ? `<span class="vi"${h({ a: b.barre })}>${e(b.sous)}</span>` : ''}</p>`,
    rang: (b) => `<div class="v-rang${b.marches ? ' marches' : ''}${b.items.length === 4 ? ' quatre' : ''}" style="--n:${b.items.length}">${b.items.map(signe).join('')}</div>`,
    chaine: (b) => `<div class="v-rang v-chaine" style="--n:${b.items.length}">${b.items.map(signe).join('')}</div>`,
    pastilles: (b) => `<div class="v-pastilles">${b.items.map((x) => `<span class="vi n-${x.c}"${h(x)}>${e(x.txt)}</span>`).join('')}</div>`,
    cartes: (b) => `<div class="v-cartes${b.items.length === 1 ? ' seule' : ''}" style="--n:${b.items.length}">${b.items.map((x) => `<div class="vi v-carte n-${x.c}"${h({ a: x.a, on: x.a, barre: x.barre })}>${neon(x.g, x.c)}<b>${e(x.titre)}</b><span>${e(x.txt)}</span></div>`).join('')}</div>`,
    barres: (b) => `<div class="v-barres"><p>${e(b.titre)}</p>${b.items.map((x) => `<div class="vi n-${x.c}" style="--v:${x.v}%"${h(x)}><span>${e(x.nom)}</span><i><u></u></i><b>${e(x.txt)}</b></div>`).join('')}</div>`,
    code: (b) => `<div class="v-code">${b.items.map((x) => `<code class="vi n-${x.c || 'violet'}"${h(x)}>${e(x.txt)}</code>`).join('')}</div>`,
    jetons: (b) => `<div class="v-jetons">${b.mots.map((m, k) => `<span class="vi n-${['rose', 'turq', 'violet', 'orange', 'jaune'][k % 5]}" data-a="${b.a + 0.1 + k * 0.17}">${e(m)}</span>`).join('')}</div>`,
    frise: (b) => `<div class="v-frise"><div class="vi av"${h({ a: b.a })}><b>${e(b.avant)}</b><span>${['livre', 'base', 'code', 'feuille'].map((g) => neon(g, 'turq')).join('')}</span></div><div class="vi coupe"${h({ a: b.coupeA })}><em>${e(b.coupe)}</em></div><div class="vi ap"${h({ a: b.coupeA })}><b>${e(b.apres)}</b><span>${'<i>?</i>'.repeat(4)}</span></div></div>`,
    crans: (b) => `<div class="v-crans"><p>${e(b.titre)}</p><div>${b.items.map((x, k) => `<span class="vi" style="--k:${k}"${h({ on: x.a })} data-a="${b.a}">${e(x.txt)}</span>`).join('')}</div></div>`,
    fenetre: (b) => `<div class="v-fenetre"><p>${e(b.titre)}</p><div class="v-pile"${h({ mal: b.rot })} data-remplit="${b.remplit}" data-rot="${b.rot}">${'<i></i>'.repeat(60)}</div><p class="v-note"><span class="vi n-jaune"${h({ a: b.max })}>un maximum, pas un objectif</span><span class="vi n-rouge"${h({ a: b.rot })}>context rot : precision et recall ↓</span></p></div>`,
    fenetres: (b) => `<div class="v-immeuble">${Array.from({ length: 24 }, (_, k) => `<i class="vi" data-a="${b.a}" data-on="${b.a + ((k * 7) % 24) * 0.085}"></i>`).join('')}</div>`,
  };
  const dessine = (p) => p.blocs.map((b) => `<div class="vb" data-de="${b.a ?? p.t}"${b.fin == null ? '' : ` data-fin="${b.fin}"`}>${BLOCS[b.t]({ ...b, a: b.a ?? p.t, items: b.items?.map((x) => ({ ...x, a: x.a ?? b.a ?? p.t })) })}</div>`).join('');

  function monte(el, V, { mur, vitesse = 1, choisit, sousTitres = false, choisitST, lance, fin } = {}) {
    const fini = V.duree, affiche = V.plans[1] ? V.plans[1].t - 0.05 : fini;
    el.innerHTML = `<div class="vp affiche" data-sfx="none" tabindex="0" role="group" aria-label="La leçon en vidéo">
      <div class="v-ecran"><div class="v-toile"><canvas class="v-mur"></canvas><div class="v-pluie" aria-hidden="true"></div><p class="v-chap" aria-hidden="true"></p>${V.plans.map((p) => `<div class="v-plan">${dessine(p)}</div>`).join('')}</div>
        <button class="v-go"><i>${ICO.joue}</i><span>La leçon en vidéo <b>${mmss(fini)}</b></span></button>
        <div class="v-apres" hidden><button class="btn pri" data-v="questions">Aux questions</button><button class="btn" data-v="revoir">Revoir</button></div></div>
      <p class="v-msg" role="status" hidden></p><p class="v-st"></p>
      <div class="v-barre"><button class="v-pp" aria-label="Lire">${ICO.joue}</button><span class="v-temps">0:00</span>
        <span class="v-ligne"><input type="range" min="0" max="${fini}" step="0.1" value="0" aria-label="Avancer dans la vidéo">${V.plans.slice(1).map((p) => `<i style="left:${(p.t / fini) * 100}%"></i>`).join('')}</span>
        <span class="v-vit" role="group" aria-label="Vitesse de lecture">${VITESSES.map((v) => `<button data-vit="${v}" aria-pressed="false">×${virgule(v)}</button>`).join('')}</span>
        <button class="v-cc" aria-pressed="false" aria-label="Sous-titres" title="Sous-titres">ST</button><button class="v-plein" aria-label="Plein écran">${ICO.plein}</button></div></div>
      <p class="v-credit">${e(V.voix)}</p>`;
    const $ = (s) => el.querySelector(s), tous = (s, r = el) => [...r.querySelectorAll(s)];
    const vp = $('.vp'), ecran = $('.v-ecran'), toile = $('.v-toile'), cv = $('.v-mur'), st = $('.v-st'), msg = $('.v-msg'), chap = $('.v-chap'), go = $('.v-go'), apres = $('.v-apres'), pp = $('.v-pp'), temps = $('.v-temps'), curseur = $('input'), son = new Audio();
    const plans = tous('.v-plan').map((n) => ({ n, blocs: tous('.vb', n).map((x) => ({ x, de: +x.dataset.de, fin: x.dataset.fin == null ? Infinity : +x.dataset.fin })), pieces: tous('.vi,[data-remplit]', n).map((x) => ({ x, a: +(x.dataset.a ?? 0), on: +(x.dataset.on ?? Infinity), mal: +(x.dataset.mal ?? Infinity), barre: +(x.dataset.barre ?? Infinity), pile: x.dataset.remplit == null ? null : [+x.dataset.remplit, +x.dataset.rot] })) }));
    let cur = -1, phrase = -2, image = 0, pret = null, url = null, vit = VITESSES.includes(vitesse) ? vitesse : 1, voulu = 0, verrou = null, mort = false, forme = '';

    /* L'image à l'instant t. */
    function montre(t) {
      let k = 0; while (V.plans[k + 1] && V.plans[k + 1].t <= t) k++;
      if (k !== cur) { plans[cur]?.n.classList.remove('la'); cur = k; plans[k].n.classList.add('la'); chap.textContent = `${k + 1} / ${V.plans.length} · ${V.plans[k].titre}`; }
      for (const b of plans[k].blocs) b.x.classList.toggle('la', t >= b.de && t < b.fin);
      for (const p of plans[k].pieces) {
        const c = p.x.classList;
        if (p.pile) { const [de, au] = p.pile, q = t < de ? 8 : 8 + Math.round(52 * Math.min(1, (t - de) / Math.max(1, au - de))); [...p.x.children].forEach((i, n) => i.classList.toggle('plein', n < q)); c.toggle('mal', t >= p.mal); continue; }
        c.toggle('in', t >= p.a); c.toggle('lit', t >= p.on); c.toggle('mal', t >= p.mal); c.toggle('barre', t >= p.barre);
      }
      let s = -1; while (V.sous[s + 1] && V.sous[s + 1][0] <= t) s++;
      if (s !== phrase) { phrase = s; st.textContent = s < 0 ? '' : V.sous[s][1]; }
    }
    const heure = (t) => { temps.textContent = `${mmss(t)} / ${mmss(fini)}`; curseur.value = t; curseur.style.setProperty('--p', `${(t / fini) * 100}%`); };
    const tourne = () => { if (mort || son.paused) return; montre(son.currentTime); heure(son.currentTime); image = requestAnimationFrame(tourne); };

    /* La taille : une toile de taille fixe, mise à l'échelle. Debout sur un téléphone, couchée ailleurs. */
    function cadre() {
      if (mort) return; const plein = document.fullscreenElement === vp, larg = plein ? vp.clientWidth : ecran.clientWidth; if (!larg) return;
      const haut = plein ? vp.clientHeight - st.offsetHeight - $('.v-barre').offsetHeight : Infinity, f = (plein ? larg / haut < 0.95 : larg < 600) ? 'portrait' : 'paysage', [W, H] = TAILLE[f], z = Math.min(larg / W, plein ? haut / H : f === 'portrait' ? Math.max(360, innerHeight - (st.hidden ? 250 : 332)) / H : Infinity);
      toile.style.width = W + 'px'; toile.style.height = H + 'px'; toile.style.transform = `translateX(${(larg - W * z) / 2}px) scale(${z})`; ecran.style.height = H * z + 'px';
      if (f !== forme) { forme = f; vp.dataset.forme = f; cv.width = W * 2; cv.height = H * 2; mur?.(cv, { W, H, sol: H * 0.88, T: 80, B: {}, tel: f === 'portrait' }, 2); }
    }
    const ro = new ResizeObserver(cadre); ro.observe(ecran); ro.observe(vp);

    const dit = (x) => { msg.textContent = x; msg.hidden = !x; };
    /* Le son n'est chargé qu'à la première lecture, en entier : on peut alors avancer n'importe où, et il reste disponible sans réseau. */
    const charge = () => (pret ??= fetch(V.audio).then((r) => { if (!r.ok) throw new Error(r.status); return r.blob(); }).then((b) => (url = URL.createObjectURL(b))).catch(() => V.audio).then((src) => new Promise((ok) => {
      if (mort) return ok(); son.preload = 'auto'; son.addEventListener('loadedmetadata', () => { son.currentTime = voulu; ok(); }, { once: true }); son.addEventListener('error', () => { dit('La voix n’a pas pu être chargée. Vérifie le réseau, puis relance.'); pret = null; ok(); }, { once: true }); son.src = src; son.defaultPlaybackRate = son.playbackRate = vit; son.load();
    })));
    async function lit() {
      vp.classList.remove('affiche'); lance?.(); go.hidden = true; apres.hidden = true;
      /* Sur un petit écran, le lecteur entier vient sous la barre du haut. */
      const r = el.getBoundingClientRect(); if (!document.fullscreenElement && (r.bottom > innerHeight - 70 || r.top < 0)) el.scrollIntoView(); dit('La voix arrive…'); await charge(); if (mort) return; if (pret) dit('');
      son.preservesPitch = true; son.playbackRate = vit; try { await son.play(); } catch { go.hidden = false; }
    }
    const pause = () => son.pause();
    const bascule = () => (son.paused || !son.src ? lit() : pause());
    const vers = (t) => { vp.classList.remove('affiche'); voulu = Math.max(0, Math.min(fini - 0.05, t)); if (son.readyState) son.currentTime = voulu; go.hidden = true; apres.hidden = true; montre(voulu); heure(voulu); };
    const etat = () => { const joue = !son.paused; vp.classList.toggle('joue', joue); pp.innerHTML = joue ? ICO.pause : ICO.joue; pp.setAttribute('aria-label', joue ? 'Pause' : 'Lire'); cancelAnimationFrame(image); if (joue) { tourne(); navigator.wakeLock?.request('screen').then((v) => { verrou = v; }).catch(() => {}); } else { verrou?.release().catch(() => {}); verrou = null; } };
    son.addEventListener('play', etat); son.addEventListener('pause', etat);
    son.addEventListener('timeupdate', () => { if (document.hidden) return; montre(son.currentTime); heure(son.currentTime); });
    son.addEventListener('ended', () => { apres.hidden = false; montre(fini); heure(fini); });
    const regle = (v) => { vit = v; son.defaultPlaybackRate = son.playbackRate = v; tous('[data-vit]').forEach((b) => b.setAttribute('aria-pressed', +b.dataset.vit === v)); };

    go.onclick = lit; pp.onclick = bascule; toile.onclick = bascule;
    curseur.oninput = () => vers(+curseur.value);
    tous('[data-vit]').forEach((b) => { b.onclick = () => { regle(+b.dataset.vit); choisit?.(vit); }; });
    const cc = $('.v-cc'), titres = (oui) => { cc.setAttribute('aria-pressed', oui); st.hidden = !oui; };
    cc.onclick = () => { const oui = cc.getAttribute('aria-pressed') !== 'true'; titres(oui); choisitST?.(oui); cadre(); };
    const plein = $('.v-plein'); plein.hidden = !vp.requestFullscreen; plein.onclick = () => (document.fullscreenElement ? document.exitFullscreen() : vp.requestFullscreen()).catch?.(() => {});
    const change = () => setTimeout(cadre, 60); document.addEventListener('fullscreenchange', change);
    $('[data-v=revoir]').onclick = () => { vers(0); lit(); };
    $('[data-v=questions]').onclick = () => { if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); fin?.(); };
    vp.addEventListener('keydown', (ev) => { if (ev.target.closest('button,input') && ev.key === ' ') return; const k = ev.key; if (k === ' ' || k === 'k') bascule(); else if (k === 'ArrowRight' && ev.target !== curseur) vers((son.currentTime || voulu) + 5); else if (k === 'ArrowLeft' && ev.target !== curseur) vers((son.currentTime || voulu) - 5); else return; ev.preventDefault(); });
    const revient = () => { if (!document.hidden && !son.paused) etat(); }; document.addEventListener('visibilitychange', revient);

    regle(vit); titres(sousTitres); cadre(); montre(affiche); st.textContent = ''; phrase = -2; heure(0);
    return { pause, va: vers, arrete() { mort = true; pause(); cancelAnimationFrame(image); ro.disconnect(); document.removeEventListener('fullscreenchange', change); document.removeEventListener('visibilitychange', revient); verrou?.release().catch(() => {}); son.removeAttribute('src'); son.load(); if (url) URL.revokeObjectURL(url); } };
  }
  return { monte };
})();
