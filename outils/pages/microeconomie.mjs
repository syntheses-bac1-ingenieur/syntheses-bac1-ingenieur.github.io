const CH=[['Introduction à l’économie','La rareté, le coût d’opportunité, le raisonnement à la marge et les systèmes économiques.'],['Le fonctionnement des marchés','Demande, offre, équilibre et chocs, élasticités, rôle du temps et spéculation.'],['L’intervention publique','Prix plafond et plancher, taxes indirectes, externalités et taxe pigouvienne.'],['Les fondements de l’offre','Production, coûts à court et à long terme, recettes, profit et condition de fermeture.'],['Concurrence parfaite et monopole','Les quatre structures de marché, la concurrence pure et parfaite, le monopole.'],['La concurrence imparfaite','Concurrence monopolistique, oligopole, théorie des jeux et intérêt du public.'],['Les fondements de la demande','Droite de budget, courbes d’indifférence, optimum, effet de substitution et effet revenu.']];
const NUIT_G='--g-papier:var(--papier);--grid-min:#1c221f;--grid-maj:#2b332f;--gd:#93b5f0;--go:#5fc59d;--g3:#c0a2ee;--gred:#f0918a;--gora:#f0a263;--gcm:#93b5f0;--gcmt:#f0918a;--gcvm:#b5cf6b;--gcfm:#e6bd5c;--fill-cs:#a8d45a40;--fill-ps:#5fb8d540;--fill-profit:#3fa6dd4d;--fill-loss:#e0707059;--fill-dw:#e0606080;--fill-tc:#e5a93a55;--fill-tp:#6fbf6a55;--fill-grey:#8e9bab4d;--fill-rt1:#5b93e04d;--fill-rt2:#e0709a4d;--fill-soft:#5fc59d1f;';
export default {
  onglet:'Introduction à la microéconomie',court:'Microéconomie',debut:'#accueil',vide:'7 chapitres',
  desc:'Synthèse interactive d’introduction à la microéconomie, bac 1 ingénieur de gestion : offre et demande, élasticités, coûts, profit, monopole, théorie des jeux, consommateur. Graphiques à manipuler, exercices et QCM corrigés.',
  plan:[{h:'#accueil',vue:'accueil',t:'Accueil',compte:0},...CH.map(([t],i)=>({h:'#ch'+(i+1),vue:'ch'+(i+1),n:i+1,t})),{h:'#formulaire',vue:'formulaire',t:'Formulaire',compte:0}],
  liens:[['/cours/microeconomie-exercices/','exercice','Syllabus d’exercices'],['/cours/microeconomie-formulaire/','livre','Formulaire de calcul'],['/videos/#micro','video','24 vidéos de micro']],
  alias:{bg:'var(--papier)',surface:'var(--papier)','surface-2':'var(--papier-2)',ink:'var(--encre)','ink-2':'var(--encre-2)','ink-3':'var(--encre-3)',line:'var(--filet)','line-2':'var(--filet-2)',accent:'var(--vert)',paper:'var(--g-papier)','f-body':'var(--police)','f-math':'var(--police)'},
  recettes:[
    ['essentiel','.essentiel',{TITRE:'h3'}],
    ['encadre',['.def','.defs>div'],{LABEL:'dt',TON:'var(--encre)'}],
    ['encadre','.box.key',{LABEL:'.lab',TON:'var(--laiton-2)'}],
    ['encadre','.box.ex',{LABEL:'.lab',TON:'var(--vert)'}],
    ['encadre','.box.app',{LABEL:'.lab',TON:'var(--violet)'}],
    ['encadre','.box.note',{LABEL:'.lab',TON:'var(--bleu)'}],
    ['piege','.box.warn',{LABEL:'.lab'}],
    ['question','.q',{ENONCE:'.qt'}],['option','.q ol button',{JUSTE:'.ok',FAUX:'.no'}],['retour','.q .exp'],
    ['outil','.fig.calc'],
    ['segment',['.seg','.chips']],['puce',['.seg button','.chips button'],{ACTIF:'[aria-pressed=true]'}],
    ['puce','.sorter button',{ACTIF:'.choisi'}],
  ],
  css:`
:root{--g-papier:#fff;--grid-min:#eef2f0;--grid-maj:#d8e0dc;--gd:#1f5bd0;--go:#0f7a52;--g3:#7440bd;--gred:#c62f2f;--gora:#af5612;--gcm:#2950c2;--gcmt:#b3261e;--gcvm:#5b7f12;--gcfm:#c07410;--fill-cs:#bfe37066;--fill-ps:#86cde466;--fill-profit:#5dbcef66;--fill-loss:#f29c9c80;--fill-dw:#f07f7f99;--fill-tc:#f5be4f80;--fill-tp:#93cf8d80;--fill-grey:#8e9bab66;--fill-rt1:#6fa7ee55;--fill-rt2:#ef86a855;--fill-soft:#0f6b4a14}
[data-theme=nuit],.fig.calc{${NUIT_G}}
.view[hidden]{display:none!important}
#accueil .corps{display:grid;gap:3.5rem}#accueil h2{margin-bottom:.75rem;font-size:1.5rem;line-height:1.25}
.legend{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,15rem),1fr));border-top:1px solid var(--filet)}.legend li{display:flex;align-items:center;gap:.75rem;margin:0!important;padding:.65rem 0;border-bottom:1px solid var(--filet);font-size:.9688rem}
.sw{flex:none;width:1.15rem;height:1.15rem;border-radius:3px;font-size:0}.sw-note{background:var(--bleu)}.sw-key{background:var(--laiton)}.sw-warn{background:var(--rouge)}.sw-app{background:var(--violet)}.sw-int{border:1px solid var(--encre-3);background:linear-gradient(var(--filet-2) 1px,transparent 1px) 0 0/5px 5px,linear-gradient(90deg,var(--filet-2) 1px,transparent 1px) 0 0/5px 5px}
/* sections */
.sec>summary h3{position:relative;padding-left:3.1rem}.sec>summary .k{position:absolute;left:0;color:var(--encre-3);font-size:.9375rem;font-weight:500;font-stretch:100%;letter-spacing:0;font-variant-numeric:tabular-nums;line-height:1.7}
.muted{color:var(--encre-2)}.small{font-size:.9062rem}.up,.tag-up{color:var(--go);font-weight:640}.down,.tag-down{color:var(--gred);font-weight:640}.tag-q{color:var(--gora);font-weight:640}
.defs>div{padding-block:.7rem .75rem}.def,.defs>div{line-height:1.55}.defs{border-bottom:1px solid var(--filet)}.defs>div+div{border-top-color:var(--filet)}
.box :is(ul,ol){padding-left:1.15rem}.box.key{border-top-color:var(--laiton)}
/* notes de cours : l'encre bleue de la prise de notes */
.hand{font-style:italic;font-weight:450;color:var(--bleu)}.hand .r{color:var(--ko)}.hand ul{list-style:none;padding:0!important}.hand li{margin:0!important}.hand li+li{margin-top:.3rem!important}.after{font-size:.9375rem;color:var(--encre-2)}
/* formules */
.m{font-style:italic;white-space:nowrap}.fx{display:flex;flex-wrap:wrap;align-items:center;gap:.5rem .85rem;padding:1.15rem 0;border-block:1px solid var(--filet-2);font-size:1.25rem;font-weight:520;font-variant-numeric:tabular-nums;overflow-x:auto}.fx .t{flex-basis:100%;font-size:.9375rem;font-weight:400;color:var(--encre-2)}
.frac{display:inline-flex;flex-direction:column;vertical-align:middle;margin:0 .15em;text-align:center}.frac>span{padding:0 .3em;line-height:1.35}.frac>span:first-child{border-bottom:1.5px solid currentColor}
.ss{display:inline-flex;flex-direction:column;vertical-align:middle;margin-left:.05em;font-size:.62em;line-height:1.05}
/* tableaux */
.tbl,.mxwrap{overflow-x:auto;max-width:100%}td.c,th.c{text-align:center}td.r,th.r{text-align:right;white-space:nowrap}tr.hl td{background:var(--laiton-pale);font-weight:600}
/* planches : graphiques à manipuler */
.fig{display:grid;gap:1.15rem;min-width:0;padding:clamp(1rem,2.6vw,1.5rem);border:1px solid var(--filet-2);border-radius:var(--r-l)}.k-sb>.fig{margin-top:1.75rem}.k-sb>.fig+*{margin-top:1.75rem}
.fig.calc{border:0}.fig-h{display:flex;flex-direction:row-reverse;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:.25rem 1.25rem}.fig-h h4{flex:1 1 11rem;margin:0;font-size:1.25rem;font-stretch:108%;font-weight:640;letter-spacing:-.012em;line-height:1.3}
.tag{font-size:.875rem;color:var(--encre-3)}.fig.calc .tag{color:var(--laiton)}
.plot{min-width:0}.plot svg{display:block;width:100%;height:auto;max-width:40rem;margin:0 auto;overflow:visible}.pair{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:1rem}@media(max-width:41rem){.pair{grid-template-columns:minmax(0,1fr)}}
.ctrls{display:flex;flex-wrap:wrap;gap:1rem 1.5rem;align-items:flex-end;padding-top:1.15rem;border-top:1px solid var(--filet)}.ctrls:empty{display:none}.ctl{display:grid;gap:.45rem;min-width:0}:is(.ctl-l,.rng label,.num){font-size:.9062rem;font-weight:600;line-height:1.35;color:var(--encre-2)}
.rng{flex:1 1 15rem;min-width:min(100%,15rem)}.rng label{display:flex;justify-content:space-between;gap:.75rem}.rng output{color:var(--encre);font-variant-numeric:tabular-nums;font-weight:640;white-space:nowrap}.num{display:grid;gap:.4rem}.num input{width:8.5em}
.cb{display:inline-flex;align-items:center;gap:.6rem;min-height:2.75rem;font-size:.9688rem;color:var(--encre-2);cursor:pointer}
.out{min-height:3.1em;padding-top:1rem;border-top:1px solid var(--filet);font-size:1rem;line-height:1.58;max-width:44rem}.fig.calc .out b{color:var(--laiton-2)}.fig figcaption{max-width:44rem;font-size:.9062rem;color:var(--encre-2);line-height:1.5}
.g-paper,.g-brk{fill:var(--g-papier)}.g-min{stroke:var(--grid-min);stroke-width:.7}.g-maj{stroke:var(--grid-maj);stroke-width:.9}.g-ax{stroke:var(--encre);stroke-width:1.5;fill:none}.g-axh{fill:var(--encre)}
.gt{font:550 13px var(--police);fill:var(--encre);paint-order:stroke;stroke:var(--g-papier);stroke-width:3.5px;stroke-linejoin:round}.gt.it{font-style:italic}.gt.b{font-weight:680}.gt.sm{font-size:11.5px}.gt.lg{font-size:15px}.gt.mu{fill:var(--encre-2)}
.cv{fill:none;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}.cv.th{stroke-width:1.7}.cv.xt{stroke-width:4.2}.dsh{stroke-dasharray:6 5}.pj{fill:none;stroke:var(--encre-2);stroke-width:1.1;stroke-dasharray:4 3}
.c-ink{stroke:var(--encre)}.f-ink{fill:var(--encre)}.c-d{stroke:var(--gd)}.f-d{fill:var(--gd)}.c-o{stroke:var(--go)}.f-o{fill:var(--go)}.c-3{stroke:var(--g3)}.f-3{fill:var(--g3)}.c-red{stroke:var(--gred)}.f-red{fill:var(--gred)}.c-ora{stroke:var(--gora)}.f-ora{fill:var(--gora)}.c-cm{stroke:var(--gcm)}.f-cm{fill:var(--gcm)}.c-cmt{stroke:var(--gcmt)}.f-cmt{fill:var(--gcmt)}.c-cvm{stroke:var(--gcvm)}.f-cvm{fill:var(--gcvm)}.c-cfm{stroke:var(--gcfm)}.f-cfm{fill:var(--gcfm)}.c-mu{stroke:var(--encre-3)}.f-mu{fill:var(--encre-3)}.c-acc{stroke:var(--vert)}.f-acc{fill:var(--vert)}
.s-cs{fill:var(--fill-cs)}.s-ps{fill:var(--fill-ps)}.s-profit{fill:var(--fill-profit)}.s-loss{fill:var(--fill-loss)}.s-dw{fill:var(--fill-dw)}.s-tc{fill:var(--fill-tc)}.s-tp{fill:var(--fill-tp)}.s-grey{fill:var(--fill-grey)}.s-rt1{fill:var(--fill-rt1)}.s-rt2{fill:var(--fill-rt2)}.s-soft{fill:var(--fill-soft)}
.g-pt{fill:var(--g-papier);stroke:var(--encre);stroke-width:2}.g-sw{stroke:var(--encre-3);stroke-width:.8}.g-pt.k{fill:var(--encre)}.g-dot{stroke:none}
/* tri : une affirmation, deux réponses */
.sorter{list-style:none;margin:0;padding:0!important}.sorter li{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:.5rem 1.25rem;align-items:center;max-width:none!important;margin:0!important;padding:.75rem 0;border-top:1px solid var(--filet)}.sorter .opts{display:flex;flex-wrap:wrap;gap:.4rem}.sorter .why{grid-column:1/-1;font-size:.9375rem;color:var(--encre-2)}
.sorter button.ok{border-color:var(--ok);background:var(--ok-pale);color:var(--ok)}.sorter button.no{border-color:var(--ko);background:var(--ko-pale);color:var(--ko)}@media(max-width:36rem){.sorter li{grid-template-columns:minmax(0,1fr)}}
/* quiz */
.quiz-h{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:.5rem 1rem;padding-bottom:1rem}.quiz-h h4{font-size:1.125rem}.score{font-weight:640;font-variant-numeric:tabular-nums}
.q .src{float:right;margin-left:1.25rem;font-size:.875rem;font-weight:500;color:var(--encre-3)}.q ol{list-style:none;padding:0!important;display:grid;gap:.5rem;max-width:44rem}.q ol li{margin:0!important;max-width:none!important}.q .lt{flex:none;width:1.4rem;color:var(--encre-3);font-weight:560}
/* exercices corrigés */
@media(max-width:40rem){.q .src{float:none;display:block;margin:0 0 .2rem}}
details.sol{border-top:1px solid var(--filet-2)}.k-panel>details.sol:last-of-type{border-bottom:1px solid var(--filet-2)}details.sol>summary{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:.2rem 1.5rem;padding:1.05rem 0;font-size:1.0625rem;font-weight:620;font-stretch:103%;line-height:1.4;list-style:none;cursor:pointer}details.sol>summary::-webkit-details-marker{display:none}
details.sol>summary::after{content:"Voir la solution";color:var(--vert);font-size:.9375rem;font-weight:600;font-stretch:100%;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:.2em;white-space:nowrap}details.sol[open]>summary::after{content:"Masquer"}
details.sol .in{display:grid;gap:.95rem;margin-bottom:1.5rem;padding:1.1rem 1.35rem 1.25rem;background:var(--papier-2);border-radius:var(--r)}.in ol{display:grid;gap:.6rem}.in>*{min-width:0}
/* matrice de jeu */
.mx{border-collapse:separate;border-spacing:.35rem;width:auto;margin:0 auto;font-size:1rem}.mx :is(th,td){border:0;padding:.75rem 1rem!important;text-align:center;border-radius:var(--r-s)}.mx thead th{color:var(--encre-2)}.mx th.rowh{text-align:right;color:var(--encre-2);font-size:.9062rem}.mx td{position:relative;min-width:7rem;background:var(--papier-2);font-size:1.125rem}.mx .p1{color:var(--gora);font-weight:680}.mx .p2{color:var(--go);font-weight:680}.mx .cell{display:block;margin-bottom:.15rem;font-size:.8125rem;font-weight:500;color:var(--encre-3)}.mx u{text-decoration-thickness:2px;text-underline-offset:3px}
.mx th.rowh{white-space:nowrap}@media(max-width:36rem){.mx{border-spacing:.25rem}.mx :is(th,td){padding:.55rem .5rem!important}.mx td{min-width:5rem;font-size:1.0625rem}}
.mx td.nash{box-shadow:inset 0 0 0 2.5px var(--go)}.mx td.pareto{box-shadow:inset 0 0 0 2.5px var(--g3)}.mx td.nash.pareto{box-shadow:inset 0 0 0 2.5px var(--go),0 0 0 3px var(--g3)}
/* formulaire : un registre par thème */
.fgrid{container:colonne/inline-size;display:grid;gap:2.75rem;padding-top:1rem}.fcard{border-top:1px solid var(--encre);padding-top:.9rem}.fcard h3{font-size:1.0625rem;font-stretch:104%;letter-spacing:-.008em;line-height:1.35}.fcard .row{display:grid;gap:.15rem 2rem;padding:.7rem 0;border-bottom:1px solid var(--filet)}.fcard .fm{font-size:1.0625rem;font-weight:560}.fcard .fl{font-size:.9375rem;color:var(--encre-2);line-height:1.5}
@container colonne (min-width:40rem){.fcard{display:grid;grid-template-columns:9.5rem minmax(0,1fr);column-gap:1rem;padding-top:0}.fcard h3{grid-row:1/30;padding-top:.7rem}.fcard .row{grid-column:2}.fcard .row:last-child{border-bottom:0}}
@container colonne (min-width:48rem){.fcard .row:has(.fl){grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);align-items:baseline}}
.foot{margin-top:3rem;max-width:46rem;font-size:.9062rem;color:var(--encre-2)}
@media print{.fig .ctrls{display:none}.fig{break-inside:avoid}}`,
  html({h,element,remplacer,tetes,scene}){
    const nav=element(h,/<nav[^>]*class="topbar"/),chips=element(nav.tout,/<div[^>]*id="mnav"/).tout,cache=element(h.slice(nav.fin),/<div hidden=""/).tout,m=element(h,/<main/),pied=element(h,/<footer class="k-foot"/);
    let main=m.tout;const intro=element(main,/<div class="k-intro"/);main=main.slice(0,intro.debut)+main.slice(intro.fin);
    main=tetes(main,'microeconomie');
    let haut=element(intro.dedans,/<div class="k-wrap"/).dedans;const plus=element(haut,/<details class="k-more"/),legende=element(plus.tout,/<ul/).tout;haut=haut.replace(plus.tout,'');
    const compte=i=>{const s=element(m.tout,new RegExp(`<section[^>]*id="ch${i}"`)).tout,n=s.split('class="sec"').length-1,x=s.split('class="sol"').length-1;return `${n} sections${x?`, ${x} exercice${x>1?'s':''} corrigé${x>1?'s':''}`:''}, quiz`};
    const accueil=`<section class="view" id="accueil" data-n="" data-short="Accueil"><div class="k-intro tete accueil">${scene('microeconomie')}<div class="k-wrap">${haut}</div></div><div class="k-wrap corps"><div><h2>Sept chapitres et un formulaire</h2><ol class="registre">${CH.map(([t,d],i)=>`<li data-ch="ch${i+1}"><a href="#ch${i+1}"><span class="n">${i+1}</span><b>${t}</b><span class="etat"></span><small>${d} ${compte(i+1)}.</small></a></li>`).join('')}<li><a href="#formulaire"><span class="n"></span><b>Formulaire</b><small>Toutes les formules et règles de décision des chapitres 1 à 7, au même endroit.</small></a></li></ol></div><div><h2>Pour s’entraîner davantage</h2><ul class="registre"><li><a href="/cours/microeconomie-exercices/"><span class="n"></span><b>Syllabus d’exercices pratiques</b><small>101 exercices et 350 questions corrigées, des petits calculs aux exercices complets avec graphiques.</small></a></li></ul></div><div><h2>Légende des encadrés</h2>${legende}</div></div></section>`;
    main=main.replace(/(<main[^>]*>)/,'$1'+accueil).replace(/(<section[^>]*class="view"[^>]*data-k-ch="ch1"[^>]*?) id="ch1">/,'$1 hidden="" id="ch1">');
    // calculateurs sur surface laquée
    main=main.replace(/<figure class="fig"(?=[^>]*>\s*<div class="fig-h"><span class="tag">Calculateur<)/g,'<figure class="fig calc"');
    main=remplacer(main,/(<div class="k-pager">)<span><\/span>/,'$1<a class="k-prev" href="#accueil">Accueil</a>');
    main=main.replace(/<span class="k">\s*[✓✎]\s*<\/span>/g,'').replace(/(<span class="k">)\s*!\s*(<\/span>)/g,'$1$2');
    const foot=element(main,/<p class="foot"/);if(foot)main=main.slice(0,foot.debut)+main.slice(foot.fin);
    const etat=`<script>(()=>{const maj=()=>document.querySelectorAll('#accueil [data-ch]').forEach(l=>{const c=document.querySelector('[data-k-done="'+l.dataset.ch+'"]');l.querySelector('.etat').textContent=c&&c.checked?'maîtrisé':''});addEventListener('hashchange',maj);maj()})()</script>`;
    return{main,rail:`<div hidden>${chips}${cache}</div>`,pied:element(pied.tout,/<p>Synthèse basée/).tout+(foot?foot.tout.replace(' class="foot"',''):''),scripts:remplacer(h.slice(pied.fin).replace(/^[\s\S]*?(?=<script)/,''),'Contour bleu-vert','Contour vert')+etat}
  }
};
