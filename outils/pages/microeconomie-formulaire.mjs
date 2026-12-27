import fs from 'node:fs';
const CH=['Coût d’opportunité et marge','Offre, demande, élasticités','L’intervention publique','Production, coûts, profit','Concurrence parfaite et monopole','La concurrence imparfaite','Le consommateur'];
// mini-exercices : exercices.txt, trois par formule, dans l'ordre des formules. La réponse est le résultat du calcul montré dans la correction.
const nombre=x=>String(Math.round(x*100)/100).replace('-','−').replace('.',',').replace(/\d(?=\d{3}(?!\d))/g,'$&\u202f');
function exercices(h){const T=fs.readFileSync(new URL('../sources/microeconomie-formulaire/exercices.txt',import.meta.url),'utf8').replace(/(?<=\d) (?=[%€])| (?=[:;?!](?!:))/g,'\u00a0').split('\n').filter(l=>l&&l[0]!=='#'),X={};let id;
  for(const l of T){if(l[0]==='@'){X[id=l.slice(1).trim()]=[];continue}
    const [,q,s,r]=/^(.+?)\s(=>|::)\s(.+)$/.exec(l)||[];if(!q)throw new Error('exercice illisible : '+l);
    if(s==='::'){const i=r.indexOf(' | '),o=r.slice(0,i).split(' / ');if(i<0||o.length<2)throw new Error('choix incomplet : '+l);X[id].push({q,o,n:r.slice(i+3)});continue}
    const [c,u='',n='']=r.split(/\s*\|\s*/),e=c.replace(/−/g,'-').replace(/×/g,'*').replace(/÷/g,'/').replace(/(\d),(\d)/g,'$1.$2').replace(/(\d) (?=\d{3}\b)/g,'$1');
    if(!/^[\d\s.()+*/-]+$/.test(e))throw new Error('calcul illisible : '+l);
    const v=Number(new Function('return '+e)().toFixed(9));if(!Number.isFinite(v)||Math.abs(v*100-Math.round(v*100))>1e-6)throw new Error('réponse à plus de deux décimales : '+l);
    X[id].push({q,v,c:/^−?[\d ,]+$/.test(c)?nombre(v):c+' = '+nombre(v),u,n})}
  let k=0;for(const [,i,f] of h.matchAll(/<article id="([\w-]+)">.*?<ul class="f">(.*?)<\/ul>/gs)){k++;const n=f.match(/<li>/g).length*3;if(X[i]?.length!==n)throw new Error(`exercices de ${i} : ${X[i]?.length} au lieu de ${n}`)}
  if(k!==Object.keys(X).length)throw new Error('exercices sans fiche');return X}
