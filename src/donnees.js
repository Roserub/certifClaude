/* Les données lourdes (leçons, examens, cartes, glossaire, sons) ne sont pas dans la page : elles arrivent à la demande, en fichiers donnees/<nom>.js.
   Des .js, et non des .json : ils se chargent aussi quand la page est ouverte par un double-clic. Leur adresse porte leur empreinte (meta « donnees »), pour que sw.js les garde sans les confondre.
   CC.charge(noms…) les attend ; CC.sur(fn) reçoit chaque paquet, y compris ceux déjà là. */
globalThis.CC = (() => {
  const recu = globalThis.CC?.recu || new Map(), attente = {}, ecoute = [];
  const V = Object.fromEntries((document.querySelector('meta[name=donnees]')?.content || '').split(' ').filter(Boolean).map((x) => x.split(':')));
  const donne = (n, x) => { recu.set(n, x); for (const f of ecoute) f(n, x); };
  const un = (n) => (recu.has(n) ? null : (attente[n] ??= new Promise((ok, ko) => {
    const s = document.createElement('script'), fin = () => { s.remove(); delete attente[n]; if (recu.has(n)) ok(); else ko(new Error(`Données introuvables : ${n}`)); };
    s.src = `donnees/${n}.js?v=${V[n]}`; s.onload = s.onerror = fin; document.head.append(s);
  })));
  return { recu, donne, a: (n) => recu.has(n), charge: (...noms) => Promise.all(noms.map(un)), sur: (f) => { ecoute.push(f); for (const [n, x] of recu) f(n, x); }, noms: () => Object.keys(V) };
})();
