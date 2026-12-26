/* Progression commune à plusieurs appareils. Chargé seulement sur un appareil relié (code dans « s-sync ») et sur la page /progression/.
   Tout ce que les pages gardent dans le navigateur est chiffré ici, puis déposé chez Firestore sous un identifiant tiré du code. Le serveur ne voit ni le code ni le contenu.
   Une page garde ses réponses en mémoire : ce qui arrive d'un autre appareil n'est donc écrit qu'au chargement suivant, avant les scripts de la page (voir « theme » dans build.mjs). */
(() => {
if (window.SYNCHRO) return;
const PROJET = 'PROJET_FIREBASE', MAX = 900000; // octets chiffrés, limite reprise dans outils/synchro.rules
const BASE = `https://firestore.googleapis.com/v1/projects/${PROJET}/databases/(default)/documents/progression/`;
const lire = k => { try { return localStorage.getItem(k); } catch { return null; } }, json = (t, d) => { try { return JSON.parse(t) ?? d; } catch { return d; } };
const LOCAL = k => k === 's-theme' || k.startsWith('s-sync');
const photo = () => { const o = {}; for (const k of Object.keys(localStorage).sort()) if (!LOCAL(k)) o[k] = localStorage.getItem(k); return o; };
const egal = (a, b) => a === b || JSON.stringify(a) === JSON.stringify(b);

/* ---------- fusion : b, dernier état commun ; l, cet appareil ; d, l'autre. Un seul des deux a changé : son état gagne, suppression comprise ---------- */
const objet = x => x && typeof x === 'object' && !Array.isArray(x);
const textes = (l, d) => l.includes(d) ? l : d.includes(l) ? d : l + '\n\n[Écrit sur un autre appareil]\n' + d;
const fusion = (b, l, d, cle = '') => {
  if (egal(l, d) || egal(d, b)) return l; if (egal(l, b)) return d;
  if (l === undefined) return d; if (d === undefined) return l;
  if (objet(l) && objet(d)) {
    // une séance de jeu ou une reprise de lecture ne se mélange pas : la plus récente reste entière
    if (cle === 'run' || cle === 's-prog/' && (l.d || d.d)) { const r = (d.d || d.t1 || d.t0 || 0) > (l.d || l.t1 || l.t0 || 0) ? d : l; return cle === 'run' ? r : { ...r, f: Math.max(l.f || 0, d.f || 0) }; }
    const o = {}; b = objet(b) ? b : {}; for (const k of new Set([...Object.keys(l), ...Object.keys(d)])) { const v = fusion(b[k], l[k], d[k], cle === 's-prog' ? 's-prog/' : k); if (v !== undefined) o[k] = v; } return o;
  }
  if (Array.isArray(l) && Array.isArray(d)) return d.length > l.length || d.length === l.length && +d.at(-1) > +l.at(-1) ? d : l;
  if (typeof l === 'number' && typeof d === 'number') return Math.max(l, d);
  if (typeof l === 'boolean' && typeof d === 'boolean') return true;
  if (typeof l === 'string' && typeof d === 'string' && /\s/.test(l + d)) return textes(l, d);
  return l === null ? d : l;
};
// une réponse écrite est gardée telle quelle : « 12 » y est un texte, pas un nombre
const valeur = (k, b, l, d) => {
  if (l === d || d === b) return l; if (l === b) return d; if (l === undefined) return d; if (d === undefined) return l;
  if (/^micro-syl-q/.test(k)) return textes(l, d);
  const L = json(l), D = json(d); if (L === undefined || D === undefined) return /\s/.test(l + d) ? textes(l, d) : l;
  const v = fusion(b === undefined ? undefined : json(b), L, D, k); return egal(v, L) ? l : egal(v, D) ? d : JSON.stringify(v);
};
const fusionner = (b, l, d) => { const o = {}; for (const k of [...new Set([...Object.keys(l), ...Object.keys(d)])].sort()) { const v = valeur(k, b[k], l[k], d[k]); if (v !== undefined) o[k] = v; } return o; };

/* ---------- mémoire du navigateur ---------- */
const commun = () => json(lire('s-sync-base'), { d: {} });
const poser = d => { for (const k of Object.keys(photo())) if (!(k in d)) localStorage.removeItem(k); for (const k in d) if (localStorage.getItem(k) !== d[k]) localStorage.setItem(k, d[k]); };
const appliquer = () => {
  const a = json(lire('s-sync-attente')); if (!a) return;
  const avant = photo();
  try { poser(fusionner(commun().d, avant, a.d)); localStorage.setItem('s-sync-base', JSON.stringify(a)); localStorage.setItem('s-sync-n', +(lire('s-sync-n') || 0) + 1); localStorage.removeItem('s-sync-attente'); sessionStorage.removeItem('s-sync-r'); }
  catch { try { localStorage.removeItem('s-sync-attente'); poser(avant); } catch {} } // mémoire pleine : on revient à l'état d'avant
};
if (!document.body) appliquer(); // seulement avant les scripts de la page
const N = lire('s-sync-n');

/* ---------- code et chiffrement ---------- */
const ABC = '0123456789ABCDEFGHJKMNPQRSTVWXYZ'; // sans I, L, O ni U, faciles à confondre
const nouveau = () => [...crypto.getRandomValues(new Uint8Array(20))].map(x => ABC[x % 32]).join('');
const propre = t => { const c = t.toUpperCase().replace(/[\s\-–—]/g, '').replace(/O/g, '0').replace(/[IL]/g, '1'); return c.length === 20 && [...c].every(x => ABC.includes(x)) ? c : ''; };
const montrer = c => c.match(/.{4}/g).join('-');
let cles = null;
const cle = async c => {
  if (cles?.c === c) return cles;
  const m = await crypto.subtle.importKey('raw', new TextEncoder().encode(c), 'HKDF', false, ['deriveBits', 'deriveKey']), h = info => ({ name: 'HKDF', hash: 'SHA-256', salt: new TextEncoder().encode('syntheses-bac1'), info: new TextEncoder().encode(info) });
  const id = [...new Uint8Array(await crypto.subtle.deriveBits(h('id'), m, 256))].map(x => x.toString(16).padStart(2, '0')).join('');
  return cles = { c, id, k: await crypto.subtle.deriveKey(h('contenu'), m, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']) };
};
const passer = async (o, flux) => new Uint8Array(await new Response(new Blob([o]).stream().pipeThrough(flux)).arrayBuffer());
const fermer = async (d, k) => {
  let o = new TextEncoder().encode(JSON.stringify(d)), z = 0; if (window.CompressionStream) { o = await passer(o, new CompressionStream('gzip')); z = 1; }
  const iv = crypto.getRandomValues(new Uint8Array(12)), x = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, k, o)), t = new Uint8Array(13 + x.length); t[0] = z; t.set(iv, 1); t.set(x, 13);
  if (t.length > MAX) throw new Error('plein'); let s = ''; for (let i = 0; i < t.length; i += 8192) s += String.fromCharCode(...t.subarray(i, i + 8192)); return btoa(s);
};
const ouvrir = async (s, k) => {
  const t = Uint8Array.from(atob(s), c => c.charCodeAt(0)); let o = new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: t.slice(1, 13) }, k, t.slice(13)));
  if (t[0]) o = await passer(o, new DecompressionStream('gzip')); return JSON.parse(new TextDecoder().decode(o));
};

