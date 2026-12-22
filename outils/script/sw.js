/* Lecture sans connexion de l'application installée (Dock du Mac, écran d'accueil). site.js n'enregistre ce script que là : un visiteur ordinaire ne télécharge rien de plus.
   En ligne, le réseau répond toujours en premier. La copie sert sans connexion, ou quand le réseau met plus de quatre secondes à répondre.
   Pour tout arrêter : publier à la place un fichier qui contient seulement registration.unregister(). */
const FICHIERS = {}; // adresse : empreinte, liste écrite par outils/site/horsligne.py à chaque publication
const cle = u => u + '?' + FICHIERS[u]; // une clé par contenu : seuls les fichiers modifiés sont retéléchargés
const copies = () => caches.open('syntheses');

addEventListener('install', e => e.waitUntil((async () => {
  const c = await copies();
  // le navigateur vérifie chaque empreinte : la copie ne mélange jamais deux versions du site
  const R = await Promise.allSettled(Object.keys(FICHIERS).map(async u => {
    if (await c.match(cle(u))) return;
    const r = await fetch(u, { cache: 'no-cache', integrity: FICHIERS[u] });
    await c.delete(cle(u)); // Safari ignore, sans erreur, l'écriture d'une entrée connue mais illisible
    await c.put(cle(u), r);
  }));
  // un seul échec : copie non déclarée prête, et la page suivante ne redemande que ce qui manque
  const rate = R.find(r => r.status === 'rejected'); if (rate) throw rate.reason;
  await skipWaiting();
})()));

addEventListener('activate', e => e.waitUntil((async () => {
  const c = await copies(), garde = new Set(Object.keys(FICHIERS).map(u => new URL(cle(u), location).href));
  for (const q of await c.keys()) if (!garde.has(q.url)) await c.delete(q);
  await clients.claim();
})()));

let lent = 0; // réseau trop lent : pendant trente secondes, la copie répond tout de suite
addEventListener('fetch', e => {
  const q = e.request, { origin, pathname: u } = new URL(q.url);
  if (q.method !== 'GET' || origin !== location.origin || !(u in FICHIERS) || q.headers.has('range')) return;
  e.respondWith((async () => {
    const reseau = fetch(q), presse = Date.now() < lent;
    const r = await Promise.race([reseau, new Promise(f => setTimeout(f, presse ? 0 : 4000))]).catch(() => null);
    if (r?.ok) return r;
    if (r === undefined && !presse) lent = Date.now() + 30000;
    return await (await copies()).match(cle(u)) || r || reseau;
  })());
});
