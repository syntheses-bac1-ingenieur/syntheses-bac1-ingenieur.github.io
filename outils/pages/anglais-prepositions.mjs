// titres courts pour le plan ; les numéros servent au texte (« → sections 6 à 8 »)
const PARTIES={methode:'La méthode en trois questions',fiches:'Un tableau par préposition',temps:'Le temps : at, on, in',lieu:'Le lieu : in, at, on',duree:'For, since, during',adj:'Adjectif + préposition',verbes:'Verbe + préposition',expr:'Nom + préposition',mots:'Of, off, about, with, from',ing:'Préposition + -ing',pieges:'Pièges d’examen',exos:'Exercices',qcm:'QCM',form:'Formulaire'};
export default {
  onglet:'Prépositions anglaises',court:'Prépositions',debut:'#main',vide:'14 parties, un QCM',
  desc:'Synthèse interactive des prépositions anglaises (Units 3 à 6 de Destination B2) : temps, lieu, durée, adjectifs et verbes avec leur préposition, un tableau par préposition, exercices corrigés, QCM et formulaire.',
  liens:[['/cours/anglais/','livre','Anglais B2, Units 1 à 28'],['/videos/#anglais','video','Les vidéos d’anglais']],
  mode:'defile',plan:Object.entries(PARTIES).map(([k,t],i)=>({h:'#'+k,vue:k,n:i+1,t})),
  alias:{ln:'var(--filet)',mu:'var(--encre-2)'},
  recettes:[
    ['encadre','.box',{LABEL:'b:first-child',TON:'var(--vert)'}],['cle','.key'],['piege','.pit',{LABEL:'b.t'}],
    ['solution','details.sol',{CORPS:'div'}],
    ['question','.qq',{ENONCE:'p.s'}],['option','.op button',{JUSTE:'.ok',FAUX:'.ko'}],['retour','.fb'],
    ['puce','.index a',{ACTIF:'.on'}],
  ],
  css:`
.corps{container:colonne/inline-size}.corps :is(p,li){max-width:var(--mesure)}.corps :is(ul,ol){padding-left:1.25rem}.corps li+li{margin-top:.55rem}.corps li::marker{color:var(--encre-3)}
html{scroll-padding-top:calc(var(--barre) + 1rem)}.partie+.partie{margin-top:4.5rem;padding-top:2.25rem;border-top:1px solid var(--encre)}
.partie>h2{display:flex;gap:1rem;align-items:baseline;font-size:clamp(1.625rem,1.35rem + 1vw,2.125rem);font-stretch:113%;letter-spacing:-.022em}.partie>h2 .n{flex:none;min-width:1.5rem;font-size:1.125rem;font-weight:500;font-stretch:100%;letter-spacing:0;color:var(--encre-3);font-variant-numeric:tabular-nums}
.partie>*+*{margin-top:1.15rem}.partie>h2+*{margin-top:1.1rem}.partie>*+h3{margin-top:2.5rem}.partie>h3+*{margin-top:.75rem}
.en{font-weight:620}.fr{color:var(--encre-2);font-size:.9688rem}td.en{font-weight:450}td .en{font-weight:560}td .fr{display:block;margin-top:.15rem;font-size:.9062rem}mark{background:var(--vert-pale);color:var(--vert-2);font-weight:640}
/* méthode : trois questions dans l’ordre */
.steps{counter-reset:s;list-style:none;padding:0!important;border-top:1px solid var(--filet-2)}.steps li{counter-increment:s;display:grid;grid-template-columns:2.5rem minmax(0,1fr);max-width:none;margin:0!important;padding:1.1rem 0;border-bottom:1px solid var(--filet)}.steps li::before{content:counter(s);font-size:1.5rem;font-weight:640;font-stretch:112%;line-height:1.2;color:var(--vert)}.steps .q{max-width:var(--mesure)}
.box>b:not(:first-child){font-weight:660}
/* un tableau par préposition */
.index{display:flex;flex-wrap:wrap;gap:.4rem}.index a{text-decoration:none}
.pt{display:flex;flex-wrap:wrap;align-items:baseline;gap:.1rem .9rem}.pt b{font-size:clamp(2rem,1.6rem + 1.4vw,2.75rem);font-weight:660;font-stretch:122%;letter-spacing:-.03em;line-height:1}.pt span{font-size:1.0625rem;font-weight:500;font-stretch:100%;letter-spacing:0;color:var(--encre-2)}
#ftabs>*+.pt{margin-top:3.25rem}#ftabs>.pt+*{margin-top:.9rem}.index+.pt{margin-top:2.25rem!important}
@media(min-width:40.01rem){.ft{table-layout:fixed}.ft :is(td,th):nth-child(1){width:21%}.ft :is(td,th):nth-child(2){width:25%}.ft :is(td,th):nth-child(4){width:29%}}.ft td:first-child{font-weight:620}
/* exercices : une phrase par ligne */
#exList{border-top:1px solid var(--filet-2)}.ex{display:grid;grid-template-columns:2.25rem minmax(0,1fr);gap:.1rem .25rem;align-items:baseline;padding:.85rem 0;border-bottom:1px solid var(--filet)}.ex .o{color:var(--encre-3);font-size:.9375rem;font-variant-numeric:tabular-nums}.ex .en{font-weight:560;line-height:1.45}.ex .sol{grid-column:2}.ex .sol>summary{min-height:2.5rem;padding:.2rem 0;border:0;background:none!important;color:var(--vert);font-size:.9375rem}@container colonne (min-width:40rem){.ex{grid-template-columns:2.25rem minmax(0,1fr) auto}.ex .sol{display:contents}.ex .sol>summary{grid-column:3;grid-row:1}.ex .sol>div{grid-column:2/-1;margin-bottom:.35rem}}
.sol .fr{display:block;margin-top:.3rem}
.op{display:grid;gap:.5rem}@container colonne (min-width:40rem){.op{grid-template-columns:repeat(auto-fit,minmax(9rem,1fr))}}.fb:empty{display:none}.fb ul{margin-top:.5rem}.fb li+li{margin-top:.2rem!important}
.row{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:.75rem 1.25rem}.sc{font-size:1.125rem;font-weight:640;font-variant-numeric:tabular-nums}#quiz{margin-top:1.25rem}
#form td:first-child{width:11.5rem;font-weight:640}#form td{padding-block:.7rem}
.fin{margin-top:4.5rem}.k-done #best{margin-left:auto;font-size:.9375rem;font-weight:600;color:var(--laiton-2)}
@media(max-width:40rem){#form :is(tbody,tr,td){display:block;width:auto}#form tr{padding:.75rem 0;border-bottom:1px solid var(--filet)}#form td{padding:0;border:0}#form td+td{margin-top:.15rem}}
@media print{.index,.op,#qcm{display:none}}`,
  html({h,element,remplacer,scene}){
    const hd=element(h,/<header/),nav=element(h,/<nav class="toc"/),pied=element(h,/<footer/);
    let corps=h.slice(nav.fin,pied.debut).replace(/ style="margin(?:-top|-bottom)?:[^"]*"/g,'');
    // la case « maîtrisé » devient la fin de page
    const fin=element(corps,/<div class="row" style="justify-content/);corps=corps.slice(0,fin.debut);
    corps=corps.replace(/<table>(?=<thead)/g,'<table class="stack">').replace(/→ (sections? \d)/g,'Voir les $1').replace(/Voir les (section \d)/g,'Voir la $1');
    corps=remplacer(corps,/<ol class="steps">([\s\S]*?)<\/ol>/,(m,x)=>`<ol class="steps">${x.replace(/<li>([\s\S]*?)<\/li>/g,'<li><span class="q">$1</span></li>')}</ol>`);
    corps=remplacer(corps,'<p>Complète avec la bonne préposition (ou « rien »), puis ouvre la solution.</p>','<p>34 phrases d’entraînement. Complète avec la bonne préposition (ou « rien »), puis ouvre la solution.</p>');
    corps=remplacer(corps,'Sur téléphone, chaque ligne s\'affiche comme une petite fiche.','Choisis une préposition pour y aller directement.');
    const P=corps.split(/(?=<h2 id=")/).slice(1);if(P.length!==14)throw new Error('parties '+P.length);
    const sections=P.map(p=>{const m=/^<h2 id="(\w+)">([\s\S]*)$/.exec(p);if(!PARTIES[m[1]])throw new Error(m[1]);return `<section class="partie" id="${m[1]}"><h2>${m[2].trim()}</section>`}).join('\n');
    const titre=/<h1>([\s\S]*?)<\/h1>/.exec(hd.tout)[1],chapeau=element(hd.tout,/<p class="lead"/).dedans,surtitre=element(hd.tout,/<span class="ey"/).dedans;
    const main=`<main id="main"><div class="k-intro tete accueil">${scene('anglais-prepositions')}<div class="k-wrap"><h1>${titre}</h1><p class="k-lead">${chapeau}</p><span class="k-eyebrow">${surtitre}</span></div></div><div class="wrap corps">${sections}<div class="k-pager fin"><label class="k-done"><input type="checkbox" id="mast">J’ai maîtrisé ce chapitre<span id="best"></span></label><a class="k-prev" href="/cours/anglais/">Anglais B2</a><a href="/cours/anglais/#temps">Temps et conjugaison</a></div></div></main>`;
    let s=h.slice(pied.fin).replace(/^[\s\S]*?(?=<script)/,'');
    s=remplacer(s,"document.getElementById('ftabs').innerHTML=FT.map(([p,sub,rows])=>`<h3 class=\"pt\"><b>${esc(p.toUpperCase())}</b>","document.getElementById('ftabs').innerHTML='<nav class=\"index\" aria-label=\"Prépositions\">'+FT.map(([p])=>`<a href=\"#p-${p}\">${p}</a>`).join('')+'</nav>'+FT.map(([p,sub,rows])=>`<h3 class=\"pt\" id=\"p-${p}\"><b lang=\"en\">${esc(p)}</b>");
    s=remplacer(s,'<table class="ft">','<table class="ft stack">');
    s=remplacer(s,'<span class="o">Entraînement ${i+1}</span>','<span class="o">${i+1}</span>');
    s=remplacer(s,'<summary>Voir la solution</summary>','<summary>Solution</summary>');
    s=remplacer(s,' style="font-weight:400"',' lang="en"');
    s=remplacer(s,"(ans===20?' — terminé':'')","(ans===20?', série terminée':'')");
    s=remplacer(s,"b?'Meilleur score au QCM : '+b+' / 20':''","b?'QCM : '+b+' / 20':''");
    s+=`<script>window.S_COMPTE=()=>({f:document.getElementById('mast').checked?1:0,t:1,texte:'Chapitre maîtrisé'});window.S_FAIT=()=>false</script>`;
    const note=element(pied.tout,/<p>Basée sur les expressions/).tout.replace('Basée','Synthèse basée');
    return{main,pied:note,scripts:s}
  }
};
