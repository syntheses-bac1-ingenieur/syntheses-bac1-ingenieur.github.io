const Q='main .q';
export default {
  onglet:'Statistique descriptive',court:'Statistique descriptive',debut:'#accueil',vide:'8 chapitres',
  desc:'Synthèse interactive de statistique descriptive, bac 1 ingénieur de gestion : tableaux, tendance centrale, dispersion, régression, corrélation, démonstrations, exercices corrigés et calculateurs.',
  alias:{bg:'var(--papier)',bg2:'var(--papier-2)',card:'var(--papier)',ink:'var(--encre)',ink2:'var(--encre-2)',ink3:'var(--encre-3)',line:'var(--filet)',blue:'var(--bleu)',blue2:'var(--vert)','blue-t':'var(--bleu-pale)',org:'var(--orange)','org-t':'var(--orange-pale)',red:'var(--ko)','red-t':'var(--ko-pale)',green:'var(--ok)','green-t':'var(--ok-pale)',btn:'var(--vert)',s1:'var(--bleu)',s2:'var(--orange)',s3:'var(--ko)',s4:'var(--ok)'},
  plan:[['accueil','','Accueil',0],['variables',1,'Variables et niveaux de mesure'],['tableaux',2,'Tableaux et graphiques'],['centrale',3,'Tendance centrale'],['dispersion',4,'Dispersion et forme'],['deux-dim',5,'Deux dimensions'],['regression',6,'Régression linéaire'],['correlation',7,'Corrélation'],['non-lineaire',8,'Ajustement non linéaire'],['demonstrations','','Démonstrations',0],['atelier-correlation','','Atelier corrélation',0],['outils','','Calculateurs',0],['formulaire','','Formulaire',0],['entrainement','','Entraînement',0]].map(([i,n,t,c])=>({h:'#'+i,vue:'v-'+i,n,t,...(c===0?{compte:0}:{})})),
  recettes:[
    ['essentiel','.ess',{TITRE:'h3'}],
    ['encadre',['.def','.box.ok-b'],{LABEL:':is(b:first-child,.h)',TON:'var(--encre)'}],
    ['encadre','.box.cas',{LABEL:'.h',TON:'var(--violet)'}],
    ['encadre','.box.memo',{LABEL:'.h',TON:'var(--laiton-2)'}],
    ['serre',':is(.grid2,.cols,.dgoal) :is(.def,.box:not(.piege,.err))',{LABEL:':is(b:first-child,.h)'}],
    ['piege',['.box.piege','.box.err'],{LABEL:'.h'}],
    ['exercice','.exo'],['solution','details.sol',{CORPS:'div'}],
    ['question','main .q',{ENONCE:'b:first-child'}],
    ['option',['.q .opts button','.ng-opts button'],{JUSTE:'.good',FAUX:'.bad'}],
    ['retour','.q .fb'],
    ['outil','.tool'],['segment','.seg'],['puce','.seg button',{ACTIF:'[aria-pressed=true]'}],
  ],
  css:`
:root{--orange:#b85a12;--orange-pale:#fbeee2;--mm1:#f1dcc9;--mm2:#e2bd97}
[data-theme=nuit],.tool{--orange:#f0a263;--orange-pale:#33231a;--mm1:#2a201a;--mm2:#4a3524}
.muted{color:var(--encre-2)}.small{font-size:.9062rem}.num{font-variant-numeric:tabular-nums}.nw{white-space:nowrap}.ov{text-decoration:overline}.warn{color:var(--ko);font-weight:600}
.meta{display:flex;flex-wrap:wrap;gap:.3rem 1.25rem;margin-top:1.25rem;font-size:.9375rem;color:var(--sur-laque-2)}
/* formules */
.mb{text-align:center;line-height:1.9}.mb math{margin:.22em 0}.mc{display:inline-block;max-width:100%}.mq{word-spacing:.75em}.mq2{word-spacing:1.75em}
.fx{overflow-x:auto;overflow-y:hidden;padding:.5rem 0;max-width:100%}.fxi{display:inline-block;max-width:100%;overflow-x:auto;overflow-y:hidden;vertical-align:middle;padding:1px 0}
@media(max-width:30rem){.fx.sm math{font-size:.88em}}@media(max-width:23.5rem){.fx.sm math{font-size:.8em}}
.flip .fm{filter:blur(7px);cursor:pointer;transition:filter .2s}.flip .fm.show{filter:none}
/* sections des pages sans onglets (accueil, calculateurs, formulaire) */
.k-plain{display:grid;gap:3.25rem;padding-top:1rem;container:colonne/inline-size}
.sec:not(details){display:grid;gap:1rem}.sec:not(details)>h3{font-size:1.5rem}.sec:not(details) h4{margin-top:.75rem}
.sec :is(ul,ol){margin:0;padding-left:1.2rem}.sec li+li{margin-top:.35rem}
.grid2{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,16rem),1fr));gap:.25rem 2.25rem}
.def>b:first-child+.small{display:inline}
/* chapitres sur l'accueil */
.cards{border-top:1px solid var(--encre)}
.cards a{display:grid;grid-template-columns:2.5rem minmax(0,1fr) auto;gap:.15rem .5rem;padding:1.05rem 0 1.15rem;border-bottom:1px solid var(--filet);color:var(--encre);text-decoration:none}
.cards a .n{grid-row:1/3;color:var(--encre-3);font-variant-numeric:tabular-nums;padding-top:.15rem}
.cards a b{font-size:1.1875rem;font-stretch:108%;font-weight:640;letter-spacing:-.01em}
.cards a>span:nth-of-type(2){grid-column:2/-1;color:var(--encre-2);font-size:.9688rem;line-height:1.5;max-width:40rem}
.cards a>.small{grid-column:3;grid-row:1;font-weight:600;color:var(--laiton-2)!important}
@media(hover:hover) and (pointer:fine){.cards a:hover b,.park:hover b{color:var(--vert)}}
/* repères de source */
.src{font-size:.875rem;color:var(--encre-3)}
.tag{font-size:.875rem;font-weight:500;color:var(--encre-3)}.tag.ex{color:var(--ko);font-weight:600}
.exo{display:grid;gap:.9rem}.exo>.t{display:flex;flex-wrap:wrap;justify-content:space-between;gap:.25rem 1rem;align-items:baseline}.exo>.t b{font-size:1.125rem;font-stretch:104%;font-weight:640}
details.sol>div{display:grid;gap:.85rem}
.step{display:grid;grid-template-columns:1.5rem minmax(0,1fr);gap:.25rem .5rem;align-items:baseline}.step>i{font-style:normal;font-weight:640;color:var(--vert)}
.work{display:grid;gap:.75rem;background:var(--papier-2);border-radius:var(--r);padding:1.1rem 1.35rem}
/* tableaux de valeurs : nombres à droite */
th,td{text-align:right;white-space:nowrap}:is(td,th).l{text-align:left;white-space:normal}
tr.hl td,td.hl{background:var(--laiton-pale)}td.hl{font-weight:640}tr.tot td{font-weight:640;border-top:1px solid var(--encre)}
/* figures */
.figc{display:grid;gap:1rem;padding:.5rem 0}.k-sb .figc{border-top:1px solid var(--filet-2);padding-top:1.1rem}.figc>.cap{color:var(--encre-2);max-width:44rem}
.fig{position:relative;height:300px}.fig.t{height:360px}.fig.s{height:240px}
.fig>svg{position:absolute;inset:0;width:100%;height:100%;touch-action:none;overflow:visible}
svg text{font:500 13px var(--police);fill:var(--encre-2);paint-order:stroke;stroke:var(--papier);stroke-width:4px;stroke-linejoin:round}svg .ax{stroke:var(--encre-3);stroke-width:1}svg .paper{fill:url(#mm)}
.read{display:flex;flex-wrap:wrap;gap:.35rem 1.75rem;font-size:.9688rem;color:var(--encre-2);font-variant-numeric:tabular-nums}.read b{color:var(--encre)}.read .big{color:var(--encre);font-weight:600}
.row{display:flex;flex-wrap:wrap;gap:.5rem .6rem;align-items:center}.btn.sm{min-height:2.5rem;padding:.3rem .85rem;font-size:.9062rem}
label.ctl{display:grid;gap:.35rem;font-size:.9062rem;font-weight:600;color:var(--encre-2)}
label.chk{display:flex;gap:.65rem;align-items:flex-start;font-size:.9688rem;color:var(--encre-2);cursor:pointer}label.chk span{flex:1 1 auto}
/* instruments */
.tool{display:grid;gap:1.35rem}.tool h3{font-size:1.4375rem}.tool .cols{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.25fr);gap:2rem;align-items:start}@container colonne (max-width:44rem){.tool .cols{grid-template-columns:minmax(0,1fr)}}
textarea{min-height:9.5rem;line-height:1.5}
.kv{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,8.5rem),1fr));gap:0 1.25rem}.kv div{display:grid;padding:.6rem 0 .7rem;border-top:1px solid var(--filet)}.kv small{color:var(--encre-3)}.kv b{font-size:1.1875rem;font-stretch:108%;font-variant-numeric:tabular-nums;letter-spacing:-.01em}.kv .hi b{color:var(--laiton)}
.tool svg .paper{opacity:.13}
/* questions */
.q{display:grid;gap:.9rem}.q>b:first-child{display:block;margin:0}.q .opts{display:grid;gap:.5rem;max-width:44rem}.q .fb{display:none;margin:0}.q.done .fb{display:block}.qgrid{display:grid}
.q .qx{margin:.75rem 0 0;padding:0;list-style:none;display:grid;gap:.4rem}.q .qx li{padding:.55rem .85rem;border-radius:var(--r-s);background:var(--papier-2);margin:0}.q .qx li.g{background:var(--ok-pale)}.q .qx li.b{background:var(--ko-pale)}
.score{font-weight:640;font-size:1.0625rem}
.ng-opts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.5rem}@media(min-width:44rem){.ng-opts{grid-template-columns:repeat(4,minmax(0,1fr))}}.ng-opts button{justify-content:center;font-weight:600}
/* démonstrations pas à pas */
.dsec .k-n{width:2.6rem}.dgoal{display:grid;gap:.35rem;padding-left:0!important}.demo{display:grid;gap:1.1rem}
.demo .steps{margin:0;padding:0;list-style:none;display:grid;counter-reset:e}
.demo .steps>li{display:none;counter-increment:e;position:relative;margin:0;padding:1rem 0 1rem 2.75rem;border-top:1px solid var(--filet);max-width:none}.demo .steps>li::before{content:counter(e);position:absolute;left:0;color:var(--encre-3);font-variant-numeric:tabular-nums}
.demo .steps>li.on{display:block}.demo .steps .why{margin-top:.35rem;font-size:.9375rem;color:var(--encre-2)}
@media(prefers-reduced-motion:no-preference){.demo .steps>li.on{animation:ouvre .24s var(--sortie)}}
.k-steps{margin:0;padding-left:1.3rem}.k-part{margin:2rem 0 .25rem;font-size:1.0625rem;font-weight:640;font-stretch:104%}
.park-list{border-top:1px solid var(--encre)}.park{display:grid;gap:.2rem;padding:.95rem 0;border-bottom:1px solid var(--filet);color:var(--encre);text-decoration:none}.park-t{display:flex;flex-wrap:wrap;justify-content:space-between;gap:.25rem 1rem;align-items:baseline}.park-d{font-size:.9375rem;color:var(--encre-2)}
/* recherche plein texte de la synthèse */
.msrch{position:relative}.msrch input{width:100%;min-height:2.75rem;padding:.4rem .75rem;border:1px solid var(--filet-2);border-radius:var(--r-s);background:var(--papier);color:var(--encre);font:450 1rem/1.3 var(--police)}
.res{list-style:none;margin:.4rem 0 0;padding:0;max-height:50vh;overflow:auto}.res a{display:block;padding:.55rem 0;border-bottom:1px solid var(--filet);color:var(--encre);font-size:.9062rem;line-height:1.35;text-decoration:none}.res a small{display:block;color:var(--encre-3);font-size:.8438rem}.res .none{padding:.6rem 0;color:var(--encre-3);font-size:.9062rem}
.view{display:none}.view.on{display:block}
@media(max-width:37.5rem){.fig{height:260px}.fig.t{height:320px}table{font-size:.875rem}th,td{padding:.45rem .5rem}}
`,
  html({h,element,oter,remplacer,tetes,scene}){
    const pied=element(h,/<footer class="k-foot"/);h=h.slice(0,pied.debut)+h.slice(pied.fin);
    h=oter(h,/<p class="k-avert"/);const motif=element(h,/<svg/);h=oter(h,/<svg/);
    const nav=element(h,/<nav aria-label="Chapitres" class="topbar"/),chips=element(nav.tout,/<div class="k-chips"/).tout,ms=element(nav.tout,/<div class="msrch"/).tout;h=h.slice(0,nav.debut)+h.slice(nav.fin);
    const cache=element(h,/<div hidden=""/);h=h.slice(0,cache.debut)+h.slice(cache.fin);
    const m=element(h,/<main/);let main=m.tout;
    main=tetes(main,'statistique');
    main=remplacer(main,'Cochez « Révisé » à la fin de chaque chapitre','Coche « J’ai maîtrisé ce chapitre » à la fin de chaque chapitre');
    main=remplacer(main,'<div class="k-intro">','<div class="k-intro tete accueil">'+scene('statistique'));
    return{avant:motif.tout,main,rail:`<div hidden>${chips}<button id="mbtn" type="button"></button>${cache.dedans}</div>`,railTete:ms.replace(/placeholder="[^"]*"/,'placeholder="Chercher dans ce cours"'),pied:element(pied.tout,/<p>Synthèse basée/).tout,scripts:h.slice(m.fin).replace(/^[\s\S]*?(?=<script)/,'')}
  }
};
