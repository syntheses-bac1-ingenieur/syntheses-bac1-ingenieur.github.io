import {MATHS} from './mathematiques.mjs';
export default {
  onglet:'Mathématiques 1, syllabus d’exercices',court:'Exercices de maths',debut:'#top',vide:'36 étapes, 242 exercices',mode:'defile',etapes:'.step',quoi:'Ce syllabus peut',
  desc:'Syllabus d’exercices progressif de mathématiques 1, bac 1 ingénieur de gestion : 36 étapes et 242 exercices corrigés pas à pas, des pourcentages aux dérivées partielles, à faire en ligne ou à imprimer.',
  plan:[{h:'#top',vue:'top',t:'Mode d’emploi et sommaire'},{h:'#part-A',vue:'part-A',n:'A',t:'Bases de calcul'},{h:'#part-B',vue:'part-B',n:'B',t:'Matrices et systèmes'},{h:'#part-C',vue:'part-C',n:'C',t:'Fonctions et variations'},{h:'#part-D',vue:'part-D',n:'D',t:'Dérivées'}],
  liens:[['/cours/mathematiques/','livre','Synthèse de maths']],
  alias:{'k-ok':'var(--ok)','k-acc':'var(--vert)','k-line':'var(--filet)'},
  recettes:[
    ['encadre','.how',{LABEL:'b:first-child',TON:'var(--encre)'}],
    ['solution','details.sol',{CORPS:'div'}],
  ],
  css:MATHS+`
sub,sup{line-height:0}
.mat{position:relative;display:inline-block;vertical-align:middle;margin:.25em .2em;padding:0 .45em}
.mat::before,.mat::after{content:"";position:absolute;inset-block:0;width:.45em;border:1.5px solid currentColor}
.mat::before{left:0;border-right:0;border-radius:.6em 0 0 .6em}.mat::after{right:0;border-left:0;border-radius:0 .6em .6em 0}
.mat .g{display:inline-grid;grid-template-columns:repeat(var(--c),auto);font-size:.95em;font-variant-numeric:tabular-nums}.mat .g>span{padding:.05em .4em;line-height:1.4;text-align:center;white-space:nowrap}
.colonne{container:colonne/inline-size}
/* mode d'emploi */
.depart{display:grid;gap:1.75rem;padding-top:1.5rem}.how ol{padding-left:1.15rem}.how li+li{margin-top:.35rem}.how li{max-width:var(--mesure)}
.prog .bar{height:4px;background:var(--filet);border-radius:2px;overflow:hidden}.prog .bar i{display:block;height:100%;width:0;background:var(--laiton)}.prog p{margin-top:.6rem;font-variant-numeric:tabular-nums}
.tools{display:flex;flex-wrap:wrap;gap:.6rem .75rem;align-items:center}.tools .k-linkbtn{margin-left:.35rem;color:var(--encre-2)}
.src{max-width:46rem;font-size:.9062rem;color:var(--encre-2)}
/* sommaire en registre */
.toc{margin-top:4rem;container:toc/inline-size}.toc h2{margin-bottom:1.5rem;font-size:clamp(1.625rem,1.35rem + 1.1vw,2.125rem);font-stretch:115%}
.toc-part h3{padding-bottom:.6rem;border-bottom:1px solid var(--encre);font-size:1.0625rem;font-stretch:104%}.toc-part h3 a{color:inherit;text-decoration:none}.toc-part+.toc-part{margin-top:2.25rem}
.toc ol{list-style:none;padding:0}.toc li{border-bottom:1px solid var(--filet)}.toc li a{display:grid;grid-template-columns:1.9rem minmax(0,1fr) auto;gap:.35rem;align-items:baseline;min-height:2.75rem;padding:.6rem 0;color:var(--encre);font-size:.9688rem;line-height:1.4;text-decoration:none}
.toc :is(.tn,.tc){color:var(--encre-3);font-size:.875rem;font-variant-numeric:tabular-nums}.toc li.m .tc{color:var(--laiton-2);font-weight:640}
@media(hover:hover) and (pointer:fine){.toc a:hover .tt{color:var(--vert)}}
@container toc (min-width:46rem){.toc-g{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:0 3rem;align-items:start;grid-template-rows:auto auto 1fr}.toc-g .toc-part:first-child{grid-row:1/4}.toc-g .toc-part:nth-child(2){margin-top:0}}
/* parties */
.part{margin-top:6rem}.part-head{padding-top:1.25rem;border-top:3px solid var(--encre)}.part-head h2{font-size:clamp(1.875rem,1.4rem + 1.9vw,2.75rem);font-stretch:115%;letter-spacing:-.028em;line-height:1.06}.part-head .k-lead{margin-top:.75rem}
/* étape : libellés dans la marge, travail à droite */
.step{margin-top:3.75rem;padding-top:1.15rem;border-top:1px solid var(--encre)}.sn{color:var(--encre-3);font-size:.9688rem;font-weight:600;font-variant-numeric:tabular-nums}.step-h h3{font-size:1.5625rem;line-height:1.2}
.cum{margin-top:.5rem;color:var(--encre-2);max-width:var(--mesure)}.cum b{color:var(--encre)}
details.meth{margin-top:1.25rem;background:var(--papier-2);border-radius:var(--r);padding:0 1.35rem}details.meth>summary{display:flex;align-items:center;min-height:3.25rem;font-weight:640;list-style:none;cursor:pointer}details.meth>summary::-webkit-details-marker{display:none}
details.meth>summary::after{content:"";width:1rem;height:1rem;margin-left:auto;background:var(--encre-3);-webkit-mask:var(--ic-bas) center/contain no-repeat;mask:var(--ic-bas) center/contain no-repeat;transition:transform .22s var(--sortie)}details.meth[open]>summary::after{transform:rotate(180deg)}
details.meth ul{padding:0 0 1.2rem 1.15rem}details.meth li+li{margin-top:.4rem}
.exs{margin-top:1.75rem}.ex{padding:1.35rem 0 1.6rem;border-top:1px solid var(--filet)}.ex h4{font-size:1rem;font-stretch:100%;letter-spacing:0;font-weight:640}.org{font-size:.875rem;color:var(--encre-3)}.org.o-inte{color:var(--ko);font-weight:600}
.ex.ok h4::after{content:"";display:inline-block;width:.95em;height:.95em;margin-left:.4em;vertical-align:-.1em;background:var(--laiton-2);-webkit-mask:var(--ic-coche) center/contain no-repeat;mask:var(--ic-coche) center/contain no-repeat}
.ex .q{max-width:var(--mesure)}.ex .q .sys{display:flex;width:fit-content;margin-top:.5rem}
.rep-l{display:block;margin:1rem 0 .4rem;font-size:.9062rem;font-weight:600;color:var(--encre-2)}
.rep{display:block;min-height:7rem!important;padding:.35rem .9rem!important;resize:vertical;line-height:1.75rem!important;background-image:repeating-linear-gradient(to bottom,transparent 0,transparent calc(1.75rem - 1px),var(--filet) calc(1.75rem - 1px),var(--filet) 1.75rem)!important;background-position:0 .35rem!important;background-attachment:local!important}
details.sol{margin-top:.85rem}details.sol>div{overflow-x:auto}details.sol ol{padding-left:1.35rem}details.sol li+li{margin-top:.55rem}details.sol li::marker{color:var(--encre-3);font-variant-numeric:tabular-nums}
@media(prefers-reduced-motion:no-preference){.steps li:not(.hid){animation:ouvre .22s var(--sortie)}}
.steps li.hid{display:none}.sctl{display:flex;flex-wrap:wrap;gap:.35rem 1.25rem;align-items:center;margin-top:1.1rem}
.ans{margin-top:1.1rem!important;padding-top:.85rem;border-top:1px solid var(--laiton);font-weight:560}
.warn{display:block;color:var(--ko);font-weight:600}
.got{display:flex;align-items:center;gap:.7rem;width:fit-content;min-height:2.75rem;margin-top:.6rem;font-size:.9688rem;font-weight:560;color:var(--encre-2);cursor:pointer}
.step-f{display:flex;flex-wrap:wrap;align-items:center;gap:.25rem 1.75rem;min-height:4.25rem;border-block:1px solid var(--filet)}.sc{color:var(--encre-2);font-variant-numeric:tabular-nums}.done{display:flex;align-items:center;gap:.7rem;min-height:2.75rem;font-weight:620;cursor:pointer}.done input{width:1.5rem;height:1.5rem}
.next{display:inline-flex;align-items:center;gap:.6rem;min-height:2.75rem;margin-left:auto;color:var(--encre);font-weight:620;text-decoration:none}.next::after{content:"";width:1.1rem;height:1.1rem;background:var(--vert);-webkit-mask:var(--ic-droite) center/contain no-repeat;mask:var(--ic-droite) center/contain no-repeat;transition:transform .2s var(--sortie)}
@media(hover:hover) and (pointer:fine){.next:hover::after{transform:translateX(4px)}}
@container colonne (min-width:40rem){
 .step-h,.ex{display:grid;grid-template-columns:9.5rem minmax(0,1fr);column-gap:1rem}.step-h{align-items:baseline}.ex{grid-template-rows:auto auto auto auto 1fr}.ex-h{grid-column:1;grid-row:1/6;display:grid;align-content:start;gap:.1rem}.ex>:not(.ex-h){grid-column:2}
 .cum,details.meth{margin-left:10.5rem}.step-f{padding-left:10.5rem}
}
@container colonne (max-width:39.99rem){.ex-h{display:flex;justify-content:space-between;gap:1rem;align-items:baseline;margin-bottom:.5rem}.next{margin-left:0}}
@media print{
 .tools,.pnote,.prog,.got,.step-f,.toc,.how,.rep,.rep-l,.sctl,details.sol>summary,details.sol:not([open]),body.pq details.sol{display:none!important}
 .steps li.hid{display:list-item!important}.ans[hidden]{display:block!important}
 .ex{break-inside:avoid;border-color:#bbb}.part{break-before:page;margin-top:0}details.meth{background:none;border:1px solid #bbb}a{color:inherit;text-decoration:none}.step{margin-top:1.5rem}
}`,
  html({h,element,remplacer,scene}){
    const nav=element(h,/<nav class="topbar"/),chips=element(nav.tout,/<div class="k-chips"/).tout,tt=element(h,/<header[^>]*id="top"/),col=element(tt.tout,/<div class="k-wrap"/),m=element(h,/<main/),pied=element(h,/<footer class="k-foot"/);
    const how=element(col.dedans,/<div class="how box"/),haut=col.dedans.slice(0,how.debut),bas=col.dedans.slice(how.debut);
    let main=m.dedans.replace(/^\s*<div class="k-wrap">/,'<div class="k-wrap colonne">');
    // le sommaire passe sur deux colonnes ; numéro et titre d'une étape partagent la même ligne
    main=remplacer(main,'<h2>Sommaire</h2>','<h2>Sommaire</h2><div class="toc-g">').replace(/(<section class="toc"[\s\S]*?)<\/section>/,'$1</div></section>');
    main=main.replace(/(class="next"[^>]*>[^<]*?)\s*→/g,'$1').replace(/<button type="button" class="nx">/g,'<button type="button" class="btn nx">');
    main=`<main id="main"><header id="top" class="hub-head tete accueil">${scene('mathematiques-exercices')}<div class="k-wrap">${haut}</div></header><div class="k-wrap colonne depart">${bas}</div>${main}</main>`;
    const notes=[...pied.tout.matchAll(/<p>Basé uniquement[\s\S]*?<\/p>/g)][0][0];
    const s=h.slice(pied.fin).replace(/^[\s\S]*?(?=<script)/,'')+`<script>window.S_FAIT=v=>{const b=[...document.querySelectorAll('#'+v+' input[data-master]')];return b.length>0&&b.every(x=>x.checked)};window.S_COMPTE=()=>{const b=[...document.querySelectorAll('input[data-master]')],f=b.filter(x=>x.checked).length;return{f,t:b.length,texte:f+' étape'+(f>1?'s':'')+' maîtrisée'+(f>1?'s':'')+' sur '+b.length}}</script>`;
    return{main,rail:`<div hidden>${chips}</div>`,pied:notes+'<p>Version du 1<sup>er</sup> décembre 2026.</p>',scripts:s}
  }
};
