/* Outils communs : hasard reproductible, nombres, constructeurs de questions */
window.L=(()=>{
let g=1;
const seed=s=>{g=(s>>>0)||1};
/* même graine = même variante : une séance interrompue se reprend à l'identique */
const rnd=()=>{g=(g+0x6D2B79F5)>>>0;let t=g;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296};
const ri=(a,b,s=1)=>a+s*Math.floor(rnd()*((b-a)/s+1));
const pk=a=>a[Math.floor(rnd()*a.length)];
const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const rd=(v,d=2)=>{const k=10**d,r=Math.round((v+Number.EPSILON*Math.sign(v))*k)/k;return Object.is(r,-0)?0:r};
const f=(v,d=2)=>rd(v,d).toLocaleString('fr-BE',{maximumFractionDigits:d}).replace(/[\u202f\u00a0\s.]/g,'\u00a0').replace('-','−');
const num=s=>{s=String(s).trim().replace(/[\s\u00a0\u202f€%]/g,'').replace(/[−–]/g,'-').replace(',','.');
 if(/^-?[\d.]+\/-?[\d.]+$/.test(s)){const[p,q]=s.split('/').map(Number);return p/q}
 return /^[+-]?(\d+\.?\d*|\.\d+)$/.test(s)?Number(s):NaN};
/* « 1.250 » : 1250 en comptabilité belge, 1,25 ailleurs ; la correction accepte les deux lectures */
const nums=s=>{const t=String(s).replace(/[\s\u00a0\u202f€%]/g,'').replace(/[−–]/g,'-'),v=num(s);return/^[+-]?[1-9]\d{0,2}(\.\d{3})+(,\d+)?$/.test(t)?[...(isNaN(v)?[]:[v]),num(t.replace(/\./g,''))]:[v]};
const cut=s=>{const i=s.indexOf(' :: ');return i<0?[s,'']:[s.slice(0,i),s.slice(i+4)]};
/* Q : une bonne réponse (la première) · M : plusieurs · K : classer · O : ordonner · N : nombre · T : texte · R : rédaction · J : écriture comptable · G : tableau · S : curseur · X : variante tirée au sort · H : indices */
const Q=(q,...o)=>({k:'Q',q,o:o.map(cut),a:0});
const M=(q,...o)=>({k:'M',q,o:o.map(s=>{const[t,w]=cut(s.slice(1));return[t,w,s[0]==='+']})});
const K=(q,c,...it)=>({k:'K',q,c:c.split('|'),it:it.map(s=>{const[t,w]=cut(s.slice(2));return[t,w,+s[0]]})});
const O=(q,o,s)=>({k:'O',q,o,s});
const N=(q,a,u,s,x={})=>({k:'N',q,a,u,s,...x});
const T=(q,a,s,x={})=>({k:'T',q,a:a.split('|'),s,...x});
const R=(q,g,s)=>({k:'R',q,g,s});
const J=(q,r,s,d=[])=>({k:'J',q,r,s,d});
const G=(q,c,r,s,x={})=>({k:'G',q,c,r,s,...x});
const S=(q,x,s)=>({k:'S',q,...x,s});
const X=fn=>({k:'X',fn});
const H=(it,...h)=>it.k==='X'?X(()=>({...it.fn(),h})):({...it,h});
/* mise en forme commune aux mathématiques et à la statistique */
const F=(a,b)=>`<span class="fr"><span>${a}</span><span>${b}</span></span>`;
const nz=(a,b)=>{let v;do v=ri(a,b);while(!v);return v};
/* nombre négatif entre parenthèses dans un calcul */
const p_=v=>v<0?`(${f(v,3)})`:f(v,3);
/* une variante dont deux propositions coïncident perd la seconde */
const U=(q,b,...m)=>{const v=new Set([b.split(' :: ')[0]]);return Q(q,b,...m.filter(x=>{const t=x.split(' :: ')[0];return!v.has(t)&&v.add(t)}))};
const OK='var(--k-ok)',KO='var(--k-bad)',AC='var(--k-acc)',CC='currentColor';
/* repère : l = courbes [f, couleur, nom, pointillé], pts = [x, y, lettre], r = rectangles [x1, x2, hauteur, couleur, opacité], sg = segments [x1, y1, x2, y2, couleur, pointillé] ; ux, uy = pas des graduations */
const pl=({x0,x1,y0,y1,l=[],pts=[],r=[],sg=[],t='',ux=1,uy=1})=>{const g0=x0<0?10:38,A=x=>((x-x0)/(x1-x0)*(350-g0)+g0).toFixed(1),B=y=>(242-(y-y0)/(y1-y0)*232).toFixed(1),ox=Math.min(Math.max(0,x0),x1),oy=Math.min(Math.max(0,y0),y1);let s='';
 for(let i=Math.ceil(x0/ux-1e-9);i*ux<=x1+1e-9;i++)s+=`<path d="M${A(i*ux)} 10V242" stroke="currentColor" opacity=".13"/>${i?`<text x="${A(i*ux)}" y="${Math.min(+B(oy)+14,252)}" font-size="11" text-anchor="middle" fill="currentColor">${f(i*ux)}</text>`:''}`;
 for(let i=Math.ceil(y0/uy-1e-9);i*uy<=y1+1e-9;i++)s+=`<path d="M${g0} ${B(i*uy)}H350" stroke="currentColor" opacity=".13"/>${i?`<text x="${Math.max(+A(ox)-5,20)}" y="${+B(i*uy)+4}" font-size="11" text-anchor="end" fill="currentColor">${f(i*uy)}</text>`:''}`;
 s+=r.map(([a,b,h,c,o=1])=>`<rect x="${A(a)}" y="${B(h)}" width="${(A(b)-A(a)).toFixed(1)}" height="${(B(0)-B(h)).toFixed(1)}" fill="${c}" fill-opacity="${o}" stroke="${c}"/>`).join('');
 s+=`<path d="M${g0} ${B(oy)}H350M${A(ox)} 10V242" stroke="currentColor" stroke-width="1.6"/>`;
 for(const[fn,c,n,d]of l){let g=[],u=null;const G=[g];for(let i=0;i<=170;i++){const x=x0+(x1-x0)*i/170,y=fn(x);if(Number.isFinite(y)&&y>=y0&&y<=y1){g.push(A(x)+','+B(y));u=[x,y]}else if(g.length)G.push(g=[])}
  s+=G.filter(g=>g.length>1).map(g=>`<polyline points="${g.join(' ')}" fill="none" stroke="${c}" stroke-width="2.6"${d?' stroke-dasharray="6 5"':''}/>`).join('');
  if(n&&u)s+=`<text x="${Math.min(+A(u[0])-6,340)}" y="${Math.min(Math.max(+B(u[1])-7,20),236)}" font-size="14" font-weight="700" text-anchor="end" fill="${c}">${n}</text>`}
 s+=sg.map(([a,b,c,d,k,p])=>`<path d="M${A(a)} ${B(b)}L${A(c)} ${B(d)}" stroke="${k}" stroke-width="2.4" fill="none"${p?' stroke-dasharray="5 4"':''}/>`).join('');
 s+=pts.map(([x,y,n])=>`<circle cx="${A(x)}" cy="${B(y)}" r="5" fill="currentColor"/>${n?`<text x="${+A(x)+8}" y="${+B(y)-7}" font-size="14" font-weight="700" fill="currentColor">${n}</text>`:''}`).join('');
 return`<svg viewBox="0 0 360 256" role="img" aria-label="${t}">${s}</svg>`};
return{seed,rnd,ri,pk,sh,rd,f,num,nums,Q,M,K,O,N,T,R,J,G,S,X,H,F,nz,p_,U,pl,OK,KO,AC,CC};
})();
window.COURS={};window.BANQUE={};
const cours=c=>{COURS[c.id]=c},banque=(id,b)=>{BANQUE[id]=b};
/* Jeu : séances, correction, révision espacée, progression. Contenu dans /jeu/cours/ et /jeu/banque/, chargé cours par cours */
{
const VERSION=new URL(document.currentScript.src).search;
const{seed,sh,f,num,nums}=L,mil=x=>nums(x).at(-1);
const app=document.getElementById('app'),$=s=>app.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const s_=(n,m)=>n+' '+m+(n>1?'s':'');
/* espaces insécables : la ponctuation et les unités ne passent pas seules à la ligne */
const pose=h=>{app.innerHTML=h;const w=document.createTreeWalker(app,4);for(let n;n=w.nextNode();)if(!/OPTION|TEXTAREA/.test(n.parentNode.nodeName)){const t=n.data.replace(/ (?=[?!:;»%€])/g,'\u00a0').replace(/« /g,'«\u00a0').replace(/([−+×÷=]) (?=\S)/g,'$1\u00a0').replace(/; (?=[^();]{1,7}\))/g,';\u00a0');if(t!==n.data)n.data=t}
 /* un tableau large défile dans son cadre, jamais la page */
 for(const t of app.querySelectorAll('table'))if(!t.closest('.tw')){const d=document.createElement('div');d.className='tw';t.replaceWith(d);d.append(t)}};

