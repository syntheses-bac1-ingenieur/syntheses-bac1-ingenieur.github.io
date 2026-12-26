// Image de partage (1200 × 630) et icônes : node outils/partage.mjs, le site servi sur http://localhost:8765
import fs from 'node:fs';import {createRequire} from 'node:module';import {execSync} from 'node:child_process';
const req=createRequire(import.meta.url);let pw;try{pw=req('playwright')}catch{pw=req(execSync('npm root -g').toString().trim()+'/playwright')}
const R=new URL('../',import.meta.url),BASE='http://localhost:8765';
const SIG='M4 3h16v5.4h-2.5V5.6H8.6l6.3 6.4-6.3 6.4h8.9v-2.8H20V21H4v-1.9l7-7.1-7-7.1z';
const icone=(rx)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="${rx}" fill="#0b0d0c"/><path fill="#f3f6f4" transform="translate(8.6 3.6) scale(1.95)" d="${SIG}"/><path fill="#d8b36a" d="M16.4 50.5h31.2v4H16.4z"/></svg>`;
fs.writeFileSync(new URL('favicon.svg',R),icone(14)+'\n');
const b=await pw.chromium.launch(),g=await b.newPage({viewport:{width:1200,height:630}});
await g.goto(BASE+'/404.html');
await g.setContent(`<!DOCTYPE html><html><head><base href="${BASE}/"><link rel="stylesheet" href="/assets/site.css"><style>
body{margin:0;width:1200px;height:630px;overflow:hidden;background:#0b0d0c;color:#f3f6f4;position:relative}
h1{position:absolute;left:64px;top:60px;margin:0;font-size:86px;font-stretch:116%;line-height:1.03;letter-spacing:-.036em;color:#f3f6f4;text-wrap:nowrap}
.f{position:absolute;left:66px;right:64px;top:262px;height:5px;border-block:2px solid #d8b36a}
p{position:absolute;left:66px;top:292px;font-size:30px;line-height:1.35;color:#cbd3cf;width:520px}
img{position:absolute;filter:drop-shadow(0 20px 24px rgb(0 0 0/.5))}
.h{position:absolute;inset:auto 0 0;height:120px;background:linear-gradient(to bottom,transparent,rgb(255 255 255/.22))}
</style></head><body><div class="h"></div><h1>Synthèses de bac 1,<br>ingénieur de gestion</h1><div class="f"></div><p>Comptabilité, mathématiques, microéconomie, statistique, droit civil, anglais, néerlandais.</p>
<img src="/assets/objets/statistique.webp" style="width:430px;right:300px;top:300px"><img src="/assets/objets/comptabilite.webp" style="width:430px;right:-6px;top:296px"></body></html>`);
await g.waitForTimeout(900);await g.screenshot({path:new URL('assets/partage.png',R).pathname});
// 1024 px : l'icône du Dock. Le sigle n'y occupe que 85 %, pour rester entier quand le système arrondit ou découpe l'icône
for(const [n,rx,k=1] of [[96,14],[180,0],[192,0],[512,0],[1024,0,.85]]){const c=await b.newPage({viewport:{width:n,height:n}});await c.setContent(`<style>body{margin:${n*(1-k)/2}px${k<1?';background:#0b0d0c':''}}svg{display:block;width:${n*k}px;height:${n*k}px}</style>${icone(rx)}`);await c.screenshot({path:new URL(`assets/icone-${n}.png`,R).pathname,omitBackground:true});await c.close()}
await b.close();
fs.writeFileSync(new URL('site.webmanifest',R),JSON.stringify({name:'Synthèses de Bac 1 · Ingénieur de gestion',short_name:'Synthèses',lang:'fr',id:'/',start_url:'/',scope:'/',display:'standalone',background_color:'#0b0d0c',theme_color:'#0b0d0c',icons:[192,512,1024].map(n=>({src:`/assets/icone-${n}.png`,sizes:`${n}x${n}`,type:'image/png',...(n===1024&&{purpose:'any maskable'})}))}));
// plan du site
const {SYNTHESES}=await import('./site/donnees.mjs'),J=new Date().toISOString().slice(0,10),U='https://syntheses-bac1-ingenieur.github.io';
fs.writeFileSync(new URL('sitemap.xml',R),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['/','/jeu/','/videos/','/commentaires/','/progression/',...SYNTHESES.map(s=>`/cours/${s.s}/`)].map(u=>`  <url><loc>${U}${u}</loc><lastmod>${J}</lastmod></url>`).join('\n')}\n</urlset>\n`);
console.log('partage, icônes, manifeste, plan du site');
