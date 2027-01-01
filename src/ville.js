/* La ville. Trois passes WebGL : la scène, le halo des lumières, puis l'eau qui la reflète.
   Les façades sont peintes une fois, en données (ombre, soleil, verre) ; le shader leur donne la couleur du ciel.
   La ville mesure 16 384 unités : quatre rangées de 4 096 sur 576 dans la même texture, taille acceptée par tous les téléphones. Rien ne dépasse 576 de haut, rue comprise.
   De bas en haut : le mur du quai (MUR), la route, le trottoir (BORD), et le pied des bâtiments (SOL).
   etat.progres va de 0 (nuit noire) à 1 (crépuscule rose et orange) ; etat.vie, si elle est donnée, règle à part les fenêtres du fond, les réverbères et les voitures ; niveaux(t) donne la part de fenêtres allumées par bâtiment. */
globalThis.VILLE = (() => {
  const LARGE = 4096, RANGS = 4, FW = LARGE * RANGS, FH = 800, FR = 576, SOL = 62, BORD = 41, MUR = 13, MW = 2048, MH = 512, NL = 4096;
  let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }, ri = (a, b) => a + rnd() * (b - a);
  const cv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const C = (r, g, b) => `rgb(${Math.round(Math.max(0, Math.min(1, r)) * 255)},${Math.round(Math.max(0, Math.min(1, g)) * 255)},${Math.round(Math.max(0, Math.min(1, b)) * 255)})`;
  /* teintes des lumières : 0 ampoule, .2 pêche, .4 rose, .6 violet, .8 turquoise, 1 rouge */
  const HUES = [0, 0, 0, 0.06, 0.12, 0.2, 0.2, 0.42, 0.62, 0.8];

  /* Une façade. x, w : place au sol. Le sol est en bas de la toile. */
  function tour(a, e, b) {
    const { x, w, h, type, cote, id } = b, y = FH - 34 - h, s = Math.round(w * (type === 'rond' ? 0 : 0.2)), fx = cote > 0 ? x : x + s, fw = w - s, sx = cote > 0 ? x + fw : x; // cote : le côté du soleil
    const g = a.createLinearGradient(0, y, 0, FH); g.addColorStop(0, C(0.46, 0.05, 0.03)); g.addColorStop(0.55, C(0.3, 0.02, 0)); g.addColorStop(1, C(0.2, 0.02, 0));
    const rect = (X, Y, W, H, f) => { a.fillStyle = f; a.fillRect(Math.round(X), Math.round(Y), Math.round(W), Math.round(H)); };
    const corps = (X, Y, W, H, r) => { a.fillStyle = type === 'rond' ? (() => { const q = a.createLinearGradient(X, 0, X + W, 0), n = cote > 0 ? [0.16, 0.2, 0.28, 0.34, 0.2] : [0.2, 0.34, 0.28, 0.2, 0.16], m = cote > 0 ? [0, 0, 0.06, 0.55, 0.9] : [0.9, 0.55, 0.06, 0, 0]; n.forEach((v, i) => q.addColorStop(i / 4, C(v, m[i], 0))); return q; })() : g; a.beginPath(); a.roundRect(X, Y, W, H + 20, r ? [r, r, 0, 0] : 0); a.fill(); };
    /* pan éclairé */
    if (s) { const q = a.createLinearGradient(0, y, 0, FH); q.addColorStop(0, C(0.34, 0.95, 0.1)); q.addColorStop(0.45, C(0.28, 0.72, 0.06)); q.addColorStop(1, C(0.16, 0.22, 0)); a.fillStyle = q; a.beginPath(); a.moveTo(sx, y + (cote > 0 ? 0 : 10)); a.lineTo(sx + s, y + (cote > 0 ? 10 : 0)); a.lineTo(sx + s, FH); a.lineTo(sx, FH); a.fill(); }
    corps(fx, y, fw, h + 14, type === 'deco' ? 10 : 0);
    const pas = { deco: 25, dalle: 24, verre: 17, brique: 30, rond: 22, fin: 21 }[type], cw = { deco: 21, dalle: 30, verre: 15, brique: 28, rond: 17, fin: 14 }[type];
    const haut = y + (type === 'deco' ? 34 : 18), n = Math.floor((FH - 78 - haut) / pas), cols = Math.max(2, Math.floor((fw - 16) / cw)), mx = (fw - cols * cw) / 2;
    /* cellules d'éclairage : tout l'étage a une teinte et un seuil propres à chaque fenêtre */
    for (let f = 0; f < n; f++) {
      const Y = Math.round(haut + f * pas), up = 1 - f / n;
      if (type === 'dalle') { rect(fx - 5, Y + pas - 6, fw + 10, 5, C(0.6, 0.16, 0.05)); rect(fx - 5, Y + pas - 1, fw + 10, 3, C(0.1, 0, 0)); }
      if (type === 'brique') rect(fx, Y + pas - 3, fw, 2, C(0.4, 0.06, 0));
      if (type === 'deco' && f % 3 === 0) { rect(fx - 3, Y - 5, fw + 6, 3, C(0.58, 0.2, 0.05)); rect(fx - 3, Y - 2, fw + 6, 2, C(0.1, 0, 0)); }
      if (type === 'rond') rect(fx, Y - 4, fw, 2, C(0.42, 0.22, 0));
      if (s) { rect(sx + 3, Y + 2, s - 6, Math.max(6, pas * 0.45), C(0.12, 0.3 * up + 0.08, 0.75 * up + 0.1)); rect(sx, Y + pas - 2, s, 1.4, C(0.2, 0.4 * up, 0)); }
      for (let k = 0; k < cols; k++) {
        const X = Math.round(fx + mx + k * cw), ww = Math.round(cw * { deco: 0.6, dalle: 0.78, verre: 0.84, brique: 0.5, rond: 0.72, fin: 0.52 }[type]), wh = Math.round(pas * { deco: 0.66, dalle: 0.62, verre: 0.8, brique: 0.56, rond: 0.6, fin: 0.7 }[type]), ox = Math.round((cw - ww) / 2);
        const refl = (0.16 + 0.5 * up * up + rnd() * 0.16) * (type === 'verre' ? 1.25 : 1);
        rect(X + ox - 1, Y - 1, ww + 2, wh + 2, C(0.08, 0, 0)); rect(X + ox, Y, ww, wh, C(0.08, 0.03, refl)); rect(X + ox, Y, ww, Math.max(2, wh * 0.3), C(0.1, 0.05, refl * 1.5));
        const seuil = 0.062 + rnd() * 0.918, hu = HUES[Math.floor(rnd() * HUES.length)], force = ri(0.62, 1);
        e.fillStyle = C(hu, seuil, 0); e.fillRect(X, Y - 3, cw, pas); e.fillStyle = C(hu, seuil, force); e.fillRect(X + ox, Y, ww, wh);
        const t = rnd(); if (t < 0.3) { e.fillStyle = C(hu, seuil, force * 0.42); e.fillRect(X + ox, Y, ww, Math.round(wh * ri(0.25, 0.6))); } else if (t < 0.42) { e.fillStyle = C(hu, seuil, force * 0.35); e.fillRect(X + ox, Y, Math.round(ww * 0.36), wh); }
        if (ww > 11) { e.fillStyle = C(hu, seuil, force * 0.18); e.fillRect(X + ox + Math.floor(ww / 2), Y, 1, wh); rect(X + ox + Math.floor(ww / 2), Y, 1, wh, C(0.1, 0, 0)); }
      }
    }
    if (type === 'fin') for (let k = 0; k <= cols; k++) rect(fx + mx + k * cw - 2, y + 8, 3, h - 40, C(0.52, 0.16, 0.04));
    if (type === 'verre') { a.save(); a.beginPath(); a.rect(fx, y, fw, h); a.clip(); a.globalAlpha = 0.13; a.fillStyle = C(0.6, 0.35, 1); for (const o of [0.1, 0.62]) { a.beginPath(); a.moveTo(fx + fw * o, y); a.lineTo(fx + fw * (o + 0.22), y); a.lineTo(fx + fw * (o - 0.3), y + h); a.lineTo(fx + fw * (o - 0.52), y + h); a.fill(); } a.restore(); }
    /* couronnement */
    const c = fx + fw / 2, lum = (X, Y, r, hu, th = 0) => { e.fillStyle = C(hu, th, 0); e.fillRect(X - r * 2, Y - r * 2, r * 4, r * 4); e.fillStyle = C(hu, th, 1); e.beginPath(); e.arc(X, Y, r, 0, 7); e.fill(); };
    if (type === 'deco') { let W = fw * 0.72, Y = y; for (let i = 0; i < 3; i++) { corps(c - W / 2, Y - 24, W, 26, 6); rect(c - W / 2, Y - 24, W, 3, C(0.66, 0.36, 0)); if (cote > 0) rect(c + W / 2 - 4, Y - 24, 4, 24, C(0.3, 0.95, 0)); else rect(c - W / 2, Y - 24, 4, 24, C(0.3, 0.95, 0)); W *= 0.62; Y -= 23; } rect(c - 1.5, Y - 60, 3, 62, C(0.34, 0.4, 0)); lum(c, Y - 60, 3, 1); rect(c - 9, y + 4, 4, h * 0.6, C(0.6, 0.24, 0)); rect(c + 5, y + 4, 4, h * 0.6, C(0.6, 0.24, 0)); }
    else { rect(fx - 3, y - 5, fw + 6, 7, C(0.6, 0.3, 0)); rect(fx - 3, y + 2, fw + 6, 3, C(0.08, 0, 0)); if (type !== 'brique') { rect(fx + fw * 0.14, y - 24, fw * 0.34, 20, C(0.24, 0.05, 0)); rect(fx + fw * 0.14, y - 26, fw * 0.34, 3, C(0.5, 0.3, 0)); } if (b.antenne) { rect(fx + fw * 0.7, y - b.antenne, 2.4, b.antenne, C(0.3, 0.42, 0)); rect(fx + fw * 0.7 - 7, y - b.antenne * 0.62, 16, 1.6, C(0.3, 0.3, 0)); rect(fx + fw * 0.7 - 5, y - b.antenne * 0.44, 12, 1.6, C(0.3, 0.3, 0)); lum(fx + fw * 0.7 + 1, y - b.antenne, 2.8, 1); }
      if (type === 'brique') { const X = fx + fw * 0.68; a.strokeStyle = C(0.18, 0.2, 0); a.lineWidth = 3; a.beginPath(); a.moveTo(X, y - 4); a.lineTo(X + 4, y - 26); a.moveTo(X + 32, y - 4); a.lineTo(X + 28, y - 26); a.stroke(); const q = a.createLinearGradient(X, 0, X + 32, 0); q.addColorStop(0, C(0.2, cote > 0 ? 0 : 0.8, 0)); q.addColorStop(1, C(0.2, cote > 0 ? 0.8 : 0, 0)); a.fillStyle = q; a.fillRect(X, y - 58, 32, 34); a.beginPath(); a.moveTo(X - 3, y - 57); a.lineTo(X + 16, y - 74); a.lineTo(X + 35, y - 57); a.fill(); } }
    /* arête prise par le soleil */
    rect(cote > 0 ? fx + fw - 2 : fx, y + 2, 2.4, h, C(0.3, 1, 0));
    /* rez-de-chaussée : vitrines */
    const by = FH - 66; rect(x - 2, by - 6, w + 4, 6, C(0.5, 0.2, 0)); rect(x, by, w, 40, C(0.1, 0, 0)); const m = Math.max(2, Math.floor(w / ri(38, 62))); for (let k = 0; k < m; k++) { if (rnd() < 0.2) { rect(x + 5 + (k * (w - 8)) / m, by + 4, (w - 8) / m - 5, 30, C(0.2, 0.03, 0.05)); continue; } const X = Math.round(x + 5 + (k * (w - 8)) / m), W = Math.round((w - 8) / m - 5), hu = [0.42, 0, 0.8, 0.2, 0.62][Math.floor(rnd() * 5)], th = 0.062 + rnd() * 0.09; e.fillStyle = C(hu, th, 0); e.fillRect(X - 3, by, W + 6, 34); const q = e.createLinearGradient(0, by + 4, 0, by + 32); q.addColorStop(0, C(hu, th, 0.95)); q.addColorStop(1, C(hu, th, 0.3)); const hh = [25, 25, 20, 16][Math.floor(rnd() * 4)]; e.fillStyle = q; e.fillRect(X, by + 30 - hh, W, hh); if (rnd() < 0.5) { e.fillStyle = C(hu, th, 0.2); e.fillRect(X + W * ri(0.2, 0.7), by + 8, 2, 22); } if (rnd() < 0.45) { a.fillStyle = C(0.44, 0.3, 0); a.beginPath(); a.moveTo(X - 2, by + 2); a.lineTo(X + W + 2, by + 2); a.lineTo(X + W + 6, by + 12); a.lineTo(X - 6, by + 12); a.fill(); e.fillStyle = C(hu, th, 0); e.fillRect(X - 6, by, W + 12, 12); } }
  }
  /* Silhouettes du second plan */
  function fond(c, dens, hmin, hmax, W, H) {
    let x = -20; while (x < W) { const w = ri(34, 96) * dens, h = ri(hmin, hmax) * (0.7 + 0.5 * Math.sin(x / 190) ** 2), y = H - h, k = ri(0.75, 1), cote = x + w / 2 < W * 0.6 ? 1 : -1; c.fillStyle = C(0.42 * k, 0, 0); c.fillRect(x, y, w, h); const s = w * 0.24; const q = c.createLinearGradient(0, y, 0, H); q.addColorStop(0, C(0.36, 0.8, 0)); q.addColorStop(0.7, C(0.36, 0.2, 0)); c.fillStyle = q; c.fillRect(cote > 0 ? x + w - s : x, y, s, h);
      const t = rnd(); c.fillStyle = C(0.42 * k, 0.12, 0); if (t < 0.3) { c.fillRect(x + w * 0.2, y - 12, w * 0.6, 12); c.fillRect(x + w * 0.36, y - 24, w * 0.28, 14); c.fillRect(x + w * 0.49, y - 56, 2, 34); } else if (t < 0.5) c.fillRect(x + w * 0.3, y - 10, w * 0.3, 10); else if (t < 0.6) { c.beginPath(); c.moveTo(x, y); c.lineTo(x + w, y - 26); c.lineTo(x + w, y); c.fill(); }
      if (dens > 0.7) for (let Y = y + 9; Y < H - 6; Y += 9) for (let X = x + 5; X < x + w - (cote > 0 ? s : 0) - 5; X += 7) if ((cote > 0 || X > x + s) && rnd() < 0.3) { c.fillStyle = C(0.42 * k, 0, ri(0.35, 1)); c.fillRect(Math.round(X), Math.round(Y), 3, 4); }
      x += w * ri(0.72, 1.08); }
  }
  /* Palmier : tronc courbe et palmes, chaque foliole taillée en pointe. R ombre, G contre-jour. */
  function palmier(c, x, y, h, pen, s) {
    const T = (t) => [x + pen * t * t, y - h * t], bord = (q) => { const o = []; for (let i = 0; i <= 90; i++) { const t = i / 90, [X, Y] = T(t); o.push([X + q * ((11 - 5.4 * t + (t < 0.06 ? (0.06 - t) * 90 : 0)) * s * 0.5 + (i % 3 === 0 ? 1.1 * s : 0)), Y]); } return o; };
    const g = bord(-1), d = bord(1); c.fillStyle = C(0.17, 0.04, 0); c.beginPath(); [...g, ...d.reverse()].forEach(([X, Y], i) => (i ? c.lineTo(X, Y) : c.moveTo(X, Y))); c.fill(); d.reverse(); c.strokeStyle = C(0.2, 0.75, 0); c.lineWidth = 1.6 * s; c.beginPath(); d.forEach(([X, Y], i) => (i ? c.lineTo(X - s, Y) : c.moveTo(X - s, Y))); c.stroke();
    const [tx, ty] = T(1);
    const palme = (an, L, G, sombre) => { const P = (t) => [tx + Math.cos(an) * L * t, ty + Math.sin(an) * L * t + G * L * t * t]; const N = Math.round(L / (4.6 * s));
      for (let i = 3; i <= N; i++) { const t = i / N, [X, Y] = P(t), [U, V] = P(t - 0.015), a = Math.atan2(Y - V, X - U), l = (47 * Math.pow(Math.sin(Math.PI * Math.min(1, 0.1 + t * 0.9)), 0.7) + 7) * s * ri(0.86, 1.08) * (1 - 0.42 * t); for (const q of [-1, 1]) { let b = a + q * (1.0 - 0.45 * t); let ex = X + Math.cos(b) * l, ey = Y + Math.sin(b) * l + l * 0.3; const nx = -(ey - Y) / l, ny = (ex - X) / l, w = 0.95 * s; c.fillStyle = C(sombre, q * Math.cos(a) < 0 ? 0.2 : 0.02, 0); c.beginPath(); c.moveTo(X - nx * w, Y - ny * w); c.quadraticCurveTo((X + ex) / 2 - nx * w * 1.6, (Y + ey) / 2 - ny * w * 1.6 - l * 0.06, ex, ey); c.quadraticCurveTo((X + ex) / 2 + nx * w * 1.6, (Y + ey) / 2 + ny * w * 1.6 - l * 0.06, X + nx * w, Y + ny * w); c.fill(); } }
      c.strokeStyle = C(sombre + 0.04, 0.42, 0); c.lineCap = 'round'; for (let i = 1; i <= 30; i++) { const [X, Y] = P((i - 1) / 30), [U, V] = P(i / 30); c.lineWidth = (3.2 - 2.4 * (i / 30)) * s; c.beginPath(); c.moveTo(X, Y); c.lineTo(U, V); c.stroke(); } };
    const R = Math.PI / 180; for (const [a, l, g] of [[-204, 0.62, 0.7], [24, 0.6, 0.72], [-178, 0.98, 0.62], [-2, 0.96, 0.6], [-156, 1.16, 0.62], [-26, 1.18, 0.6], [-134, 1.14, 0.62], [-48, 1.12, 0.64], [-112, 0.98, 0.52], [-70, 0.94, 0.5], [-90, 0.72, 0.3]]) palme((a + ri(-5, 5)) * R, 190 * s * l * ri(0.94, 1.06), g, a > -120 && a < -60 ? 0.13 : 0.16);
    for (const [dx, dy] of [[-9, 8], [6, 10], [-2, 14], [12, 5]]) { c.fillStyle = C(0.2, 0.16, 0); c.beginPath(); c.arc(tx + dx * s, ty + dy * s, 6.4 * s, 0, 7); c.fill(); }
  }

  const VS = 'attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
  const BRUIT = `precision highp float;varying vec2 v;uniform vec2 R;uniform float T;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
`;
  /* px : pixels CSS, y vers le haut depuis la ligne d'eau */
  const SCENE = `${BRUIT}uniform float H,W,E,L,N,CAM,FS;uniform sampler2D tA,tE,tM,tF,tL;uniform vec3 SEL;
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}
vec3 g5(vec3 a,vec3 b,vec3 c,vec3 d,vec3 e,float y){vec3 r=mix(a,b,smoothstep(0.,.14,y));r=mix(r,c,smoothstep(.1,.36,y));r=mix(r,d,smoothstep(.3,.66,y));return mix(r,e,smoothstep(.58,1.05,y));}
vec3 tri(vec3 a,vec3 b,vec3 c){return E<.5?mix(a,b,E*2.):mix(b,c,E*2.-1.);}
vec3 ciel(float y){vec3 a=g5(vec3(1.,.74,.44),vec3(1.,.48,.4),vec3(.86,.25,.5),vec3(.45,.16,.56),vec3(.145,.07,.33),y);vec3 b=g5(vec3(.98,.5,.46),vec3(.72,.23,.52),vec3(.4,.15,.53),vec3(.19,.09,.38),vec3(.06,.04,.19),y);vec3 c=g5(vec3(1.,.9,.68),vec3(1.,.72,.55),vec3(.95,.52,.66),vec3(.6,.45,.82),vec3(.28,.36,.7),y);vec3 k=tri(a,b,c);return mix(k,vec3(.024,.018,.058)+k*vec3(.12,.1,.2),N);}
vec3 teinte(float u){vec3 a=vec3(1.,.78,.46),b=vec3(1.,.6,.42),c=vec3(1.,.3,.62),d=vec3(.66,.5,1.),e=vec3(.28,.92,.92),f=vec3(1.,.2,.3);if(u>.89&&u<.92)return vec3(1.,.7,.14);if(u>.93&&u<.952)return vec3(.98,.42,.1);return u<.2?mix(a,b,u*5.):u<.4?mix(b,c,u*5.-1.):u<.6?mix(c,d,u*5.-2.):u<.8?mix(d,e,u*5.-3.):mix(e,f,u*5.-4.);}
void main(){vec2 q=vec2(v.x*W,v.y*H);float y=q.y/H;vec3 hz=ciel(.02);vec3 col=ciel(y);float em=0.;
 float el=E<.5?mix(.37,-.22,E*2.):mix(-.22,.4,E*2.-1.);vec2 s=vec2(W*(W<700.?.6:.62),el*H);float d=length(q-s),rs=clamp(H*.105,40.,78.);
 vec3 sc=tri(vec3(1.,.62,.34),vec3(1.,.36,.44),vec3(1.,.84,.55));col+=sc*(1.-N)*(.62*exp(-d/(H*.2))+.26*exp(-d/(H*.55)))*(1.-.35*E);
 float disc=smoothstep(rs+1.4,rs-1.4,d);vec3 dc=mix(vec3(1.,.44,.36),vec3(1.,.8,.5),clamp((q.y-s.y)/rs*.5+.55,0.,1.));col=mix(col,dc,disc);
 vec2 c=vec2((q.x-W*.5)/H,1.)/(y*1.25+.2);c=vec2(c.x*1.15+T*.006,c.y*3.1-T*.003);float w=n(c*1.3+7.);float f1=fb(c*vec2(.9,1.7)+w*.7),f2=fb((c+vec2(.05*clamp((s.x-q.x)/(H*.3),-1.,1.),.13))*vec2(.9,1.7)+w*.7);
 float dn=smoothstep(.42,.7,f1)*smoothstep(-.02,.14,y)*(1.-.35*smoothstep(.6,1.,y));float li=clamp((f1-f2)*5.+.46,0.,1.);float pr=exp(-d/(H*.62));
 vec3 ombre=mix(ciel(min(1.,y+.4)),ciel(.6),.4)*.86,lu=mix(tri(vec3(.98,.36,.56),vec3(.6,.22,.6),vec3(1.,.74,.78)),tri(vec3(1.,.77,.5),vec3(1.,.42,.44),vec3(1.,.94,.78)),pr)*(1.-.86*N);col=mix(col,mix(ombre,lu,li),dn*(.94-.5*disc));
 float st=fract(sin(dot(floor(q*.6),vec2(12.9898,78.233)))*43758.5453);vec2 sq=fract(q*.6)-.5;col+=vec3(1.,.9,.95)*step(.9984,st)*smoothstep(.5,.1,length(sq))*(.5+.5*sin(T*1.7+st*900.))*smoothstep(.45,.9,y)*(1.-dn)*(1.-abs(E*2.-1.)*.75);
 vec3 amb=tri(vec3(.43,.21,.56),vec3(.25,.15,.47),vec3(.62,.5,.84))*(1.-.5*N),su=tri(vec3(1.,.5,.36),vec3(.62,.22,.5),vec3(1.,.76,.52))*(1.-.86*N),ve=tri(vec3(.95,.4,.56),vec3(.5,.24,.62),vec3(.98,.72,.8))*(1.-.72*N);
 float fs=FS*2.;vec2 u=vec2((q.x+CAM*.12)/(1024.*fs)+.13,q.y/(256.*fs));vec4 t=texture2D(tF,vec2(fract(u.x),u.y));if(u.y<.99){float k=t.a;col=mix(col,mix(amb*.8,hz,.62)+sc*.12*pr+su*t.g*.12,k*.94);}
 col=mix(col,hz,.4*exp(-y*13.));
 fs=FS*1.02;u=vec2((q.x+CAM*.36)/(${MW}.*fs)+.31,q.y/(${MH}.*fs));t=texture2D(tM,vec2(fract(u.x),u.y));if(u.y<.99){vec3 m=amb*(.42+t.r*.75)+su*t.g*.24;m=mix(m,hz,.3+.24*exp(-y*6.));vec2 id=floor(vec2(fract(u.x)*${MW}./7.,u.y*${MH}./9.));float on=step(h(id),.05+L*.9);float b=smoothstep(.2,.8,t.b)*on;m+=teinte(h(id+3.)*.24)*b*.8;em=max(em,b*.3*t.a);col=mix(col,m,t.a);}
 col=mix(col,mix(hz,amb,.3),.34*exp(-y*16.));
 /* le trottoir : l'ombre du bâtiment à son pied, et sa lumière qui s'étale */
 float sol=${SOL}.*FS,bo=${BORD}.*FS,qh=${MUR}.*FS,wx=(q.x+CAM)/FS;
 if(q.y<sol){vec3 tr=amb*(.72+.3*(1.-q.y/sol))+su*.16;tr*=1.-.22*step(fract(wx/22.),.05);float kx=wx/${FW}.;if(kx>0.&&kx<1.){float ra=floor(kx*${RANGS}.);float pied=texture2D(tA,vec2(kx*${RANGS}.-ra,(${RANGS - 1}.-ra+${(SOL + 4) / FR})/${RANGS}.)).a,Lg=texture2D(tL,vec2(kx,.5)).r,dp=(sol-q.y)/FS;tr*=1.-.55*pied*exp(-dp/5.);tr+=vec3(1.,.6,.42)*Lg*pied*.3*exp(-dp/11.);}col=tr;em=0.;}
 u=vec2((q.x+CAM)/(${FW}.*FS),q.y/(${FR}.*FS));if(u.y<.997&&u.x>0.&&u.x<1.){float ra=floor(u.x*${RANGS}.);vec2 z=vec2(u.x*${RANGS}.-ra,(${RANGS - 1}.-ra+u.y)/${RANGS}.);float Lb=texture2D(tL,vec2(u.x,.5)).r;t=texture2D(tA,z);float se=step(SEL.x,u.x)*step(u.x,SEL.y);float a=t.a;
  vec3 m=(amb*t.r*(1.05+.25*se)+su*t.g*(.92+.12*se)+ve*t.b*.62)*(1.+.5*N*Lb);m=mix(m,hz*a,.1*exp(-y*5.)*a);col=col*(1.-a)+m;em*=1.-a;
  vec4 e=texture2D(tE,z);float seuil=e.g;float vac=h(vec2(floor(seuil*255.),e.r*9.));float vie=1.-.8*step(.965,vac)*step(.058,seuil)*step(.5,fract(T*.13+vac*37.));float on=step(seuil,Lb)*vie;float im=floor(seuil*255.+.5);if(im>.5&&im<12.5)on=step(.02,Lb)*step(abs(mod(floor(T*4.),6.)+1.-floor((im+1.)/2.)),.5);float gr=.9+.1*sin(T*2.+seuil*80.);if(e.r>.98)gr=max(step(.5,fract(T*.45+u.x*9.)),.25*step(seuil,.002));if(seuil<.002&&Lb<.01){float f=fract(T*.2);gr=1.-.85*(step(.02,f)*step(f,.035)+step(.06,f)*step(f,.1)+.5*step(.62,f)*step(f,.635));}if(seuil<.002&&abs(Lb-.0118)<.0015)gr*=1.-.94*step(.965,fract(T*.19+u.x*2.));float b=e.b*on*gr;vec3 ec=e.r>.076&&e.r<.081?vec3(1.,.7,.14):e.r>.084&&e.r<.089?vec3(1.,.2,.3):teinte(e.r);float ne=step(seuil,.058)*step(.05,e.r+.0);col=mix(col,ec*1.02,b*.9)+vec3(1.,.92,.88)*pow(b,6.)*mix(.12,.3,ne);em=max(em,b*.85);if(se>0.){vec2 d=vec2(3.5/${LARGE}.,3.5/${FR * RANGS}.);float bord=min(min(texture2D(tA,z+vec2(d.x,0.)).a,texture2D(tA,z-vec2(d.x,0.)).a),texture2D(tA,z+vec2(0.,d.y)).a);float li=clamp(a-bord,0.,1.)*step(u.y*${FR / FH},SEL.z);col=mix(col,vec3(.84,.7,1.),li*.9);em=max(em,li*.6);}}
 /* la route, sa ligne et sa bordure, puis le mur du quai */
 if(q.y<bo){float ro=(q.y-qh)/(bo-qh);vec3 rt=mix(vec3(.105,.05,.17),vec3(.15,.075,.21),ro)*(1.-.45*N)+su*.05;rt+=vec3(.55,.36,.5)*(1.-.6*N)*step(abs(ro-.5),.035)*step(fract(wx/46.),.5);rt=mix(rt,amb*.95+su*.3,step(bo-2.2*FS,q.y));col=rt;em=0.;}
 if(q.y<qh){col=vec3(.075,.032,.135)*(1.-.4*N);col*=1.-.3*step(fract(wx/64.),.03);col+=(amb*.6+su*.35)*smoothstep(qh-2.6*FS,qh-1.6*FS,q.y);em=0.;}
 /* les voitures : la voie du haut va vers la gauche, celle du bas vers la droite */
 for(int i=0;i<2;i++){float sg=i==0?-1.:1.,pas=i==0?210.:246.;float x=wx/pas-sg*T*(i==0?.21:.16)+float(i)*3.3,ce=floor(x),r=h(vec2(ce,float(i)+2.));float dx=((fract(x)-.5)*pas+(r-.5)*90.)*sg/1.45,yy=(q.y/FS-(i==0?28.5:16.))/1.45;float o=step(.78-.42*L,h(vec2(ce,float(i)+9.)));
  if(o>.5&&yy>-1.&&yy<16.){float ca=step(abs(dx),13.)*step(1.6,yy)*step(yy,6.6),ha=step(abs(dx+1.6),7.8-max(0.,yy-6.6)*.55)*step(6.6,yy)*step(yy,11.),ro2=max(step(length(vec2(dx-7.5,yy-1.6)),2.5),step(length(vec2(dx+7.5,yy-1.6)),2.5));vec3 cc=mix(teinte(.18+r*.6),vec3(.5,.3,.6),.35)*(.62-.42*N);col=mix(col,cc,ca);col=mix(col,mix(vec3(.13,.07,.22),amb*.9,.35),ha);col=mix(col,cc*1.05,ha*step(10.2,yy));col=mix(col,vec3(.03,.015,.06),ro2);em*=1.-max(max(ca,ha),ro2);}
  if(o>.5){float ph=exp(-((dx-13.)*(dx-13.)+(yy-4.6)*(yy-4.6))/3.2),fe=exp(-((dx+13.)*(dx+13.)+(yy-4.8)*(yy-4.8))/2.6),fa=exp(-max(0.,dx-13.)/17.)*step(13.,dx)*exp(-(yy-2.6)*(yy-2.6)/9.)*.34;col+=vec3(1.,.93,.78)*(ph*1.2+fa*(.35+.65*N))+vec3(1.,.16,.24)*fe*1.1;em=max(em,max(ph,fe*.8)*.9);}}
 /* les réverbères, plantés au bord du trottoir, devant la route */
 float lx=wx/132.,lf=(fract(lx)-.5)*132.,ly=q.y/FS-${BORD + 33}.;float pot=step(abs(lf),1.05)*step(${BORD - 1}.,q.y/FS)*step(q.y/FS,${BORD + 32}.);col=mix(col,vec3(.08,.03,.13),pot);em*=1.-pot;float lon=step(h(vec2(floor(lx),4.)),.12+L*1.3);float lp=exp(-dot(vec2(lf,ly),vec2(lf,ly))/15.)*lon;col+=vec3(1.,.8,.55)*lp*1.2+vec3(1.,.5,.4)*.2*lon*exp(-length(vec2(lf,ly))/16.)+vec3(1.,.62,.4)*.2*lon*exp(-lf*lf/900.)*exp(-abs(q.y/FS-${BORD + 3}.)/7.);em=max(em,lp);
 em=max(em,disc*.2*(1.-dn));gl_FragColor=vec4(col,em);}`;
  const HALO = `${BRUIT}uniform sampler2D t;uniform vec2 D;uniform float K;void main(){vec4 s=vec4(0.);float w=0.;for(int i=-4;i<=4;i++){float g=exp(-float(i*i)/7.);vec4 c=texture2D(t,v+D*float(i));s+=(K>.5?vec4(c.rgb*c.a,1.):c)*g;w+=g;}gl_FragColor=s/w;}`;
  const FINAL = `${BRUIT}uniform float WL,E,N;uniform sampler2D tS,tB,tC,tP;uniform vec4 P1;
vec3 lu(vec2 u){return texture2D(tS,u).rgb+texture2D(tB,u).rgb*.85+texture2D(tC,u).rgb*1.15;}
vec4 pal(vec4 P,vec2 q,float ph){vec2 u=(q-P.xy)/P.zw;float ok=step(0.,u.x)*step(u.x,1.)*step(0.,u.y)*step(u.y,1.);u.x+=sin(T*.62+ph+u.y*1.4)*.016*u.y*u.y*u.y+sin(T*1.9+ph+u.x*7.)*.0035*u.y*u.y;return texture2D(tP,vec2(1.-u.x,u.y))*ok;}
void main(){vec2 q=vec2(v.x*R.x,(1.-v.y)*R.y);float hw=WL;vec3 c;
 if(q.y<hw)c=lu(vec2(v.x,1.-q.y/hw));
 else{float d=(q.y-hw)/(R.y-hw);float z=1./(d+.055);float x=(q.x-R.x*.5)*.012;
  float r1=n(vec2(x*z*.62+T*.22,z*5.2-T*.8)),r2=n(vec2(x*z*1.7-T*.34,z*12.-T*1.5)),r3=n(vec2(x*z*4.2+T*.4,z*27.-T*2.2));float rp=(r1-.5)*.6+(r2-.5)*.32+(r3-.5)*.18;
  float dx=rp*(4.+38.*d),y=hw*.036+(q.y-hw)*(.92+.3*d)+rp*(6.+92.*d);vec3 a=vec3(0.);float w=0.;for(int i=0;i<8;i++){float o=float(i)/7.;float yy=clamp((y+(o+h(q+T)*.12)*(8.+120.*d))/hw,.004,.985);float k=1.-o*.62;a+=lu(vec2(clamp((q.x+dx*(1.-o*.4))/R.x,.002,.998),yy))*k;w+=k;}a/=w;
  float cr=smoothstep(.02,.4,rp),cx=smoothstep(-.05,-.42,rp);vec3 fo=E<.5?mix(vec3(.17,.06,.3),vec3(.07,.035,.19),E*2.):mix(vec3(.07,.035,.19),vec3(.32,.24,.52),E*2.-1.);fo*=1.-.6*N;
  c=mix(a*.8,fo,.16+.5*d);c+=a*cr*(.3-.12*d);c*=1.-.34*cx;c+=vec3(1.,.72,.62)*pow(max(0.,r3*r2),5.)*.9*dot(a,vec3(.3))*(1.-d);c*=1.-.3*smoothstep(.45,1.,d);c=mix(c*.6,c,smoothstep(0.,2.5,q.y-hw));}
 vec2 pq=vec2(q.x,R.y-q.y);vec4 p=pal(P1,pq,0.);vec3 am=vec3(.33,.12,.42)*(1.-.7*N),so=vec3(1.,.42,.4)*(1.-.85*N);c=c*(1.-p.a)+(am*p.r+so*p.g*.34);
 float vg=length((v-.5)*vec2(1.,.8));c*=1.-.34*smoothstep(.38,.86,vg);c+=(h(q+fract(T)*91.)-.5)*.026;gl_FragColor=vec4(c,1.);}`;

  /* Le premier plan : un bâtiment par module, silhouettes choisies pour la ligne des toits, largeurs ajustées à la toile. */
  const GABARITS = [['brique', 168, 250], ['verre', 150, 470, 70], ['deco', 176, 380], ['dalle', 200, 290], ['fin', 140, 400, 90], ['brique', 184, 225], ['rond', 150, 420], ['dalle', 214, 330], ['deco', 186, 500], ['brique', 190, 210], ['verre', 170, 400], ['fin', 146, 590, 60], ['dalle', 206, 270], ['rond', 160, 480], ['brique', 180, 240], ['deco', 178, 430], ['verre', 156, 540, 80], ['dalle', 202, 310], ['brique', 176, 220], ['fin', 146, 455], ['rond', 150, 350]];
  function quartiers(mods) {
    /* « plan » : un bâtiment sur mesure (batiments.js), qui garde sa largeur et ne décale pas les silhouettes des autres. */
    /* « espace » : ce qui sépare deux quartiers (espaces.js). Il n'est à aucune leçon et s'allume avec le quartier « q » qu'il termine. */
    let n = 0, esp = 0; const h = (k, s) => { const z = Math.sin(k * 127.1 + s * 311.7) * 43758.5453; return z - Math.floor(z); }, PLANS = globalThis.BATIMENTS.PLANS;
    /* Des écarts irréguliers : souvent serrés, parfois une vraie respiration, plus large devant un espace. */
    const ecart = (k) => 14 + 30 * h(k, 1) + (h(k, 2) < 0.26 ? 34 + 56 * h(k, 3) : 0), ECHELLE = 0.8; /* taille ordinaire ; « e » dans batiments-lecons.js pour les autres */
    const b = mods.map((m, k) => { if (m.espace) { const L = globalThis.ESPACES.LISTE, plan = L[esp++ % L.length]; return { ...m, plan, w: PLANS[plan].l, h: PLANS[plan].h, e: 1, id: 60 + k, trou: 26 + 30 * h(k, 4) }; } if (m.plan) { const { l, h: H, e = ECHELLE } = PLANS[m.plan]; return { ...m, w: l * e, h: H * e, e, id: k, trou: m.debut && k > 1 ? 26 + 30 * h(k, 4) : ecart(k) }; } const i = m.rang ?? n++, [type, w, H, antenne] = GABARITS[(i + (i > 20 ? 5 : 0) + (i > 41 ? 4 : 0)) % GABARITS.length]; return { ...m, type, w, h: Math.min(340, H + ((i * 37) % 5) * 9 - 18), antenne, id: i, trou: ecart(k) }; });
    /* Si la place venait à manquer, on resserre les écarts. */
    const place = FW - 160, larges = b.reduce((s, x) => s + x.w, 0), trous = b.reduce((s, x) => s + x.trou, 0), j = Math.max(0, Math.min(1, (place - larges) / trous)); let x = 30;
    for (const t of b) { x += t.trou * j; t.x = Math.round(x); t.w = Math.round(t.w); x += t.w; } b.fin = Math.round(x + 40); if (b.fin > FW) console.warn('ville trop longue', b.fin); for (const t of b) t.cote = t.x + t.w / 2 < b.fin * 0.62 ? 1 : -1; const tours = b.filter((t) => !t.espace); tours.fin = b.fin; tours.decor = b.filter((t) => t.espace); return tours;
  }

  function monter(canvas, tours, opt = {}) {
    const gl = canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'high-performance' }); if (!gl) return null;
    const calme = matchMedia('(prefers-reduced-motion:reduce)').matches;
    /* toiles de données */
    const A = cv(LARGE, FR * RANGS), E = cv(LARGE, FR * RANGS), M = cv(MW, MH), F = cv(1024, 256), P = cv(1024, 1024), a = A.getContext('2d'), e = E.getContext('2d'); e.fillStyle = '#000'; e.fillRect(0, 0, LARGE, FR * RANGS);
    /* Les palmiers de la rue poussent dans les trous, rarement devant un bâtiment. */
    const palmes = [], tout = [...tours, ...(tours.decor || [])].sort((p, q) => p.x - q.x); tout.forEach((b, i) => { const s = tout[i + 1], d = b.x + b.w, trou = s ? s.x - d : 0; if (trou > 40 || rnd() < 0.22) palmes.push([d + trou / 2, ri(70, 118), ri(-14, 14), ri(0.2, 0.27)]); if (trou > 84) palmes.push([d + trou * 0.24, ri(56, 84), ri(-10, 10), ri(0.17, 0.22)]); });
    for (let g = 0; g < RANGS; g++) { for (const c of [a, e]) { c.save(); c.beginPath(); c.rect(0, FR * g, LARGE, FR); c.clip(); c.translate(-LARGE * g, FR * (g + 1) - FH - (SOL - 34)); } for (const b of tout) if (b.x < LARGE * (g + 1) && b.x + b.w + 12 > LARGE * g) { seed = 1000 + b.id * 77; if (b.plan) { const z = b.e || 1; for (const c of [a, e]) { c.save(); c.translate(b.x * (1 - z), (FH - 34) * (1 - z)); c.scale(z, z); } globalThis.BATIMENTS.peint(a, e, b, FH - 34, rnd); a.restore(); e.restore(); } else tour(a, e, b); } for (const [x, h, p, k] of palmes) if (x > LARGE * g - 60 && x < LARGE * (g + 1) + 60) { seed = 5 + Math.round(x); palmier(a, x, FH - 26, h, p, k); } a.restore(); e.restore(); } fond(F.getContext('2d'), 0.5, 60, 190, 1024, 256); fond(M.getContext('2d'), 1.1, 200, 400, MW, MH); palmier(P.getContext('2d'), 450, 1024, 690, 100, 1.62);
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; };
    const prog = (f) => { const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, f)); gl.bindAttribLocation(p, 0, 'p'); gl.linkProgram(p); const U = {}, N = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); for (let i = 0; i < N; i++) { const n = gl.getActiveUniform(p, i).name; U[n] = gl.getUniformLocation(p, n); } return { p, U }; };
    const S = prog(SCENE), B = prog(HALO), Z = prog(FINAL); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const tex = (c, pre, mip) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, pre); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_NEAREST : gl.LINEAR); if (mip) gl.generateMipmap(gl.TEXTURE_2D); return t; };
    const T = { A: tex(A, true), E: tex(E, false), M: tex(M, true), F: tex(F, true), P: tex(P, true, true) }; for (const c of [A, E, M, F, P]) c.width = 1;
    const cible = () => { const t = gl.createTexture(), f = gl.createFramebuffer(); return { t, f, w: 0, h: 0, taille(w, h) { this.w = w; this.h = h; gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE); for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); } }; };
    const c0 = cible(), b1 = cible(), b2 = cible(), b3 = cible(), b4 = cible(); let W, H, HL, FS, dpr;
    const etat = { progres: 0, cam: 0, sel: [2, 2, 0] };
    /* Une ligne de texture : le niveau d'éclairage sous chaque abscisse. */
    const L = new Uint8Array(NL * 4), tL = gl.createTexture(), cours = tours.map(() => 0); let but = tours.map(() => 0), bouge = true; gl.bindTexture(gl.TEXTURE_2D, tL); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, NL, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, L); for (const [p, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.NEAREST], [gl.TEXTURE_MAG_FILTER, gl.NEAREST]]) gl.texParameteri(gl.TEXTURE_2D, p, v);
    const allume = (d) => { bouge = false; tours.forEach((b, i) => { const k = but[i] - cours[i]; if (Math.abs(k) > 0.002) { cours[i] += d ? Math.sign(k) * Math.min(Math.abs(k), d * 0.6) : k; bouge = true; } const v = Math.round(cours[i] * 255); for (let x = Math.floor(((b.x - 6) / FW) * NL); x <= ((b.x + b.w + 5) / FW) * NL; x++) L[x * 4] = v; }); /* L'espace entre deux quartiers a la part de lumière du quartier qu'il termine. */ for (const b of tours.decor || []) { const q = cours.filter((_, i) => b.q == null || tours[i].q === b.q), fonds = Math.round((q.reduce((s, c) => s + c, 0) / (q.length || 1)) * 255); for (let x = Math.floor(((b.x - 6) / FW) * NL); x <= ((b.x + b.w + 5) / FW) * NL; x++) L[x * 4] = fonds; } gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tL); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, NL, 1, gl.RGBA, gl.UNSIGNED_BYTE, L); };
    function taille() { W = canvas.clientWidth; H = canvas.clientHeight; if (!W || !H) return; dpr = Math.min(devicePixelRatio || 1, W < 700 ? 2 : 1.6) * api.finesse; while (W * H * dpr * dpr > 2.4e6) dpr *= 0.92; canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); HL = Math.round(H * (W < 700 ? 0.76 : 0.765)); FS = Math.min(HL * (W < 700 ? 0.6 : 0.78), Math.max(560, HL * 0.6)) / FH; const w = canvas.width, h = Math.round(HL * dpr); c0.taille(w, h); b1.taille(w >> 2, h >> 2); b2.taille(w >> 2, h >> 2); b3.taille(w >> 4, h >> 4); b4.taille(w >> 4, h >> 4); api.FS = FS; api.HL = HL; borne(); }
    /* Le grand palmier du premier plan tient à droite de l'écran : au bout de la ville, on continue assez loin pour qu'il ne cache plus les derniers bâtiments. Sur téléphone, il est descendu pour ne dépasser que sur l'eau, sous la rue. */
    const grand = () => (W < 700 ? H * 0.5 : Math.min(H * 0.82, 760)), place = () => (opt.degage ? 0 : grand() * (W < 700 ? 0.42 : 0.62));
    const min = () => 0, max = () => Math.max(0, tours.fin * FS - W + place()), borne = () => { etat.cam = Math.max(min(), Math.min(max(), etat.cam)); };
    const lier = (u, i, t) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(u, i); };
    const vers = (f, g) => { gl.bindFramebuffer(gl.FRAMEBUFFER, f ? f.f : null); gl.viewport(0, 0, f ? f.w : canvas.width, f ? f.h : canvas.height); gl.useProgram(g.p); };
    function dessine(t, d = 0) {
      if (!W) return; if (bouge || !d) allume(d); const pr = etat.progres, vie = etat.vie ?? pr, E = 0.5 - 0.43 * Math.pow(pr, 1.35), N = 1 - Math.min(1, pr / 0.85) ** 1.35; /* La nuit tombe lentement : à 20 % de bonnes réponses, il fait encore nuit. */ vers(c0, S); const u = S.U; gl.uniform1f(u.T, t); gl.uniform1f(u.W, W); gl.uniform1f(u.H, HL); gl.uniform1f(u.E, E); gl.uniform1f(u.N, N); gl.uniform1f(u.L, Math.pow(vie, 1.35)); lier(u.tL, 4, tL); gl.uniform1f(u.CAM, etat.cam); gl.uniform1f(u.FS, FS); gl.uniform3f(u.SEL, ...etat.sel); lier(u.tA, 0, T.A); lier(u.tE, 1, T.E); lier(u.tM, 2, T.M); lier(u.tF, 3, T.F); gl.drawArrays(gl.TRIANGLES, 0, 3);
      const flou = (d, s, x, y, k) => { vers(d, B); lier(B.U.t, 0, s.t); gl.uniform2f(B.U.D, x / d.w, y / d.h); gl.uniform1f(B.U.K, k); gl.drawArrays(gl.TRIANGLES, 0, 3); }; flou(b1, c0, 1, 0, 1); flou(b2, b1, 0, 1, 0); flou(b3, b2, 1.1, 0, 0); flou(b4, b3, 0, 1.1, 0);
      vers(null, Z); const z = Z.U; gl.uniform2f(z.R, W, H); gl.uniform1f(z.T, t); gl.uniform1f(z.WL, HL); gl.uniform1f(z.E, E); gl.uniform1f(z.N, N); lier(z.tS, 0, c0.t); lier(z.tB, 1, b2.t); lier(z.tC, 2, b4.t); lier(z.tP, 3, T.P); const m = W < 700, k = grand(); /* opt.degage : sans le grand palmier du premier plan. */ if (opt.degage) gl.uniform4f(z.P1, -9999, 0, 1, 1); else gl.uniform4f(z.P1, m ? W - k * 0.5 : W - k * 0.6, -k * (m ? 0.42 : 0.1), k, k);  gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    const api = { finesse: 1, etat, tours, niveaux(t) { but = t; bouge = true; }, taille, dessine, min, max, borne, FS: 1, HL: 1, FW, calme, canvas };
    return api;
  }
  return { monter, quartiers, FW, FH, SOL };
})();
