import{cssExamen}from'../style/examen.mjs';
const CH=['Introduction au droit','Le droit de la preuve','Le droit des sûretés','Le droit des biens','Le droit de propriété','Les droits réels d’usage','Les obligations et les contrats'];
export default {
  onglet:'Droit civil',court:'Droit civil',debut:'#accueil',vide:'7 chapitres',
  desc:'Synthèse interactive de droit civil, bac 1 ingénieur de gestion : introduction au droit, preuve, sûretés, biens, propriété, droits réels d’usage, obligations. Exercices résolus, QCM corrigés et fiches.',
  liens:[['/cours/droit-civil-examens/','examen','Questions d’examens'],['/videos/#droit','video','74 vidéos de droit civil']],
  plan:[{h:'#accueil',vue:'accueil',t:'Accueil',compte:0},...CH.map((t,i)=>({h:'#c'+(i+1),vue:'c'+(i+1),n:i+1,t})),{h:'#annexes',vue:'annexes',t:'Annexes',compte:0}],
  alias:{ex:'var(--vert)',exb:'var(--vert-pale)',cp:'var(--violet)',cpb:'var(--violet-pale)',pg:'var(--rouge)',er:'var(--laiton-2)',mut:'var(--encre-2)',ink:'var(--encre)',okb:'var(--ok-pale)',kob:'var(--ko-pale)',acc:'var(--vert)',line:'var(--filet)',soft:'var(--papier-2)',bg:'var(--papier)'},
  recettes:[
    ['essentiel','.ess',{TITRE:'b'}],
    ['encadre','.box.ex',{LABEL:'b:first-child',TON:'var(--vert)'}],
    ['encadre','.box.cp',{LABEL:'b:first-child',TON:'var(--violet)'}],
    ['encadre','.box.meth',{LABEL:'b:first-child',TON:'var(--encre)'}],
    ['encadre','.box.err',{LABEL:'b:first-child',TON:'var(--laiton-2)'}],
    ['encadre','.art',{LABEL:'span:first-child',TON:'var(--encre-3)'}],
    ['piege','.box.pg',{LABEL:'b:first-child'}],
    ['exercice','.exo'],['solution','.exo details',{CORPS:'div'}],
    ['question','main .q',{ENONCE:'.qq'}],['option','.opt',{JUSTE:'.ok',FAUX:'.ko'}],['retour','.q .fb'],
    ['outil','.tool'],['resultat','.tool .out'],
  ],
  css:cssExamen+`
.k-plain,.k-intro+.k-wrap{display:grid;gap:1rem}
/* accueil : chapitres */
.cards{border-top:1px solid var(--encre);margin-bottom:3.5rem}
.card{display:grid;grid-template-columns:minmax(0,1fr) 7.5rem;gap:.2rem 1.5rem;align-items:baseline;padding:1.05rem 0 1.15rem;border-bottom:1px solid var(--filet);color:var(--encre);text-decoration:none}
.card span{grid-column:1;color:var(--encre-2);font-size:.9688rem;line-height:1.5;max-width:40rem}.card span:first-child{font-size:.9062rem;color:var(--encre-3)}
.card b{grid-column:1;font-size:1.1875rem;font-stretch:108%;font-weight:640;letter-spacing:-.01em}
.card em{grid-column:2;grid-row:1;font-style:normal;font-size:.9062rem;color:var(--encre-3);text-align:right;font-variant-numeric:tabular-nums}
.meter{grid-column:2;grid-row:2;height:3px;border-radius:2px;background:var(--filet);overflow:hidden}.meter>div{height:100%;background:var(--laiton);transition:width .4s var(--sortie)}
@media(hover:hover) and (pointer:fine){.card:hover b{color:var(--vert)}}
.mode{display:grid;gap:1rem}.mode ol{margin:0;padding-left:1.35rem;display:grid;gap:.5rem;max-width:var(--mesure)}
.legend{display:flex;flex-wrap:wrap;gap:.35rem 1.5rem;list-style:none;margin:.25rem 0 .25rem;padding:0 0 0 1.35rem;font-size:.9375rem;font-weight:600}.legend li{border:0 solid;border-bottom-width:2px;padding-bottom:.1rem}
/* état du chapitre */
.tete .status{order:4;margin-top:.35rem;font-size:.9062rem;color:var(--sur-laque-2)}.tete .status .mast{display:none}
.pill{font-size:.9375rem;color:var(--encre-2);font-variant-numeric:tabular-nums}.tete .pill{color:inherit}
.k-pager .done{grid-column:1/-1;grid-row:1;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:.25rem 1.5rem;min-height:4.25rem;border-bottom:1px solid var(--filet)}
.mast{display:flex;align-items:center;gap:.75rem;min-height:2.75rem;font-weight:600;cursor:pointer}.mast input{width:1.5rem;height:1.5rem}
/* corps de chapitre */
.k-panel>h3,.k-sb h3{margin-top:2.5rem}.k-panel>h3:first-child{margin-top:0}
.k{font-weight:660}
.scroll{margin-block:.25rem}
.tb th:first-child,.tb td:first-child{min-width:7rem}
.legal{color:var(--encre-2)}
/* arbre des droits réels : une racine, trois branches */
.tree{display:grid;gap:0;margin-block:1.5rem!important;font-size:.9688rem}
.tree .root{justify-self:center;font-weight:660;font-stretch:108%;padding-bottom:.75rem;position:relative}.tree .root::after{content:"";position:absolute;left:50%;bottom:0;width:1px;height:.6rem;background:var(--encre)}
.tree .row{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,11rem),1fr));gap:0 1.5rem;border-top:1px solid var(--encre)}
.tree .grp{padding-top:.8rem;display:grid;align-content:start}.tree .grp>b{margin-bottom:.35rem}.tree .leaf{padding:.4rem 0;border-top:1px solid var(--filet);color:var(--encre-2)}
/* pyramide des sources */
.pyr{display:grid;gap:3px;margin-block:1.5rem!important}.pyr div{margin-inline:auto;padding:.6rem .75rem;border-radius:3px;background:var(--laque);color:var(--sur-laque);font-size:.9375rem;font-weight:600;line-height:1.35;text-align:center;min-width:min(100%,15rem)}.pyr div.l{background:var(--papier-3);color:var(--encre)}
[data-theme=nuit] .pyr div:not(.l){background:var(--papier-3);box-shadow:inset 0 0 0 1px var(--filet-2)}[data-theme=nuit] .pyr div.l{background:var(--papier-2)}
.split{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 2.25rem;border-top:1px solid var(--encre)}.split>div{padding:.9rem 0 1rem}.split>div>b:first-child{display:block;margin-bottom:.3rem;font-size:1.0625rem;font-weight:650;font-stretch:104%}
/* exercices */
.exo{display:grid;gap:.85rem}.exo .o{font-size:.9062rem;color:var(--encre-3)}.exo details>div{display:grid;gap:.75rem}
.opts{display:grid;gap:.5rem;max-width:44rem}
.fb ul{list-style:none;margin:.6rem 0 0;padding:0!important;display:grid;gap:.15rem}.fb li{position:relative;padding:.25rem 0 .25rem 1.75rem}.fb li::before{content:"";position:absolute;left:0;top:.5em;width:1rem;height:1rem;background:var(--ko);-webkit-mask:var(--ic-croix) center/contain no-repeat;mask:var(--ic-croix) center/contain no-repeat}.fb li.y::before{background:var(--ok);-webkit-mask-image:var(--ic-coche);mask-image:var(--ic-coche)}.fb .v{font-weight:660;color:var(--encre)}
.qbar{display:flex;flex-wrap:wrap;gap:.75rem 1rem;align-items:center;margin:0 0 1.5rem!important}.qbar .sc{font-size:1.1875rem;font-weight:640;font-variant-numeric:tabular-nums}
.btn:not(.p){background:transparent;border-color:var(--filet-2);color:var(--encre)}
@media(hover:hover) and (pointer:fine){.btn:not(.p,[disabled]):hover{background:var(--papier-3);border-color:var(--encre)}}
/* fiches : recto papier, verso laque */
.flash{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,15.5rem),1fr));gap:.75rem}
.fc{display:flex;flex-direction:column;align-items:flex-start;justify-content:space-between;gap:.75rem;min-height:9.5rem;padding:1.1rem 1.2rem;border:1px solid var(--filet-2);border-radius:var(--r);background:var(--papier);color:var(--encre);font:400 .9688rem/1.5 var(--police);text-align:left;cursor:pointer;transition:background-color .2s ease,border-color .2s ease,color .2s ease,transform .14s var(--sortie)}
.fc b{font-size:1.125rem;font-stretch:106%;font-weight:650;line-height:1.3}.fc small{color:var(--encre-3);font-size:.875rem}.fc:active{transform:scale(.985)}
.fc[aria-pressed=true]{background:var(--laque);border-color:var(--laque);color:var(--sur-laque)}.fc[aria-pressed=true] small{color:var(--sur-laque-2)}
@media(hover:hover) and (pointer:fine){.fc:hover{border-color:var(--encre)}}
/* calculateurs */
.tool{display:grid;gap:1.1rem;margin-bottom:1.25rem}.tool>b:first-child{font-size:1.375rem;font-weight:640;font-stretch:112%;letter-spacing:-.015em;line-height:1.25}.tool .note{color:var(--encre-2);font-size:.9688rem;margin-top:-.7rem}
.fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,14rem),1fr));gap:1rem 1.25rem}.fields label{display:grid;gap:.4rem;align-content:end;font-size:.9062rem;font-weight:600;color:var(--encre-2)}
.rows{display:grid;gap:.6rem}.rows .r{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1.2fr) minmax(0,1fr) minmax(0,1fr) 2.75rem;gap:.5rem;align-items:center}.rows .r button{width:2.75rem;height:2.75rem;border-radius:var(--r-s);border:1px solid var(--filet-2);background:transparent;cursor:pointer}
.out{display:grid;gap:.5rem;margin-top:0}
.k-toollink a{display:inline-flex;align-items:center;min-height:2.75rem;font-weight:600;font-size:.9375rem}
/* annexes */
.annexe{display:grid;gap:1.25rem}.annexe td:last-child{white-space:nowrap}.annexe h3{margin-top:2.5rem;scroll-margin-top:6rem}
.toc{display:flex;flex-wrap:wrap;gap:.25rem 1.75rem}.toc a{min-height:2.75rem;display:inline-flex;align-items:center;font-weight:600}
.erl{margin:0;padding-left:1.35rem}.erl li{margin:.5rem 0}
.gl{margin:0;border-top:1px solid var(--encre)}.gl>div{display:grid;grid-template-columns:minmax(0,15rem) minmax(0,1fr);gap:.15rem 1.75rem;padding:.75rem 0;border-bottom:1px solid var(--filet)}.gl dt{font-weight:640}.gl dd{margin:0;color:var(--encre-2)}
@media(max-width:40rem){
 .split,.gl>div{grid-template-columns:minmax(0,1fr)}.split>div+div{border-top:1px solid var(--filet)}
 .card{grid-template-columns:minmax(0,1fr) auto}.card .meter{grid-column:1/-1;grid-row:auto}
 .rows .r{grid-template-columns:minmax(0,1fr) minmax(0,1fr);padding-bottom:.75rem;border-bottom:1px solid var(--filet)}
 .pyr div{min-width:min(100%,17rem)}
}`,
  html({h,element,remplacer,tetes,scene,sansDouble}){
    const nav=element(h,/<nav[^>]*class="topbar"/),chips=element(nav.tout,/<div[^>]*id="chips"/).tout,gprog=(element(nav.tout,/<\w+[^>]*id="gprog"/)||{tout:''}).tout;
    const m=element(h,/<main/),pied=element(h,/<footer class="k-foot"/);
    let main=tetes(sansDouble(m.tout),'droit-civil');
    // accueil : en-tête, puis liste des chapitres et mode d'emploi sur papier
    main=remplacer(main,/<div class="k-wrap k-intro">([\s\S]*?)(<div class="cards" id="cards">)/,(x,a,b)=>`<div class="tete accueil">${scene('droit-civil')}<div class="k-wrap">${a}</div></div><div class="k-wrap k-plain">${b}`);
    // annexes : bandeau noir pour le titre, contenu sur papier
    main=remplacer(main,/<div class="k-wrap k-chead k-annex">([\s\S]*?<\/h2>)/,(x,a)=>`<div class="tete">${scene('droit-civil')}<div class="k-wrap">${a}</div></div><div class="k-wrap annexe">`);
    main=main.replace(/ style="font-size:26px;margin:28px 0 10px;border-top:2px solid var\(--ink\);padding-top:6px"/g,'');
    return{main,rail:`<div hidden>${chips}${gprog}</div>`,pied:element(pied.tout,/<p>Synthèse basée/).tout,scripts:h.slice(pied.fin).replace(/^[\s\S]*?(?=<script)/,'')}
  }
};
