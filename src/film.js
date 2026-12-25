/* Moteur des films : des acteurs du KIT, des temps, et un état calculable à tout instant (on peut avancer et reculer). */
globalThis.FILM = (() => {
  const K = globalThis.KIT, W = 800, H = 450, SOL = 390, NS = 'http://www.w3.org/2000/svg';
  const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const hill = (y, a, f, k = 0) => `<path d="M0 ${y}q100 ${-a} 200 ${-a * 0.3}t200 ${k}t200 ${-a * 0.2}t200 ${a * 0.4}V450H0z" fill="var(--${f})"/>`;
  const town = (y, seed, s = 1) => { let x = -10, r = '', n = seed; while (x < 800) { n = (n * 73 + 41) % 97; const w = (34 + (n % 40)) * s, h = (50 + ((n * 7) % 110)) * s; r += `<rect x="${x}" y="${y - h}" width="${w}" height="${h + 10}"/>`; if (n % 3 === 0) r += `<path d="M${x} ${y - h}l${w / 2} ${-18 * s}l${w / 2} ${18 * s}z"/>`; x += w + (n % 2 ? 0 : 9); } return `<g fill="var(--d2)">${r}</g>`; };
  const cloud = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="k-drift ${c || ''}" d="M-42 -4c-30 0 -30 -36 -4 -38c2 -34 50 -42 60 -12c26 -10 48 16 32 36c-4 10 -12 14 -22 14z" fill="var(--d0)"/></g>`;
  const sol = `<rect y="${SOL}" width="800" height="60" fill="var(--d3)"/>`;
  const DECOR = {
    rue: () => cloud(130, 90, 0.9) + cloud(600, 70, 0.7, 'b') + town(SOL, 11) + sol + `<path d="M0 420h800" stroke="var(--d1)" stroke-width="5" stroke-dasharray="34 26"/>`,
    collines: () => cloud(180, 100, 1) + cloud(640, 80, 0.8, 'b') + hill(330, 90, 'd2') + hill(375, 40, 'd3', 14) + sol,
    atelier: () => `<path d="M0 0h800v390h-800z" fill="var(--d1)"/><rect x="60" y="60" width="150" height="120" rx="10" fill="var(--d0)"/><path d="M135 60v120M60 120h150" stroke="var(--d2)" stroke-width="7"/><rect x="560" y="70" width="190" height="12" rx="4" fill="var(--d2)"/><rect x="580" y="34" width="28" height="36" rx="4" fill="var(--d2)"/><rect x="616" y="22" width="22" height="48" rx="4" fill="var(--d2)"/><rect x="690" y="40" width="40" height="30" rx="4" fill="var(--d2)"/>` + sol + `<path d="M0 ${SOL}h800" stroke="var(--d2)" stroke-width="8"/>`,
    gare: () => `<path d="M0 0h800v70q-400 90 -800 0z" fill="var(--d2)"/><path d="M90 60v330M400 100v290M710 60v330" stroke="var(--d2)" stroke-width="14"/>` + sol + `<path d="M0 ${SOL + 4}h800" stroke="var(--d2)" stroke-width="8"/><path d="M0 428h800M0 442h800" stroke="var(--d1)" stroke-width="4"/>`,
    port: () => cloud(200, 90, 1) + cloud(620, 110, 0.7, 'b') + town(330, 29, 0.7) + `<rect y="326" width="800" height="124" fill="var(--d2)"/><g class="k-water"><path d="M20 352h60M190 344h80M420 356h70M640 346h90" stroke="var(--d1)" stroke-width="5" stroke-linecap="round"/></g>` + sol,
    bureau: () => `<path d="M0 0h800v390h-800z" fill="var(--d1)"/><circle cx="660" cy="110" r="52" fill="var(--d0)"/><path d="M660 80v30l20 12" stroke="var(--d2)" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M80 50h200v130h-200z" fill="var(--d0)"/><path d="M100 80h120M100 104h160M100 128h90" stroke="var(--d2)" stroke-width="8" stroke-linecap="round"/>` + sol + `<path d="M0 ${SOL}h800" stroke="var(--d2)" stroke-width="8"/>`,
    labo: () => `<path d="M0 0h800v390h-800z" fill="var(--d1)"/><g stroke="var(--d2)" stroke-width="3">${Array.from({ length: 15 }, (_, i) => `<path d="M${i * 57} 0v390"/>`).join('')}${Array.from({ length: 7 }, (_, i) => `<path d="M0 ${i * 57}h800"/>`).join('')}</g>` + sol,
    nuit: () => `<rect width="800" height="450" fill="var(--k-ink)"/><g fill="var(--k-lamp)">${Array.from({ length: 26 }, (_, i) => `<circle class="k-star" style="animation-delay:${(i % 7) * 0.4}s" cx="${(i * 131) % 800}" cy="${(i * 67) % 240 + 12}" r="${1.5 + (i % 3)}"/>`).join('')}</g><circle cx="690" cy="80" r="38" fill="var(--k-paper)"/><circle cx="706" cy="70" r="32" fill="var(--k-ink)"/><g opacity=".5">${town(SOL, 11)}</g>` + `<rect y="${SOL}" width="800" height="60" fill="#0b0a1c"/>`,
    uni: () => sol,
  };
  const TYPES = new Set(['x', 'y', 's', 'r', 'o']);
  const EASE = { doux: (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2), net: (t) => 1 - (1 - t) ** 3, lineaire: (t) => t, ressort: (t) => (t === 0 || t === 1 ? t : 2 ** (-9 * t) * Math.sin((t * 8 - 0.75) * 2.094) + 1) };
  const HALO = '<defs><radialGradient id="k-halo"><stop offset="0" stop-color="var(--k-lamp)" stop-opacity=".95"/><stop offset=".45" stop-color="var(--k-lamp)" stop-opacity=".35"/><stop offset="1" stop-color="var(--k-lamp)" stop-opacity="0"/></radialGradient></defs>';
  const draw = (type, o) => K[type][2](o);

  /* Prépare une définition : état de départ de chaque temps et liste de mouvements. */
  function compile(def) {
    const init = {}; for (const id in def.acteurs) { const [type, x, y, o = {}] = def.acteurs[id]; init[id] = { x, y: y ?? SOL, s: 1, r: 0, o: 1, ...o, $t: type }; }
    init.cam = { x: W / 2, y: H / 2, z: 1 }; let cur = init; const beats = [];
    for (const b of def.temps) {
      const start = cur, now = structuredClone(cur), moves = [], fx = []; for (const id in now) { now[id].dit = null; now[id].pense = null; } const base = structuredClone(now); let end = 0;
      for (const j of b.jeu || []) {
        if (!Array.isArray(j)) { const f = { objet: 'perle', n: 5, d: 800, a: 0, pas: 140, arc: 40, s: 1, ...j }; fx.push(f); end = Math.max(end, f.a + f.d + (f.n - 1) * f.pas); continue; }
        const [id, to, k = {}] = j; const d = k.d ?? 700, a = k.a ?? 0; const from = {}; for (const p in to) from[p] = now[id][p]; Object.assign(now[id], to);
        moves.push({ id, from, to, d, a, arc: k.arc || 0, e: EASE[k.e] || EASE.doux }); end = Math.max(end, a + d);
      }
      moves.sort((p, q) => p.a - q.a); void start;
      beats.push({ t: b.t, base, moves, fx, end, dur: Math.max(end + 900, b.duree || 1400 + b.t.length * 48) }); cur = now;
    }
    return { beats, final: cur };
  }
  function at(beat, t) {
    const s = structuredClone(beat.base);
    for (const m of beat.moves) { if (t < m.a) continue; const p = m.d ? Math.min(1, (t - m.a) / m.d) : 1, k = m.e(p), o = s[m.id];
      for (const q in m.to) { const f = m.from[q], g = m.to[q]; o[q] = typeof g === 'number' && typeof (f ?? 0) === 'number' ? (f ?? (q === 'v' || q === 'ouvert' ? 0 : g)) + (g - (f ?? (q === 'v' || q === 'ouvert' ? 0 : g))) * k : g; }
      if (m.arc && p < 1) o.y -= m.arc * 4 * p * (1 - p); }
    return s;
  }
  const skip = (o) => { let s = ''; for (const k in o) if (!TYPES.has(k) && k !== 'dit' && k !== 'pense') s += k + ':' + (typeof o[k] === 'number' ? Math.round(o[k] * 200) / 200 : JSON.stringify(o[k])) + ';'; return s; };
  const wrap = (t, n) => { const L = ['']; for (const w of String(t).split(' ')) { if ((L.at(-1) + ' ' + w).trim().length > n) L.push(w); else L[L.length - 1] = (L.at(-1) + ' ' + w).trim(); } return L; };
  function bubble(o, think) {
    const t = o.dit || o.pense, L = wrap(t, 17), w = Math.max(...L.map((x) => x.length)) * 12.6 + 34, h = L.length * 27 + 18, top = (K[o.$t]?.[1] || 90) * o.s;
    const cx = Math.max(w / 2 + 8, Math.min(W - w / 2 - 8, o.x)), y = Math.max(h + 6, o.y - top - 20), tx = Math.max(cx - w / 2 + 20, Math.min(cx + w / 2 - 20, o.x));
    return `<g class="k k-pop" style="transform-origin:${tx}px ${y + 14}px">${think ? `<circle cx="${tx}" cy="${y + 8}" r="5" fill="var(--k-paper)"/><circle cx="${tx + 3}" cy="${y + 18}" r="3" fill="var(--k-paper)" stroke-width="2"/>` : ''}<path fill="var(--k-paper)" d="M${cx - w / 2 + 14} ${y - h}h${w - 28}q14 0 14 14v${h - 28}q0 14 -14 14${think ? '' : `H${tx + 9}l-9 14l-9 -14`}H${cx - w / 2 + 14}q-14 0 -14 -14v${-(h - 28)}q0 -14 14 -14z"/>${L.map((x, i) => `<text x="${cx}" y="${y - h + 30 + i * 27}" font-size="23" text-anchor="middle" class="kt">${esc(x)}</text>`).join('')}</g>`;
  }
  /* Une scène : dessine un état dans un <svg>. */
  function stage(def) {
    const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('class', 'scene'); svg.setAttribute('aria-hidden', 'true');
    svg.innerHTML = `${HALO}<g class="cam"><g class="decor">${(DECOR[def.decor] || DECOR.rue)()}</g><g class="act"></g><g class="fx k"></g><g class="bul"></g></g>`;
    const act = svg.querySelector('.act'), fx = svg.querySelector('.fx'), bul = svg.querySelector('.bul'), cam = svg.querySelector('.cam'), N = {}; let bk = '';
    for (const id in def.acteurs) { const g = document.createElementNS(NS, 'g'); g.setAttribute('class', 'k'); act.append(g); N[id] = { g, k: null }; }
    return { svg, paint(s, beat, t) {
      for (const id in N) { const o = s[id], n = N[id], k = skip(o); if (o.o <= 0.01) { n.g.style.display = 'none'; continue; } n.g.style.display = ''; n.g.setAttribute('transform', `translate(${o.x.toFixed(1)} ${o.y.toFixed(1)}) rotate(${o.r.toFixed(1)}) scale(${o.s.toFixed(3)})`); n.g.setAttribute('opacity', o.o.toFixed(2)); if (n.k !== k) { n.k = k; n.g.innerHTML = draw(o.$t, o); } }
      let f = ''; for (const x of beat?.fx || []) { const A = pt(x.de, s), B = pt(x.vers, s); for (let i = 0; i < x.n; i++) { const p = (t - x.a - i * x.pas) / x.d; if (p <= 0 || p >= 1) continue; const e = EASE.doux(p); f += `<g transform="translate(${(A[0] + (B[0] - A[0]) * e).toFixed(1)} ${(A[1] + (B[1] - A[1]) * e - x.arc * 4 * p * (1 - p)).toFixed(1)}) scale(${x.s * Math.min(1, p * 6, (1 - p) * 6)})">${draw(x.objet, x)}</g>`; } } fx.innerHTML = f;
      const B = Object.keys(N).filter((id) => (s[id].dit || s[id].pense) && s[id].o > 0.5).map((id) => s[id]); const kk = B.map((o) => (o.dit || o.pense) + Math.round(o.x) + Math.round(o.y)).join('|'); if (kk !== bk) { const same = kk.replace(/[\d|]/g, '') === bk.replace(/[\d|]/g, ''); bk = kk; bul.innerHTML = B.map((o) => bubble(o, !o.dit)).join(''); if (same) bul.querySelectorAll('.k-pop').forEach((g) => g.classList.add('still')); }
      const c = s.cam; cam.setAttribute('transform', `translate(${W / 2 - c.x * c.z} ${H / 2 - c.y * c.z}) scale(${c.z})`);
    } };
  }
  const pt = (p, s) => (Array.isArray(p) ? p : [s[p].x, s[p].y - (K[s[p].$t][1] * s[p].s) / 2]);

  const calm = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
  /* Lecteur complet : scène, légende, commandes. */
  function mount(el, def) {
    const { beats } = compile(def), sc = stage(def); let i = 0, t = 0, run = false, raf = 0, last = 0, ended = false, seen = false;
    el.className = 'film'; el.innerHTML = `<div class="film-s"></div><div class="film-b"><div class="film-c"><p aria-live="polite"></p></div><div class="film-k"><button class="fk" data-a="play" aria-label="Lecture"></button><button class="fk" data-a="prev" aria-label="Scène précédente"><svg viewBox="0 0 24 24"><path d="M15 5l-8 7l8 7"/></svg></button><div class="film-p">${beats.map((_, n) => `<button data-n="${n}" aria-label="Scène ${n + 1} sur ${beats.length}"><i></i></button>`).join('')}</div><button class="fk" data-a="next" aria-label="Scène suivante"><svg viewBox="0 0 24 24"><path d="M9 5l8 7l-8 7"/></svg></button></div></div>`;
    el.querySelector('.film-s').append(sc.svg); const cap = el.querySelector('.film-c p'), play = el.querySelector('[data-a=play]'), bars = [...el.querySelectorAll('.film-p i')];
    const ui = () => { play.innerHTML = `<svg viewBox="0 0 24 24">${ended ? '<path d="M5 12a7 7 0 1 0 3 -6M8 2v5h5"/>' : run ? '<path d="M8 5v14M16 5v14"/>' : '<path d="M8 5l11 7l-11 7z" fill="currentColor"/>'}</svg>`; play.setAttribute('aria-label', ended ? 'Revoir' : run ? 'Pause' : 'Lecture'); };
    const paint = () => { sc.paint(at(beats[i], t), beats[i], t); bars.forEach((b, n) => { b.style.transform = `scaleX(${n < i ? 1 : n > i ? 0 : Math.min(1, t / beats[i].dur)})`; }); };
    const go = (n, end) => { i = Math.max(0, Math.min(beats.length - 1, n)); t = end ? beats[i].end : 0; ended = false; cap.innerHTML = beats[i].t; cap.classList.remove('in'); void cap.offsetWidth; cap.classList.add('in'); el.querySelectorAll('.film-p button').forEach((b, k) => b.setAttribute('aria-current', k === i)); paint(); };
    const loop = (n) => { if (!run) return; if (!el.isConnected) { run = false; return; } t += Math.min(60, n - last); last = n; if (t >= beats[i].dur) { if (i === beats.length - 1) { t = beats[i].dur; run = false; ended = true; paint(); ui(); return; } go(i + 1); } else paint(); raf = requestAnimationFrame(loop); };
    const start = () => { if (run) return; if (ended) go(0); run = true; last = performance.now(); raf = requestAnimationFrame(loop); ui(); };
    const stop = () => { run = false; cancelAnimationFrame(raf); ui(); };
    el.addEventListener('click', (ev) => { const b = ev.target.closest('button'); if (!b) { if (ev.target.closest('.film-s')) (run ? stop : start)(); return; } const c = calm();
      if (b.dataset.a === 'play') (run ? stop : start)(); else { const n = b.dataset.n ? +b.dataset.n : i + (b.dataset.a === 'next' ? 1 : -1); if (n >= beats.length) return; go(n, c); if (!c && !run) start(); } });
    go(0, calm()); ui();
    const io = new IntersectionObserver((es) => { for (const x of es) { if (x.isIntersecting && !seen && !calm()) { seen = true; start(); } else if (!x.isIntersecting && run) { stop(); seen = false; } } }, { threshold: 0.35 }); io.observe(el);
    return { go: (n, end) => { stop(); go(n, end); }, at: (n, ms) => { stop(); go(n); t = ms; paint(); }, beats, stop: () => { stop(); io.disconnect(); } };
  }
  /* Vignette fixe d'un dessin du KIT, cadrée sur sa taille. */
  function still(type, o = {}, cls = '') { if (!K[type]) return ''; const [w, h] = K[type]; return `<svg class="vg ${cls}" viewBox="${-w / 2 - 8} ${-h - 8} ${w + 16} ${h + 16}" aria-hidden="true">${HALO}<g class="k">${draw(type, o)}</g></svg>`; }
  return { mount, still, compile, at, DECOR, HALO, W, H, SOL };
})();
