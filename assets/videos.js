/* Vidéos : un seul lecteur, la liste reste visible. Les fichiers présents sont recensés dans /videos/fichiers.json. */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const { L, O, M } = JSON.parse($('#liste').textContent), PAR = Object.fromEntries(L.map((v, i) => [v.id, i]));
const H = document.documentElement, B = document.body, ecran = $('#ecran'), vd = $('#vd'), cadre = $('.cadre'), lire = $('.lire'), abs = $('.manque'), suite = $('#suite'), poste = $('.poste'), marche = $('.marche'), pos = $('#pos'), vol = $('#vol'), son = $('.son');
const lis = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } }, ecris = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const large = matchMedia('(min-width:68rem)'), paysage = matchMedia('(min-width:68rem),(orientation:landscape),(hover:hover) and (pointer:fine)'), NB = '\u00a0';
const lien = v => $('[data-v="' + v.id + '"]'), sansAccent = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[’']/g, ' ');
let F = null, cur = -1, ouvert = false, vus = lis('s-vus', {});
// droit et anglais existent en deux formats : vertical pour un téléphone tenu droit, paysage (« -pc ») partout ailleurs, même dans une fenêtre d'ordinateur étroite
const nom = v => v.f + (v.w && paysage.matches ? '-pc' : '');
const chemin = v => F ? F[nom(v)] || F[v.f] : v.k + '/' + nom(v) + '.mp4';
const habiller = () => { const v = L[cur], n = nom(v); ecran.dataset.format = v.k === 'micro' || n !== v.f ? 'h' : 'v'; vd.poster = '/videos/affiches/' + n + '.webp'; };
const duree = s => s ? Math.floor(s / 60) + NB + 'min' + NB + String(Math.round(s % 60)).padStart(2, '0') : '';
const peindre = () => { for (const v of L) { const a = lien(v); a.classList.toggle('vue', !!vus[v.id]?.v); const non = F && !F[v.f]; a.classList.toggle('absente', !!non); } };

/* ---------- onglets ---------- */
const O_ = $$('.programme [role=tab]');
const onglet = k => O_.forEach(t => { const on = t.id === 'o-' + k; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; $('#' + t.getAttribute('aria-controls')).hidden = !on; });
O_.forEach((t, i) => {
  t.addEventListener('click', () => { onglet(t.id.slice(2)); if (vd.paused) history.replaceState(history.state, '', '#' + t.id.slice(2)); if (large.matches && vd.paused) choisir(L.findIndex(v => v.k === t.id.slice(2)), { muet: 1 }); });
  t.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault(); const n = O_[(i + d + O_.length) % O_.length]; n.focus(); n.click(); });
});

/* ---------- filtre ---------- */
const exam = $('#exam'), hors = v => exam.checked && v.c === 2;
const trier = p => {
  const m = sansAccent($('.filtre input', p).value.trim()).split(/\s+/).filter(Boolean); let n = 0;
  $$('section', p).forEach(s => { let k = 0; $$('ol', s).forEach(o => { let q = 0; $$('li', o).forEach(l => { const ok = !hors(L[PAR[$('a', l).dataset.v]]) && m.every(w => sansAccent(l.textContent).includes(w)); l.hidden = !ok; if (ok) q++; }); if (o.previousElementSibling.matches('h3')) o.previousElementSibling.hidden = !q; k += q; }); s.hidden = !k; $('.nb', s).textContent = k; n += k; });
  $('.vide', p).hidden = !!n;
};
$$('.filtre input').forEach(c => c.addEventListener('input', () => trier(c.closest('.serie'))));
exam.checked = lis('s-exam', false); if (exam.checked) trier($('#v-droit'));
exam.addEventListener('change', () => { ecris('s-exam', exam.checked); trier($('#v-droit')); bornes(); });

