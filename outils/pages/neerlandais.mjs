import {FICHE,FICHE_NUIT} from '../style/recettes.mjs';
// [ancre, titre, description, exercices réellement présents]
const CH=[
  ['vocab','Vocabulaire','Tout le vocabulaire des Taalhandelingen et du Thema 1, traduit : en liste, en cartes à retourner ou en quiz.'],
  ['present','Le présent','Les pronoms sujets, la formation, l’inversion et l’orthographe. Un outil conjugue chaque verbe du cours.',6],
  ['phrase','Construire une phrase','Le verbe conjugué en deuxième position, les cas d’inversion, les mots interrogatifs.',5],
  ['nationalites','Pays, langues, nationalités','Quatre formes par pays : la langue, l’homme, la femme, l’adjectif. Le tableau complet, corrigé.'],
  ['orthographe','Syllabes, adjectif, de ou het','Les syllabes ouvertes et fermées, l’accord de l’adjectif, l’article et le genre des noms.',3],
  ['thema1','Le Thema 1 complété','Le cahier page par page, avec des modèles pour l’oral et les erreurs relevées dans les sources.',16],
];
export default {
  onglet:'Néerlandais, Thema 1',court:'Néerlandais',debut:'#accueil',vide:'6 parties',
  desc:'Synthèse interactive de néerlandais, bac 1 ingénieur de gestion (Nederlands op de Werkvloer, Thema 1) : vocabulaire en cartes, présent, construction de la phrase, nationalités, orthographe, exercices complétés.',
  plan:[{h:'#accueil',vue:'v-accueil',t:'Accueil',compte:0},...CH.map(([k,t])=>({h:'#'+k,vue:'v-'+k,t}))],
  alias:{bg:'var(--papier)',ink:'var(--encre)',mute:'var(--encre-2)',line:'var(--filet)',line2:'var(--filet-2)',soft:'var(--papier-2)',card:'var(--papier)',rule:'var(--filet)',red:'var(--rouge)',blue:'var(--bleu)',hl:'var(--laiton-pale)',warn:'var(--laiton-2)',okbg:'var(--ok-pale)',badbg:'var(--ko-pale)'},
  recettes:[
    ['encadre','.rule',{LABEL:'h4',TON:'var(--encre)'}],['serre','.two .rule',{LABEL:'h4'}],
    ['neutre','.model'],
    ['outil','.fc-grid'],
    ['segment',['.seg','.verbs']],['puce',['.seg button','.verbs button'],{ACTIF:'[aria-pressed=true]'}],
    ['option','.opt',{JUSTE:'.ok',FAUX:'.bad'}],
  ],
  css:`
:root{--orange:#b1540f;--orange-pale:#fbeede}[data-theme=nuit]{--orange:#f0a263;--orange-pale:#3a2611}
#v-accueil .registre{margin-top:.5rem}
.src{margin-left:.5rem;font-size:.875rem;font-weight:450;font-stretch:100%;letter-spacing:0;color:var(--encre-3);white-space:nowrap}
.note{font-size:.9375rem;color:var(--encre-2)}.warn{font-weight:600;color:var(--laiton-2)}.lead{margin-bottom:1rem}
i[lang=nl],.nl{font-style:italic}main mark{padding:.06em .03em;font-weight:inherit}
/* verbe en rouge, sujet en bleu : la convention du cours */
.v,.het{color:var(--rouge);font-weight:660;font-style:normal}.s,.de{color:var(--bleu);font-weight:660;font-style:normal}
.corr,.xtra{display:inline-block;margin:0 .15rem 0 .35rem;padding:.05rem .4rem;border:1px solid var(--filet-2);border-radius:4px;font-size:.8125rem;font-weight:600;line-height:1.4;white-space:nowrap;color:var(--encre-3)}.corr{border-color:currentColor;color:var(--laiton-2)}
.k-sb>.rules:first-child>.rule:first-child{border-top:0;padding-top:.35rem}.rule{line-height:1.55}.rule>*+*{margin-top:.6rem}.rule li+li{margin-top:.3rem}.rule .src{margin-left:0}
.two{display:grid;gap:1.75rem 2.75rem;align-items:start}.two>*{min-width:0}@container colonne (min-width:46rem){.two{grid-template-columns:minmax(0,1.1fr) minmax(0,1fr)}}
.two>div>h4+*{margin-top:.75rem}.two>div>*+h4{margin-top:2rem}
.tbl td.k{font-weight:620;white-space:nowrap}
.conj{font-size:1.0625rem}.conj td{padding:.55rem .5rem}.conj td:first-child{width:42%;padding-left:0;color:var(--encre-2);font-size:.9688rem}.conj td:last-child{font-size:1.3125rem;font-weight:640;font-stretch:106%;letter-spacing:-.01em}.conj tr.inv td:last-child{font-size:1.0625rem;letter-spacing:0}.conj .z{margin-left:.5rem;font-size:.8438rem;font-weight:450;font-stretch:100%;letter-spacing:0;color:var(--encre-3)}
.rule .conj td:last-child{font-size:1.125rem}
/* schéma de la phrase : cases alignées, une couleur par fonction */
.schema{border:1px solid var(--filet-2);border-radius:var(--r-l);padding:clamp(1rem,2.6vw,1.5rem);margin-bottom:.5rem}.schema .c-sec{padding-bottom:.85rem;font-size:1.25rem;font-weight:640;font-stretch:108%;letter-spacing:-.012em;color:var(--encre)}
.ex-row{display:grid;gap:.5rem 1.25rem;align-items:center;padding:.8rem 0;border-top:1px solid var(--filet)}.ex-row .lab{font-size:.9375rem;line-height:1.4;color:var(--encre-2)}@container colonne (min-width:40rem){.ex-row{grid-template-columns:12.5rem minmax(0,1fr)}}
#schema .ex-row:last-child{padding-bottom:0}
.strip{display:flex;flex-wrap:wrap;gap:4px}.chip{display:inline-flex;flex-direction:column;justify-content:center;padding:.35rem .75rem .45rem;border-radius:5px;background:var(--papier-3);font-size:1.0625rem;font-weight:620;line-height:1.3}.chip small{font-size:.8125rem;font-weight:500;line-height:1.35;color:var(--encre-2)}
.chip.v{background:var(--rouge);color:var(--papier);font-style:normal}.chip.v small{color:inherit}.chip.s{background:var(--bleu-pale);color:var(--bleu)}.chip.s small{color:inherit}.chip.p1{background:var(--papier);box-shadow:inset 0 0 0 1.5px var(--encre)}.chip.p0{background:none;box-shadow:inset 0 0 0 1px var(--filet-2);color:var(--encre-2)}
/* vocabulaire */
.vtools{display:grid;gap:.75rem 1.5rem;align-items:center;margin-bottom:.75rem}@container colonne (min-width:34rem){.vtools{grid-template-columns:minmax(0,1fr) auto}}
.chk{display:flex;align-items:center;gap:.65rem;min-height:2.75rem;font-size:.9688rem;font-weight:450;cursor:pointer}
.vtbl{table-layout:fixed;font-size:1rem}.vtbl td{overflow-wrap:anywhere}.vtbl td:first-child{width:50%;font-weight:600}.vtbl tr.grp th{padding:2rem 0 .55rem;border-bottom-color:var(--encre);font-size:1.0625rem;font-weight:640;font-stretch:104%}.vtbl .empty{padding:2.5rem 0;text-align:center;color:var(--encre-2)}
.hidefr td.fr{color:transparent;background:var(--papier-2);cursor:pointer;transition:color .14s ease,background-color .14s ease}.hidefr tr.show td.fr{color:inherit;background:none}@media(hover:hover) and (pointer:fine){.hidefr td.fr:hover{background:var(--papier-3)}}
/* poste d'entraînement : la fiche sur la laque, les réglages à côté */
.fc-grid{display:grid;gap:1.5rem 2rem;align-items:start;margin-top:.5rem}.fc-grid>*{min-width:0}@container colonne (min-width:44rem){.fc-grid{grid-template-columns:minmax(0,1.6fr) minmax(0,1fr)}}
.icard{${FICHE}position:relative;display:grid;align-content:start;min-height:15rem;padding:0 clamp(1.1rem,3vw,1.75rem) 1.5rem;border-radius:var(--r);background:var(--papier);color:var(--encre)}[data-theme=nuit] .icard{${FICHE_NUIT}}
#card{min-height:19rem;cursor:pointer;perspective:60rem;user-select:none;-webkit-user-select:none}#card :is(.front,.back){display:grid;align-content:start;height:100%}.icard:not(.flipped) .back,.icard.flipped .front{display:none!important}
.icard .c-sec{margin:0 0 1.5rem;padding:.85rem 0 .8rem;border-bottom:1px solid var(--filet-2);font-size:.9062rem;color:var(--encre-2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.c-word{font-size:clamp(1.75rem,1.4rem + 1.5vw,2.5rem);font-weight:640;font-stretch:112%;letter-spacing:-.02em;line-height:1.14;overflow-wrap:anywhere;text-wrap:balance}.c-word.sm{font-size:1.1875rem;font-stretch:104%;letter-spacing:0;line-height:1.35;color:var(--encre-2)}
.c-ans{margin-top:.6rem;font-size:clamp(1.5rem,1.25rem + 1.1vw,2.125rem);font-weight:640;font-stretch:110%;letter-spacing:-.018em;line-height:1.2;color:var(--bleu);overflow-wrap:anywhere;text-wrap:balance}.c-hint{align-self:end;margin-top:2rem;font-size:.9062rem;color:var(--encre-3)}.c-tag{justify-self:start;margin-top:1rem;font-size:.9062rem;font-weight:600;color:var(--ok)}
.fc-act{display:grid;grid-template-columns:auto minmax(0,1fr) minmax(0,1fr) auto;gap:.5rem;margin-top:.75rem}#quizbox{margin-top:0}
.fc-grid .btn:not(.pri,.blue){background:transparent;border-color:var(--filet-2);color:var(--encre)}.fc-grid .btn.ghost{border-color:transparent;color:var(--encre-2)}.fc-act .btn{padding-inline:.75rem}.fc-act .btn .ic{margin:0!important}
@media(hover:hover) and (pointer:fine){.fc-grid .btn:not(.pri,.blue):not([disabled]):hover{border-color:var(--encre);background:transparent}}
.fc-meta{display:flex;justify-content:space-between;gap:.75rem;margin-top:.75rem;font-size:.9062rem;color:var(--encre-2);font-variant-numeric:tabular-nums}@media(hover:none){.kbd{display:none}}
.panel{display:grid;gap:.6rem;align-content:start}.panel .lbl,.lbl{font-size:.9062rem;font-weight:600;color:var(--encre-2)}.panel>*+.lbl{margin-top:.75rem}.panel h4{font-size:1.0625rem}.panel .chk{font-size:.9375rem;line-height:1.35}
.meter{height:3px;border-radius:2px;background:var(--filet-2);overflow:hidden}.meter i{display:block;height:100%;width:0;background:var(--laiton)}.row{display:flex;flex-wrap:wrap;gap:.5rem}.icard .row{margin-top:1rem}
.stats{display:grid;gap:0;margin-top:.5rem;font-size:.9375rem;color:var(--encre-2)}.stats span{display:flex;justify-content:space-between;gap:1rem;padding:.45rem 0;border-top:1px solid var(--filet)}.stats b{color:var(--encre);font-variant-numeric:tabular-nums}
.drill-q{margin-bottom:1.1rem;font-size:clamp(1.375rem,1.2rem + .9vw,1.875rem);font-weight:640;font-stretch:108%;letter-spacing:-.015em;line-height:1.25;text-wrap:balance}.drill-q small{display:block;margin-top:.4rem;font-size:.9375rem;font-weight:450;font-stretch:100%;letter-spacing:0;line-height:1.45;color:var(--encre-2)}
.inl{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:.5rem}.opts{display:grid;gap:.5rem;margin-top:1.35rem}.q-score{margin:1rem 0 .75rem;font-size:clamp(3rem,2.4rem + 2.4vw,4.25rem);font-weight:640;font-stretch:118%;letter-spacing:-.03em;line-height:1;font-variant-numeric:tabular-nums}.icard .btn{justify-self:start}
.fb{min-height:1.62em;margin-top:.75rem;font-weight:600}.fb.ok{color:var(--ok)}.fb.bad{color:var(--ko)}.fb.near{color:var(--orange)}
.badges{display:grid;gap:0;margin-top:1.25rem}.badge{padding:.6rem 0;border-top:1px solid var(--filet);font-size:.9375rem;line-height:1.45;color:var(--encre-2)}
/* phrase à construire */
.answer{display:flex;flex-wrap:wrap;align-items:center;gap:.4rem;min-height:4rem;margin:0 0 1rem;padding:.5rem 0;border-bottom:2px solid var(--encre)}.answer:empty::before{content:"Touche les mots dans l’ordre";font-size:.9375rem;color:var(--encre-3)}.bank{display:flex;flex-wrap:wrap;gap:.4rem;min-height:2.75rem}
.tok{min-height:2.75rem;padding:.3rem .85rem;border:1px solid var(--filet-2);border-radius:var(--r-s);background:var(--papier);color:var(--encre);font:620 1.0625rem/1.2 var(--police);cursor:pointer;transition:transform .14s var(--sortie),border-color .14s ease}.tok:active{transform:scale(.97)}.answer .tok{border-color:transparent;background:var(--papier-3)}#sb-sol .strip{margin-top:.9rem}
@media(hover:hover) and (pointer:fine){.tok:hover{border-color:var(--encre)}}
/* de ou het */
.dh-word{margin:.75rem 0 1.75rem;font-size:clamp(2.125rem,1.6rem + 2.2vw,3.25rem);font-weight:640;font-stretch:115%;letter-spacing:-.028em;line-height:1.08;text-align:center;overflow-wrap:anywhere}
.dh-btns{display:grid;grid-template-columns:1fr 1fr;gap:.75rem}.dh-btns button{min-height:4.25rem;border:1.5px solid currentColor;border-radius:var(--r);background:var(--papier);font:640 1.75rem/1 var(--police);font-stretch:110%;cursor:pointer;transition:transform .14s var(--sortie),background-color .14s ease}.dh-btns button:active{transform:scale(.98)}.dh-btns .bde{color:var(--bleu)}.dh-btns .bhet{color:var(--rouge)}.dh-btns .pick-ok{background:var(--ok-pale);border-color:var(--ok)}.dh-btns .pick-bad{background:var(--ko-pale);border-color:var(--ko)}
@media(hover:hover) and (pointer:fine){.dh-btns .bde:hover{background:var(--bleu-pale)}.dh-btns .bhet:hover{background:var(--rouge-pale)}}
/* exercices à trous */
.ex{border-top:1px solid var(--filet-2);padding:1.25rem 0 2.25rem}.ex-h{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:.25rem 1rem;margin-bottom:.75rem}.ex-h .src{margin-left:0}.ex-note{margin-bottom:.75rem;font-size:.9375rem;color:var(--encre-2)}
ol.fill>li{max-width:none;margin:0!important;padding:.15rem 0;line-height:2.35}.ptext{line-height:2.45;max-width:none!important}.ex-b{display:flex;flex-wrap:wrap;align-items:center;gap:.5rem;margin-top:1.1rem}.ex-score{margin-left:.5rem;font-weight:620}
.ex-b .btn:not(.pri){background:transparent;border-color:var(--filet-2);color:var(--encre)}.ex-b .btn.ghost{border-color:transparent;color:var(--encre-2)}
main input.blank{width:auto;max-width:100%;min-height:2.125rem;margin:0 .2rem;padding:.15rem .45rem;border:0;border-bottom:2px solid var(--filet-2);border-radius:4px 4px 0 0;background:var(--papier-2);font-size:1rem;font-weight:560}main input.blank:focus-visible{border-color:var(--vert);outline:0;background:var(--vert-pale)}
main input.blank.ok{border-color:var(--ok);background:var(--ok-pale)}main input.blank.near{border-color:var(--orange);background:var(--orange-pale)}main input.blank.bad{border-color:var(--ko);background:var(--ko-pale)}main input.blank.shown{border-color:var(--bleu);background:var(--bleu-pale);color:var(--bleu);font-weight:620}
.matchlist{columns:2 16rem;column-gap:2.25rem;list-style:none;margin:0 0 1rem!important;padding:.75rem 0!important;border-block:1px solid var(--filet)}.matchlist li{break-inside:avoid}
details.mini>summary{display:inline-flex;align-items:center;min-height:2.25rem;color:var(--vert);font-size:.9375rem;font-weight:600;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:.2em;list-style:none;cursor:pointer}details.mini>summary::-webkit-details-marker{display:none}ol.fill details.mini{line-height:1.5}.ans{color:var(--bleu);font-weight:640}
/* le cahier : un exercice par ligne */
details.d{border-top:1px solid var(--filet-2)}details.d:last-of-type{border-bottom:1px solid var(--filet-2)}details.d>summary{display:flex;align-items:baseline;gap:.25rem 1rem;padding:1.05rem 0;font-size:1.0625rem;font-weight:620;font-stretch:103%;line-height:1.4;list-style:none;cursor:pointer;transition:color .14s ease}details.d>summary::-webkit-details-marker{display:none}details.d>summary .src{margin-left:auto}
details.d>summary::after{content:"";flex:none;align-self:center;width:1.05rem;height:1.05rem;background:var(--encre-3);-webkit-mask:var(--ic-bas) center/contain no-repeat;mask:var(--ic-bas) center/contain no-repeat;transition:transform .22s var(--sortie)}details.d[open]>summary::after{transform:rotate(180deg)}@media(hover:hover) and (pointer:fine){details.d>summary:hover{color:var(--vert)}}
details.d>div{padding:.25rem 0 2rem}details.d>div>*+*{margin-top:1rem}details.d>div>h4+*{margin-top:.5rem}
.model{line-height:1.6}.model p+p{margin-top:.6rem}.dlg p{display:grid;grid-template-columns:5.25rem minmax(0,1fr);gap:0 .75rem}.dlg p+p{margin-top:.35rem}.model :is(p,li){max-width:none}.errs li+li{margin-top:.6rem}
@media(prefers-reduced-motion:no-preference){.icard.flipped .back{animation:retourne .24s var(--sortie)}[data-clavier] .icard.flipped .back{animation:none}}
@keyframes retourne{from{transform:rotateX(-38deg);opacity:.25}}
@media(max-width:40rem){.vtbl td{padding:.6rem .5rem .6rem 0}.fc-act{grid-template-columns:auto minmax(0,1fr) minmax(0,1fr) auto}.fc-act .btn{padding-inline:.55rem}}
#nat-table{font-size:.9062rem}@media(min-width:40.01rem){#nat-table :is(th,td){padding-inline:.4rem}#nat-table :is(th,td):first-child{padding-left:0}#nat-table .k{white-space:normal}#nat-table td:last-child{min-width:10rem}}
@media print{.fc-grid,.ex-b{display:none}}`,
  html({h,element,remplacer,tetes,scene}){
    h=h.replace(/Touchez/g,'Touche').replace(/touchez/g,'touche');
    const nav=element(h,/<nav[^>]*class="topbar"/),chips=element(nav.tout,/<div[^>]*id="k-chips"/).tout,m=element(h,/<main/),bas=element(h,/<footer class="foot"/),pied=element(h,/<footer class="k-foot"/);
    let main=m.tout.replace(bas.tout,'');const intro=element(main,/<div class="k-intro"/);main=main.slice(0,intro.debut)+main.slice(intro.fin);
    main=tetes(main,'neerlandais');
    const accueil=`<section class="view" id="v-accueil"><div class="k-intro tete accueil">${scene('neerlandais')}<div class="k-wrap">${element(intro.dedans,/<div class="k-wrap"/).dedans.replace('<h1>','<h1 lang="nl">')}</div></div><div class="k-wrap corps"><ol class="registre nu">${CH.map(([k,t,d,x])=>`<li data-ch="${k}"><a href="#${k}"><b>${t}</b><span class="etat"></span><small>${d}${x?` ${x} exercices.`:''}</small></a></li>`).join('')}</ol></div></section>`;
    main=main.replace(/(<main[^>]*>)/,'$1'+accueil).replace(/(<section[^>]*id="v-vocab"[^>]*?)>/,(x,a)=>/ hidden/.test(a)?x:a+' hidden="">');
    // mises en place écrites à la main dans l'ancienne page
    main=main.replace(/ style="(?:margin(?:-top)?:[^";]*|min-height:0(?:;padding-bottom:12px)?|font-size:1[56]px|grid-template-columns:minmax\(0,1fr\))"/g,'');
    main=remplacer(main,'<div class="icard plain k-top">','<div class="schema k-top">');
    main=main.replace(/(id="fc-prev"[^>]*>)\s*←\s*/,'$1<i class="ic" style="--i:var(--ic-gauche)"></i>').replace(/(id="fc-next"[^>]*>)\s*→\s*/,'$1<i class="ic" style="--i:var(--ic-droite)"></i>');
    // l'onglet annonçait « 1 exercice » pour une série entière
    for(const [k,,,x] of CH)if(x&&x!==16){main=remplacer(main,new RegExp(`(<button[^>]*aria-controls="${k}-kex"[^>]*>Exercices\\s*<span[^>]*>)1(</span>)`),'$1'+x+'$2');const e=element(main,new RegExp(`<div[^>]*id="${k}-kex"`));main=main.slice(0,e.debut)+remplacer(e.tout,"1 exercice · essaie d'abord, puis ouvre la solution",x+" exercices · essaie d'abord, puis demande le corrigé")+main.slice(e.fin)}
    main=main.split(/(<[^>]+>)/).map((x,i)=>i%2?x:x.replace(/(^|[\s(«])-(t|d|en|e|s|n|er|dt)(?![\w-])/g,'$1<span class="k-nw">-$2</span>')).join('');
    main=remplacer(main,/(<div class="k-pager">)<span><\/span>/,'$1<a class="k-prev" href="#accueil">Accueil</a>');
    let scripts=h.slice(pied.fin).replace(/^[\s\S]*?(?=<script)/,'');
    scripts=remplacer(scripts,'const VIEWS = ["vocab"','const VIEWS = ["accueil","vocab"');scripts=remplacer(scripts,'h = "vocab";','h = "accueil";');
    const etat=`<script>(()=>{const maj=()=>document.querySelectorAll('#v-accueil [data-ch]').forEach(l=>{const c=document.querySelector('[data-k-done="'+l.dataset.ch+'"]');l.querySelector('.etat').textContent=c&&c.checked?'maîtrisé':''});addEventListener('hashchange',maj);maj()})()</script>`;
    return{main,rail:`<div hidden>${chips}</div>`,pied:element(bas.tout,/<p/).tout+element(pied.tout,/<p>Synthèse basée/).tout,scripts:scripts+etat}
  }
};
