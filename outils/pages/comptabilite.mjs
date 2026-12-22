const CH=['Les comptes annuels','Création de société, bilan et résultat','Les outils comptables','La TVA','Stocks et rémunérations','Actifs immobilisés','Opérations de fin d’exercice'];
export default {
  onglet:'Comptabilité générale 1',court:'Comptabilité générale',debut:'#accueil',vide:'7 chapitres',
  desc:'Synthèse interactive de comptabilité générale 1, bac 1 ingénieur de gestion : bilan, journal, TVA, stocks, salaires, immobilisés, fin d’exercice. Écritures types, exercices corrigés, quiz et calculateurs.',
  plan:[{h:'#accueil',vue:'v-accueil',t:'Accueil',compte:0},...CH.map((t,i)=>({h:'#ch'+(i+1),vue:'v-ch'+(i+1),n:i+1,t})),{h:'#cartes',vue:'v-cartes',t:'Cartes d’écritures',compte:0},{h:'#pcmn',vue:'v-pcmn',t:'Plan comptable (PCMN)',compte:0}],
  alias:{red:'var(--ko)','k-bad':'var(--ko)','k-ok':'var(--ok)','k-acc':'var(--vert)','k-acc-ink':'var(--vert-2)','k-mute':'var(--encre-2)','k-line':'var(--filet)','k-ink':'var(--encre)'},
  recettes:[
    ['cle','.key'],['piege','.pit',{LABEL:'h4'}],
    ['exercice','.ex'],['solution','.ex details',{CORPS:'div'}],
    ['question','.qq',{ENONCE:'p:not(.fb)'}],['option',['.qq .opts button','.dopts button'],{JUSTE:'.ok',FAUX:'.ko'}],
    ['outil',['.tool','.drill','.flash']],
    ['segment','#fc-filter'],['puce','#fc-filter button',{ACTIF:'[aria-pressed=true]'}],
  ],
  css:`
.view{display:none}.view.on{display:block}
.small{font-size:.9062rem}.mute{color:var(--encre-2)}.row{display:flex;flex-wrap:wrap;gap:.6rem 1rem;align-items:center}
.accueil-c{display:grid;gap:3.5rem}.accueil-c h3{font-size:1.5rem;margin-bottom:.75rem}
/* le parcours : d'un bilan à l'autre */
.route{list-style:none;padding:0;border-top:1px solid var(--encre)}.route li{border-bottom:1px solid var(--filet)}
.route a{display:grid;grid-template-columns:2rem minmax(0,1fr) auto;gap:.5rem;align-items:baseline;padding:.95rem 0 1.05rem;color:var(--encre);text-decoration:none}
.route .dot{color:var(--encre-3);font-variant-numeric:tabular-nums}.route b{display:block;font-size:1.1875rem;font-stretch:108%;font-weight:640;letter-spacing:-.01em;line-height:1.35}.route small{display:block;margin-top:.1rem;color:var(--encre-2);font-size:.9688rem;line-height:1.5}
.route .term b{font-size:1rem;font-stretch:100%;letter-spacing:0}.route .term{background:none}.route .term .dot{align-self:center;width:.55rem;height:.55rem;border-radius:50%;background:var(--laiton)}
.route .tick{font-size:.9062rem;font-weight:600;color:var(--laiton-2)}.route li.ok .tick::after{content:"maîtrisé"}
@media(hover:hover) and (pointer:fine){.route a:hover b{color:var(--vert)}}
.rules{list-style:none;padding:0;counter-reset:r}.rules li{counter-increment:r;display:grid;grid-template-columns:2rem minmax(0,1fr);gap:.5rem;padding:.8rem 0;border-top:1px solid var(--filet)}.rules li::before{content:counter(r);color:var(--encre-3);font-variant-numeric:tabular-nums}.rules li>span{max-width:var(--mesure)}
.dates{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,15rem),1fr));gap:.5rem 2rem;margin-top:1.25rem}
.body{padding-top:0}
/* nombres et journal */
td.n,th.n{text-align:right;white-space:nowrap}td.n:first-child{text-align:left}
tr.tot td{border-top:1px solid var(--encre);border-bottom:0;font-weight:660}tr.sub td{font-weight:620}
.jt{margin-top:1.5rem;font-size:.9688rem;font-weight:620}.jt+*{margin-top:.35rem!important}
.jr{border-top:1px solid var(--encre)}.jr thead th{border-bottom-color:var(--filet-2)}
.cols>div>*+*{margin-top:1rem}
.jr td.acc{width:5.5rem;white-space:nowrap;font-weight:620}.jr td.lab{width:auto}
.jr tr.cr td.lab{padding-left:2.25rem}
.jr :is(td,th).n{width:7.5rem;padding-inline:.75rem;border-left:1px solid var(--filet)}.jr :is(td,th).n:last-child{padding-right:0}
.jr tr.op td{padding-top:1rem;font-weight:620;color:var(--encre-2);background:none}
.jr .bad{color:var(--ko)}
pre.je{margin:0;white-space:pre-wrap;font:400 .9375rem/1.6 var(--police);font-variant-numeric:tabular-nums;background:var(--papier-3);padding:.9rem 1.1rem;border-radius:var(--r-s);overflow-x:auto}
.cols{display:grid;gap:1.25rem 2.25rem;align-items:start}@container colonne (min-width:46rem){.cols{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}}
.bilan{display:grid;gap:1rem 2.25rem;grid-template-columns:minmax(0,1fr) minmax(0,1fr)}.bilan tr.chg td{background:var(--laiton-pale)}
.bilan tr.chg td:first-child{box-shadow:-.5rem 0 0 var(--laiton-pale)}.bilan tr.chg td:last-child{box-shadow:.5rem 0 0 var(--laiton-pale)}
/* comptes en T */
.tees{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,10rem),1fr));gap:1.5rem 2rem;margin-block:1.5rem!important}
.tee{text-align:center}.tee>b{display:block;padding-bottom:.45rem;border-bottom:2px solid var(--encre);font-size:1.0625rem;font-weight:650}.t2{display:grid;grid-template-columns:1fr 1fr}.t2 span{padding:.6rem .25rem .7rem;font-size:.9062rem;color:var(--encre-2)}.t2 span:first-child{border-right:2px solid var(--encre)}.t2 big{display:block;font-size:1.75rem;font-weight:600;line-height:1.1;color:var(--encre-3)}.t2 span.up{color:var(--encre);font-weight:600}.t2 span.up big{color:var(--vert)}.tee small{display:block;margin-top:.35rem;color:var(--encre-2);font-size:.875rem}
/* résultats de calcul */
.kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,10.5rem),1fr));gap:0 1.5rem}.kpi{display:grid;align-content:start;padding:.7rem 0 .8rem;border-top:1px solid var(--filet-2)}.kpi span{font-size:.9062rem;color:var(--encre-2);line-height:1.35}.kpi b{font-size:1.25rem;font-stretch:108%;font-weight:640;font-variant-numeric:tabular-nums;white-space:nowrap;letter-spacing:-.01em}.kpi.hi b{color:var(--laiton)}
/* exercices, quiz, entraînement */
.ex{display:grid;gap:.85rem}.lvl{margin-left:.4rem;font-size:.9062rem;font-weight:500;color:var(--encre-3);font-stretch:100%;letter-spacing:0;white-space:nowrap}.ex details>div{display:grid;gap:.85rem}.ex .key{font-size:1.0625rem}
.quiz{display:grid}.opts{display:grid;gap:.5rem;max-width:44rem}.fb{margin-top:.9rem;max-width:44rem;font-size:.9688rem;color:var(--encre-2)}.score{font-weight:640;font-variant-numeric:tabular-nums}
:is(.tool,.drill,.flash){display:grid;gap:1.1rem;margin-bottom:1.25rem}:is(.tool,.drill,.flash)>.row:first-child{justify-content:space-between}
.tool h4{font-size:1.375rem;font-stretch:112%;font-weight:640;letter-spacing:-.015em}
.fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,11rem),1fr));gap:1rem 1.25rem}
:is(.fields,.tool,.drill) label:not(.k-done,.chk),.fields label{display:grid;gap:.4rem;align-content:end;font-size:.9062rem;font-weight:600;color:var(--encre-2)}
.out{display:grid;gap:.85rem;font-variant-numeric:tabular-nums}.big{font-size:clamp(1.5rem,1.25rem + 1.1vw,2.125rem);font-weight:640;font-stretch:112%;letter-spacing:-.02em;line-height:1.15}
.fam{font-size:.9062rem;font-weight:600;color:var(--laiton-2)}
.drill .prompt{min-height:2.6em;font-size:clamp(1.25rem,1.1rem + .7vw,1.5625rem);font-weight:620;font-stretch:106%;line-height:1.3;letter-spacing:-.01em}
.dopts{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,11.5rem),1fr));gap:.5rem}
.flash .q{min-height:3.9em;font-size:clamp(1.25rem,1.1rem + .9vw,1.6875rem);font-weight:620;font-stretch:106%;line-height:1.3;letter-spacing:-.01em;max-width:none}
.flash .btn{justify-self:start}
#fc-filter{margin:0 0 1.5rem!important}
#stk-tab :is(input,select){min-width:5.5rem}
/* plan comptable */
.pcl td:first-child{width:6rem;white-space:nowrap;font-weight:600}.pcl tr.c1 td{font-weight:660;border-bottom-color:var(--filet-2);padding-top:1.1rem}
#v-pcmn .fields{margin:0 0 1.5rem!important}
.cols .jr{font-size:.9062rem}.cols .jr td.acc{width:3.5rem}.cols .jr :is(td,th).n{width:5.35rem;padding-inline:.5rem}.cols .jr :is(td,th).n:last-child{padding-right:0}.cols .jr tr.cr td.lab{padding-left:1.1rem}
@media(max-width:40rem){.bilan{grid-template-columns:minmax(0,1fr)}.jr{font-size:.875rem}.jr td.acc{width:3.4rem}.jr tr.cr td.lab{padding-left:.9rem}.jr :is(td,th).n{width:4.75rem;padding-inline:.4rem}.jr :is(th,td){padding-block:.5rem}}
@media(max-width:40rem){
 .stack thead{display:none}.stack tr{display:grid;padding:.75rem 0;border-bottom:1px solid var(--filet)}.stack td{display:flow-root;border:0;padding:.2rem 0 .2rem 8em;text-align:left;white-space:normal}.stack td::before{content:attr(data-l);float:left;width:7.5em;margin-left:-8em;font-weight:600;color:var(--encre-3);font-size:.875rem}.stack td:empty{display:none}
}`,
  html({h,element,remplacer,tetes,scene}){
    const nav=element(h,/<nav[^>]*class="topbar"/),chips=element(nav.tout,/<div[^>]*id="chips"/).tout,m=element(h,/<main/),pied=element(h,/<footer class="k-foot"/);
    let main=tetes(m.tout,'comptabilite');
    main=main.replace(/<header class="chead">\s*<div class="wrap"[^>]*>/g,`<header class="chead tete">${scene('comptabilite')}<div class="wrap">`);
    const he=element(main,/<div class="wrap hero"/),t=element(he.tout,/<div class="t"/),reste=he.dedans.slice(he.dedans.indexOf(t.tout)+t.tout.length);
    main=main.slice(0,he.debut)+`<div class="tete accueil">${scene('comptabilite')}<div class="wrap">${t.dedans}</div></div><div class="wrap accueil-c">${reste}</div>`+main.slice(he.fin);
    return{main,rail:`<div hidden>${chips}</div>`,pied:element(pied.tout,/<p>Synthèse basée/).tout,scripts:h.slice(pied.fin).replace(/^[\s\S]*?(?=<script)/,'')}
  }
};
