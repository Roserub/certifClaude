/* L'animation de lancement, au démarrage de l'application installée sur un téléphone : un client verse la raclette, la caméra recule sur une ville
   éteinte où seule la fenêtre brille, les néons de l'enseigne s'allument pendant ce recul, les bâtiments se rallument en douceur, le titre, puis l'accueil.
   Ce script est au tout début de la page, avant le reste : il pose un canvas opaque par-dessus tout. Une seule image complète est redessinée à chaque
   pas, sans calque confié au navigateur : agrandis, ils saccadaient sur téléphone. Les dessins (src/lancement/) arrivent dans donnees/lancement.js.
   LANCEMENT(fn) : app.js lui confie le premier affichage. Sans animation, il a lieu tout de suite ; sinon, quand la ville est rallumée : la construire
   bloque la page un instant, et là rien ne bouge plus.
   Pour la revoir dans un navigateur : ajouter ?lancement à l'adresse. */
globalThis.LANCEMENT = (() => {
'use strict';
const essai=/[?&]lancement\b/.test(location.search), direct=fn=>fn();
const veut=()=>{
  if(matchMedia('(prefers-reduced-motion:reduce)').matches||!/^(#\/?)?$/.test(location.hash)||innerWidth>innerHeight*.8)return false;
  if(essai)return true;
  if(!(matchMedia('(display-mode:standalone)').matches||navigator.standalone===true)||!matchMedia('(pointer:coarse)').matches)return false;
  /* Une fois par ouverture de l'application : ni après une mise à jour, ni en revenant d'une leçon. */
  try{if(sessionStorage.getItem('lancement'))return false;sessionStorage.setItem('lancement','1');return true}catch{return false}
};
if(!veut())return direct;

const borne=v=>v<0?0:v>1?1:v, entre=(t,debut,duree)=>borne((t-debut)/duree);
const doux=x=>x*x*(3-2*x), ample=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2, sort=x=>1-Math.pow(1-x,3), chute=x=>x*x;
const mix=(a,b,x)=>a+(b-a)*x;
/* Repères en millisecondes. cam, enseigne, titre : [début, durée]. ville : [premier bâtiment, écart entre deux, durée d'un]. PATIENCE : la page est prête mais les dessins n'arrivent pas, on s'en passe. */
const V={fin:3050,total:3650,cam:[1080,950],enseigne:[1350,500],ville:[2000,130,420],titre:[2420,450]}, NUIT=260, PATIENCE=1500;

const toile=document.createElement('canvas');toile.setAttribute('aria-hidden','true');
toile.style.cssText='position:fixed;inset:0;width:100%;height:100%;z-index:1000;background:#0c0718;touch-action:none';document.body.prepend(toile);

/* Le titre est préparé une fois pour toutes. */
function titre(){
  const c=document.createElement('canvas');c.width=1170;c.height=390;const g=c.getContext('2d');g.scale(3,3);g.textAlign='center';
  const ecrit=(t,y,s,f,o)=>{g.font=`800 ${s}px "Mona Sans Variable",system-ui,sans-serif`;if('fontStretch'in g)g.fontStretch='expanded';g.fillStyle=f;g.shadowColor=o;g.shadowBlur=66;g.fillText(t,195,y);g.shadowBlur=0;g.fillText(t,195,y)};
  ecrit('Claude City',60,50,'#fff0e2','#ff5fa2aa');ecrit('Certified',95,25,'#ffd27a','#ffb02e99');return c;
}
async function charge(){
  /* donnees.js n'est pas encore là : il reprendra ce qui est reçu ici. */
  const CC=globalThis.CC??={recu:new Map(),donne(n,x){this.recu.set(n,x)}}, v=document.querySelector('meta[name=donnees]').content.match(/(?:^| )lancement:(\w+)/)?.[1];
  await new Promise((ok,ko)=>{const s=document.createElement('script');s.src=`donnees/lancement.js?v=${v}`;s.onload=()=>{s.remove();ok()};s.onerror=ko;document.head.append(s)});
  const I={},une=(n,src)=>{const i=new Image;i.src=src;return i.decode().then(()=>{I[n]=i})};
  const pol=(r,a)=>(120+r*Math.sin(a*Math.PI/4)).toFixed(1)+' '+(120-r*Math.cos(a*Math.PI/4)).toFixed(1);
  const disque=`<svg xmlns="http://www.w3.org/2000/svg" width="720" height="720" viewBox="0 0 240 240"><g fill="none"><circle cx="120" cy="120" r="115" stroke="#4be3df" stroke-width="9" opacity=".25"/><circle cx="120" cy="120" r="115" stroke="#4be3df" stroke-width="3.5"/><circle cx="120" cy="120" r="80" stroke="#ef86f6" stroke-width="3.5"/><path d="${[0,1,2,3].map(a=>`M${pol(80,a)}L${pol(80,a+4)}`).join('')}" stroke="#7f6bd0" stroke-width="2"/></g>${[0,1,2,3,4,5,6,7].map(a=>{const[x,y]=pol(98,a).split(' ');return`<circle cx="${x}" cy="${y}" r="5.5" fill="${['#8aeaf6','#f3a368','#f4ef72','#ef86f6'][a%4]}"/>`}).join('')}</svg>`;
  await Promise.all([...Object.entries(CC.recu.get('lancement')).map(([n,x])=>une(n,x)),une('disque','data:image/svg+xml,'+encodeURIComponent(disque)),document.fonts.load('800 50px "Mona Sans Variable"').catch(()=>{})]);
  I.titre=titre();return I;
}

const FENETRE=new Path2D('M232.4 445.5V355.9A67.55 67.55 0 0 1 367.5 355.9V445.5Z');
const P=s=>new Path2D(s);
const COULEE=P('M264 258C262 300 264 330 260 362H290C286 330 286 300 286 262Z'),POELE=P('M222 206H312L304 236Q302 242 294 242H238Q230 242 228 236Z'),FONDU=P('M224 208C232 192 246 198 262 194S300 194 311 208Z'),
NAPPE=P('M-38 366C-40 346 -18 346 0 346S42 348 42 368C58 374 64 386 62 400A8 8 0 0 1 46 400C46 392 40 388 34 392V402A9 9 0 0 1 16 402V396C8 388 -2 390 -6 396V405A9 9 0 0 1 -24 405V392C-32 386 -42 390 -43 398A8 8 0 0 1 -59 398C-60 382 -54 372 -38 366Z'),
ETOILE=P('M400 212L403.5 221H413L405.5 227L408 236L400 230.5L392 236L394.5 227L387 221H396.5Z');

/* Une image complète, dans un décor de 390 de large. t : millisecondes ; nuit : 0 à 1, le noir de la fin ; cadre : ce que l'écran montre du décor. */
function dessine(g,I,t,nuit,cadre){
  const trait=(c,l,f)=>{g.strokeStyle=c;g.lineWidth=l;g.lineCap='round';g.beginPath();f();g.stroke()};
  const plein=(c,f)=>{g.fillStyle=c;g.beginPath();f();g.fill()};
  const couche=(n,a=1)=>{if(a>0){g.globalAlpha=a;g.drawImage(I[n],-105,230,580,470);g.globalAlpha=1}};
  const jaune=(y1,y2)=>{const d=g.createLinearGradient(0,y1,0,y2);d.addColorStop(0,'#fff0ae');d.addColorStop(.45,'#ffd35c');d.addColorStop(1,'#ffb52e');return d};
  const ville=V.ville,feu=i=>doux(entre(t,ville[0]+i*ville[1],ville[2])),tout=doux(entre(t,ville[0],ville[1]*5+ville[2]));
  /* caméra */
  const r=ample(entre(t,V.cam[0],V.cam[1]));const lent=mix(3.5,3.36,entre(t,0,V.cam[0])),s=Math.exp(mix(Math.log(lent),0,r)),ty=mix(-230,0,r);
  g.save();g.translate(195,608+ty);g.scale(s,s);g.translate(-195,-608);
  /* ciel, puis voile de nuit qui s'efface quand la ville se rallume */
  const ciel=g.createLinearGradient(0,-130,0,700);ciel.addColorStop(.24,'#170934');ciel.addColorStop(.52,'#4d1b78');ciel.addColorStop(.8,'#b5398c');ciel.addColorStop(1,'#ff9468');
  g.fillStyle=ciel;g.fillRect(-400,-400,1190,1102);g.globalAlpha=.86*(1-tout);g.fillStyle='#0e0620';g.fillRect(-400,-400,1190,1102);g.globalAlpha=1;
  couche('eteint');couche('loin',feu(3));
  /* grande roue : socle, pieds, disque qui tourne */
  const ar=feu(4);if(ar>0){g.globalAlpha=ar;g.save();g.beginPath();g.rect(-105,568,580,132);g.clip();g.drawImage(I.roue,-105,230,580,470);g.restore();g.save();g.translate(-50,230);g.scale(.918,.918);
    trait('#b492ff',8,()=>{g.moveTo(400,225);g.lineTo(335,389);g.moveTo(400,225);g.lineTo(465,389)});g.save();g.translate(400,225);g.rotate(-.9*(1-sort(entre(t,0,V.total))));g.drawImage(I.disque,-120,-120,240,240);g.restore();g.fillStyle='#ffe27a';g.fill(ETOILE);g.restore();g.globalAlpha=1}
  const ab=feu(5);if(ab>0){g.save();g.beginPath();g.rect(-105,230,580,221);g.clip();couche('ballons',ab);g.restore()}
  couche('examens',feu(2));couche('grue',feu(1));couche('hotelvide',feu(0));
  /* lueur de la fenêtre sur la façade */
  if(tout<1){g.globalAlpha=1-tout;const h=g.createRadialGradient(195,596,60,195,596,212);h.addColorStop(0,'#ffb45ccc');h.addColorStop(.35,'#ff9d5e55');h.addColorStop(1,'#ff7f9d00');g.fillStyle=h;g.fillRect(-25,377,440,322);g.globalAlpha=1}
  /* la fenêtre, toujours éclairée, et la table */
  g.save();g.translate(-105,230);g.clip(FENETRE);g.drawImage(I.hotelvide,0,0,580,470);g.restore();
  g.save();g.translate(-50,230);g.scale(.918,.918);g.translate(62,104.4);g.scale(.8,.8);g.translate(164,308.5);g.scale(.3594,.3594);g.translate(-26,-36);g.scale(1.1,1.1);
  const v=t,ell=(x,y,a,b)=>()=>g.ellipse(x,y,a,b,0,0,7);
  plein('#cdb8ea',ell(300,413,88,11));plein('#fff6ee',ell(300,408,88,11));
  for(const[a,b,c,d]of[[-34,392,25,18],[34,392,25,18],[0,386,27,20],[-17,370,23,17],[19,371,22,16]]){plein('#e0a04c',ell(300+a,b,c,d));g.strokeStyle='#a8652a';g.lineWidth=3;g.stroke();plein('#f6cb84',ell(293+a,b-6,c*.35,d*.25))}
  const n=sort(entre(v,680,560));if(n>0){g.save();g.translate(300,350);g.scale(mix(.2,1,n),mix(.05,1,n));g.translate(0,-350);g.fillStyle=jaune(346,410);g.fill(NAPPE);trait('#fffbe6',6,()=>{g.moveTo(-24,360);g.quadraticCurveTo(-4,352,20,357)});g.restore()}
  const k=chute(entre(v,440,260));if(k>0){g.save();g.translate(27,262);g.scale(1,k);g.translate(0,-262);g.fillStyle=jaune(258,362);g.fill(COULEE);trait('#fffbe6',5,()=>{g.moveTo(271,268);g.lineTo(271,350)});g.restore()}
  trait('#2a1038',30,()=>{g.moveTo(132,340);g.lineTo(176,236)});
  g.save();g.translate(180,228);g.rotate(mix(-4,24,ample(entre(v,180,420)))*Math.PI/180);g.translate(-180,-228);g.fillStyle='#ff5fa2';g.fillRect(168,219,62,15);g.fillStyle='#3b2370';g.fill(POELE);g.strokeStyle='#9a7be8';g.lineWidth=4;g.lineJoin='round';g.stroke(POELE);g.fillStyle=jaune(192,208);g.fill(FONDU);g.restore();
  plein('#2a1038',ell(180,228,17,17));
  const f=entre(t,950,350);if(f>0){const o=Math.sin(t/260)*4;g.globalAlpha=.75*f;for(const d of[-26,0,26])trait('#fff',6,()=>{g.moveTo(300+d,336-o);g.bezierCurveTo(290+d,322-o,310+d,314-o,300+d,298-o)});g.globalAlpha=1}
  g.restore();
  couche('enseigne-eteinte');couche('enseigne',doux(entre(t,V.enseigne[0],V.enseigne[1]))); /* là dès le début, néons éteints : le regard reste sur la raclette */
  /* quai et reflets */
  const q=g.createLinearGradient(0,699,0,889);q.addColorStop(0,'#3d1a68');q.addColorStop(1,'#1a0b36');g.fillStyle=q;g.fillRect(-400,699,1190,900);g.fillStyle='#e98bb6';g.fillRect(-400,699,1190,4);
  if(tout<1){g.save();g.globalAlpha=1-tout;g.beginPath();g.rect(-40,703,470,300);g.clip();g.translate(195,703);g.scale(.8,1);const l=g.createRadialGradient(0,0,0,0,0,115);l.addColorStop(0,'#ffc06a99');l.addColorStop(1,'#ffc06a00');g.fillStyle=l;g.fillRect(-120,0,240,120);g.restore()}
  if(tout>0){g.globalAlpha=tout;g.drawImage(I.reflet,-105,703,580,140);g.globalAlpha=1}
  g.restore();
  const a=sort(entre(t,V.titre[0],V.titre[1]));if(a>0){g.globalAlpha=a;g.drawImage(I.titre,0,77+18*(1-a),390,130);g.globalAlpha=1}
  const voile=a=>{if(a>0){g.globalAlpha=a;g.fillStyle='#0c0718';g.fillRect(cadre.x-1,cadre.y-1,cadre.l+2,cadre.h+2);g.globalAlpha=1}};
  voile(1-entre(t,0,220));voile(nuit);
}

const enlever=()=>toile.remove();
function joue(I,fn){
  const g=toile.getContext('2d',{alpha:false}),cadre={};let k;
  /* Le décor tient en largeur ; sur un écran court, il rapetisse pour garder le titre et le quai. */
  const taille=()=>{const W=innerWidth,H=innerHeight,e=Math.min(W/390,H/700),f=Math.min(Math.max(devicePixelRatio||1,1.5),2);k=e*f;toile.width=Math.round(W*f);toile.height=Math.round(H*f);cadre.l=W/e;cadre.h=H/e;cadre.x=(390-cadre.l)/2;cadre.y=(844-cadre.h)*(cadre.h<844?.42:.5)};
  const montre=(t,nuit)=>{g.setTransform(k,0,0,k,-cadre.x*k,-cadre.y*k);dessine(g,I,t,nuit,cadre)};
  taille();addEventListener('resize',taille);montre(V.total*.5,0);montre(0,0);
  let t=0,av=0,debut=0,nuit=0,affiche=false,passe=false,limite=0,fini=false;
  const montrer=()=>{if(!affiche){affiche=true;limite=performance.now()+4000;fn()}};
  const passer=()=>{passe=true};toile.addEventListener('pointerdown',passer);addEventListener('keydown',passer);
  const fin=()=>{
    if(fini)return;fini=true;removeEventListener('resize',taille);removeEventListener('keydown',passer);montrer();
    toile.style.pointerEvents='none';const a=toile.animate([{opacity:1},{opacity:0}],{duration:300,easing:'ease-out',fill:'forwards'});a.onfinish=enlever;setTimeout(enlever,900);
  };
  /* Le temps avance d'au plus 34 ms par image : un téléphone lent ralentit, il ne saute pas ; au bout de sept secondes, on passe. */
  const pas=m=>{
    try{
      const ecart=av?m-av:0,d=Math.min(ecart,34);av=m;t+=d;debut||=m;if(!affiche&&m-debut>7000)passe=true;
      /* Un appui passe l'animation : la nuit tombe d'abord, l'accueil se prépare dessous. */
      const ville=affiche&&(globalThis.RUE?.batie()??true);
      if(nuit||passe||ville||(affiche&&m>limite))nuit=Math.min(1,nuit+(Math.min(ecart,80)||1)/NUIT);
      montre(t,doux(nuit));
      if(nuit>=1){montrer();return requestAnimationFrame(()=>requestAnimationFrame(fin))}
      /* L'image est à l'écran avant que la page ne se bloque. */
      if(t>=V.fin&&!affiche&&!passe){return setTimeout(()=>{try{montrer()}finally{av=0;requestAnimationFrame(pas)}},0)}
      requestAnimationFrame(pas);
    }catch(x){console.warn('Animation de lancement interrompue :',x);fin()}
  };
  requestAnimationFrame(pas);
}
const pret=charge();pret.catch(()=>{});
return fn=>{Promise.race([pret,new Promise((_,ko)=>setTimeout(ko,PATIENCE,new Error('dessins trop longs à venir')))]).then(I=>joue(I,fn)).catch(x=>{console.warn('Pas d’animation de lancement :',x?.message||x);enlever();fn()})};
})();