/* ---------- serveur ---------- */
const demander = async (u, o) => { const r = await fetch(BASE + u, { cache: 'no-store', ...o }); return { s: r.status, j: await r.json().catch(() => ({})) }; };
const prendre = async c => { const { id, k } = await cle(c), r = await demander(id); if (r.s === 404) return null; if (r.s !== 200) throw new Error('serveur ' + r.s); return { maj: r.j.updateTime, d: await ouvrir(r.j.fields.d.bytesValue, k) }; };
// n'écrit que si personne n'a écrit depuis « maj » ; sinon rend null, et il faut relire
const deposer = async (c, d, maj) => {
  const { id, k } = await cle(c), r = await demander(id + '?currentDocument.' + (maj ? 'updateTime=' + encodeURIComponent(maj) : 'exists=false'), { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ fields: { d: { bytesValue: await fermer(d, k) } } }) });
  if (r.s === 200) return r.j.updateTime; if ([400, 404, 409].includes(r.s)) return null; throw new Error('serveur ' + r.s);
};

/* ---------- synchronisation ---------- */
const code = () => json(lire('s-sync'), {}).code || '';
const oublier = () => { for (const k of ['s-sync', 's-sync-base', 's-sync-attente', 's-sync-n', 's-sync-etat']) localStorage.removeItem(k); };
let touche = false; for (const t of ['pointerdown', 'keydown', 'input']) addEventListener(t, () => { touche = true; }, { capture: true, passive: true });
const dire = etat => { try { localStorage.setItem('s-sync-etat', JSON.stringify({ etat, t: Date.now() })); } catch {} dispatchEvent(new Event('synchro')); };
const avertir = (texte, bouton) => {
  if (document.querySelector('.synchro-avis')) return; const p = document.createElement('div'); p.className = 'synchro-avis'; p.setAttribute('role', 'status'); const s = document.createElement('span'); s.textContent = texte; p.append(s);
  const b = document.createElement('button'); b.type = 'button'; b.className = 'btn'; b.textContent = bouton || 'Fermer'; b.onclick = () => bouton ? location.reload() : p.remove(); p.append(b); document.body.append(p);
};
// si l'écriture a échoué au chargement précédent, la page avertit au lieu de tourner en boucle
const recharger = () => {
  let rate = true; try { rate = !!sessionStorage.getItem('s-sync-r'); if (!touche && !rate) sessionStorage.setItem('s-sync-r', 1); } catch {}
  if (touche || rate) avertir('Ta progression a changé sur un autre appareil.', 'Actualiser'); else location.reload();
};
let envoye = '';
const tour = async lireDabord => {
  const c = code(); if (!c) return;
  let b = commun(), l = photo(), r = null; const attente = json(lire('s-sync-attente'));
  if (attente) r = attente; // déjà reçu, pas encore appliqué
  if (lireDabord || !b.maj) { const x = await prendre(c); if (!x && b.maj) { oublier(); dire('supprime'); avertir('La copie en ligne de ta progression a été supprimée. Celle de cet appareil est intacte.'); return; } if (!x) throw new Error('absent'); r = x; }
  for (let essai = 0; essai < 4; essai++) {
    const d = r || b; l = photo(); const m = fusionner(b.d, l, d.d);
    let maj = d.maj;
    if (!egal(m, d.d)) { maj = await deposer(c, m, d.maj); if (!maj) { r = await prendre(c); if (!r) { b = { d: {} }; return tour(true); } continue; } }
    if (code() !== c) return; // appareil dissocié pendant l'envoi
    const nouvel = { maj, d: m };
    if (egal(m, l)) { localStorage.setItem('s-sync-base', JSON.stringify(nouvel)); localStorage.removeItem('s-sync-attente'); }
    else { localStorage.setItem('s-sync-attente', JSON.stringify(nouvel)); recharger(); }
    envoye = JSON.stringify(l); return dire('ok');
  }
};
let encours = false;
const synchroniser = async (lireDabord = false) => {
  if (!code() || encours) return; encours = true;
  try { const f = () => tour(lireDabord); await (navigator.locks ? navigator.locks.request('s-sync', f) : f()); }
  catch (e) { dire(e.message === 'plein' ? 'plein' : e.name === 'QuotaExceededError' ? 'memoire' : navigator.onLine ? 'erreur' : 'attente'); }
  finally { encours = false; }
};
const change = () => code() && JSON.stringify(photo()) !== envoye;
// vingt secondes entre deux envois : le quota gratuit de Firestore est de 20 000 écritures par jour, tous visiteurs confondus
setInterval(() => { if (!document.hidden && change()) synchroniser(); }, 20000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) synchroniser(true); else if (change()) synchroniser(); });
addEventListener('online', () => synchroniser(true));
addEventListener('pageshow', e => { if (e.persisted && lire('s-sync-n') !== N) location.reload(); }); // page ressortie telle quelle par le bouton Retour
addEventListener('storage', e => { if (e.key === 's-sync-n' && e.newValue) recharger(); }); // un autre onglet a reçu la suite
const demarrer = () => synchroniser(true); if (document.readyState === 'complete') demarrer(); else addEventListener('load', demarrer);

window.SYNCHRO = {
  code: () => { const c = code(); return c && montrer(c); }, propre, montrer, etat: () => json(lire('s-sync-etat')), synchroniser: () => synchroniser(true), fusionner,
  creer: async () => { const c = nouveau(), d = photo(), maj = await deposer(c, d, ''); if (!maj) throw new Error('refus'); localStorage.setItem('s-sync-base', JSON.stringify({ maj, d })); localStorage.setItem('s-sync', JSON.stringify({ code: c })); dire('ok'); },
  relier: async c => { const r = await prendre(c); if (!r) return false; oublier(); localStorage.setItem('s-sync-attente', JSON.stringify(r)); localStorage.setItem('s-sync', JSON.stringify({ code: c })); dire('ok'); return true; },
  dissocier: async effacer => { if (effacer) { const r = await demander((await cle(code())).id, { method: 'DELETE' }); if (r.s !== 200 && r.s !== 404) throw new Error('serveur ' + r.s); } oublier(); },
};
})();