export default {
  onglet:'Formulaire de microéconomie',court:'Formulaire de micro',debut:'#top',vide:'32 fiches de calcul',mode:'defile',etapes:'article',quoi:'Ce formulaire peut',
  desc:'Formulaire de microéconomie, bac 1 ingénieur de gestion : 32 fiches de calcul avec formules, méthodes et piège, 291 mini-exercices corrigés et les quatre structures de marché comparées.',
  plan:[{h:'#top',vue:'top',t:'Les quatre marchés',compte:0},{h:'#change',vue:'change',t:'Une donnée change',compte:0},{h:'#calcul',vue:'calcul',t:'Calculateur',compte:0},...CH.map((t,i)=>({h:'#ch'+(i+1),vue:'ch'+(i+1),n:i+1,t}))],
  liens:[['/cours/microeconomie/','livre','Synthèse de micro'],['/cours/microeconomie-exercices/','exercice','Syllabus d’exercices']],
  recettes:[['solution',['details.fiche','details.entr'],{CORPS:'div'}],['outil','.calc']],
  css:`
.colonne{container:colonne/inline-size}html{scroll-padding-top:calc(var(--barre) + 5.5rem)}
.sec{margin-top:4.5rem}.sec>h2{margin-bottom:1rem;font-size:clamp(1.625rem,1.35rem + 1.1vw,2.125rem);font-stretch:115%}.sec>p{max-width:var(--mesure);margin-bottom:1rem}
#marches{margin-top:0}
/* quatre graphiques */
.g{display:grid;grid-template-columns:1fr 1fr;gap:1.5rem 1.25rem;margin-bottom:2rem}@container colonne (min-width:44rem){.g{grid-template-columns:repeat(4,1fr)}}
.g figure{display:flex;flex-direction:column;margin:0;min-width:0;border-top:1px solid var(--encre);padding-top:.6rem}.g h3{min-height:2.5em;font-size:1rem;line-height:1.25}
.g svg{display:block;overflow:visible;width:100%;height:auto;margin:.35rem 0}.g svg text{font-family:var(--police);font-size:15.5px;font-weight:620;fill:var(--encre)}
.g polyline{fill:none;stroke-width:2.2;stroke:var(--encre)}.g .ax{fill:none;stroke:var(--encre-3);stroke-width:1.2}.g .mr{stroke-dasharray:5 3}.g .mc{stroke:var(--vert)}.g .cm{stroke:var(--laiton)}.g .gap{stroke-dasharray:2 3;stroke:var(--encre-3)}
.g .guide{fill:none;stroke:var(--encre-3);stroke-dasharray:2 3}.g circle{fill:var(--encre)}.g .pi{fill:var(--vert-pale)}.g .ps{fill:var(--rouge-pale)}
.g figcaption{font-size:.9375rem;line-height:1.4;color:var(--encre-2)}.g figcaption b{color:var(--encre);font-size:1.0625rem}
/* tableaux */
.scroll :is(th,td){text-align:left;vertical-align:top}#marches table{table-layout:fixed}.scroll .name{width:8.5rem}.key td{font-weight:640}.key .name{color:var(--vert)}
@media(max-width:47rem){.scroll table{min-width:46rem}.scroll .name{position:sticky;left:0;z-index:1;width:6.6rem;padding-right:.5rem;background:var(--papier)}}
/* calculateur */
.in{display:grid;grid-template-columns:1fr 1fr;gap:1rem}.in label{font-size:.9375rem;font-weight:600}.in input{width:100%;margin-top:.3rem}@container colonne (min-width:36rem){.in{grid-template-columns:repeat(4,1fr)}}
.out{display:grid;gap:1.75rem;margin-top:1.6rem}@container colonne (min-width:36rem){.out:has(dl){grid-template-columns:1fr 1fr}}.out h3{padding-top:.7rem;border-top:1px solid var(--laiton);font-size:1.125rem}
.out dl{display:grid;grid-template-columns:repeat(3,auto);justify-content:start;gap:.1rem 1.4rem;margin:.7rem 0}.out dt{font-size:.9375rem;color:var(--encre-2)}.out dd{grid-row:2;margin:0;font-size:1.75rem;font-weight:660;font-stretch:110%;line-height:1.15;font-variant-numeric:tabular-nums}.out p{margin-top:.35rem;font-size:.9688rem}
/* fiches */
.cherche{position:sticky;top:var(--barre);z-index:3;display:flex;gap:.6rem;padding:.75rem 0;background:var(--papier);border-bottom:1px solid var(--filet-2)}.cherche input{flex:1;min-width:0}.cherche button{white-space:nowrap}
.none{display:none;padding:1.5rem 0;font-weight:600}.ch{margin-top:3.5rem;scroll-margin-top:0}.ch[hidden],article[hidden]{display:none}
.ch>h2{display:flex;align-items:baseline;gap:.9rem;padding-top:1rem;border-top:3px solid var(--encre);font-size:clamp(1.625rem,1.35rem + 1vw,2.125rem);font-stretch:113%;letter-spacing:-.022em}.ch>h2 span{color:var(--encre-3);font-size:1.25rem;font-weight:600;font-stretch:100%}
article{padding:1.5rem 0 1.25rem;border-bottom:1px solid var(--filet-2)}article>h3{font-size:1.25rem;font-stretch:106%}
.f{list-style:none;margin:.8rem 0 1rem;padding:0}.f li{max-width:none;margin:0;padding:.4rem 0;border-top:1px solid var(--filet)}.f b{font-size:1.0625rem;font-weight:640}.f span{margin-left:.35rem;color:var(--encre-2);font-size:.9375rem}
.fiche h4{margin-top:1.1rem;font-size:1.0313rem}.fiche .m>h4:first-child{margin-top:0}.fiche ol{margin:.35rem 0 0;padding-left:1.3rem}.fiche li+li{margin-top:.25rem}.fiche li::marker{color:var(--encre-3)}
/* mini-exercices : les formules disparaissent pendant l'entraînement */
article:has(.entr[open])>.f{display:none}article:has(.entr[open])>h3{margin-bottom:.8rem}.entr{margin-top:.6rem}.entr summary span{color:var(--encre-2);font-weight:500}.entr>div>p{font-size:.9375rem;color:var(--encre-2)}
.entr ol{list-style:none;margin:.4rem 0 1.2rem;padding:0}.entr li{max-width:none;margin:0;padding:1rem 0 1.1rem;border-bottom:1px solid var(--filet-2)}.entr label,.entr .q{display:block;max-width:var(--mesure);font-weight:600}
.entr .l{display:flex;flex-wrap:wrap;align-items:center;gap:.5rem .6rem;margin-top:.6rem}.entr input{width:7.5rem;min-height:2.75rem}.entr .l span{margin-right:.4rem;color:var(--encre-2)}.entr .l .btn{min-height:2.75rem}
.entr .o{white-space:normal;text-align:left}.entr .o[disabled]{opacity:.6}.entr .o.juste{opacity:1;border-color:var(--ok);color:var(--ok)}.entr .o.faux{opacity:1;border-color:var(--rouge);color:var(--rouge);text-decoration:line-through}
.entr .r{margin-top:.6rem}.entr .r:empty{display:none}.entr .r b{display:block}.entr .r.juste>b:first-child{color:var(--ok)}.entr .r.faux>b:first-child{color:var(--rouge)}.entr .r span{display:block;font-variant-numeric:tabular-nums}
.fiche .p{margin-top:1.1rem}.fiche .p b{color:var(--rouge)}
label.done{display:flex;align-items:center;gap:.7rem;width:fit-content;min-height:2.75rem;margin-top:.6rem;font-weight:560;cursor:pointer}label.done input{width:1.4rem;height:1.4rem}
@media print{.cherche,#calcul,label.done,.entr,.fiche>summary{display:none!important}article>.f{display:block!important}.g{grid-template-columns:repeat(4,1fr)}.scroll table{min-width:0;font-size:8.5pt}.sec,.ch{margin-top:1.5rem}article,.g figure,tr{break-inside:avoid-page}article{padding:.7rem 0}}`,
  html({h,element,remplacer,scene}){
    const g=element(h,/<div class="g"/).tout,sec=id=>element(h,new RegExp(`<section class="sec" id="${id}"`)).tout;
    let fiches=sec('calculs'),n=0;
    fiches=fiches.slice(0,element(fiches,/<div class="nav scroll"/).debut)+fiches.slice(element(fiches,/<div class="nav scroll"/).fin);
    fiches=remplacer(fiches,/<article id="([\w-]+)">([\s\S]*?)<details>(<summary>[\s\S]*?<\/summary>)([\s\S]*?)<\/details><\/article>/g,(m,id,a,s,c)=>(n++,`<article id="${id}">${a}<details class="fiche">${s}<div>${c}</div></details><details class="entr"><summary>S’entraîner <span></span></summary><div></div></details><label class="done"><input type="checkbox" class="ok" data-fiche="${id}">Je connais cette fiche</label></article>`));
    // les formules restent en lettres : les chiffres vont dans exercices.txt
    for(const f of h.match(/<ul class="f">.*?<\/ul>/g))if(/\d/.test(f.replace(/\b(0,5|0|1|100|[QP][123])\b/g,'')))throw new Error('donnée d’exemple dans une formule : '+f);
    if(n!==32)throw new Error('fiches : '+n);
    fiches=remplacer(fiches,'<div class="bar">','<div class="cherche">');fiches=remplacer(fiches,'<button id="all"','<button class="btn ghost" id="all"');
    CH.forEach((t,i)=>{fiches=remplacer(fiches,new RegExp(`(<h2><span>${i+1}</span>)[^<]*`),(m,a)=>a+t)});
    const marches=remplacer(sec('marches'),/(<h2>[^<]*<\/h2>)/,(m,a)=>a+g);
    const main=`<main id="main"><div id="top"><header class="tete accueil">${scene('microeconomie')}<div class="k-wrap"><h1>Formulaire de microéconomie</h1><p class="k-lead">Dans tous les marchés, le profit est maximal quand Rm = Cm. Ce qui change d’un marché à l’autre : la recette marginale et la façon de trouver le prix. 32 fiches de calcul, avec les méthodes, le piège et trois mini-exercices par formule.</p></div></header>
<div class="k-wrap colonne">${marches}</div></div><div class="k-wrap colonne">${sec('change')}${sec('calcul')}${fiches}</div></main>`;
    let s=h.slice(h.lastIndexOf('<script'));
    // nombres lus comme dans les autres calculateurs du site
    s=remplacer(s,/const num=i=>\{[^\n]*\n/,"const num=i=>{const v=lireChamp($(i));return v===null?NaN:v};\n");
    s=remplacer(s,"$(i).addEventListener('input',calc);calc();","$(i).addEventListener('input',garder(calc,$('out')));garder(calc,$('out'))();");
    s=remplacer(s,'}</script>',`const CLE='formulaire-micro',cases=[...document.querySelectorAll('[data-fiche]')];let su=[];try{su=JSON.parse(localStorage.getItem(CLE))||[]}catch{}
cases.forEach(c=>{c.checked=su.includes(c.dataset.fiche);c.addEventListener('change',()=>{try{localStorage.setItem(CLE,JSON.stringify(cases.filter(x=>x.checked).map(x=>x.dataset.fiche)))}catch{}})});
window.S_FAIT=v=>{const L=cases.filter(c=>c.closest('#'+v));return L.length>0&&L.every(c=>c.checked)};
window.S_COMPTE=()=>{const f=cases.filter(c=>c.checked).length;return{f,t:cases.length,texte:f+' fiche'+(f>1?'s':'')+' connue'+(f>1?'s':'')+' sur '+cases.length}};
}</script>`);
    s=remplacer(s,'}</'+'script>',`
/* mini-exercices, construits à l'ouverture du bloc */
const X=JSON.parse($('exos').textContent),CX='formulaire-micro-ex',el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e};let fait={};try{fait=JSON.parse(localStorage.getItem(CX))||{}}catch{}
document.querySelectorAll('.entr').forEach(d=>{const fiche=d.closest('article'),id=fiche.id,L=X[id],s=d.querySelector('summary'),corps=d.querySelector('div'),F3=[...fiche.querySelectorAll('.f b')];
 const compter=()=>{const n=L.filter((_,i)=>fait[id+'.'+i]).length;s.querySelector('span').textContent=n?n+' sur '+L.length+(n>1?' réussis':' réussi'):L.length+' mini-exercices'};compter();
 const poser=()=>{const ol=el('ol'),re=el('button','btn ghost','Recommencer');re.type='button';re.onclick=()=>{poser();corps.querySelector('input,.o').focus()};
  L.forEach((x,i)=>{const li=el('li'),r=el('p','r'),z=el('div','l'),n='x-'+id+'-'+i;r.setAttribute('role','status');
   const dire=(bon,titre,sol)=>{r.className='r '+(bon==null?'':bon?'juste':'faux');r.replaceChildren(el('b','',titre));if(sol){const f=el('b');f.innerHTML=F3[Math.floor(i/3)].innerHTML;r.append(f);if(x.c)r.append(el('span','',x.c+(x.u?' '+x.u:'')));if(x.n)r.append(el('span','',x.n))}};
   const reussi=champ=>{fait[id+'.'+i]=1;sauver(CX,JSON.stringify(fait),champ);compter()};
   if(x.o){const q=el('p','q',x.q);q.id=n;z.setAttribute('role','group');z.setAttribute('aria-labelledby',n);const B=melanger(x.o).map(k=>{const b=el('button','btn ghost o',x.o[k]);b.type='button';b.onclick=()=>{B.forEach(([c,j])=>{c.disabled=true;if(!j)c.classList.add('juste')});if(k)b.classList.add('faux');dire(!k,k?'Non : '+x.o[0]:'Juste.',1);if(!k)reussi(z)};return[b,k]});z.append(...B.map(b=>b[0]));li.append(q,z,r)}
   else{const f=el('form'),q=el('label','',x.q),c=el('input'),v=el('button','btn','Vérifier'),m=el('button','k-linkbtn','Voir la réponse');q.htmlFor=c.id=n;c.type='text';c.autocomplete='off';c.inputMode=x.v<0?'text':'decimal';m.type='button';
    const finir=()=>{c.disabled=v.disabled=true;m.remove()};m.onclick=()=>{finir();dire(null,'Réponse',1)};
    f.onsubmit=e=>{e.preventDefault();let y;try{y=lireChamp(c)}catch(e){return dire(false,e.message)}if(y===null)return dire(false,'Écris ta réponse.');if(Math.abs(y-x.v)<.0051){finir();dire(true,'Juste.',1);reussi(z)}else{dire(false,y&&Math.abs(y+x.v)<.0051?'Presque : vérifie le signe.':'Non. Refais ton calcul ou affiche la réponse.');c.select()}};
    f.noValidate=true;z.append(c);if(x.u)z.append(el('span','',x.u));z.append(v,m);f.append(q,z);li.append(f,r)}
   ol.append(li)});
  corps.replaceChildren(el('p','','Les formules sont cachées : ferme ce bloc pour les revoir. Écris les nombres négatifs avec leur signe.'),ol,re)};
 // les formules se cachent au-dessus : le bouton reste sous le doigt
 s.addEventListener('click',e=>{e.preventDefault();const y=s.getBoundingClientRect().top;if(!d.open&&!corps.firstChild)poser();d.open=!d.open;scrollBy({top:s.getBoundingClientRect().top-y,behavior:'instant'})});
});
}</`+'script>');
    s='<script type="application/json" id="exos">'+JSON.stringify(exercices(h)).replace(/</g,'\\u003c')+'</'+'script>\n'+s;
    s=s.replace(/ ([:;])(?= )/g,'\u00a0$1');// textes du calculateur
    return{main,pied:'<p>Contenu tiré des supports du cours (diapos, TP, syllabus). Les mini-exercices ont été écrits pour ce formulaire : leurs chiffres ne viennent pas du cours. CM et CMT désignent le même coût moyen total ; π est le profit.</p>',scripts:s}
  }
};
