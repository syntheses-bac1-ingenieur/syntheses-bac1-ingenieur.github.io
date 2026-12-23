// Index de recherche : parcourt les pages construites et écrit assets/index.json = [[titre, contexte, adresse], …]
// Usage : servir la racine du site (python3 -m http.server 8765), puis : node outils/recherche.mjs [adresse]
// Avec --verifier après l'adresse, rien n'est écrit : l'index en place est comparé aux pages (outils/essais/site.mjs s'en sert)
import fs from 'node:fs';import {createRequire} from 'node:module';import {execSync} from 'node:child_process';
import {SYNTHESES} from './site/donnees.mjs';
const req=createRequire(import.meta.url);let pw;try{pw=req('playwright')}catch{pw=req(execSync('npm root -g').toString().trim()+'/playwright')}
const BASE=process.argv[2]||'http://localhost:8765',V=JSON.parse(fs.readFileSync(new URL('./site/videos.json',import.meta.url),'utf8'));
const MV={droit:'Droit civil',micro:'Microéconomie',anglais:'Anglais'};
const b=await pw.chromium.launch(),I=[];
const parPage=await Promise.all(SYNTHESES.map(async({s,nom})=>{
  const c=await b.newContext({reducedMotion:'reduce',viewport:{width:1280,height:900}}),g=await c.newPage(),E=[];
  await g.goto(`${BASE}/cours/${s}/`);await g.waitForTimeout(700);
  const L=await g.evaluate(()=>[...document.querySelectorAll('.plan>li')].map((l,rang)=>({rang,h:l.querySelector('a').getAttribute('href'),vue:l.dataset.vue,bouton:l.dataset.bouton||'',n:l.querySelector('.num').textContent,t:l.querySelector('a>span:nth-child(2)').textContent})));
  const defile=await g.evaluate(()=>document.querySelector('.plan').dataset.mode==='defile');
  for(const x of L){
    if(x.bouton)await g.evaluate(q=>document.querySelector(q)?.click(),x.bouton);else await g.evaluate(h=>{location.hash=h},x.h);
    await g.waitForTimeout(160);
    const url=x.bouton?`/cours/${s}/?c=${x.rang}`:`/cours/${s}/${x.h}`;
    if(!/^accueil$/i.test(x.t))E.push([x.t,nom+(x.n&&!defile?`, chapitre ${x.n}`:''),url]);
    const S=await g.evaluate(({vue,defile})=>{
      const plan=document.querySelector('.plan'),r=(vue&&document.getElementById(vue))||document.querySelector('main');
      const nom=e=>{const c=e.cloneNode(true);c.querySelectorAll('.k,.k-n,.k-badge,.sn,.src,.pill').forEach(x=>x.remove());return c.textContent.replace(/\s+/g,' ').trim()};
      if(defile){const e=plan.dataset.etapes;return e?[...r.querySelectorAll(e)].filter(d=>d.id).map(d=>[d.id,nom(d.querySelector('h3,h4')||d)]):[]}
      const O=[...r.querySelectorAll('details.sec[id]')].map(d=>[d.id,nom(d.querySelector('h3')||d.querySelector('summary'))]);
      const T=plan.dataset.titres?[...r.querySelectorAll(plan.dataset.titres)].filter(d=>d.id).map(d=>[d.id,nom(d)]):[];
      return [...O,...T]},{vue:x.vue,defile});
    for(const [id,t] of S)if(t&&t.length>2&&t.length<140)E.push([t,`${nom} · ${x.t}`,defile?`/cours/${s}/#${id}`:x.bouton?`/cours/${s}/?c=${x.rang}&s=${id}`:`/cours/${s}/?s=${id}${x.h}`]);
  }
  await c.close();return[s,E]}));
await b.close();
for(const [,E] of parPage)I.push(...E);
for(const [k,G] of Object.entries(V))for(const g of G)for(const v of g.i)I.push([v.t,`Vidéo · ${MV[k]}`,`/videos/#${k}-${v.n||v.f}`]);
I.push(['Jeu de révision','Jeu · les sept cours','/jeu/'],['Toutes les vidéos','Vidéos','/videos/'],['Écrire un commentaire','Commentaires','/commentaires/'],['Test en ligne d’anglais','Anglais · Temps et conjugaison','/cours/anglais/#temps']);
const vu=new Set(),R=I.filter(x=>{const k=x[0]+x[2];return!vu.has(k)&&vu.add(k)});
const F=new URL('../assets/index.json',import.meta.url),neuf=JSON.stringify(R);
if(process.argv[3]!=='--verifier')fs.writeFileSync(F,neuf);else if(fs.readFileSync(F,'utf8')!==neuf){console.log('L’index de recherche ne correspond plus aux pages : le refaire avec node outils/recherche.mjs.');process.exit(1)}
console.log(R.length,'entrées,',parPage.map(([s,E])=>s+' '+E.length).join(', '));