/* p : première lettre des identifiants de chapitre · s : dossier de la synthèse et objet 3D · nb : nombre de chapitres */
const LISTE=[
 {id:'compta',p:'k',nom:'Comptabilité générale',svc:'Tenir les livres d\'une PME belge',s:'comptabilite',nb:7},
 {id:'maths',p:'m',nom:'Mathématiques 1',svc:'Modéliser, dériver, optimiser',s:'mathematiques',nb:7},
 {id:'micro',p:'e',nom:'Microéconomie',svc:'Fixer un prix, comprendre un marché',s:'microeconomie',nb:7},
 {id:'stat',p:'s',nom:'Statistique',svc:'Faire parler les données',s:'statistique',nb:8},
 {id:'droit',p:'d',nom:'Droit civil',svc:'Conseiller, prouver, garantir',s:'droit-civil',nb:7},
 {id:'anglais',p:'a',nom:'Anglais',svc:'Clients internationaux',s:'anglais',nb:15},
 {id:'nl',p:'n',nom:'Néerlandais',svc:'Clients flamands',s:'neerlandais',nb:8}];
const coursDe=h=>LISTE.find(c=>c.id===h)||LISTE.find(c=>c.p===h[0]);
const TOTAL=LISTE.reduce((s,c)=>s+c.nb,0),ACQUIS=14;
const GRADES=[[0,'Stagiaire'],[3,'Assistant junior'],[8,'Assistant'],[16,'Consultant junior'],[28,'Consultant'],[42,'Consultant senior'],[TOTAL,'Associé']];

/* ---------- progression : l leçons, c dossiers, w rédactions, x examens, r révision [boîte, échéance, dernier jour], run séance ---------- */
const CLE='cabinet-bac1';
let P={v:1,l:{},c:{},w:{},x:{},r:{},run:null};
const jour=()=>{const d=new Date();return Math.floor((d.getTime()-d.getTimezoneOffset()*6e4)/864e5)};
const sauve=()=>{P.t=Date.now();try{localStorage.setItem(CLE,JSON.stringify(P));const s=JSON.parse(localStorage.getItem('s-prog')||'{}');s.jeu={f:LISTE.reduce((n,c)=>n+nbAcquis(c),0),t:TOTAL};localStorage.setItem('s-prog',JSON.stringify(s));garde=true}catch{garde=false}};
let garde=true;
const OU=()=>garde?(localStorage.getItem('s-sync')?'Ta progression suit sur tes <a href="/progression/">appareils reliés</a>.':'Ta progression est gardée dans ce navigateur. Pour la retrouver sur un autre appareil, <a href="/progression/">relie-les</a>.'):'Attention : ce navigateur refuse d\'enregistrer ta progression. Elle sera perdue à la fermeture de la page.';
const valide=d=>d&&d.v===1&&['l','c','w','x','r'].every(k=>d[k]&&typeof d[k]==='object');
const PAS=[1,1,3,7,14,30];
const note=(id,ok)=>{const j=jour(),r=P.r[id]?[...P.r[id]]:[0,0,0],neuf=!P.r[id];
 if(!ok){r[0]=0;r[1]=j+1}else if(neuf||r[1]<=j){r[0]=Math.min(5,r[0]+1);r[1]=j+PAS[r[0]]}
 r[2]=j;P.r[id]=r};
const dus=c=>Object.keys(P.r).filter(i=>P.r[i][1]<=jour()&&coursDe(i.split('.')[0])&&(!c||coursDe(i.split('.')[0]).id===c));
const acquis=h=>(P.x[h]||0)>=ACQUIS;
const nbAcquis=c=>{let n=0;for(let i=1;i<=c.nb;i++)n+=acquis(c.p+i);return n};

/* ---------- contenus ---------- */
const attente={};
const charge=id=>attente[id]??=Promise.all(['cours','banque'].map(d=>new Promise((ok,ko)=>{const s=document.createElement('script');s.src='/jeu/'+d+'/'+id+'.js'+VERSION;s.onload=ok;s.onerror=()=>{delete attente[id];ko(Error(id))};document.head.append(s)})));
const chap=h=>COURS[coursDe(h).id].ch.find(x=>x.id===h);
const banq=h=>BANQUE[coursDe(h).id]?.[h]||{};
const conv=t=>Array.isArray(t)?{k:'Q',q:t[0],o:t[1].map((o,i)=>[o,(t[3]||[])[i]||'']),a:t[2],s:t[3]&&!Array.isArray(t[3])?t[3]:undefined}:t;
function brut(id){const[h,p,j]=id.split('.'),n=+p.slice(1);
 if(p[0]==='x')return conv(BANQUE[coursDe(h).id].examens[n][j]);
 if(p[0]==='n')return j==='a'?chap(h).n[n].av:chap(h).n[n].q[+j.slice(1)];
 if(p[0]==='c')return chap(h).cas[n].et[+j];
 if(p[0]==='b')return conv(banq(h).qcm[n]);
 if(p[0]==='e'){const[t,q,s]=banq(h).ex[n];return{k:'R',t,q,s}}
 const[q,s]=banq(h).memo[n];return{k:'F',q,s}}
let vus={};
function inst(id,g){const k=id+'#'+g;if(vus[k])return vus[k];const b=brut(id);if(!b)throw Error('question absente : '+id);
 seed(g);const q=b.k==='X'?{...b.fn(),x:1}:{...b};
 if(q.k==='Q'||q.k==='M')q.ord=sh(q.o.map((_,i)=>i));
 if(q.k==='K')q.ord=sh(q.it.map((_,i)=>i));
 if(q.k==='O')do q.ord=sh(q.o.map((_,i)=>i));while(q.ord.every((v,i)=>v===i));
 if(q.k==='J'){const plan=COURS[coursDe(id).id].plan||[],bons=q.r.map(r=>r[0]);q.cp=[...new Set([...bons,...q.d.map(d=>[].concat(d)[0]),...sh(plan).slice(0,Math.max(0,8-q.d.length))])].sort((a,b)=>a.localeCompare(b,'fr'))}
 return vus[k]=q}
const existe=id=>{try{return!!brut(id)}catch{return false}};

