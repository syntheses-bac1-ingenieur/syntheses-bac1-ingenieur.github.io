const CH=['Introduction à l’économie','Le fonctionnement des marchés','L’intervention publique','Les fondements de l’offre','Concurrence parfaite et monopole','La concurrence imparfaite','Les fondements de la demande'];
// courbes : mêmes teintes que la synthèse de microéconomie, de jour et de nuit
const JOUR='--c1:#1f5bd0;--c2:#c62f2f;--c3:#0f7a52;--c4:#b85a12;--c5:#7440bd;--z1:#6fa7ee4d;--z2:#ef86864d;--z3:#93cf8d66';
const NUIT='--c1:#93b5f0;--c2:#f0918a;--c3:#5fc59d;--c4:#f0a263;--c5:#c0a2ee;--z1:#5b93e04d;--z2:#e0707059;--z3:#6fbf6a55';
export default {
  onglet:'Microéconomie, syllabus d’exercices',court:'Exercices de micro',debut:'#top',vide:'70 exercices, 208 questions',mode:'defile',etapes:'.ex',quoi:'Ce syllabus peut',
  desc:'Syllabus d’exercices pratiques de microéconomie, bac 1 ingénieur de gestion : 70 exercices et 208 questions avec solution détaillée, des petits calculs aux exercices complets avec graphiques, à faire en ligne ou à imprimer.',
  plan:[{h:'#top',vue:'top',t:'Mode d’emploi et sommaire',compte:0},...CH.map((t,i)=>({h:'#ch'+(i+1),vue:'ch'+(i+1),n:i+1,t}))],
  liens:[['/cours/microeconomie/','livre','Synthèse de micro']],
  recettes:[
    ['encadre','.how',{LABEL:'b:first-child',TON:'var(--encre)'}],
    ['solbouton','button.show',{CORPS:'.sol'}],
  ],
  css:`
:root{${JOUR}}
@media not print{[data-theme=nuit]{${NUIT}}}
.colonne{container:colonne/inline-size;--fond:var(--papier)}
.space,.key{display:none}.tag{display:none}
/* mode d'emploi */
html{scroll-padding-top:calc(var(--barre) + 1.5rem)}
.depart{padding-top:1.5rem}.how p{max-width:var(--mesure)}.how+.how{margin-top:.75rem}
.tools{display:flex;flex-wrap:wrap;gap:.6rem .75rem;margin-top:1.25rem}
/* sommaire en registre */
.toc{margin-top:3.5rem}.toc h2{margin-bottom:1.25rem;font-size:clamp(1.625rem,1.35rem + 1.1vw,2.125rem);font-stretch:115%}.toc small{font-variant-numeric:tabular-nums}.toc .sc{white-space:nowrap}
/* chapitres */
.ch{margin-top:6rem}.ch>h2{display:flex;flex-direction:column-reverse;gap:.5rem;padding-top:1.25rem;border-top:3px solid var(--encre);font-size:clamp(1.875rem,1.4rem + 1.9vw,2.75rem);font-stretch:115%;letter-spacing:-.028em;line-height:1.06}
.ch>h2 span{color:var(--encre-3);font-size:.9688rem;font-weight:600;font-stretch:100%;letter-spacing:0;line-height:1.4;font-variant-numeric:tabular-nums}
.score{display:flex;flex-wrap:wrap;align-items:center;gap:.25rem 1.75rem;min-height:4.25rem;margin-top:1.25rem;border-block:1px solid var(--filet)}.score .sc{color:var(--encre-2);font-variant-numeric:tabular-nums}
.score label{display:flex;align-items:center;gap:.7rem;min-height:2.75rem;font-weight:620;cursor:pointer}.score input{width:1.5rem;height:1.5rem}
details.aide{margin-top:1.25rem;padding:0 1.35rem;background:var(--papier-2);border-radius:var(--r)}details.aide>summary{display:flex;align-items:center;gap:1rem;min-height:3.25rem;padding-block:.65rem;line-height:1.4;font-weight:640;list-style:none;cursor:pointer}details.aide>summary::-webkit-details-marker{display:none}
details.aide>summary::after{content:"";flex:none;width:1rem;height:1rem;margin-left:auto;background:var(--encre-3);-webkit-mask:var(--ic-bas) center/contain no-repeat;mask:var(--ic-bas) center/contain no-repeat;transition:transform .22s var(--sortie)}details.aide[open]>summary::after{transform:rotate(180deg)}
details.aide ul{padding:0 0 1.2rem 1.15rem}details.aide li{max-width:var(--mesure)}details.aide li+li{margin-top:.4rem}details.aide li::marker{color:var(--encre-3)}
.ch>h3{margin-top:3.75rem;padding-bottom:.75rem;border-bottom:1px solid var(--encre);font-size:1.375rem}
/* exercice : repère dans la marge, travail à droite */
.ex{padding:1.6rem 0 1.75rem;border-bottom:1px solid var(--filet-2)}
.ex h4{display:flex;flex-direction:column;gap:.15rem;font-size:1.1875rem;font-stretch:106%;font-weight:640;line-height:1.35}.ex .num{color:var(--encre-3);font-size:.9375rem;font-weight:600;font-stretch:100%;letter-spacing:0;line-height:1.7;font-variant-numeric:tabular-nums}
.ex:has(.ok:checked) .num::after{content:"";display:inline-block;width:1em;height:1em;margin-left:.45em;vertical-align:-.12em;background:var(--laiton-2);-webkit-mask:var(--ic-coche) center/contain no-repeat;mask:var(--ic-coche) center/contain no-repeat}
.intro{margin-top:.6rem;max-width:var(--mesure)}.intro :is(.tw,.fig){margin-top:1rem}
.q{margin-top:1.5rem}.qt{max-width:var(--mesure);font-weight:450}.ql{color:var(--encre-3);font-weight:640}.q :is(.tw,.fig){margin-top:.9rem}
.q textarea{display:block;margin-top:.7rem;min-height:4.25rem;padding:.35rem .9rem;resize:vertical;line-height:1.75rem;background-image:repeating-linear-gradient(to bottom,transparent 0,transparent calc(1.75rem - 1px),var(--filet) calc(1.75rem - 1px),var(--filet) 1.75rem);background-position:0 .35rem;background-attachment:local}
button.show{margin-top:.75rem}
.sol{--fond:var(--papier-2)}.sol .steps{padding-left:1.35rem}.sol li{max-width:var(--mesure)}.sol li+li{margin-top:.5rem}.sol li::marker{color:var(--encre-3);font-variant-numeric:tabular-nums}.sol .fig{margin-top:1.1rem}
.sol .ans{margin-top:1.1rem;padding-top:.85rem;border-top:1px solid var(--laiton);font-weight:600;max-width:none}.sol .ans:first-child{margin-top:0;padding-top:0;border-top:0}
label.done{display:flex;align-items:center;gap:.7rem;width:fit-content;min-height:2.75rem;margin-top:1.25rem;font-weight:600;cursor:pointer}
@media(prefers-reduced-motion:no-preference){html:not([data-clavier]) .sol:not([hidden]){animation:ouvre .22s var(--sortie)}}
@container colonne (min-width:40rem){
 .ch>h2,.ex h4{display:grid;grid-template-columns:9.5rem minmax(0,1fr);column-gap:1rem;align-items:baseline}
 .score,details.aide,.ex>:not(header),.tools{margin-left:10.5rem}
 .qt{position:relative}.ql{position:absolute;left:-1.75rem}
}
/* tableaux */
table.t{width:auto;min-width:min(100%,18rem)}.t :is(th,td){padding-inline:.85rem}.t :is(th,td):not(:first-child){text-align:center}.t :is(th,td):first-child{padding-left:0}.t :is(th,td):last-child{padding-right:.35rem}
/* graphiques : les teintes fixées dans le dessin suivent le thème */
.fig{overflow-x:auto;padding-top:.35rem;scrollbar-width:thin}svg.chart{display:block;width:100%;max-width:31rem;height:auto;overflow:visible}svg.chart+svg.chart{margin-top:1rem}
.chart text{font-family:var(--police);font-variant-numeric:tabular-nums}
.chart .grid{stroke:var(--filet);stroke-width:1}.chart .ax{stroke:var(--encre);stroke-width:1.3}.chart .tk{font-size:10.5px;fill:var(--encre-2)}.chart .axl{font-size:11.5px;font-weight:600;fill:var(--encre)}
.chart :is(.lb,.pl){font-size:11.75px;font-weight:660;paint-order:stroke;stroke:var(--fond);stroke-width:3.5px;stroke-linejoin:round}.chart .gd{stroke:var(--encre-3);stroke-width:1;stroke-dasharray:3 3}
.chart :is(.pay,.node){font-size:12.5px;fill:var(--encre)}.chart .node{font-weight:680}.chart .edge{font-size:11px;font-weight:600;paint-order:stroke;stroke:var(--fond);stroke-width:3px;stroke-linejoin:round}
.chart [fill="#2563eb"]{fill:var(--c1)}.chart [stroke="#2563eb"]{stroke:var(--c1)}.chart [fill="#dc2626"]{fill:var(--c2)}.chart [stroke="#dc2626"]{stroke:var(--c2)}.chart [fill="#16a34a"]{fill:var(--c3)}.chart [stroke="#16a34a"]{stroke:var(--c3)}
.chart [fill="#ea580c"]{fill:var(--c4)}.chart [stroke="#ea580c"]{stroke:var(--c4)}.chart [fill="#7c3aed"]{fill:var(--c5)}.chart [stroke="#7c3aed"]{stroke:var(--c5)}.chart [fill="#111827"]{fill:var(--encre)}.chart [stroke="#111827"]{stroke:var(--encre)}
.chart :is([fill="#94a3b8"],[fill="#64748b"]){fill:var(--encre-3)}.chart :is([stroke="#94a3b8"],[stroke="#64748b"]){stroke:var(--encre-3)}.chart [fill="#fff"]{fill:var(--fond)}
.chart [fill^="rgba(37"]{fill:var(--z1)}.chart [fill^="rgba(220"]{fill:var(--z2)}.chart [fill^="rgba(22,"]{fill:var(--z3)}
/* papier : énoncés avec de la place pour écrire, corrigés regroupés à la fin */
@media print{
 .depart,.toc,button.show,.sol,.q textarea,label.done,.score,details.aide{display:none!important}
 .space{display:block;margin-top:.35rem;background:repeating-linear-gradient(#fff 0,#fff .8cm,#ccc .8cm,#ccc .83cm)}
 .ch{margin-top:0;break-before:page}.ch>h3{margin-top:1.25rem;break-after:avoid}.ex{padding:.9rem 0}.ex h4{break-after:avoid}.q,.intro{break-inside:avoid-page}.q{margin-top:.8rem}
 .key{display:block;break-before:page}.key>h2{margin-bottom:1rem;font-size:1.75rem}.key>h2 span{display:none}.key h3{margin:1.5rem 0 .5rem;font-size:1.25rem}.key h4{font-size:1.0625rem}.kex{padding:.6rem 0;border-bottom:1px solid #ddd}.kq{margin-top:.5rem}.kq,.key .fig{break-inside:avoid-page}.key .steps{padding-left:1.35rem}.key .ans{margin-top:.3rem;font-weight:600}
 svg.chart{max-width:20rem}
}`,
  html({h,element,remplacer,scene}){
    const corps=element(h,/<div class="wrap">/).dedans,how=element(corps,/<div class="how"/),nav=element(corps,/<nav class="chips"/),pied=element(corps,/<footer/),cle=element(corps,/<section class="key"/);
    let ch='',i=nav.fin,e;const S=[];// net : pictogramme retiré, titre de l'axe vertical au-dessus des graduations, étiquette « Rm » dégagée
    while((e=element(corps,/<section class="ch"/,i))){S.push(e.tout);i=e.fin}
    if(S.length!==7)throw new Error('chapitres : '+S.length);
    const n=(t,re)=>(t.match(re)||[]).length,gammes=t=>n(t,/class="num">Gamme/g),complets=t=>n(t,/class="num">Exercice/g);
    const tot=S.join(''),G=gammes(tot),X=complets(tot),Q=n(tot,/<div class="q">/g);
    if(G+X!==70||Q!==208)throw new Error(`comptes : ${G} gammes, ${X} exercices, ${Q} questions`);
    // mode d'emploi : un encadré par consigne, libellé dans la marge
    const P=[...how.dedans.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/g)].map(m=>m[1]);if(P.length!==3)throw new Error('mode d’emploi');
    const maj=x=>x.trim().replace(/^./,c=>c.toUpperCase()),sans=x=>{const m=/^<b>([^<]*?)\s*:<\/b>([\s\S]*)$/.exec(x);return[m[1],maj(m[2])]};
    const [l1,x1]=sans(P[0]),[l3,x3]=sans(P[2]),emploi=`<div class="how"><b>${l1}</b><p>${x1}</p><p>${P[1]}</p></div><div class="how"><b>${l3}</b><p id="paper">${x3}</p></div>`;
    const lignes=S.map((t,k)=>`<li><a href="#ch${k+1}"><span class="n">${k+1}</span><b>${/<h2><span>[^<]*<\/span>\s*([^<]*)<\/h2>/.exec(t)[1]}</b><small>${gammes(t)} gammes, ${complets(t)} exercices complets · <span class="sc" data-ch="${k+1}">0 / ${gammes(t)+complets(t)} exercices réussis</span></small></a></li>`).join('');
    const net=x=>x.replace(/[⚠ℹ]\uFE0F?\s*/g,'').replaceAll('x="6" y="18" class="axl"','x="6" y="0" class="axl"').replaceAll('x="200.8" y="225.0" class="lb"','x="146" y="205" class="lb"');
    ch=net(tot).replace(/<h3>\d\. /g,'<h3>').replace(/ aria-label=""/g,' aria-label="Graphique de la solution"');
    const main=`<main id="main"><header id="top" class="tete accueil">${scene('microeconomie-exercices')}<div class="k-wrap"><h1>Syllabus d’exercices de microéconomie</h1><p class="k-lead">${G} gammes, ${X} exercices complets et ${Q} questions, chapitres 1 à 7. Chaque question a sa solution détaillée, cachée.</p></div></header>
<div class="k-wrap colonne depart">${emploi}<div class="tools"><button type="button" class="btn ghost" id="hideall">Masquer toutes les solutions</button><button type="button" class="btn ghost" id="print">Imprimer</button></div>
<section class="toc" id="sommaire"><h2>Sommaire</h2><ol class="registre">${lignes}</ol></section></div>
<div class="k-wrap colonne">${ch}${net(cle.tout)}</div></main>`;
    const s=h.slice(h.lastIndexOf('<script'))+`<script>window.S_FAIT=v=>{const c=document.querySelector('.mast[data-ch="'+v.slice(2)+'"]');return!!(c&&c.checked)};window.S_COMPTE=()=>{const b=[...document.querySelectorAll('.ex .ok')],f=b.filter(x=>x.checked).length;return{f,t:b.length,texte:f+' exercice'+(f>1?'s':'')+' réussi'+(f>1?'s':'')+' sur '+b.length}}</script>`;
    return{main,pied:`<p>${pied.dedans.trim()}</p>`,scripts:s}
  }
};
