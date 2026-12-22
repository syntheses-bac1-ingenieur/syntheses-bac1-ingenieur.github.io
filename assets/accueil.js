/* Accueil : le plateau suit la matière survolée ; la progression vient du navigateur. */
(() => {
const S = window.S_SCENE, CALME = matchMedia('(prefers-reduced-motion:reduce)').matches, SOURIS = matchMedia('(hover:hover) and (pointer:fine)').matches;
const sc = document.querySelector('.plateau .scene'), img = sc.querySelector('img'), index = document.querySelector('.index'), lignes = [...index.children];
lignes.forEach((l, i) => l.style.setProperty('--i', i));
let la = sc.dataset.objet, t = 0, sens = 1;
const affiche = o => { img.srcset = '/assets/objets/' + o + '-s.webp 480w, /assets/objets/' + o + '.webp 960w'; img.src = '/assets/objets/' + o + '.webp'; };
const rangDe = o => lignes.findIndex(l => l.dataset.objet === o || l.querySelector('[data-objet="' + o + '"]'));
const montrer = o => {
  if (o === la) { S?.cible(sc, 1, 2); return; }
  sens = Math.sign(rangDe(o) - rangDe(la)) || 1; la = o; clearTimeout(t);
  lignes.forEach((l, i) => l.classList.toggle('vu', i === rangDe(o)));
  const poser = () => { sc.dataset.objet = o; affiche(o); S?.cible(sc, 1, 2); };
  if (CALME || 'clavier' in document.documentElement.dataset) return poser();
  const y = 22 * sens;
  sc.getAnimations().forEach(a => a.cancel());
  sc.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(' + -y + 'px)' }], { duration: 110, easing: 'cubic-bezier(.4,0,1,1)', fill: 'forwards' });
  t = setTimeout(() => { poser(); sc.getAnimations().forEach(a => a.cancel()); sc.animate([{ opacity: 0, transform: 'translateY(' + y + 'px)' }, { opacity: 1, transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.23,1,.32,1)' }); }, 110);
};
index.addEventListener(SOURIS ? 'pointerover' : 'none', e => { const c = e.target.closest('[data-objet]'); if (c) montrer(c.dataset.objet); });
index.addEventListener('focusin', e => { const c = e.target.closest('[data-objet]'); if (c) montrer(c.dataset.objet); });
// au doigt : toucher l'objet passe à la matière suivante
if (!SOURIS) sc.addEventListener('click', () => { const O = lignes.map(l => l.dataset.objet); montrer(O[(rangDe(la) + 1) % O.length]); });
// les affiches suivantes sont prêtes avant le premier survol
const chauffer = () => lignes.forEach(l => { const i = new Image(); i.src = '/assets/objets/' + l.dataset.objet + '-s.webp'; });
addEventListener('load', () => { if (navigator.connection?.saveData) return; ('requestIdleCallback' in window ? requestIdleCallback : setTimeout)(() => { if (SOURIS) chauffer(); if (!CALME && S) setTimeout(() => { S.cible(sc, 1, 1); if (SOURIS) setTimeout(() => S.chauffer([...new Set([...document.querySelectorAll('[data-objet]')].map(e => e.dataset.objet))]), 2500); }, 700); }); });
// progression de chaque synthèse
let P = {}; try { P = JSON.parse(localStorage.getItem('s-prog')) || {}; } catch {}
document.querySelectorAll('.piece[data-slug]').forEach(p => { const x = P[p.dataset.slug]; if (!x || !x.f || !x.t) return; const s = p.querySelector('.suivi'); s.querySelector('i').style.setProperty('--v', Math.min(1, x.f / x.t)); s.lastElementChild.textContent = x.t === 1 ? 'Maîtrisé' : x.f + ' sur ' + x.t + (x.f > 1 ? ' maîtrisés' : ' maîtrisé'); s.hidden = false; });
// anciennes adresses : #videos et #commentaires ont leur propre page
const redir = { '#videos': '/videos/', '#videos-micro': '/videos/#micro', '#commentaires': '/commentaires/' };
const suivre = () => { const u = redir[location.hash]; if (u) location.replace(u); }; suivre(); addEventListener('hashchange', suivre);
})();