/* ---------- lecteur ---------- */
const MESS = { absente: 'Cette vidéo n’est pas encore hébergée sur le site. En attendant, elle se lit sur sa page d’origine.', erreur: 'La vidéo n’a pas pu se charger. Vérifie ta connexion, puis relance la lecture.' };
const message = (t, u) => { abs.hidden = !t; lire.hidden = !!t; if (!t) return; $('p', abs).textContent = MESS[t]; const a = $('.btn', abs); a.hidden = !u; if (u) a.href = u; };
// voisine dans la même matière, sans les vidéos masquées ; -1 au bout de la liste
const voisin = (d, ok = () => true) => { let i = cur + d; while (L[i]?.k === L[cur].k && (hors(L[i]) || !ok(L[i]))) i += d; return L[i]?.k === L[cur].k ? i : -1; };
const bornes = () => $$('.pas').forEach(b => b.disabled = voisin(+b.dataset.pas) < 0);
const choisir = (i, o = {}) => {
  if (i < 0 || i >= L.length) return; const v = L[i], change = i !== cur; cur = i;
  $$('.serie a[aria-current]').forEach(a => a.removeAttribute('aria-current')); lien(v).setAttribute('aria-current', 'true');
  if (!o.muet || !$('#v-' + v.k).hidden) onglet(v.k);
  if (change) {
    vd.pause(); vd.removeAttribute('src'); vd.load(); B.classList.remove('joue'); ecran.classList.remove('charge');
    habiller();
    $('#vt').textContent = v.t; $('.meta').textContent = M[v.k][0] + (v.n ? ', vidéo ' + v.n : '') + (v.d ? ' · ' + duree(v.d) : '');
    const c = v.k === 'droit' ? ['À étudier pour l’examen.', 'À étudier en partie' + NB + ': ' + (v.nt || '') + '.', 'Pas à l’examen.'][v.c || 0] : ''; $('.note').textContent = c; $('.note').className = 'note x' + (v.c || 0);
    const r = $('.ref'); r.textContent = '';
    if (v.k === 'droit') { r.append('Syllabus, ' + (v.p.length > 1 ? 'parties ' + v.p.slice(0, -1).join(', ') + ' et ' + v.p.at(-1) : 'partie ' + v.p[0]) + (v.r ? NB + ': ' + v.r : '') + '. '); }
    const a = document.createElement('a'); a.href = v.g ? M[v.k][1] + (v.k === 'droit' ? '#c' : '#ch') + v.g : M[v.k][1]; a.textContent = v.k === 'droit' ? 'Relire la partie ' + v.g : v.k === 'micro' ? 'Relire le chapitre ' + v.g : 'Relire les temps'; r.append(a);
    ecran.classList.remove('passe'); void ecran.offsetWidth; if (!o.muet) ecran.classList.add('passe');
    bornes(); avancer();
  }
  const non = F && !F[v.f]; message(non ? 'absente' : '', O[v.k]); if (!non) lire.hidden = !!vd.getAttribute('src');
  if (!o.muet) { const s = lis('s-vus', {}); s.$ = v.id; ecris('s-vus', s); vus = s; if (large.matches) voir(lien(v)); }
};
const voir = a => { const p = $('.programme'), r = a.getBoundingClientRect(), q = p.getBoundingClientRect(); if (r.height && (r.top < q.top + 70 || r.bottom > q.bottom - 20)) p.scrollTo({ top: p.scrollTop + r.top - q.top - q.height * .4, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); };
// la position de départ voyage avec l'adresse (#t=) : elle ne peut pas s'appliquer à la vidéo suivante
const mettre = (v, p) => { vd.src = '/videos/' + chemin(v) + (p ? '#t=' + p : ''); };
const jouer = depart => {
  const v = L[cur]; if (!v || (F && !F[v.f])) return;
  if (!vd.getAttribute('src')) { const p = depart ?? vus[v.id]?.p; mettre(v, p > 8 && !(v.d && p > v.d - 12) ? p : 0); vd.defaultPlaybackRate = vd.playbackRate = +($('[name=vit]:checked').value); }
  lire.hidden = true; ecran.classList.add('charge');
  if (large.matches && $('.pupitre').getBoundingClientRect().bottom > innerHeight) ecran.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
  vd.play().catch(e => { if (e.name === 'NotAllowedError') { ecran.classList.remove('charge'); lire.hidden = false; } });
  if ('mediaSession' in navigator) { navigator.mediaSession.metadata = new MediaMetadata({ title: v.t, artist: M[v.k][0], album: 'Synthèses de bac 1', artwork: [{ src: vd.poster, type: 'image/webp' }] }); for (const [n, d] of [['previoustrack', -1], ['nexttrack', 1]]) navigator.mediaSession.setActionHandler(n, () => pas(d)); }
};
const pas = d => { const i = voisin(d); if (i < 0) return; choisir(i); adresse(); jouer(); };
const adresse = () => history.replaceState(history.state, '', '#' + L[cur].id);
lire.addEventListener('click', () => jouer());

/* ---------- commandes ---------- */
const court = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0'), jauge = (e, x) => { e.value = x; e.style.setProperty('--p', (e.value - e.min) / (e.max - e.min) || 0); };
const avancer = () => { const d = vd.duration || L[cur].d || 0, t = vd.getAttribute('src') ? vd.currentTime : 0; pos.max = d || 100; jauge(pos, t); pos.setAttribute('aria-valuetext', court(t) + ' sur ' + court(d)); $('.ici').textContent = court(t); $('.fin').textContent = court(d); };
const basculer = () => { if (vd.paused) jouer(); else vd.pause(); }, sauter = s => { if (vd.duration) { vd.currentTime = Math.min(vd.duration - .1, Math.max(0, vd.currentTime + s)); avancer(); } };
const taire = () => { son.setAttribute('aria-pressed', vd.muted); jauge(vol, vd.muted ? 0 : vd.volume); };
// l'iPhone n'agrandit que la vidéo elle-même, avec ses propres commandes
const agrandir = () => document.fullscreenElement ? document.exitFullscreen() : poste.requestFullscreen ? poste.requestFullscreen().catch(() => {}) : vd.webkitEnterFullscreen?.();
marche.addEventListener('click', basculer); vd.addEventListener('click', basculer); vd.addEventListener('dblclick', agrandir); $('.plein').addEventListener('click', agrandir);
$$('.saut').forEach(b => b.addEventListener('click', () => sauter(+b.dataset.saut)));
pos.addEventListener('input', () => { if (vd.duration) { vd.currentTime = +pos.value; avancer(); } else jauge(pos, pos.value); });
pos.addEventListener('change', () => { if (!vd.getAttribute('src')) jouer(+pos.value); });
for (const n of ['timeupdate', 'durationchange', 'emptied']) vd.addEventListener(n, () => { if (cur >= 0) avancer(); });
vol.addEventListener('input', () => { vd.volume = +vol.value; vd.muted = !+vol.value; }); son.addEventListener('click', () => { vd.muted = !vd.muted; if (!vd.muted && !vd.volume) vd.volume = 1; });
vd.addEventListener('volumechange', () => { taire(); ecris('s-vol', vd.volume); }); vd.volume = Math.min(1, Math.max(0, +lis('s-vol', 1) || 0)) || 1; taire();
vd.addEventListener('waiting', () => ecran.classList.add('charge'));
for (const [n, t] of [['play', 'Pause'], ['pause', 'Lire']]) vd.addEventListener(n, () => marche.setAttribute('aria-label', t));
// clavier : espace, flèches, F et M, sauf quand un bouton, un lien ou un champ a la main
addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey || !vd.getAttribute('src') || e.target.closest?.('a,button,input,textarea,select,dialog')) return;
  const f = { ' ': basculer, k: basculer, ArrowLeft: () => sauter(-5), ArrowRight: () => sauter(5), f: agrandir, m: () => son.click() }[e.key]; if (f) { e.preventDefault(); f(); }
});