/* ---------- correction : null si vide, sinon p entre 0 et 1, msg, bad ---------- */
const txt=s=>String(s).toLowerCase().normalize('NFC').replace(/[’‘`´]/g,"'").replace(/[.!?…]+\s*["“”»]?\s*$/,'').replace(/[,;:"“”«»]/g,' ').replace(/\s+/g,' ').trim();
/* contractions anglaises : « 's » se lit is ou has, « 'd » had ou would, sinon tel quel (possessif) */
const lect=(s,i=0)=>{if(!i)s=s.replace(/\bwon't\b/g,'will not').replace(/\bcan't\b|\bcannot\b/g,'can not').replace(/n't\b/g,' not').replace(/'ve\b/g,' have').replace(/'re\b/g,' are').replace(/'ll\b/g,' will').replace(/\bi'm\b/g,'i am');
 const k=s.slice(i).search(/'[sd]\b/)+i;if(k<i)return[s];const a=s.slice(0,k),z=s.slice(k+2);
 return[...lect(s,k+2),...(s[k+1]==='s'?[' is',' has']:[' had',' would']).flatMap(x=>lect(a+x+z,k+x.length))]};
/* la réponse attendue est écrite sans contraction ; celle de l'élève peut en contenir */
const pareil=(v,a)=>lect(txt(v)).includes(lect(txt(a))[0]);
const bon=(v,a,q)=>Math.abs(v-a)<=(q.tol??.0051)+1e-9;
const vide=v=>v==null||v===''||(Array.isArray(v)&&!v.some(x=>!vide(x)));
const NOTE={
 Q:(q,a)=>a==null?null:{p:+(a===q.a),bad:[a]},
 M:(q,a)=>{if(vide(a))return null;const t=q.o.filter(o=>o[2]).length,b=a.filter(i=>q.o[i][2]).length,m=a.length-b;return{p:Math.max(0,(b-m)/t),msg:(t>b?`Il en manque ${t-b}. `:'')+(m?`${m} de trop.`:'')}},
 K:(q,a)=>{if(!a||a.filter(x=>x!=null).length<q.it.length)return null;const bad=q.it.map((x,i)=>a[i]===x[2]?-1:i).filter(i=>i>=0);return{p:1-bad.length/q.it.length,bad,msg:`${q.it.length-bad.length} sur ${q.it.length}. Reprends les lignes marquées d'une croix.`}},
 O:(q,a)=>{if(!a||a.length<q.o.length)return null;const n=a.filter((x,i)=>x===i).length;return{p:n/q.o.length,msg:`${s_(n,'élément')} à la bonne place sur ${q.o.length}.`}},
 N:(q,a)=>{if(vide(a))return null;const vs=nums(a),v=vs[0];if(isNaN(v))return{inv:'Écris un nombre, par exemple 1250 ou 12,5.'};if(vs.some(v=>bon(v,q.a,q)))return{p:1};
  const e=(q.err||[]).find(e=>vs.some(v=>bon(v,e[0],q)));
  return{p:0,msg:e?e[1]:q.a&&bon(v,-q.a,q)?'La valeur est bonne, pas le signe.':q.a&&(bon(v,q.a*100,q)||bon(v,q.a/100,q))?'Facteur 100 d\'écart : pourcentage ou nombre décimal ?':q.a&&Math.abs(v/q.a-1)<.02&&!Number.isInteger(q.a)?'Très proche : vérifie tes arrondis.':'Ce n\'est pas ça. Reprends le calcul étape par étape.'}},
 T:(q,a)=>{if(vide(a))return null;if(q.a.some(x=>pareil(a,x)))return{p:1};const e=(q.err||[]).find(e=>pareil(a,e[0]));return{p:0,msg:e?e[1]:'Ce n\'est pas ça. Relis la phrase et la règle.'}},
 J:(q,a)=>{const l=(a||[]).filter(r=>r&&r[0]&&(!vide(r[1])||!vide(r[2])));if(!l.length)return null;
  const x=[];for(const r of l){const d=vide(r[1])?0:mil(r[1]),c=vide(r[2])?0:mil(r[2]);if(isNaN(d)||isNaN(c))return{inv:'Un montant n\'est pas un nombre.'};if(d)x.push([r[0],d,'D']);if(c)x.push([r[0],c,'C'])}
  const y=q.r.flatMap(r=>[...(r[1]?[[r[0],r[1],'D']]:[]),...(r[2]?[[r[0],r[2],'C']]:[])]);
  const eq=(p,q)=>p[0]===q[0]&&Math.abs(p[1]-q[1])<.011&&p[2]===q[2];
  const ok=y.filter(p=>x.some(r=>eq(r,p))).length,D=x.reduce((s,r)=>s+(r[2]==='D'?r[1]:-r[1]),0);
  if(ok===y.length&&x.length===y.length)return{p:1};
  const inv=y.length===x.length&&y.every(p=>x.some(r=>r[0]===p[0]&&r[2]!==p[2])),cpt=y.every(p=>x.some(r=>r[0]===p[0]&&r[2]===p[2])),pie=q.d.find(d=>Array.isArray(d)&&x.some(r=>r[0]===d[0]));
  return{p:Math.max(0,ok-Math.max(0,x.length-y.length))/y.length*.9,msg:pie?pie[1]:Math.abs(D)>.011?`Débit et crédit diffèrent de ${f(Math.abs(D))} € : l'écriture n'est pas équilibrée.`:inv?'Les comptes sont bons, mais débit et crédit sont inversés.':cpt?'Les comptes sont bons. Vérifie les montants.':`${s_(ok,'ligne')} juste${ok>1?'s':''} sur ${y.length}. Vérifie les comptes choisis.`}},
 G:(q,a)=>{const c=cases(q);if(!a||c.some((_,i)=>vide(a[i])))return a&&!vide(a)?{inv:'Complète toutes les cases.'}:null;const bad=c.map((v,i)=>nums(a[i]).some(x=>bon(x,v,q))?-1:i).filter(i=>i>=0);return{p:1-bad.length/c.length,bad,msg:`${s_(bad.length,'case')} à revoir.`}},
 S:(q,a)=>a==null?null:{p:+!!q.ok(+a),msg:q.msg?.(+a)||'Pas encore. Observe le graphique et ajuste.'}};
const cases=q=>q.r.flat().filter(c=>typeof c==='string'&&c[0]==='=').map(c=>+c.slice(1));
/* un second essai a du sens s'il reste plus d'une possibilité */
const essais=q=>q.k==='Q'?(q.o.length>2?2:1):q.k==='R'||q.k==='F'?1:2;

/* ---------- affichage d'une question ---------- */
function corps(q,s,ro){const fini=s.d&&!s.cache,off=ro||s.d?'disabled':'';let h='';
 if(q.k==='Q'||q.k==='M')h=`<div class="ops" role="group">${q.ord.map((i,n)=>{const[t,w,v]=q.o[i],juste=q.k==='Q'?i===q.a:v,mis=q.k==='Q'?s.a===i:(s.a||[]).includes(i),out=(s.out||[]).includes(i);
   const c=fini?(juste?'ok':mis||out?'ko':''):out?'ko':'',m=fini&&q.k==='M'&&juste!==mis?`<small>${juste?'Il fallait la cocher. ':'Il ne fallait pas la cocher. '}${w}</small>`:(fini||out)&&w?`<small>${w}</small>`:'';
   return`<button class="o ${q.k==='M'?'m':''} ${c}" data-a="${q.k==='Q'?'o':'m'}" data-i="${i}" data-f="o${n}" aria-pressed="${!!mis}" ${off||out?'disabled':''}><span>${t}</span>${m}</button>`}).join('')}</div>`;
 if(q.k==='K')h=`<div>${q.ord.map(i=>{const[t,w,c]=q.it[i],v=s.a?.[i],rate=(s.bad||[]).includes(i);
   return`<div class="ki ${s.t&&(fini||rate)?(v===c?'ok':'ko'):''}" role="group"><p>${t}</p><div class="seg">${q.c.map((x,k)=>`<button data-a="k" data-i="${i}" data-k="${k}" data-f="k${i}-${k}" aria-pressed="${v===k}" class="${fini&&k===c?'bon':''}" ${off}>${x}</button>`).join('')}</div>${fini&&w?`<small class="k-mute k-small">${w}</small>`:''}</div>`}).join('')}</div>`;
 if(q.k==='O'){const a=s.a||[];h=fini?`<ol>${q.o.map(t=>`<li>${t}</li>`).join('')}</ol>`:`<div class="zone">${a.map((i,n)=>`<button class="o" style="--n:0" data-a="o-" data-n="${n}" data-f="r${n}" ${off}><span>${n+1}. ${q.o[i]}</span></button>`).join('')}</div>${a.length<q.o.length?`<p class="k-mute k-small">${a.length?'Touche la suite. Touche une ligne placée pour la retirer.':'Touche les éléments dans l\'ordre.'}</p>`:''}<div class="zone">${q.ord.filter(i=>!a.includes(i)).map(i=>`<button class="jet" data-a="o+" data-i="${i}" data-f="j${i}" ${off}>${q.o[i]}</button>`).join('')}</div>`}
 if(q.k==='N')h=`<div class="ni"><input class="ch" id="rep" data-f="rep" inputmode="${q.txt?'text':'decimal'}" autocomplete="off" aria-label="Ta réponse" value="${esc(s.a)}" ${off}>${q.u?`<span class="eq">${q.u}</span>`:''}${off?'':'<button class="btn sec" data-a="pm" aria-label="Changer le signe">±</button>'}</div>`;
 if(q.k==='T')h=`<input class="ch" id="rep" data-f="rep" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Ta réponse" value="${esc(s.a)}" ${off}>`;
 if(q.k==='J'){const l=s.a&&s.a.length?s.a:[[],[],[]],som=k=>f(l.reduce((t,r)=>t+(mil(r[k]||0)||0),0));
   h=fini?ecriture(q.r):`<div class="zone"><div class="jl t"><span>Compte</span><span>Débit</span><span>Crédit</span></div>${l.map((r,i)=>`<div class="jl"><select class="ch" data-j="${i}" data-c="0" data-f="c${i}" aria-label="Compte, ligne ${i+1}" ${off}><option value="">Choisir…</option>${q.cp.map(c=>`<option ${r[0]===c?'selected':''}>${esc(c)}</option>`).join('')}</select>${[1,2].map(k=>`<input class="ch" inputmode="decimal" autocomplete="off" data-j="${i}" data-c="${k}" data-f="m${i}-${k}" aria-label="${k===1?'Débit':'Crédit'}, ligne ${i+1}" value="${esc(r[k])}" ${off}>`).join('')}</div>`).join('')}<div class="jl t"><span>Total</span><span id="td">${som(1)}</span><span id="tc">${som(2)}</span></div></div>${off?'':'<button class="k-linkbtn" data-a="j+">Ajouter une ligne</button>'}`}
 if(q.k==='G'){let n=-1;h=`<div class="tw"><table class="g"><tr>${q.c.map(c=>`<th>${c}</th>`).join('')}</tr>${q.r.map(r=>`<tr>${r.map(c=>{if(typeof c!=='string'||c[0]!=='=')return`<td>${typeof c==='number'?f(c):c}</td>`;n++;const ko=(s.bad||[]).includes(n),v=+c.slice(1);return fini?`<td class="${ko?'ko':'ok'}">${f(v,4)}${ko?` <small class="mute">(toi : ${esc(s.a?.[n]||'rien')})</small>`:''}</td>`:`<td class="${s.t?(ko?'ko':'ok'):''}"><input class="ch" inputmode="${q.txt?'text':'decimal'}" autocomplete="off" data-g="${n}" data-f="g${n}" aria-label="Case ${n+1}" value="${esc(s.a?.[n])}" ${off}></td>`}).join('')}</tr>`).join('')}</table></div>`}
 if(q.k==='S'){const v=+(s.a??q.v0??q.min);h=`<div class="fig" id="fig">${q.svg(v,fini)}</div><label class="zone"><span id="lab">${q.lab(v,fini)}</span><input type="range" id="rng" data-f="rng" min="${q.min}" max="${q.max}" step="${q.step}" value="${v}" ${off}></label>`}
 if(q.k==='R'){h=ro?'':`<textarea class="ch" id="rep" data-f="rep" aria-label="Ta réponse" placeholder="Rédige ici, ou sur papier." ${s.v?'disabled':''}>${esc(s.a)}</textarea>`;
   if(s.v||ro)h+=`<div class="fb nt"><b>Corrigé</b><div class="carte" style="font-size:16px">${q.s}</div></div>`;
   if(s.v&&!ro&&!s.d)h+=q.g?`<div><b>Coche ce qui figure vraiment dans ta réponse.</b>${q.g.map((c,i)=>`<label class="cocher"><input type="checkbox" data-r="${i}" ${s.g?.[i]?'checked':''}><span>${c}</span></label>`).join('')}</div>`:'';}
 if(q.k==='F')h=s.v||ro?`<div class="fb nt">${q.s}</div>`:'';
 return h}
const ecriture=r=>`<table><tr><th>Compte</th><th>Débit</th><th>Crédit</th></tr>${r.map(([c,d,k])=>`<tr><td>${c}</td><td>${d?f(d):''}</td><td>${k?f(k):''}</td></tr>`).join('')}</table>`;
const solution=(q,s)=>{const rep=q.k==='N'?`<p><b>Réponse : ${f(q.a,4)} ${q.u||''}</b></p>`:q.k==='T'?`<p><b>Réponse : ${q.a[0]}</b></p>`:'';return(s.p===1&&q.k!=='T'?'':rep)+(q.s&&q.k!=='R'&&q.k!=='F'?`<div>${q.s}</div>`:'')};
const enonce=(q,ro)=>`${q.t?`<p class="sur">${q.t}</p>`:''}<div class="q" ${ro?"":`id="q" tabindex="-1"`}>${q.q}</div>`;

/* ---------- séances ---------- */
const g=()=>Math.random()*2**31|0;
const pas=(id,n)=>['q',id,g(),n];
function lance(o){P.run={i:0,an:{},t0:Date.now(),...o};vus={};sauve();if(location.hash==='#seance')rendre();else location.hash='seance'}
const LANCE={
 async lecon(h,i){await charge(coursDe(h).id);const n=chap(h).n,seul=i!=null,de=seul?i:(P.l[h]||0)>=n.length?0:P.l[h]||0,it=[];
  n.forEach((x,j)=>{if(seul?j!==i:j<de)return;it.push(pas(`${h}.n${j}.a`,j),['c',`${h}.n${j}`,0,j]);x.q.forEach((_,k)=>it.push(pas(`${h}.n${j}.q${k}`,j)))});
  lance({k:'lecon',h,it,seul})},
 async cas(h,i){await charge(coursDe(h).id);lance({k:'cas',h,n:i,it:chap(h).cas[i].et.map((_,j)=>pas(`${h}.c${i}.${j}`))})},
 async redac(h,i){await charge(coursDe(h).id);lance({k:'redac',h,n:i,it:[pas(`${h}.e${i}`)]})},
 async examen(h){await charge(coursDe(h).id);lance({k:'examen',h,it:tirage(h,15)})},
 async blanc(c){await charge(c);const E=BANQUE[c]?.examens||[],n=P.x[c+'.n']||0;P.x[c+'.n']=n+1;
  const it=E.length?sh2(E[n%E.length].map((_,j)=>pas(`${c}.x${n%E.length}.${j}`))):sh2(COURS[c].ch.flatMap(h=>tirage(h.id,Math.ceil(30/COURS[c].ch.length)))).slice(0,30);
  lance({k:'blanc',h:c,it,lim:45})},
 async entr(h){await charge(coursDe(h).id);const l=gen(h);lance({k:'entr',h,it:Array.from({length:10},(_,i)=>pas(l[i%l.length]))})},
 async revision(c){const l=sh2(dus(c)).sort((a,b)=>P.r[a][1]-P.r[b][1]).slice(0,20);await Promise.all([...new Set(l.map(i=>coursDe(i.split('.')[0]).id))].map(charge));
  const it=sh2(l.filter(i=>existe(i)||(delete P.r[i],0))).map(i=>pas(i));if(!it.length){sauve();return rendre()}lance({k:'revision',h:c||'',it})}};
/* hors générateur reproductible : l'ordre d'une séance est tiré une seule fois, puis enregistré */
const sh2=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const gen=h=>chap(h).n.flatMap((n,i)=>[...(n.av.k==='X'?[`${h}.n${i}.a`]:[]),...n.q.flatMap((q,j)=>q.k==='X'?[`${h}.n${i}.q${j}`]:[])]);
function tirage(h,n){const b=sh2((banq(h).qcm||[]).map((_,i)=>`${h}.b${i}`)),a=sh2(chap(h).n.flatMap((x,i)=>x.q.map((_,j)=>`${h}.n${i}.q${j}`)).filter(i=>brut(i).k!=='R'));
 const nb=Math.min(b.length,Math.max(Math.round(n*.6),n-a.length));return sh2([...b.slice(0,nb),...a.slice(0,n-nb)]).map(i=>pas(i))}
const EXAM=r=>r.k==='examen'||r.k==='blanc';
const st=(i=P.run.i)=>P.run.an[i]??={};

const TITRE=r=>({lecon:'Leçon',cas:'Dossier',redac:'Rédaction',examen:'Examen',blanc:'Examen blanc',entr:'Entraînement',revision:'Révision'})[r.k];
function seance(){const r=P.run,c=r.h?coursDe(r.h):null;if(r.fin)return bilan();
 const[ty,id,gr,n]=r.it[r.i],q=ty==='q'?inst(id,gr):null,s=st(),cc=coursDe(id.split('.')[0]);let h='',act='';
 const sur=r.k==='lecon'?`${id.endsWith('.a')?'Avant la leçon : essaie, même au hasard':ty==='c'?'La notion':'À toi'} · ${chap(r.h).n[n].t}`:r.k==='cas'?`Étape ${r.i+1} sur ${r.it.length}`:r.k==='revision'?cc.nom:r.k==='redac'?'':`Question ${r.i+1} sur ${r.it.length}`;
 if(r.k==='cas'){const k=chap(r.h).cas[r.n];h+=`<details class="ctx" ${r.i?'':'open'}><summary>${k.t}</summary><div class="ctxt">${k.x}</div></details>`}
 h+=sur?`<p class="sur">${sur}</p>`:'';
 if(ty==='c'){const x=chap(r.h).n[n];h+=`<h2 id="q" tabindex="-1">${x.t}</h2><div class="carte">${x.c}</div>`;act='<span></span><button class="btn p" data-a="suite">Je m\'entraîne</button>'}
 else{h+=enonce(q)+corps(q,s);
  if(s.h)h+=`<div class="fb nt">${q.h.slice(0,s.h).map((x,i)=>`<p><b>Indice ${i+1}.</b> ${x}</p>`).join('')}</div>`;
  if(s.d&&!s.cache&&q.k!=='R'&&q.k!=='F')h+=`<div class="fb ${s.p===1||s.p===.5?'ok':'ko'}"><b>${s.p===1?'Exact.':s.p===.5?(s.h?'Exact, avec un indice.':'Exact au second essai.'):s.p>0?'Partiellement juste.':'Ce n\'est pas ça.'}</b>${solution(q,s)}</div>`;
  else if(s.m)h+=`<div class="fb ko"><p>${s.m}</p>${s.t?'<p class="k-small">Encore un essai.</p>':''}</div>`;
  if(q.k==='R'&&!s.d)act=s.v?(q.g?'<span></span><button class="btn p" data-a="rfin">Enregistrer</button>':'<button class="btn sec" data-a="r" data-p="0">À refaire</button><button class="btn sec" data-a="r" data-p=".5">En partie</button><button class="btn p" data-a="r" data-p="1">Tout juste</button>'):'<span></span><button class="btn p" data-a="voir">Comparer au corrigé</button>';
  else if(q.k==='F'&&!s.d)act=s.v?'<button class="btn sec" data-a="r" data-p="0">À revoir</button><button class="btn p" data-a="r" data-p="1">Je savais</button>':'<span class="k-mute k-small">Réponds de tête, puis vérifie.</span><button class="btn p" data-a="voir">Voir la réponse</button>';
  else if(s.d&&!s.cache)act=`<span></span><button class="btn p" data-a="suite">${r.i+1<r.it.length?'Continuer':'Voir le bilan'}</button>`;
  else if(EXAM(r))act=`<button class="btn sec" data-a="passe">Passer</button><button class="btn p" data-a="verif">${r.i+1<r.it.length?'Valider':'Terminer'}</button>`;
  else act=`${q.h&&(s.h||0)<q.h.length?'<button class="btn sec" data-a="indice">Indice</button>':`<label class="cocher"><input type="checkbox" data-dv ${s.dv?'checked':''}><span>Je devine</span></label>`}<button class="btn p" data-a="verif">Vérifier</button>`}
 const reste=r.lim?Math.max(0,r.lim-Math.floor((Date.now()-r.t0)/6e4)):0;
 cadre(`${TITRE(r)}${c?' · '+(r.k==='blanc'||r.k==='revision'?c.nom:chap(r.h).t):''}`,h,act,r.i/r.it.length,r.lim?`<span class="temps" id="tps">${reste} min</span>`:'')}
/* une séance occupe tout l'écran : sa barre remplace celle du site */
function cadre(t,h,act,v,plus=''){document.body.classList.add('en-seance');
 pose(`<header class="seance"><div><button class="ferme" data-a="quitte" aria-label="Quitter la séance"><i class="ic" style="--i:var(--ic-croix)"></i></button><strong>${t}</strong>${plus}</div><div class="avance"><i style="--v:${v}"></i></div></header><div class="lire pas">${h}</div><div class="act"><div class="lire">${act}</div></div>`)}

function verif(){const r=P.run,[,id,gr,n]=r.it[r.i],q=inst(id,gr),s=st();if(s.d)return suite();
 if(q.k==='S'&&s.a==null)s.a=q.v0??q.min;
 const x=NOTE[q.k](q,s.a);if(!x||x.inv){s.m=x?x.inv:{Q:'Choisis une réponse.',K:'Classe tous les éléments.',O:'Place tous les éléments.',M:'Coche au moins une réponse.'}[q.k]||'Écris d\'abord ta réponse.';return dessine()}
 s.t=(s.t||0)+1;s.bad=x.bad;s.m='';
 if(EXAM(r)){s.d=1;s.cache=1;s.p=x.p;return suite()}
 if(x.p<1&&s.t<essais(q)){if(q.k==='Q'){s.out=[...(s.out||[]),s.a];s.a=null;s.m=q.o[s.out.at(-1)][1]?'Pas celle-ci. Lis pourquoi, puis choisis à nouveau.':'Pas celle-ci. Choisis à nouveau.'}else s.m=x.msg;dessine();return dit(s.m)}
 s.d=1;s.p=x.p===1?(s.t===1&&!s.h?1:.5):q.k==='Q'?0:x.p*.5;
 apres(id,s,n);dessine('fb');dit(s.p>=.5?'Exact':'Réponse incorrecte, correction affichée')}
/* shortcut: identifiants par position, une question insérée au milieu décale l'échéance des suivantes ; ajouter à la fin, ou passer à des clés stables */
const REV=id=>/^[a-z]\d+\.(n\d+\.q|b|m)/.test(id)||/\.x\d/.test(id);
/* réussite sûre et au premier essai : la question s'espace ; sinon elle revient, une fois dans la séance et dès demain */
function apres(id,s,n){const r=P.run;if(REV(id))note(id,s.p===1&&!s.dv);
 if(s.p<.5&&(r.k==='lecon'&&!id.endsWith('.a')||r.k==='revision')&&!r.it[r.i][4]){let j=r.i+1;if(r.k==='lecon')while(j<r.it.length&&r.it[j][3]===n)j++;else j=r.it.length;r.it.splice(j,0,['q',id,g(),n,1])}
 sauve()}
function suite(){const r=P.run,n=r.it[r.i][3];
 if(r.k==='lecon'&&(r.i+1>=r.it.length||r.it[r.i+1][3]!==n)&&n===(P.l[r.h]||0))P.l[r.h]=n+1;
 if(r.i+1<r.it.length)r.i++;else termine();
 sauve();rendre()}
const points=r=>{let p=0,t=0;r.it.forEach((x,i)=>{if(x[0]==='q'&&!x[1].endsWith('.a')&&!x[4]){t++;p+=r.an[i]?.p||0}});return[p,t]};
function termine(){const r=P.run,[p,t]=points(r);r.fin=1;r.t1=Date.now();
 const max=(o,k,v)=>o[k]=Math.max(o[k]||0,v);
 if(r.k==='cas')max(P.c,`${r.h}.${r.n}`,Math.round(p/t*100));
 if(r.k==='redac')max(P.w,`${r.h}.${r.n}`,Math.round(p*100));
 if(EXAM(r)){const no=Math.round(p/t*200)/10;r.no=no;max(P.x,r.h,no);r.it.forEach((x,i)=>{const s=r.an[i]??={};s.d=1;delete s.cache;s.p??=0;if(REV(x[1]))note(x[1],s.p===1)})}
 if(r.k==='lecon'&&P.l[r.h]>=chap(r.h).n.length)(banq(r.h).memo||[]).forEach((_,i)=>{P.r[`${r.h}.m${i}`]??=[0,jour()+1+Math.floor(i/5),0]})}

/* ---------- bilan ---------- */
function bilan(){const r=P.run,c=r.h?coursDe(r.h):null,[p,t]=points(r),pc=t?Math.round(p/t*100):0,rate=r.it.map((x,i)=>[x,i]).filter(([x,i])=>x[0]==='q'&&!x[4]&&!x[1].endsWith('.a')&&(r.an[i]?.p||0)<1);
 const ch=c&&r.h!==c.id?chap(r.h):null;let h='',b=[];
 if(EXAM(r)){const no=r.no;h+=`<p class="chif">${f(no,1)}/20</p><p>${no>=ACQUIS?(ch?'Chapitre acquis. La révision espacée se charge de le maintenir.':'Tu es au-dessus du seuil de sécurité de 14/20.'):no>=10?`Au-dessus de 10, mais sous les ${ACQUIS}/20 qui laissent une marge pour l'oubli et le stress.`:'Le chapitre n\'est pas prêt. Corrige d\'abord les erreurs ci-dessous, puis reprends les notions correspondantes.'}</p>`;
  if(r.k==='blanc'){const par={};r.it.forEach((x,i)=>{const q=brut(x[1]),k=x[1].includes('.x')?(BANQUE[c.id].examens[+x[1].split('.')[1].slice(1)][+x[1].split('.')[2]][4]||''):x[1].split('.')[0];if(k)(par[k]??=[]).push(r.an[i].p)});
   h+=`<h2>Par chapitre</h2><div class="zone">${Object.keys(par).sort().map(k=>{const v=par[k].reduce((a,b)=>a+b,0)/par[k].length*100;return`<div class="lig"><span>${chap(k)?.t||k}</span><span class="jauge"><i style="width:${v}%"></i></span><b>${Math.round(v)} %</b></div>`}).join('')}</div>`}}
 else if(r.k==='cas'){h+=`<p class="chif">${pc} %</p><p>${pc>=80?'Dossier bouclé : le client peut suivre ton avis.':pc>=50?'Dossier utilisable, mais des points auraient été contestés.':'Dossier à reprendre : revois les notions en jeu avant de le refaire.'}</p><div class="fb nt"><b>À retenir</b><p>${ch.cas[r.n].fin}</p></div>`}
 else if(r.k==='redac')h+=`<h2>Exercice enregistré</h2><p>${pc>=100?'Tu l\'estimes tout juste. Refais-le dans quelques jours, sans relire le corrigé.':'Refais-le demain : réécrire la réponse vaut mieux que relire le corrigé.'}</p>`;
 else{h+=`<p class="chif">${Math.round(p*10)/10===Math.round(p)?Math.round(p):f(p,1)} sur ${t}</p><p>${r.k==='lecon'?(P.l[r.h]>=ch.n.length?'Leçon terminée. Passe aux dossiers : appliquer fixe mieux que relire.':`Notion${r.seul?'':'s'} vue${r.seul?'':'s'}. Il en reste ${ch.n.length-(P.l[r.h]||0)} dans ce chapitre.`):r.k==='revision'?'Les questions réussies reviendront plus tard, les autres dès demain.':'Relance une série : les questions changent à chaque fois.'}</p>`;
  if(r.k==='lecon'&&!r.seul&&banq(r.h).memo?.length)h+=`<details><summary>Mémo du chapitre</summary><div class="tw"><table>${banq(r.h).memo.map(([a,b])=>`<tr><th>${a}</th><td>${b}</td></tr>`).join('')}</table></div></details>`}
 if(rate.length)h+=`<h2>${r.k==='cas'||r.k==='redac'||EXAM(r)?'À corriger':'À retravailler'} : ${rate.length}</h2><div>${rate.map(([x,i])=>{const q=inst(x[1],x[2]),s={...r.an[i],d:1,t:1};delete s.cache;return`<details><summary><span>${esc(q.q.replace(/<[^>]+>/g,' ').slice(0,110))}${q.q.length>110?'…':''}</span></summary><div class="pas" style="padding-block:6px 18px">${enonce(q,1)}${corps(q,s,1)}${solution(q,{p:0})?`<div class="fb nt">${solution(q,{p:0})}</div>`:''}</div></details>`}).join('')}</div>`;
 const B=(a,t,d='')=>`<button class="btn sec" data-a="${a}" ${d}>${t}</button>`;
 if(ch){if(r.k==='lecon'&&P.l[r.h]<ch.n.length)b.push(B('go','Leçon : la suite',`data-k="lecon" data-h="${r.h}"`));
  else if(r.k==='cas'&&r.n+1<ch.cas.length)b.push(B('go','Dossier suivant',`data-k="cas" data-h="${r.h}" data-i="${r.n+1}"`));
  else if(r.k==='lecon')b.push(B('go','Premier dossier',`data-k="cas" data-h="${r.h}" data-i="0"`));
  else if(r.k==='cas')b.push(B('go','Passer l\'examen',`data-k="examen" data-h="${r.h}"`));
  else if(r.k==='redac'&&r.n+1<banq(r.h).ex.length)b.push(B('go','Exercice suivant',`data-k="redac" data-h="${r.h}" data-i="${r.n+1}"`));
  else if(r.k==='entr')b.push(B('go','Nouvelle série',`data-k="entr" data-h="${r.h}"`))}
 if(r.k==='revision'&&dus(r.h).length)b.push(B('go','Encore une série',`data-k="revision" ${r.h?`data-h="${r.h}"`:''}`));
 b=b.map(x=>x.replace('btn sec','btn p'));
 cadre(`Bilan · ${TITRE(r)}${ch?' · '+ch.t:c?' · '+c.nom:''}`,`<h1 class="sr" id="q" tabindex="-1">Bilan</h1><div class="bilan pas">${h}</div>`,B('quitte',c?'Retour au cours':'Retour au jeu')+b.join(''),1)}

/* ---------- accueil et page d'un cours : en-tête, registre et sections du site ---------- */
const tete=(o,t,l)=>`<div class="k-intro tete accueil"><div class="scene" data-objet="${o}" aria-hidden="true"><img src="/assets/objets/${o}.webp" srcset="/assets/objets/${o}-s.webp 480w, /assets/objets/${o}.webp 960w" sizes="(min-width:68rem) 34vw, 25rem" width="960" height="720" alt="" decoding="async"></div><div class="k-wrap"><h1>${t}</h1><p class="k-lead">${l}</p></div></div>`;
const cases_=c=>`<span class="cases" aria-hidden="true">${Array.from({length:c.nb},(_,i)=>{const h=c.p+(i+1);return`<i class="${acquis(h)?'a':P.l[h]||P.x[h]?'d':''}"></i>`}).join('')}</span>`;
function accueil(){const n=LISTE.reduce((s,c)=>s+nbAcquis(c),0),gr=GRADES.filter(x=>x[0]<=n).pop()[1],su=GRADES.find(x=>x[0]>n),d=dus().length,r=P.run&&!P.run.fin?P.run:null;
 pose(`${tete('jeu','Jeu de révision','Tu es stagiaire dans un cabinet de conseil à Mons. Sept services, un par cours : leçons, dossiers à résoudre, exercices à rédiger et examens notés sur 20.')}
 <div class="jeu-g"><section class="cote" aria-label="Ta progression"><h2>${gr}</h2><p class="k-mute">${n} chapitre${n>1?'s':''} acquis sur ${TOTAL}.${su?` ${su[1]} à partir de ${su[0]}.`:''}</p><div class="avance"><i style="--v:${n/TOTAL}"></i></div>
 ${r?`<div class="jour"><p>Séance en cours : <b>${TITRE(r)}${r.h?', '+coursDe(r.h).nom:''}</b>, question ${r.i+1} sur ${r.it.length}.</p><a class="btn p" href="#seance">Reprendre</a></div>`:''}
 ${d?`<div class="jour"><p><b class="chif">${d}</b> question${d>1?'s':''} à revoir aujourd'hui, tous cours mélangés.</p><button class="btn ${r?'sec':'p'}" data-a="go" data-k="revision">Réviser ${Math.min(20,d)>1?`${Math.min(20,d)} questions`:'une question'}</button></div>`:''}
 <p class="k-small k-mute" id="garde">${OU()}</p></section>
 <section class="liste" aria-labelledby="t-cours"><h2 id="t-cours">Choisis un cours</h2><ol class="registre nu">${LISTE.map(c=>{const k=nbAcquis(c);return`<li><a href="#${c.id}"><b>${c.nom}</b><span class="etat">${k?`${k} sur ${c.nb} acquis`:`${c.nb} chapitres`}</span><small>${c.svc}</small>${cases_(c)}</a></li>`}).join('')}</ol>
 <details class="sec"><summary><h3>Comment travailler ici</h3></summary><div class="k-sb carte"><ol><li><b>Leçon.</b> Chaque notion commence par une question. Te tromper avant d'apprendre aide à retenir la suite.</li><li><b>Dossiers.</b> Un cas complet, étape par étape. Tu as deux essais et un diagnostic quand l'erreur est classique.</li><li><b>Rédaction.</b> Écris ta réponse avant d'ouvrir le corrigé, puis juge-la honnêtement.</li><li><b>Examen.</b> 15 questions sans aide. Il faut 14/20 pour acquérir le chapitre : 10 suffirait le jour même, pas après trois semaines d'oubli.</li><li><b>Révision.</b> Ce que tu réussis revient après 1, 3, 7, 14 puis 30 jours. Ce que tu rates revient demain. Coche « Je devine » si tu n'es pas sûr : une réponse chanceuse ne compte pas.</li></ol><p>Rythme conseillé : la révision du jour d'abord, puis une leçon ou un dossier. Vingt minutes chaque jour battent trois heures le dimanche.</p><p>Le jeu ne remplace pas les examens des années passées : fais-les aussi.</p></div></details></section></div>`)}
async function page(c){await charge(c.id);const C=COURS[c.id],d=dus(c.id).length,na=nbAcquis(c);
 pose(`${tete(c.s,c.nom,`${c.svc}. ${na} chapitre${na>1?'s':''} acquis sur ${c.nb}.`)}
 <div class="jeu-c"><nav class="chaps" aria-label="Chapitres"><p class="rail-titre"><a href="#"><i class="ic" style="--i:var(--ic-gauche)"></i>Tous les cours</a></p><ol class="plan">${C.ch.map((h,i)=>`<li class="${acquis(h.id)?'ok':''}"><a href="#${c.id}" data-a="va" data-h="${h.id}"><span class="num">${i+1}</span><span>${h.t}</span><i class="ic fait"></i></a></li>`).join('')}</ol></nav>
 <div class="corps"><div class="rang"><button class="btn ${d?'p':'sec'}" data-a="go" data-k="${d?'revision':'blanc'}" data-h="${c.id}">${d?`Réviser ce cours (${d})`:'Examen blanc, 30 questions'}</button>${d?`<button class="btn sec" data-a="go" data-k="blanc" data-h="${c.id}">Examen blanc, 30 questions</button>`:''}<a class="btn sec" href="/cours/${c.s}/">Lire la synthèse</a></div>${P.x[c.id]!=null?`<p class="k-small k-mute">Meilleur examen blanc : ${f(P.x[c.id],1)}/20.</p>`:''}
 ${C.ch.map((h,i)=>{const l=P.l[h.id]||0,N=h.n.length,B=banq(h.id),ex=B.ex||[],nw=ex.filter((_,j)=>P.w[`${h.id}.${j}`]!=null).length,nc=h.cas.filter((_,j)=>P.c[`${h.id}.${j}`]!=null).length,x=P.x[h.id],pr=l<N?'lecon':nc<h.cas.length?'cas':!acquis(h.id)?'examen':'';
  const E=(k,t,s,fait,j)=>`<button class="${fait?'fait':k===pr?'p':'a'}" data-a="go" data-k="${k}" data-h="${h.id}" ${j!=null?`data-i="${j}"`:''}><b>${t}</b><small>${s}</small></button>`;
  const sc=h.cas.findIndex((_,j)=>P.c[`${h.id}.${j}`]==null),se=ex.findIndex((_,j)=>P.w[`${h.id}.${j}`]==null);
  return`<section class="chp" id="ch-${h.id}"><h2 tabindex="-1"><small>${h.ref||`Chapitre ${i+1}`}${acquis(h.id)?' · acquis':''}</small>${h.t}</h2><p class="k-mute">${h.but}</p><div class="eta">${E('lecon','Leçon',l>=N?`${N} notions vues`:l?`${l} sur ${N} notions`:`${N} notions`,l>=N)}${E('cas','Dossiers',`${nc} sur ${h.cas.length}`,nc>=h.cas.length,Math.max(0,sc))}${ex.length?E('redac','Rédaction',`${nw} sur ${ex.length} exercice${ex.length>1?'s':''}`,nw>=ex.length,Math.max(0,se)):''}${gen(h.id).length>2?E('entr','Entraînement','Questions renouvelées'):''}${E('examen','Examen',x!=null?`Meilleur : ${f(x,1)}/20`:'15 questions',acquis(h.id))}</div>
  <details class="sec"><summary><h3>Choisir une notion, un dossier ou un exercice</h3></summary><ul class="not">${h.n.map((n,j)=>`<li><button class="k-linkbtn" data-a="go" data-k="lecon" data-h="${h.id}" data-i="${j}">${n.t}</button>${j<l?' <span class="vu">vue</span>':''}</li>`).join('')}${h.cas.map((k,j)=>`<li><button class="k-linkbtn" data-a="go" data-k="cas" data-h="${h.id}" data-i="${j}">Dossier : ${k.t}</button>${P.c[`${h.id}.${j}`]!=null?` <span class="vu">${P.c[`${h.id}.${j}`]} %</span>`:''}</li>`).join('')}${ex.map((e,j)=>`<li><button class="k-linkbtn" data-a="go" data-k="redac" data-h="${h.id}" data-i="${j}">Exercice : ${e[0]}</button>${P.w[`${h.id}.${j}`]!=null?` <span class="vu">${P.w[`${h.id}.${j}`]} %</span>`:''}</li>`).join('')}</ul></details></section>`}).join('')}
 <p class="k-small k-mute">Un chapitre est acquis à partir de 14/20 à son examen. Tu peux le repasser : les questions changent.</p></div></div>`)}

/* ---------- navigation ---------- */
const dit=t=>{document.getElementById('dit').textContent=t.replace(/<[^>]+>/g,'')};
function dessine(ou){const a=document.activeElement?.dataset?.f,y=scrollY;seance();const e=a&&$(`[data-f="${a}"]:not([disabled])`);scrollTo(0,y);
 if(e)e.focus({preventScroll:true});else if(ou==='fb')$('.act .p')?.focus({preventScroll:true});
 if(ou==='fb'){const b=[...app.querySelectorAll('.fb')].pop(),r=b?.getBoundingClientRect();if(r&&r.bottom>innerHeight-90)scrollBy({top:Math.min(r.bottom-innerHeight+100,r.top-80),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches||'clavier' in document.documentElement.dataset?'auto':'smooth'})}}
async function rendre(){const h=location.hash.slice(1),c=LISTE.find(c=>c.id===h);document.body.classList.toggle('en-seance',h==='seance'&&!!P.run);document.title=(c?c.nom+' · ':'')+'Jeu de révision · Synthèses Bac 1 IG';
 try{if(h==='seance'&&P.run){await Promise.all([...new Set(P.run.it.map(x=>coursDe(x[1].split('.')[0]).id))].map(charge));
   /* une mise à jour a pu retirer une question d'une séance enregistrée */
   if(P.run.it.some(x=>x[0]==='q'&&!existe(x[1]))){P.run=null;sauve();location.hash='';return}
   seance();scrollTo(0,0);$('#q')?.focus({preventScroll:true})}
  else if(c){await page(c);scrollTo(0,0)}else{accueil();scrollTo(0,0)}window.S_SCENE?.armer(app)}
 catch(e){console.error(e);document.body.classList.remove('en-seance');pose(`<div class="lire pas"><h1>Contenu non chargé</h1><p>Vérifie ta connexion, puis réessaie.</p><p class="rang"><button class="btn p" data-a="encore">Réessayer</button><a class="btn sec" href="#">Tous les cours</a></p></div>`)}}
const agir={
 va:d=>{const e=$(`#ch-${d.h}`);e.scrollIntoView();e.querySelector('h2').focus({preventScroll:true})},encore:rendre,suite,verif,
 go:d=>LANCE[d.k](d.h,d.i!=null?+d.i:undefined),
 quitte:()=>{const r=P.run,c=r?.h?coursDe(r.h).id:'';if(r?.fin)P.run=null;sauve();location.hash=c},
 passe:()=>{const s=st();s.a=null;s.d=1;s.cache=1;s.p=0;suite()},
 indice:()=>{const s=st();s.h=(s.h||0)+1;s.m='';dessine()},
 voir:()=>{const s=st();s.v=1;s.a=$('#rep')?.value??s.a;dessine()},
 r:d=>{const s=st(),[,id,,n]=P.run.it[P.run.i];s.d=1;s.p=+d.p;apres(id,s,n);suite()},
 rfin:()=>{const s=st(),x=P.run.it[P.run.i],q=inst(x[1],x[2]);s.d=1;s.p=(s.g||[]).filter(Boolean).length/q.g.length;apres(x[1],s,x[3]);suite()},
 o:d=>{const s=st();s.a=+d.i;s.m='';dessine()},
 m:d=>{const s=st(),i=+d.i;s.a=(s.a||[]).includes(i)?s.a.filter(x=>x!==i):[...(s.a||[]),i];s.m='';dessine()},
 k:d=>{const s=st();s.a=[...(s.a||[])];s.a[+d.i]=+d.k;s.bad=(s.bad||[]).filter(x=>x!==+d.i);dessine()},
 'o+':d=>{const s=st();s.a=[...(s.a||[]),+d.i];s.m='';dessine()},
 'o-':d=>{const s=st();s.a=s.a.filter((_,i)=>i!==+d.n);dessine()},
 pm:()=>{const e=$('#rep'),s=st();s.a=e.value=/^[-−]/.test(e.value)?e.value.slice(1):'-'+e.value;e.focus()},
 'j+':()=>{const s=st();s.a=[...(s.a?.length?s.a:[[],[],[]]),[]];dessine()}};
app.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&!b.disabled){e.preventDefault();agir[b.dataset.a](b.dataset)}});
app.addEventListener('input',e=>{const t=e.target,d=t.dataset;if(!P.run||P.run.fin)return;const s=st();
 if(t.id==='rep')s.a=t.value;
 else if(t.id==='rng'){s.a=+t.value;const[,id,gr]=P.run.it[P.run.i],q=inst(id,gr);$('#fig').innerHTML=q.svg(s.a,false);$('#lab').innerHTML=q.lab(s.a)}
 else if(d.j!=null){s.a=s.a?.length?s.a:[[],[],[]];(s.a[+d.j]??=[])[+d.c]=t.value;for(const[i,k]of[['#td',1],['#tc',2]])$(i).textContent=f(s.a.reduce((x,r)=>x+(mil(r?.[k]||0)||0),0))}
 else if(d.g!=null)(s.a??=[])[+d.g]=t.value;
 else if(d.r!=null)(s.g??=[])[+d.r]=t.checked;
 else if('dv'in d)s.dv=t.checked});
addEventListener('keydown',e=>{if(location.hash!=='#seance'||!P.run||e.ctrlKey||e.metaKey||e.altKey||document.querySelector('dialog[open]'))return;const t=e.target.tagName;
 if(e.key==='Enter'&&(t==='INPUT'||t==='BODY'||t==='DIV'||t==='H2'||t==='H1')){e.preventDefault();$('.act .p')?.click()}
 else if(/^[1-9]$/.test(e.key)&&!/INPUT|TEXTAREA|SELECT/.test(t))$(`.ops .o:nth-child(${e.key})`)?.click()});
addEventListener('pagehide',()=>P.run&&sauve());
setInterval(()=>{const r=P.run,e=$('#tps');if(e&&r?.lim){const m=r.lim-Math.floor((Date.now()-r.t0)/6e4);e.textContent=m>0?m+' min':'Temps écoulé'}},1e4);

{let d;try{d=JSON.parse(localStorage.getItem(CLE))}catch{}if(valide(d))P={run:null,...d}}
addEventListener('hashchange',rendre);rendre();
}
