const CH=['Introduction à l’économie','Le fonctionnement des marchés','L’intervention publique','Les fondements de l’offre','Concurrence parfaite et monopole','La concurrence imparfaite','Les fondements de la demande'];
// courbes : mêmes teintes que la synthèse de microéconomie, de jour et de nuit
const JOUR='--c1:#1f5bd0;--c2:#c62f2f;--c3:#0f7a52;--c4:#b85a12;--c5:#7440bd;--z1:#6fa7ee4d;--z2:#ef86864d;--z3:#93cf8d66';
const NUIT='--c1:#93b5f0;--c2:#f0918a;--c3:#5fc59d;--c4:#f0a263;--c5:#c0a2ee;--z1:#5b93e04d;--z2:#e0707059;--z3:#6fbf6a55';
// Repère vierge à compléter, tiré du graphique du corrigé : même échelle, sans les courbes ni les points.
// Des graduations irrégulières tombent sur les réponses : elles sont remplacées par des graduations régulières.
const valeur=t=>+t.replace(/\s/g,'').replace('−','-').replace(',','.'),ecrit=v=>v.toLocaleString('fr-FR').replace('-','−'),d1=v=>+v.toFixed(1);
const axe=(L,a,b)=>{ // L : [position, valeur] ; a et b : bouts de l'axe → origine, échelle, pas
  const k=(L.at(-1)[0]-L[0][0])/(L.at(-1)[1]-L[0][1]),o=L[0][0]-k*L[0][1],V=L.map(x=>x[1]),e=V[1]-V[0],pas=V.every((v,i)=>!i||Math.abs(v-V[i-1]-e)<1e-6)&&Math.abs(V[0]/e%1)<1e-6?e:[1,2,5].flatMap(m=>[.1,1,10,100,1000].map(x=>m*x)).sort((x,y)=>x-y).find(s=>Math.abs((b-a)/k)/s<=8);
  const c=+String(pas).replace(/[.0]/g,''),n=c===1||c%5===0?5:c%3===0?3:4;return{o,k,pas,n,fin:Math.abs(pas*k)/n/(n===4?5:4)}};
const vierge=(svg,id)=>{
  const h=+/viewBox="0 0 380 (\d+)"/.exec(svg)[1],garde=re=>(svg.match(re)||[]).join(''),noms=[...svg.matchAll(/class="axl"[^>]*>([^<]*)/g)].map(m=>m[1]);
  const T=[...svg.matchAll(/<text x="([\d.]+)" y="([\d.]+)" class="tk" text-anchor="(middle|end)">([^<]*)</g)].map(m=>[m[3],m[3]==='middle'?+m[1]:m[2]-3.5,valeur(m[4])]);
  const lire=s=>T.filter(x=>x[0]===s).map(x=>[x[1],x[2]]).sort((a,b)=>a[1]-b[1]);
  let fond='',fin='',cadre='6 6 374 '+(h-6)+' 5 5 6 6',plus='';
  if(!noms.length)for(let y=16;y<h-6;y+=20)for(let x=16;x<374;x+=20)fin+=`M${x} ${y}h.1`; // arbre de décision : page pointillée
  else if(!T.length){for(let i=1;i<=10;i++)fin+=`M${48+31*i} 16V242M48 ${d1(242-22.6*i)}H358`;cadre='48 16 358 242 3.1 2.26 48 242';plus=' data-axes="48 242"'} // schéma sans valeurs
  else{
    const X=axe(lire('middle'),48,358),Y=axe(lire('end'),242,16),tic=(A,a,b,f)=>{for(let i=Math.ceil(Math.min((a-A.o)/A.k,(b-A.o)/A.k)/A.pas*A.n-1e-6);;i++){const v=i*A.pas/A.n,p=A.o+A.k*v;if(p<Math.min(a,b)-.06||p>Math.max(a,b)+.06)break;f(d1(p),i%A.n?null:+(v.toFixed(6)))}};
    tic(X,48,358,(x,v)=>{if(v===null)fin+=`M${x} 16V242`;else if(v)fond+=`<line x1="${x}" y1="16" x2="${x}" y2="242" class="grid"/><text x="${x}" y="256" class="tk" text-anchor="middle">${ecrit(v)}</text>`});
    tic(Y,242,16,(y,v)=>{if(v===null)fin+=`M48 ${y}H358`;else if(v)fond+=`<line x1="48" y1="${y}" x2="358" y2="${y}" class="grid"/><text x="43" y="${d1(y+3.5)}" class="tk" text-anchor="end">${ecrit(v)}</text>`});
    cadre=`48 16 358 242 ${X.fin} ${Y.fin} ${X.o} ${Y.o}`;plus=` data-x="${X.o} ${X.k}" data-y="${Y.o} ${-Y.k}" data-axes="48 ${d1(Y.o)}"`;
  }
  return `<div class="fig a-tracer"><svg class="chart vierge" viewBox="0 0 380 ${h}" aria-label="${noms.length?`Repère vierge : ${noms[0]} en abscisse, ${noms[1]} en ordonnée`:'Page vierge pour l’arbre de décision'}. Au clavier : flèches pour viser, Entrée pour commencer et finir." data-graphe="${id}" data-cadre="${cadre}"${plus}><path class="fin" d="${fin}"/>${fond}${garde(/<line[^>]*class="ax"\/>/g)}${garde(/<text[^>]*class="axl"[^>]*>[^<]*<\/text>/g)}<g class="trace"></g></svg><div class="trace-bas"><button type="button" class="btn ghost tracer">Tracer le graphique</button></div></div>`};