vd.addEventListener('play', () => { if (!vus.$) choisir(cur); });
vd.addEventListener('playing', () => { B.classList.add('joue'); ecran.classList.remove('charge'); });
vd.addEventListener('pause', () => B.classList.remove('joue'));
vd.addEventListener('error', () => { if (vd.getAttribute('src')) { ecran.classList.remove('charge'); vd.removeAttribute('src'); message('erreur'); lire.hidden = false; } });
const noter = (id, x) => { const s = lis('s-vus', {}); s[id] = { ...s[id], ...x }; ecris('s-vus', s); vus = s; peindre(); };
let der = 0; vd.addEventListener('timeupdate', () => { const v = L[cur]; if (!v || !vd.duration || Math.abs(vd.currentTime - der) < 5) return; der = vd.currentTime; noter(v.id, vd.currentTime / vd.duration > .9 ? { v: 1, p: 0 } : { p: Math.round(vd.currentTime) }); });
vd.addEventListener('ended', () => { noter(L[cur].id, { v: 1, p: 0 }); if (!suite.checked) { return; } const i = voisin(1, v => !F || F[v.f]); if (i >= 0) { choisir(i); adresse(); jouer(); } });
$$('.pas').forEach(b => b.addEventListener('click', () => pas(+b.dataset.pas)));
$$('[name=vit]').forEach(r => { r.addEventListener('change', () => { vd.playbackRate = vd.defaultPlaybackRate = +r.value; ecris('s-vit', r.value); }); if (lis('s-vit', '1') === r.value) r.checked = true; });
suite.checked = lis('s-suite', true); suite.addEventListener('change', () => ecris('s-suite', suite.checked));

