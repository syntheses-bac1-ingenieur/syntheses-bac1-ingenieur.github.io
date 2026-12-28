import fs from 'node:fs';
const D=JSON.parse(fs.readFileSync(new URL('./videos.json',import.meta.url),'utf8'));
const AFFICHES=new Set(fs.readdirSync(new URL('../../videos/affiches/',import.meta.url)));
const nb=k=>D[k].reduce((a,g)=>a+g.i.length,0),TOUT=nb('droit')+nb('micro')+nb('anglais');
const duree=s=>s?`${Math.floor(s/60)} min ${String(s%60).padStart(2,'0')}`:'';
const id=(k,v)=>`${k}-${v.n||v.f}`;
const ech=t=>t.replace(/&/g,'&amp;').replace(/"/g,'&quot;');
// adresses d'origine : utilisées seulement pour une vidéo dont le fichier n'est pas encore dans le dépôt
const ORIGINE={droit:'https://claude.ai/artifact/DzkoLNNgPWT3jEewowozzp',micro:'https://claude.ai/artifact/SQNDuv4oLYbhoWkQHpQhVA#videos-micro',anglais:'https://claude.ai/artifact/9h1kvxcqqxBaHqtBVYCfVZ#videos'};
const MAT={
  droit:{t:'Droit civil',intro:'Dans l’ordre du syllabus : les 7 parties, puis les thèmes. Sous chaque titre : à étudier, en partie ou pas à étudier pour l’examen, d’après des notes d’étudiants à confirmer avec le prof.',cours:'/cours/droit-civil/'},
  micro:{t:'Microéconomie',intro:'Une vidéo par grande notion des chapitres 1 à 7 : graphiques animés, exemples chiffrés, pièges d’examen et quiz.',cours:'/cours/microeconomie/'},
  anglais:{t:'Anglais',intro:'Trois vidéos pour réviser les temps et le vocabulaire des Units 3 à 6.',cours:'/cours/anglais/#temps'},
};
const mention=(k,v)=>k==='droit'?`<small class="x${v.c||0}">${v.c===2?'✗ Pas à étudier':v.c?`<b>± En partie</b> : ${v.nt}`:'✓ À étudier'}</small>`:'';
const rangee=(k,v,n)=>`<li><a href="#${id(k,v)}" data-v="${id(k,v)}"><span class="n">${n}</span><span class="t">${v.t}${mention(k,v)}</span><span class="d">${duree(v.d)}</span><span class="etat" aria-hidden="true"><i></i><i></i><i></i></span></a></li>`;
// en droit, le numéro affiché suit l'ordre du syllabus (partie.rang) ; v.n reste l'identifiant, pour garder les liens partagés et les vidéos vues
const num=(k,v,j,x)=>k==='droit'?`${j+1}.${x+1}`:v.n||'';
const serie=(k,g,j)=>{const t=g.t,m=/^(?:Chapitre|Partie) (\d) · (.+)$/.exec(t);return `<section${k==='anglais'?' class="sans-n"':''}><h2>${m?`<span class="ch">${m[1]}</span>${m[2]}`:t}<span class="nb">${g.i.length}</span></h2>${g.i[0].s?'':'<ol>'}${g.i.map((v,x)=>(v.s?`${x?'</ol>':''}<h3>${v.s}</h3><ol>`:'')+rangee(k,v,num(k,v,j,x))).join('')}</ol></section>`};
const LISTE=Object.entries(D).flatMap(([k,G])=>G.flatMap((g,j)=>g.i.map((v,x)=>({id:id(k,v),k,f:v.f,t:v.t,...(v.n?{n:num(k,v,j,x)}:{}),...(v.d?{d:v.d}:{}),...(v.nt?{nt:v.nt}:{}),...(v.r?{r:v.r}:{}),...(v.p?{p:v.p}:{}),...(AFFICHES.has(v.f+'-pc.webp')?{w:1}:{}),...(v.c?{c:v.c}:{}),...(k==='anglais'?{}:{g:j+1})}))));
export default {
  url:'/videos/',fichier:'videos',actif:'videos',classe:'videos-site',quoi:'Ces vidéos peuvent',
  titre:'Vidéos de révision · Synthèses Bac 1 IG',
  desc:`${TOUT} vidéos courtes de bac 1 ingénieur de gestion, avec voix off et sous-titres : droit civil (${nb('droit')}), microéconomie (${nb('micro')}) et anglais (${nb('anglais')}).`,
  html:({scene})=>`<main id="main">
<div class="k-intro tete accueil">${scene('videos')}<div class="k-wrap"><h1>Vidéos</h1><p class="k-lead">${TOUT} vidéos courtes avec voix off et sous-titres. Choisis une notion, la suivante s’enchaîne.</p></div></div>
<div class="salle">
<div class="programme">
<div class="k-tabs" role="tablist" aria-label="Matière">${Object.entries(MAT).map(([k,m],i)=>`<button type="button" role="tab" id="o-${k}" aria-controls="v-${k}" aria-selected="${!i}"${i?' tabindex="-1"':''}>${m.t} <span>${nb(k)}</span></button>`).join('')}</div>
${Object.entries(MAT).map(([k,m],i)=>`<div class="k-panel serie" id="v-${k}" role="tabpanel" aria-labelledby="o-${k}"${i?' hidden':''}><p class="intro">${m.intro}</p>${nb(k)>10?`<div class="filtre"><i class="ic" style="--i:var(--ic-loupe)"></i><input type="search" aria-label="Filtrer les vidéos de ${ech(m.t.toLowerCase())}" placeholder="Filtrer les titres" autocomplete="off" spellcheck="false"></div>`:''}${k==='droit'?`<label class="tri"><input type="checkbox" id="exam">Masquer les vidéos à ne pas étudier</label>`:''}${D[k].map((g,j)=>serie(k,g,j)).join('')}<p class="vide" hidden>Aucun titre ne correspond. Essaie un mot plus court.</p></div>`).join('\n')}
</div>
<section class="ecran" id="ecran" aria-label="Lecteur vidéo">
<button class="ferme" type="button" aria-label="Fermer le lecteur"><i class="ic" style="--i:var(--ic-croix)"></i></button>
<div class="cadre"><video id="vd" playsinline preload="none" aria-labelledby="vt"></video><button class="lire" type="button"><i class="ic" style="--i:var(--ic-lecture)"></i><span>Lire la vidéo</span></button><div class="manque" hidden><p></p><a class="btn" target="_blank" rel="noopener">Ouvrir la vidéo d’origine</a></div></div>
<div class="fiche"><h2 id="vt"></h2><p class="meta"></p><p class="note"></p><p class="ref"></p>
<div class="cmd"><button type="button" class="pas" data-pas="-1"><i class="ic" style="--i:var(--ic-gauche)"></i>Précédente</button><button type="button" class="pas" data-pas="1">Suivante<i class="ic" style="--i:var(--ic-droite)"></i></button></div>
<fieldset class="vit"><legend>Vitesse</legend>${[['1','1'],['1.25','1,25'],['1.5','1,5'],['2','2']].map(([v,t],i)=>`<label><input type="radio" name="vit" value="${v}"${i?'':' checked'}><span>${t}×</span></label>`).join('')}</fieldset>
<label class="enchaine"><input type="checkbox" id="suite" checked>Enchaîner les vidéos</label>
</div>
</section>
</div>
</main>
<script type="application/json" id="liste">${JSON.stringify({L:LISTE,O:ORIGINE,M:Object.fromEntries(Object.entries(MAT).map(([k,m])=>[k,[m.t,m.cours]]))})}</script>`,
  css:`
.salle{padding-inline:var(--bord)}
.programme{min-width:0}
.serie .intro{max-width:38rem;color:var(--encre-2)}
.filtre{position:relative;max-width:24rem;margin-top:1.1rem}.filtre input{padding-left:2.5rem!important}.filtre .ic{position:absolute;left:.85rem;top:50%;width:1.05rem;height:1.05rem;translate:0 -50%;background:var(--encre-3);pointer-events:none}
.serie section{margin-top:2.75rem}
.serie h2{display:flex;align-items:baseline;gap:.85rem;padding-bottom:.8rem;border-bottom:1px solid var(--encre);font-size:1.5rem;font-stretch:112%;letter-spacing:-.02em}
.serie h2 .ch{min-width:1.75rem;margin-right:-.6rem;color:var(--encre-3);font-weight:500;font-stretch:100%;font-size:1.125rem;font-variant-numeric:tabular-nums}
.serie h2 .nb{margin-left:auto;color:var(--encre-3);font-size:1rem;font-weight:500;font-stretch:100%;letter-spacing:0;font-variant-numeric:tabular-nums}
.serie h3{margin-top:1.6rem;padding-bottom:.5rem;border-bottom:1px solid var(--filet);color:var(--encre-2);font-size:1rem;font-weight:600;font-stretch:104%}
.tri{display:inline-flex;align-items:center;gap:.6rem;min-height:2.75rem;margin-top:.5rem;font-size:.9375rem;cursor:pointer}
.serie ol{list-style:none;margin:0;padding:0!important}.serie li{max-width:none!important;margin:0!important;border-bottom:1px solid var(--filet)}
.serie li a{display:grid;grid-template-columns:2rem minmax(0,1fr) auto 1.25rem;gap:.35rem;align-items:baseline;min-height:3rem;padding:.72rem 0;color:var(--encre);text-decoration:none}
#v-droit li a{grid-template-columns:2.5rem minmax(0,1fr) auto 1.25rem}
.sans-n li a{grid-template-columns:minmax(0,1fr) auto 1.25rem}.sans-n .n{display:none}
.serie .n,.serie .d{color:var(--encre-3);font-size:.9375rem;font-variant-numeric:tabular-nums}.serie .d{white-space:nowrap}
.serie .t{font-weight:560;line-height:1.4;transition:color .14s ease}.serie .t small{display:block;margin-top:.1rem;font-size:.9062rem;font-weight:400;color:var(--encre-2);line-height:1.45}
.serie .t .x0{color:var(--ok)}.serie .t .x1 b{color:var(--laiton-2);font-weight:600}.serie .t .x2{color:var(--ko)}.serie .t :is(.x0,.x2){font-weight:600}
.serie .etat{position:relative;align-self:center;justify-self:end;display:flex;align-items:flex-end;gap:2px;width:1rem;height:1rem}
.serie .etat i{display:none;flex:1;height:100%;background:var(--laiton);transform:scaleY(.3);transform-origin:50% 100%}
.serie a.vue:not([aria-current]) .etat::before{content:"";position:absolute;inset:0;background:var(--laiton-2);-webkit-mask:var(--ic-coche) center/contain no-repeat;mask:var(--ic-coche) center/contain no-repeat}
.serie a.absente .d{color:var(--encre-3);font-size:.875rem}
.serie a[aria-current] .t{font-weight:680}.serie a[aria-current] .n{color:var(--laiton-2);font-weight:660}.serie a[aria-current] .etat i{display:block}.serie a[aria-current] .etat i:nth-child(2){transform:scaleY(.75)}.serie a[aria-current] .etat i:nth-child(3){transform:scaleY(.5)}
@media(hover:hover) and (pointer:fine){.serie li a:hover .t{color:var(--vert)}}
.vide{margin-top:1.5rem;color:var(--encre-2)}
/* l'écran : instrument, donc laque dans les deux lectures */
.ecran{--papier:var(--laque-3);--encre:var(--sur-laque);--encre-2:var(--sur-laque-2);--encre-3:#8f9b95;--filet-2:#4a544f;color:var(--sur-laque);background:var(--laque)}
[data-theme=nuit] .ecran{background:var(--laque-2)}
.ecran :focus-visible{outline-color:#d8b36a}
.cadre{position:relative;background:#050706;overflow:hidden;border-radius:var(--r-s)}
.cadre video{display:block;width:100%;height:100%;object-fit:contain;background:#050706}
.lire{position:absolute;inset:0;display:grid;place-items:center;width:100%;border:0;padding:0;background:none;cursor:pointer}
.lire span{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
.lire .ic{width:2rem;height:2rem;padding:0;background:#0b0d0c;translate:.12rem 0}
.lire::before{content:"";position:absolute;left:50%;top:50%;width:4.75rem;height:4.75rem;margin:-2.375rem 0 0 -2.375rem;border-radius:50%;background:#d8b36a;transition:transform .18s var(--sortie)}
.lire .ic{position:relative}.lire:active::before{transform:scale(.95)}
.charge .lire::before{animation:attente 1.1s ease-in-out infinite alternate}
.manque{position:absolute;inset:0;display:flex;flex-direction:column;align-items:flex-start;justify-content:flex-end;gap:.9rem;padding:1.25rem;background:linear-gradient(to top,rgb(5 7 6/.96) 40%,rgb(5 7 6/.55));font-size:.9688rem;line-height:1.5}
.manque .btn{background:#d8b36a;border-color:#d8b36a;color:#0b0d0c}
.fiche h2{font-size:1.375rem;font-stretch:110%;letter-spacing:-.018em;line-height:1.2}
.fiche p:empty{display:none}.fiche p{font-size:.9375rem;line-height:1.5}.fiche .meta{margin-top:.5rem;color:var(--sur-laque-2)}.fiche .note{margin-top:.7rem;color:#d8b36a}.fiche .ref{margin-top:.7rem;color:var(--sur-laque-2)}.fiche .ref a{color:var(--sur-laque)}
.cmd{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:1.1rem}.ecran .pas{display:inline-flex;align-items:center;gap:.45rem;min-height:2.75rem;padding:.4rem .9rem;border:1px solid var(--filet-2);border-radius:var(--r-s);background:none;color:var(--sur-laque);font-size:.9375rem;font-weight:600;cursor:pointer;transition:transform .14s var(--sortie),border-color .14s ease}.pas:active{transform:scale(.97)}.pas .ic{width:.95rem;height:.95rem}.pas[disabled]{opacity:.4;cursor:default}
@media(hover:hover) and (pointer:fine){.pas:not([disabled]):hover{border-color:var(--sur-laque)}.lire:hover::before{transform:scale(1.06)}}
.vit{display:flex;flex-wrap:wrap;align-items:center;margin:.9rem 0 0;padding:0;border:0;min-width:0;font-size:.9375rem;font-variant-numeric:tabular-nums}.vit legend{padding:0;color:var(--sur-laque-2);font-size:.875rem}.vit label+label{margin-left:.15rem}
.vit label{position:relative;cursor:pointer}.vit input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer}.vit span{display:grid;place-items:center;min-width:2.75rem;min-height:2.5rem;padding:0 .4rem;border-bottom:2px solid transparent;color:var(--sur-laque-2);transition:color .14s ease}.vit input:checked+span{color:var(--sur-laque);font-weight:640;border-color:#d8b36a}.vit input:focus-visible+span{outline:2px solid #d8b36a;outline-offset:1px;border-radius:3px}
.enchaine{display:inline-flex;align-items:center;gap:.6rem;min-height:2.75rem;margin-top:.35rem;font-size:.9375rem;cursor:pointer}.enchaine input{accent-color:#d8b36a}
.ferme{display:none}
@media(min-width:68rem){
  .videos-site .tete.accueil{min-height:17.5rem;padding-bottom:5.5rem}.videos-site .tete.accueil .scene{width:23rem;bottom:-.75rem;right:var(--bord)}
  .salle{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,35rem);gap:clamp(2.5rem,5vw,5rem);align-items:start}
  .ecran{position:sticky;top:calc(var(--barre) + 1.25rem);display:grid;grid-template-columns:minmax(0,1fr);gap:1.5rem;padding:1.25rem;border-radius:var(--r-l)}
  .cadre{aspect-ratio:16/9}
  .fiche{display:flex;flex-direction:column;align-items:flex-start}
}
/* téléphone : le lecteur s'ouvre par-dessus la liste et la rend intacte à la fermeture */
@media(max-width:67.99rem){
  .ecran{position:fixed;inset:0;z-index:70;display:flex;flex-direction:column;gap:1rem;padding:calc(.5rem + env(safe-area-inset-top)) var(--marge) calc(1rem + env(safe-area-inset-bottom));overflow-y:auto;overscroll-behavior:contain;visibility:hidden;opacity:0;transform:translateY(2.5rem);transition:transform .32s var(--tiroir),opacity .2s ease,visibility 0s .32s}
  .ecran.ouvert{visibility:visible;opacity:1;transform:none;transition-delay:0s}
  .ferme{display:grid;place-items:center;flex:none;align-self:flex-end;width:2.75rem;height:2.75rem;margin:0 -.75rem -.25rem 0;border:0;background:none;color:var(--sur-laque);cursor:pointer}
  .cadre{flex:none;width:min(100%,44rem,76dvh*16/9);aspect-ratio:16/9;margin-inline:auto}
  [data-format=v] .cadre{width:min(100%,54dvh*9/16);aspect-ratio:9/16}
  .fiche{width:100%;max-width:44rem;margin-inline:auto}
  .cmd{display:grid;grid-template-columns:1fr 1fr}.ecran .pas{justify-content:center}
}
@media(prefers-reduced-motion:no-preference){
  .joue .serie a[aria-current] .etat i{animation:barres .9s ease-in-out infinite alternate}.joue .serie a[aria-current] .etat i:nth-child(2){animation-duration:.7s;animation-delay:-.3s}.joue .serie a[aria-current] .etat i:nth-child(3){animation-duration:1.1s;animation-delay:-.6s}
  .ecran.passe .cadre video,.ecran.passe .fiche{animation:arrive .28s var(--sortie)}
}
@keyframes barres{from{transform:scaleY(.25)}to{transform:scaleY(1)}}
@keyframes arrive{from{opacity:0;transform:translateY(8px)}}
@keyframes attente{from{transform:scale(1)}to{transform:scale(1.12)}}
@media print{.ecran,.filtre{display:none!important}}`,
  js:`/* Vidéos : un seul lecteur, la liste reste visible. Les fichiers présents sont recensés dans /videos/fichiers.json. */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const { L, O, M } = JSON.parse($('#liste').textContent), PAR = Object.fromEntries(L.map((v, i) => [v.id, i]));
const H = document.documentElement, B = document.body, ecran = $('#ecran'), vd = $('#vd'), cadre = $('.cadre'), lire = $('.lire'), abs = $('.manque'), suite = $('#suite');
const lis = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } }, ecris = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const large = matchMedia('(min-width:68rem)'), paysage = matchMedia('(min-width:68rem),(orientation:landscape),(hover:hover) and (pointer:fine)'), NB = '\\u00a0';
const lien = v => $('[data-v="' + v.id + '"]'), sansAccent = t => t.normalize('NFD').replace(/[\\u0300-\\u036f]/g, '').toLowerCase().replace(/[’']/g, ' ');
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
  const m = sansAccent($('.filtre input', p).value.trim()).split(/\\s+/).filter(Boolean); let n = 0;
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
    vd.pause(); vd.controls = false; vd.removeAttribute('src'); vd.load(); B.classList.remove('joue'); ecran.classList.remove('charge');
    habiller();
    $('#vt').textContent = v.t; $('.meta').textContent = M[v.k][0] + (v.n ? ', vidéo ' + v.n : '') + (v.d ? ' · ' + duree(v.d) : '');
    const c = v.k === 'droit' ? ['À étudier pour l’examen.', 'À étudier en partie' + NB + ': ' + (v.nt || '') + '.', 'Pas à l’examen.'][v.c || 0] : ''; $('.note').textContent = c;
    const r = $('.ref'); r.textContent = '';
    if (v.k === 'droit') { r.append('Syllabus, ' + (v.p.length > 1 ? 'parties ' + v.p.slice(0, -1).join(', ') + ' et ' + v.p.at(-1) : 'partie ' + v.p[0]) + (v.r ? NB + ': ' + v.r : '') + '. '); }
    const a = document.createElement('a'); a.href = v.g ? M[v.k][1] + (v.k === 'droit' ? '#c' : '#ch') + v.g : M[v.k][1]; a.textContent = v.k === 'droit' ? 'Relire la partie ' + v.g : v.k === 'micro' ? 'Relire le chapitre ' + v.g : 'Relire les temps'; r.append(a);
    ecran.classList.remove('passe'); void ecran.offsetWidth; if (!o.muet) ecran.classList.add('passe');
    bornes();
  }
  const non = F && !F[v.f]; message(non ? 'absente' : '', O[v.k]); if (!non) lire.hidden = !!vd.getAttribute('src');
  if (!o.muet) { const s = lis('s-vus', {}); s.$ = v.id; ecris('s-vus', s); vus = s; if (large.matches) voir(lien(v)); }
};
const voir = a => { if (!a.offsetParent) return; const r = a.getBoundingClientRect(); if (r.top < 120 || r.bottom > innerHeight - 40) scrollTo({ top: scrollY + r.top - innerHeight * .4, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); };
// la position de départ voyage avec l'adresse (#t=) : elle ne peut pas s'appliquer à la vidéo suivante
const mettre = (v, p) => { vd.src = '/videos/' + chemin(v) + (p ? '#t=' + p : ''); };
const jouer = () => {
  const v = L[cur]; if (!v || (F && !F[v.f])) return;
  if (!vd.getAttribute('src')) { const p = vus[v.id]?.p; mettre(v, p > 8 && !(v.d && p > v.d - 12) ? p : 0); vd.defaultPlaybackRate = vd.playbackRate = +($('[name=vit]:checked').value); }
  vd.controls = true; lire.hidden = true; ecran.classList.add('charge');
  vd.play().catch(e => { if (e.name === 'NotAllowedError') { ecran.classList.remove('charge'); lire.hidden = false; } });
  if ('mediaSession' in navigator) { navigator.mediaSession.metadata = new MediaMetadata({ title: v.t, artist: M[v.k][0], album: 'Synthèses de bac 1', artwork: [{ src: vd.poster, type: 'image/webp' }] }); for (const [n, d] of [['previoustrack', -1], ['nexttrack', 1]]) navigator.mediaSession.setActionHandler(n, () => pas(d)); }
};
const pas = d => { const i = voisin(d); if (i < 0) return; choisir(i); adresse(); jouer(); };
const adresse = () => history.replaceState(history.state, '', '#' + L[cur].id);
lire.addEventListener('click', jouer);
vd.addEventListener('play', () => { if (!vus.$) choisir(cur); });
vd.addEventListener('playing', () => { B.classList.add('joue'); ecran.classList.remove('charge'); });
vd.addEventListener('pause', () => B.classList.remove('joue'));
vd.addEventListener('error', () => { if (vd.getAttribute('src')) { ecran.classList.remove('charge'); vd.removeAttribute('src'); vd.controls = false; message('erreur'); lire.hidden = false; } });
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
})();`
};