// les questions dont le corrigé contient un graphique reçoivent leur repère ; celui de 7.B b) se commence dès la question a)
const reperes=t=>{const Q=t.split(/(?=<div class="q")/);let n=0;
  Q.forEach((q,i)=>{const G=q.match(/<svg class="chart"[\s\S]*?<\/svg>/g);if(!G||!q.startsWith('<div class="q"'))return;
    const id=/data-graphe="([^"]*)"|<textarea id="([^"]*)"/.exec(q),a=(id[1]||id[2])==='q7_B_b'?i-1:i,v=G.map((s,k)=>vierge(s,(id[1]||id[2])+(G.length>1?'-'+(k+1):''))).join('');n+=G.length;
    Q[a]=Q[a].replace(/(?=<textarea|<button class="show")/,()=>v).replace(/(<p class="qt">[^?]*?<\/p>[\s\S]*?)<div class="space"[^>]*><\/div>\n/,'$1')});
  return[Q.join(''),n]};
export default {
  onglet:'Microéconomie, syllabus d’exercices',court:'Exercices de micro',debut:'#top',vide:'101 exercices, 350 questions',mode:'defile',etapes:'.ex',quoi:'Ce syllabus peut',
  desc:'Syllabus d’exercices pratiques de microéconomie, bac 1 ingénieur de gestion : 101 exercices, 350 questions avec solution détaillée et 98 graphiques à tracer, des petits calculs aux exercices complets, à faire en ligne ou à imprimer.',
  plan:[{h:'#top',vue:'top',t:'Mode d’emploi et sommaire',compte:0},...CH.map((t,i)=>({h:'#ch'+(i+1),vue:'ch'+(i+1),n:i+1,t}))],
  liens:[['/cours/microeconomie/','livre','Synthèse de micro'],['/cours/microeconomie-formulaire/','livre','Formulaire de calcul']],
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
.sol .ans{margin-top:1.1rem;padding-top:.85rem;border-top:1px solid var(--laiton);font-weight:600;max-width:none}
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
/* graphiques à tracer */
.a-tracer{max-width:31rem;overflow:visible}.vierge .fin{fill:none;stroke:var(--filet);stroke-width:.6;stroke-linecap:round}.vierge:not([data-axes]){border:1px solid var(--filet-2);border-radius:var(--r-s)}.vierge:not([data-axes]) .fin{stroke:var(--encre-3);stroke-width:1.2}
.vierge{cursor:pointer}.vierge.actif{cursor:crosshair;touch-action:none;-webkit-user-select:none;user-select:none}.vierge.actif:focus-visible{outline-offset:4px}
.trace .tr{fill:none;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}.trace .pt{fill:var(--encre)}.trace .lb{fill:var(--encre)}.trace .viseur{fill:none;stroke:var(--encre);stroke-width:1.2}
.trace-bas,.gommes{display:flex;flex-wrap:wrap;gap:.6rem}.trace-bas{margin-top:.5rem}
.pinceaux{display:flex;flex-wrap:wrap;align-items:center;gap:.6rem 1.25rem;margin-bottom:.9rem}.choix{display:flex;border:1px solid var(--filet-2);border-radius:var(--r-s);overflow:clip}.choix button{min-height:2.75rem;padding:.4rem .85rem;border:0;border-radius:0;background:none;color:var(--encre);font:600 .9375rem/1.2 var(--police);cursor:pointer}.choix button+button{border-left:1px solid var(--filet-2)}.choix button[aria-pressed=true]{background:var(--vert);color:var(--sur-vert)}.choix button:focus-visible{outline-offset:-3px;outline-color:currentColor}
.pinceaux label{display:flex;align-items:center;gap:.6rem;font-size:.9375rem;font-weight:600}.pinceaux input{width:7.5rem;min-height:2.75rem}.pinceaux input:disabled{opacity:.45}.mesure{flex-basis:100%;min-height:1.62em;color:var(--encre-2);font-size:.9375rem;font-variant-numeric:tabular-nums}
/* papier : énoncés avec de la place pour écrire, corrigés regroupés à la fin */
@media print{
 .depart,.toc,button.show,.sol,.trace,.trace-bas,.pinceaux,.q textarea,label.done,.score,details.aide{display:none!important}
 .space{display:block;margin-top:.35rem;background:repeating-linear-gradient(#fff 0,#fff .8cm,#ccc .8cm,#ccc .83cm)}
 .ch{margin-top:0;break-before:page}.ch>h3{margin-top:1.25rem;break-after:avoid}.ex{padding:.9rem 0}.ex h4{break-after:avoid}.q,.intro{break-inside:avoid-page}.q{margin-top:.8rem}
 .key{display:block;break-before:page}.key>h2{margin-bottom:1rem;font-size:1.75rem}.key>h2 span{display:none}.key h3{margin:1.5rem 0 .5rem;font-size:1.25rem}.key h4{font-size:1.0625rem}.kex{padding:.6rem 0;border-bottom:1px solid #ddd}.kq{margin-top:.5rem}.kq,.key .fig{break-inside:avoid-page}.key .steps{padding-left:1.35rem}.key .ans{margin-top:.3rem;font-weight:600}
 svg.chart{max-width:20rem}svg.vierge{max-width:13cm}.a-tracer{break-inside:avoid-page}.vierge .fin{stroke:#ccc}.vierge .grid{stroke:#999}
}`,
  html({h,element,scene}){
    const corps=element(h,/<div class="wrap">/).dedans,how=element(corps,/<div class="how"/),nav=element(corps,/<nav class="chips"/),pied=element(corps,/<footer/),cle=element(corps,/<section class="key"/);
    let ch='',i=nav.fin,e;const S=[];// net : pictogramme retiré, titre de l'axe vertical au-dessus des graduations, étiquette « Rm » dégagée
    while((e=element(corps,/<section class="ch"/,i))){S.push(e.tout);i=e.fin}
    if(S.length!==7)throw new Error('chapitres : '+S.length);
    const n=(t,re)=>(t.match(re)||[]).length,gammes=t=>n(t,/class="num">Gamme/g),complets=t=>n(t,/class="num">Exercice/g);
    const tot=S.join(''),G=gammes(tot),X=complets(tot),Q=n(tot,/<div class="q"/g),[corps2,A]=reperes(tot);
    if(G+X!==101||Q!==350||A!==98)throw new Error(`comptes : ${G} gammes, ${X} exercices, ${Q} questions, ${A} repères`);
    // mode d'emploi : un encadré par consigne, libellé dans la marge
    const P=[...how.dedans.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/g)].map(m=>m[1]);if(P.length!==4)throw new Error('mode d’emploi');
    const maj=x=>x.trim().replace(/^./,c=>c.toUpperCase()),sans=x=>{const m=/^<b>([^<]*?)\s*:<\/b>([\s\S]*)$/.exec(x);return[m[1],maj(m[2])]};
    const [l1,x1]=sans(P[0]),[l3,x3]=sans(P[2]),[l4,x4]=sans(P[3]),emploi=`<div class="how"><b>${l1}</b><p>${x1}</p><p>${P[1]}</p></div><div class="how" id="notations"><b>${l4}</b><p>${x4}</p></div><div class="how"><b>${l3}</b><p>${x3}</p></div>`;
    const lignes=S.map((t,k)=>`<li><a href="#ch${k+1}"><span class="n">${k+1}</span><b>${/<h2><span>[^<]*<\/span>\s*([^<]*)<\/h2>/.exec(t)[1]}</b><small>${gammes(t)} gammes, ${complets(t)} exercices complets · <span class="sc" data-ch="${k+1}">0 / ${gammes(t)+complets(t)} exercices réussis</span></small></a></li>`).join('');
    const net=x=>x.replace(/[⚠ℹ]\uFE0F?\s*/g,'').replaceAll('x="6" y="18" class="axl"','x="6" y="-4" class="axl"').replaceAll('viewBox="0 0 380 280"','viewBox="0 -4 380 284"').replaceAll('x="200.8" y="225.0" class="lb"','x="146" y="205" class="lb"');
    ch=net(corps2).replace(/<h3>\d\. /g,'<h3>').replace(/ aria-label=""/g,' aria-label="Graphique de la solution"');
    const main=`<main id="main"><header id="top" class="tete accueil">${scene('microeconomie-exercices')}<div class="k-wrap"><h1>Syllabus d’exercices de microéconomie</h1><p class="k-lead">${G} gammes, ${X} exercices complets, ${Q} questions et ${A} graphiques à tracer, chapitres 1 à 7. Chaque question a sa solution détaillée, cachée.</p></div></header>
<div class="k-wrap colonne depart">${emploi}<div class="tools"><button type="button" class="btn ghost" id="hideall">Masquer toutes les solutions</button><button type="button" class="btn ghost" id="print">Imprimer</button></div>
<section class="toc" id="sommaire"><h2>Sommaire</h2><ol class="registre">${lignes}</ol></section></div>
<div class="k-wrap colonne">${ch}${net(cle.tout)}</div></main>`;
    const s=h.slice(h.lastIndexOf('<script'))+`<script>window.S_FAIT=v=>{const c=document.querySelector('.mast[data-ch="'+v.slice(2)+'"]');return!!(c&&c.checked)};window.S_COMPTE=()=>{const b=[...document.querySelectorAll('.ex .ok')],f=b.filter(x=>x.checked).length;return{f,t:b.length,texte:f+' exercice'+(f>1?'s':'')+' réussi'+(f>1?'s':'')+' sur '+b.length}}</script>`;
    return{main,pied:`<p>${pied.dedans.trim()}</p>`,scripts:s}
  }
};