/* ---------- téléphone : lecteur par-dessus la liste, le bouton retour le ferme ---------- */
const figer = on => $$('.avert,.barre,.programme,.tete,.pied').forEach(e => { e.inert = on; });
const ouvrir = () => { if (large.matches || ouvert) return; ouvert = true; ecran.classList.add('ouvert'); figer(true); H.style.overflow = 'hidden'; history.pushState({ lecteur: 1 }, '', '#' + L[cur].id); $('.ferme').focus({ preventScroll: true }); };
const fermer = () => { if (!ouvert) return; ouvert = false; vd.pause(); ecran.classList.remove('ouvert'); figer(false); H.style.overflow = ''; lien(L[cur])?.focus({ preventScroll: true }); };
$('.ferme').addEventListener('click', () => { if (history.state?.lecteur) history.back(); else fermer(); });
addEventListener('popstate', () => { if (ouvert && !history.state?.lecteur) fermer(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && ouvert) { e.preventDefault(); $('.ferme').click(); } });
// téléphone tourné pendant la lecture : l'autre format, à la même seconde. En plein écran, on attend la sortie
const tourner = () => {
  if (document.fullscreenElement || vd.webkitDisplayingFullscreen) return;
  habiller(); const [a, t] = (vd.getAttribute('src') || '').split('#t='); if (!a || a === '/videos/' + chemin(L[cur])) return;
  const lit = !vd.paused; vd.preload = 'auto'; vd.defaultPlaybackRate = vd.playbackRate; mettre(L[cur], vd.readyState ? vd.currentTime : t); if (lit) jouer();
};
paysage.addEventListener('change', tourner); document.addEventListener('fullscreenchange', tourner); vd.addEventListener('webkitendfullscreen', tourner);
large.addEventListener('change', () => { if (large.matches && ouvert) { ouvert = false; ecran.classList.remove('ouvert'); figer(false); H.style.overflow = ''; } });

$('.programme').addEventListener('click', e => { const a = e.target.closest('a[data-v]'); if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); choisir(PAR[a.dataset.v]); if (large.matches) adresse(); else ouvrir(); jouer(); });

/* ---------- départ : #droit, #micro, #anglais ou une vidéo précise ---------- */
const suivre = () => {
  const h = location.hash.slice(1);
  if (h in PAR) { onglet(L[PAR[h]].k); choisir(PAR[h]); if (!large.matches) ouvrir(); }
  else { const k = M[h] ? h : 'droit'; onglet(k); const r = vus.$ && PAR[vus.$]; choisir(!M[h] && r != null ? r : L.findIndex(v => v.k === k), { muet: 1 }); }
};
fetch('/videos/fichiers.json').then(r => r.ok ? r.json() : null).catch(() => null).then(j => { F = j; peindre(); if (F) L.forEach(v => { if (!F[v.f]) { const d = $('.d', lien(v)); d.textContent = v.d ? d.textContent : ''; } });
  if (F) for (const k of Object.keys(M)) { const S = L.filter(v => v.k === k), n = S.filter(v => !F[v.f]).length, p = $('#v-' + k + ' .intro'); if (n) p.append(' ' + (n === S.length ? 'Pour l’instant, elles s’ouvrent sur leur page d’origine.' : n === 1 ? 'Une vidéo s’ouvre encore sur sa page d’origine.' : n + ' vidéos s’ouvrent encore sur leur page d’origine.')); } const v = L[cur]; if (v && F && !F[v.f]) message('absente', O[v.k]); });
suivre(); addEventListener('hashchange', () => { if (!ouvert) suivre(); });
})();