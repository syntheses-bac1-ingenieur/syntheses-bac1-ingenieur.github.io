// Assemble le site statique : node outils/build.mjs
import fs from 'node:fs';import path from 'node:path';import {createHash} from 'node:crypto';import {pathToFileURL,fileURLToPath} from 'node:url';
import {appliquer,NUIT,LAQUE} from './style/recettes.mjs';import {variables} from './style/icones.mjs';
const ICI=path.dirname(fileURLToPath(import.meta.url))+'/';
// PRIVE=dossier : pages et sources gardées hors du dépôt public. OUT=dossier : destination (racine du dépôt par défaut).
const PRIVE=process.env.PRIVE?path.resolve(process.env.PRIVE)+'/':null;export const OUT=process.env.OUT?path.resolve(process.env.OUT)+'/':path.resolve(ICI,'..')+'/';
const lire=f=>fs.readFileSync(f,'utf8'),ecrire=(f,t)=>{fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,t)};
const BASE='https://syntheses-bac1-ingenieur.github.io';
const comp=c=>c.replace(/\/\*[\s\S]*?\*\//g,'').replace(/\n\s*/g,'\n').replace(/\n{2,}/g,'\n').trim();
// ---------- outils HTML (texte, sans re-sérialiser le document) ----------
export function element(h,re,depuis=0){const m=new RegExp(re.source,re.flags.replace('g','')).exec(h.slice(depuis));if(!m)return null;const a=depuis+m.index,tag=/^<([a-zA-Z][\w-]*)/.exec(h.slice(a))[1];const r=new RegExp(`<(/?)${tag}\\b[^>]*?(/?)>`,'gi');r.lastIndex=a;let d=0,x,o=0;while((x=r.exec(h))){if(x[2]&&!x[1])continue;if(!x[1]){if(!d)o=r.lastIndex;d++}else if(--d===0)return{debut:a,fin:r.lastIndex,tag,ouvrante:h.slice(a,o),dedans:h.slice(o,x.index),tout:h.slice(a,r.lastIndex)}}throw new Error('balise non fermée '+re)}
export const oter=(h,re)=>{const e=element(h,re);if(!e)throw new Error('introuvable '+re);return h.slice(0,e.debut)+h.slice(e.fin)};
export const oterTous=(h,re)=>{let e;while((e=element(h,re)))h=h.slice(0,e.debut)+h.slice(e.fin);return h};
export const remplacer=(h,a,b)=>{const n=typeof a==='string'?h.split(a).length-1:(h.match(new RegExp(a.source,a.flags.includes('g')?a.flags:a.flags+'g'))||[]).length;if(!n)throw new Error('absent : '+String(a).slice(0,90));return h.replace(a,typeof a==='string'&&typeof b==='string'?()=>b:b)};
export const scene=o=>`<div class="scene" data-objet="${o}" aria-hidden="true"><img src="/assets/objets/${o}.webp" srcset="/assets/objets/${o}-s.webp 480w, /assets/objets/${o}.webp 960w" sizes="(min-width:68rem) 34vw, 25rem" width="960" height="720" alt="" decoding="async"></div>`;
// en-têtes : ajoute la classe et l'objet
export const tetes=(h,o)=>h.replace(/<(header|div) class="k-chead( [^"]*)?">/g,(m,t,c='')=>`<${t} class="k-chead tete${c}">${scene(o)}`);
// le titre d'une section répète parfois son numéro (« 1 » puis « 1. Le droit… »)
export const sansDouble=h=>h.replace(/(<span[^>]*class="k-n"[^>]*>\s*(\d+)\s*<\/span>\s*<h3[^>]*>\s*)(\d+)\s*[.·)]\s*/g,(m,a,n,k)=>n===k?a:m);
// pages où l'en-tête est à l'intérieur de la colonne : on le sort en bandeau pleine largeur, les dépliants du haut de page restent sur le papier
export const sortirTetes=(h,o)=>h.replace(/<div class="(k-wrap|wrap)">\s*<(header|div) class="(k-chead|k-intro|chead)">([\s\S]*?)<\/\2>/g,(m,w,t,c,x)=>{const d=[];x=x.replace(/<details class="k-more">[\s\S]*?<\/details>/g,y=>(d.push(y),''));return `<${t} class="${c} tete${c==='k-intro'?' accueil':''}">${scene(o)}<div class="k-wrap">${x}</div></${t}><div class="${w}">${d.join('')}`});
const theme=`<script>try{localStorage.getItem('s-theme')==='nuit'&&(document.documentElement.dataset.theme='nuit')}catch(e){}</script>`;
// progression reçue d'un autre appareil : écrite avant que les scripts de la page la lisent
const reprise=()=>`<script>try{localStorage.getItem('s-sync-attente')&&document.write('<script src="/assets/synchro.js?v=${V()}"><\\/script>')}catch(e){}</script>`;
// numéro de version des feuilles et des scripts : empreinte de leur contenu, pour que les navigateurs ne gardent pas l'ancienne copie
const EMPREINTE=(()=>{const h=createHash('sha1');for(const d of ['style','script','site','pages','jeu','../jeu/cours','../jeu/banque'])for(const f of fs.readdirSync(ICI+d).sort())if(/\.(css|js|mjs|json)$/.test(f))h.update(fs.readFileSync(ICI+d+'/'+f));h.update(fs.readFileSync(ICI+'../assets/objets.js'));return h.digest('hex').slice(0,8)})();
const V=()=>EMPREINTE;
export const jsonld=o=>`\n<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org',...o})}</script>`;
export const tete=({titre,desc,url,css=[],image='/assets/partage.png',extra='',attrs='lang="fr"'})=>`<!DOCTYPE html>
<html ${attrs}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${titre}</title>
<meta name="description" content="${desc.replaceAll('"','&quot;')}">
<link rel="canonical" href="${BASE}${url}">
<meta name="theme-color" content="#0b0d0c">
<meta property="og:type" content="website"><meta property="og:site_name" content="Synthèses de Bac 1 · Ingénieur de gestion"><meta property="og:title" content="${titre.replaceAll('"','&quot;')}"><meta property="og:description" content="${desc.replaceAll('"','&quot;')}"><meta property="og:url" content="${BASE}${url}"><meta property="og:image" content="${BASE}${image}"><meta property="og:locale" content="fr_BE">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.ico" sizes="32x32"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="icon" href="/assets/icone-96.png" sizes="96x96" type="image/png"><link rel="apple-touch-icon" sizes="180x180" href="/assets/icone-180.png"><link rel="apple-touch-icon" sizes="1024x1024" href="/assets/icone-1024.png"><link rel="manifest" href="/site.webmanifest"><meta name="apple-mobile-web-app-title" content="Synthèses">
<link rel="preload" href="/assets/polices/synthese-sans.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/site.css?v=${V()}">${css.map(c=>`<link rel="stylesheet" href="${c}?v=${V()}">`).join('')}
${theme}${reprise()}${extra}
</head>`;
export const SIGMA=`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 3h16v5.4h-2.5V5.6H8.6l6.3 6.4-6.3 6.4h8.9v-2.8H20V21H4v-1.9l7-7.1-7-7.1z"/></svg>`;
// fonctions partagées par plusieurs synthèses, placées avant le contenu : il contient parfois des scripts qui s'en servent (anglais)
const PARTAGE=[[/\blire(Nombre|Champ)\(/,'nombre'],[/\bsauver\(/,'sauver'],[/\bmelanger\(/,'melanger']].map(([re,f])=>[re,`<script>\n${lire(ICI+`script/${f}.js`)}</script>\n`]);
const EVITE='<a class="evite" href="#main">Aller au contenu</a>';
export const barre=(actif,plan='')=>`<header class="barre topbar"><a class="barre-marque" href="/" aria-label="Synthèses, accueil">${SIGMA}<span>Synthèses</span></a>${plan?`<button class="barre-plan" type="button" aria-expanded="false" aria-controls="plan"><b class="sr">Chapitres, ouvert : </b><span>${plan}</span></button>`:''}<nav class="barre-nav" aria-label="Site">${[['/','Cours','cours'],['/jeu/','Jeu','jeu'],['/videos/','Vidéos','videos'],['/commentaires/','Commentaires','commentaires']].map(([u,t,k])=>`<a href="${u}"${k===actif?' aria-current="'+(plan?'true':'page')+'"':''}>${t}</a>`).join('')}</nav><button class="barre-cherche" type="button" aria-keyshortcuts="Control+K Meta+K"><i class="ic" style="--i:var(--ic-loupe)"></i><span>Rechercher</span><kbd aria-hidden="true">Ctrl K</kbd></button><button class="barre-theme" type="button" aria-pressed="false" aria-label="Passer en lecture de nuit"><i class="ic"></i></button></header>`;
export const IG='<a href="https://www.instagram.com/krtl.erkan/" target="_blank" rel="noopener">@krtl.erkan</a>';
export const avert=(quoi="Ces synthèses peuvent")=>insecables(`<aside class="avert" aria-label="Avertissement"><b>${quoi} contenir des erreurs</b> : reste attentif et vérifie avec ton cours. Une erreur repérée ? Contacte-moi sur Instagram : ${IG}</aside>`);
// typographie française : espaces insécables devant : ; ? ! » et après « (texte statique seulement)
export const insecables=h=>h.split(/(<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>|<math\b[\s\S]*?<\/math>|<svg\b[\s\S]*?<\/svg>|<textarea\b[\s\S]*?<\/textarea>|<[^>]+>)/).map((x,i)=>i%2?x:x.replace(/ ([:;?!»%€])(?=[\s.,)<]|$)/g,'\u00a0$1').replace(/« /g,'«\u00a0').replace(/ · (?=\S)/g,'\u00a0· ').replace(/\b(Thema|[Cc]hapitres?|[Ee]xercices?|[Dd]iapos?|art\.|pp?\.|n°) (?=\d)/g,'$1\u00a0')).join('');
export const fleches=h=>{let i=0,e;h=h.replace(/(<a\b[^>]*class="k-prev"[^>]*>)\s*←\s*/g,'$1');while((e=element(h,/<div class="k-pager"/,i))){const t=e.tout.replace(/\s*→\s*(?=<\/a>)/g,'');h=h.slice(0,e.debut)+t+h.slice(e.fin);i=e.debut+t.length}return h};
// ---------- feuilles ----------
export function feuilleCommune(){let c=lire(ICI+'style/site.css');c=c.replace('NUIT',NUIT).replace('/* icônes : ICONES */',`:root{${variables()}}`);ecrire(OUT+'assets/site.css',comp(c))}
// jetons de jour, pour rendre lisibles à l'impression les surfaces laquées
const JOUR=(()=>{const r=/:root\{([\s\S]*?)\n\}/.exec(lire(ICI+'style/site.css'))[1].replace(/\/\*[\s\S]*?\*\//g,'');return [...NUIT.matchAll(/(--[\w-]+):/g)].map(m=>{const v=new RegExp('(?:^|[;{\\s])'+m[1]+':([^;]+);').exec(r);return v?`${m[1]}:${v[1].trim()};`:''}).join('')})();
export function feuillePage(p){const al=p.alias?Object.entries(p.alias).map(([k,v])=>`--${k}:${v}`).join(';'):'';const jetons=LAQUE+(al?al+';':'');let c='';if(al)c+=`:root{${al}}\n`;
  for(const [n,sel,o={}] of p.recettes||[]){c+=appliquer(n,sel,n==='outil'?{JETONS:jetons,...o}:o)+'\n'}
  c+=(p.css||'').replaceAll('LAQUE;',jetons);
  const S=[...(p.recettes||[]).filter(r=>r[0]==='outil').flatMap(r=>r[1]),...[...(p.css||'').matchAll(/([^{}\n]+)\{[^{}]*LAQUE;/g)].map(m=>m[1].trim())];
  if(S.length)c+=`\n@media print{${S.join(',')}{color-scheme:light;${JOUR}${al?al+';':''}background:#fff;color:#101413;border:1px solid #b7c1bc}}`;
  return comp(c)}
// ---------- synthèse ----------
export function plan(p){const L=p.plan;return `<ol class="plan${L.some(c=>c.n)?'':' nu'}"${p.mode?` data-mode="${p.mode}"`:''}${p.etapes?` data-etapes="${p.etapes}"`:''}${p.titres?` data-titres="${p.titres}"`:''}>${L.map((c,i)=>`<li data-vue="${c.vue||''}" data-rang="${i}"${c.bouton?` data-bouton="${c.bouton}"`:''}${c.compte===0?' data-compte="0"':''}><a href="${c.h}"><span class="num">${c.n??''}</span><span>${c.t}</span><i class="ic fait"></i></a></li>`).join('')}</ol>`}
export async function synthese(slug){
  const RAC=PRIVE&&fs.existsSync(PRIVE+`pages/${slug}.mjs`)?PRIVE:ICI,f=RAC+`pages/${slug}.mjs`,p=(await import(pathToFileURL(f)+'?'+fs.statSync(f).mtimeMs)).default;
  let h=lire(RAC+`sources/${p.source||slug}/index.html`);const attrs=(/<html([^>]*)>/.exec(h)[1].trim()||'lang="fr"');
  h=h.slice(h.indexOf('>',h.indexOf('<body'))+1,h.lastIndexOf('</body>'));
  h=h.replace(/<style\b[\s\S]*?<\/style>/g,'').replace(/\uFE0F/g,'');
  const r=p.html({h,element,oter,oterTous,remplacer,tetes,scene,sansDouble,sortirTetes});// → {main, rail, pied, avant, scripts}
  // titre long : corps réduit
  r.main=r.main.replace(/(<(?:header|div) class="[^"]*tete accueil)(")([\s\S]*?<h1[^>]*>)([\s\S]*?)(<\/h1>)/g,(m,a,b,c,t,e)=>t.replace(/<[^>]+>/g,'').length>26?a+' long'+b+c+t+e:m);
  // titre de niveau 1 pour les vues qui n'en ont pas (chapitres) : site.js le montre aux lecteurs d'écran
  if(!/\bid="main"/.test(r.main))r.main=r.main.replace(/<main\b/,'<main id="main"');
  r.main=r.main.replace(/<main\b[^>]*>/,m=>`${m}<h1 class="sr" data-titre hidden>${p.onglet}</h1>`);
  const url=`/cours/${slug}/`,pl=plan(p);
  const doc=`${tete({titre:`${p.onglet} · Synthèses Bac 1 IG`,desc:p.desc,url,css:[`${url}page.css`],attrs,extra:jsonld({'@type':'BreadcrumbList',itemListElement:[['Synthèses','/'],[p.onglet,url]].map(([n,u],i)=>({'@type':'ListItem',position:i+1,name:n,item:BASE+u}))})})}
<body class="page-synthese" data-synthese="${slug}">
${EVITE}
${avert(p.quoi)}
${barre('cours',p.court)}
${r.avant||''}<div class="page">
<aside class="rail" id="plan" aria-label="Chapitres"><div class="rail-in"><button class="rail-ferme" type="button" aria-label="Fermer"><i class="ic" style="--i:var(--ic-croix)"></i></button><p class="rail-titre"><a href="${p.debut||'#'}">${p.court}</a></p><div class="avance"><i></i></div><p class="avance-t" data-vide="${p.vide||''}"></p>${r.railTete||''}${pl}<div class="rail-pied">${(p.liens||[]).map(([u,i,t])=>`<a href="${u}"><i class="ic" style="--i:var(--ic-${i})"></i>${t}</a>`).join('')}<a href="/commentaires/?page=${slug}"><i class="ic" style="--i:var(--ic-signaler)"></i>Signaler une erreur</a></div>${r.rail||''}</div></aside>
${PARTAGE.map(([re,s])=>re.test(r.scripts)?s:'').join('')}${insecables(fleches(r.main))}
<footer class="pied"><div class="col">${r.pied||''}<p>Projet imaginé et tenu à jour par <b>Erkan</b>.</p><nav aria-label="Pied de page"><a href="/">Toutes les synthèses</a><a href="/jeu/">Jeu</a><a href="/videos/">Vidéos</a><a href="/commentaires/?page=${slug}">Commentaires</a><a href="/progression/">Ma progression</a><button type="button" data-theme-bascule>Lecture de nuit</button></nav></div></footer>
</div>
${r.scripts}
<script src="/assets/site.js?v=${V()}" defer></script>
</body>
</html>
`;
  if(/claude\.ai|claudeusercontent/.test(doc.replace(/<script[\s\S]*?<\/script>/g,'')))console.log('  ! lien claude.ai restant dans',slug);
  if(/light-dark\(/.test(doc))console.log('  ! light-dark() restant dans',slug);
  ecrire(OUT+`cours/${slug}/index.html`,doc);ecrire(OUT+`cours/${slug}/page.css`,feuillePage(p));
  for(const x of p.fichiers||[]){const de=RAC+`sources/${p.source||slug}/${x}`,vers=OUT+`cours/${slug}/${x}`;if(p.retouche&&x.endsWith('.js'))ecrire(vers,p.retouche(x,lire(de)));else fs.cpSync(de,vers,{recursive:true})}
  return p}
// ---------- pages du site (accueil, vidéos, commentaires, 404) ----------
export async function pageSite(nom){const f=ICI+`site/${nom}.mjs`,p=(await import(pathToFileURL(f)+'?'+fs.statSync(f).mtimeMs)).default,v=`?v=${V()}`;
  const main=insecables(p.html({scene,avert,IG,SIGMA}));
  const doc=`${tete({titre:p.titre,desc:p.desc,url:p.url,css:[`/assets/${p.fichier}.css`],extra:(p.extra||'')+(p.url==='/'?jsonld({'@type':'WebSite',name:'Synthèses de Bac 1 · Ingénieur de gestion',alternateName:'Synthèses Bac 1 IG',url:BASE+'/',inLanguage:'fr'}):'')})}
<body class="page-site ${p.classe||''}">
${EVITE}
${p.sansAvert?'':avert(p.quoi)}
${barre(p.actif)}
<div class="page page-l">
${main}
<footer class="pied"><div class="col"><p>Projet imaginé et tenu à jour par <b>Erkan</b>.</p><nav aria-label="Pied de page"><a href="/">Synthèses</a><a href="/jeu/">Jeu</a><a href="/videos/">Vidéos</a><a href="/commentaires/">Commentaires</a><a href="/progression/">Ma progression</a><a href="https://www.instagram.com/krtl.erkan/" target="_blank" rel="noopener">Instagram</a><button type="button" data-theme-bascule>Lecture de nuit</button></nav></div></footer>
</div>
<script src="/assets/site.js${v}" defer></script>${p.fichier==='progression'?`<script src="/assets/synchro.js${v}" defer></script>`:''}${p.js?`<script src="/assets/${p.fichier}.js${v}" defer></script>`:''}
</body>
</html>
`;ecrire(OUT+(p.sortie||p.url.slice(1)+'index.html'),doc);ecrire(OUT+`assets/${p.fichier}.css`,comp(p.css||''));if(p.js)ecrire(OUT+`assets/${p.fichier}.js`,p.js);return p}
export const SITE=['accueil','jeu','videos','commentaires','progression','introuvable'];
export function commun(){feuilleCommune();ecrire(OUT+'assets/site.js',remplacer(lire(ICI+'script/site.js'),"/assets/objets.js'",`/assets/objets.js?v=${V()}'`).replace("/assets/synchro.js'",`/assets/synchro.js?v=${V()}'`));ecrire(OUT+'assets/synchro.js',lire(ICI+'script/synchro.js'))}
if(process.argv[1]&&process.argv[1].endsWith('build.mjs')){commun();const D=(PRIVE||ICI)+'pages';const L=[...(PRIVE?[]:SITE.filter(s=>fs.existsSync(ICI+`site/${s}.mjs`))),...fs.readdirSync(D).filter(f=>f.endsWith('.mjs')).map(f=>f.slice(0,-4))];for(const s of L){if(SITE.includes(s)){await pageSite(s);console.log('✓',s);continue}await synthese(s);console.log('✓',s,(fs.statSync(OUT+`cours/${s}/index.html`).size/1024|0)+' Ko, css',(fs.statSync(OUT+`cours/${s}/page.css`).size/1024).toFixed(1)+' Ko')}}
