import{cssExamen}from'../style/examen.mjs';
const CH=['Introduction au droit','Le droit de la preuve','Le droit des sûretés','Le droit des biens','Le droit de propriété','Droits réels d’usage et sûretés réelles','Les obligations et les contrats'];
export default {
  onglet:'Droit civil : schémas et examens blancs',court:'Droit civil : examens',debut:'#accueil',vide:'7 parties',
  desc:'Droit civil en schémas, exercices corrigés et examens blancs : 7 parties, un examen de 15 questions par partie et trois examens généraux de 30 questions, chaque réponse expliquée.',
  liens:[['/cours/droit-civil/','livre','Synthèse de droit civil'],['/videos/#droit','video','74 vidéos de droit civil']],
  plan:[{h:'#accueil',vue:'v-accueil',t:'Accueil',compte:0},...CH.map((t,i)=>({h:'#p'+(i+1),vue:'v-p'+(i+1),n:i+1,t})),{h:'#examens',vue:'v-examens',t:'Examens blancs',compte:0}],
  alias:{'k-ok':'var(--ok)','k-ok-soft':'var(--ok-pale)','k-acc':'var(--vert)','k-acc-soft':'var(--vert-pale)','k-acc-ink':'var(--vert-2)','k-bad':'var(--ko)','k-bad-soft':'var(--ko-pale)','k-ink':'var(--encre)','k-bg':'var(--papier)','k-mute':'var(--encre-2)','k-surface':'var(--papier-2)','k-line':'var(--filet-2)'},
  recettes:[
    ['encadre','.eg',{LABEL:'.lb',TON:'var(--vert)'}],
    ['encadre','.cp',{LABEL:'.lb',TON:'var(--violet)'}],
    ['encadre','.meth',{LABEL:'.lb',TON:'var(--encre)'}],
    ['encadre','.err',{LABEL:'.lb',TON:'var(--laiton-2)'}],
    ['piege','.pit',{LABEL:'h4'}],['cle','.key'],
    ['exercice','.ex'],['solution','.ex details',{CORPS:'div'}],
    ['question','.qq',{ENONCE:'p:not(.fb)'}],['option',['.qq .opts button','.dopts button'],{JUSTE:'.ok',FAUX:'.ko'}],
    ['outil','.tool'],['resultat','.tool .out'],
  ],
  css:cssExamen+`
.view{display:none}.view.on{display:block}
.k-more{margin:0 0 1rem;border-block:1px solid var(--filet)}.k-more>summary{display:flex;align-items:center;gap:.6rem;min-height:3.25rem;list-style:none;font-weight:620;cursor:pointer}.k-more>summary::-webkit-details-marker{display:none}.k-more>summary::after{content:"";width:1.1rem;height:1.1rem;margin-left:auto;background:var(--encre-3);-webkit-mask:var(--ic-bas) center/contain no-repeat;mask:var(--ic-bas) center/contain no-repeat;transition:transform .22s var(--sortie)}.k-more[open]>summary::after{transform:rotate(180deg)}
.k-more :is(ol,ul){padding:.25rem 0 1.5rem 1.3rem;max-width:var(--mesure)}.k-more li+li{margin-top:.5rem}
.k-psub+p{max-width:var(--mesure);margin-bottom:1rem}
.k-panel h3.st{margin:2.25rem 0 .6rem;font-size:1.25rem}.k-panel>h3.st:first-child{margin-top:0}
.k-sb li+li{margin-top:.4rem}
/* parties sur l'accueil */
.map{border-top:1px solid var(--encre)}
.pc{display:grid;grid-template-columns:minmax(0,1fr) 13rem;gap:.2rem 1.75rem;align-items:baseline;padding:1.05rem 0 1.15rem;border-bottom:1px solid var(--filet);color:var(--encre);text-decoration:none}
.pc .meta{font-size:.9062rem;color:var(--encre-3)}.pc h3{grid-column:1;font-size:1.1875rem;font-stretch:108%}.pc p{grid-column:1;color:var(--encre-2);font-size:.9688rem;line-height:1.5}
.pc .st{grid-column:2;grid-row:1;display:flex;justify-content:flex-end;gap:.25rem 1rem;flex-wrap:wrap;font-size:.9062rem;color:var(--encre-3);text-align:right}.pc .st .y{color:var(--ok);font-weight:600}
.bar{grid-column:2;grid-row:2;height:3px;border-radius:2px;background:var(--filet);overflow:hidden}.bar>i{display:block;height:100%;background:var(--laiton)}
@media(hover:hover) and (pointer:fine){.pc:hover h3{color:var(--vert)}}
.errl{list-style:none;padding:0!important;max-width:none!important}.errl li{padding:.75rem 0;border-top:1px solid var(--filet);max-width:none}.errl a{font-weight:600}
/* schémas */
.sch{border-top:1px solid var(--encre);padding:.9rem 0 .75rem}.sch>figcaption{margin-bottom:1.1rem;font-weight:640;font-size:1rem;line-height:1.4}
.sch svg{display:block;width:100%;height:auto;max-width:40rem}.sch svg text{font-family:var(--police);fill:var(--encre)}
.nd{padding:.65rem .8rem;border-radius:var(--r-s);background:var(--papier-2);font-size:.9375rem;line-height:1.4;text-align:left}
.nd small{display:block;margin-top:.2rem;font-size:.875rem;line-height:1.4;color:var(--encre-2)}
.nd.k{background:var(--laque);color:var(--sur-laque);font-weight:640}.nd.k small{color:var(--sur-laque-2);font-weight:400}[data-theme=nuit] .nd.k{background:var(--papier-3)}
.nd.a{background:var(--vert-pale);font-weight:600}.nd.a small{font-weight:400}.nd.g{background:var(--ok-pale)}.nd.r{background:var(--ko-pale)}
.tree{display:grid;justify-items:center}.tree>.nd{min-width:46%;text-align:center}.tree .tv{width:1px;height:.9rem;background:var(--encre)}
.tree .tc{display:grid;grid-template-columns:repeat(var(--n,3),minmax(0,1fr));gap:.6rem;width:100%;padding-top:.9rem;position:relative}
.tree .tc::after{content:"";position:absolute;top:0;height:1px;background:var(--encre);left:calc(50%/var(--n,3));right:calc(50%/var(--n,3))}
.tree .tc>div{position:relative;display:grid;gap:.35rem;align-content:start}.tree .tc>div::before{content:"";position:absolute;top:-.9rem;left:50%;width:1px;height:.9rem;background:var(--encre)}
.flow{display:flex;flex-direction:column;align-items:stretch}.flow>.ar{display:flex;align-items:center;gap:.5rem;align-self:flex-start;min-height:1.75rem;padding-left:1rem;color:var(--encre-2);font-size:.875rem}.flow>.ar::before{content:"";width:1rem;height:1rem;background:currentColor;-webkit-mask:var(--ic-droite) center/contain no-repeat;mask:var(--ic-droite) center/contain no-repeat;transform:rotate(90deg)}.flow>.ar[data-l]::after{content:attr(data-l)}
.vs{display:grid;grid-template-columns:repeat(var(--n,2),minmax(0,1fr));gap:.6rem}.vs>div:not(.nd){display:grid;gap:.35rem;align-content:start}
@container colonne (min-width:44rem){.flow.h{flex-direction:row;align-items:center}.flow.h>.nd{flex:1}.flow.h>.ar{align-self:center;flex-direction:column;justify-content:center;padding:0 .5rem;gap:.15rem;text-align:center}.flow.h>.ar::before{transform:none}}
@media(max-width:40rem){.tree .tc.m1{--n:1!important;border-top:1px solid var(--encre)}.tree .tc.m1::after,.tree .tc.m1>div::before{display:none}.vs.m1,.vs:not(.keep)[style*='--n:3'],.vs:not(.keep)[style*='--n:4']{grid-template-columns:minmax(0,1fr)}.nd{font-size:.9062rem;padding:.55rem .65rem}.pc{grid-template-columns:minmax(0,1fr)}.pc .st,.bar{grid-column:1;grid-row:auto;justify-content:flex-start}}
.pyr{display:grid;gap:3px;justify-items:center}.pyr>div{width:var(--w);padding:.6rem .7rem;border-radius:3px;background:var(--papier-3);text-align:center;font-size:.9375rem;font-weight:620;line-height:1.35}.pyr>div:first-child{background:var(--laque);color:var(--sur-laque)}.pyr>div:first-child small{color:var(--sur-laque-2)}.pyr>div small{display:block;font-weight:400;font-size:.875rem;color:var(--encre-2)}@media(max-width:40rem){.pyr>div{width:calc(var(--w) + 14%);max-width:100%}}
.tl{position:relative;margin:3.25rem 6px 5.5rem;height:2px;background:var(--filet-2)}.tl>i{position:absolute;top:-6px;width:14px;height:14px;border-radius:50%;background:var(--vert);transform:translateX(-50%);left:var(--x)}.tl>span{position:absolute;transform:translateX(-50%);left:var(--x);width:44%;text-align:center;line-height:1.35;font-size:.9062rem;color:var(--encre-2)}.tl>span.u{bottom:14px;font-weight:640;color:var(--encre)}.tl>span.d{top:14px}.tl>b{position:absolute;top:0;height:2px;background:var(--encre);left:var(--x);width:var(--w)}
.bars{display:grid;gap:1.1rem}.bars>div{display:grid;gap:.4rem}.bars b.t{font-size:.9375rem;font-weight:620}.bars .tr{display:flex;gap:3px;align-items:stretch}.bars .tr>span{flex:var(--f);padding:.55rem .35rem;border-radius:3px;font-size:.875rem;line-height:1.3;text-align:center;background:var(--vert-pale)}.bars .tr>span.x{background:var(--ko-pale);color:var(--ko);text-decoration:line-through}.bars .tr>span.p{background:var(--papier-3);color:var(--encre-2)}.bars .tr>i{width:3px;background:var(--ko)}
/* exercices */
.ex{display:grid;gap:.85rem}.lvl{margin-left:.4rem;font-size:.9062rem;font-weight:500;font-stretch:100%;color:var(--encre-3);letter-spacing:0;white-space:nowrap}.ex details>div{display:grid;gap:.75rem}
.quiz{display:grid}.opts{display:grid;gap:.5rem;max-width:44rem}.fb{margin-top:.9rem;max-width:44rem;font-size:.9688rem;color:var(--encre-2)}
/* examens blancs */
.xm{display:grid;gap:1.25rem}
.xstart{color-scheme:dark;LAQUE;display:grid;gap:.85rem;padding:clamp(1.25rem,3vw,1.85rem);background:var(--papier);color:var(--encre);border-radius:var(--r-l);justify-items:start}.xstart h4{font-size:1.375rem;font-stretch:112%;letter-spacing:-.015em}.xstart .k-done{min-height:2.75rem;border:0;font-weight:500}
.xbar{position:sticky;top:calc(var(--barre) + var(--xoff,0px));z-index:12;display:flex;flex-wrap:wrap;gap:.35rem 1.25rem;align-items:center;padding:.6rem 0;background:var(--papier);border-bottom:1px solid var(--encre)}.xbar .tm{font-size:1.1875rem;font-weight:660;font-variant-numeric:tabular-nums}.xbar .tm.low{color:var(--ko)}.xbar .ct{flex:1;font-size:.9375rem;color:var(--encre-2)}.xbar .msg{flex-basis:100%;font-size:.9375rem;color:var(--ko)}
.qq .qn{display:block;margin-bottom:.25rem;font-size:.9062rem;font-weight:500;color:var(--encre-3)}.opts button b{font-weight:640;color:var(--encre-3)}.opts button.sel{border-color:var(--encre);background:var(--papier-3);box-shadow:inset 0 0 0 1px var(--encre)}
.xpl{list-style:none;padding:0!important;margin-top:.9rem;display:grid;gap:.35rem;font-size:.9688rem}.xpl li{margin:0;padding:.55rem .85rem;border-radius:var(--r-s);background:var(--papier-2);max-width:44rem}.xpl li.y{background:var(--ok-pale)}
.xres{display:grid;gap:.75rem;padding:1.5rem 0;border-block:1px solid var(--laiton)}.xres .big{font-size:clamp(2rem,1.5rem + 2vw,3rem);font-weight:640;font-stretch:115%;letter-spacing:-.025em;line-height:1.05}
.qq.hid{display:none}
/* outils */
.tool{display:grid;gap:1.1rem}.tool>h4{font-size:1.375rem;font-stretch:112%;font-weight:640;letter-spacing:-.015em}.tool .note{margin-top:-.6rem;color:var(--encre-2);font-size:.9688rem}
.tool .fg{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,14rem),1fr));gap:1rem 1.25rem}.tool label:not(.k-done){display:grid;gap:.4rem;align-content:end;font-size:.9062rem;font-weight:600;color:var(--encre-2)}
.tool .out{display:grid;gap:.4rem;margin-top:0}.tool .rows{display:grid;gap:.6rem}.tool .r{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr) minmax(0,1fr) 2.75rem;gap:.5rem;align-items:end}.tool .r button{width:2.75rem;height:2.75rem;padding:0;border:1px solid var(--filet-2);border-radius:var(--r-s);background:transparent;cursor:pointer}
@media(max-width:40rem){.tool .r{grid-template-columns:minmax(0,1fr) minmax(0,1fr);padding-bottom:.75rem;border-bottom:1px solid var(--filet)}}
`,
  html({h,element,remplacer,sortirTetes}){
    const nav=element(h,/<nav[^>]*class="topbar"/),chips=element(nav.tout,/<div[^>]*id="chips"/).tout,m=element(h,/<main/),pied=element(h,/<footer class="k-foot"/);
    let main=sortirTetes(m.tout,'droit-civil-examens');
    main=remplacer(main,'Les encadrés verts sont des exemples concrets, les violets des cas particuliers, les jaunes des erreurs du syllabus corrigées.','Les exemples concrets ont un libellé vert, les cas particuliers un libellé violet, les erreurs du syllabus corrigées un libellé doré.');
    return{main,rail:`<div hidden>${chips}</div>`,pied:element(pied.tout,/<p>Contenu basé/).tout,scripts:h.slice(pied.fin).replace(/^[\s\S]*?(?=<script)/,'')}
  }
};
