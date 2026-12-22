// Les quatre chapitres sont dans un tableau JSON que la page met en forme elle-même : on adapte ses gabarits et on ajoute un accueil.
const T=['Préliminaires','Matrices et systèmes linéaires','Fonctions de plusieurs variables','Notion de dérivation'];
const MATHS=`
.fr{display:inline-flex;flex-direction:column;vertical-align:middle;margin:0 .15em;font-size:.92em;line-height:1.3;text-align:center}
.fr>span{padding:0 .25em}.fr>span:first-child{border-bottom:1px solid currentColor}
.sy,.sys{display:inline-flex;flex-direction:column;vertical-align:middle;margin:.3em .25em;padding:.1em 0 .1em .7em;border-left:1.5px solid currentColor;border-radius:.7em 0 0 .7em;line-height:1.5}`;
export {MATHS};
export default {
  onglet:'Mathématiques 1',court:'Mathématiques 1',debut:'#accueil',vide:'4 chapitres',
  desc:'Synthèse interactive de mathématiques 1, bac 1 ingénieur de gestion : logarithmes, systèmes, matrices, déterminants, fonctions, dérivées. 109 exercices officiels corrigés, QCM, outils de calcul et formulaires.',
  plan:[{h:'#accueil',t:'Accueil',compte:0,bouton:'#chips [data-ch=\'-1\']'},...T.map((t,i)=>({h:'#ch'+(i+1),n:i+1,t,bouton:`#chips [data-ch='${i}']`}))],
  liens:[['/cours/mathematiques-exercices/','exercice','Syllabus d’exercices']],
  alias:{'k-ok':'var(--ok)','k-bad':'var(--ko)','k-acc':'var(--vert)','k-acc-ink':'var(--vert-2)','k-mute':'var(--encre-2)','k-line':'var(--filet)','k-ink':'var(--encre)'},
  recettes:[
    ['encadre',['.bx.def','.bx.mt'],{LABEL:'b:first-child',TON:'var(--encre)'}],
    ['encadre','.bx.eg',{LABEL:'b:first-child',TON:'var(--vert)'}],
    ['encadre','.bx.cp',{LABEL:'b:first-child',TON:'var(--violet)'}],
    ['encadre','.bx.er',{LABEL:'b:first-child',TON:'var(--laiton-2)'}],
    ['exercice','.ex'],['solbouton','.solbtn',{CORPS:'.sol'}],
    ['question','.qc',{ENONCE:'.qq'}],['option','.qc label',{JUSTE:'.g',FAUX:'.b'}],
    ['outil','.tool'],['resultat','.out'],
    ['segment','.filt'],['puce','.filt button',{ACTIF:'.on'}],
  ],
  css:MATHS+`
.mx{display:inline-grid;grid-template-columns:repeat(var(--c),auto);gap:.1em .8em;vertical-align:middle;margin:.25em .2em;padding:.15em .6em;border-inline:1.5px solid currentColor;border-radius:.75em;font-size:.95em;line-height:1.4;text-align:center;font-variant-numeric:tabular-nums}
.tete .k-small{order:4;margin-top:.15rem;color:var(--sur-laque-2)}.tete .k-small b{color:#d8b36a;font-weight:620}
#m-accueil .k-wrap+.k-wrap{padding-top:3rem}#m-accueil h2{margin-bottom:.75rem;font-size:1.5rem;line-height:1.25}
.sec .k-n{width:4.4rem}
.bx :is(ul,ol){padding-left:1.15rem}
.pg{list-style:none;padding:0!important;counter-reset:p;border-top:1px solid var(--encre)}.pg li{counter-increment:p;display:grid;grid-template-columns:2rem minmax(0,1fr);gap:.5rem;max-width:none!important;margin:0!important;padding:.85rem 0;border-bottom:1px solid var(--filet)}.pg li::before{content:counter(p);color:var(--encre-3);font-variant-numeric:tabular-nums}.pg li>span{max-width:var(--mesure)}
.k-panel>h3{margin:1.75rem 0 1rem;font-size:1.5rem}.k-panel>.k-small{margin:1.75rem 0 1.1rem;max-width:var(--mesure)}
.filt{margin:0 0 1.75rem}
.ex h4{display:flex;flex-wrap:wrap;justify-content:space-between;gap:.2rem 1.25rem;align-items:baseline;margin-bottom:.6rem}.ex h4>span:first-child{flex:1 1 20rem}
.tag{font-size:.875rem;font-weight:500;font-stretch:100%;letter-spacing:0;color:var(--encre-3)}.tag.Interro{color:var(--ko);font-weight:600}
.ex>div{max-width:var(--mesure);overflow-x:auto;overflow-y:hidden}.ex .solbtn{margin-top:1rem}.ex .sol{max-width:none}.sol>*+*{margin-top:.7rem}.sol p{max-width:none!important}
.qc{display:grid;gap:.5rem;max-width:46rem}.qc .qq{margin-bottom:.45rem}.qc label{align-items:flex-start;font-weight:450!important}.qc label input{margin-top:.1rem}.qc label>span{min-width:0}
.ex2{display:block;margin-top:.2rem;font-size:.9375rem;font-weight:400;line-height:1.5;color:var(--encre-2)}
.actes{display:flex;flex-wrap:wrap;gap:.6rem;margin-top:1.5rem}.qscore{margin-top:1.1rem;font-size:1.25rem;font-weight:640;font-stretch:108%;font-variant-numeric:tabular-nums}
.tool{display:grid;gap:1.1rem}.tool+.tool{margin-top:1.25rem}.tool h4{font-size:1.375rem;font-stretch:112%;font-weight:640;letter-spacing:-.015em}.tool h4+p{margin-top:-.6rem}
.tool .row{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,8rem),1fr));gap:1rem 1.25rem}.tool label{display:grid;gap:.4rem;font-size:.9062rem;font-weight:600;color:var(--encre-2)}.tool label>:is(sub,sup){justify-self:start}
.tool .btn{justify-self:start;margin-right:.6rem}.tool .lot{display:flex;flex-wrap:wrap;gap:.6rem}.tool .lot .btn{margin:0}
.tool .out{margin:0;padding-top:1rem;font-size:1.0625rem;line-height:1.75;overflow-x:auto}.tool .out:empty{display:none}.tool .out b{color:var(--laiton);font-weight:640}
.tool textarea{min-height:7rem}
.fm td:first-child{width:34%;color:var(--encre-2)}.fm td:last-child{font-size:1rem}
@media(max-width:40rem){.sec .k-n{width:3.4rem;font-size:.875rem}.fm :is(tr,td){display:block}.fm tr:has(th){display:none}.fm td{border:0;padding:0;width:auto!important}.fm td:first-child{padding-top:.7rem;font-size:.875rem;font-weight:600}.fm td:last-child{padding:.1rem 0 .75rem;border-bottom:1px solid var(--filet)}}`,
  html({h,element,remplacer,scene}){
    const m=element(h,/<main/),intro=element(m.tout,/<div class="k-intro"/);
    const i=h.indexOf('const CH=')+9,f=h.indexOf(';const $=',i),CH=JSON.parse(h.slice(i,f));
    const liste=CH.map((c,k)=>`<li data-ch="${c.id}"><a href="#ch${k+1}"><span class="n">${c.n}</span><b>${c.title}</b><span class="etat"></span><small>${c.lead} ${c.E.length} exercices corrigés, ${c.Q.length} questions.</small></a></li>`).join('');
    const main=`<main id="main"><div id="m-accueil"><div class="k-intro tete accueil">${scene('mathematiques')}<div class="k-wrap">${intro.dedans.replace("Mathématiques 1","Mathématiques\u00a01")}</div></div>
<div class="k-wrap"><h2>Quatre chapitres</h2><ol class="registre">${liste}</ol></div>
<div class="k-wrap"><h2>Pour s’entraîner davantage</h2><ul class="registre"><li><a href="/cours/mathematiques-exercices/"><span class="n"></span><b>Syllabus d’exercices progressif</b><small>36 étapes et 242 exercices corrigés pas à pas, une seule compétence nouvelle à chaque étape.</small></a></li></ul></div></div>
<div id="m-chap" hidden><div class="k-chead tete">${scene('mathematiques')}<div class="k-wrap" id="m-titre"></div></div><div class="k-wrap" id="m-corps"></div></div></main>`;
    let s=h.slice(h.indexOf('<script',m.fin));
    // 1. navigation : l'adresse porte le chapitre, le bouton « précédent » du navigateur fonctionne
    s=remplacer(s,"let cur=S.get('ch',0);","const lieu=()=>{const m=/^#ch(\\d)$/.exec(location.hash);return m&&CH[m[1]-1]?m[1]-1:location.hash=='#accueil'?-1:null};let cur=lieu()??S.get('ch',-1);\naddEventListener('hashchange',()=>{const k=lieu();if(k!=null&&k!==cur){cur=k;render()}});\nwindow.S_FAIT=(v,li)=>{const k=li.dataset.rang-1;return k>=0&&S.get('ok'+CH[k].id,false)};");
    s=remplacer(s,"function chips(){$('#chips').innerHTML=CH.map(","function chips(){document.querySelectorAll('#m-accueil [data-ch]').forEach(l=>{const c=CH.find(x=>x.id==l.dataset.ch),q=S.get('q'+c.id,null);l.querySelector('.etat').textContent=S.get('ok'+c.id,false)?'maîtrisé':q==null?'':'QCM '+q+' / '+c.Q.length});$('#chips').innerHTML=`<button type=\"button\" class=\"${cur<0?'on':''}\" data-ch=\"-1\">Accueil</button>`+CH.map(");
    s=remplacer(s,"function render(){const c=CH[cur];S.set('ch',cur);chips();","function titre(c){const best=S.get('q'+c.id,null);$('#m-titre').innerHTML=`<span class=\"k-eyebrow\">Chapitre ${c.n} · ${c.E.length} exercices corrigés</span><h2>${c.title}</h2><p class=\"k-lead\">${c.lead}</p>\n<p class=\"k-small k-mute\">Score QCM : <b>${best==null?'pas encore fait':best+' / '+c.Q.length}</b></p>`}\nfunction render(){chips();$('#m-accueil').hidden=cur>=0;$('#m-chap').hidden=cur<0;if(cur<0){$('#m-corps').innerHTML='';window.scrollTo(0,0);return}const c=CH[cur];S.set('ch',cur);titre(c);");
    s=remplacer(s,"['ex','Exercices'],['qcm','QCM']","['ex','Exercices <span>'+c.E.length+'</span>'],['qcm','QCM <span>'+c.Q.length+'</span>']");
    s=remplacer(s,/const best=S\.get\('q'\+c\.id,null\);\nlet h=`<div class="k-chead">[\s\S]*?<\/div>\n<div class="k-tabs"/,'let h=`<div class="k-tabs"');
    // 2. sections : numéro dans la marge, panneaux du système commun
    s=remplacer(s,/<section data-p="/g,'<section class="k-panel" data-p="');
    s=remplacer(s,'<summary>${t[0]}</summary><div class="sbody">${t[1]}</div>','<summary>${t[0].replace(/^([IV]+[.\\d]*(?:-[IV]+[.\\d]*)?)\\s+(.*)$/s,\'<span class="k-n">$1</span><h3>$2</h3>\')}</summary><div class="sbody k-sb">${t[1]}</div>');
    s=remplacer(s,'<li>${p}</li>','<li><span>${p}</span></li>');
    s=remplacer(s,'<h4><span class="tag ${e.o}">${e.o}</span>${e.t}</h4>','<h4 aria-level="3"><span>${e.t}</span><span class="tag ${e.o}">${e.o}</span></h4>');
    s=remplacer(s,/href="https:\/\/claude\.ai\/artifact\/JUNnpUr7eg2ecxnJmmVxrB" target="_blank" rel="noopener"/,'href="/cours/mathematiques-exercices/"');
    s=remplacer(s,'<button class="qbtn" id="qgo">Corriger</button> <button class="qbtn" id="qre">Recommencer</button><div class="qscore" id="qsc"></div>','<div class="actes"><button type="button" class="btn" id="qgo">Corriger</button><button type="button" class="btn ghost" id="qre">Recommencer</button></div><div class="qscore" id="qsc" role="status"></div>');
    s=remplacer(s,"if(b==null||s>b)S.set('q'+c.id,s);return","if(b==null||s>b){S.set('q'+c.id,s);titre(c)}return");
    s=remplacer(s,/h\+=`<label class="master">([\s\S]*?) J'ai maîtrisé ce chapitre<\/label>`;/,(x,a)=>"h+=`<div class=\"k-pager\"><label class=\"k-done\">"+a+" J'ai maîtrisé ce chapitre</label><a class=\"k-prev\" href=\"#${cur?'ch'+cur:'accueil'}\">${cur?CH[cur-1].title:'Accueil'}</a>${CH[cur+1]?`<a href=\"#ch${cur+2}\">${CH[cur+1].title}</a>`:'<a href=\"/cours/mathematiques-exercices/\">Syllabus d’exercices</a>'}</div>`;");
    s=remplacer(s,"$('#main').innerHTML=h;","$('#m-corps').innerHTML=h;window.S_SCENE?.armer?.();");
    s=remplacer(s,"if(t.dataset.ch!=null){cur=+t.dataset.ch;render();return}","if(t.dataset.ch!=null){const k=+t.dataset.ch;location.hash=k<0?'accueil':'ch'+(k+1);return}");
    // 3. outils : un bouton principal, ou un lot d'actions équivalentes
    s=s.replace(/((?:<button data-run=\\"[^"\\]+\\">[^<]*<\/button>\s*(?:\\n)?){2,})/g,x=>'<div class=\\"lot\\">'+x.replace(/<button /g,'<button type=\\"button\\" class=\\"btn ghost\\" ')+'</div>').replace(/<button data-run=/g,'<button type=\\"button\\" class=\\"btn\\" data-run=');
    s=s.replace(/⚠ /g,'');
    return{main,rail:'<div hidden><nav id="chips" class="k-chips" aria-hidden="true"></nav></div>',pied:'<p>Synthèse basée uniquement sur les slides, le syllabus, les TP et la correction d’interrogation du cours. Aucune recherche en ligne.</p>',scripts:s}
  }
};
