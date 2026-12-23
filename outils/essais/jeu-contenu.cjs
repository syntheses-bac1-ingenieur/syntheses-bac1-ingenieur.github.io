// Contrôle du contenu du jeu, après chaque correction : node outils/essais/jeu-contenu.cjs [cours…]
// Écritures équilibrées, réponses possibles, explications présentes, balises fermées, valeurs invalides, nombre de chapitres.
global.window=global;const vm=require('vm'),fs=require('fs'),D=__dirname+'/../../jeu/';
const run=p=>vm.runInThisContext(fs.readFileSync(D+p,'utf8'),{filename:p});
run('../outils/jeu/lib.js');const ids=process.argv.slice(2).filter(a=>a[0]!=='-');
fs.readdirSync(D+'cours').filter(x=>!ids.length||ids.includes(x.slice(0,-3))).forEach(x=>run('cours/'+x));
let nb=0,bad=0;const ko=(w,m)=>{bad++;console.log('✗',w,m)};
const TAGS=/<(?!\/?(b|i|u|p|ul|ol|li|br|table|tr|th|td|span|sub|sup|small|svg|g|line|path|polyline|polygon|rect|circle|text|defs|clipPath|marker|ellipse|tspan|div|em|strong)\b)/;
function chk(w,q0){for(let t=0;t<(q0.k==='X'?60:1);t++){L.seed(1000+t*77);const q=q0.k==='X'?q0.fn():q0;nb+=t?0:1;
 const s=JSON.stringify(q);if(/undefined|NaN|Infinity|[:,\[]null[,\]}]/.test(s))return ko(w,'valeur invalide '+s.slice(0,200));
 if(TAGS.test(s))ko(w,'balise suspecte '+s.match(TAGS).input.slice(0,120));
 if(!q.q)ko(w,'question vide');
 if(q.k==='Q'){if(q.o.length<2)ko(w,'moins de 2 options');if(new Set(q.o.map(o=>o[0])).size<q.o.length)ko(w,'options en double '+JSON.stringify(q.o.map(o=>o[0])));if(!q.o[0][1]&&!q.s)ko(w,'pas d\'explication : '+q.q.slice(0,60))}
 if(q.k==='M'&&!q.o.some(o=>o[2]))ko(w,'M sans bonne réponse');
 if(q.k==='K')q.it.forEach(i=>{if(!(i[2]>=0&&i[2]<q.c.length))ko(w,'catégorie hors liste : '+i[0])});
 if(q.k==='N'){if(typeof q.a!=='number')ko(w,'réponse non numérique');(q.err||[]).forEach(e=>{if(Math.abs(e[0]-q.a)<1e-9&&t<1&&q0.k!=='X')ko(w,'erreur typique = bonne réponse')});if(!q.s)ko(w,'N sans solution');
  if(Math.abs(q.a*100-Math.round(q.a*100))>1e-6&&!q.tol)ko(w,'plus de 2 décimales sans tolérance : '+q.a)}
 if(q.k==='J'){const d=q.r.reduce((s,r)=>s+(r[1]||0),0),c=q.r.reduce((s,r)=>s+(r[2]||0),0);if(Math.abs(d-c)>.005)ko(w,`écriture non équilibrée ${d} ≠ ${c}`)}
 if(q.k==='T'&&q.a.some(a=>!a.trim()))ko(w,'réponse texte vide');
 if(q.k==='S'&&!(()=>{for(let v=q.min;v<=q.max+1e-9;v=+(v+q.step).toFixed(6))if(q.ok(v))return true})())ko(w,'curseur sans solution');
 if(q.k==='S')for(let v=q.min;v<=q.max+1e-9;v=+(v+q.step).toFixed(6)){const h=q.svg(v,false)+q.svg(v,true)+q.lab(v)+(q.msg?.(v)||'');if(/NaN|undefined|Infinity/.test(h)){ko(w,'curseur : rendu invalide à '+v);break}}
 if(q.k==='R'&&(q.g.length<2||!q.s))ko(w,'rédaction incomplète')}}
for(const id in COURS){const c=COURS[id];let n0=nb;c.ch.forEach(h=>{if(!h.t||!h.but)ko(h.id,'titre ou but manquant');
 h.n.forEach((n,i)=>{if(TAGS.test(n.c))ko(h.id+'.n'+i,'balise '+n.c.match(TAGS)[0]);chk(h.id+'.n'+i+'.av',n.av);n.q.forEach((q,j)=>chk(h.id+'.n'+i+'.q'+j,q))});
 h.cas.forEach((k,i)=>k.et.forEach((q,j)=>chk(h.id+'.c'+i+'.'+j,q)))});
 console.log(id,c.ch.length,'chapitres,',c.ch.reduce((s,h)=>s+h.n.length,0),'notions,',c.ch.reduce((s,h)=>s+h.cas.length,0),'dossiers,',nb-n0,'questions')}
/* banque : structure, balises fermées ; et moteur.js doit annoncer le bon nombre de chapitres */
const ferme=s=>{const p=[];for(const m of s.matchAll(/<(\/?)([a-z0-9]+)[^>]*?(\/?)>/gi)){if(m[3]||/^(br|line|path|circle|rect|polyline|polygon)$/i.test(m[2])&&!m[1]&&!new RegExp('</'+m[2]+'>','i').test(s))continue;if(!m[1])p.push(m[2]);else if(p.pop()!==m[2])return false}return!p.length};
const NB={};for(const m of fs.readFileSync(D+'../outils/jeu/moteur.js','utf8').matchAll(/id:'(\w+)',p:'\w+'[^}]*?nb:(\d+)/g))NB[m[1]]=+m[2];
for(const id in COURS){if(NB[id]!==COURS[id].ch.length)ko(id,`LISTE annonce ${NB[id]} chapitres, le cours en a ${COURS[id].ch.length}`);
 if(!fs.existsSync(D+`banque/${id}.js`)){ko(id,'banque absente');continue}run(`banque/${id}.js`);const B=BANQUE[id];
 COURS[id].ch.forEach(h=>{const b=B[h.id];if(!b)return ko(h.id,'banque absente');
  (b.qcm||[]).forEach((q,i)=>{const w=`${h.id}.b${i}`;if(!Array.isArray(q))return chk(w,q);if(!q[0]||q[1].length<2||!(q[2]>=0&&q[2]<q[1].length))ko(w,'qcm mal formé');if(new Set(q[1]).size<q[1].length)ko(w,'options en double');if(!q[3]||Array.isArray(q[3])&&q[3].length!==q[1].length)ko(w,'explications manquantes')});
  (b.ex||[]).forEach((e,i)=>{if(e.length!==3||e.some(x=>!x))ko(`${h.id}.e${i}`,'exercice incomplet')});(b.memo||[]).forEach((m,i)=>{if(m.length!==2||m.some(x=>!x))ko(`${h.id}.m${i}`,'mémo incomplet')});
  const tx=v=>typeof v==='string'?[v]:v&&typeof v==='object'?Object.values(v).flatMap(tx):[],txt=tx(b);txt.forEach(s=>{if(TAGS.test(s))ko(h.id,'banque, balise suspecte '+s.slice(Math.max(0,s.search(TAGS)-30),s.search(TAGS)+40));else if(!ferme(s))ko(h.id,'banque, balises mal fermées '+s.slice(0,120));if(/undefined|NaN|\$\{/.test(s))ko(h.id,'banque, valeur invalide '+s.slice(0,90))})})}
console.log(bad?bad+' problème(s)':'aucun problème');process.exitCode=bad?1:0;
