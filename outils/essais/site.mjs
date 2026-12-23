// Contrôle du site construit, avant chaque envoi : node outils/essais/site.mjs (demande Playwright). Quatre vérifications :
// aucune erreur de script (chaque page, chaque chapitre, adresse abîmée), réponses gardées après un rechargement, un seul numéro de version, index de recherche à jour.
import fs from 'node:fs';import http from 'node:http';import {createRequire} from 'node:module';import {execSync,execFile} from 'node:child_process';import {fileURLToPath} from 'node:url';
import {SYNTHESES} from '../site/donnees.mjs';
const req=createRequire(import.meta.url);let pw;try{pw=req('playwright')}catch{pw=req(execSync('npm root -g').toString().trim()+'/playwright')}
const R=fileURLToPath(new URL('../..',import.meta.url)),fichier=u=>R+u.replace(/[?#].*/,'').replace(/\/$/,'/index.html'),mal=[];
const P=['/','/404.html','/jeu/','/videos/','/commentaires/',...SYNTHESES.map(x=>`/cours/${x.s}/`)];

const V={};for(const p of [...P,'/assets/site.js'])for(const v of new Set(fs.readFileSync(fichier(p),'utf8').match(/(?<=\.(?:css|js))\?v=\w+/g)))(V[v]??=[]).push(p);
if(Object.keys(V).length!==1)mal.push('Plusieurs versions : '+Object.entries(V).map(([v,L])=>v+' sur '+L.join(' ')).join(' ; ')+'. Relancer node outils/build.mjs.');

const TYPES={html:'text/html',js:'text/javascript',css:'text/css',json:'application/json',svg:'image/svg+xml'};
const s=http.createServer((q,r)=>fs.readFile(fichier(q.url),(e,d)=>{r.writeHead(e?404:200,{'Content-Type':TYPES[fichier(q.url).split('.').pop()]||'application/octet-stream'});r.end(d)}));
await new Promise(f=>s.listen(0,'127.0.0.1',f));
const index=new Promise(f=>execFile(process.execPath,[R+'outils/recherche.mjs',`http://127.0.0.1:${s.address().port}`,'--verifier'],(e,sortie,err)=>{if(e)mal.push((sortie+err).trim());f()}));
// QCM dont les réponses sont gardées alors que leur ordre d'affichage change à chaque chargement
const QCM={'/cours/droit-civil/':'.qcm .q','/cours/statistique/':'#quiz .q'};
const CASE='main :is(.k-pager,.k-done,.done,.ex) input[type=checkbox]',TEXTE='main textarea',b=await pw.chromium.launch();
await Promise.all([1,2,3,4].map(async()=>{for(let p;p=P.shift();){
  const g=await b.newPage({reducedMotion:'reduce'});let ici='#%E0%A4%A';
  g.on('pageerror',e=>mal.push(`${p}${ici} : erreur de script, ${e.message}`));
  const aller=async([h,q])=>{ici=h;await g.evaluate(([h,q])=>{if(q)document.querySelector(q).click();else location.hash=h},[h,q]);await g.waitForTimeout(120)};
  await g.goto(`http://127.0.0.1:${s.address().port}${p}${ici}`);await g.waitForTimeout(400);
  const L=await g.evaluate(()=>[...document.querySelectorAll('.plan>li')].map(l=>[l.querySelector('a').getAttribute('href'),l.dataset.bouton]));
  let vue,rang=-1;for(const v of L){await aller(v);if(rang<0){vue=v;rang=await g.evaluate(S=>[...document.querySelectorAll(S)].findIndex(e=>e.offsetParent&&!e.checked&&(e.click(),true)),CASE)}}
  if(p.startsWith('/cours/')){
    const ecrit=p.includes('-exercices');if(ecrit)await g.evaluate(S=>{const t=document.querySelector(S);t.value='essai';t.dispatchEvent(new Event('input',{bubbles:true}))},TEXTE);
    const choix=QCM[p]&&await g.evaluate(S=>[...document.querySelectorAll(S)].map((_,i)=>{const o=document.querySelectorAll(S)[i].querySelectorAll('.opts button')[1],t=o.textContent.slice(2);o.click();return t}),QCM[p]);
    // un graphique tracé : une droite au clavier, puis son nom
    const trace=await g.evaluate(()=>{const s=document.querySelector('svg.vierge');if(!s)return;s.parentNode.querySelector('.tracer').click();for(const key of ['Enter','ArrowRight','ArrowRight','Enter'])s.dispatchEvent(new KeyboardEvent('keydown',{key,bubbles:true}));const n=s.parentNode.querySelector('.pinceaux input');n.value='D';n.dispatchEvent(new Event('input',{bubbles:true}));return true});
    await g.waitForTimeout(600);await g.reload();await g.waitForTimeout(400);await aller(vue);
    const [c,t]=await g.evaluate(([S,i,T])=>[document.querySelectorAll(S)[i]?.checked,document.querySelector(T)?.value],[CASE,rang,TEXTE]);
    if(choix){const repris=await g.evaluate(S=>[...document.querySelectorAll(S)].map(q=>(q.querySelector('.ko,.bad')||q.querySelector('.ok,.good'))?.textContent.slice(2)),QCM[p]);if(repris.join('|')!==choix.join('|'))mal.push(`${p} : une réponse de QCM a changé après un rechargement`)}
    if(!c)mal.push(`${p}${ici} : la case cochée est perdue après un rechargement`);if(ecrit&&t!=='essai')mal.push(`${p} : la réponse écrite est perdue après un rechargement`);
    if(trace&&await g.evaluate(()=>document.querySelector('.vierge .trace').textContent)!=='D')mal.push(`${p} : le graphique tracé est perdu après un rechargement`);
  }
  await g.close();
}}));
await index;await b.close();console.log(mal.join('\n')||'Site correct : aucune erreur de script, réponses gardées, une seule version, recherche à jour.');process.exit(mal.length?1:0);
