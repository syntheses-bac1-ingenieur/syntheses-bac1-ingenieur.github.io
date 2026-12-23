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
