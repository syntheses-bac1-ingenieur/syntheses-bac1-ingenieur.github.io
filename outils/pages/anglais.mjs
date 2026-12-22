import {FICHE,FICHE_NUIT} from '../style/recettes.mjs';
// [ancre, unités, titre court]
const CH=[['ch1','1-2','Present time · Travel'],['ch2','3-4','Past time · Hobbies'],['ch3','5-6','Future · Science'],['ch4','7-8','Articles · Media'],['ch5','9-10','Conditionals · Society'],['ch6','11-12','Comparatives · Law and crime'],['ch7','13-14','Modals · Health'],['ch8','15-16','Passive · Food'],['ch9','17-18','-ing / infinitive · Education'],['ch10','19-20','Questions · Environment'],['ch11','21-22','Reported speech · Money'],['ch12','23-24','Relative clauses · Entertainment'],['ch13','25-26','Unreal past · Fashion'],['ch14','27-28','Inversion · Work']];
// pages sans case « maîtrisé »
const AUSSI=[['videos','Vidéos','Trois vidéos (passé, futur, vocabulaire des Units 4 et 6) et l’accès au test en ligne.'],['temps','Temps','Grille et tableau de tous les temps, conjugaison pas à pas avec conjugueur, comparaisons deux à deux, mots-signaux, liste des verbes irréguliers et QCM.'],['outils','Outils','Quiz mélangé, choix du temps, verbes irréguliers, prononciation de -ed, cartes à retourner.'],['formulaire','Formulaire','Les formes et règles clés des 14 chapitres, et le vocabulaire à ne pas confondre.']];
// [fichier, titre, sujet, durée]
const FILMS=[['passe','1. Les temps du passé'],['futur','2. Le futur : will, shall, be going to'],['vocabulaire','3. Le vocabulaire des Units 4 et 6']];
// espaces insécables dans le texte que les scripts fabriquent (une espace insécable reste une espace pour JavaScript)
const FINES=t=>t.replace(/ ([:;?!»%€])(?=[\s.,)<"'`]|$)/g,'\u00a0$1').replace(/« /g,'«\u00a0');
const FLOT=':is(.panel,.corps,#cmptop,#guidebody,#fichesbody,#formbody,#testbody,#vocabbody,#testfutur,#testpasse)';
export default {
  onglet:'Anglais B2, Units 1 à 28',court:'Anglais',debut:'#accueil',vide:'14 chapitres et The Firm',titres:'h3,#v-accueil .corps h2',
  desc:'Synthèse interactive d’anglais B2, bac 1 ingénieur de gestion : grammaire et vocabulaire de Destination B2 (Units 1 à 28), exercices corrigés, QCM, tableau des temps, conjugueur, verbes irréguliers et The Firm.',
  liens:[['/videos/#anglais','video','Les 3 vidéos'],['/cours/anglais-prepositions/','livre','Les prépositions']],
  plan:[{h:'#accueil',vue:'v-accueil',t:'Accueil',compte:0},...CH.map(([k,n,t])=>({h:'#'+k,vue:'v-'+k,n,t})),{h:'#livres',vue:'v-livres',t:'The Firm et Destination B2'},...AUSSI.map(([k,t])=>({h:'#'+k,vue:'v-'+k,t,compte:0}))],
  alias:{red:'var(--rouge)',blue:'var(--bleu)',yel:'var(--laiton)',mut:'var(--encre-2)',line:'var(--filet)',soft:'var(--papier-2)',bg:'var(--papier)',ink:'var(--encre)','k-ok':'var(--ok)','k-bad':'var(--ko)','k-mute':'var(--encre-2)','k-line':'var(--filet)','k-ink':'var(--encre)'},
  fichiers:['firm-questionnaire.js','temps-fiches.js','test-en-ligne.js','test-vocab.js','test-futur.js','test-passe.js','temps-compare.js','videos'],
  // mises en place écrites à la main dans les scripts des tests
  retouche:(nom,t)=>FINES(t).replaceAll('<div style="margin:14px 0">','<div class="it">').replaceAll(' style="width:9.5em;min-height:38px;padding:4px 8px"',' class="trou"').replaceAll('<p style="line-height:2.4">','<p class="ptext">').replaceAll(' style="margin-top:32px"','').replaceAll('<label style="display:flex;gap:6px;align-items:center;min-height:40px;margin-right:12px">','<label class="radio">'),
  recettes:[
    ['encadre','.box.watch',{LABEL:'b:first-child',TON:'var(--violet)'}],['encadre','.box.tip',{LABEL:'b:first-child',TON:'var(--vert)'}],['encadre','.box.err',{LABEL:'b:first-child',TON:'var(--laiton-2)'}],
    ['encadre','#firmchap .ex',{LABEL:'h4',TON:'var(--encre)'}],
    ['piege','.box.trap',{LABEL:'b:first-child'}],
    ['exercice','.ex'],['solution','details.sol',{CORPS:'.rep'}],
    ['question','.q',{ENONCE:'p'}],['option','.opts button',{JUSTE:'.okk',FAUX:'.koo'}],['retour','.expl'],
    ['puce','.chip',{ACTIF:'.on'}],['outil','.res'],
  ],
  css:`
.plan>li>a{grid-template-columns:2.85rem minmax(0,1fr) auto}.plan .sections{padding-left:3.2rem}@media(min-width:68rem){.plan>li>a{padding:.4rem 0;font-size:.9062rem}}
.tete.long h2{font-size:clamp(1.625rem,1.2rem + 1.55vw,2.375rem);max-width:23ch}.tete .ref{margin-top:.7rem;max-width:33rem;font-size:.9375rem;line-height:1.5;color:var(--sur-laque-2)}
.corps{container:colonne/inline-size}
${FLOT}>*+*{margin-top:1.15rem}${FLOT}>*+h3{margin-top:2.75rem}${FLOT}>h3+*{margin-top:.8rem}${FLOT}>*+h4{margin-top:2rem}${FLOT}>h4+*{margin-top:.6rem}
.panel>:is(#cmptop,#guidebody,#vocabbody,#testfutur,#testpasse):not(:first-child){margin-top:2.75rem}#fichesbody>*+*{margin-top:0}#fichesbody>.k-psub{margin:2.75rem 0 .75rem}#fichesbody>.k-psub:first-child{margin-top:1.5rem}
.muted{font-size:.9375rem;line-height:1.55;color:var(--encre-2)}.tight li+li{margin-top:.4rem}
:is(.k-panel,.corps) ol:not(.registre,.films){padding-left:1.85rem}.corps :is(p,li:not(.registre>li,.films>li,.hits>li)){max-width:var(--mesure)}.corps :is(ul:not(.registre,.hits),ol:not(.registre)){padding-left:1.25rem}
.pill{display:inline-block;margin-right:.5rem;padding:.12rem .5rem;border-radius:4px;background:var(--papier-3);color:var(--encre-2);font-size:.8125rem;font-weight:600;font-stretch:100%;line-height:1.45;letter-spacing:0;vertical-align:.09em}:is(h3,h4) .pill{margin-left:.35rem;margin-right:0}td .pill{margin-left:.25rem}
.b-tp{background:var(--vert-pale);color:var(--vert-2)}.b-en{background:var(--bleu-pale);color:var(--bleu)}.b-out{background:none;box-shadow:inset 0 0 0 1px var(--filet-2)}.b-err{background:var(--rouge);color:var(--papier)}
.good{color:var(--ok);font-weight:640}.bad{color:var(--ko);font-weight:640}.ans{color:var(--vert);font-weight:640}.why{color:var(--encre-2)}.v{font-weight:660;white-space:nowrap}code{overflow-wrap:anywhere}
.blank{display:inline-block;min-width:3em;border-bottom:2px solid var(--filet-2)}
.say{display:inline-grid;place-items:center;width:2.1rem;height:2.1rem;margin:-.55rem 0;padding:0;border:0;border-radius:50%;background:none;color:var(--vert);vertical-align:middle;cursor:pointer;transition:background-color .14s ease,transform .14s var(--sortie)}.say svg{width:1.15rem;height:1.15rem}.say:active{transform:scale(.92)}@media(hover:hover) and (pointer:fine){.say:hover{background:var(--papier-3)}}
main .btn:not(.fill){background:transparent;border-color:var(--filet-2);color:var(--encre)}@media(hover:hover) and (pointer:fine){main .btn:not(.fill):not([disabled]):hover{background:var(--papier-3);border-color:var(--encre)}}
.row{display:flex;flex-wrap:wrap;align-items:center;gap:.5rem}.score{font-weight:640;font-variant-numeric:tabular-nums}.k-done .score{margin-left:auto;font-weight:600;color:var(--laiton-2)}
/* accueil */
.search{position:relative}.search input{min-height:3.25rem;padding-left:2.9rem;font-size:1.0625rem}.search .ic{position:absolute;left:1rem;top:50%;width:1.2rem;height:1.2rem;margin-top:-.6rem;color:var(--encre-3);pointer-events:none}
.hits{list-style:none;padding:0}.corps>.hits{margin-top:0}.hits li{border-bottom:1px solid var(--filet)}.hits li:first-child{margin-top:.5rem}.hits a{display:block;padding:.65rem 0;color:var(--encre);font-weight:600;line-height:1.4;text-decoration:none}.hits small{display:block;font-weight:450;color:var(--encre-2)}@media(hover:hover) and (pointer:fine){.hits a:hover{color:var(--vert)}}
.corps>.registre{margin-top:1.75rem}.registre a{grid-template-columns:3.1rem minmax(0,1fr) auto}.registre .etat{font-variant-numeric:tabular-nums}.registre .etat.nul{font-weight:450;color:var(--encre-3)}
.corps>.registre.aussi{margin-top:2.5rem}#route:empty{min-height:64rem}.aussi small{grid-column:1/-1}.aussi a{grid-template-columns:minmax(0,1fr)}
#v-accueil .box.trap{margin-top:2.75rem}#v-accueil .corps>h2{margin-top:2.75rem;font-size:1.375rem;line-height:1.25}#v-accueil .corps>h2+*{margin-top:.8rem}
/* exercices */
.ex>*+*{margin-top:.8rem}.ex>h4{margin-top:.65rem}.ex>h4:first-child{margin-top:0}${FLOT}>.ex+.ex{margin-top:0}${FLOT}>:is(h3,h4)+.ex{margin-top:.95rem}${FLOT}>:not(.ex,h3,h4)+.ex{margin-top:1.75rem}ol.libre{padding-left:0!important;list-style:none}.ex ol li+li,.rep li+li{margin-top:.45rem}.ex .pill+.pill{margin-left:0}
.ex>details.sol{margin-top:1.1rem}.rep>*+*{margin-top:.9rem}.rep .box.err{padding-bottom:0}
.model{white-space:pre-line;max-width:var(--mesure);line-height:1.65}
#firmchap .ex{padding-block:1.1rem 1rem}#firmchap .ex>p{margin-top:0;max-width:var(--mesure)}
.opts{display:grid;gap:.5rem}.expl b.good{color:var(--ok)}.expl b.bad{color:var(--ko)}.expl>div+div{margin-top:.35rem}[data-qcm]>p.muted+.q,#firm45>p.muted+.q{margin-top:1.25rem}[data-qcm]>.row,#firm45>.row{padding-top:1.25rem;border-top:1px solid var(--filet-2);gap:1rem}
.k-badge{color:var(--encre-3)}
/* tests à saisir */
.it{padding:.95rem 0}.it+.it{border-top:1px solid var(--filet)}.it .row{margin-top:.6rem}.it>:is([data-fb],[data-vf]):not(:empty){margin-top:.6rem;font-size:.9688rem;line-height:1.5}.it>:is([data-fb],[data-vf]) ul{margin-top:.4rem}.ex>h4+.it{margin-top:.35rem;padding-top:.5rem}
.radio{display:flex;align-items:center;gap:.5rem;min-height:2.75rem;margin-right:1.25rem;cursor:pointer}
.ptext{line-height:2.6;max-width:none!important}main .trou{display:inline-block;width:9.5em;min-height:2.25rem;padding:.2rem .55rem}
#exam .ex>.row{display:grid;grid-template-columns:1.6rem minmax(0,15rem) minmax(0,1fr);gap:.4rem .75rem;margin-top:.5rem}#exam .it select{max-width:22rem}#exam .it input{max-width:26rem}#exam [data-fb]{font-size:.9688rem;line-height:1.45}
/* la grille des temps */
.tgrid td{font-size:1.0625rem;font-weight:560}.tgrid thead small{display:block;margin-top:.1rem;font-size:.8438rem;font-weight:450;color:var(--encre-3)}.tgrid tbody th{font-size:1.0625rem;font-weight:640;font-stretch:106%;white-space:nowrap}.tgrid .pill{display:table;margin:.35rem 0 0}
.irrt{font-size:1rem}.irrt td{padding-block:.35rem;vertical-align:middle}.irrt td:nth-child(4){color:var(--encre-2)}
/* instruments */
.chips{display:flex;flex-wrap:wrap;gap:.4rem}
.res>*+*{margin-top:1rem}.res .big{font-size:clamp(1.875rem,1.5rem + 1.5vw,2.75rem);font-weight:640;font-stretch:115%;letter-spacing:-.025em;line-height:1.08}.res .btn.fill{background:var(--vert);border-color:var(--vert)}.res :is(#irrsc,#edsc,#deckinfo):empty,.res :is(#irrfb,#edfb):empty{display:none}
.duo{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,13rem),1fr));gap:.5rem}
.signal{display:grid;gap:1.75rem 2.25rem;align-items:start}.signal h4{margin-bottom:.6rem}.signal .chips+h4{margin-top:1.5rem}@container colonne (min-width:44rem){.signal{grid-template-columns:minmax(0,1.25fr) minmax(0,1fr)}.signal .res{position:sticky;top:calc(var(--barre) + 4.5rem)}}@container colonne (max-width:43.99rem){.signal .res{position:sticky;bottom:.75rem;z-index:2;box-shadow:0 18px 40px -16px rgb(0 0 0/.55)}}
.signal .big{font-size:1.625rem;letter-spacing:-.015em}.signal .res>*+*{margin-top:.6rem}
.sons{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.5rem}.sons .btn{min-height:3.75rem;font-size:1.25rem}
.poste{display:grid;gap:1rem;max-width:44rem}.poste>*+*{margin-top:0}.poste .row .btn{flex:1 1 8rem}
.card{${FICHE}display:grid;place-items:center;min-height:14rem;padding:1.75rem clamp(1.1rem,4vw,2.25rem);border-radius:var(--r);background:var(--papier);color:var(--encre);font-size:clamp(1.375rem,1.2rem + 1vw,2rem);font-weight:640;font-stretch:110%;letter-spacing:-.016em;line-height:1.22;text-align:center;text-wrap:balance;overflow-wrap:anywhere;cursor:pointer;user-select:none;-webkit-user-select:none}[data-theme=nuit] .card{${FICHE_NUIT}}.card.back{color:var(--bleu)}
.conj #cjout{overflow-x:auto}.conj table{font-size:1rem}
@media(prefers-reduced-motion:no-preference){.card.back{animation:retourne .24s var(--sortie)}[data-clavier] .card.back{animation:none}}@keyframes retourne{from{transform:perspective(60rem) rotateX(-38deg);opacity:.25}}
/* vidéos */
.films{list-style:none;padding:0!important;border-top:1px solid var(--encre)}.films li{max-width:none;margin:0;border-bottom:1px solid var(--filet)}.films a{display:grid;grid-template-columns:6.75rem minmax(0,1fr);gap:.25rem 1.5rem;align-items:center;padding:1.1rem 0;color:var(--encre);text-decoration:none}.films .aff{position:relative;grid-row:1/4;overflow:hidden;border-radius:var(--r-s);aspect-ratio:9/16;background:var(--laque)}.films img{display:block;width:100%;height:100%;object-fit:cover}.films .aff .ic{position:absolute;left:.6rem;bottom:.6rem;width:1.5rem;height:1.5rem;color:#fff;filter:drop-shadow(0 1px 3px rgb(0 0 0/.6))}
.films b{align-self:end;font-size:1.25rem;font-weight:640;font-stretch:108%;letter-spacing:-.012em;line-height:1.25;transition:color .14s ease}.films .muted{max-width:32rem}.films .voir{align-self:start;color:var(--vert);font-size:.9375rem;font-weight:620}@media(hover:hover) and (pointer:fine){.films a:hover b{color:var(--vert)}}
@media(max-width:40rem){.irrt{table-layout:fixed;font-size:.9062rem}.irrt td{overflow-wrap:anywhere}.irrt :is(td,th){padding-inline:.2rem}.irrt :is(td,th):first-child{padding-left:0}.irrt .say{display:none}.irrt td{padding-block:.5rem}#exam .ex>.row{grid-template-columns:1.6rem minmax(0,1fr)}#exam .ex>.row [data-fb]{grid-column:2}.tgrid .pill{display:inline-block;margin:0 0 0 .4rem}.films a{grid-template-columns:5.25rem minmax(0,1fr);gap:.2rem 1.1rem}.k-done .score{font-size:.9375rem}}
@media print{.res,.search,.say{display:none}}`,
  html({h,element,remplacer,scene}){
    const puces=element(h,/<div[^>]*id="nav"/).tout,m=element(h,/<main/),pied=element(h,/<footer class="k-foot"/);
    // ---- fragments communs aux vues écrites en dur et à celles que le script fabrique
    const EX=t=>t.replace(/(<details class="sol"><summary>[\s\S]*?<\/summary>)([\s\S]*?)(<\/details>)/g,'$1<div class="rep">$2</div>$3').replaceAll('<div class="tabs" role="tablist">','<div class="tabs k-tabs" role="tablist" aria-label="Parties">').replaceAll('<button data-tab=','<button type="button" role="tab" data-tab=').replace(/class="panel( cmp)?"/g,'class="panel k-panel$1"');
    const TETE=(titre,suite,long)=>`<div class="chead tete${long}">${scene('anglais')}<div class="k-wrap"><h2>${titre}</h2>${suite}</div></div>`;
    let main=EX(m.dedans);
    const vue=(id,f=x=>x)=>{const s=element(main,new RegExp(`<section[^>]*id="v-${id}"`)),c=element(s.dedans,/<div class="chead"/),[,t,p]=/<h2>([\s\S]*?)<\/h2>([\s\S]*)/.exec(c.dedans),r=f(s.dedans.slice(0,c.debut)+s.dedans.slice(c.fin));main=main.slice(0,s.debut)+s.ouvrante+TETE(t,p.replace('<p>','<p class="lead">'),t.length>30?' long':'')+`<div class="wrap${r.includes('k-tabs')?'':' corps'}">${r}</div></section>`+main.slice(s.fin)};
    // ---- accueil : la recherche, les chapitres, puis le mode d’emploi
    {const s=element(main,/<section[^>]*id="v-accueil"/),x=s.dedans,b=re=>element(x,re).tout,intro=element(x,/<div class="k-intro"/).dedans,boite=k=>b(new RegExp(`<div class="box ${k}"`));
      const liste=remplacer(remplacer(b(/<ul class="tight lead"/),/\s*<li>Onglet <a href="#(videos|temps)">[\s\S]*?<\/li>/g,''),'class="tight lead"','class="tight"');
      const mode=remplacer(element(x,/<div class="chead"/).dedans,/<p>[\s\S]*?<\/p>/,'<p>Un chapitre réunit une unité de grammaire et une unité de vocabulaire. Son pourcentage combine le meilleur QCM (70 %) et la case « maîtrisé » (30 %).</p>');
      main=main.slice(0,s.debut)+`<section class="view" id="v-accueil"><div class="k-intro tete accueil">${scene('anglais')}<div class="k-wrap"><h1>Anglais B2</h1><p class="k-lead">${element(intro,/<p class="k-lead"/).dedans}</p><span class="k-eyebrow">Destination B2, Units 1 à 28</span></div></div><div class="wrap corps">${remplacer(b(/<div class="search"/),'<div class="search">','<div class="search"><i class="ic" style="--i:var(--ic-loupe)"></i>')}${b(/<ul[^>]*id="hits"/)}<ol class="registre" id="route"></ol><ul class="registre aussi">${AUSSI.map(([k,t,d])=>`<li><a href="#${k}"><b>${t}</b><small>${d}</small></a></li>`).join('')}</ul>${boite('trap')}${mode}${liste}${boite('tip')}${boite('err')}</div></section>`+main.slice(s.fin)}
    vue('livres',x=>{const mast=element(x,/<div class="mast"/);x=remplacer(x,mast.tout,'<div class="k-pager"><label class="k-done"><input data-master="livres" type="checkbox">J’ai maîtrisé les livres<span class="score" data-chscore="livres"></span></label><a class="k-prev" href="#ch14">Units 27-28</a><a href="#videos">Vidéos</a></div>');
      return remplacer(remplacer(x,'Ici : Units 1-2 → station 1, Units 3-4 → station 2… Units 27-28 → station 14.','Ici, chaque paire d’unités forme un chapitre, de Units 1-2 à Units 27-28.'),'sont corrigés avec les stations 7 et 14.','sont corrigés avec les Units 13-14 et 27-28.')});
    vue('videos',x=>{const L=[...x.matchAll(/<div class="ex"><h4>([\s\S]*?)<\/h4><p class="muted">([\s\S]*?)<\/p>/g)];if(L.length!==3)throw new Error('vidéos');
      return `<ol class="films">${L.map(([,t,s],i)=>`<li><a href="/videos/#anglais-${FILMS[i][0]}"><span class="aff"><img src="videos/${FILMS[i][0]}.jpg" width="720" height="1280" alt="" loading="lazy"><i class="ic" style="--i:var(--ic-lecture)"></i></span><b>${t}</b><span class="muted">${s}</span><span class="voir">Regarder</span></a></li>`).join('')}</ol>`+remplacer(x.slice(x.indexOf('<div class="box trap">')),'→ <a href="#temps">Onglet Temps</a>','Il se trouve dans <a href="#temps">Temps</a>')});
    vue('temps',x=>{
      x=remplacer(x,'<div class="scroll"><table class="tgrid">','<table class="tgrid stack">');x=remplacer(x,/<\/tbody><\/table><\/div>\s*<p class="muted">Sur téléphone, faire glisser le tableau vers la gauche\. /,'</tbody></table>\n<p class="muted">');x=x.replace(/(Continu|Perfect|Perfect continu)<small>/g,'$1 <small>');{const g=element(x,/<table class="tgrid stack"/);x=x.slice(0,g.debut)+g.tout.replace(/<tr>(<th>(?:Présent|Passé|Futur)<\/th>)([\s\S]*?)<\/tr>/g,(m,a,b)=>{let i=0;return '<tr>'+a+b.replace(/<td>/g,()=>`<td data-l="${['Simple','Continu','Perfect','Perfect continu'][i++]}">`)+'</tr>'})+x.slice(g.fin)}
      // la consigne des fiches était affichée deux fois
      x=remplacer(x,/<p>Une fiche par temps, toujours dans le même ordre[\s\S]*?<\/p>/,'');
      x=remplacer(x,/<div class="row">(<select aria-label="Verbe"[\s\S]*?<\/select><select aria-label="Temps"[\s\S]*?<\/select>)<\/div>\s*(<div[^>]*id="cjout"[^>]*><\/div>)/,'<div class="res conj"><div class="duo">$1</div>$2</div>');
      x=remplacer(remplacer(x,'(onglets Comparaisons et Signaux)','(onglets Comparaisons et Mots-signaux)'),'(onglet Grille)','(onglet Vue d’ensemble)');
      return x.replaceAll(".scrollIntoView({behavior:'smooth'})",'.scrollIntoView()').replace(/ style="margin(?:-top)?:[^"]*"/g,'').replace(/<p class="row"><span class="muted">Aller à :<\/span>/,'<p class="row"><span class="muted">Aller à :</span>')});
    main=remplacer(main,/<p>Tous <span class="pill b-en">Entraînement<\/span>, construits avec le contenu du cours\.<\/p>/,'<p>Tous créés pour l’entraînement, avec le contenu du cours.</p>');
    vue('outils',x=>{
      x=remplacer(x,/<div id="tensechips"><\/div>(<div[^>]*id="tenseres">[\s\S]*?<\/div>)/,'<div class="signal"><div id="tensechips"></div>$1</div>');
      x=remplacer(x,/(<div class="big" id="irrq">—<\/div>)<div class="row">/,'$1<div class="duo">');
      x=remplacer(x,/<div class="row">(<button class="btn" data-ed="t">)/,'<div class="sons">$1');
      return remplacer(x,/(<p class="muted" id="deckinfo"><\/p>)\s*(<div[^>]*id="card"[^>]*>—<\/div>)\s*(<div class="row">[\s\S]*?<\/div>)/,'<div class="res poste">$1$2$3</div>')});
    vue('formulaire');
    // ---- le script qui fabrique les 14 chapitres
    let s=EX(h.slice(pied.fin).replace(/^[\s\S]*?(?=<script)/,''));
    s=remplacer(s,'<span class="pill" style="background:var(--red);color:#fff">${t}</span>','<span class="pill b-err">${t}</span>');
    s=remplacer(s,'<div class="chead"><h2>Units ${c.units} · ${c.gram.title} et ${c.voc.title}</h2><p>${c.src}</p></div>',TETE('${c.gram.title}','<p class="lead">Units ${c.units} · vocabulaire : ${c.voc.title}</p><p class="ref">${c.src}</p>','${c.gram.title.length > 30 ? " long" : ""}')+'<div class="wrap">');
    s=remplacer(s,/<div class="mast"><label><input type="checkbox" data-master="\$\{c\.id\}">[\s\S]*?<\/span><\/div><\/section>`;/,'<div class="k-pager"><label class="k-done"><input type="checkbox" data-master="${c.id}">J’ai maîtrisé ce chapitre<span class="score" data-chscore="${c.id}"></span></label>${i > 0 ? `<a class="k-prev" href="#${CH[i - 1].id}">Units ${CH[i - 1].units}</a>` : `<a class="k-prev" href="#accueil">Accueil</a>`}${i < CH.length - 1 ? `<a href="#${CH[i + 1].id}">Units ${CH[i + 1].units}</a>` : `<a href="#livres">The Firm et Destination B2</a>`}</div></div></section>`;');
    s=remplacer(s,/\$\("#route"\)\.innerHTML = CH\.map\([\s\S]*?<\/li>`;/,'$("#route").innerHTML = CH.map(c => `<li><a href="#${c.id}"><span class="n">${c.units}</span><b>${c.gram.title}</b><span class="etat nul" data-r="${c.id}">0 %</span><small>Vocabulaire : ${c.voc.title}</small></a></li>`).join("") +\n  `<li><a href="#livres"><span class="n"></span><b>The Firm et Destination B2</b><span class="etat nul" data-r="livres">0 %</span><small>Le livre de lecture résumé chapitre par chapitre, le QCM du livre et un examen blanc.</small></a></li>`;');
    s=remplacer(s,'r.textContent = p + "%"; r.style.setProperty("--p", p);','r.textContent = p + " %"; r.classList.toggle("nul", !p);');
    s=remplacer(s,'$$(":scope > .panel", v)','$$(".panel", v)');
    s=remplacer(s,'tabs.forEach(t => { t.setAttribute("role", "tab");','tabs.forEach(t => { const p = $(`.panel[data-panel="${t.dataset.tab}"]`, v); if (p) { p.id = v.id + "-" + t.dataset.tab; p.setAttribute("role", "tabpanel"); t.id = p.id + "-o"; p.setAttribute("aria-labelledby", t.id); t.setAttribute("aria-controls", p.id); }');
    // énoncés déjà numérotés dans la fiche : pas de second numéro
    s=remplacer(s,'function tpHTML(list) {','const chiffres = it => it.every(i => /^\\s*\\d+\\s*[.)]/.test(strip(i[0]))), lettres = it => it.every((i, k) => strip(i[0]).trim().startsWith(L[k] + " "));\nfunction tpHTML(list) {');
    s=remplacer(s,'`<ol>${x.items.map(i => `<li>${i[0]}</li>`).join("")}</ol>`','`<ol${chiffres(x.items) || lettres(x.items) ? \' class="libre"\' : ""}>${x.items.map(i => `<li>${i[0]}</li>`).join("")}</ol>`');
    s=remplacer(s,': `<ol>${x.items.map(i => `<li><span class="ans">',': `<ol${lettres(x.items) ? \' type="A"\' : ""}>${x.items.map(i => `<li><span class="ans">');
    // exemples anglais annoncés comme tels aux lecteurs d’écran
    s=remplacer(s,'<td><i>${r[1]}</i> ${say(r[1])}</td>','<td><i lang="en">${r[1]}</i> ${say(r[1])}</td>');s=remplacer(s,'<td><i>${r[2]}</i>${r[2]','<td><i lang="en">${r[2]}</i>${r[2]');
    s=s.replace(/<div style="margin:1[02]px 0">/g,'<div class="it">').replace(/<h4 style="margin-top:22px">/g,'<h4>');
    s=remplacer(s,'<li class="muted" style="padding:10px 4px">Aucun résultat.</li>','<li class="muted">Aucun résultat. Essaie un autre mot, en français ou en anglais.</li>');
    s=remplacer(s,'<p class="muted">Cliquer sur « Nouveau quiz ».</p>','<p class="muted">Lance un nouveau quiz pour tirer dix questions.</p>');
    return{main:m.ouvrante.replace(/ class="[^"]*"/,'')+main+'</main>',rail:`<div hidden>${puces}</div>`,pied:element(pied.tout,/<p>Synthèse basée/).tout,scripts:FINES(remplacer(s,'Chapter ${c[0]} · ${c[1]}','Chapter ${c[0]}\u00a0· ${c[1]}'))}
  }
};
