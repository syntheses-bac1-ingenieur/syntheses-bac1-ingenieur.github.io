import {MATIERES,SYNTHESES} from './donnees.mjs';
import fs from 'node:fs';
const V=JSON.parse(fs.readFileSync(new URL('./videos.json',import.meta.url),'utf8')),nb=k=>V[k].reduce((a,g)=>a+g.i.length,0);
const N={droit:nb('droit'),micro:nb('micro'),anglais:nb('anglais')},TOUT=N.droit+N.micro+N.anglais;
const MOTS=['zéro','une','deux','trois','quatre','cinq','six','sept','huit','neuf','dix','onze','douze','treize','quatorze'];
const objet=(o,sizes)=>`<div class="scene" data-objet="${o}" aria-hidden="true"><img src="/assets/objets/${o}.webp" srcset="/assets/objets/${o}-s.webp 480w, /assets/objets/${o}.webp 960w" sizes="${sizes}" width="960" height="720" alt="" loading="lazy" decoding="async"></div>`;
const piece=(r,seul)=>`<article class="piece${seul?' seule':''}" data-zone data-slug="${r.s}">${objet(r.s,'(min-width:68rem) 32vw, (min-width:44rem) 46vw, 92vw')}<div class="piece-t"><h3><a href="/cours/${r.s}/">${r.t}</a></h3><p>${r.d}</p><p class="chiffres">${r.f}</p><p class="suivi" hidden><span class="avance"><i></i></span><span></span></p></div></article>`;
export default {
  url:'/',fichier:'accueil',actif:'cours',classe:'accueil-site',
  titre:'Synthèses de Bac 1 · Ingénieur de gestion',
  desc:`Synthèses interactives de bac 1 ingénieur de gestion : comptabilité générale, mathématiques, microéconomie, statistique, droit civil, anglais et néerlandais. Exercices corrigés, QCM, calculateurs et ${TOUT} vidéos.`,
  extra:`<link rel="preload" as="image" href="/assets/objets/comptabilite.webp" imagesrcset="/assets/objets/comptabilite-s.webp 480w, /assets/objets/comptabilite.webp 960w" imagesizes="(min-width:68rem) 46vw, 24rem" fetchpriority="high">`,
  html:()=>`<main id="main">
<section class="une">
<div class="une-in">
<h1>Synthèses de bac 1, <span>ingénieur de gestion</span></h1>
<div class="une-g"><p class="une-l">Les cours du premier bloc en ${MOTS[SYNTHESES.length]} synthèses interactives : théorie, exercices corrigés, QCM et calculateurs. Gratuit et sans compte.</p>
<ol class="index">${MATIERES.map(m=>`<li data-objet="${m.R[0].s}"><a class="m" href="/cours/${m.R[0].s}/">${m.nom}</a><span class="l">${m.R.map((r,i)=>i?`<a href="/cours/${r.s}/" data-objet="${r.s}">${r.i}</a>`:`<span>${r.i}</span>`).join('')}</span></li>`).join('')}</ol>
<p class="reprise" id="reprise" hidden></p></div>
<div class="plateau"><div class="scene" data-objet="comptabilite" aria-hidden="true"><img src="/assets/objets/comptabilite.webp" srcset="/assets/objets/comptabilite-s.webp 480w, /assets/objets/comptabilite.webp 960w" sizes="(min-width:68rem) 46vw, 24rem" width="960" height="720" alt="" decoding="async" fetchpriority="high"></div></div>
</div>
</section>
<script>(()=>{try{const P=JSON.parse(localStorage.getItem('s-prog')||'{}'),T=${JSON.stringify(Object.fromEntries(SYNTHESES.map(r=>[r.s,r.nom])))},[s,p]=Object.entries(P).filter(([k,v])=>T[k]&&v.d).sort((a,b)=>b[1].d-a[1].d)[0]||[];if(!s)return;const e=document.getElementById('reprise'),a=document.createElement('a'),b=document.createElement('b');a.href='/cours/'+s+'/'+(/^#[\\w-]+$/.test(p.h||'')?p.h:'');b.textContent=T[s];a.append('Reprendre ',b);if(p.c&&!/^accueil$/i.test(p.c))a.append(', '+p.c);e.append(a);e.hidden=false}catch{}})()</script>
<div class="galerie">
<section class="salle-m" id="jeu" aria-labelledby="t-jeu"><h2 id="t-jeu">Pour s’entraîner</h2><div class="pieces"><article class="piece seule" data-zone data-slug="jeu">${objet('jeu','(min-width:68rem) 32vw, (min-width:44rem) 46vw, 92vw')}<div class="piece-t"><h3><a href="/jeu/">Jeu de révision</a></h3><p>Les sept cours, une séance à la fois : leçons actives, dossiers à résoudre étape par étape, exercices à rédiger, examens notés sur 20 et révision espacée.</p><p class="chiffres">7 cours, 59 chapitres, 133 dossiers</p><p class="suivi" hidden><span class="avance"><i></i></span><span></span></p></div></article></div></section>
${MATIERES.map(m=>`<section class="salle-m" id="${m.id}" aria-labelledby="t-${m.id}"><h2 id="t-${m.id}">${m.nom}</h2><div class="pieces">${m.R.map(r=>piece(r,m.R.length===1)).join('')}</div></section>`).join('\n')}
</div>
<p class="appareils">Téléphone et ordinateur : <a href="/progression/">retrouve ta progression sur tous tes appareils</a>.</p>
<section class="annexes" aria-label="Vidéos et commentaires">
<div class="cine" data-zone><div class="cine-t"><h2><a href="/videos/">${TOUT} vidéos courtes</a></h2><p>Une notion par vidéo, avec voix off et sous-titres. En droit, elles sont classées selon la matière d’examen.</p><ul>${[['droit','Droit civil'],['micro','Microéconomie'],['anglais','Anglais']].map(([k,t])=>`<li><a href="/videos/#${k}">${t}</a> <span>${N[k]}</span></li>`).join('')}</ul></div>${objet('videos','(min-width:68rem) 34vw, 92vw')}</div>
<div class="mot" data-zone>${objet('commentaires','(min-width:68rem) 24vw, 60vw')}<h2><a href="/commentaires/">Une erreur, une question ?</a></h2><p>Écris-la dans les commentaires. Elle aide aussi ceux qui étudient le même chapitre.</p></div>
</section>
</main>`,
  css:`
.appareils{margin:3.5rem var(--bord) 0;padding-top:1.35rem;border-top:1px solid var(--encre);font-size:1.1875rem}
.accueil-site{--k:19.5}
.accueil-site .scene{position:relative;right:auto;bottom:auto;display:block;width:100%}
.une{position:relative;overflow:clip;color:var(--sur-laque);background:linear-gradient(to bottom,var(--laque) 0,var(--laque) calc(100% - 9rem),color-mix(in oklab,var(--laque) 84%,var(--papier)) calc(100% - 6.7rem),color-mix(in oklab,var(--laque) 52%,var(--papier)) calc(100% - 4.2rem),color-mix(in oklab,var(--laque) 16%,var(--papier)) calc(100% - 1.6rem),var(--papier) 100%)}
.une-in{position:relative;padding:clamp(1.25rem,2.6vw,2.25rem) var(--bord) 8.5rem}
.une h1{width:100%;margin-left:-.04em;color:var(--sur-laque);font-size:calc((100vw - 2*var(--bord))/var(--k));font-stretch:116%;line-height:1.04;letter-spacing:-.034em;white-space:nowrap}
/* double filet : la somme en bas d'une colonne de compte */
.une h1::after{content:"";display:block;height:4px;margin:.28em 0 0 .04em;border-block:1px solid #d8b36a;transform-origin:0 50%}
.une-l{max-width:33rem;margin:0;font-size:clamp(1.0625rem,1rem + .3vw,1.1875rem);line-height:1.5;color:#cbd3cf}
.index{list-style:none;margin:1.5rem 0 0;padding:0;border-top:1px solid var(--laque-filet)}
.index li{position:relative;display:flex;align-items:center;justify-content:space-between;gap:.25rem 1.5rem;margin:0;min-height:3.25rem;border-bottom:1px solid var(--laque-filet)}
.index a{color:var(--sur-laque);text-decoration:none}
.index .m{font-size:clamp(1.375rem,1.05rem + 1vw,1.875rem);font-weight:620;font-stretch:112%;letter-spacing:-.022em;line-height:1.15;padding:.45rem 0;transition:color .16s ease,transform .22s var(--sortie)}
.index .m::before{content:"";position:absolute;inset:0}
.index .l{position:relative;display:flex;align-items:baseline;gap:1.25rem;flex:none;font-size:.9375rem;color:var(--sur-laque-2);pointer-events:none}
.index .l a{pointer-events:auto;color:var(--sur-laque-2);padding:.6rem 0;text-decoration:underline;text-decoration-color:var(--laque-filet);text-underline-offset:.28em;transition:color .16s ease,text-decoration-color .16s ease}
.une :focus-visible{outline-color:#d8b36a}
.reprise{margin:1.35rem 0 0}.reprise a{display:inline-flex;flex-wrap:wrap;align-items:baseline;min-height:2.75rem;padding:.6rem 0;color:#cbd3cf;text-decoration-color:#d8b36a;text-underline-offset:.3em;white-space:pre-wrap}.reprise b{color:var(--sur-laque)}
@media(hover:hover) and (pointer:fine){.index:hover .m{color:var(--sur-laque-2)}.index li:hover .m,.index li.vu .m{color:var(--sur-laque)}.index li:hover .m{transform:translateX(.45rem)}.index .l a:hover{color:var(--sur-laque);text-decoration-color:#d8b36a}}
@media(min-width:68rem){
  .une-in{min-height:min(calc(100dvh - var(--barre)),56rem)}
  .une-g{position:relative;z-index:1;width:min(47%,42rem);margin-top:clamp(1.5rem,2.6vw,2.5rem)}
  .plateau{position:absolute;right:calc(var(--bord) - 2.5vw);bottom:1.25rem;width:min(51vw,50rem)}
}
@media(min-width:68rem) and (max-height:46rem){.index li{min-height:2.75rem}.index .m{font-size:1.375rem;padding:.3rem 0}.index{margin-top:1.1rem}}
@media(max-width:67.99rem){
  .accueil-site{--k:9.75}
  .une h1{white-space:normal}.une h1 span{display:block;white-space:nowrap}
  .une-in{display:flex;flex-direction:column;padding-bottom:6rem}
  .une-g{display:contents}.une-l{margin-top:1.1rem;order:1}.reprise{order:2;margin-top:.6rem}.plateau{order:3;width:min(100%,27rem);margin:-.5rem auto -1.25rem}.index{order:4;width:100%;margin-top:.5rem}
  .une{background:linear-gradient(to bottom,var(--laque) 0,var(--laque) calc(100% - 5.75rem),color-mix(in oklab,var(--laque) 78%,var(--papier)) calc(100% - 4.2rem),color-mix(in oklab,var(--laque) 34%,var(--papier)) calc(100% - 1.9rem),var(--papier) 100%)}
}
@media(min-width:44rem) and (max-width:67.99rem){.une h1{white-space:nowrap}.une h1 span{display:inline}.accueil-site{--k:19.5}}
@media(max-width:43.99rem){.index li{flex-wrap:wrap;padding:.55rem 0 .6rem;align-content:center}.index .m{padding:.15rem 0;flex:1 1 100%}.index .l a{padding:.35rem 0}}
/* galerie : une rangée par matière, l'objet posé à même le papier */
.galerie{padding:2.5rem var(--bord) 0}
.salle-m{display:grid;gap:1.25rem;padding:1.5rem 0 3.25rem;border-top:1px solid var(--encre);scroll-margin-top:var(--barre)}
.salle-m>h2{font-size:clamp(1.5rem,1.3rem + .8vw,1.9375rem);font-stretch:114%;letter-spacing:-.024em}
.pieces{display:grid;gap:2.5rem clamp(2rem,4vw,3.5rem)}
.piece{position:relative;display:grid;align-content:start;gap:.35rem}
.piece .scene{margin-block:-1.25rem -.25rem}
.piece h3{font-size:1.3125rem;font-stretch:110%;letter-spacing:-.016em;line-height:1.25}
.piece h3 a,.cine h2 a,.mot h2 a{color:inherit;text-decoration:none}
.piece h3 a::before,.cine h2 a::before,.mot h2 a::before{content:"";position:absolute;inset:0}
.piece h3 a::after,.cine h2 a::after,.mot h2 a::after{content:"";display:inline-block;width:.85em;height:.85em;margin-left:.4em;vertical-align:-.06em;background:var(--fleche,var(--vert));-webkit-mask:var(--ic-droite) center/contain no-repeat;mask:var(--ic-droite) center/contain no-repeat;transition:transform .2s var(--sortie)}
.piece p{margin-top:.5rem;max-width:34rem;color:var(--encre-2);font-size:1rem;line-height:1.55}
.piece .chiffres{font-weight:600;color:var(--encre)}
.piece .suivi{display:grid;grid-template-columns:7rem auto;justify-content:start;align-items:center;gap:.75rem;font-size:.9062rem;font-weight:600;color:var(--laiton-2)}
@media(hover:hover) and (pointer:fine){.piece:hover h3 a::after,.cine:hover h2 a::after,.mot:hover h2 a::after{transform:translateX(.3em)}}
@media(min-width:44rem){.pieces{grid-template-columns:1fr 1fr}.piece.seule{grid-column:1/-1;grid-template-columns:subgrid;column-gap:inherit;align-items:center}.piece.seule .scene{margin-bottom:-1.25rem}}
@media(min-width:68rem){.salle-m{grid-template-columns:17rem minmax(0,1fr);gap:3rem;padding-bottom:3.5rem}.salle-m>h2{position:sticky;top:calc(var(--barre) + 1.5rem);align-self:start}}
/* vidéos et commentaires */
.annexes{display:grid;gap:3rem;margin:1rem 0 0;padding:0 var(--bord)}
.cine{--fleche:#d8b36a;position:relative;display:grid;align-items:center;padding:clamp(1.5rem,3vw,2.75rem);border-radius:var(--r-l);background:var(--laque);color:var(--sur-laque)}
[data-theme=nuit] .cine{background:var(--laque-2)}
.cine h2{font-size:clamp(1.75rem,1.4rem + 1.5vw,2.625rem);font-stretch:116%;letter-spacing:-.028em;line-height:1.08}
.cine p{margin-top:.85rem;max-width:30rem;color:#cbd3cf}
.cine ul{position:relative;display:flex;flex-wrap:wrap;gap:.25rem 1.75rem;margin-top:1.1rem;padding:0;list-style:none}
.cine li a{display:inline-flex;align-items:center;min-height:2.75rem;color:var(--sur-laque);font-weight:600;text-decoration-color:var(--laque-filet);text-underline-offset:.3em}.cine li a:hover{text-decoration-color:#d8b36a}.cine li span{color:var(--sur-laque-2);font-variant-numeric:tabular-nums}
.cine :focus-visible{outline-color:#d8b36a}
.mot{position:relative;align-self:end}.mot .scene{max-width:19rem;margin:0 0 -.5rem -1rem}
.mot h2{font-size:1.5rem;font-stretch:112%;letter-spacing:-.02em}.mot p{margin-top:.6rem;max-width:26rem;color:var(--encre-2)}
@media(min-width:44rem){.cine{grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:1rem}.cine .scene{margin:-1rem -1rem -1rem 0}}
@media(min-width:68rem){.annexes{grid-template-columns:minmax(0,1fr) 19rem;gap:clamp(3rem,5vw,5rem)}}
@media(prefers-reduced-motion:no-preference){
  .une h1::after{animation:somme .9s .1s var(--double) both}
  .index li{animation:ligne .5s calc(.12s + var(--i,0)*45ms) var(--sortie) both}
  .plateau{animation:pose .9s .1s var(--sortie) both}
}
@keyframes somme{from{transform:scaleX(0)}}
@keyframes ligne{from{opacity:0;transform:translateY(10px)}}
@keyframes pose{from{opacity:0;transform:translateY(28px)}}
@media print{.plateau,.scene{display:none!important}.une{background:none;color:#000}.une *{color:#000!important}}`,
  js:`/* Accueil : le plateau suit la matière survolée ; la progression vient du navigateur. */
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
})();`
};
