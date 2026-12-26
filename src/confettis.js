/* Des rubans métallisés : chaque bande tourne sur elle-même et sa face éclairée change de teinte.
   CONFETTIS(points, combien) les fait jaillir de chaque point [x, y] de l'écran ; tout s'arrête seul. */
globalThis.CONFETTIS = (() => {
  const CO = [[255, 95, 162], [255, 157, 94], [255, 210, 122], [75, 227, 223], [180, 146, 255]], une = (a) => a[Math.floor(Math.random() * a.length)];
  let toile, x, rubans = [], der = 0, tourne = false;
  function pas(n) {
    const q = Math.min(0.04, (n - der) / 1000), d = toile.width / innerWidth; der = n; x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, innerWidth, innerHeight);
    rubans = rubans.filter((p) => {
      p.t -= q; if (p.t < 0 || p.y > innerHeight + 30) return false;
      p.vx *= Math.pow(0.22, q); p.vy = p.vy * Math.pow(0.24, q) + 760 * q; p.x += (p.vx + Math.sin(p.f * 0.7) * 46) * q; p.y += p.vy * q; p.r += p.vr * q; p.f += p.vf * q;
      const s = Math.sin(p.f), l = Math.abs(s), clair = 0.5 + 0.5 * l, eclat = Math.pow(l, 14), [L, E] = [p.l / 2, p.e / 2];
      x.globalAlpha = Math.min(1, p.t * 2); x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.scale(1, 0.12 + 0.88 * Math.abs(Math.cos(p.f))); x.fillStyle = `rgb(${p.c.map((u) => Math.round(Math.min(255, u * clair + 200 * eclat))).join(' ')})`;
      x.beginPath(); x.moveTo(-L, -E); x.quadraticCurveTo(0, -E + s * 3, L, -E); x.lineTo(L, E); x.quadraticCurveTo(0, E + s * 3, -L, E); x.fill(); x.restore(); return true;
    });
    if (rubans.length) requestAnimationFrame(pas); else { tourne = false; toile.remove(); }
  }
  return (points, combien = innerWidth < 700 ? 70 : 110) => {
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    if (!toile) { toile = document.createElement('canvas'); toile.className = 'conf'; toile.setAttribute('aria-hidden', 'true'); x = toile.getContext('2d'); }
    const d = Math.min(2, devicePixelRatio || 1); toile.width = innerWidth * d; toile.height = innerHeight * d;
    /* Une boîte de dialogue ouverte passe devant tout le reste : les rubans doivent y entrer. */
    (document.querySelector('dialog[open]') || document.body).append(toile);
    for (const [X, Y, pente = 0] of points) for (let k = 0; k < combien; k++) { const a = -Math.PI / 2 + pente + (Math.random() - 0.5) * 2.1, v = 380 + Math.random() * 900; rubans.push({ x: X, y: Y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: Math.random() * 7, vr: (Math.random() - 0.5) * 9, f: Math.random() * 7, vf: 6 + Math.random() * 11, l: 9 + Math.random() * 15, e: 3.5 + Math.random() * 3.5, c: une(CO), t: 2.6 + Math.random() * 1.6 }); }
    if (!tourne) { tourne = true; der = performance.now(); requestAnimationFrame(pas); }
  };
})();
