/* Néerlandais, Thema 1 : contenu rédigé à partir de la seule synthèse « Nederlands Thema 1 » (syllabus « Nederlands op de werkvloer » et document Taalhandelingen) ; les phrases d'exercice sont originales */
{
const{rnd,ri,pk,sh,Q,M,K,O,T,R,X,U}=L;
/* tableaux de données : une ligne par entrée, colonnes séparées par | ; « * » marque le trou ; « a / b » sépare deux réponses ; {je/jij} vaut les deux mots */
const li=t=>t.trim().split('\n').map(x=>x.trim().split('|'));
const nl=s=>`<i>${s}</i>`,B='______',maj=s=>s.replace(/^((?:<[^>]*>|'[st] )*)([a-zà-ÿ])/,(m,a,b)=>a+b.toUpperCase());
const ex=s=>{const m=/\{(.+?)\}/.exec(s);return m?m[1].split('/').flatMap(v=>ex(s.replace(m[0],v))):[s]},va=a=>a.split(' / ').flatMap(ex);
const plein=(p,r)=>nl(p.replace('*',`<b>${va(r)[0]}</b>`)),creux=p=>`<p>${nl(p.replace('*',B))}</p>`;
const tab=(h,r)=>`<table>${h?`<tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr>`:''}${r.map(l=>`<tr>${l.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
/* réponse écrite : un tréma ou un accent oublié est signalé, pas ignoré */
const Tn=(q,a,s,x={})=>{const v=va(a),nu=v.map(y=>[y,y.normalize('NFD').replace(/[\u0300-\u036f]/g,'')]).filter(([y,z])=>y!==z);return T(q,v.join('|'),s,{...x,err:[...nu.map(([y,z])=>[z,`Il manque un tréma ou un accent : <b>${y}</b>.`]),...(x.err||[])]})};
const aussi=a=>{const v=a.split(' / ').slice(1).map(y=>ex(y)[0]);return v.length?`<br>Aussi accepté : ${v.join(', ')}.`:''};
/* tr : phrase à trou | réponse | pourquoi | indice */
const tr=(c,t)=>{const l=li(t);return X(()=>{const[p,a,s,h]=pk(l);return Tn(c+creux(p),a,`${plein(p,a)}<br>${s}${aussi(a)}`,h?{h:[h]}:{})})};
/* td : phrase française | traduction | pourquoi | indice */
const td=(t,c='Écris en néerlandais.')=>{const l=li(t);return X(()=>{const[p,a,s,h]=pk(l);return Tn(`${c}<p>« ${p} »</p>`,a,`${s}${aussi(a)}`,h?{h:[h]}:{})})};
/* qt : phrase à trou | bonne :: pourquoi | mauvaise :: pourquoi … ; qs : la même chose sans trou */
const qt=(c,t)=>{const l=li(t);return X(()=>{const[p,...o]=pk(l);return Q(c+creux(p),...o)})};
const qs=t=>{const l=li(t);return X(()=>{const[p,...o]=pk(l);return Q(p,...o)})};
/* ju : +phrase juste | pourquoi, ou -phrase fausse | correction ; cinq phrases tirées, au moins une juste et une fausse */
const ju=(t,c='Coche les phrases correctes.')=>{const l=li(t);return X(()=>{let x;do x=sh(l).slice(0,5);while(x.every(y=>y[0][0]==='+')||x.every(y=>y[0][0]==='-'));return M(c,...x.map(([p,w])=>`${p[0]}${nl(p.slice(1))} :: ${w}`))})};
/* kl : numéro de catégorie | élément | pourquoi ; n éléments tirés, au moins deux catégories */
const kl=(c,cats,t,n=5)=>{const l=li(t);return X(()=>{let x;do x=sh(l).slice(0,n);while(new Set(x.map(y=>y[0])).size<2);return K(c,cats,...x.map(([k,i,w])=>`${k} ${i} :: ${w}`))})};
/* mo : phrase française | consigne | mots dans l'ordre, _ relie un groupe | pourquoi ; l'ordre doit être unique */
const mo=t=>{const l=li(t);return X(()=>{const[p,c,m,w]=pk(l),o=m.split(' ').map(x=>x.replaceAll('_',' '));return O(`Construis la phrase${c?`, ${c}`:''}.<p>« ${p} »</p>`,o,`${nl(`<b>${maj(o.join(' ')).replace(/^(Ja|Nee|Inderdaad) /,'$1, ')}${/\?$/.test(p)?'?':'.'}</b>`)}<br>${w}`)})};
/* vb, vocabulaire : mot=sens séparés par | ; une ligne par famille d'au moins quatre mots ; + marque un mot à savoir écrire */
const vb=(t,intro='')=>{const g=li(t).map(l=>l.map(x=>{const[n,f]=x.split('=');return[n.replace(/^\+/,''),f,n[0]==='+']})),a=g.flat(),e=a.filter(x=>x[2]);
 return{c:intro+tab(['Néerlandais','Français'],a.map(([n,f])=>[`<b>${n}</b>`,f])),
 lire:X(()=>{const x=sh(pk(g)).slice(0,4);return Q(`Que signifie ${nl(x[0][0])} ?`,...x.map(([n,f])=>`${f} :: ${nl(n)}`))}),
 dire:X(()=>{const x=sh(pk(g)).slice(0,4);return Q(`Comment dis-tu « ${x[0][1]} » ?`,...x.map(([n,f])=>`${nl(n)} :: ${f}`))}),
 ecrit:X(()=>{const[n,f]=pk(e),m=/^(de|het) (.+)$/.exec(n.split(' / ')[0]);return Tn(`Écris en néerlandais${m?', avec l\'article':''} : « ${f} ».`,n,`${nl(`<b>${n}</b>`)} : ${f}.`,m?{err:[[(m[1]==='de'?'het ':'de ')+m[2],`Le mot est juste, pas l'article : <b>${m[1]}</b> ${m[2]}.`],[m[2],`Il manque l'article : <b>${m[1]}</b> ${m[2]}. Il s'apprend avec le mot.`]]}:{})})}};

/* ---------- présent : infinitif | radical | sens | complément | h : sujet het seulement ---------- */
const VN=li(`werken|werk|travailler|thuis
wonen|woon|habiter|in Gent
heten|heet|s'appeler|Peeters
spreken|spreek|parler|Nederlands
studeren|studeer|étudier|aan de universiteit
leren|leer|apprendre|Spaans
wachten|wacht|attendre|op de bus
lijken|lijk|ressembler|op Frank
schrijven|schrijf|écrire|een e-mail
rijden|rijd|rouler, conduire|naar het werk
blijven|blijf|rester|thuis
voelen|voel|sentir, ressentir|de zon
fietsen|fiets|faire du vélo|naar school
drinken|drink|boire|koffie
kosten|kost|coûter|tien euro|h
zoeken|zoek|chercher|het station
gebruiken|gebruik|utiliser|een computer
starten|start|démarrer, commencer|om negen uur
regenen|regen|pleuvoir|al twee dagen|h
ruiken|ruik|sentir (une odeur)|de koffie
brengen|breng|apporter, amener|de kinderen naar school
bedoelen|bedoel|vouloir dire|iets anders
begrijpen|begrijp|comprendre|de vraag
beginnen|begin|commencer|om acht uur
zeggen|zeg|dire|goedemorgen
denken|denk|penser|aan de examens
weten|weet|savoir|het antwoord
maken|maak|faire|een oefening
eten|eet|manger|soep
lezen|lees|lire|een boek
zitten|zit|être assis|in de trein
slapen|slaap|dormir|goed
vliegen|vlieg|voler, prendre l'avion|naar Spanje
horen|hoor|entendre|de trein
lachen|lach|rire|veel
verliezen|verlies|perdre|de wedstrijd
ontbijten|ontbijt|prendre le petit-déjeuner|om zeven uur
nemen|neem|prendre|de bus
poetsen|poets|nettoyer, brosser|de tafel
vertrekken|vertrek|partir|om zes uur
stoppen|stop|arrêter|om vijf uur
praten|praat|parler, bavarder|met vrienden
spelen|speel|jouer|gitaar
kijken|kijk|regarder|naar een film
koken|kook|cuisiner|elke avond
wandelen|wandel|se promener|in het bos
luisteren|luister|écouter|naar de radio
reizen|reis|voyager|met de trein
verhuizen|verhuis|déménager|naar Brugge
geven|geef|donner|een cadeau
lopen|loop|marcher, courir|in het bos
vinden|vind|trouver|de les leuk
worden|word|devenir|moe
kopen|koop|acheter|een krant
betalen|betaal|payer|de koffie
bellen|bel|téléphoner|naar de dokter
sturen|stuur|envoyer|een e-mail
ontmoeten|ontmoet|rencontrer|nieuwe collega's
pakken|pak|prendre|de trein
rennen|ren|courir|naar het station
missen|mis|rater, manquer|de trein
dansen|dans|danser|elke zaterdag
zwemmen|zwem|nager|elke week
vieren|vier|fêter|Kerstmis
bestellen|bestel|commander|een pizza
rusten|rust|se reposer|na de les
sporten|sport|faire du sport|elke dinsdag
moeten|moet|devoir|werken
kuisen|kuis|nettoyer|het huis
leven|leef|vivre|in Spanje
telefoneren|telefoneer|téléphoner|met een klant
tekenen|teken|dessiner|een huis
kennen|ken|connaître|de weg
hopen|hoop|espérer|op mooi weer
zetten|zet|mettre|het boek op de tafel
antwoorden|antwoord|répondre|op de vraag
kiezen|kies|choisir|een cadeau
volgen|volg|suivre|een cursus
liggen|lig|être couché|in bed
zingen|zing|chanter|elke dag
houden|houd|aimer (houden van), tenir|van muziek
komen|kom|venir|uit Luik`);
/* irréguliers : infinitif | ik | jij | inversion avec jij | u | hij | pluriel | sens | complément */
const IR=li(`zijn|ben|bent|ben|bent|is|zijn|être|op tijd
hebben|heb|hebt|heb|hebt / heeft|heeft|hebben|avoir|een vraag
gaan|ga|gaat|ga|gaat|gaat|gaan|aller|naar huis
staan|sta|staat|sta|staat|staat|staan|être debout|in de file
verstaan|versta|verstaat|versta|verstaat|verstaat|verstaan|comprendre (ce qu'on entend)|de docent
slaan|sla|slaat|sla|slaat|slaat|slaan|frapper|op de tafel
doen|doe|doet|doe|doet|doet|doen|faire|boodschappen
zien|zie|ziet|zie|ziet|ziet|zien|voir|de trein
kunnen|kan|kunt / kan|kun / kan|kunt / kan|kan|kunnen|pouvoir (capacité)|zwemmen
willen|wil|wilt / wil|wil|wilt / wil|wil|willen|vouloir|koffie
mogen|mag|mag|mag|mag|mag|mogen|pouvoir (permission)|binnenkomen
zullen|zal|zult / zal|zul / zal|zult / zal|zal|zullen|verbe du futur|op tijd komen`);
const PR=['ik','jij','inv','u','hij','wij'];
/* cv : formes acceptées, séparées par « / » */
const cv=(i,p)=>{const r=IR.find(x=>x[0]===i);if(r)return r[1+PR.indexOf(p)];if(i==='houden'&&/^(ik|inv)$/.test(p))return'houd / hou';const s=VN.find(x=>x[0]===i)[1];return p==='wij'?i:/^(ik|inv)$/.test(p)||/t$/.test(s)?s:s+'t'};
const muet=/^(wandelen|regenen|luisteren|tekenen)$/;
/* règle d'orthographe du radical, lue sur l'infinitif */
const regle=i=>{const s=VN.find(x=>x[0]===i)[1],b=i.slice(0,-2),c=b.slice(0,-1)===s,w=[];
 if(c)w.push(`Consonne double après une voyelle courte : une seule en fin de mot, ${s}`);
 if(/v$/.test(b))w.push('v devient f en fin de mot');if(/z$/.test(b))w.push('z devient s en fin de mot');
 if(!c&&s.length>b.length)w.push(`Voyelle longue, syllabe désormais fermée : on la double, ${s}`);
 if(i==='komen')w.push('Exception : la voyelle reste courte, kom et jamais « koom »');
 if(!w.length)w.push(`Radical = infinitif sans -en : ${s}${muet.test(i)?' (e muet, pas de doublement)':''}`);
 return w.join('. ')+'.'};
const fin={ik:'<b>ik</b> prend le radical seul.',jij:'<b>jij</b> devant le verbe : radical + t.',inv:'<b>jij</b> derrière le verbe : pas de -t.',u:'<b>u</b> : radical + t, même en question.',hij:'Troisième personne du singulier : radical + t.',wij:'Pluriel : l\'infinitif.'};
/* cj : verbes, personnes ; la phrase place jij devant ou derrière le verbe */
const cj=(vs,ps)=>X(()=>{const i=pk(vs),irr=IR.find(x=>x[0]===i),v=irr||VN.find(x=>x[0]===i),c=irr?v[8]:v[3],h=v[4]==='h'&&!irr,p=h?'hij':pk(ps),a=cv(i,p),s=irr?'':v[1],b=i.slice(0,-2);
 const S=h?'Het':{ik:'Ik',jij:'Jij',u:'U',hij:pk(['Hij','Frank','Mijn zus','De buurman']),wij:pk(['We','Jullie','Mijn ouders','Karin en Paul'])}[p];
 const ph=p==='inv'?pk([`* jij ${c}?`,`Waarom * jij ${c}?`,`Nu * jij ${c}.`]):(p==='u'||p==='hij')&&!h&&rnd()<.4?`* ${p==='u'?'u':pk(['hij','Frank','de buurman'])} ${c}?`:`${S} * ${c}.`;
 const e=[],ok=va(a),no=(w,m)=>{if(!ok.includes(w)&&!e.some(x=>x[0]===w))e.push([w,m])};
 if(irr){no(v[1],'C\'est la forme de ik.');no(v[5].split(' / ')[0],'C\'est la forme de hij.');no(v[6],'C\'est l\'infinitif, donc la forme du pluriel.');no(v[2].split(' / ')[0],p==='inv'?'Le verbe est devant jij : la terminaison tombe.':'C\'est la forme de jij.')}
 else{const o=regle(i);if(p==='wij'){no(s,'Au pluriel, le verbe prend la forme de l\'infinitif.');no(s+'t','Le -t est réservé au singulier. Pluriel : l\'infinitif.')}
  else{no(i,'L\'infinitif ne sert qu\'au pluriel.');if(b!==s){no(b,o);no(b+'t',o)}
   if(/t$/.test(s))no(s+'t','Jamais deux t en fin de mot : le radical finit déjà par -t.');
   else if(p==='ik'||p==='inv')no(s+'t',p==='ik'?'Avec ik, le radical seul.':'Le verbe est devant jij : le -t tombe.');
   else no(s,p==='u'?'Le -t ne tombe qu\'avec je et jij. Avec u, il reste, même en question.':/d$/.test(s)?'Radical en -d : on ajoute quand même le -t, cela s\'écrit -dt.':'Il manque la terminaison -t.')}}
 return Tn(`Conjugue <b>${i}</b> : ${irr?v[7]:v[2]}.${creux(ph)}`,a,`${nl(maj(ph.replace('*',`<b>${va(a)[0]}</b>`)))}<br>${irr?`Verbe irrégulier : ik ${v[1]}, jij ${v[2]}, hij ${v[5]}, we ${v[6]}.`:`${regle(i)} ${/t$/.test(s)&&!/^(ik|wij)$/.test(p)?p==='inv'?'Ce t appartient au radical : il reste devant <b>jij</b>.':'Le radical finit déjà par -t : rien à ajouter.':fin[p]}`}${aussi(a)}`,{err:e,h:[irr?'Forme irrégulière à connaître par cœur.':`1. Le radical : que devient l'infinitif sans -en ? 2. Le sujet : ${p==='wij'?'singulier ou pluriel':'faut-il un -t'} ?`]})});
/* famille d'orthographe d'un verbe régulier : td, vz, cons, vow ou reg */
const TY=v=>{const b=v[0].slice(0,-2),s=v[1];return/[td]$/.test(s)?'td':/[vz]$/.test(b)?'vz':b.slice(0,-1)===s?'cons':s.length>b.length?'vow':'reg'};
const reg=(...t)=>VN.filter(v=>t.includes(TY(v))).map(x=>x[0]);

/* pays | français | langue | homme | femme | adjectif */
const NA=li(`België|la Belgique|Nederlands, Frans en Duits|Belg|Belgische|Belgisch
Bulgarije|la Bulgarie|Bulgaars|Bulgaar|Bulgaarse|Bulgaars
China|la Chine|Chinees|Chinees|Chinese|Chinees
Denemarken|le Danemark|Deens|Deen|Deense|Deens
Duitsland|l'Allemagne|Duits|Duitser|Duitse|Duits
Estland|l'Estonie|Ests|Est|Estse|Ests
Finland|la Finlande|Fins|Fin|Finse|Fins
Frankrijk|la France|Frans|Fransman|Franse|Frans
Griekenland|la Grèce|Grieks|Griek|Griekse|Grieks
Hongarije|la Hongrie|Hongaars|Hongaar|Hongaarse|Hongaars
Ierland|l'Irlande|Iers en Engels|Ier|Ierse|Iers
Italië|l'Italie|Italiaans|Italiaan|Italiaanse|Italiaans
Kroatië|la Croatie|Kroatisch|Kroaat|Kroatische|Kroatisch
Letland|la Lettonie|Lets|Let|Letse|Lets
Litouwen|la Lituanie|Litouws|Litouwer|Litouwse|Litouws
Luxemburg|le Luxembourg|Luxemburgs, Frans en Duits|Luxemburger|Luxemburgse|Luxemburgs
Malta|Malte|Maltees en Engels|Maltees|Maltese|Maltees
Nederland|les Pays-Bas|Nederlands|Nederlander|Nederlandse|Nederlands
Oostenrijk|l'Autriche|Duits|Oostenrijker|Oostenrijkse|Oostenrijks
Polen|la Pologne|Pools|Pool|Poolse|Pools
Portugal|le Portugal|Portugees|Portugees|Portugese|Portugees
Roemenië|la Roumanie|Roemeens|Roemeen|Roemeense|Roemeens
Rusland|la Russie|Russisch|Rus|Russische|Russisch
Slovenië|la Slovénie|Sloveens|Sloveen|Sloveense|Sloveens
Slowakije|la Slovaquie|Slowaaks|Slowaak|Slowaakse|Slowaaks
Spanje|l'Espagne|Spaans|Spanjaard|Spaanse|Spaans
Tsjechië|la Tchéquie|Tsjechisch|Tsjech|Tsjechische|Tsjechisch
het Verenigd Koninkrijk|le Royaume-Uni|Engels|Brit|Britse|Brits
de Verenigde Staten|les États-Unis|Engels|Amerikaan|Amerikaanse|Amerikaans
Zweden|la Suède|Zweeds|Zweed|Zweedse|Zweeds
Engeland|l'Angleterre|Engels|Engelsman|Engelse|Engels
Australië|l'Australie|Engels|Australiër|Australische|Australisch
Japan|le Japon|Japans|Japanner|Japanse|Japans
Zuid-Korea|la Corée du Sud|Koreaans|Zuid-Koreaan|Zuid-Koreaanse|Zuid-Koreaans
Zwitserland|la Suisse|Duits, Frans, Italiaans en Reto-Romaans|Zwitser|Zwitserse|Zwitsers`);

/* de ou het : article | mots | indice ; ! marque une exception à l'indice */
const DH=li(`de|politiek|-iek
de|Mount Everest|montagne
de|motor, curator, professor|-or
de|zomer|saison
de|dienst, winst|radical + -st
het|hondje, boekje|diminutif en -je
het|verslag, verlies, verhaal|préfixe inaccentué ver-
het|gemis|préfixe inaccentué ge-
het|ontslag, ontbijt|préfixe inaccentué ont-
het|begin, beroep, bedrag|préfixe inaccentué be-
het|individu, kind, personeel, lid|! une personne donne normalement de
de|letter|lettre
het|zuiden|point cardinal
de|uitgeverij, maatschappij|-ij
de|generatie, administratie, politie|-tie
de|liefde, bladzijde|-de
de|verhuur, verkoop, ontvangst|! un préfixe inaccentué donne normalement het
het|gesteente, gedeelte|! -te donne normalement de
de|lerares|-es, une personne
het|enthousiasme|-asme
de|wildernis, crisis|-nis, -is
de|periode|-ode
de|bagage, garage|-age
de|roos|fleur
het|centrum, museum|-um
de|arbeider, docent|personne, métier
de|verzekering|-ing
het|testament|-ment
het|eten, leven|infinitif employé comme nom
het|publiek|! -iek donne normalement de
de|datum|! -um donne normalement het
de|discipline|-ine
de|cultuur, natuur|-uur
de|overval, hoop, aankoop|dérivé d'un radical sans préfixe inaccentué
het|werk|! un dérivé sans préfixe donne normalement de
de|piramide|-ide
de|hoogte|-te
de|viool|instrument de musique
het|magazine|! -ine donne normalement de
het|vonnis, salaris|! -(n)is donne normalement de
de|cosmetica|-ica
het|goud|métal
het|Nederlands|langue
het|voetbal|jeu, sport
het|project|-ect
het|realisme|-isme
het|voedsel|-sel
de|schoonheid|-heid
de|kwaliteit|-iteit
de|analyse|-se
het|einde|! -de donne normalement de
de|apotheek, bibliotheek|-theek`).flatMap(([a,m,w])=>m.split(', ').map(x=>[a,x,w]));

cours({id:'nl',nom:'Néerlandais',service:'Clients flamands',ch:[
/* ---------------------------------------------------------------- 1 */
{id:'n1',ref:'Syllabus p. 9-18 et 22-25',t:'Saluer et se présenter',but:"Entrer en contact dans le bon registre, se présenter sans faute de préposition et relancer par une question.",
n:[
{t:"Saluer : l'heure et la personne",
 av:Q("Il est 13 h. Tu entres chez une cliente que tu n'as jamais vue. Que dis-tu ?","<i>Goedemiddag, mevrouw.</i> :: De 12 h à 18 h : <i>goedemiddag</i>.","<i>Goedenavond, mevrouw.</i> :: <i>Goedenavond</i> commence à 18 h. C'est le piège de l'exercice 4 du Thema 1.","<i>Hoi!</i> :: Réservé aux personnes que tu tutoies.","<i>Goedemorgen, mevrouw.</i> :: <i>Goedemorgen</i> s'arrête à midi."),
 c:`<p>Deux réglages à faire avant d'ouvrir la bouche : <b>l'heure</b> et <b>la distance</b> avec la personne.</p>${tab(['Quand','Formule'],[['de 7 h à 12 h','<i>Goedemorgen</i>'],['de 12 h à 18 h','<i>Goedemiddag</i>'],['de 18 h à 23 h','<i>Goedenavond</i>'],['à toute heure, familier','<i>Dag, Hallo, Hoi, Hey</i>']])}<p>À l'oral : <i>goeiemorgen, goeiemiddag, goeienavond</i>. À un groupe : <i>Dag iedereen</i>, <i>Welkom allemaal</i>.</p><p>La distance commande aussi le pronom : <b>je / jij</b> pour tutoyer, <b>u</b> pour vouvoyer. Après une préposition : <i>met <b>je</b></i>, <i>met <b>jou</b></i>, <i>met <b>u</b></i>.</p><p class="ex">14 h, une cliente : <i>Goedemiddag, mevrouw. Hoe gaat het met <b>u</b>?</i> 14 h, un ami : <i>Hoi Tom! Hoe gaat het met <b>je</b>?</i></p><p class="pg"><i>Dag</i> suivi de <i>mevrouw</i> ou <i>meneer</i> convient à un inconnu. <i>Dag</i> seul ou suivi d'un prénom est familier.</p>`,
 q:[X(()=>{const[h,r]=pk([[8,0],[9,0],[10,0],[11,0],[13,1],[14,1],[15,1],[17,1],[19,2],[20,2],[21,2],[22,2]]),[p,m]=pk([['ta professeure','mevrouw'],['un client inconnu','meneer'],['la directrice','mevrouw'],["le comptable d'un client",'meneer']]),G=['Goedemorgen','Goedemiddag','Goedenavond'],W=['de 7 h à 12 h','de 12 h à 18 h','de 18 h à 23 h'],o=[r,...[0,1,2].filter(x=>x!==r)];
  return Q(`Il est ${h} h. Tu salues ${p}. Que dis-tu ?`,...o.map(x=>`${nl(`${G[x]}, ${m}.`)} :: ${G[x]} : ${W[x]}.`),`${nl('Hey, alles goed?')} :: Familier : à garder pour les amis.`)}),
 kl("Familier ou formel ?","familier|formel",`0|Hoi Eva!|Salut entre amis.
0|Hey, alles goed?|Entre amis.
0|Doei!|« Ciao » : familier.
0|Daaag!|Familier.
0|Salukes!|Familier.
0|'t Is niks.|« De rien », familier.
0|Tot sebiet!|« À tout de suite », familier.
0|Dikke merci!|« Un grand merci », familier.
1|Goedemorgen, professor.|Titre et salutation complète.
1|Tot ziens, meneer.|Formel.
1|Nog een fijne dag!|Formel.
1|Dank u wel.|<b>u</b> : on vouvoie.
1|Goedenavond, mevrouw.|Titre et salutation complète.
1|Leuk u te ontmoeten.|<b>u</b> : on vouvoie.
1|Graag gedaan.|« De rien », formel.
1|Tot zo.|« À tout de suite », formel.`),
 tr("Complète : <i>je, jij, jou</i> ou <i>u</i> ?",`Goedemiddag, mevrouw. Hoe gaat het met *?|u|mevrouw : on vouvoie.
Hoi Tom! Hoe gaat het met *?|je / jou|Un prénom après Hoi : on tutoie.
Woont * ook hier, mevrouw?|u|Sujet de politesse, avec le verbe en -t.
Hoi! Hoe heet *? Ik ben Lotte.|je / jij|Hoi : on tutoie. Sujet : je ou jij.
Goedemorgen, meneer. Spreekt * Frans?|u|meneer : on vouvoie. Le verbe garde son -t.
Hey Wout! Waar woon *?|je / jij|Hey et un prénom : on tutoie.
Goed, dank u! En met *, meneer?|u|meneer : on vouvoie.
Goed, dank je! En met *, Nele?|jou|Pour renvoyer la question en insistant : jou.`)]},
{t:'Prendre congé : quand se revoit-on ?',
 av:Q("Tu quittes une collègue à midi. Vous vous retrouvez à la réunion de 15 h. Que dis-tu ?","<i>Tot straks!</i> :: <i>straks</i> : plus tard, le même jour.","<i>Tot morgen!</i> :: « À demain ».","<i>Tot ziens, mevrouw.</i> :: « Au revoir », formel et sans date.","<i>Tot volgende week!</i> :: « À la semaine prochaine »."),
 c:`<p>L'adieu dit <b>quand</b> on se revoit. Choisis d'après le délai.</p>${tab(['Délai','Formule'],[['dans un instant','<i>Tot zo</i> (formel), <i>Tot sebiet</i> (familier)'],['plus tard le même jour','<i>Tot straks</i>'],["aujourd'hui ou un autre jour",'<i>Tot later</i>'],['demain, lundi','<i>Tot morgen, Tot maandag</i>'],['la semaine prochaine','<i>Tot volgende week</i>'],['bientôt, sans date','<i>Tot snel</i> (familier), <i>Tot binnenkort</i>'],['la fois prochaine','<i>Tot de volgende keer</i>'],['aucune idée','<i>Tot ziens</i> (formel), <i>Doei, Doeg, Daaag, Salut</i> (familier)']])}<p>Un souhait complète bien l'adieu : <i>Nog een fijne dag!</i>, <i>Fijn weekend!</i>, <i>Ik wens u nog een goedendag.</i></p><p class="ex">Vendredi, 17 h, à ton professeur : <i>Tot ziens, meneer. Fijn weekend!</i></p><p class="pg"><i>Tot straks</i> ne vaut que pour le jour même. Le lendemain : <i>Tot morgen</i>.</p>`,
 q:[qs(`Vendredi soir, tu quittes ton équipe. La prochaine réunion est lundi.|<i>Tot maandag!</i> :: Le jour est connu : nomme-le.|<i>Tot straks!</i> :: Le même jour seulement.|<i>Tot zo!</i> :: Dans un instant.|<i>Tot morgen!</i> :: Demain, c'est samedi.
Tu sors deux minutes chercher un café, tes collègues t'attendent.|<i>Tot zo!</i> :: Dans un instant.|<i>Tot volgende week!</i> :: La semaine prochaine.|<i>Tot ziens!</i> :: Au revoir, sans retour prévu.|<i>Tot morgen!</i> :: Demain.
Tu raccompagnes un client. Aucun autre rendez-vous n'est prévu.|<i>Tot ziens, meneer. Nog een fijne dag!</i> :: Formel, sans date.|<i>Doei!</i> :: Familier.|<i>Tot zo, meneer.</i> :: Il reviendrait dans une minute.|<i>Tot straks, meneer.</i> :: Il reviendrait aujourd'hui.
Ton cours de néerlandais a lieu chaque mardi. Le cours se termine.|<i>Tot volgende week!</i> :: Une semaine jusqu'au prochain cours.|<i>Tot straks!</i> :: Le même jour seulement.|<i>Tot morgen!</i> :: Demain, il n'y a pas cours.|<i>Goedemiddag, allemaal!</i> :: C'est une salutation d'arrivée.
Tu quittes un ami à midi ; vous mangez ensemble ce soir.|<i>Tot straks!</i> :: Plus tard, le même jour.|<i>Tot morgen!</i> :: Demain.|<i>Tot volgende keer, meneer.</i> :: Trop formel, et trop lointain.|<i>Goedenavond!</i> :: Salutation d'arrivée, après 18 h.`),
 td(`À demain !|Tot morgen|tot + le moment où l'on se revoit.
À lundi !|Tot maandag|tot + jour, sans article.
À tantôt !|Tot straks|Le même jour.
Bon week-end !|Fijn weekend|Souhait sans article.
À la semaine prochaine !|Tot volgende week|volgende : prochaine.
À bientôt !|Tot binnenkort / Tot snel|binnenkort : bientôt. Tot snel est plus familier.
Bonne journée ! (formel)|Nog een fijne dag / Fijne dag / Een fijne dag|nog : « encore » une bonne journée.`,'Prends congé en néerlandais.'),
 kl("Quand vous revoyez-vous ?","aujourd'hui|un autre jour",`0|Tot straks!|Le même jour.
0|Tot zo!|Dans un instant.
0|Tot sebiet!|Dans un instant, familier.
1|Tot morgen!|Demain.
1|Tot maandag!|Lundi.
1|Tot volgende week!|La semaine prochaine.
1|Tot de volgende keer!|La fois prochaine.`)]},
{t:'Hoe gaat het? Répondre et relancer',
 av:Q("<i>Hoe gaat het met jou?</i> Tu réponds, puis tu renvoies la question.","<i>Goed, dank je. En met jou?</i> :: La question contient <i>met</i> : la relance le garde.","<i>Goed, dank je. En jij?</i> :: <i>En jij?</i> relance une question sur le sujet, comme <i>Hoe heet je?</i>","<i>Aangenaam. En jij?</i> :: <i>Aangenaam</i> : « enchanté », quand on se rencontre.","<i>Ik ben goed. En u?</i> :: Calque du français, et <i>u</i> ne va pas avec <i>jou</i>."),
 c:`<p>La formule est impersonnelle : <i>het gaat</i>, « ça va ». La personne arrive avec <b>met</b>.</p>${tab(['Question','<i>Hoe gaat het (met je / jou / u)?</i> · <i>Hoe is het?</i> · <i>Alles goed?</i>'],[['très bien','<i>Ja, prima! · Met mij gaat alles goed!</i>'],['bien','<i>Goed, dank je. · Goed, dank u.</i>'],['sans plus','<i>Het gaat wel.</i>'],['pas trop','<i>Het gaat niet zo goed. · Nee, niet echt.</i>'],['mal','<i>Het gaat slecht.</i>']])}<ul><li>Relancer : <i>En met jou? En met u?</i></li><li>Compatir : <i>Het spijt me dat te horen.</i></li><li>Première rencontre : <i>Aangenaam!</i>, <i>Aangename kennismaking!</i> ou <i>Leuk u te ontmoeten.</i> L'autre répond <i>Insgelijks!</i></li></ul><p class="ex">— <i>Hoe gaat het ermee?</i> — <i>Het gaat wel. Ik leg het je later uit. Ik moet terug aan het werk.</i></p><p class="pg"><b>En met jou?</b> après <i>Hoe gaat het met…</i> ; <b>En jij?</b> après une question dont tu es le sujet : <i>Ik woon in Luik. En jij?</i></p>`,
 q:[qt("Choisis la suite.",`— Hoe gaat het met u? — Goed, dank u. *|En met u? :: <i>met</i> reste, et on continue à vouvoyer.|En u? :: Il manque <i>met</i>.|En jij? :: On vouvoie, et il manque <i>met</i>.
— Ik heet Youssef. *|En jij? :: La question porte sur le sujet : <i>Hoe heet jij?</i>|En met jou? :: <i>met</i> n'a de sens qu'après <i>Hoe gaat het met…</i>|Insgelijks! :: Répond à <i>Aangenaam!</i>
— Aangenaam! — *|Insgelijks! :: « De même. »|Graag gedaan! :: Répond à un merci.|Het gaat wel. :: Répond à <i>Hoe gaat het?</i>
— Hoe gaat het? — Het gaat slecht. — *|Het spijt me dat te horen. :: « Je suis désolé de l'apprendre. »|Proficiat! :: « Félicitations ! »|Leuk u te ontmoeten. :: Pour une première rencontre.
— Ik woon in Bergen. *|En jij? :: Le sujet de la question serait <i>jij</i>.|En met jij? :: Après <i>met</i>, ce serait <i>jou</i>.|En met jou? :: Personne n'a demandé <i>hoe gaat het</i>.`),
 kl("Range les réponses à <i>Hoe gaat het?</i>","ça va bien|moyen ou mal",`0|Ja, prima!|Très bien.
0|Met mij gaat alles goed!|Tout va bien.
0|Goed, dank je!|Bien, merci.
1|Het gaat wel.|Sans plus. Ce n'est pas « ça va bien ».
1|Nee, niet echt.|Non, pas vraiment.
1|Het gaat niet zo goed.|Pas très bien.
1|Het gaat slecht.|Mal.`),
 X(()=>pk([O("Remets la conversation dans l'ordre.",["Goedemorgen, mevrouw De Smet.","Goedemorgen, meneer Dubois. Hoe gaat het met u?","Goed, dank u. En met u?","Het gaat wel. Ik ben een beetje moe.","Het spijt me dat te horen."],"Salutation, question, réponse et relance avec <i>met u</i>, réponse, réaction."),
  O("Remets la conversation dans l'ordre.",["Hallo! Ik ben Sarah. Hoe heet jij?","Dag Sarah, ik heet Youssef. Aangenaam!","Insgelijks! Waar kom je vandaan?","Ik kom uit Luik. En jij?","Uit Charleroi. Oké, de les begint. Tot straks!"],"On salue, on se nomme, on répond <i>Insgelijks</i> à <i>Aangenaam</i>, puis on relance.")]))]},
{t:'Remercier et répondre',
 av:Q("Un client te remercie : <i>Dank u wel!</i> Que réponds-tu ?","<i>Graag gedaan.</i> :: « De rien », formel.","<i>Alstublieft.</i> :: « S'il vous plaît ».","<i>Insgelijks.</i> :: « De même », après <i>Aangenaam</i>.","<i>'t Is niks.</i> :: « De rien », mais familier : à garder pour un collègue."),
 c:`${tab(['','formel','familier'],[['merci','<i>Dank u, Dank u wel</i>','<i>Merci, Mercikes</i>'],['un grand merci','<i>Heel erg bedankt</i>','<i>Dikke merci</i>'],['de rien','<i>Graag gedaan</i>',"<i>'t Is niks</i>"],["s'il vous plaît, s'il te plaît",'<i>Alst<b>u</b>blieft</i>','<i>Als<b>je</b>blieft</i>']])}<p><i>Bedankt</i> convient partout.</p><p class="ex">— <i>Een koffie, alstublieft.</i> — <i>Alstublieft, meneer.</i> — <i>Dank u wel.</i> — <i>Graag gedaan.</i></p><p class="pg">Le pronom est caché dans le mot : alst<b>u</b>blieft (vous), als<b>je</b>blieft (tu). Le document Taalhandelingen classe <i>dankjewel</i> en formel ; avec quelqu'un que tu vouvoies, <i>dank u wel</i> est le choix sûr.</p>`,
 q:[qs(`Tu demandes un café à un serveur que tu ne connais pas.|<i>Een koffie, alstublieft.</i> :: <b>u</b> : on vouvoie.|<i>Een koffie, alsjeblieft.</i> :: <b>je</b> : on tutoie.|<i>Een koffie, graag gedaan.</i> :: « De rien ».|<i>Een koffie, insgelijks.</i> :: « De même ».
Ton collègue Wout te passe un dossier. Tu le remercies chaleureusement.|<i>Dikke merci, Wout!</i> :: Un grand merci, familier.|<i>Graag gedaan, Wout!</i> :: C'est lui qui le dirait.|<i>Alstublieft, Wout.</i> :: « S'il vous plaît ».|<i>Proficiat, Wout!</i> :: « Félicitations ».
Une cliente t'a aidé. Tu la remercies vivement.|<i>Heel erg bedankt, mevrouw.</i> :: Un grand merci, formel.|<i>Dikke merci!</i> :: Familier.|<i>'t Is niks, mevrouw.</i> :: « De rien ».|<i>Mercikes!</i> :: Familier.
Une amie te dit : <i>Merci!</i>|<i>'t Is niks!</i> :: « De rien », familier.|<i>Dank u wel!</i> :: Tu la remercierais à ton tour.|<i>Alstublieft!</i> :: Tu la vouvoierais.|<i>Aangenaam!</i> :: « Enchanté ».`),
 kl("Qui parle : celui qui remercie ou celui qui répond ?","je remercie|je réponds « de rien »",`0|Bedankt!|Merci.
0|Heel erg bedankt.|Un grand merci.
0|Dikke merci!|Un grand merci, familier.
0|Dank u wel.|Merci, formel.
1|Graag gedaan.|De rien, formel : « fait avec plaisir ».
1|'t Is niks.|De rien, familier.`,4)]},
{t:'Se présenter : la bonne préposition',
 av:Q("« Je travaille chez Colruyt comme comptable. »","<i>Ik werk bij Colruyt als boekhouder.</i> :: <b>bij</b> + entreprise, <b>als</b> + métier.","<i>Ik werk in Colruyt als boekhouder.</i> :: Pour l'employeur : <b>bij</b>.","<i>Ik werk bij Colruyt als een boekhouder.</i> :: Pas d'article devant le métier.","<i>Ik werk aan Colruyt voor boekhouder.</i> :: Ni <i>aan</i> ni <i>voor</i> ici."),
 c:`<p>Le verbe ne suffit pas : c'est la <b>préposition</b> qui change avec ce qui suit.</p>${tab(['Verbe','Préposition','Exemple'],[['komen','<b>uit</b> + origine','<i>Ik kom uit België.</i>'],['wonen','<b>in</b> + ville, village','<i>Ik woon in Bergen, in een dorp.</i>'],['','<b>op</b> het platteland','à la campagne'],['','<b>aan</b> de zee','à la mer'],['werken','<b>bij</b> + entreprise','<i>Ik werk bij Colruyt.</i>'],['','<b>als</b> + métier','<i>Ik werk als boekhouder.</i>'],['','<b>in</b> + secteur','<i>in de financiële sector</i>'],['','<b>op</b> + service','<i>op de marketingdienst</i>'],['studeren','<b>in</b> + ville','<i>Ik studeer in Bergen.</i>'],['','<b>aan</b> + école','<i>aan de Universiteit van Mons</i>']])}<p>Âge : <i>Ik <b>ben</b> 19 jaar.</i> Métier et nationalité sans article : <i>Ik ben student. Ik ben Belg.</i></p><p class="ex"><i>Ik ben Thomas Dubois. Ik ben negentien jaar. Ik kom <b>uit</b> België. Ik woon <b>in</b> Charleroi, maar ik studeer <b>in</b> Bergen, <b>aan</b> de Universiteit van Mons.</i></p><p class="pg">« J'ai 19 ans » : ✗ <i>Ik heb 19 jaar</i>. Le néerlandais dit <i>Ik <b>ben</b> 19 jaar</i>.</p>`,
 q:[tr("Complète avec la préposition.",`Ik kom * Luxemburg.|uit|Origine : komen uit.
Ik woon * een dorp bij Namen.|in|Ville, village : in.
Mijn ouders wonen * het platteland.|op|Expression : op het platteland, à la campagne.
Lotte woont * de zee.|aan|Expression : aan de zee, à la mer.
Ik werk * Colruyt.|bij|Entreprise : bij.
Ik werk * boekhouder.|als|Métier : als, sans article.
Karim werkt * de financiële sector.|in|Secteur : in.
Zij werkt * de marketingdienst.|op|Service : op.
Ik studeer * Bergen.|in|Ville : in.
Ik studeer * de Universiteit van Mons.|aan|École : aan.
Susy is geboren * Engeland.|in|Lieu de naissance : geboren in.
Ik ben afkomstig * Italië.|uit|Origine : afkomstig uit.
Ik studeer * de faculteit economie.|aan|École, faculté : aan.
Op welke bladzijde? * bladzijde 12.|op|À la page : op bladzijde.`),
 td(`Je travaille comme comptable.|Ik werk als boekhouder / Ik werk als accountant|als + métier, sans article.
J'ai vingt ans.|Ik ben twintig jaar / Ik ben 20 jaar / Ik ben twintig / Ik ben 20|Le verbe est zijn, pas hebben.
Je viens de Belgique.|Ik kom uit België|Origine : uit.
J'étudie à Mons.|Ik studeer in Bergen|Mons : Bergen. Ville : in.
J'habite à la campagne.|Ik woon op het platteland|op het platteland.
Je suis étudiant.|Ik ben student / Ik ben studente|Pas d'article devant la profession.
Je parle un peu néerlandais.|Ik spreek een beetje Nederlands|een beetje : un peu.
J'ai un job étudiant.|Ik doe een studentenjob / Ik heb een studentenjob / Ik werk als jobstudent|een studentenjob doen, ou werken als jobstudent.
Je suis au chômage.|Ik ben werkloos / Ik heb geen werk|werkloos : sans travail.`),
 ju(`+Ik ben negentien jaar.|L'âge : zijn.
-Ik heb negentien jaar.|Ik ben negentien jaar.
+Ik ben student.|Pas d'article devant la profession.
-Ik werk als een kok.|Ik werk als kok, sans article.
-Ik studeer op de Universiteit van Mons.|aan de Universiteit van Mons.
+Mijn moedertaal is Frans.|« Ma langue maternelle est le français. »
-Ik kom van Frankrijk.|Origine : Ik kom uit Frankrijk.
+Ik ben geboren en getogen in Gent.|« Né et élevé à Gand. »
-Ik woon aan het platteland.|op het platteland.
+Ik werk bij Proximus.|Entreprise : bij.`)]},
{t:'Les questions de la présentation',
 av:Q("On te répond : <i>Ik kom uit China.</i> Quelle était la question ?","<i>Waar kom je vandaan?</i> :: <i>Waar … vandaan?</i> : d'où.","<i>Waar kom je?</i> :: Il manque <i>vandaan</i>.","<i>Waar woon je?</i> :: On répondrait <i>Ik woon in…</i>","<i>Waar ga je naartoe?</i> :: « Où vas-tu ? »"),
 c:`${tab(['Question','Réponse modèle'],[['<i>Wie ben je? Hoe heet je? Wat is je naam?</i>','<i>Ik ben Thomas. Ik heet Thomas. Mijn naam is Thomas Dubois.</i>'],['<i>Wat is je voornaam, je achternaam?</i>','<i>Mijn achternaam is Dubois.</i>'],['<i>Waar woon je?</i>','<i>Ik woon in Charleroi.</i>'],['<i>Wat is je adres?</i>','<i>Mijn adres is Stationsstraat 12 in 6000 Charleroi.</i>'],['<i>Uit welk land kom je? Waar kom je vandaan?</i>','<i>Ik kom uit België.</i>'],['<i>Wat is je nationaliteit?</i>','<i>Ik ben Belg. Ik ben Belgische.</i>'],['<i>Wat is je moedertaal?</i>','<i>Mijn moedertaal is Frans.</i>'],['<i>Welke talen spreek je?</i>','<i>Ik spreek Frans en een beetje Nederlands.</i>'],['<i>Wat doe je? Wat is je beroep?</i>','<i>Ik ben student.</i>'],['<i>Wat studeer je? Waar studeer je?</i>','<i>Ik studeer Economie en Beheerwetenschappen in Bergen.</i>']])}<p class="ex">Tu veux relancer <i>Ik werk als kok</i> : <i>Leuk! En waar werk je?</i></p><p class="pg"><i>heten</i> se passe de <i>naam</i> : <i>Ik heet Ning</i> ou <i>Mijn naam is Ning</i>, jamais ✗ <i>Mijn naam heet Ning</i>. Et le syllabus imprime p. 14 « Was is je voornaam? » : il faut lire <i><b>Wat</b> is je voornaam?</i></p>`,
 q:[X(()=>{const l=li(`Ik kom uit Spanje.|Waar kom je vandaan?|origine
Mijn achternaam is Peeters.|Wat is je achternaam?|nom de famille
Ik ben Belgische.|Wat is je nationaliteit?|nationalité
Mijn moedertaal is Frans.|Wat is je moedertaal?|langue maternelle
Ik woon in Leuven.|Waar woon je?|domicile
Ik ben kapster.|Wat is je beroep?|profession
Ik spreek Frans, Engels en Nederlands.|Welke talen spreek je?|langues parlées
Ik studeer aan de Universiteit van Mons.|Waar studeer je?|lieu des études
Ik studeer Economie en Beheerwetenschappen.|Wat studeer je?|matière étudiée
Ik heet Femke.|Hoe heet je?|nom
Mijn adres is Hofstraat 22 in 3581 Utrecht.|Wat is je adres?|adresse`),x=sh(l).slice(0,4);return Q(`On te répond : ${nl(x[0][0])} Quelle était la question ?`,...x.map(([,q,w])=>`${nl(q)} :: Demande : ${w}.`))}),
 td(`Où habites-tu ?|Waar woon {je/jij}|Mot interrogatif, verbe, sujet. Pas de -t devant je.|waar + verbe + sujet
D'où viens-tu ?|Waar kom {je/jij} vandaan / Uit welk land kom {je/jij}|waar … vandaan : d'où.|waar … vandaan
Comment t'appelles-tu ?|Hoe heet {je/jij}|heten : s'appeler, sans pronom réfléchi.|hoe + heten
Quelles langues parles-tu ?|Welke talen spreek {je/jij}|welke devant un pluriel.|welke + pluriel
Quelle est ton adresse ?|Wat is {je/jouw} adres|Le français dit « quelle » ; le néerlandais dit wat.|wat is …
Quelle est ta profession ?|Wat is {je/jouw} beroep|wat is + je ou jouw + nom.|wat is …
Que fais-tu ?|Wat doe {je/jij}|doen : ik doe, wat doe je?|wat + doen
Quelle est ta langue maternelle ?|Wat is {je/jouw} moedertaal|wat is …|wat is …
Qui es-tu ?|Wie ben {je/jij}|zijn : ben devant je.|wie + zijn
Où étudies-tu ?|Waar studeer {je/jij}|Pas de -t devant je.|waar + verbe + sujet`,'Pose la question en tutoyant.'),
 ju(`+Wat is je adres?|« Quelle est ton adresse ? » : wat.
-Welk is je adres?|Wat is je adres?
-Hoe heet je je?|heten n'est pas réfléchi : Hoe heet je?
+Hoe heet u?|Forme de politesse.
-Waar kom je?|Il manque vandaan : Waar kom je vandaan?
+Uit welk land kom je?|« De quel pays viens-tu ? »
-Mijn naam heet Ning.|Mijn naam is Ning, ou Ik heet Ning.
-Wat talen spreek je?|Welke talen spreek je?
+Wat doe je?|« Que fais-tu ? », métier ou activité.`)]},
{t:"Présenter quelqu'un : dit is, dat zijn",
 av:Q("Tu montres deux amis à côté de toi : « Voici mes amis. »","<i>Dit zijn mijn vrienden.</i> :: <i>dit</i> : proche. Le verbe s'accorde avec <i>vrienden</i>.","<i>Dit is mijn vrienden.</i> :: <i>vrienden</i> est au pluriel : <i>zijn</i>.","<i>Deze zijn mijn vrienden.</i> :: Pour présenter, on emploie <i>dit</i> ou <i>dat</i>, même au pluriel.","<i>Dat is mijn vrienden.</i> :: Éloigné, et le verbe devrait être au pluriel."),
 c:`${tab(['','singulier','pluriel'],[['proche','<i><b>Dit is</b> een printer.</i>','<i><b>Dit zijn</b> kinderen.</i>'],['éloigné','<i><b>Dat is</b> jouw telefoon.</i>','<i><b>Dat zijn</b> boeken.</i>']])}<p><i>dit</i> et <i>dat</i> ne changent jamais ici, ni au pluriel, ni devant un mot en <i>de</i> : <i>Dit is mijn oudste broer.</i> Seul le verbe s'accorde.</p>${tab(['Question','Pour'],[['<i>Wie is dit? Wie zijn dat?</i>','des personnes'],['<i>Wat is dit? Wat zijn dat?</i>','des choses']])}<p>Ensuite, on décrit avec <i>hij</i> ou <i>ze</i> et un verbe en <b>-t</b> : <i>Dit is Maria. Ze woon<b>t</b> in Tienen. Ze spreek<b>t</b> Spaans.</i></p><p class="ex"><i>Dit is Roger Dedonder. Hij komt uit Gent. Hij woont in Rotselaar. Hij is leraar. Hij spreekt Nederlands, Frans en Duits.</i></p><p class="pg">Le français « c'est, ce sont » pousse à l'erreur : ✗ <i>Dit is mijn ouders</i>. Regarde le nom avant de choisir <i>is</i> ou <i>zijn</i>.</p>`,
 q:[X(()=>{const[n,p]=pk(li(`een printer|0
mijn huis|0
mijn ouders|1
politieagenten|1
aardappelen|1
een kapster|0
mijn medecursist|0
mijn nieuwe schoenen|1
jouw telefoon|0
boeken|1
kinderen|1
mijn oudste broer|0`)),d=pk([0,1]),a=`${d?'dat':'dit'} ${+p?'zijn':'is'}`;return Tn(`Montre ${d?'ce qui est loin':'ce qui est tout près'}, en deux mots.${creux(`* ${n}.`)}`,a,`${nl(`<b>${maj(a)}</b> ${n}.`)}<br>${d?'Éloigné : dat':'Proche : dit'}. ${+p?'Pluriel : zijn':'Singulier : is'}.`,{err:[[`${d?'dit':'dat'} ${+p?'zijn':'is'}`,'Le verbe est bon. Dit pour ce qui est proche, dat pour ce qui est loin.'],[`${d?'dat':'dit'} ${+p?'is':'zijn'}`,`Regarde le nom : ${+p?'pluriel, donc zijn':'singulier, donc is'}.`],[`${d?'die':'deze'} ${+p?'zijn':'is'}`,'Pour présenter, on emploie dit ou dat, jamais deze ou die.']]})}),
 tr("Présente la personne : conjugue le verbe.",`Dit is Lucas. Hij * (wonen) in Charleroi.|woont|Troisième personne : radical + t.
Dit is Maria. Ze * (spreken) Nederlands en Spaans.|spreekt|spreken, radical spreek, + t.
Dat is mijn buurman. Hij * (komen) uit Gent.|komt|komen, radical kom, + t.
Dit zijn mijn ouders. Ze * (wonen) in Spanje.|wonen|Pluriel : l'infinitif.
Dit is Femke. Ze * (zijn) huisvrouw.|is|zijn : hij, ze is.
Dit is Karim. Hij * (studeren) in Bergen.|studeert|studeren, radical studeer, + t.
Dat zijn Karin en Paul. Ze * (werken) aan de universiteit.|werken|Pluriel : l'infinitif.
Dit is mijn zus. Ze * (heten) Nele.|heet|Radical heet : il finit déjà par -t.`),
 qt("Complète la question ou la réponse.",`— * — Dat zijn politieagenten.|Wie zijn dat? :: Des personnes, au pluriel.|Wat is dat? :: Une chose, au singulier.|Wie is dit? :: Une seule personne.
— * — Dit is een printer.|Wat is dit? :: Une chose, au singulier.|Wie is dit? :: <i>wie</i> : une personne.|Wat zijn dat? :: Plusieurs choses, éloignées.
— * — Dit is een kapster.|Wie is dit? :: Une personne.|Wat zijn dit? :: Plusieurs choses.|Waar is dit? :: « Où est-ce ? »
— Wat zijn dat? — *|Dat zijn aardappelen. :: Des choses, au pluriel.|Dat is aardappelen. :: Pluriel : <i>zijn</i>.|Die zijn aardappelen. :: Pour présenter : <i>dat</i>.`)]}
],
cas:[
{t:'Première visite chez un client gantois',
 x:"<p>Mardi, 8 h 50. Ta responsable de stage t'emmène chez Vermeulen NV, à Gand. À l'accueil, une réceptionniste que tu ne connais pas. Tout se passe en néerlandais. Tu dois tenir la conversation jusqu'à la salle de réunion.</p>",
 et:[
 Tn("Salue la réceptionniste, en deux mots.","{Goedemorgen/Goeiemorgen} mevrouw","8 h 50 : avant midi. Inconnue : <i>mevrouw</i>. <i>Goedemorgen, mevrouw.</i>",{err:[['dag mevrouw','Correct, mais utilise la formule liée à l\'heure.'],['goedemiddag mevrouw','Il est 8 h 50 : avant midi.']],h:['Quelle heure est-il ? Connais-tu cette personne ?']}),
 Q("Elle demande : <i>Goedemorgen! Hoe gaat het met u?</i>","<i>Goed, dank u. En met u?</i> :: Réponse et relance, avec <i>met</i> et <i>u</i>.","<i>Goed, dank je. En met jou?</i> :: Elle te vouvoie : garde <i>u</i>.","<i>Goed, dank u. En u?</i> :: La relance garde <i>met</i>.","<i>Aangenaam. En met u?</i> :: <i>Aangenaam</i> : « enchanté »."),
 Tn("Elle demande ton nom. Tu t'appelles Dubois. Réponds par une phrase de trois mots, avec le verbe <i>heten</i>.","Ik heet Dubois","heten, radical <i>heet</i>. <i>Ik heet Dubois.</i>",{err:[['ik hete dubois','Radical : heet, avec deux e.'],['ik ben dubois','Correct, mais la consigne demande heten.']]}),
 K("Complète la fiche visiteur : quelle préposition ?","bij|als|aan|in","0 Ik werk … Terril. :: Entreprise : <i>bij</i>.","1 Ik werk … stagiair. :: Fonction : <i>als</i>.","2 Ik studeer … de Universiteit van Mons. :: École : <i>aan</i>.","3 Ik woon … Bergen. :: Ville : <i>in</i>."),
 Q("Ta responsable de stage, Karin Leroy, arrive. Tu la présentes à la réceptionniste.","<i>Dit is mijn collega, Karin Leroy.</i> :: Une personne, proche : <i>dit is</i>.","<i>Dit zijn mijn collega, Karin Leroy.</i> :: Une seule personne : <i>is</i>.","<i>Deze is mijn collega, Karin Leroy.</i> :: Pour présenter : <i>dit</i>.","<i>Zij heet mijn collega, Karin Leroy.</i> :: « Elle s'appelle ma collègue » n'a pas de sens."),
 Q("On vous installe. La réceptionniste vous dit qu'elle revient dans deux minutes avec du café. Que dit-elle ?","<i>Tot zo!</i> :: Dans un instant.","<i>Tot ziens!</i> :: Au revoir, sans retour prévu.","<i>Tot volgende week!</i> :: Dans une semaine.","<i>Welkom!</i> :: « Bienvenue » : cela se dit à l'arrivée."),
 R("Le directeur, M. Vermeulen, entre et te demande de te présenter. Écris 50 à 70 mots : salutation, nom, âge, domicile, études (lieu et école), langues, travail actuel, et une question en retour.",["Salutation adaptée à 9 h et vouvoiement (<i>u</i>) du début à la fin","Âge avec <i>zijn</i>, métier sans article","<i>in</i> + ville, <i>aan</i> + université, <i>bij</i> + entreprise","Verbes : ik + radical (<i>woon, studeer, spreek</i>)","Une question en retour, verbe avant le sujet"],"<i>Goedemorgen, meneer Vermeulen. Aangename kennismaking! Mijn naam is Thomas Dubois en ik ben negentien jaar. Ik woon in Charleroi, maar ik studeer in Bergen: ik studeer Economie en Beheerwetenschappen aan de Universiteit van Mons. Mijn moedertaal is Frans. Ik spreek ook Engels en een beetje Nederlands. Nu werk ik als stagiair bij Terril. Spreekt u ook Frans?</i>")],
 fin:"L'heure choisit la salutation, la distance choisit <i>u</i> ou <i>je</i>, et ce choix tient jusqu'au bout de la conversation."},
{t:'Le trombinoscope du projet',
 x:"<p>Ton équipe prépare une page de présentation. Tu reçois ce message d'une collègue de Bruges :</p><p><i>Hallo! Ik ben Nele Claes. Ik ben 27 jaar en ik kom uit Brugge. Nu woon ik in Gent. Ik ben econoom: ik werk al drie jaar bij Vermeulen, op de marketingdienst. Mijn moedertaal is Nederlands, maar ik spreek ook vlot Frans en Engels. In mijn vrije tijd speel ik gitaar. En jij, wat doe je graag?</i></p>",
 et:[
 M("Quelles affirmations sont vraies ?","+Nele habite à Gand. :: <i>Nu woon ik in Gent.</i>","+Elle parle couramment français. :: <i>vlot</i> : couramment.","-Elle travaille à Bruges. :: Elle <i>vient</i> de Bruges (<i>uit Brugge</i>). Le message ne dit pas où se trouve l'entreprise.","-Elle travaille chez Vermeulen depuis trois mois. :: <i>al drie jaar</i> : depuis trois ans.","+Elle est économiste. :: <i>Ik ben econoom.</i>"),
 Q("Quelle question obtient la réponse <i>al drie jaar</i> ?","<i>Hoelang werk je bij Vermeulen?</i> :: <i>hoelang</i> : la durée.","<i>Hoe oud ben je?</i> :: L'âge : <i>27 jaar</i>.","<i>Wanneer werk je?</i> :: Le moment, pas la durée.","<i>Waar werk je?</i> :: Le lieu."),
 Tn("Tu rédiges sa fiche. Commence par la présenter : « Voici Nele Claes. »","Dit is Nele Claes","Une personne : <i>dit is</i>.",{err:[['zij is nele claes','Correct, mais pour présenter on commence par dit is.']]}),
 K("Passe à la troisième personne : que devient le verbe ?","sans changement|on ajoute -t|autre forme","0 heet :: <i>Ze heet Nele</i> : le radical finit déjà par -t.","1 kom :: <i>Ze kom<b>t</b> uit Brugge.</i>","1 woon :: <i>Ze woon<b>t</b> in Gent.</i>","2 ben :: <i>Ze <b>is</b> econoom.</i>","1 werk :: <i>Ze werk<b>t</b> bij Vermeulen.</i>","1 speel :: <i>Ze speel<b>t</b> gitaar.</i>"),
 Q("« Sa langue maternelle est le néerlandais. » Dans la fiche :","<i>Haar moedertaal is Nederlands.</i> :: Nom de langue avec majuscule, sans article.","<i>Haar moedertaal is nederlands.</i> :: La langue prend une majuscule.","<i>Ze moedertaal is Nederlands.</i> :: <i>ze</i> est un sujet, pas un possessif.","<i>Haar moedertaal heet Nederlands.</i> :: <i>heten</i> donne un nom propre ; ici, <i>is</i>."),
 Tn("Relis cette phrase d'un autre stagiaire et corrige l'unique faute. Récris toute la phrase.<p><i>Ze studeert aan Leuven.</i></p>","Ze studeert in Leuven / Zij studeert in Leuven","Leuven est une ville : <i>studeren <b>in</b></i>. <i>aan</i> introduit une école : <i>aan de universiteit</i>.",{h:['Leuven : une ville ou une école ?']}),
 R("Rédige la fiche de Nele à la troisième personne : 45 à 60 mots, tous les renseignements utiles, puis une phrase pour la contacter ou la saluer.",["Première phrase : <i>Dit is Nele Claes.</i>","Tous les verbes au singulier en -t, <i>is</i> pour <i>zijn</i>","<i>uit</i> Brugge, <i>in</i> Gent, <i>bij</i> Vermeulen, <i>op</i> de marketingdienst","Pas d'article devant <i>econoom</i>","Majuscule aux langues"],"<i>Dit is Nele Claes. Ze is 27 jaar. Ze komt uit Brugge, maar nu woont ze in Gent. Ze is econoom en ze werkt al drie jaar bij Vermeulen, op de marketingdienst. Haar moedertaal is Nederlands. Ze spreekt ook vlot Frans en Engels. In haar vrije tijd speelt ze gitaar. Dag Nele, aangenaam!</i>")],
 fin:"Passer de <i>ik</i> à <i>ze</i>, c'est toucher chaque verbe : <i>ben</i> devient <i>is</i>, tous les autres prennent <b>-t</b>."}
]},
/* ---------------------------------------------------------------- 2 */
{id:'n2',ref:'Syllabus p. 2-13 et 19-33',t:'Suivre la classe : mots, sons, consignes',but:"Comprendre un dialogue de cours, dire ce que tu n'as pas compris, épeler, prononcer et lire une consigne de grammaire.",
n:[
(()=>{const v=vb(`de cursus=le cours, la matière suivie|de les=la leçon|de docent=l'enseignant, l'enseignante|+het boek=le livre|de tekst=le texte|+de bladzijde=la page|+het antwoord=la réponse|de pauze=la pause|+de dag=le jour|+het jaar=l'année
+de voornaam=le prénom|+de achternaam=le nom de famille|+het adres=l'adresse|+het nummer=le numéro|+de postcode=le code postal|+het land=le pays|de buurman=le voisin|mevrouw=madame|meneer=monsieur
beginnen=commencer|verdergaan=continuer|stoppen=arrêter|lesgeven=donner cours|kennismaken (met)=faire connaissance (avec)|luisteren (naar)=écouter|+lezen=lire|+zeggen=dire|+komen=venir
+nu=maintenant|+hier=ici|+ook=aussi|+al=déjà|even=un instant|straks=tout à l'heure|+iedereen=tout le monde|allemaal=tous|andere=autre|welkom=bienvenue`,"<p>Les mots du dialogue <i>De cursus begint</i> et de l'exercice 3. Apprends chaque nom <b>avec son article</b> : <i>de</i> ou <i>het</i> ne se devine pas toujours.</p>");
return{t:'Les mots du dialogue',av:v.lire,c:v.c+"<p class=\"pg\"><i>de cursus</i> : toute la matière ; <i>de les</i> : une séance. <i>straks</i> : plus tard aujourd'hui ; <i>even</i> : pour un court moment.</p>",
 q:[v.dire,v.ecrit,tr("Complète avec un mot du dialogue.",`De * van Bergen is 7000.|postcode|Le code postal.
Neem je * op bladzijde tien.|boek|het boek : le livre.
Ik weet het * op je vraag niet.|antwoord|het antwoord : la réponse.
Ik woon in Mons en mijn broer woont * in Mons.|ook|ook : aussi.
De docent praat en * luistert.|iedereen|iedereen est un singulier : luistert.
Susy is haar voornaam, Wall is haar *.|achternaam|Le nom de famille.
Waar komt de nieuwe student *? Uit China.|vandaan|waar … vandaan : d'où.
We luisteren * de docent.|naar|luisteren naar : écouter. En français, pas de préposition.
Neem de tekst * bladzijde vijf.|op|op bladzijde : à la page.
Ik woon hier * tien jaar.|al|al + durée, avec le présent : depuis dix ans déjà.`)]}})(),
{t:'Comprendre « De cursus begint »',
 av:Q("<i>Paul geeft twee dagen les.</i> Quel est l'infinitif du verbe ?","<i>lesgeven</i> :: Le verbe se sépare : <i>geeft … les</i>.","<i>geven</i> :: « Paul donne » : mais que faire de <i>les</i> à la fin ?","<i>lezen</i> :: « Lire » : <i>Paul leest</i>.","<i>lessen</i> :: <i>lessen</i> est ici le pluriel de <i>les</i>."),
 c:`<p>L'essentiel du dialogue, réécrit à la troisième personne :</p><p class="ex"><i>De cursus begint. Karin en Paul zijn docenten. Karin geeft drie dagen les, Paul twee. Karin woont al twintig jaar in Utrecht. Susy komt uit Engeland. Ning komt uit China en hij woont in Utrecht. In de klas is hij de buurman van Susy. Ze maken kennis: “Wie ben jij?” “Ik ben Susy. Hoe heet jij?” “Ik heet Ning.” Dan is het pauze. “Tot straks!”</i></p><ul><li>Deux verbes se coupent en deux : <b>lesgeven</b>, <i>Karin <b>geeft</b> drie dagen <b>les</b></i> ; <b>kennismaken</b>, <i>ze <b>maken kennis</b></i>. La particule part vers la fin.</li><li><b>al</b> + durée + présent : l'action dure encore. <i>Ze woont hier al twintig jaar</i> : « elle habite ici depuis vingt ans ».</li><li>Karin propose le tutoiement : on peut lui dire <i>jij</i> au lieu de <i>u</i>.</li></ul><p class="pg"><i>de andere docent</i> désigne Paul : <i>andere</i> renvoie à quelqu'un qui n'est pas celui qui parle.</p>`,
 q:[kl("Dans le dialogue, de qui s'agit-il ?","Karin|Paul|Susy|Ning",`0|geeft drie dagen les|Karin : trois jours, Paul : deux.
0|woont al twintig jaar in Utrecht|Karin : <i>Ik woon hier al twintig jaar.</i>
0|zegt dat het pauze is|C'est Karin qui annonce la pause.
1|geeft twee dagen les|Paul : deux jours.
1|is de andere docent|Paul est « l'autre » enseignant.
2|komt uit Engeland|Susy vient d'Angleterre.
2|is de eerste student die zich voorstelt|Susy se présente la première.
3|komt uit China|Ning vient de Chine.
3|is de buurman van Susy|Ning est assis à côté d'elle.`,6),
 td(`Paul donne cours deux jours.|Paul geeft twee dagen les|lesgeven se sépare : geeft … les.|lesgeven : geeft … les
Karin donne cours trois jours.|Karin geeft drie dagen les|lesgeven se sépare : geeft … les.|lesgeven : geeft … les
Karin habite ici depuis vingt ans.|Karin woont hier al twintig jaar / Karin woont al twintig jaar hier|al + durée, verbe au présent.|al + durée
Ning vient de Chine.|Ning komt uit China|komen uit.|komen uit
Ning est le voisin de Susy.|Ning is de buurman van Susy|de buurman van.|de buurman van
Le cours commence maintenant.|De cursus begint nu / De les begint nu|Radical begin + t.|beginnen`),
 ju(`+Karin geeft drie dagen les.|lesgeven séparé.
-Karin lesgeeft drie dagen.|Le verbe se sépare : Karin geeft drie dagen les.
+Paul is de andere docent.|« L'autre enseignant ».
-Susy is de buurman van Susy.|C'est Ning, le voisin de Susy.
+Ik woon hier al twintig jaar.|Durée qui continue : présent + al.
-We luisteren de docent.|luisteren naar : We luisteren naar de docent.
+Iedereen heeft het boek.|iedereen + verbe au singulier.
-Iedereen hebben het boek.|iedereen est un singulier : heeft.
-Ze kennismaken met Ning.|Ze maken kennis met Ning.`)]},
{t:'En classe : dire ce que tu ne suis pas',
 av:Q("Le professeur parle trop bas : tu n'entends pas les mots. Que dis-tu ?","<i>Ik versta het niet.</i> :: <b>verstaan</b> : entendre, saisir les sons.","<i>Ik begrijp het niet.</i> :: <b>begrijpen</b> : comprendre le sens. Tu aurais bien entendu, mais pas compris.","<i>Ik weet het niet.</i> :: <b>weten</b> : savoir la réponse.","<i>Ik zeg het niet.</i> :: « Je ne le dis pas »."),
 c:`<p>Trois « je ne comprends pas » que le français confond :</p>${tab(['Phrase','Le problème'],[['<i>Ik <b>versta</b> het niet.</i>','le son : trop bas, trop vite'],['<i>Ik <b>begrijp</b> het niet.</i>','le sens : mot ou idée inconnus'],['<i>Ik <b>weet</b> het niet.</i>',"la réponse : je l'ignore"]])}${tab(['Tu veux','Tu dis'],[['une traduction','<i>Hoe zeg je … in het Nederlands? Wat betekent …?</i>'],["l'orthographe",'<i>Hoe spel je dat? Hoe schrijf je dat?</i>'],['une répétition','<i>Kan je dat even herhalen? Wat zeg je?</i>'],['une précision','<i>Wat bedoel je?</i>'],['plus fort, moins fort','<i>Kan je een beetje <b>luider / harder</b>, <b>stiller / zachter</b> spreken?</i>'],['plus lentement, plus vite','<i>… <b>trager / langzamer</b>, <b>sneller</b> …</i>'],['plus clairement','<i>… <b>duidelijker</b> …</i>']])}<p>À un professeur que tu vouvoies : <i>Kan <b>u</b> dat even herhalen? Wat bedoel<b>t u</b>?</i></p><p class="ex"><i>Sorry, meneer, ik versta het niet. Kan u een beetje luider spreken?</i></p><p class="pg"><i>Wat zeg je?</i> fait répéter ; <i>Wat bedoel je?</i> demande le sens de ce qui a été dit.</p>`,
 q:[qs(`Tu lis « voorzetsel » et tu ignores ce que cela veut dire.|<i>Wat betekent “voorzetsel”?</i> :: Tu demandes le sens d'un mot.|<i>Hoe spel je “voorzetsel”?</i> :: Tu demandes l'orthographe.|<i>Kan je luider spreken?</i> :: Plus fort : inutile, tu lis.|<i>Ik versta het niet.</i> :: Problème de son.
Ton camarade parle beaucoup trop vite.|<i>Kan je een beetje trager spreken?</i> :: <i>trager, langzamer</i> : plus lentement.|<i>Kan je een beetje luider spreken?</i> :: Plus fort.|<i>Kan je een beetje sneller spreken?</i> :: Plus vite.|<i>Kan je een beetje stiller spreken?</i> :: Moins fort.
Une collègue au téléphone crie dans l'appareil.|<i>Kan je een beetje zachter spreken?</i> :: <i>zachter, stiller</i> : moins fort.|<i>Kan je een beetje harder spreken?</i> :: Plus fort.|<i>Kan je een beetje trager spreken?</i> :: Plus lentement.|<i>Kan je dat even herhalen?</i> :: Répéter.
Tu cherches le mot néerlandais pour « facture ».|<i>Hoe zeg je “facture” in het Nederlands?</i> :: Tu demandes une traduction.|<i>Wat betekent “facture” in het Nederlands?</i> :: On demande le sens d'un mot néerlandais, pas français.|<i>Hoe schrijf je “facture”?</i> :: L'orthographe du mot français.|<i>Wat zeg je?</i> :: « Que dis-tu ? »
Le professeur te pose une question. Tu l'as comprise, mais tu ignores la réponse.|<i>Ik weet het niet.</i> :: <b>weten</b> : savoir.|<i>Ik versta het niet.</i> :: Problème de son.|<i>Ik begrijp het niet.</i> :: Problème de sens.|<i>Wat bedoelt u?</i> :: « Que voulez-vous dire ? »
Tu as entendu chaque mot, mais l'idée t'échappe.|<i>Wat bedoel je?</i> :: Tu demandes ce que l'autre veut dire.|<i>Wat zeg je?</i> :: Tu demandes de répéter.|<i>Hoe spel je dat?</i> :: L'orthographe.|<i>Ik versta het niet.</i> :: Problème de son.`),
 td(`Je ne sais pas.|Ik weet het niet|weten, avec le pronom het.
Je ne comprends pas (le sens).|Ik begrijp het niet / Ik begrijp dat niet|begrijpen : le sens.
Je n'entends pas ce que tu dis.|Ik versta het niet / Ik versta je niet / Ik versta dat niet|verstaan : le son.
Comment ça s'écrit ?|Hoe schrijf {je/jij} dat / Hoe schrijft u dat|schrijven, radical schrijf.
Comment ça s'épelle ?|Hoe spel {je/jij} dat / Hoe spelt u dat|spellen, radical spel.
Que veux-tu dire ?|Wat bedoel {je/jij}|bedoelen : vouloir dire.
Peux-tu répéter ça ?|{Kan/Kun} {je/jij} dat even herhalen / {Kan/Kun} {je/jij} dat herhalen|kan je, ou kun je ; l'infinitif herhalen va à la fin.
Que signifie ce mot ?|Wat betekent dat woord / Wat betekent dit woord|betekenen : signifier.`),
 mo(`Peux-tu parler un peu plus lentement ?||kan je een_beetje trager spreken|Question : le verbe conjugué d'abord, l'infinitif à la fin.
Comment dit-on ça en néerlandais ?||hoe zeg je dat in het_Nederlands|Mot interrogatif, verbe, sujet. Après une préposition, la langue prend l'article.
Pouvez-vous répéter ça un instant ?||kan u dat even herhalen|even : un instant. L'infinitif ferme la phrase.
Je ne comprends pas cette question.||ik begrijp die_vraag niet|niet après le complément.`)]},
(()=>{const v=vb(`+de hoofdletter=la majuscule|de kleine letter=la minuscule|de spatie=l'espace entre deux mots|+de letter=la lettre|het woord=le mot|de zin=la phrase
de punt=le point|de komma=la virgule|de dubbele punt=les deux-points|het vraagteken=le point d'interrogation|het uitroepteken=le point d'exclamation|het aanhalingsteken=le guillemet`,'<p>Pour épeler, on décrit la lettre, la majuscule, le doublement et les espaces.</p>');
return{t:'Épeler un nom, dicter une adresse',av:Q("Un client épelle : <i>Vannieuwenhuyse, in één woord, met een hoofdletter.</i> Que notes-tu ?","Vannieuwenhuyse :: <i>in één woord</i> : attaché.","Van Nieuwenhuyse :: Il dirait <i>in twee woorden</i>.","vannieuwenhuyse :: Il manque la majuscule : <i>met een hoofdletter</i>.","Vannieuwenhuysse :: Il dirait <i>met dubbele s</i>."),
 c:v.c+`${tab(['Tu entends','Tu écris'],[['<i>met dubbele S</i>','ss'],['<i>met een hoofdletter</i>','une majuscule'],['<i>met een kleine letter</i>','une minuscule'],['<i>in één woord, aan elkaar geschreven</i>','sans espace'],['<i>in drie woorden</i>','deux espaces']])}<p class="ex">— <i>Hoe spelt u dat?</i> — <i>Van den Berghe: in drie woorden, Van met een hoofdletter.</i></p><p class="pg"><i>één</i> porte deux accents quand il veut dire « un seul » : <i>in één woord</i>. Sans accents, <i>een</i> est l'article.</p>`,
 q:[v.lire,v.dire,X(()=>{const[t,a,w,e]=pk(li(`J, A, N, dubbele S, E, N, S|janssens|dubbele S : deux s.|jansens
D, E, S, M, E, T: in één woord|desmet|in één woord : sans espace.|de smet
D, E, spatie, S, M, E, T: in twee woorden|de smet|spatie : un espace.|desmet
W, A, dubbele L|wall|dubbele L : deux l.|wal
V, A, N, D, A, dubbele M, E: in één woord|vandamme|Attaché, et deux m.|van damme
V, A, N, spatie, D, E, N, spatie, B, E, R, G, H, E|van den berghe|Deux fois spatie : trois mots.|vandenberghe
P, dubbele E, T, E, R, S|peeters|dubbele E : deux e.|peters
C, L, A, E, Y, S: aan elkaar geschreven|claeys|aan elkaar : attaché.|claes`));return T(`On t'épelle un nom : <p>${nl(`“${t}.”`)}</p>Écris-le. La majuscule n'est pas vérifiée.`,a,`${nl(`<b>${maj(a)}</b>`)}. ${w}`,{err:[[e,'Relis : espace ou pas, lettre simple ou double ?']]})})]}})(),
{t:'Prononcer : les pièges',
 av:Q("Dans <i>woord</i>, comment se prononce le <i>d</i> final ?","comme un <i>t</i> :: En fin de mot, <i>d</i> se prononce [t], mais il s'écrit <i>d</i>.","comme un <i>d</i> français :: Pas en fin de mot.","il est muet, comme dans « grand » :: Les consonnes finales <i>t, d, s</i> se prononcent.","comme un <i>s</i> :: Rien de tel."),
 c:`${tab(['Son','Règle','Exemples'],[['<b>w</b>','début de « huit », jamais « ou »','<i>woord, waar, wat</i>'],['<b>h</b>','toujours soufflé','<i>haan</i> ≠ <i>aan</i> ; <i>heet</i> ≠ <i>eet</i>'],['<b>g, ch</b>','g doux, au fond de la gorge','<i>dag, nacht</i>'],['<b>sch</b>','s + g ; mais -isch se dit « is »','<i>schrijven</i> ; <i>logisch</i>'],['<b>ng</b>','un seul son, « song »','<i>ring, zanger</i>'],['<b>nk</b>','ng + k','<i>denken, Frankrijk</i>'],['<b>t, d, s</b> finaux','prononcés ; d final = t','<i>debat, woord, reis</i>'],['<b>ti</b>, <b>th</b>','« tsi » ; t','<i>politie, station</i> ; <i>theater</i>'],['<b>e</b>','courte, longue ou muette','<i>zeg</i> ; <i>delen</i> ; <i>de</i>'],['voyelles','courte ≠ longue','<i>bom</i> ≠ <i>boom</i> ; <i>kip</i> ≠ <i>tien</i> ; <i>druk</i> ≠ <i>vuur</i>'],['<b>oe</b>, <b>eu</b>','« goût » ; « mieux »','<i>goed</i> ; <i>deur</i>']])}<p class="ex"><i>haan</i> (coq) et <i>aan</i> (à) : seul le souffle du <i>h</i> les distingue. <i>bom</i> (bombe) et <i>boom</i> (arbre) : seule la longueur.</p><p class="pg">Le <i>e</i> muet s'entend aussi là où aucun e n'est écrit : dans <i>-ig</i> et <i>-lijk</i>, comme <i>prachtig</i> et <i>moeilijk</i>.</p>`,
 q:[kl("Le <i>e</i> souligné est-il court, long ou muet ?","court|long|muet",`0|z<u>e</u>g|Syllabe fermée, une seule voyelle.
0|p<u>e</u>n|Syllabe fermée, une seule voyelle.
1|d<u>e</u>len|Syllabe ouverte de-len : longue.
1|n<u>e</u>men|Syllabe ouverte ne-men : longue.
2|d<u>e</u>|L'article : e muet.
2|h<u>e</u>t|L'article : e muet.
2|<u>ee</u>n huis|L'article een : e muet.
2|moeilijk<u>e</u>|La terminaison de l'adjectif : e muet.`),
 qs(`Quel mot change de sens si tu oublies de souffler le <i>h</i> ?|<i>haan</i> :: Sans h : <i>aan</i>.|<i>maan</i> :: Il ne contient pas de h.|<i>nacht</i> :: Le ch est un g doux, pas un h soufflé.|<i>theater</i> :: th se dit t.
Comment se prononce la fin de <i>logisch</i> ?|« is » :: -isch : « is ».|« ich » :: Pas de « ch » français.|« isk » :: Pas de k.|« is » suivi d'un g doux :: C'est vrai pour sch en début de syllabe, comme <i>schrijven</i>.
Dans <i>politie</i>, <i>ti</i> se prononce :|« tsi » :: Comme dans <i>station</i>.|« ti » :: Pas dans la terminaison -tie.|« si » :: Le t s'entend.|« chi » :: Pas en néerlandais.
<i>bom</i> et <i>boom</i> : quelle différence ?|la longueur de la voyelle :: <i>bom</i> : o court ; <i>boom</i> : o long.|aucune, c'est le même son :: Le sens change : bombe, arbre.|le m final est muet dans l'un :: Les deux se prononcent.|<i>oo</i> se dit « ou » :: « ou » s'écrit <i>oe</i>.
Quelle graphie note le son « ou » de « goût » ?|<i>oe</i> :: <i>goed, boek</i>.|<i>ou</i> :: Diphtongue, comme dans <i>au</i>.|<i>oo</i> :: Un o long.|<i>u</i> :: Le u français, court ou long.
Dans <i>ring</i>, <i>ng</i> se prononce :|d'un seul son, comme dans « song » :: On n'entend pas de g séparé.|n puis g dur :: Pas de g dur séparé.|n puis g doux :: Pas de g doux séparé.|comme un n simple :: Le son est au fond de la bouche.`)]},
(()=>{const v=vb(`de klinker=la voyelle|de medeklinker=la consonne|de klank=le son|de uitgang=la terminaison|het prefix=le préfixe|het suffix=le suffixe
het substantief=le nom|het adjectief=l'adjectif|het werkwoord=le verbe|het voorzetsel=la préposition|het lidwoord=l'article|het telwoord=le numéral|het persoonlijk voornaamwoord=le pronom personnel|het bezittelijk voornaamwoord=le possessif|het vragend voornaamwoord=le pronom interrogatif
het onderwerp=le sujet|het lijdend voorwerp=le complément direct (COD)|het meewerkend voorwerp=le complément indirect (COI)|het hoofdwerkwoord=le verbe principal|het hulpwerkwoord=le verbe auxiliaire|het modale werkwoord=le verbe modal|de negatie=la négation|de inversie=l'inversion
het enkelvoud=le singulier|het meervoud=le pluriel|het geslacht=le genre|mannelijk=masculin|vrouwelijk=féminin|onzijdig=neutre`,'<p>Le syllabus donne ses consignes en néerlandais. Sans ces mots, tu rates la question avant de l\'avoir lue.</p>');
return{t:'Le jargon des consignes',av:Q("Consigne : <i>Zet de zin in het meervoud.</i> Que fais-tu ?","Je mets la phrase au pluriel. :: <i>de zin</i> : la phrase ; <i>het meervoud</i> : le pluriel.","Je mets le mot au pluriel. :: Le mot : <i>het woord</i>.","Je mets la phrase au singulier. :: Le singulier : <i>het enkelvoud</i>.","Je mets la phrase à la forme négative. :: La négation : <i>de negatie</i>."),
 c:v.c+`<p class="ex"><i>Aan haar heb ik het geheim verteld.</i> <i>ik</i> : onderwerp. <i>het geheim</i> : lijdend voorwerp. <i>aan haar</i> : meewerkend voorwerp. <i>heb</i> : hulpwerkwoord.</p><p class="pg"><i>voorzetsel</i> (préposition) et <i>voorwerp</i> (complément) se ressemblent. <i>zetsel</i> vient de <i>zetten</i>, « poser » : pré-position.</p>`,
 q:[v.lire,kl("Nature du mot : <i>welk woord is het?</i>","substantief|werkwoord|voorzetsel|voornaamwoord",`0|postcode|Un nom : de postcode.
0|bladzijde|Un nom : de bladzijde.
0|antwoord (het)|Avec het : un nom.
1|luisteren|Un infinitif.
1|woon|Forme de wonen.
1|lesgeven|Un infinitif.
2|uit|Préposition : uit België.
2|met|Préposition : met Karin.
2|naar|Préposition : naar school.
3|jij|Pronom personnel.
3|wat|Pronom interrogatif.
3|u|Pronom personnel.`,6),
 X(()=>{const[s,q,a,w,...b]=pk(li(`Morgen werkt Karin thuis.|onderwerp|Karin|C'est Karin qui travaille.|Morgen|thuis|werkt
Mosselen eet Michel niet graag.|onderwerp|Michel|Qui mange ? Michel, même s'il est après le verbe.|Mosselen|niet graag|eet
Mosselen eet Michel niet graag.|lijdend voorwerp|Mosselen|Que mange-t-il ? Des moules.|Michel|eet|niet graag
Paul geeft Susy een boek.|meewerkend voorwerp|Susy|À qui donne-t-il ? À Susy.|Paul|een boek|geeft
Paul geeft Susy een boek.|lijdend voorwerp|een boek|Que donne-t-il ? Un livre.|Susy|Paul|geeft
In Bergen wonen mijn ouders.|onderwerp|mijn ouders|Le verbe est au pluriel : wonen.|In Bergen|Bergen|wonen
Karin kan morgen komen.|modale werkwoord|kan|kunnen est un verbe modal.|komen|morgen|Karin`));return Q(`${nl(s)}<br>Quel est le <b>${q}</b> ?`,`${nl(a)} :: ${w}`,...b.map(x=>`${nl(x)} :: ${{onderwerp:'Le sujet est celui dont le verbe prend la forme.','lijdend voorwerp':'Le COD répond à « quoi ? » après le verbe.','meewerkend voorwerp':'Le COI répond à « à qui ? ».','modale werkwoord':'Modaux : kunnen, willen, mogen, moeten, zullen.'}[q]}`))})]}})(),
(()=>{const v=vb(`+de bakker=le boulanger|+de kok=le cuisinier|de ober=le serveur|de winkelier=le commerçant|+de kapper=le coiffeur|de kapster=la coiffeuse
+de dokter=le médecin|de tandarts=le dentiste|de psycholoog=le psychologue|de politieagent=le policier|+de leraar=l'enseignant|de gids=le guide
+de boekhouder=le comptable|+de bediende=l'employé, l'employée|+de arbeider=l'ouvrier|de econoom=l'économiste|de journalist=le journaliste|de huisvrouw=la femme au foyer
de zanger=le chanteur|+de schrijver=l'écrivain|de acteur=l'acteur|de actrice=l'actrice|de voetballer=le footballeur|de piloot=le pilote|de stewardess=l'hôtesse de l'air`,'<p>Tous les métiers sont des mots en <b>de</b>.</p>');
return{t:'Les métiers et les aptonymes',av:Q("<i>Nomen est omen.</i> Quel nom convient à un boulanger ?","M. Van Taerve :: <i>tarwe</i> : le froment. Le nom évoque le métier.","M. Pil :: <i>pil</i> : une pilule. Il est pharmacien.","M. Kist :: <i>kist</i> : un cercueil. Il est entrepreneur de pompes funèbres.","M. Potloot :: <i>potlood</i> : un crayon. Il est artiste."),
 c:v.c+`<p>Un <b>aptoniem</b> est un nom qui correspond au métier de son porteur (articles p. 19-21). <i>Nomen est omen</i> : « le nom est un présage ».</p>${tab(['Nom','Indice','Métier'],[['Rijkman','<i>rijk</i> : riche','banquier'],['Van Taerve','<i>tarwe</i> : froment','boulanger'],['Pil','<i>pil</i> : pilule','pharmacien'],['Potloot','<i>potlood</i> : crayon','artiste'],['Uitslag','<i>uitslag</i> : éruption cutanée','dermatologue'],['Kist','<i>kist</i> : cercueil','pompes funèbres'],['Taal','<i>taal</i> : langue','conseiller linguistique'],['Scheepbouwer','constructeur de navires','capitaine de port']])}<p class="pg">Le lieu porte souvent le nom du métier : <i>Ik ga naar de bakker</i> (à la boulangerie), <i>naar de kapper</i> (au salon).</p>`,
 q:[v.dire,v.ecrit,X(()=>{const l=li(`Pil|pharmacien|pil : pilule
Rijkman|banquier|rijk : riche
Van Taerve|boulanger|tarwe : froment
Uitslag|dermatologue|uitslag : éruption cutanée
Potloot|artiste|potlood : crayon
Kist|entrepreneur de pompes funèbres|kist : cercueil
Taal|conseiller linguistique|taal : langue
Scheepbouwer|capitaine de port|constructeur de navires`),x=sh(l).slice(0,4);return Q(`Quel métier fait de « ${x[0][0]} » un aptonyme ?`,...x.map(([n,m,w])=>`${m} :: ${n}, ${w}.`))})]}})()
],
cas:[
{t:'Interro surprise : les consignes sont en néerlandais',
 x:"<p>Le professeur distribue une feuille. Aucune consigne n'est traduite. Tout se joue sur le vocabulaire grammatical.</p>",
 et:[
 Tn("<i>1. Geef het onderwerp van de zin.</i><p><i>Morgen werkt Karin in Gent.</i></p>","Karin","<i>onderwerp</i> : le sujet. Qui travaille ? <i>Karin</i>.",{err:[['morgen','Morgen est un complément de temps. Qui travaille ?'],['werkt','C\'est le verbe : het werkwoord.']]}),
 Tn("<i>2. Geef het voorzetsel.</i><p><i>We luisteren naar de radio.</i></p>","naar","<i>voorzetsel</i> : la préposition.",{err:[['de','de est un lidwoord, un article.']]}),
 Q("<i>3. Welk woord is een substantief?</i>","<i>antwoord</i> :: <i>het antwoord</i> : un nom.","<i>uit</i> :: <i>een voorzetsel</i>.","<i>lezen</i> :: <i>een werkwoord</i>.","<i>jij</i> :: <i>een persoonlijk voornaamwoord</i>."),
 Tn("<i>4. Zet in het enkelvoud:</i><p><i>de boeken</i></p>","het boek","<i>enkelvoud</i> : singulier. <i>boek</i> est un het-woord ; le pluriel prend toujours <i>de</i>.",{err:[['de boek','Le nom est juste. Au singulier, boek est un het-woord.'],['boek','Garde l\'article : het boek.'],['een boek','Garde l\'article défini.']]}),
 Q("<i>5. Hoeveel klinkers heeft het woord “plan”?</i>","une :: <i>klinker</i> : voyelle. Seulement <i>a</i>.","trois :: Ce sont les <i>medeklinkers</i> : p, l, n.","quatre :: C'est le nombre de lettres : <i>letters</i>.","aucune :: Il y a un <i>a</i>."),
 M("<i>6. In welke zinnen is er inversie?</i>","+<i>Morgen werkt Karin thuis.</i> :: Le sujet suit le verbe.","-<i>Karin werkt morgen thuis.</i> :: Sujet, puis verbe.","+<i>Waar woon je?</i> :: Le sujet suit le verbe.","-<i>Ik kom uit Mons.</i> :: Sujet, puis verbe.","+<i>Mosselen eet Michel niet graag.</i> :: Le COD est en tête, le sujet suit le verbe."),
 R("La dernière consigne t'échappe. Écris le message que tu envoies au professeur, que tu vouvoies : 25 à 40 mots. Salue-le, dis ce que tu ne comprends pas, demande le sens d'un mot, demande un exemple, remercie.",["Salutation et adieu formels, <i>u</i> partout","<i>begrijpen</i> (le sens), pas <i>verstaan</i>","<i>Wat betekent …?</i> correctement construit","Remerciement formel"],"<i>Goedemiddag, meneer. Ik begrijp vraag zeven niet. Wat betekent “meewerkend voorwerp”? Kan u een voorbeeld geven? Dank u wel en nog een fijne dag! Thomas Dubois</i>")],
 fin:"Lis la consigne en deux temps : le verbe dit <b>quoi faire</b>, le mot de grammaire dit <b>sur quoi</b>."},
{t:"Le répondeur d'une cliente",
 x:"<p>Tu écoutes un message sur le répondeur du cabinet. En voici la transcription :</p><p><i>Goedemiddag, u spreekt met Femke Vandenbroucke. Ik spel het even: Vandenbroucke, in één woord, met een hoofdletter V en met c, k. Ik ben boekhouder en ik werk bij Claes in Gent. Het adres is Kerkstraat 14, 9000 Gent. Ik heb een vraag over de tekst op bladzijde 12. Ik ben op kantoor tot vijf uur. Tot straks!</i></p>",
 et:[
 Tn("Comment écris-tu son nom de famille ?","Vandenbroucke","<i>in één woord</i> : sans espace.",{err:[['van den broucke','Elle précise : in één woord.'],['vandenbroeke','Elle précise : met c, k.']]}),
 K("Remplis la fiche.","voornaam|beroep|postcode|nummer","0 Femke :: Le prénom.","1 boekhouder :: Le métier : comptable.","2 9000 :: Le code postal de Gand.","3 14 :: Le numéro dans la rue."),
 Q("Quand espère-t-elle te reparler ?","aujourd'hui :: <i>Tot straks</i> : plus tard, le même jour.","demain :: Ce serait <i>Tot morgen</i>.","la semaine prochaine :: Ce serait <i>Tot volgende week</i>.","elle ne le dit pas :: <i>Tot straks</i> le dit."),
 Q("Pourquoi appelle-t-elle ?","Elle a une question sur un texte, à la page 12. :: <i>een vraag over de tekst op bladzijde 12</i>.","Elle répond à une question de la page 12. :: Répondre : <i>antwoord</i> ; elle dit <i>vraag</i>.","Elle a reçu douze pages de trop. :: <i>op bladzijde 12</i> : à la page 12.","Elle écrit un texte de douze pages. :: <i>op bladzijde</i> : à la page."),
 Tn("Tu la rappelles. Elle parle trop vite. Demande-lui, en la vouvoyant, de parler un peu plus lentement. Commence par <i>Kan u</i>.","Kan u een beetje {trager/langzamer} spreken / Kan u een beetje {trager/langzamer} praten","L'infinitif ferme la phrase : <i>Kan u een beetje trager spreken?</i>",{err:[['kan u een beetje sneller spreken','sneller : plus vite.'],['kan u spreken een beetje trager','L\'infinitif va à la fin.']],h:['Plus lentement : <i>trager</i> ou <i>langzamer</i>.']}),
 Q("Elle dit un mot que tu entends très bien, sans en connaître le sens.","<i>Sorry, wat betekent dat woord?</i> :: Tu demandes le sens.","<i>Sorry, ik versta u niet.</i> :: Tu entends très bien : ce n'est pas un problème de son.","<i>Sorry, hoe spelt u dat?</i> :: L'orthographe ne donne pas le sens.","<i>Sorry, kan u luider spreken?</i> :: Plus fort : inutile."),
 R("Laisse une note en néerlandais à ta collègue Karin : 35 à 50 mots. Qui a appelé, son métier, son entreprise, son adresse, le motif, jusqu'à quelle heure elle est au bureau.",["Troisième personne : <i>is, werkt, heeft</i>","<i>bij</i> + entreprise, <i>in</i> + ville, <i>op</i> bladzijde","Nom écrit en un mot","Pas d'article devant <i>boekhouder</i>"],"<i>Dag Karin, Femke Vandenbroucke heeft een vraag over de tekst op bladzijde 12. Ze is boekhouder en ze werkt bij Claes. Het adres is Kerkstraat 14, 9000 Gent. Ze is op kantoor tot vijf uur. Tot straks! Thomas</i>")],
 fin:"Au téléphone, fais épeler, fais ralentir, puis reformule : trois phrases apprises par cœur suffisent."}
]},
/* ---------------------------------------------------------------- 3 */
{id:'n3',ref:'Syllabus p. 105-111',t:'Le présent',but:"Conjuguer n'importe quel verbe du cours sans hésiter : trouver le sujet, corriger le radical, poser la bonne terminaison.",
n:[
{t:'Les pronoms sujets',
 av:Q("<i>Ze werken in Gent.</i> Qui travaille ?","plusieurs personnes :: <i>werk<b>en</b></i> : pluriel. <i>ze</i> veut dire ici « ils » ou « elles ».","une femme :: Il faudrait <i>Ze werk<b>t</b></i>.","une personne que je vouvoie :: Ce serait <i>U werkt</i>.","on ne peut pas savoir :: Si : la terminaison du verbe tranche."),
 c:`${tab(['Singulier','Pluriel'],[['<i>ik</i> : je','<i>we / wij</i> : nous'],['<i>je / jij</i> : tu','<i>jullie</i> : vous, à plusieurs'],['<i>u</i> : vous de politesse','<i>u</i> : pareil au pluriel'],['<i>hij</i> : il ; <i>ze / zij</i> : elle ; <i>het</i> : neutre','<i>ze / zij</i> : ils, elles']])}<ul><li><b>Formes accentuées</b> <i>jij, zij, wij</i> : pour insister (<i>Kom jij ook mee?</i>) ou opposer (<i>Zij wel, maar wij niet</i>). Sinon, à l'oral : <i>je, ze, we</i>.</li><li><b>u</b> se conjugue comme <i>hij</i>, même s'il désigne plusieurs personnes.</li><li><b>ze</b> est singulier ou pluriel : c'est le verbe qui le dit.</li></ul><p class="ex">Trouver le sujet : <i>wie</i> ou <i>wat</i> + verbe ? <i>De kinderen spelen buiten.</i> <i>Wie spelen?</i> De kinderen, donc <i>ze</i>, pluriel.</p><p class="pg">« Vous » a deux traductions : <i>u</i> (politesse, verbe en <b>-t</b>) et <i>jullie</i> (plusieurs personnes que tu tutoies, verbe à l'infinitif).</p>`,
 q:[tr("Remplace par le bon pronom sujet.",`Dit is Karim, mijn collega. * woont in Namen.|hij|Un homme : hij.
Dit is mijn zus Lotte. * studeert in Gent.|{ze/zij}|Une femme, verbe en -t : ze.
Karin en Paul zijn docenten. * geven les in Utrecht.|{ze/zij}|Plusieurs personnes, verbe en -en : ze.
Mevrouw De Smet, hebt * een minuut?|u|mevrouw : vouvoiement.
Mijn naam is Ning en * kom uit China.|ik|Le verbe kom, sans -t : ik.
Nele en Wout, komen * uit Brugge?|jullie|Deux personnes que l'on tutoie, verbe au pluriel.
Mijn broer en ik wonen in Luik. * hebben een groot huis.|{we/wij}|Mon frère et moi : nous.
Tom, kom * ook mee?|{jij/je}|Tutoiement ; le verbe n'a pas de -t devant je, jij.`),
 kl("<i>ze</i> : elle, ou ils / elles ?","elle|ils, elles",`0|<i>Ze woont in Gent.</i>|Verbe en -t : singulier.
0|<i>Is ze thuis?</i>|is : singulier.
0|<i>Ze heeft een vraag.</i>|heeft : singulier.
0|<i>Morgen werkt ze niet.</i>|Verbe en -t : singulier.
1|<i>Ze wonen in Gent.</i>|Verbe à l'infinitif : pluriel.
1|<i>Zijn ze thuis?</i>|zijn : pluriel.
1|<i>Ze hebben een vraag.</i>|hebben : pluriel.
1|<i>Morgen werken ze niet.</i>|Verbe à l'infinitif : pluriel.`),
 qs(`Tu parles à deux clients que tu vouvoies : « Vous parlez français ? »|<i>Spreekt u Frans?</i> :: <b>u</b> vaut aussi pour plusieurs personnes, verbe en -t.|<i>Spreken u Frans?</i> :: <b>u</b> commande toujours le singulier.|<i>Spreken jullie Frans?</i> :: Correct, mais tu les tutoierais.|<i>Spreek u Frans?</i> :: Avec <i>u</i>, le -t reste en question.
Tu parles à deux amis : « Vous venez aussi ? »|<i>Komen jullie ook?</i> :: Plusieurs personnes tutoyées.|<i>Komt u ook?</i> :: Vouvoiement.|<i>Komt jullie ook?</i> :: <i>jullie</i> + infinitif.|<i>Kom je ook?</i> :: Une seule personne.
« Elle, oui, mais nous, non. » Quelles formes ?|<i>Zij wel, maar wij niet.</i> :: Opposition : formes accentuées.|<i>Ze wel, maar we niet.</i> :: Les formes courtes ne supportent pas l'accent.|<i>Haar wel, maar ons niet.</i> :: Ce ne sont pas des sujets.|<i>Zij wel, maar jullie niet.</i> :: <i>jullie</i> : vous.`)]},
{t:'Radical + t : la formule',
 av:Q("<i>werken</i> : quelle forme avec <i>mijn buurman</i> ?","<i>werkt</i> :: Mon voisin = <i>hij</i> : radical <i>werk</i> + t.","<i>werk</i> :: La forme de <i>ik</i>.","<i>werken</i> :: La forme du pluriel.","<i>werkent</i> :: On enlève <i>-en</i> avant d'ajouter le -t."),
 c:`${tab(['Sujet','Forme','Exemple'],[['<i>ik</i>','radical','<i>ik werk</i>'],['<i>jij, u, hij, ze, het</i>','radical + t','<i>hij werk<b>t</b></i>'],['<i>we, jullie, ze</i>','infinitif','<i>we werk<b>en</b></i>']])}<p>Le <b>radical</b> est l'infinitif sans <i>-en</i>. C'est aussi l'impératif : <i>Lees!</i></p><p>Le présent sert pour ce qui se passe maintenant (<i>Jan telefoneert</i>), une habitude (<i>Hij staat elke dag om vijf uur op</i>), une vérité générale (<i>Een leraar geeft les</i>) et une action commencée qui dure encore : <i>We wachten <b>nu al drie weken</b></i>.</p><p class="ex"><i>De buurman (drinken) koffie.</i> 1. Sujet : <i>de buurman</i>, donc <i>hij</i>. 2. Radical : <i>drink</i>. 3. Terminaison : -t. <i>De buurman drink<b>t</b> koffie.</i></p><p class="pg">« Nous attendons depuis trois semaines » : présent en français, présent en néerlandais, avec <i>al</i>. N'ajoute pas de préposition pour « depuis ».</p>`,
 q:[cj(reg('reg'),['ik','jij','u','hij','wij']),
 O("Remets la méthode dans l'ordre.",["Trouver le sujet : <i>wie</i> ou <i>wat</i> + verbe ?","Enlever <i>-en</i> à l'infinitif","Corriger l'orthographe du radical (v/f, z/s, voyelle, consonne double)","Ajouter la terminaison qui correspond au sujet","Vérifier si <i>je</i> ou <i>jij</i> se trouve derrière le verbe"],"Sujet, radical brut, radical corrigé, terminaison, contrôle de l'inversion : cinq gestes, toujours dans cet ordre."),
 kl("Pourquoi le présent ?","maintenant|habitude|vérité générale|commencé, dure encore",`0|<i>Stil! De baby slaapt.</i>|Au moment où l'on parle.
0|<i>Ik kan niet komen: ik werk nu.</i>|nu : maintenant.
1|<i>Elke maandag speelt ze tennis.</i>|elke maandag : une habitude.
1|<i>Hij drinkt altijd koffie zonder suiker.</i>|altijd : toujours.
2|<i>Een kok werkt in een restaurant.</i>|Vrai pour tous les cuisiniers.
2|<i>In België spreken we drie talen.</i>|Un fait général.
3|<i>Ik wacht al een uur op de bus.</i>|al een uur : depuis une heure.
3|<i>We wonen al tien jaar in Mons.</i>|al tien jaar : depuis dix ans.`),
 cj(reg('reg'),['jij','u','hij','wij'])]},
{t:'Radical en -t ou en -d',
 av:Q("<i>hij (vinden) de les leuk</i>","<i>hij vindt</i> :: Radical <i>vind</i> + t. On écrit <b>dt</b>, on prononce [t].","<i>hij vind</i> :: On entend [t], mais il faut écrire la terminaison.","<i>hij vint</i> :: Le <i>d</i> du radical ne disparaît pas.","<i>hij vindet</i> :: Pas de <i>e</i> entre les deux."),
 c:`<p>Le mot néerlandais ne finit jamais par <b>deux consonnes identiques</b>. Deux radicaux, deux conséquences :</p>${tab(['Radical','hij','Pourquoi'],[['en <b>-t</b> : <i>wacht</i>','<i>hij wacht</i>','le t est déjà là : rien à ajouter'],['en <b>-t</b> : <i>praat</i>','<i>hij praat</i>','idem'],['en <b>-d</b> : <i>vind</i>','<i>hij vind<b>t</b></i>','d et t sont deux lettres différentes : on ajoute'],['en <b>-d</b> : <i>rijd</i>','<i>hij rijd<b>t</b></i>','idem']])}<p>Test infaillible pour <b>-dt</b> : remplace par <i>werken</i>. <i>Hij werk<b>t</b></i> : donc <i>hij vind<b>t</b></i>. <i>Ik werk</i> : donc <i>ik vind</i>.</p><p class="ex"><i>Frank (rijden) naar Gent.</i> Radical <i>rijd</i>, sujet <i>hij</i> : + t. <i>Frank rij<b>dt</b> naar Gent.</i> <i>Nico (wachten).</i> Radical <i>wacht</i>, déjà en -t : <i>Nico wacht.</i></p><p class="pg">L'oreille ne sert à rien ici : <i>vind</i> et <i>vindt</i> se prononcent pareil. Seul le sujet décide.</p>`,
 q:[cj(reg('td'),['ik','jij','u','hij','inv']),
 qt("Choisis la forme correcte.",`Mijn broer * een nieuwe fiets.|vindt :: Radical <i>vind</i> + t.|vind :: Il manque la terminaison.|vint :: Le d du radical reste.
Hij * op je vraag.|antwoordt :: Radical <i>antwoord</i> + t.|antwoord :: Il manque la terminaison.|antwoort :: Le d du radical reste.
Mijn moeder * op de trein.|wacht :: Le radical finit déjà par -t.|wachtt :: Jamais deux t à la fin.|wachtet :: Pas de e.
Ik * moe van dat werk.|word :: <i>ik</i> : radical seul.|wordt :: Le -t n'est pas pour <i>ik</i>.|wort :: Le d du radical reste.
Het * laat.|wordt :: <i>het</i> : radical <i>word</i> + t.|word :: Il manque la terminaison.|wort :: Le d du radical reste.
Jij * veel met klanten.|praat :: Le radical finit déjà par -t.|praatt :: Jamais deux t à la fin.|prat :: La voyelle est longue : aa.
Ik * van muziek.|houd :: <i>ik</i> : radical seul ; <i>hou</i> est admis aussi.|houdt :: Le -t n'est pas pour <i>ik</i>.|hout :: Ce mot veut dire « bois ».`),
 ju(`+Hij rijdt naar het werk.|Radical rijd + t.
-Hij rijd naar het werk.|Il manque le -t : Hij rijdt.
+Ze wacht op de bus.|Radical en -t : rien à ajouter.
-Ze wachtt op de bus.|Jamais deux t à la fin.
+Ik vind het leuk.|ik : radical seul.
-Ik vindt het leuk.|ik : pas de -t. Ik vind het leuk.
+Het wordt koud.|het : radical word + t.
-Het kostt tien euro.|Radical en -t : Het kost tien euro.
+De film start om acht uur.|Radical en -t : rien à ajouter.
-Ze antwoord op mijn vraag.|ze + verbe : antwoordt.`)]},
{t:'v devient f, z devient s',
 av:Q("<i>ik (blijven) thuis</i>","<i>ik blijf</i> :: En fin de syllabe, <i>v</i> devient <i>f</i>.","<i>ik blijv</i> :: Aucun mot néerlandais ne finit par <i>v</i>.","<i>ik blijven</i> :: La forme du pluriel.","<i>ik blijft</i> :: Pas de -t avec <i>ik</i>."),
 c:`<p>Jamais de <b>v</b> ni de <b>z</b> à la fin d'une syllabe. Dès que <i>-en</i> tombe, la consonne se retrouve au bout : elle se durcit.</p>${tab(['Infinitif','ik','hij','we'],[['blij<b>v</b>en','blij<b>f</b>','blij<b>f</b>t','blij<b>v</b>en'],['schrij<b>v</b>en','schrij<b>f</b>','schrij<b>f</b>t','schrij<b>v</b>en'],['le<b>z</b>en','lee<b>s</b>','lee<b>s</b>t','le<b>z</b>en'],['rei<b>z</b>en','rei<b>s</b>','rei<b>s</b>t','rei<b>z</b>en']])}<p>Le changement touche le <b>radical</b>, donc aussi la forme en -t : <i>hij blij<b>f</b>t</i>. Au pluriel, la consonne n'est plus en fin de syllabe (<i>blij-ven</i>) : v et z reviennent.</p><p class="ex"><i>Lotte (verhuizen) naar Brugge.</i> Sans <i>-en</i> : <i>verhuiz</i>. z devient s : <i>verhuis</i>. Sujet <i>ze</i> : + t. <i>Lotte verhui<b>s</b>t naar Brugge.</i></p><p class="pg">✗ <i>hij blijvt</i>, ✗ <i>hij leezt</i> : le v ou le z devant un -t est toujours une faute.</p>`,
 q:[cj(reg('vz'),['ik','jij','hij','wij','inv']),
 kl("Quelle lettre écris-tu ?","f|v|s|z",`0|ik schrij…|Fin de mot : f.
0|hij blij…t|Fin de radical : f.
0|jij gee…t|Fin de radical : f.
1|we schrij…en|Début de syllabe schrij-ven : v.
1|jullie blij…en|Début de syllabe : v.
2|ik lee…|Fin de mot : s.
2|ze rei…t|Fin de radical : s.
2|hij verlie…t|Fin de radical : s.
3|we le…en|Début de syllabe le-zen : z.
3|ze kie…en|Début de syllabe : z.`,6),
 cj(reg('vz'),['ik','jij','u','hij'])]},
{t:'Voyelle longue, consonne double',
 av:Q("<i>ik (spreken) Frans</i>","<i>ik spreek</i> :: La voyelle de <i>spre-ken</i> est longue. Pour qu'elle le reste en syllabe fermée, on la double.","<i>ik sprek</i> :: On lirait un e court.","<i>ik spreken</i> :: La forme du pluriel.","<i>ik sprekk</i> :: Jamais deux consonnes identiques à la fin."),
 c:`<p>L'orthographe protège le <b>son</b> de l'infinitif.</p>${tab(['Dans l\'infinitif','Sans -en','Exemples'],[['voyelle <b>longue</b> en syllabe ouverte : <i>spre-ken</i>','on <b>double la voyelle</b>','<i>ik spr<b>ee</b>k, ik w<b>oo</b>n, ik sl<b>aa</b>p, ik st<b>uu</b>r</i>'],['voyelle <b>courte</b> et consonne double : <i>pak-ken</i>','<b>une seule consonne</b>','<i>ik pa<b>k</b>, ik re<b>n</b>, ik zi<b>t</b></i>'],['<b>e muet</b> : <i>wan-de-len</i>','rien ne change','<i>ik wandel, het regent</i>'],['ie, oe, ij, ui, eu, ou','rien ne change','<i>ik zoek, ik kijk, ik ruik</i>']])}<p class="ex"><i>bestellen</i> : consonne double, donc voyelle courte : <i>ik bestel, hij bestelt</i>. <i>betalen</i> : <i>be-ta-len</i>, voyelle longue : <i>ik bet<b>aa</b>l, hij betaalt</i>.</p><p class="pg"><i>komen</i> est l'exception : <i>ko-men</i>, mais <i>ik <b>kom</b>, hij <b>komt</b></i>. Et <i>luisteren, tekenen, wandelen, regenen</i> ne doublent rien : <i>ik luister</i>, jamais ✗ <i>luisteer</i>.</p>`,
 q:[cj(reg('vow','cons'),['ik','jij','hij','wij']),
 X(()=>{const n=t=>sh(reg(t).filter(i=>!muet.test(i)&&i!=='komen'&&!/^(geven|leven|lezen)$/.test(i))),x=[...n('vz').slice(0,1).map(i=>[0,i]),...n('vow').slice(0,ri(1,2)).map(i=>[1,i]),...n('cons').slice(0,ri(1,2)).map(i=>[2,i]),...n('reg').slice(0,1).map(i=>[3,i])];return K("Que devient le radical quand <i>-en</i> tombe ?","v ou z change|la voyelle double|une consonne tombe|rien",...sh(x).map(([k,i])=>`${k} ${i} :: ik ${VN.find(v=>v[0]===i)[1]}`))}),
 td(`Je parle français.|Ik spreek Frans|spre-ken : voyelle longue, on double.
Il paie le café.|Hij betaalt de koffie|be-ta-len : betaal + t.
Elle habite à Gand.|Ze woont in Gent / Zij woont in Gent|wo-nen : woon + t.
Je commande une pizza.|Ik bestel een pizza|Consonne double : une seule.
Nous achetons du pain.|We kopen brood / Wij kopen brood|Pluriel : infinitif.
Il écoute la radio.|Hij luistert naar de radio|e muet : luister + t. luisteren naar.
J'apprends le néerlandais.|Ik leer Nederlands|le-ren : leer.
Elle vient de Bruges.|Ze komt uit Brugge / Zij komt uit Brugge|Exception : kom, une seule voyelle.
Il dort bien.|Hij slaapt goed|sla-pen : slaap + t.`)]},
{t:'Je ou jij derrière le verbe : le -t tombe',
 av:Q("« Travailles-tu le lundi ? »","<i>Werk jij op maandag?</i> :: Devant <i>je</i> ou <i>jij</i>, le -t tombe.","<i>Werkt jij op maandag?</i> :: Le -t tombe devant <i>jij</i>.","<i>Werken jij op maandag?</i> :: L'infinitif sert au pluriel.","<i>Doe jij werken op maandag?</i> :: Calque de l'anglais : pas d'auxiliaire en néerlandais."),
 c:`<p>Quand <b>je / jij</b> passe derrière le verbe, la terminaison -t disparaît. Avec tous les autres sujets, elle reste.</p>${tab(['Sujet devant','Sujet derrière'],[['<i>Jij werk<b>t</b>.</i>','<i>Werk jij? Waarom werk je? Morgen werk je.</i>'],['<i>U werk<b>t</b>.</i>','<i>Werk<b>t</b> u?</i>'],['<i>Hij vind<b>t</b> …</i>','<i>Vind<b>t</b> hij …?</i>'],['<i>Jij wacht.</i>','<i>Wacht jij?</i> (ce t appartient au radical)']])}<p>L'inversion ne vient pas que des questions : tout élément placé en tête pousse le sujet derrière le verbe. <i>Nu <b>werk je</b> thuis.</i></p><p class="ex"><i>Welk boek (lezen) je?</i> Radical <i>lees</i>. <i>je</i> est derrière : pas de -t. <i>Welk boek <b>lees</b> je?</i></p><p class="pg">Le syllabus (p. 108) imprime « VIND hij de les leuk? » : c'est une erreur. Avec <i>hij</i>, le -t reste : <i>Vind<b>t</b> hij de les leuk?</i></p>`,
 q:[cj(reg('reg','vow','cons','vz','td'),['inv','inv','u','hij','jij']),
 kl("Le -t : présent ou absent ?","avec -t|sans -t",`1|<i>Woon… je in Gent?</i>|je derrière le verbe.
1|<i>Waarom lach… jij?</i>|jij derrière le verbe.
1|<i>Morgen begin… je om acht uur.</i>|je derrière le verbe, même sans question.
1|<i>Ik kom… uit Mons.</i>|ik : radical seul.
0|<i>Woon… u in Gent?</i>|u garde le -t.
0|<i>Waarom lach… hij?</i>|hij garde le -t.
0|<i>Je begin… om acht uur.</i>|je devant le verbe : -t.
0|<i>Morgen begin… ze om acht uur.</i>|ze, singulier : -t.
0|<i>Spreek… jouw collega Frans?</i>|Sujet : jouw collega, donc hij ou ze.`),
 td(`Travailles-tu à la maison ?|Werk {jij/je} thuis|je, jij derrière le verbe : pas de -t.
Cherchez-vous la gare ? (politesse)|Zoekt u het station|u : le -t reste.
Attends-tu le bus ?|Wacht {jij/je} op de bus|Le t appartient au radical wacht. wachten op.
Pourquoi restes-tu à la maison ?|Waarom blijf {jij/je} thuis|blijven : blijf, sans -t devant je.
Trouve-t-il la leçon chouette ?|Vindt hij de les leuk|hij : le -t reste, donc -dt.
Quel livre lis-tu ?|Welk boek lees {jij/je}|lezen : lees, sans -t devant je. het boek : welk.
Buvez-vous du café ? (politesse)|Drinkt u koffie|u : le -t reste.`,'Pose la question en néerlandais.')]},
{t:'zijn, hebben et les verbes courts',
 av:Q("« Avez-vous une question, madame ? »","<i>Hebt u een vraag?</i> ou <i>Heeft u een vraag?</i> :: Les deux formes sont admises avec <i>u</i>.","<i>Heb u een vraag?</i> :: La forme sans -t est réservée à <i>je, jij</i>.","<i>Hebben u een vraag?</i> :: <i>u</i> commande le singulier.","<i>Bent u een vraag?</i> :: « Êtes-vous une question ? »"),
 c:`${tab(['','zijn','hebben'],[['<i>ik</i>','ben','heb'],['<i>jij</i>','bent (ben je?)','hebt (heb je?)'],['<i>u</i>','bent (bent u?)','hebt ou heeft'],['<i>hij, ze, het</i>','<b>is</b>','<b>heeft</b>'],['<i>we, jullie, ze</i>','zijn','hebben']])}<p>Infinitifs en <b>-n</b> : le radical finit par une voyelle.</p>${tab(['','ik','hij','we'],[['gaan','ga','ga<b>a</b>t','gaan'],['staan, verstaan','sta, versta','sta<b>a</b>t, versta<b>a</b>t','staan, verstaan'],['slaan','sla','sla<b>a</b>t','slaan'],['doen','doe','doet','doen'],['zien','zie','ziet','zien']])}<p class="ex"><i>Wat (doen) je dit weekend?</i> <i>je</i> est derrière : <i>Wat <b>doe</b> je dit weekend?</i> <i>Mijn zus (gaan) naar Gent</i> : <i>ze ga<b>a</b>t</i>.</p><p class="pg">Devant le -t, la voyelle double : <i>ik ga</i>, mais <i>hij ga<b>a</b>t</i>. Et le tableau du syllabus (p. 107) met <i>verstaan</i> dans la colonne de <i>slaan</i> : lis <i>we <b>slaan</b></i>.</p>`,
 q:[cj(['zijn','hebben'],['ik','jij','inv','u','hij','wij']),cj(['gaan','staan','verstaan','slaan','doen','zien'],['ik','jij','inv','u','hij','wij']),
 qt("Choisis la forme correcte.",`Hoe laat * het?|is :: <i>het</i> : is.|bent :: Pour <i>jij</i> et <i>u</i>.|zijn :: Pour le pluriel.
Mijn ouders * twee katten.|hebben :: Pluriel.|heeft :: Singulier.|hebt :: Pour <i>jij</i> et <i>u</i>.
Lotte * drie kinderen.|heeft :: Troisième personne du singulier.|hebt :: Pour <i>jij</i> et <i>u</i>.|heb :: Pour <i>ik</i>.
Waar * je naartoe?|ga :: <i>je</i> derrière le verbe : pas de -t.|gaat :: Le -t tombe devant <i>je</i>.|gaan :: Pour le pluriel.
De trein * op spoor 2.|staat :: Radical <i>sta</i> : la voyelle double devant -t.|stat :: Il manque un a.|staan :: Pour le pluriel.
* jij de zus van Karim?|Ben :: <i>jij</i> derrière le verbe.|Bent :: Le -t tombe devant <i>jij</i>.|Is :: Pour <i>hij, ze, het</i>.
Rianne en Niels * broer en zus.|zijn :: Pluriel.|is :: Singulier.|bent :: Pour <i>jij</i> et <i>u</i>.`)]},
{t:'Les verbes modaux',
 av:Q("« Peux-tu venir demain ? »","<i>Kan je morgen komen?</i> :: Modal conjugué d'abord, infinitif à la fin.","<i>Kan je komen morgen?</i> :: L'infinitif ferme la phrase.","<i>Kan je morgen komt?</i> :: Après un modal : l'infinitif.","<i>Kan je morgen te komen?</i> :: Pas de <i>te</i> après un modal."),
 c:`${tab(['','kunnen','willen','mogen','moeten','zullen'],[['<i>ik</i>','kan','wil','mag','moet','zal'],['<i>jij, u</i>','kunt, kan','wilt, wil','mag','moet','zult, zal'],['<i>hij</i>','kan','wil','mag','moet','zal'],['<i>we</i>','kunnen','willen','mogen','moeten','zullen']])}<ul><li><b>kunnen</b> : être capable. <b>mogen</b> : avoir le droit. <b>moeten</b> : devoir. <b>willen</b> : vouloir. <b>zullen</b> : le futur, <i>We zullen zien</i>.</li><li>Le second verbe reste à l'<b>infinitif, à la fin</b> : <i>Ik <b>moet</b> in Leuven <b>overstappen</b>.</i></li></ul><p class="ex"><i>We (kunnen) een pizza (bestellen).</i> <i>We kunnen een pizza bestellen.</i></p><p class="pg">À la troisième personne, <b>pas de -t</b> : <i>hij kan, hij wil, hij mag, hij zal</i>. ✗ <i>hij kant</i>, ✗ <i>hij wilt</i>. Ces formes ne figurent pas p. 107-111, mais elles reviennent dans tout le document Taalhandelingen.</p>`,
 q:[cj(['kunnen','willen','mogen','zullen'],['ik','jij','inv','hij','wij']),
 mo(`Je dois changer de train à Louvain.|sujet en tête|ik moet in_Leuven overstappen|Modal en deuxième position, infinitif à la fin.
Demain, je peux faire la grasse matinée.|commence par le temps|morgen kan ik uitslapen|Le temps en tête : le sujet passe après le verbe.
Nous pouvons commander une pizza.||we kunnen een_pizza bestellen|Modal en deuxième position, infinitif à la fin.
Je veux perdre quelques kilos.||ik wil een_paar_kilo's kwijt|kwijt willen : vouloir se débarrasser de. Pas d'infinitif ici.
Tu dois faire un peu attention.||je moet een_beetje opletten|Modal en deuxième position, infinitif à la fin.
Où puis-je trouver un guichet ?||waar kan ik een_loket vinden|Mot interrogatif, modal, sujet, infinitif à la fin.`),
 kl("Quel modal convient ?","kunnen|mogen|moeten|willen",`0|<i>Hij … drie talen spreken.</i>|Une capacité.
0|<i>Ik … niet zwemmen: ik leer het nu.</i>|Une capacité.
1|<i>… ik binnenkomen, mevrouw?</i>|Une permission.
1|<i>Hier … je niet roken.</i>|Une interdiction : ne pas avoir le droit.
2|<i>De trein vertrekt om zes uur: we … nu gaan.</i>|Une obligation.
2|<i>Ik heb geen brood meer: ik … naar de winkel.</i>|Une nécessité.
3|<i>Ik heb dorst: ik … een cola, alstublieft.</i>|Un souhait.
3|<i>Ze … dokter worden: dat is haar droom.</i>|Un souhait.`)]}
],
cas:[
{t:"Une semaine chez Wout",
 x:"<p>Wout, collègue de Gand, t'écrit pour organiser ta visite. Son message est arrivé sans les terminaisons : à toi de conjuguer.</p><p><i>Hoi! Mijn dag (1. beginnen) om zeven uur. Ik (2. ontbijten) met twee boterhammen. Mijn vrouw (3. rijden) met de auto, maar ik (4. nemen) de trein. De trein (5. zijn) altijd op tijd. En jij, hoe (6. komen) je naar het werk? (7. hebben) je een auto?</i></p>",
 et:[
 Tn("1. <i>Mijn dag ______ (beginnen) om zeven uur.</i>","begint","Sujet : <i>mijn dag</i>, troisième personne. Consonne double, une seule : <i>begin</i> + t.",{err:[['beginnt','Une seule consonne en fin de syllabe.'],['begin','Il manque la terminaison.']]}),
 Tn("2. <i>Ik ______ (ontbijten) met twee boterhammen.</i>","ontbijt","Radical <i>ontbijt</i> : le t en fait partie.",{err:[['ontbij','Le t appartient au radical : ontbijt-en.'],['ontbijtt','Jamais deux t à la fin.']]}),
 Tn("3. <i>Mijn vrouw ______ (rijden) met de auto.</i>","rijdt","Radical <i>rijd</i> + t.",{err:[['rijd','Il manque la terminaison : radical en -d, on ajoute -t.'],['rijt','Le d du radical reste.']]}),
 Tn("4. <i>Ik ______ (nemen) de trein.</i>","neem","<i>ne-men</i> : voyelle longue, on la double. <i>ik</i> : radical seul.",{err:[['nem','On lirait un e court : double la voyelle.'],['neemt','Avec ik, le radical seul.']]}),
 K("5, 6 et 7 : quelle forme ?","is|zijn|kom|komt|heb|hebt","0 De trein (5) altijd op tijd. :: Singulier : <i>is</i>.","2 Hoe (6) je naar het werk? :: <i>je</i> derrière le verbe : <i>kom</i>.","4 (7) je een auto? :: <i>je</i> derrière le verbe : <i>heb</i>."),
 Q("Tu veux renvoyer la question : « À quelle heure commence ta journée ? »","<i>Hoe laat begint jouw dag?</i> :: Sujet <i>jouw dag</i>, troisième personne : le -t reste.","<i>Hoe laat begin jouw dag?</i> :: Le -t ne tombe que devant <i>je</i> et <i>jij</i>. Ici, le sujet est <i>dag</i>.","<i>Hoe laat beginnen jouw dag?</i> :: <i>dag</i> est au singulier.","<i>Hoe laat jouw dag begint?</i> :: Dans une question, le verbe suit le mot interrogatif."),
 R("Réponds à Wout : raconte ta journée type en 70 à 90 mots. Au moins huit verbes au présent, dont trois à la première personne avec changement d'orthographe, un verbe en -aan ou en -oen, et une phrase qui commence par l'heure.",["<i>ik</i> + radical, sans -t","Orthographe du radical : <i>neem, eet, praat, lees, blijf</i>…","Heure en tête : verbe en deuxième position, puis sujet","<i>vertrekken, studeren, gaan</i> avec la bonne préposition","Une question finale sans -t devant <i>je</i>"],"<i>Dag Wout! Om zeven uur word ik wakker. Ik neem een douche en ik eet een boterham met confituur. Daarna drink ik een kopje koffie. Om acht uur vertrek ik naar de universiteit. Ik neem de bus. De les begint om half negen. 's Middags eet ik in de cafetaria en praat ik met vrienden. Om vier uur stoppen de lessen. 's Avonds maak ik mijn huiswerk en lees ik een boek. Om elf uur ga ik slapen. En jij, wat doe je 's avonds?</i>")],
 fin:"Cinq gestes : sujet, radical brut, orthographe, terminaison, inversion. L'erreur vient presque toujours du geste qu'on a sauté."},
{t:"Relire l'e-mail de Karim avant l'envoi",
 x:"<p>Karim, stagiaire comme toi, te demande de corriger son message à une cliente.</p><p><i>Goedemorgen mevrouw Claes, ik heet Karim en ik <b>werkt</b> bij Terril. Mijn collega <b>rijd</b> morgen naar Gent. Hij <b>blijvt</b> daar tot vijf uur. <b>Vind</b> u dat goed? De directeur <b>wilt</b> ook komen. Hij <b>spreekt</b> goed Nederlands. <b>Hebt</b> u nog vragen? Tot binnenkort!</i></p>",
 et:[
 M("Quelles formes en gras sont <b>fausses</b> ?","+werkt :: <i>ik werk</i>.","+rijd :: <i>Mijn collega rij<b>dt</b></i>.","+blijvt :: <i>Hij blij<b>f</b>t</i>.","+Vind :: <i>Vind<b>t</b> u</i>.","+wilt :: <i>De directeur wil</i>.","-spreekt :: Correct : <i>hij spreekt</i>.","-Hebt :: Correct : <i>hebt u</i> ou <i>heeft u</i>."),
 Tn("Corrige : <i>Mijn collega rijd morgen naar Gent.</i> Écris seulement le verbe.","rijdt","<i>collega</i> : troisième personne. Radical en -d + t.",{err:[['rijden','Un seul collègue : singulier.'],['rijt','Le d du radical reste.']]}),
 Tn("Corrige : <i>Hij blijvt daar tot vijf uur.</i> Écris seulement le verbe.","blijft","v devient f en fin de radical, puis -t.",{err:[['blijf','Avec hij, il faut le -t.']]}),
 Q("Pourquoi faut-il <i>Vindt u dat goed?</i> et non <i>Vind u</i> ?","Le -t ne tombe que devant <i>je</i> et <i>jij</i>. :: Avec <i>u</i>, il reste.","Parce que la phrase est une question. :: <i>Vind je dat goed?</i> est aussi une question, sans -t.","Parce que <i>u</i> est un pluriel. :: <i>u</i> commande toujours le singulier.","Parce que le radical finit par -d. :: Le radical ne décide pas de la terminaison : le sujet, oui."),
 Tn("Corrige : <i>De directeur wilt ook komen.</i> Écris seulement le verbe.","wil","Modal, troisième personne : pas de -t.",{err:[['willen','Un seul directeur : singulier.']]}),
 Q("Karim ajoute : « Elle comprend très bien le français. »","<i>Ze verstaat heel goed Frans.</i> :: Radical <i>versta</i>, voyelle doublée devant -t.","<i>Ze verstat heel goed Frans.</i> :: Il manque un a.","<i>Ze verstaan heel goed Frans.</i> :: Pluriel : « ils comprennent ».","<i>Ze versta heel goed Frans.</i> :: Il manque le -t."),
 R("Écris à Mme Claes, à la place de Karim, un message correct de 40 à 60 mots : qui tu es, qui vient demain, comment, jusqu'à quand, une question, une formule d'adieu. Vouvoie-la.",["Aucune terminaison fautive : <i>ik</i> sans -t, <i>hij</i> et <i>u</i> avec -t","<i>dt</i> pour <i>rijden</i> ou <i>vinden</i> à la troisième personne","Question avec <i>u</i> : le -t reste","Salutation et adieu formels"],"<i>Goedemorgen, mevrouw Claes. Ik heet Karim en ik werk bij Terril in Bergen. Mijn collega Wout rijdt morgen naar Gent. Hij blijft daar tot vijf uur. Hij spreekt goed Nederlands en hij kent de weg. Vindt u dat goed? Hebt u nog vragen? Ik antwoord graag. Nog een fijne dag en tot binnenkort! Karim</i>")],
 fin:"Relis toujours deux fois : une fois pour le <b>sujet</b> de chaque verbe, une fois pour la <b>position</b> de <i>je</i>."}
]},
/* ---------------------------------------------------------------- 4 */
{id:'n4',ref:'Syllabus p. 111-117',t:'La phrase et les questions',but:"Placer le verbe sans réfléchir, provoquer l'inversion au bon moment et poser toutes les questions d'un entretien.",
n:[
{t:'Le verbe en deuxième position',
 av:Q("Dans <i>Op dinsdag heb ik les</i>, quel élément occupe la première position ?","<i>Op dinsdag</i> :: On compte des <b>groupes</b>, pas des mots. <i>heb</i> est donc bien en deuxième position.","<i>Op</i> :: Une préposition ne se sépare pas de son nom : le groupe est <i>op dinsdag</i>.","<i>heb</i> :: Le verbe est en deuxième position.","<i>ik</i> :: Le sujet vient ici après le verbe."),
 c:`<p>Une seule règle commande la phrase principale : <b>le verbe conjugué est en deuxième position</b>.</p>${tab(['1','2','suite'],[['<i>Ik</i>','<i><b>woon</b></i>','<i>in Brussel.</i>'],['<i>Mijn ouders</i>','<i><b>gaan</b></i>','<i>in juni naar Spanje.</i>'],['<i>Op dinsdag</i>','<i><b>heb</b></i>','<i>ik les.</i>']])}<ul><li>Rien ne se glisse entre le sujet et le verbe : ✗ <i>Ik altijd drink koffie</i>, mais <i>Ik drink altijd koffie</i>.</li><li>Dans la suite, le <b>temps</b> passe avant le <b>lieu</b> : <i>We gaan <b>morgen</b> <b>naar Gent</b></i>. L'ordre complet est temps, manière, lieu.</li><li>Un second verbe à l'infinitif va à la fin : <i>Ik moet morgen <b>werken</b></i>.</li></ul><p class="ex">« Je travaille à Gand le lundi. » 1. <i>Ik</i>. 2. <i>werk</i>. Suite, temps puis lieu : <i>op maandag in Gent</i>. <i>Ik werk op maandag in Gent.</i></p><p class="pg">Le français met volontiers le lieu avant le temps (« à Gand le lundi »). Traduire mot à mot donne ✗ <i>Ik werk in Gent op maandag</i>. Le document Taalhandelingen écrit pourtant <i>Ik neem de trein in Hasselt om halfzeven</i> : temps avant lieu est la règle par défaut, pas un absolu.</p>`,
 q:[mo(`Elle travaille à Gand le lundi.|commence par le sujet|ze werkt op_maandag in_Gent|Verbe en deuxième position, puis temps avant lieu.
Je bois toujours du café.|commence par le sujet|ik drink altijd koffie|Rien entre le sujet et le verbe : altijd vient après.
Mes parents vont en Espagne en juin.|commence par le sujet|mijn_ouders gaan in_juni naar_Spanje|Temps avant lieu.
J'habite à Bruxelles depuis trois ans.|commence par le sujet|ik woon al_drie_jaar in_Brussel|Temps avant lieu.
Nous prenons chaque jour le train pour Louvain.|commence par le sujet|we nemen elke_dag de_trein naar_Leuven|Verbe en deuxième position, temps, puis le reste.
Il doit travailler demain.|commence par le sujet|hij moet morgen werken|Modal en deuxième position, infinitif à la fin.
Karin est au bureau jusqu'à cinq heures.|commence par le sujet|Karin is tot_vijf_uur op_kantoor|Temps avant lieu.`),
 X(()=>{const[p,a,w,...b]=pk(li(`<i>Mijn nieuwe collega uit Gent werkt op maandag.</i>|<i>Mijn nieuwe collega uit Gent</i>|Tout le groupe sujet.|<i>Mijn</i>|<i>Mijn nieuwe collega</i>|<i>werkt</i>
<i>Elke woensdag volg ik een cursus.</i>|<i>Elke woensdag</i>|Un seul groupe de temps.|<i>Elke</i>|<i>volg</i>|<i>ik</i>
<i>Aan haar heb ik het geheim verteld.</i>|<i>Aan haar</i>|Le COI, préposition comprise.|<i>Aan</i>|<i>ik</i>|<i>het geheim</i>
<i>Zondagmorgen hebben we een brunch.</i>|<i>Zondagmorgen</i>|Un complément de temps.|<i>we</i>|<i>hebben</i>|<i>een brunch</i>
<i>In het centrum van Mons woont mijn zus.</i>|<i>In het centrum van Mons</i>|Tout le groupe de lieu.|<i>In het centrum</i>|<i>mijn zus</i>|<i>woont</i>`));return Q(`Quel groupe occupe la première position ?<p>${p}</p>`,`${a} :: ${w}`,...b.map(x=>`${x} :: ${/^<i>(werkt|volg|hebben|woont)</.test(x)?'C\'est le verbe : deuxième position.':'Regarde ce qui précède le verbe, en entier.'}`))}),
 ju(`+Ik drink altijd koffie.|Verbe juste après le sujet.
-Ik altijd drink koffie.|Rien entre le sujet et le verbe : Ik drink altijd koffie.
+We gaan morgen naar Gent.|Temps avant lieu.
-We gaan naar Gent morgen.|Temps avant lieu : We gaan morgen naar Gent.
+Op dinsdag heb ik les.|Un groupe, le verbe, le sujet.
-Op dinsdag ik heb les.|Le verbe serait en troisième position : Op dinsdag heb ik les.
+Hij moet morgen werken.|Infinitif à la fin.
-Hij moet werken morgen.|L'infinitif ferme la phrase : Hij moet morgen werken.
+Mijn broer speelt elke zaterdag voetbal.|Temps, puis le reste.`)]},
{t:"Autre chose en tête : l'inversion",
 av:Q("« Demain, je travaille à la maison. »","<i>Morgen werk ik thuis.</i> :: <i>Morgen</i> prend la première place, le verbe garde la deuxième, le sujet passe derrière.","<i>Morgen ik werk thuis.</i> :: Le verbe serait en troisième position : l'erreur francophone par excellence.","<i>Morgen, ik werk thuis.</i> :: La virgule n'y change rien.","<i>Morgen thuis werk ik.</i> :: Un seul élément devant le verbe."),
 c:`<p>Si autre chose que le sujet prend la première place, <b>le sujet passe juste après le verbe</b>.</p>${tab(['1','2','sujet','suite'],[['<i>Morgen</i>','<i><b>werk</b></i>','<i>ik</i>','<i>thuis.</i> (temps en tête)'],['<i>Mosselen</i>','<i><b>eet</b></i>','<i>Michel</i>','<i>niet graag.</i> (COD en tête)'],['<i>Aan haar</i>','<i><b>heb</b></i>','<i>ik</i>','<i>het geheim verteld.</i> (COI en tête)'],['<i>In Gent</i>','<i><b>woont</b></i>','<i>mijn zus.</i>','(lieu en tête)']])}<p>Mettre un élément en tête, c'est le souligner. Ce n'est jamais obligatoire.</p><p class="ex"><i>Je begint om acht uur.</i> Je mets l'heure en tête : <i>Om acht uur</i>. Verbe, puis sujet : <i>begin je</i>. Et comme <i>je</i> suit le verbe, le -t tombe : <i>Om acht uur <b>begin je</b>.</i></p><p class="pg">Deux règles s'enchaînent : l'inversion déplace <i>je</i>, et ce déplacement supprime le -t. <i>Morgen <b>ga je</b></i>, mais <i>Morgen <b>gaat hij</b></i>.</p>`,
 q:[td(`<i>Ik werk morgen thuis.</i> (Morgen …)|Morgen werk ik thuis|Temps en tête, verbe, sujet.
<i>We eten 's middags warm.</i> ('s Middags …)|'s Middags eten {we/wij} warm|Temps en tête, verbe, sujet.
<i>Ze neemt elke dag de bus.</i> (Elke dag …)|Elke dag neemt {ze/zij} de bus|Le -t reste avec ze.
<i>Je begint om acht uur.</i> (Om acht uur …)|Om acht uur begin {je/jij}|Sujet je derrière le verbe : le -t tombe.
<i>Je gaat morgen naar Gent.</i> (Morgen …)|Morgen ga {je/jij} naar Gent|Le -t tombe, et ga n'a plus qu'un a.
<i>Hij speelt op zondag gitaar.</i> (Op zondag …)|Op zondag speelt hij gitaar|Le -t reste avec hij.
<i>Ik eet niet graag soep.</i> (Soep …)|Soep eet ik niet graag|COD en tête, verbe, sujet.
<i>Mijn zus woont in Gent.</i> (In Gent …)|In Gent woont mijn zus|Lieu en tête, verbe, sujet.
<i>Je drinkt 's avonds thee.</i> ('s Avonds …)|'s Avonds drink {je/jij} thee|Sujet je derrière le verbe : le -t tombe.
<i>De trein vertrekt om zes uur.</i> (Om zes uur …)|Om zes uur vertrekt de trein|Le sujet est de trein : le -t reste.`,'Récris la phrase en commençant par le groupe indiqué.'),
 mo(`Chaque jour, je prends le train pour Louvain.|commence par le temps|elke_dag neem ik de_trein naar_Leuven|Temps, verbe, sujet, suite.
Samedi soir, nous avons une fête.|commence par le temps|zaterdagavond hebben we een_feestje|Temps, verbe, sujet, suite.
Les moules, Michel n'aime pas ça.|commence par les moules|mosselen eet Michel niet_graag|COD en tête, verbe, sujet.
Après la leçon, les étudiants vont à la gare.|commence par le temps|na_de_les gaan de_studenten naar_het_station|Temps, verbe, sujet, lieu.
Le mardi, elle a cours.|commence par le temps|op_dinsdag heeft ze les|Temps, verbe, sujet, suite.
À midi, nous mangeons toujours chaud.|commence par le temps|'s_middags eten we altijd warm|Temps, verbe, sujet, suite.
Demain, je dois travailler.|commence par le temps|morgen moet ik werken|Temps, modal, sujet, infinitif à la fin.`),
 ju(`+Morgen komt mijn broer.|Temps, verbe, sujet.
-Morgen mijn broer komt.|Le verbe doit être en deuxième position : Morgen komt mijn broer.
+Koffie drink ik niet.|COD en tête, verbe, sujet.
-'s Avonds ik lees een boek.|'s Avonds lees ik een boek.
+'s Avonds lees ik een boek.|Temps, verbe, sujet.
-Nu werkt je thuis.|je derrière le verbe : Nu werk je thuis.
+Nu werkt hij thuis.|Le -t reste avec hij.
-In juni we gaan naar Spanje.|In juni gaan we naar Spanje.
+In juni gaan we naar Spanje.|Temps, verbe, sujet.`)]},
{t:'Ja, nee, inderdaad : hors de la phrase',
 av:Q("« Non, j'habite à Mons. »","<i>Nee, ik woon in Bergen.</i> :: <i>Nee</i> et sa virgule restent dehors : la phrase commence à <i>ik</i>.","<i>Nee, woon ik in Bergen.</i> :: <i>Nee</i> ne compte pas comme première position : pas d'inversion.","<i>Nee ik in Bergen woon.</i> :: Le verbe va en deuxième position.","<i>Ik nee woon in Bergen.</i> :: <i>Nee</i> se place devant, avec une virgule."),
 c:`<p><i>Ja, nee, inderdaad</i> suivis d'une virgule sont <b>hors de la phrase</b>. On recommence à compter après la virgule.</p>${tab(['hors phrase','1','2','suite'],[['<i>Nee,</i>','<i>ik</i>','<i><b>woon</b></i>','<i>al zeven jaar in Bergen.</i>'],['<i>Nee,</i>','<i>al zeven jaar</i>','<i><b>woon</b></i>','<i>ik in Bergen.</i>'],['<i>Ja,</i>','<i>vanavond</i>','<i><b>kijk</b></i>','<i>ik tv.</i>']])}<p class="ex">— <i>Woon je nog in Hasselt?</i> — « Non, maintenant j'habite à Louvain. » <i>Nee,</i> hors phrase. Première position : <i>nu</i>. Verbe : <i>woon</i>. Sujet : <i>ik</i>. <i>Nee, <b>nu woon ik</b> in Leuven.</i></p><p class="pg">L'inversion de <i>Nee, nu woon ik…</i> vient de <i>nu</i>, pas de <i>nee</i>. Sans complément en tête : <i>Nee, <b>ik woon</b>…</i></p>`,
 q:[mo(`Non, j'habite à Mons depuis sept ans.|après nee, commence par le sujet|nee ik woon al_zeven_jaar in_Bergen|Nee est hors phrase : sujet, verbe, temps, lieu.
Non, j'habite à Mons depuis sept ans.|après nee, commence par la durée|nee al_zeven_jaar woon ik in_Bergen|La durée occupe la première position : inversion.
Oui, ce soir je regarde la télé.|après ja, commence par le temps|ja vanavond kijk ik tv|Le temps occupe la première position : inversion.
Oui, je regarde la télé ce soir.|après ja, commence par le sujet|ja ik kijk vanavond tv|Ja est hors phrase : pas d'inversion.
En effet, il travaille à Gand.|après inderdaad, commence par le sujet|inderdaad hij werkt in_Gent|Inderdaad est hors phrase : pas d'inversion.
Non, demain je reste à la maison.|après nee, commence par le temps|nee morgen blijf ik thuis|Le temps occupe la première position : inversion.`),
 kl("Après la virgule, y a-t-il inversion ?","inversion|pas d'inversion",`0|<i>Ja, morgen kom ik.</i>|morgen est en tête : verbe, puis sujet.
0|<i>Nee, nu woon ik in Leuven.</i>|nu est en tête.
0|<i>Inderdaad, elke dag neemt hij de bus.</i>|elke dag est en tête.
1|<i>Ja, ik kom morgen.</i>|Sujet, verbe.
1|<i>Nee, hij werkt niet.</i>|Sujet, verbe.
1|<i>Inderdaad, we hebben les.</i>|Sujet, verbe.
1|<i>Nee, mijn ouders komen uit Spanje.</i>|Sujet, verbe.`,4),
 td(`Oui, je parle néerlandais.|Ja ik spreek Nederlands|Ja, hors phrase, puis sujet et verbe.
Non, je travaille demain.|Nee ik werk morgen / Nee morgen werk ik|Sujet en tête, ou morgen en tête avec inversion.
Non, il habite à Gand.|Nee hij woont in Gent|Nee, hors phrase, puis sujet et verbe.
Oui, nous venons demain.|Ja {we/wij} komen morgen / Ja morgen komen {we/wij}|Sujet en tête, ou morgen en tête avec inversion.
Non, je suis étudiant.|Nee ik ben student / Nee ik ben studente|Pas d'article devant student.`)]},
{t:'Deux modèles de question',
 av:Q("« Est-ce que tu travailles à Gand ? »","<i>Werk je in Gent?</i> :: Question oui/non : le verbe d'abord, puis le sujet. Rien ne traduit « est-ce que ».","<i>Is het je werkt in Gent?</i> :: Calque de « est-ce que ».","<i>Je werkt in Gent?</i> :: Possible seulement pour s'étonner ; la question neutre inverse.","<i>Werkt je in Gent?</i> :: Devant <i>je</i>, le -t tombe."),
 c:`${tab(['Type','Première position','Verbe','Sujet','Suite'],[['oui / non','(vide)','<i><b>Werk</b></i>','<i>jij</i>','<i>elke maandag in Brussel?</i>'],['ouverte','<i>Waar</i>','<i><b>woon</b></i>','<i>je?</i>',''],['ouverte','<i>Welke talen</i>','<i><b>spreek</b></i>','<i>je?</i>','']])}<ul><li>« Est-ce que » ne se traduit pas. Aucun auxiliaire non plus.</li><li>Le mot interrogatif emmène tout son groupe : <i>Welke talen</i>, <i>Op welk nummer</i>, <i>Hoeveel e-mails</i>.</li></ul><p class="ex"><i>U woont ook in Utrecht.</i> Question oui/non : le verbe passe devant le sujet, le reste ne bouge pas. <i><b>Woont u</b> ook in Utrecht?</i></p><p class="pg">✗ <i>Waar je woont?</i> : l'ordre du français parlé (« où tu habites ? ») est faux en néerlandais. Après <i>waar</i>, le verbe.</p>`,
 q:[td(`<i>Je woont in Gent.</i>|Woon {je/jij} in Gent|Verbe devant, et le -t tombe devant je.
<i>Hij drinkt koffie.</i>|Drinkt hij koffie|Verbe devant ; le -t reste avec hij.
<i>U spreekt Nederlands.</i>|Spreekt u Nederlands|Verbe devant ; le -t reste avec u.
<i>Je hebt een vraag.</i>|Heb {je/jij} een vraag|hebt devient heb devant je.
<i>Ze komen uit Spanje.</i>|Komen {ze/zij} uit Spanje|Verbe devant, pluriel inchangé.
<i>Je vindt de les leuk.</i>|Vind {je/jij} de les leuk|vindt devient vind devant je.
<i>Karin woont in Utrecht.</i>|Woont Karin in Utrecht|Verbe devant ; troisième personne : -t.
<i>Je bent student.</i>|Ben {je/jij} student|bent devient ben devant je.
<i>Je kan morgen komen.</i>|{Kan/Kun} {je/jij} morgen komen|Modal devant, infinitif à la fin.`,'Transforme en question oui/non.'),
 mo(`Où habites-tu ?||waar woon je|Mot interrogatif, verbe, sujet.
Travailles-tu chaque lundi à Bruxelles ?||werk jij elke_maandag in_Brussel|Question oui/non : verbe, sujet, temps, lieu.
Quelles langues parle-t-elle ?||welke_talen spreekt ze|Le mot interrogatif emmène son nom.
Pourquoi es-tu en retard ?||waarom ben je te_laat|Mot interrogatif, verbe, sujet.
À quelle heure commence la leçon ?||hoe_laat begint de_les|hoe laat : à quelle heure.
Est-ce que tes parents habitent en Espagne ?||wonen je_ouders in_Spanje|Rien ne traduit « est-ce que ».
Combien coûte ce livre ?||hoeveel kost dit_boek|Mot interrogatif, verbe, sujet.`),
 ju(`+Waar woon je?|Mot interrogatif, verbe, sujet.
-Waar je woont?|Waar woon je?
+Drinkt u koffie?|Question oui/non.
-Wanneer jij komt naar huis?|Wanneer kom jij naar huis?
+Hoe laat begint de les?|Mot interrogatif, verbe, sujet.
-Welke spreek je talen?|welke ne se sépare pas de son nom : Welke talen spreek je?
+Op welk nummer woont hij?|Le groupe entier est en tête.
-Wat jij doet in Gent?|Wat doe jij in Gent?
+Heeft iedereen het boek?|Question oui/non : verbe, sujet.`)]},
{t:'Le bon mot interrogatif',
 av:Q("On te répond : <i>Al drie jaar.</i> Quelle question as-tu posée ?","<i>Hoelang werk je daar al?</i> :: <i>hoelang</i>, en un mot : la durée.","<i>Wanneer werk je daar?</i> :: Le moment.","<i>Hoe oud ben je?</i> :: L'âge.","<i>Hoe laat werk je daar?</i> :: L'heure."),
 c:`${tab(['Mot','Sens','Exemple'],[['<b>wie</b>','qui','<i>Wie ben jij?</i>'],['<b>wat</b>','que, quoi','<i>Wat doe je?</i>'],['<b>waar</b>','où','<i>Waar woon je?</i>'],['<b>wanneer</b>','quand','<i>Wanneer begin je?</i>'],['<b>hoe laat</b>','à quelle heure','<i>Hoe laat begint de les?</i>'],['<b>waarom</b>','pourquoi','<i>Waarom ben je hier?</i>'],['<b>hoe</b>','comment','<i>Hoe heet je?</i>'],['<b>welk / welke</b>','quel, quelle, quels','<i>Welke talen spreek je?</i>'],['<b>hoeveel</b>','combien','<i>Hoeveel kost het?</i>'],['<b>hoelang</b>','combien de temps','<i>Hoelang woon je al hier?</i>'],['<b>hoe oud</b>','quel âge','<i>Hoe oud ben je?</i>']])}<ul><li><b>welk</b> devant un het-woord au singulier (<i>welk land, welk nummer</i>), <b>welke</b> ailleurs (<i>welke taal, welke talen</i>).</li><li><b>hoelang</b> en un mot : la durée. <b>hoe lang</b> en deux mots : la longueur.</li></ul><p class="ex"><i>Ik begin <u>om 9 uur</u>.</i> Je demande une heure : <i>Hoe laat begin je?</i> ou <i>Wanneer begin je?</i></p><p class="pg">« Quel » se traduit par <i>wat</i> devant <i>is</i> : <i><b>Wat</b> is je adres?</i> <i>welk</i> exige un nom juste derrière : <i><b>Welk adres</b> is dat?</i></p>`,
 q:[td(`<i>Ik woon <u>in Kessel-Lo</u>.</i>|Waar woon {je/jij}|Le lieu : waar.
<i>Ik begin <u>om negen uur</u>.</i>|Hoe laat begin {je/jij} / Wanneer begin {je/jij} / Om hoe laat begin {je/jij}|L'heure : hoe laat, ou wanneer.
<i>Mijn zus is <u>twintig jaar</u>.</i>|Hoe oud is {je/jouw} zus|L'âge : hoe oud.
<i>Ik spreek <u>Frans en Engels</u>.</i>|Welke talen spreek {je/jij}|Des langues : welke talen.
<i>Ik drink <u>koffie</u>.</i>|Wat drink {je/jij}|Une chose : wat.
<i>Ik woon <u>al tien jaar</u> hier.</i>|Hoelang woon {je/jij} al hier / Hoelang woon {je/jij} hier al / Hoelang woon {je/jij} hier|La durée : hoelang, en un mot.
<i>Ik ga <u>met de trein</u> naar het werk.</i>|Hoe ga {je/jij} naar het werk / Waarmee ga {je/jij} naar het werk|La manière : hoe.
<i>Dit boek kost <u>twaalf euro</u>.</i>|Hoeveel kost {dit/dat/het} boek|Le prix : hoeveel.
<i>Ik ben <u>student</u>.</i>|Wat ben {je/jij} / Wat doe {je/jij} / Wat is {je/jouw} beroep|Le métier : wat doe je, wat is je beroep.`,'Pose, en tutoyant, la question qui porte sur la partie soulignée.'),
 qt("Complète la question.",`— * land kom je? — Ik kom uit Italië.|Uit welk :: <i>het land</i> : <i>welk</i>. La préposition reste devant.|Uit welke :: <i>land</i> est un het-woord : <i>welk</i>.|Welk :: <i>Komen</i> demande <i>uit</i>.
— * is je adres? — Kerkstraat 14 in Gent.|Wat :: Devant <i>is</i> : <i>wat</i>.|Welk :: <i>welk</i> veut un nom juste derrière.|Waar :: On répondrait par un lieu, pas par une adresse à dicter.
— * taal spreekt hij? — Hij spreekt Pools.|Welke :: <i>de taal</i> : <i>welke</i>.|Welk :: <i>taal</i> est un de-woord : <i>welke</i>.|Wat :: Devant un nom : <i>welke</i>.
— * talen spreek je? — Twee: Frans en Engels.|Hoeveel :: La réponse donne un nombre.|Hoe :: « Comment ».|Hoelang :: La durée.
— * is de tafel? — Twee meter.|Hoe lang :: La longueur : en deux mots.|Hoelang :: En un mot : la durée.|Hoe laat :: L'heure.
— * vertrekt de trein? — Om 8.15 uur.|Hoe laat :: L'heure.|Hoelang :: La durée.|Waar :: Le lieu.
— * ben je hier? — Ik heb een vraag.|Waarom :: La raison.|Wanneer :: Le moment.|Wie :: Une personne.`),
 kl("welk ou welke ?","welk|welke",`0|… land|het land : welk.
0|… nummer|het nummer : welk.
0|… boek|het boek : welk.
0|… adres|het adres : welk.
1|… taal|de taal : welke.
1|… bladzijde|de bladzijde : welke.
1|… boeken|Pluriel : welke.
1|… talen|Pluriel : welke.
1|… trein|de trein : welke.`)]},
{t:'Wie, wat sujets : ajoute er',
 av:Q("« Que se passe-t-il dans la classe ? »","<i>Wat gebeurt er in de klas?</i> :: <i>Wat</i> est le sujet du verbe : on ajoute <i>er</i>.","<i>Wat gebeurt in de klas?</i> :: Il manque <i>er</i>.","<i>Wat er gebeurt in de klas?</i> :: Le verbe reste en deuxième position : <i>er</i> vient après lui.","<i>Wat gebeurt het in de klas?</i> :: <i>het</i> ne joue pas ce rôle."),
 c:`<p>Demande-toi quel est le <b>sujet</b> du verbe.</p>${tab(['wie / wat est','Exemple','er ?'],[['sujet','<i>Wie is <b>er</b> in de gang? Wat gebeurt <b>er</b>?</i>','oui'],['complément (le sujet est <i>je</i>, <i>hij</i>…)','<i>Wie zie <b>je</b> in de gang? Wat doe <b>je</b> in de klas?</i>','non']])}<p>Le mot <i>er</i> prend la place où le sujet serait allé : juste après le verbe.</p><p class="ex">« Qui habite dans cette maison ? » <i>Wie</i> habite : c'est le sujet. <i>Wie woont <b>er</b> in dit huis?</i> « Qui connais-tu à Gand ? » Le sujet est « tu » : <i>Wie ken <b>je</b> in Gent?</i></p><p class="pg">Pour identifier (<i>Wie ben jij? Wat is dit?</i>), pas de <i>er</i> : le verbe <i>zijn</i> relie deux éléments déjà présents.</p>`,
 q:[kl("<i>wie</i> ou <i>wat</i> est-il sujet ou complément ?","sujet : avec er|complément : sans er",`0|<i>Wie zit … in de trein?</i>|Qui est assis ? wie est sujet : Wie zit er…
0|<i>Wat ligt … op de tafel?</i>|Qu'est-ce qui est posé ? wat est sujet : Wat ligt er…
0|<i>Wie komt … morgen?</i>|Qui vient ? wie est sujet : Wie komt er…
0|<i>Wat gebeurt … vandaag?</i>|Que se passe-t-il ? wat est sujet : Wat gebeurt er…
1|<i>Wie bel je …?</i>|Le sujet est je.
1|<i>Wat koopt hij …?</i>|Le sujet est hij.
1|<i>Wat lees je … in de bus?</i>|Le sujet est je.
1|<i>Wie kennen jullie … in Gent?</i>|Le sujet est jullie.`),
 td(`Qui est dans le couloir ?|Wie is er in de gang|wie est sujet : + er, juste après le verbe.
Que se passe-t-il ?|Wat gebeurt er|wat est sujet : + er.
Qui vient demain ?|Wie komt er morgen / Wie komt morgen|wie est sujet : + er. Sans er, la phrase se dit aussi, mais suis la règle du syllabus.
Que fais-tu demain ?|Wat doe {je/jij} morgen|Le sujet est je : pas de er.
Qui vois-tu dans le train ?|Wie zie {je/jij} in de trein|Le sujet est je : pas de er.
Qui habite ici ?|Wie woont er hier / Wie woont hier|wie est sujet : + er.
Que bois-tu ?|Wat drink {je/jij}|Le sujet est je : pas de er.`,'Pose la question en néerlandais.'),
 ju(`+Wie is er thuis?|wie est sujet : er.
-Wie er is thuis?|er vient après le verbe : Wie is er thuis?
+Wat doe je vandaag?|Le sujet est je.
-Wat doe er je vandaag?|Le sujet est je : pas de er.
+Wat staat er in de tekst?|wat est sujet : er.
-Wat gebeurt in de klas?|wat est sujet : Wat gebeurt er in de klas?
+Wie is dit?|Identification : pas de er.
-Wie is er dit?|Identification : Wie is dit?`)]},
{t:'aan wie, waaraan : la préposition dans la question',
 av:Q("« À quoi penses-tu ? » (aux examens)","<i>Waaraan denk je?</i> :: Une chose : <b>waar</b> + préposition, en un mot.","<i>Aan wat denk je?</i> :: Pour une chose, <i>wat</i> devient <i>waar</i>, soudé à la préposition.","<i>Aan wie denk je?</i> :: <i>wie</i> : une personne.","<i>Wat denk je aan?</i> :: La forme séparée commence par <i>waar</i> : <i>Waar denk je aan?</i>"),
 c:`${tab(['On parle d\'','Forme','Exemples'],[['une <b>personne</b>','préposition + <b>wie</b>, deux mots','<i>Aan wie denk je? Met wie werk je?</i>'],['une <b>chose</b>','<b>waar</b> + préposition, un mot','<i>Waaraan denk je? Waarover praten jullie?</i>']])}<ul><li><b>met</b> devient <b>mee</b> : <i>waar<b>mee</b></i>.</li><li>Pour une chose, on peut <b>séparer</b> : <i>Waar denk je <b>aan</b>? Waar schrijf je <b>mee</b>?</i> Avec <i>wie</i>, jamais.</li><li>Toujours séparés : <i>Waar kom je <b>vandaan</b>?</i> (d'où) et <i>Waar ga je <b>naartoe / heen</b>?</i> (vers où).</li></ul><p class="ex"><i>Ik schrijf met een pen.</i> Une chose, préposition <i>met</i> : <i>Waar<b>mee</b> schrijf je?</i> ou <i>Waar schrijf je <b>mee</b>?</i> <i>Ik werk met Elise.</i> Une personne : <i>Met wie werk je?</i></p><p class="pg">La préposition du verbe se conserve, même si le français n'en a pas : <i>luisteren <b>naar</b></i>, « écouter » : <i>Waar luister je <b>naar</b>?</i></p>`,
 q:[(()=>{const l=li(`denk je|aan|de vakantie|mijn ouders
wacht je|op|de trein|mijn zus
luister je|naar|de radio|de docent
praten jullie|over|het weekend|Frank
werk je|met|een computer|Elise
stem je|voor|plan B|Sofie
kijk je|naar|een film|de kinderen`);return X(()=>{const[v,p,o,h]=pk(l),q=rnd()<.5,m=p==='met'?'mee':p,a=q?`${p} wie`:`waar${m}`;return Tn(`Complète la question, sans séparer.${creux(`— * ${v}? — ${maj(p)} ${q?h:o}.`)}`,a,`${nl(`<b>${maj(a)}</b> ${v}?`)}<br>${q?`${h} : une personne, donc préposition + wie.`:`${o} : une chose, donc waar + ${m}, en un mot.`}`,{err:[[q?`waar${m}`:`${p} wie`,q?'waar + préposition : pour une chose. Ici, une personne.':'wie : pour une personne. Ici, une chose.'],[`${p} wat`,'wat devient waar et se soude à la préposition.'],...(p==='met'?[['waarmet','met devient mee : waarmee.']]:[]),...(q?[]:[[`waar ${m}`,'En un seul mot.']])]})})})(),
 td(`<i>Waaraan denk je?</i>|Waar denk je aan|La préposition va à la fin.
<i>Waarmee schrijf je?</i>|Waar schrijf je mee|met est devenu mee, et il le reste.
<i>Waarover praten jullie?</i>|Waar praten jullie over|La préposition va à la fin.
<i>Waarop wacht je?</i>|Waar wacht je op|La préposition va à la fin.
<i>Waarnaar luister je?</i>|Waar luister je naar|La préposition va à la fin.
<i>Waarvoor stem je?</i>|Waar stem je voor|La préposition va à la fin.`,'Sépare la question : même sens, préposition à la fin.'),
 ju(`+Met wie werk je?|Une personne.
-Wie werk je mee?|Avec wie, on ne sépare pas : Met wie werk je?
+Waar schrijf je mee?|Une chose, forme séparée.
-Waarmet schrijf je?|met devient mee : Waarmee schrijf je?
+Waar kom je vandaan?|Toujours séparé.
-Waarvandaan kom je?|Toujours séparé : Waar kom je vandaan?
+Waar ga je naartoe?|Toujours séparé.
-Aan wat denk je?|Waaraan denk je?
+Voor wie is dit cadeau?|Une personne.
-Waar wie wacht je op?|Op wie wacht je?`),
 qt("Complète.",`Waar kom je *? — Uit Namen.|vandaan :: L'origine : <i>waar … vandaan</i>.|naartoe :: La destination.|aan :: <i>Komen</i> demande ici l'origine.
Waar ga je *? — Naar het station.|naartoe :: La destination : <i>waar … naartoe</i>, ou <i>heen</i>.|vandaan :: L'origine.|mee :: L'instrument.
* is deze telefoon? — Van Karim.|Van wie :: Une personne.|Waarvan :: Une chose.|Wie van :: La préposition se place devant <i>wie</i>.
Waar ben je * bezig? — Met een groepswerk.|mee :: <i>met</i> devient <i>mee</i>.|met :: <i>met</i> devient <i>mee</i> dans la forme séparée.|aan :: Le verbe demande <i>met</i>.`)]}
],
cas:[
{t:"Préparer l'interview d'une économiste",
 x:"<p>Pour le journal des étudiants, tu interroges Femke Claes, qui travaille à la KU Leuven. Tu connais déjà ses réponses par un article. À toi de reconstruire les questions. Vous vous tutoyez.</p>",
 et:[
 Tn("Réponse : <i>Ik ben geboren in Hasselt.</i> Ta question ?","Waar ben {je/jij} geboren","Lieu : <i>waar</i>. Verbe conjugué en deuxième position, <i>geboren</i> à la fin.",{err:[['waar je bent geboren','Après waar : le verbe, puis le sujet.'],['waar bent je geboren','Devant je : ben.'],['waar bent jij geboren','Devant jij : ben.']]}),
 Q("Réponse : <i>Nee, nu woon ik in Kessel-Lo.</i> Ta question ?","<i>Woon je nog in Hasselt?</i> :: La réponse commence par <i>nee</i> : c'était une question oui/non.","<i>Waar woon je nu?</i> :: On ne répond pas <i>nee</i> à une question ouverte.","<i>Hoelang woon je in Kessel-Lo?</i> :: Réponse attendue : une durée.","<i>Waarom woon je in Kessel-Lo?</i> :: Réponse attendue : une raison."),
 Tn("Réponse : <i>Ik begin te werken om negen uur.</i> Ta question ? Commence par <i>Hoe laat</i>.","Hoe laat begin {je/jij} te werken / Hoe laat begin {je/jij}","L'heure : <i>hoe laat</i>. <i>begin</i>, sans -t devant <i>je</i>.",{err:[['hoe laat begint je te werken','Devant je, le -t tombe.'],['hoe laat begint je','Devant je, le -t tombe.'],['hoe laat je begint te werken','Après hoe laat : le verbe, puis le sujet.']]}),
 Q("Réponse : <i>Voor Adam Smith.</i> Ta question sur la personne qu'elle admire ?","<i>Voor wie heb je bewondering?</i> :: Une personne : préposition + <i>wie</i>.","<i>Waarvoor heb je bewondering?</i> :: <i>waar</i> + préposition : pour une chose.","<i>Wie heb je bewondering voor?</i> :: Avec <i>wie</i>, on ne sépare pas.","<i>Waarom heb je bewondering?</i> :: La raison."),
 Tn("Réponse : <i>Ik werk daar al drie jaar.</i> Ta question ?","Hoelang werk {je/jij} daar al / Hoelang werk {je/jij} al daar / Hoelang werk {je/jij} daar","La durée : <i>hoelang</i>, en un mot.",{err:[['hoe lang werk je daar al','Pour la durée : hoelang, en un mot.'],['hoe lang werk je daar','Pour la durée : hoelang, en un mot.'],['wanneer werk je daar','wanneer demande un moment, pas une durée.']]}),
 O("Femke te demande ensuite : « Et toi, avec qui prépares-tu cet article ? » Reconstruis sa question.",["met wie","maak","jij","dit artikel"],"Groupe interrogatif, verbe, sujet, suite : <i>Met wie maak jij dit artikel?</i>"),
 R("Écris les huit questions d'une interview complète, dans un ordre logique : identité, origine, domicile, métier, durée, horaire, personnes avec qui elle travaille, une question oui/non sur ses loisirs.",["Verbe en deuxième position dans les questions ouvertes, en première dans la question oui/non","Aucun -t devant <i>je</i>","<i>Waar … vandaan?</i> pour l'origine","<i>Hoelang</i> en un mot ; <i>Met wie</i> en deux","Un <i>graag</i> dans la question sur les loisirs"],"<i>1. Wie ben je? 2. Waar kom je vandaan? 3. Waar woon je nu? 4. Wat doe je? 5. Hoelang werk je daar al? 6. Hoe laat begin je? 7. Met wie werk je samen? 8. Speel je graag tennis?</i>")],
 fin:"La réponse contient la question : cherche ce qu'elle apporte (lieu, durée, personne, oui ou non) et tu as ton premier mot."},
{t:'Le message qui sonne français',
 x:"<p>Emma, étudiante à Mons, a écrit à sa correspondante de Gand. Tous les mots sont justes, mais l'ordre est français.</p><p><i>(1) Hallo Lotte! Morgen ik kom naar Gent. (2) Ik neem de trein om acht uur in Mons. (3) Nee, spreek ik niet goed Nederlands. (4) 's Middags we kunnen eten een pizza. (5) Waar je woont precies? (6) Met wie jij komt naar het station?</i></p>",
 et:[
 M("Quelles phrases sont <b>mal construites</b> ?","+(1) Morgen ik kom naar Gent. :: Le verbe serait en troisième position.","-(2) Ik neem de trein om acht uur in Mons. :: Sujet, verbe, temps, lieu : correct.","+(3) Nee, spreek ik niet goed Nederlands. :: <i>Nee</i> est hors phrase : pas d'inversion.","+(4) 's Middags we kunnen eten een pizza. :: Pas d'inversion, et l'infinitif n'est pas à la fin.","+(5) Waar je woont precies? :: Après <i>waar</i>, le verbe.","+(6) Met wie jij komt naar het station? :: Après le groupe interrogatif, le verbe."),
 Tn("Corrige (1) : <i>Morgen ik kom naar Gent.</i> Garde <i>Morgen</i> en tête.","Morgen kom ik naar Gent","Temps en tête : verbe, puis sujet.",{err:[['ik kom morgen naar gent','Correct, mais la consigne demande de garder Morgen en tête.']]}),
 Tn("Corrige (3) : <i>Nee, spreek ik niet goed Nederlands.</i>","Nee ik spreek niet goed Nederlands","<i>Nee</i> est hors phrase : sujet, puis verbe."),
 O("Corrige (4) : remets les groupes dans l'ordre, en commençant par le temps.",["'s middags","kunnen","we","een pizza","eten"],"Temps, modal, sujet, complément, infinitif à la fin : <i>'s Middags kunnen we een pizza eten.</i>"),
 Tn("Corrige (5) : <i>Waar je woont precies?</i>","Waar woon {je/jij} precies","Mot interrogatif, verbe, sujet ; et le -t tombe devant <i>je</i>.",{err:[['waar woont je precies','Devant je, le -t tombe.'],['waar woont jij precies','Devant jij, le -t tombe.']]}),
 Q("Corrige (6).","<i>Met wie kom jij naar het station?</i> :: Groupe interrogatif, verbe sans -t, sujet.","<i>Met wie komt jij naar het station?</i> :: Devant <i>jij</i>, le -t tombe.","<i>Wie kom jij mee naar het station?</i> :: Avec <i>wie</i>, la préposition reste devant.","<i>Waarmee kom jij naar het station?</i> :: « Avec quoi » : un moyen de transport."),
 R("Récris le message d'Emma en entier, corrigé, et ajoute deux phrases : une qui commence par <i>Zaterdagavond</i>, une question avec <i>hoe laat</i>.",["Verbe en deuxième position partout","<i>Nee, ik…</i> sans inversion","Infinitif à la fin après <i>kunnen</i>","Pas de -t devant <i>je</i>"],"<i>Hallo Lotte! Morgen kom ik naar Gent. Ik neem de trein om acht uur in Mons. Nee, ik spreek niet goed Nederlands. 's Middags kunnen we een pizza eten. Waar woon je precies? Met wie kom jij naar het station? Zaterdagavond heb ik een feestje in Mons. Hoe laat begint jouw les? Tot morgen! Emma</i>")],
 fin:"Relis chaque phrase en posant le doigt sur le verbe conjugué : devant lui, il ne peut y avoir qu'<b>un seul</b> groupe."}
]},
/* ---------------------------------------------------------------- 5 */
...(()=>{
/* formes du syllabus ou variantes admises en plus de la forme standard : colonne → variantes */
const AL={Malta:{3:'Maltezer / Malteser'},'het Verenigd Koninkrijk':{3:'Engelsman',4:'Engelse'},'Kroatië':{4:'Kroaatse'},'Tsjechië':{4:'Tsjechse'}};
const fiche=x=>`${nl(`<b>${x[0]}</b>`)}, ${x[1]}. Langue : ${nl(x[2])}. Homme : ${nl('een '+x[3])}. Femme : ${nl('een '+x[4])}. Adjectif : ${nl(x[5])}.`;
/* modèle de formation du nom de l'homme, calculé sur la liste */
const mod=x=>x[3]===x[5].slice(0,-1)?0:x[3]===x[5]?1:/man$/.test(x[3])?3:/isch$/.test(x[5])?4:/er$/.test(x[3])?2:5;
const groupe=k=>NA.filter(x=>mod(x)===k).map(x=>x[3]).join(', ');
const no=c=>X(()=>{const x=pk(NA),h=c===3,a=x[c]+(AL[x[0]]?.[c]?' / '+AL[x[0]][c]:''),e=[[x[h?4:3],h?'C\'est le nom de la femme.':'C\'est le nom de l\'homme.'],[x[5],h?'C\'est l\'adjectif.':'C\'est l\'adjectif seul : ajoute -e.'],[x[0].replace(/^(de|het) /,''),'C\'est le pays.']].filter(([w])=>!a.split(' / ').includes(w));
 return Tn(`${creux(`${h?'Een man':'Een vrouw'} uit ${x[0]} is een *.`)}`.replace('<p>','Complète.<p>'),a,fiche(x)+aussi(a),{err:e,h:[h?`Adjectif : <i>${x[5]}</i>.`:'Adjectif + e. Attention à -ees.']})});
const seul=NA.filter(x=>!/,| en /.test(x[2]));
return[{id:'n5',ref:'Syllabus p. 14-16 et 33-34',t:'Pays, langues, nationalités',but:"Donner pour chaque pays l'homme, la femme, l'adjectif et la langue, avec la majuscule et l'article qui conviennent.",
n:[
{t:'Quatre formes pour un pays',
 av:Q("« Un Français, une Française, le français. »","<i>een Fransman, een Franse, Frans</i> :: Trois mots différents : l'homme, la femme, la langue.","<i>een Frans, een Franse, Frans</i> :: <i>Frans</i> est l'adjectif et la langue, pas l'homme.","<i>een Fransman, een Fransvrouw, Frans</i> :: La femme : <i>een Franse</i>.","<i>een Franser, een Franse, Frans</i> :: L'homme : <i>een Fransman</i>."),
 c:`${tab(['Pays','Homme','Femme','Adjectif'],['België','Nederland','Frankrijk','Duitsland','Spanje','Italië','Engeland','China'].map(p=>NA.find(x=>x[0]===p)).map(x=>[nl(x[0]),nl(x[3]),nl(x[4]),nl(x[5])]))}<ul><li>L'<b>adjectif</b> est la forme de base : <i>Italiaans</i>.</li><li>La <b>femme</b> = adjectif + e : <i>een Italiaanse</i>.</li><li>La <b>langue</b> = l'adjectif, quand le pays a sa propre langue : <i>Italiaans</i>.</li><li>L'<b>homme</b> est la forme irrégulière, à mémoriser : <i>een Italiaan</i>.</li></ul><p class="ex">Partir de l'adjectif : <i>Spaans</i>. Langue : <i>Spaans</i>. Femme : <i>een Spaanse</i>. Homme : <i>een Spanjaard</i>, à part.</p><p class="pg">Le syllabus (p. 33) donne « een Italiaans » pour l'homme : il faut <i>een <b>Italiaan</b></i>. Et p. 15, « Ik kom uit Duitsland… Ik ben Engelsman » : lis <i>Ik ben <b>Duitser</b></i>.</p>`,
 q:[X(()=>{const x=sh(NA.filter(y=>new Set([y[3],y[4],y[5]]).size===3)).slice(0,2),it=x.flatMap(y=>[[0,y[3],`L'homme : een ${y[3]}.`],[1,y[4],`La femme : adjectif + e.`],[2,y[5],`L'adjectif : ${y[5]}.`]]);return K("Homme, femme ou adjectif ?","homme|femme|adjectif",...sh(it).slice(0,5).map(([k,t,w])=>`${k} ${t} :: ${w}`))}),
 X(()=>{const x=pk(NA.filter(y=>new Set([y[3],y[4],y[5]]).size===3)),k=pk([3,4]),l=NA.filter(y=>y!==x&&y[k]!==x[k]);return U(`${creux(`${k===3?'Meneer':'Mevrouw'} X komt uit ${x[0]}: ${k===3?'hij':'zij'} is *.`)}`,`${nl(x[k])} :: ${fiche(x)}`,`${nl(x[k===3?4:3])} :: ${k===3?'La femme':'L\'homme'}.`,`${nl(x[5])} :: L'adjectif, ou la langue.`,...(y=>[`${nl(y[k])} :: ${nl(y[0])}.`])(pk(l)))})]},
{t:"L'homme : cinq modèles",
 av:Q("Un homme vient d'Allemagne. <i>Hij is een…</i>","<i>Duitser</i> :: Modèle en <i>-er</i>, comme <i>Nederlander</i>.","<i>Duits</i> :: L'adjectif et la langue.","<i>Duitse</i> :: La femme.","<i>Duitsman</i> :: Le modèle <i>-man</i> ne vaut que pour <i>Fransman</i> et <i>Engelsman</i>."),
 c:`${tab(['Modèle','Pays du cours'],[['adjectif sans <b>-s</b>',nl(groupe(0))],['<b>-er</b>',nl(groupe(2))],['<b>-man</b>',nl(groupe(3))],["comme l'adjectif",nl(groupe(1))],['adjectif en <b>-isch</b> : radical court',nl(groupe(4))],['à part',nl(groupe(5))]])}<p class="ex">Suède : adjectif <i>Zweeds</i>. Sans -s : <i>een Zweed</i>. Pologne : <i>Pools</i>, <i>een Pool</i>. Russie : <i>Russisch</i>, <i>een Rus</i>.</p><p class="pg"><i>Engelsman</i> vient d'<b>Angleterre</b>. Pour tout le Royaume-Uni : <i>een <b>Brit</b></i>. Malte : le syllabus écrit « Malteser » ; la forme usuelle est <i>Maltees</i>.</p>`,
 q:[no(3),
 X(()=>{const g=['adjectif sans -s','-er','-man','adjectif en -isch, radical court'],k=[0,2,3,4],x=sh(NA.filter(y=>k.includes(mod(y)))).slice(0,6);return K("À quel modèle l'homme appartient-il ?",g.join('|'),...x.map(y=>`${k.indexOf(mod(y))} ${y[0]} (${y[5]}) :: een ${y[3]}`))}),
 X(()=>{const x=pk(NA.filter(y=>y[0]!=='Engeland'));return Tn(`Complète avec le nom du pays, article compris s'il en faut un.${creux(`Een ${x[3]} komt uit *.`)}`,x[0]+(x[0].startsWith('het Ver')?' / Groot-Brittannië':x[0].startsWith('de Ver')?' / de VS':''),fiche(x),{err:/^(de|het) /.test(x[0])?[[x[0].replace(/^(de|het) /,''),`Il manque l'article : ${x[0]}.`],['amerika','Dans la langue courante, oui ; ici, le nom officiel avec son article.']]:[]})})]},
{t:"La femme : l'adjectif + e",
 av:Q("Une femme vient de Chine. <i>Zij is een…</i>","<i>Chinese</i> :: <i>Chinees</i> + e : <i>Chi-ne-se</i>. Syllabe ouverte, un seul e.","<i>Chineese</i> :: En syllabe ouverte, on n'écrit qu'un e.","<i>Chinees</i> :: L'homme, ou l'adjectif.","<i>Chinesse</i> :: Un seul s : la voyelle est longue."),
 c:`<p>Règle sans exception dans la liste : <b>femme = adjectif + e</b>.</p>${tab(['Adjectif','Femme'],[['<i>Belgisch</i>','<i>een Belgische</i>'],['<i>Nederlands</i>','<i>een Nederlandse</i>'],['<i>Spaans</i>','<i>een Spaanse</i>'],['<i>Chin<b>ee</b>s</i>','<i>een Chin<b>e</b>se</i>'],['<i>Portug<b>ee</b>s</i>','<i>een Portug<b>e</b>se</i>']])}<p>Pour <i>-ees</i>, la syllabe s'ouvre : <i>Chi-<b>ne</b>-se</i>. Une voyelle longue en syllabe ouverte s'écrit avec une seule lettre.</p><p class="ex">Autriche : adjectif <i>Oostenrijks</i>, donc <i>een Oostenrijkse</i>. États-Unis : <i>Amerikaans</i>, donc <i>een Amerikaanse</i>.</p><p class="pg">Le syllabus écrit « een Kroaatse » (p. 33) et « een Tsjechse » (p. 34). Les formes régulières sont <i>Kroatische</i> et <i>Tsjechische</i>. Demande laquelle est attendue au cours.</p>`,
 q:[no(4),X(()=>{const x=pk(NA);return Tn(`Complète avec l'adjectif du pays.${creux(`een * specialiteit (${x[0].replace(/^(de|het) /,'')})`)}`,x[4]+(AL[x[0]]?.[4]?' / '+AL[x[0]][4]:''),`<i>de specialiteit</i> est un de-woord : adjectif + e. ${fiche(x)}`,{err:[[x[5],'Devant un de-woord, l\'adjectif prend -e.'],[x[3],'C\'est l\'homme.']].filter(([w])=>w!==x[4])})}),
 X(()=>{const f=x=>[[1,`een ${x[4]}`,'Adjectif + e.'],[0,`een ${x[5]}`,`La femme : een ${x[4]}.`]],x=sh(NA.filter(y=>y[3]!==y[5])).slice(0,3),p=pk(['China','Portugal','Malta']),y=NA.find(z=>z[0]===p),b=[[1,`een ${y[4]}`,'-ees devient -ese.'],[0,`een ${y[5].slice(0,-1)}se`,`-ees devient -ese : een ${y[4]}.`]];return M("Coche les formes correctes pour une femme.",...sh([...x.map((z,i)=>f(z)[i%2]),...b]).map(([v,t,w])=>`${v?'+':'-'}<i>${t}</i> :: ${w}`))})]},
{t:'La langue et son article',
 av:Q("« Comment dit-on ça en néerlandais ? »","<i>Hoe zeg je dat in het Nederlands?</i> :: Après une préposition, la langue prend <i>het</i>.","<i>Hoe zeg je dat in Nederlands?</i> :: Il manque <i>het</i>.","<i>Hoe zeg je dat in de Nederlands?</i> :: Les langues sont des het-woorden.","<i>Hoe zeg je dat in het nederlands?</i> :: Majuscule aux langues."),
 c:`${tab(['Emploi','Article','Exemple'],[['après un verbe','aucun','<i>Ik spreek Duits. Ik leer Spaans.</i>'],['après une préposition','<b>het</b>','<i>in het Nederlands, met het Duits</i>'],['sujet de la phrase','<b>het</b>','<i>Het Nederlands is een belangrijke taal.</i>']])}<p>Plusieurs pays n'ont pas de langue à leur nom ou en ont plusieurs :</p>${tab(['Pays','Langues'],['België','Luxemburg','Zwitserland','Oostenrijk','Ierland','Malta','de Verenigde Staten','Australië'].map(p=>NA.find(x=>x[0]===p)).map(x=>[nl(x[0]),nl(x[2])]))}<p class="ex"><i>Ik spreek Frans en ik begrijp een beetje Nederlands, maar deze brief is <b>in het Duits</b>.</i></p><p class="pg">Le syllabus ne cite qu'une langue pour l'Irlande et oublie le luxembourgeois et l'anglais de Malte : la synthèse les a ajoutés. « Le belge », « le suisse », « l'autrichien » ne sont pas des langues.</p>`,
 q:[X(()=>{const x=pk(seul);return Tn(`Complète avec la langue.${creux(`In ${x[0]} spreken ze *.`)}`,x[2],fiche(x),{err:[[x[3],'C\'est l\'homme.'],[x[4],'C\'est la femme.'],['het '+x[2],'Après spreken, pas d\'article.'],...(x[5]!==x[2]?[[x[5],'C\'est l\'adjectif du pays, pas sa langue.']]:[])].filter(([w])=>w!==x[2])})}),
 kl("Avec ou sans <i>het</i> ?","het|pas d'article",`0|<i>in … Nederlands</i>|Après une préposition : het.
0|<i>met … Duits</i>|Après une préposition : het.
0|<i>… Nederlands is een mooie taal.</i>|Sujet : het.
0|<i>een brief in … Spaans</i>|Après une préposition : het.
1|<i>Ik spreek … Frans.</i>|Après un verbe : rien.
1|<i>We leren … Engels.</i>|Après un verbe : rien.
1|<i>Ik versta een beetje … Italiaans.</i>|Après un verbe et een beetje : rien.
1|<i>Spreekt u … Pools?</i>|Après un verbe : rien.`),
 ju(`+In Oostenrijk spreken ze Duits.|L'autrichien n'est pas une langue.
-In Oostenrijk spreken ze Oostenrijks.|On y parle allemand : Duits.
+Hoe zeg je dat in het Frans?|Après une préposition : het.
-Ik spreek het Frans thuis.|Après un verbe : Ik spreek thuis Frans.
+In België spreken ze Nederlands, Frans en Duits.|Trois langues officielles.
-In Zwitserland spreken ze Zwitsers.|Duits, Frans, Italiaans en Reto-Romaans.
+Het Nederlands is niet zo moeilijk.|Sujet : het.
-De brief is in Engels.|Après une préposition : in het Engels.
+In de Verenigde Staten spreken ze Engels.|Pas « l'américain ».`)]},
{t:"Le pays : avec ou sans article",
 av:Q("« J'habite aux Pays-Bas, mais je travaille aux États-Unis. »","<i>Ik woon in Nederland, maar ik werk in de Verenigde Staten.</i> :: <i>Nederland</i> : rien. Nom au pluriel : <i>de</i>.","<i>Ik woon in het Nederland, maar ik werk in de Verenigde Staten.</i> :: Pas d'article devant un pays simple.","<i>Ik woon in Nederland, maar ik werk in Verenigde Staten.</i> :: Pluriel : <i>de</i>.","<i>Ik woon in de Nederlanden, maar ik werk in Verenigde Staten.</i> :: Le pays s'appelle <i>Nederland</i>."),
 c:`<p>En principe, <b>aucun article</b> devant un pays, une région, une ville : <i>in België, in Vlaanderen, dicht bij Gent</i>. Trois exceptions :</p>${tab(['Cas','Exemples'],[['nom au <b>pluriel</b>','<i>de Verenigde Staten, de Ardennen, de Alpen, de Filipijnen</i>'],['<b>-koninkrijk, -unie, -republiek</b>','<i>het Verenigd Koninkrijk, de Europese Unie, de Dominicaanse Republiek</i>'],['pays avec une <b>qualité</b>','<i>het warme Spanje, het Europa van vandaag</i>']])}<p class="ex"><i>Ik kom uit … Tsjechië</i> : pays simple, rien. <i>Ik kom uit … Tsjechische Republiek</i> : <i>-republiek</i>, donc <i>de</i>.</p><p class="pg"><i>Polen</i> finit par <i>-en</i>, mais ce n'est pas un pluriel : <i>in Polen</i>, sans article. Le français met l'article partout (« la Belgique ») : c'est lui qui te pousse à l'erreur.</p>`,
 q:[kl("Quel article devant ce nom ?","aucun|de|het",`0|België|Pays simple.
0|Polen|Pays simple : ce n'est pas un pluriel.
0|Vlaanderen|Région : aucun article.
0|Tsjechië|Pays simple.
0|Brussel|Ville.
0|Zwitserland|Pays simple.
1|Verenigde Staten|Pluriel.
1|Ardennen|Pluriel.
1|Filipijnen|Pluriel.
1|Europese Unie|de unie.
1|Dominicaanse Republiek|de republiek.
2|Verenigd Koninkrijk|het koninkrijk.
2|warme Spanje|Pays avec une qualité : het.
2|Europa van vandaag|Pays ou continent précisé : het.`,6),
 td(`J'habite en Belgique.|Ik woon in België|Pays simple : aucun article.
Il vient des États-Unis.|Hij komt uit de Verenigde Staten / Hij komt uit de VS|Pluriel : de.
Elle travaille aux Pays-Bas.|Ze werkt in Nederland / Zij werkt in Nederland|Pays simple : aucun article.
Nous venons d'Italie.|{We/Wij} komen uit Italië|Pays simple : aucun article.
Il vient du Royaume-Uni.|Hij komt uit het Verenigd Koninkrijk|koninkrijk : het.
Mes parents habitent en Espagne.|Mijn ouders wonen in Spanje|Pays simple : aucun article.`),
 ju(`+Ik woon in Polen.|Polen n'est pas un pluriel.
-Ik woon in de Polen.|Pays simple : in Polen.
+We gaan naar de Ardennen.|Pluriel : de.
-Hij komt uit Verenigde Staten.|uit de Verenigde Staten.
+Het Verenigd Koninkrijk is groot.|koninkrijk : het.
-Het België is klein.|België is klein.
+We dromen van het warme Spanje.|Pays avec une qualité : het.
-Ze woont in de Vlaanderen.|Région : in Vlaanderen.`)]},
{t:'Majuscule, adjectif et phrases types',
 av:Q("« une spécialité allemande »","<i>een Duitse specialiteit</i> :: Majuscule, même à l'adjectif, et -e devant un de-woord.","<i>een duitse specialiteit</i> :: L'adjectif de nationalité prend la majuscule.","<i>een Duits specialiteit</i> :: Devant un de-woord : -e.","<i>een Duitser specialiteit</i> :: <i>Duitser</i> : l'homme."),
 c:`<p><b>Majuscule partout</b> : pays, villes, régions, habitants, langues, adjectifs. <i>een Belg, het Nederlands, een Belgische traditie</i>. Le français n'en met ni à la langue ni à l'adjectif.</p>${tab(['Question','Réponse'],[['<i>Uit welk land kom je?</i>','<i>Ik kom uit België.</i>'],['<i>Waar kom je vandaan?</i>','<i>Ik kom uit China.</i>'],['<i>Wat is je nationaliteit?</i>','<i>Ik ben Belg. Ik ben Belgische.</i> (sans article)'],['<i>Welke talen spreek je?</i>','<i>Ik spreek Frans en een beetje Nederlands.</i>']])}<p class="ex">Une bière belge, une voiture allemande, une cliente espagnole : <i>de auto</i> et <i>de klant</i> sont des de-woorden : <i>een Duits<b>e</b> auto, een Spaans<b>e</b> klant</i>. <i>het bier</i> est un het-woord : <i>een Belgisch bier</i>, sans -e (voir le chapitre suivant).</p><p class="pg">« Je suis belge » : <i>Ik ben Belg</i>, sans <i>een</i>. Avec <i>een</i>, on désigne : <i>Een Belg spreekt drie talen.</i> Une marque au singulier : <i>Toyota kom<b>t</b> uit Japan</i> ; deux marques : <i>Audi en Porsche kom<b>en</b> uit Duitsland</i>.</p>`,
 q:[kl("Majuscule ou minuscule en néerlandais ?","majuscule|minuscule",`0|(b/B)elg|Habitant.
0|(n/N)ederlands (la langue)|Langue.
0|een (f/F)ranse krant|Adjectif de nationalité.
0|(v/V)laanderen|Région.
0|een (i/I)taliaanse pizza|Adjectif de nationalité.
1|(m/M)aandag|Jour de la semaine : minuscule, comme en français.
1|(b/B)oekhouder|Métier : minuscule.
1|(j/J)uni|Mois : minuscule.
1|een (d/D)ure auto|Adjectif ordinaire.`),
 td(`Je suis belge (dit par un homme).|Ik ben Belg|Sans article.
Je suis belge (dit par une femme).|Ik ben Belgische / Ik ben Belg|Sans article.
Quelle est ta nationalité ?|Wat is {je/jouw} nationaliteit|« Quelle est » : wat is.
Mon voisin est espagnol.|Mijn buurman is Spanjaard / Mijn buurman is Spaans / Mijn buurman is een Spanjaard|L'homme : Spanjaard.
Anna est néerlandaise.|Anna is Nederlandse / Anna is een Nederlandse / Anna is Nederlands|La femme : adjectif + e.
Toyota vient du Japon.|Toyota komt uit Japan|Une marque : singulier.
Audi et Porsche viennent d'Allemagne.|Audi en Porsche komen uit Duitsland|Deux marques : pluriel.
De quel pays viens-tu ?|Uit welk land kom {je/jij}|het land : welk ; kom sans -t devant je.`),
 X(()=>{const x=pk(NA.filter(y=>!/^(de|het) /.test(y[0]))),[n,s]=pk([['auto','une voiture'],['traditie','une tradition'],['klant','un client'],['krant','un journal'],['tafel','une table']]),b=x[4];return U(`Traduis « ${s} » avec l'adjectif de ce pays : ${x[1]}.`,`${nl(`een ${b} ${n}`)} :: Majuscule, et -e devant un de-woord.`,`${nl(`een ${b[0].toLowerCase()+b.slice(1)} ${n}`)} :: Il manque la majuscule.`,`${nl(`een ${x[5]} ${n}`)} :: Il manque le -e : <i>de ${n}</i>.`,`${nl(`een ${x[3]} ${n}`)} :: ${nl(x[3])} : l'homme.`)})]}
],
cas:[
{t:'Le stand 14 au salon des exportateurs',
 x:"<p>Terril tient un stand à Bruxelles. Tu accueilles les visiteurs et tu remplis en néerlandais la fiche de chacun. Quatre badges attendent :</p><ul><li>Marek Nowak, Polen</li><li>Ingrid Berg, Zweden</li><li>Luigi Conti, Italië</li><li>Hannah Gruber, Oostenrijk</li></ul>",
 et:[
 Tn("<i>Marek komt uit Polen. Hij is ______.</i> (homme)","Pool / een Pool","Adjectif <i>Pools</i>, sans -s : <i>Pool</i>.",{err:[['pools','Pools : l\'adjectif, ou la langue.'],['poolse','La femme.'],['polen','Le pays.']]}),
 Tn("<i>Ingrid komt uit Zweden. Zij is ______.</i> (femme)","Zweedse / een Zweedse","Adjectif <i>Zweeds</i> + e.",{err:[['zweed','L\'homme.'],['zweeds','L\'adjectif : ajoute -e.']]}),
 K("Quelle langue pour chacun ?","Pools|Zweeds|Italiaans|Duits","0 Marek :: Pologne : <i>Pools</i>.","1 Ingrid :: Suède : <i>Zweeds</i>.","2 Luigi :: Italie : <i>Italiaans</i>.","3 Hannah :: Autriche : on y parle allemand, <i>Duits</i>."),
 Q("Tu présentes Luigi à ta responsable.","<i>Dit is Luigi Conti. Hij is Italiaan.</i> :: <i>dit is</i>, et le nom de l'homme.","<i>Dit is Luigi Conti. Hij is Italiaans man.</i> :: Le modèle <i>-man</i> ne vaut pas ici.","<i>Dit is Luigi Conti. Hij is een Italiaans.</i> :: L'erreur du syllabus p. 33 : il faut <i>Italiaan</i>.","<i>Dit is Luigi Conti. Hij is italiaan.</i> :: Il manque la majuscule."),
 Q("Hannah te demande si la brochure existe en allemand.","<i>Hebt u de tekst in het Duits?</i> :: Après une préposition : <i>het Duits</i>.","<i>Hebt u de tekst in Duits?</i> :: Il manque <i>het</i>.","<i>Hebt u de tekst in de Duitse?</i> :: <i>een Duitse</i> : une Allemande.","<i>Hebt u de tekst in het Duitsland?</i> :: Le pays."),
 Tn("Un visiteur écrit : <i>Ik kom uit Verenigde Staten.</i> Corrige toute la phrase.","Ik kom uit de Verenigde Staten","Nom de pays au pluriel : <i>de</i>."),
 R("Rédige en néerlandais, pour ta responsable, la présentation des quatre visiteurs : 50 à 70 mots. Pour chacun : pays, nationalité, langue.",["Homme ou femme : la bonne forme pour chacun","Majuscule à toutes les nationalités et langues","Hannah : <i>Oostenrijkse</i>, mais elle parle <i>Duits</i>","<i>komt uit</i> + pays sans article","Pas d'article après <i>is</i>"],"<i>Marek Nowak komt uit Polen. Hij is Pool en hij spreekt Pools. Ingrid Berg komt uit Zweden. Ze is Zweedse en ze spreekt Zweeds. Luigi Conti komt uit Italië: hij is Italiaan en zijn moedertaal is Italiaans. Hannah Gruber komt uit Oostenrijk. Ze is Oostenrijkse, maar ze spreekt Duits. Ze heeft een vraag over de tekst in het Duits.</i>")],
 fin:"Quatre réflexes : le pays sans article, l'homme à mémoriser, la femme en adjectif + e, la majuscule partout."},
{t:"Le dépliant à corriger avant l'impression",
 x:"<p>Un collègue francophone a rédigé ce texte pour un dépliant. L'imprimeur attend.</p><p><i>(1) Wij verkopen belgische chocolade in heel Europa. (2) De klanten wonen in de Nederland, (3) in de Verenigde Staten en (4) in het Verenigd Koninkrijk. (5) De directeur is een Nederlands en (6) zijn vrouw is Portugeese. (7) Wij schrijven graag in Engels!</i></p>",
 et:[
 M("Quelles parties contiennent une faute ?","+(1) belgische chocolade :: Majuscule : <i>Belgische</i>.","+(2) in de Nederland :: Pays simple : aucun article.","-(3) in de Verenigde Staten :: Correct : pluriel.","-(4) in het Verenigd Koninkrijk :: Correct : <i>koninkrijk</i>, het.","+(5) een Nederlands :: L'homme : <i>Nederlander</i>.","+(6) Portugeese :: Syllabe ouverte : <i>Portugese</i>.","+(7) in Engels :: Après une préposition : <i>in het Engels</i>."),
 Tn("Corrige (2) : <i>in de Nederland</i>","in Nederland","Pays simple : aucun article.",{err:[['in het nederland','Aucun article devant un pays simple.'],['in nederlands','Nederlands : la langue ou l\'adjectif.']]}),
 Tn("Corrige (5) : <i>De directeur is een Nederlands.</i> Écris la phrase entière.","De directeur is een Nederlander / De directeur is Nederlander / De directeur is Nederlands","L'homme : <i>een Nederlander</i>."),
 Tn("Corrige (6) : <i>Portugeese</i>","Portugese / Een Portugese","<i>Por-tu-ge-se</i> : syllabe ouverte, un seul e.",{err:[['portugees','L\'homme, ou l\'adjectif : ajoute -e et retire un e.']]}),
 Q("Ton collègue veut ajouter « des clients chinois ». Que lui réponds-tu ?","<i>Chinese klanten</i> :: Adjectif + e au pluriel, avec un seul e et une majuscule.","<i>Chinees klanten</i> :: Au pluriel, l'adjectif prend -e.","<i>chinese klanten</i> :: Il manque la majuscule.","<i>Chineese klanten</i> :: Syllabe ouverte : un seul e."),
 Q("Il veut aussi écrire « le chaud Portugal ».","<i>het warme Portugal</i> :: Pays avec une qualité : <i>het</i>, et adjectif + e.","<i>warme Portugal</i> :: Avec une qualité, l'article revient.","<i>de warme Portugal</i> :: Les pays sont neutres : <i>het</i>.","<i>het warm Portugal</i> :: Après <i>het</i>, l'adjectif prend -e."),
 R("Récris le dépliant sans faute et ajoute une phrase sur les clients d'un autre pays du cours, avec sa langue.",["<i>Belgische</i> avec majuscule","<i>in Nederland</i>, <i>in de Verenigde Staten</i>, <i>in het Verenigd Koninkrijk</i>","<i>Nederlander</i> et <i>Portugese</i>","<i>in het Engels</i>"],"<i>Wij verkopen Belgische chocolade in heel Europa. De klanten wonen in Nederland, in de Verenigde Staten en in het Verenigd Koninkrijk. De directeur is Nederlander en zijn vrouw is Portugese. Wij schrijven graag in het Engels! We hebben ook klanten in Oostenrijk: zij spreken Duits.</i>")],
 fin:"En relecture, cherche dans cet ordre : majuscules, articles devant les pays, homme ou adjectif, <i>het</i> après la préposition."}
]}]})(),
/* ---------------------------------------------------------------- 6 */
...(()=>{
const het=DH.filter(x=>x[0]==='het'),dew=DH.filter(x=>x[0]==='de'),ind=w=>w.replace(/^! /,'exception : '),dit=([a,m,w])=>`<b>${a} ${m}</b> : ${ind(w)}.`;
/* cinq mots à classer, tirés dans deux réserves */
const art=(a,b)=>X(()=>{const n=ri(2,3);return K("<i>de</i> ou <i>het</i> ?","de|het",...sh([...sh(a).slice(0,n),...sh(b).slice(0,5-n)]).map(x=>`${x[0]==='de'?0:1} ${x[1]} :: ${dit(x)}`))});
const pourq=l=>X(()=>{const x=pk(l.filter(y=>y[2][0]!=='!')),o=sh([...new Set(l.filter(y=>y[2]!==x[2]).map(y=>y[2]))]).slice(0,3);return Q(`Quel indice justifie <i>${x[0]} ${x[1]}</i> ?`,`${x[2]} :: ${dit(x)}`,...o.map(w=>`${ind(w)} :: Exemple : ${l.filter(y=>y[2]===w).map(y=>y[0]+' '+y[1])[0]}.`))});
/* nom | article | pluriel et adjectif | forme en -e */
const NO=li(`tafel|de|tafels
trein|de|treinen
winkel|de|winkels
tuin|de|tuinen
bus|de|bussen
huis|het|huizen
boek|het|boeken
station|het|stations
kantoor|het|kantoren
museum|het|musea`),AD=li(`groot|grote
klein|kleine
mooi|mooie
nieuw|nieuwe
oud|oude
duur|dure
wit|witte`);
const adj=X(()=>{const[n,a,p]=pk(NO),[b,e]=pk(AD),k=pk([0,0,1,2,3,4]),N=a==='de',[ph,r,w]=[[`een * ${n}`,N?e:b,N?`een + de-woord : -e`:`een + het-woord singulier : le seul cas sans -e devant un nom`],[`${a} * ${n}`,e,`Article défini : toujours -e`],[`twee * ${p}`,e,'Pluriel : toujours -e'],[`de * ${p}`,e,'Pluriel : toujours -e'],[`${maj(a)} ${n} is *.`,b,'Attribut, après zijn : jamais de -e']][k];
 return Tn(`Accorde <b>${b}</b>.${creux(ph)}`,r,`${plein(ph,r)}<br>${w}. ${a==='de'?'De':'Het'} ${n}, de ${p}.`,{err:r===b?[[e,N?'Après zijn, l\'adjectif ne change jamais.':'een + het-woord singulier, ou attribut : pas de -e.']]:[[b,'Il manque -e. Demande-toi : attribut, ou een devant un het-woord ? Si non, -e.'],[b+'e','Vérifie l\'orthographe : la syllabe s\'ouvre.']].filter(([x])=>x!==r),h:['1. Devant le nom, ou après <i>zijn</i> ? 2. Si devant : <i>een</i> + het-woord singulier ?']})});
return[{id:'n6',ref:'Syllabus p. 118-131',t:'Syllabes, adjectif, de ou het',but:"Écrire juste grâce aux syllabes, accorder l'adjectif et choisir l'article sans le tirer au sort.",
n:[
{t:'Couper en syllabes',
 av:Q("<i>ven…ster</i> (fenêtre) : où coupe-t-on, et pourquoi ?","<i>ven-ster</i> : trois consonnes, la première syllabe en garde une. :: n | st.","<i>vens-ter</i> : on coupe après deux consonnes. :: La première syllabe n'en prend qu'une.","<i>venst-er</i> : on isole la terminaison. :: Une consonne au moins commence la syllabe suivante.","<i>ve-nster</i> : la consonne va à la suite. :: C'est la règle pour <b>une seule</b> consonne."),
 c:`${tab(['Entre deux voyelles','Coupe','Exemples'],[['<b>une</b> consonne','elle commence la syllabe suivante','<i>ma-ken, moe-ten, zeu-ren</i>'],['<b>plusieurs</b> consonnes','la première syllabe en garde une','<i>paar-den, din-gen, wen-nen, ven-ster</i>'],['mot <b>composé</b>',"à la frontière des mots d'origine",'<i>waar-om, schrijf-inkt, huur-au-to</i>']])}<p>Cette coupe commande toute l'orthographe : c'est elle qui dit si une syllabe est ouverte ou fermée.</p><p class="ex"><i>wandelen</i> : n et d entre deux voyelles, la première garde n : <i>wan-d…</i> Puis une seule consonne, l : <i>wan-de-len</i>.</p><p class="pg"><i>waarom</i> se coupe <i>waar-om</i>, pas ✗ <i>waa-rom</i> : c'est <i>waar</i> + <i>om</i>. En fin de ligne, on n'abandonne jamais une lettre seule : <i>apart</i> ne se coupe pas.</p>`,
 q:[td(`wonen|wo-nen|Une consonne : elle passe à la suite.
nummer|num-mer|Deux consonnes : une de chaque côté.
beginnen|be-gin-nen|Une consonne (g), puis deux (nn).
docenten|do-cen-ten|Une consonne (c), puis deux (nt).
studeren|stu-de-ren|Une consonne à chaque fois.
politie|po-li-tie|Une consonne à chaque fois.
postcode|post-co-de|Mot composé : post + code.
achternaam|ach-ter-naam|ch est un seul son ; puis achter + naam.
supermarkt|su-per-markt|Mot composé : super + markt.
voornaam|voor-naam|Mot composé : voor + naam.
verhuizen|ver-hui-zen|r et h : une de chaque côté ; puis une consonne, z.
zwemmen|zwem-men|Deux consonnes : une de chaque côté.
moeder|moe-der|Une consonne ; oe est une seule voyelle.
collega|col-le-ga|Deux consonnes (ll), puis une (g).
maandag|maan-dag|Mot composé : maan + dag.`,'Coupe en syllabes, avec des tirets (exemple : com-pu-ter).'),
 ju(`+wer-ken|Deux consonnes : une de chaque côté.
-we-rken|Deux consonnes : wer-ken.
+brie-ven|Une consonne : elle passe à la suite.
-briev-en|Une consonne : brie-ven.
+waar-om|Mot composé : waar + om.
-waa-rom|Mot composé : waar-om.
+pak-ken|Deux consonnes : une de chaque côté.
-pakk-en|pak-ken.
+le-ra-ren|Une consonne à chaque fois.
-ler-ar-en|le-ra-ren.
+huur-au-to|Mot composé : huur + auto.`,'Coche les mots bien coupés.')]},
{t:'Syllabe ouverte, syllabe fermée',
 av:Q("Dans <i>lo-pen</i>, comment se prononce le <i>o</i> ?","long :: La syllabe <i>lo</i> finit par une voyelle : elle est ouverte, donc longue.","court :: Une seule voyelle ne suffit pas : il faut aussi une syllabe fermée.","muet :: Seul le <i>e</i> peut être muet.","long, parce qu'il y a deux <i>o</i> :: Il n'y en a qu'un."),
 c:`${tab(['Syllabe','Écriture','Son','Exemples'],[['<b>ouverte</b> (finit par une voyelle)','une voyelle','<b>longue</b>','<i>da-gen, lo-pen</i>'],['<b>fermée</b> (finit par une consonne)','une voyelle','<b>courte</b>','<i>dag, pop, bus</i>'],['<b>fermée</b>','deux voyelles','<b>longue</b>','<i>maart, hoop, vuur</i>']])}<p><i>ie, ui, oe, eu, ou, au, ei, ij</i> ne changent jamais.</p><p class="ex"><i>dag</i> : fermée, une voyelle, <b>a court</b>. <i>da-gen</i> : ouverte, <b>a long</b>. Le même mot change de son au pluriel, et c'est l'orthographe qui te le dit.</p><p class="pg">Ne compte pas les lettres : regarde <b>où finit la syllabe</b>. <i>ma-ken</i> et <i>maart</i> ont tous deux un a long, l'un avec une lettre, l'autre avec deux.</p>`,
 q:[kl("La voyelle soulignée est-elle courte ou longue ?","courte|longue",`0|b<u>u</u>s|Fermée, une voyelle.
0|m<u>a</u>n|Fermée, une voyelle.
0|p<u>e</u>n-nen|pen : fermée, une voyelle.
0|d<u>a</u>g|Fermée, une voyelle.
0|b<u>o</u>s-sen|bos : fermée, une voyelle.
1|m<u>a</u>-nen|ma : ouverte.
1|d<u>a</u>-gen|da : ouverte.
1|h<u>oo</u>p|Fermée, deux voyelles.
1|m<u>u</u>-ren|mu : ouverte.
1|v<u>uu</u>r|Fermée, deux voyelles.
1|sl<u>a</u>-pen|sla : ouverte.
1|m<u>aa</u>rt|Fermée, deux voyelles.`,6),
 kl("La première syllabe est-elle ouverte ou fermée ?","ouverte|fermée",`0|spreken|spre-ken.
0|wonen|wo-nen.
0|talen|ta-len.
0|namen|na-men.
0|lezen|le-zen.
1|pakken|pak-ken.
1|werken|wer-ken.
1|lessen|les-sen.
1|nummer|num-mer.
1|mannen|man-nen.`)]},
{t:'Doubler la voyelle ou la consonne',
 av:Q("<i>de man</i>, au pluriel :","<i>de mannen</i> :: Le a est court. Sans doubler le n, on lirait <i>ma-nen</i>, avec un a long.","<i>de manen</i> :: <i>ma-nen</i> : a long. Un autre mot.","<i>de maannen</i> :: On change la consonne, pas la voyelle.","<i>de mans</i> :: Ce nom prend <i>-en</i>."),
 c:`<p>Ajouter <i>-en</i> ou <i>-e</i> déplace la coupe. Pour <b>garder le son</b>, on corrige l'écriture.</p>${tab(['On garde','Ce qu\'on fait','Exemples'],[['une voyelle <b>courte</b>','on double la consonne','<i>pen, pe<b>nn</b>en · man, ma<b>nn</b>en · slim, sli<b>mm</b>e</i>'],['une voyelle <b>longue</b>','on retire une voyelle','<i>muur, m<b>u</b>ren · droom, dr<b>o</b>men · groot, gr<b>o</b>te</i>'],['ie, oe, ui, ij, ei, ou…','rien','<i>boek, boeken · trein, treinen</i>']])}<p>C'est la règle du présent, lue à l'envers : <i>lopen, ik loop</i> ; <i>pakken, ik pak</i>. Et <i>s, f</i> redeviennent <i>z, v</i> en début de syllabe : <i>huis, hui<b>z</b>en</i>.</p><p class="ex"><i>droom</i> + en. Le o est long. <i>dro-men</i> : syllabe ouverte, donc longue avec un seul o. <i>dromen</i>. Et <i>bus</i> + en : u court, il faut fermer la syllabe : <i>bus-sen</i>.</p><p class="pg">Exception du quotidien : <i>dag, dagen</i>, sans double g. Le a devient vraiment long au pluriel.</p>`,
 q:[td(`pen|pennen|e court : on double la consonne.
muur|muren|u long : syllabe ouverte, une seule voyelle.
man|mannen|a court : on double la consonne.
droom|dromen|o long : syllabe ouverte, une seule voyelle.
bus|bussen|u court : on double la consonne.
les|lessen|e court : on double la consonne.
naam|namen|a long : syllabe ouverte, une seule voyelle.
taal|talen|a long : syllabe ouverte, une seule voyelle.
boek|boeken|oe ne change jamais.
trein|treinen|ei ne change jamais.
huis|huizen|ui ne change pas ; s redevient z.
bos|bossen|o court : on double la consonne.
jaar|jaren|a long : syllabe ouverte, une seule voyelle.
dag|dagen|Exception : le a s'allonge, pas de double g.
zin|zinnen|i court : on double la consonne.`,'Écris le pluriel en -en, sans article.'),
 td(`groot|grote|o long : syllabe ouverte, une seule voyelle.
slim|slimme|i court : on double la consonne.
duur|dure|u long : syllabe ouverte, une seule voyelle.
wit|witte|i court : on double la consonne.
klein|kleine|ei ne change jamais.
droog|droge|o long : syllabe ouverte, une seule voyelle.
goed|goede|oe ne change jamais.
Chinees|Chinese|e long : syllabe ouverte, une seule voyelle.
warm|warme|Deux consonnes différentes : war-me, la syllabe reste fermée.
zwart|zwarte|Deux consonnes différentes : zwar-te, la syllabe reste fermée.`,"Ajoute la terminaison -e à l'adjectif."),
 ju(`+de mannen|a court : double n.
-de manen (de man)|a court : de mannen.
+de muren|u long : une seule voyelle.
-de muuren|Syllabe ouverte : de muren.
+een grote tafel|o long : une seule voyelle.
-een groote tafel|Syllabe ouverte : een grote tafel.
+de boeken|oe ne change jamais.
-de busen (de bus)|u court : de bussen.
+de huizen|s redevient z.
-de huisen|s redevient z : de huizen.`)]},
{t:"L'adjectif : -e ou rien",
 av:Q("« une grande maison » (<i>het huis</i>)","<i>een groot huis</i> :: <i>een</i> + het-woord au singulier : le seul cas où l'adjectif devant le nom reste nu.","<i>een grote huis</i> :: Ce serait juste avec un de-woord : <i>een grote tafel</i>.","<i>een groote huis</i> :: Ni -e ici, ni double o en syllabe ouverte.","<i>een huis groot</i> :: L'adjectif se place avant le nom."),
 c:`${tab(['','Singulier','Pluriel'],[['<i>een</i> + de-woord','<i>een grot<b>e</b> man</i>','<i>grot<b>e</b> mannen</i>'],['<i>een</i> + het-woord','<i>een <b>groot</b> huis</i>','<i>grot<b>e</b> huizen</i>'],['<i>de</i>','<i>de grot<b>e</b> man</i>','<i>de grot<b>e</b> mannen</i>'],['<i>het</i>','<i>het grot<b>e</b> huis</i>','<i>de grot<b>e</b> huizen</i>']])}<p>Deux questions suffisent :</p><ol><li>L'adjectif est-il <b>après le verbe</b> (<i>zijn, lijken, worden, vinden</i>) ? Alors rien : <i>Het huis is <b>groot</b>. Ik vind de huizen <b>groot</b>.</i></li><li>Sinon, est-ce <b><i>een</i> + het-woord au singulier</b> ? Alors rien. Dans tous les autres cas : <b>-e</b>.</li></ol><p class="ex"><i>Lotte heeft een (nieuw) boek gekocht.</i> Devant le nom ; <i>een</i> ; <i>het boek</i>, singulier : <i>een <b>nieuw</b> boek</i>. <i>De (nieuw) boeken</i> : pluriel : <i>nieuw<b>e</b></i>.</p><p class="pg">Titres et métiers officiels restent souvent nus au singulier : <i>een burgerlijk ingenieur</i>, mais <i>de burgerlijke ingenieurs</i>.</p>`,
 q:[adj,ju(`+een mooi boek|een + het-woord singulier : rien.
-een mooie boek|het boek : een mooi boek.
+een mooie tafel|een + de-woord : -e.
-een mooi tafel|de tafel : een mooie tafel.
+Ik vind de huizen duur.|Attribut : rien.
-Ik vind de huizen dure.|Attribut : Ik vind de huizen duur.
+het nieuwe museum|Article défini : -e.
-het nieuw museum|Article défini : het nieuwe museum.
+twee kleine kinderen|Pluriel : -e.
-twee klein kinderen|Pluriel : twee kleine kinderen.
+De les is interessant.|Attribut : rien.`),adj]},
{t:'Les adjectifs de matière',
 av:Q("« une table en bois »","<i>een houten tafel</i> :: Matière + <i>-en</i>, devant le nom.","<i>een hout tafel</i> :: Le nom seul ne sert pas d'adjectif.","<i>een houte tafel</i> :: La terminaison est <i>-en</i>, pas <i>-e</i>.","<i>een tafel in hout</i> :: Calque du français : on place l'adjectif devant."),
 c:`<p>Matière + <b>-en</b>, toujours devant le nom, toujours invariable.</p>${tab(['Matière','Adjectif'],[['<i>goud</i>, or','<i>gouden</i>'],['<i>zilver</i>, argent','<i>zilveren</i>'],['<i>brons</i>, bronze','<i>bron<b>z</b>en</i>'],['<i>ijzer</i>, fer','<i>ijzeren</i>'],['<i>hout</i>, bois','<i>houten</i>'],['<i>glas</i>, verre','<i>gla<b>z</b>en</i>'],['<i>papier</i>, papier','<i>papieren</i>'],['<i>karton</i>, carton','<i>karto<b>nn</b>en</i>'],['<i>wol</i>, laine','<i>wo<b>ll</b>en</i>'],['<i>katoen</i>, coton','<i>katoenen</i>']])}<p class="ex"><i>karton</i> + en : o court, on double : <i>kartonnen</i>. <i>glas</i> + en : s en début de syllabe devient z : <i>glazen</i>. <i>Twee <b>kartonnen</b> dozen, een <b>glazen</b> huis.</i></p><p class="pg">Même après <i>een</i> + het-woord, <i>-en</i> reste : <i>een houten huis</i>. Et pas de comparatif : une table n'est pas « plus en bois » qu'une autre.</p>`,
 q:[X(()=>{const[m,a,n,f]=pk(li(`goud|gouden|een * ring|une bague en or
zilver|zilveren|een * ring|une bague en argent
brons|bronzen|een * deur|une porte en bronze
ijzer|ijzeren|een * tafel|une table en fer
hout|houten|een * stoel|une chaise en bois
hout|houten|een * huis|une maison en bois
glas|glazen|een * deur|une porte en verre
papier|papieren|een * zak|un sac en papier
karton|kartonnen|twee * dozen|deux boîtes en carton
wol|wollen|een * trui|un pull en laine
katoen|katoenen|een * hemd|une chemise en coton`));return Tn(`« ${f} » (<i>${m}</i>)${creux(n)}`,a,`${plein(n,a)}<br>Matière + -en, invariable${{brons:' ; s devient z',glas:' ; s devient z',karton:' ; o court, double n',wol:' ; o court, double l'}[m]||''}.`,{err:[[m,'Le nom de la matière prend -en pour devenir adjectif.'],[m+'e','La terminaison est -en, pas -e.'],[m+'en','Vérifie l\'orthographe : voyelle courte, ou s en début de syllabe ?']].filter(([w])=>w!==a)})}),
 ju(`+een houten huis|Matière : -en, même avec un het-woord.
-een hout huis|Matière + -en : een houten huis.
+een gouden ring|Matière : -en.
-een goude ring|La terminaison est -en : een gouden ring.
+wollen truien|o court : double l.
-wolen truien|o court : wollen truien.
+een papieren zak|Matière : -en.
-een glasen deur|s devient z : een glazen deur.
+kartonnen dozen|o court : double n.`)]},
{t:"een, de, het, ou pas d'article",
 av:Q("« J'ai de l'argent. »","<i>Ik heb geld.</i> :: Pas de partitif en néerlandais : du, de la, des ne se traduisent pas.","<i>Ik heb van het geld.</i> :: Calque de « de l' ».","<i>Ik heb het geld.</i> :: « J'ai <b>l'</b>argent », un argent précis.","<i>Ik heb een geld.</i> :: <i>geld</i> ne se compte pas."),
 c:`<ul><li><b>een</b> : un, une. Pas de pluriel : <i>een man, mannen</i>.</li><li><b>het</b> : neutre <b>singulier</b>. <b>de</b> : masculin, féminin et <b>tous les pluriels</b> : <i>het kind, de kinderen</i>.</li></ul>${tab(["Pas d'article",'Exemple'],[['matière, quantité non précisée','<i>Ik drink melk. Ik heb geld.</i>'],['après <i>geen</i>','<i>Ik heb geen geld.</i>'],['pays, ville, langue après un verbe','<i>Ik woon in België. Ik leer Spaans.</i>'],['titre + nom','<i>Koning Filip</i>'],['fêtes','<i>Het is bijna Kerstmis.</i>']])}${tab(['Mais un article quand…','Exemple'],[["c'est précis",'<i><b>Het</b> vlees van Delhaize is duurder.</i>'],['titre sans nom','<i><b>de</b> president van Frankrijk</i>']])}<p class="ex">« Je bois du lait, mais le lait de la cafétéria est mauvais. » <i>Ik drink melk, maar <b>de</b> melk van de cafetaria is slecht.</i> Première fois : quantité vague. Deuxième : un lait précis.</p><p class="pg"><i>een boek</i> : un livre, n'importe lequel. <i>één boek</i> : un seul livre. Les accents changent le sens.</p>`,
 q:[td(`J'ai de l'argent.|Ik heb geld|Quantité vague : aucun article.
Je n'ai pas d'argent.|Ik heb geen geld|geen remplace « ne pas de », sans article.
Je bois du lait.|Ik drink melk|Quantité vague : aucun article.
J'apprends l'espagnol.|Ik leer Spaans|Langue après un verbe : aucun article.
C'est bientôt Noël.|Het is bijna Kerstmis|Fête : aucun article.
Elle boit du café.|{Ze/Zij} drinkt koffie|Quantité vague : aucun article.
Nous n'avons pas de questions.|{We/Wij} hebben geen vragen|geen, sans article.
Il achète du pain.|Hij koopt brood|Quantité vague : aucun article.`),
 kl("Faut-il un article ?","aucun|de|het",`0|<i>Ik drink … water.</i>|Quantité vague.
0|<i>We hebben geen … tijd.</i>|Après geen.
0|<i>Ze leert … Nederlands.</i>|Langue après un verbe.
0|<i>… Koning Filip woont in Brussel.</i>|Titre + nom.
0|<i>Het is bijna … Pasen.</i>|Fête.
1|<i>… koning woont in Brussel.</i>|Titre sans nom : article.
1|<i>… kinderen spelen buiten.</i>|Pluriel précis : de.
1|<i>… president van Frankrijk komt.</i>|Titre sans nom : article.
2|<i>… vlees van deze winkel is duur.</i>|Précis, het vlees.
2|<i>… kind slaapt.</i>|het kind, précis.
2|<i>… geld ligt op de tafel.</i>|Précis, het geld.`,6),
 ju(`+Ik heb geen tijd.|geen, sans article.
-Ik heb geen de tijd.|geen exclut l'article.
+de kinderen|Tous les pluriels : de.
-het kinderen|Pluriel : de kinderen.
+Ik eet soep.|Quantité vague.
-Ik eet van de soep.|Pas de partitif : Ik eet soep.
+Ik heb maar één broer.|Un seul : avec accents.
-Ik leer het Spaans.|Langue après un verbe : Ik leer Spaans.
+De president van Frankrijk spreekt.|Titre sans nom.`)]},
{t:'Les het-woorden : les reconnaître',
 av:Q("Lequel de ces mots prend <i>het</i> ?","<i>hondje</i> :: Tous les diminutifs en <i>-je</i> : <i>het</i>.","<i>vrijheid</i> :: <i>-heid</i> : <i>de</i>.","<i>bakker</i> :: Une personne : <i>de</i>.","<i>informatie</i> :: <i>-tie</i> : <i>de</i>."),
 c:`${tab(['Indice','Exemples','Exceptions'],[['diminutifs en <b>-je</b>','<i>het hondje, het boekje</i>','aucune'],['préfixe inaccentué <b>be-, ge-, ver-, ont-</b>, deux syllabes','<i>het begin, het gemis, het verslag, het ontbijt</i>','<i>de verkoop, de verhuur, de ontvangst</i>'],['<b>infinitif</b> pris comme nom','<i>het eten, het leven</i>','aucune'],['points cardinaux, métaux, langues, jeux','<i>het zuiden, het goud, het Nederlands, het voetbal</i>','aucune'],['<b>-isme, -asme, -ment, -sel, -um, -ect</b>','<i>het realisme, het enthousiasme, het testament, het voedsel, het centrum, het project</i>','<i>de datum</i>']])}<p class="ex"><i>beroep</i> : préfixe <i>be-</i>, deux syllabes, accent sur <i>roep</i> : <i>het beroep</i>. <i>museum</i> : <i>-um</i> : <i>het museum</i>.</p><p class="pg">Beaucoup de mots courants n'ont aucun indice : <i>het land, het adres, het antwoord, het nummer, het jaar, het boek, het station</i>. Ceux-là s'apprennent avec leur article, dès la première rencontre.</p>`,
 q:[art(dew.filter(x=>x[2][0]!=='!'),het.filter(x=>x[2][0]!=='!')),pourq(het),kl("Sans indice, il faut avoir appris : <i>de</i> ou <i>het</i> ?","de|het",`1|land|het land.
1|adres|het adres.
1|antwoord|het antwoord.
1|nummer|het nummer.
1|jaar|het jaar.
1|boek|het boek.
1|station|het station.
1|strand|het strand.
1|bos|het bos.
1|restaurant|het restaurant.
0|naam|de naam.
0|les|de les.
0|tekst|de tekst.
0|cursus|de cursus.
0|postcode|de postcode.
0|gemeente|de gemeente.
0|zee|de zee.
0|bioscoop|de bioscoop.
0|supermarkt|de supermarkt.`,6)]},
{t:'Les de-woorden, et le pronom qui remplace',
 av:Q("<i>De kat is ziek. Ik breng ______ naar de dokter.</i>","<i>haar</i> :: Le cours traite <i>de kat</i> comme un féminin : <i>zij, haar</i>.","<i>het</i> :: <i>het</i> remplace un het-woord.","<i>de</i> :: <i>de</i> est un article.","<i>ze kat</i> :: Un pronom remplace le nom, il ne l'accompagne pas."),
 c:`${tab(['Indices de <b>de</b>','Exceptions en <i>het</i>'],[['personnes, métiers, fruits, fleurs, arbres, maladies, saisons, instruments','<i>het kind, het personeel, het lid, het individu, het paar</i>'],['rivières, montagnes, lettres, chiffres','aucune'],["dérivé d'un radical sans préfixe : <i>de hoop, de aankoop</i>",'<i>het werk</i>'],['<b>-or, -ing, -heid, -(n)is, -iteit, -tie, -ij, -ica, -iek, -uur, -theek, -st</b>','<i>het vonnis, het salaris, het publiek</i>'],['<b>-ade, -ide, -ode, -ude, -age, -ine, -de, -te, -se, -es</b>','<i>het magazine, het einde, het gedeelte, het gesteente</i>']])}<p>Pour remplacer un nom :</p>${tab(['Nom','Sujet','Complément'],[['<b>het</b>-woord','<i>het</i>','<i>het</i>'],['<b>de</b>, masculin : hommes, arbres, montagnes, <i>-aar, -er, -ier, -us</i>','<i>hij</i>','<i>hem</i>'],['<b>de</b>, féminin : femmes, fleurs, instruments, abstraits et sciences, <i>-in, -heid, -teit, -ing, -nis, -ij, -ie, -theek, -tuur</i>','<i>zij</i>','<i>haar</i>']])}<p class="ex"><i>De vogel? Ik zie <b>hem</b>. De kat? Ik zie <b>haar</b>. Het geluk? Ik zoek <b>het</b> overal.</i></p><p class="pg">« Il » pour une chose ne se traduit pas toujours par <i>hij</i> : <i>Het boek? <b>Het</b> ligt op de tafel.</i></p>`,
 q:[art(dew,het.filter(x=>x[2][0]==='!')),pourq(dew),
 tr("Remplace le nom : <i>hem, haar</i> ou <i>het</i> ?",`Het boek? Ik lees *.|het|Un het-woord.
De verzekering? Ik betaal * elke maand.|haar|-ing : féminin.
De cursus? Ik volg * op dinsdag.|hem|-us : masculin.
Het verslag? Ik schrijf * morgen.|het|Un het-woord.
De bakker? Ik ken * goed.|hem|Un homme, -er : masculin.
De bibliotheek? Ik zoek *.|haar|-theek : féminin.
De politie? Bel * nu!|haar|-ie : féminin.
Het adres? Ik geef * straks.|het|Un het-woord.
De roos? Ik geef * aan Lotte.|haar|Une fleur : féminin.
Het ontbijt? We nemen * om acht uur.|het|Un het-woord.
De viool? Hij pakt *.|haar|Un instrument : féminin.`)]}
],
cas:[
{t:'La page produits du magasin',
 x:"<p>Un magasin de meubles de Courtrai te confie sa page de produits. Voici la liste brute, sans accord ni article :</p><ul><li><i>tafel, hout, groot</i> (de tafel)</li><li><i>boek, oud, klein</i> (het boek)</li><li><i>lamp, glas, mooi</i> (de lamp)</li><li><i>doos, karton</i> (de doos, au pluriel : <i>dozen</i>)</li></ul>",
 et:[
 Tn("« une grande table en bois » : <i>een ______ ______ tafel</i>. Écris les deux adjectifs, dans l'ordre du français.","grote houten","<i>groot</i> + e devant un de-woord, <i>hout</i> + en.",{err:[['groot houten','Devant un de-woord : grote.'],['groote houten','Syllabe ouverte : un seul o.'],['grote hout','Matière + -en : houten.'],['houten grote','Garde l\'ordre : la matière se place contre le nom.']]}),
 Q("« un petit livre ancien »","<i>een klein oud boek</i> :: <i>een</i> + het-woord singulier : aucun -e, à aucun des deux.","<i>een kleine oude boek</i> :: <i>het boek</i> : pas de -e après <i>een</i>.","<i>een klein oude boek</i> :: Les deux adjectifs suivent la même règle.","<i>een kleine oud boek</i> :: Les deux adjectifs suivent la même règle."),
 Tn("« la belle lampe en verre » : <i>de ______ ______ lamp</i>.","mooie glazen","<i>de</i> + adjectif : -e. <i>glas</i> : s devient z, + en.",{err:[['mooi glazen','Après de : mooie.'],['mooie glasen','s en début de syllabe devient z.']]}),
 Tn("« deux boîtes en carton » : écris l'expression entière.","twee kartonnen dozen / 2 kartonnen dozen","<i>karton</i>, o court : <i>kartonnen</i>. <i>doos</i>, o long : <i>dozen</i>.",{err:[['twee kartonen dozen','o court : double n.'],['twee karton dozen','Matière + -en.'],['twee kartonnen doozen','Syllabe ouverte : un seul o.']]}),
 K("Dans les phrases d'accroche, quel article ?","aucun|de|het","0 Wij verkopen … meubelen in heel België. :: Quantité vague, pluriel : aucun.","1 … kwaliteit is goed. :: <i>-iteit</i> : de.","2 … hout komt uit Finland. :: <i>het hout</i>, précis.","1 … bestelling is gratis. :: <i>-ing</i> : de.","2 … begin van de solden is op zaterdag. :: Préfixe <i>be-</i> : het."),
 M("Quelles phrases peut-on mettre en ligne ?","+De tafel is groot. :: Attribut : sans -e.","-De tafel is grote. :: Attribut : <i>groot</i>.","+Het oude boek kost tien euro. :: <i>het</i> + adjectif : -e.","-Het oud boek kost tien euro. :: Article défini : <i>oude</i>.","+Wij hebben witte lampen. :: Pluriel : -e, et double t."),
 R("Rédige l'annonce de deux produits de ton choix : 45 à 60 mots. Pour chacun : un adjectif devant le nom, un attribut après <i>zijn</i>, une matière, un prix.",["<i>een</i> + het-woord : adjectif nu ; sinon -e","Attribut sans -e","Matière en <i>-en</i>","<i>de / het</i> justes, pas de partitif","<i>kost</i> au singulier, <i>kosten</i> au pluriel"],"<i>Wij hebben een grote houten tafel. De tafel is nieuw en heel mooi en ze kost 250 euro. We verkopen ook een wit katoenen hemd. Het hemd is niet duur, maar de kwaliteit is goed. Het kost 12 euro. Komt u ook kijken? De winkel is in het centrum van Kortrijk. Tot binnenkort!</i>")],
 fin:"Trois vérifications par groupe nominal : <b>article</b>, <b>-e ou rien</b>, <b>orthographe</b> de la syllabe."},
{t:'Corriger la dictée de Hugo',
 x:"<p>Hugo t'envoie sa dictée avant de la rendre :</p><p><i>(1) De beroep van mijn broer is kok. (2) Hij werkt in een kleine restaurant. (3) Het bediening is snel en (4) het eten is heel goed. (5) 's Avonds komen veel manen en vrouwen. (6) Hij drinkt van het water, geen wijn. (7) De restaurant heeft drie witte muren.</i></p>",
 et:[
 M("Quelles parties contiennent une faute ?","+(1) De beroep :: Préfixe <i>be-</i> : <i>het beroep</i>.","+(2) een kleine restaurant :: <i>het restaurant</i> : <i>een klein restaurant</i>.","+(3) Het bediening :: <i>-ing</i> : <i>de bediening</i>, le service.","-(4) het eten is heel goed :: Correct : infinitif pris comme nom.","+(5) veel manen :: a court : <i>mannen</i>.","+(6) van het water :: Pas de partitif : <i>Hij drinkt water</i>.","+(7) De restaurant :: <i>het restaurant</i>."),
 Tn("Corrige (1) : <i>De beroep van mijn broer</i>. Écris l'article et le nom.","het beroep","Préfixe inaccentué <i>be-</i>, deux syllabes : <i>het</i>."),
 Q("Pourquoi <i>drie witte muren</i> est-il correct ?","Pluriel : -e ; i court : double t ; u long en syllabe ouverte : un seul u. :: Trois règles en trois mots.","Parce que <i>muur</i> est un het-woord. :: C'est <i>de muur</i>, et au pluriel l'article ne joue plus.","Parce que <i>wit</i> est un attribut. :: Un attribut suit le verbe, et n'a pas de -e.","Parce que les chiffres commandent <i>-e</i>. :: C'est le pluriel qui commande."),
 Tn("Corrige (2) : <i>Hij werkt in een kleine restaurant.</i> Écris toute la phrase.","Hij werkt in een klein restaurant","<i>een</i> + het-woord singulier : adjectif nu."),
 Tn("Corrige (5) : <i>'s Avonds komen veel manen en vrouwen.</i> Écris le mot fautif, corrigé.","mannen","a court : on double la consonne pour fermer la syllabe."),
 Tn("Corrige (6) : <i>Hij drinkt van het water, geen wijn.</i> Écris toute la phrase.","Hij drinkt water geen wijn","Pas de partitif en néerlandais, et <i>geen</i> sans article."),
 R("Explique à Hugo, en français, en 60 à 80 mots, comment choisir entre <i>de</i> et <i>het</i>, puis entre <i>groot</i> et <i>grote</i>. Donne un exemple néerlandais pour chaque règle.",["Indices : diminutif, préfixe inaccentué, terminaison ; sinon apprendre l'article avec le nom","Tous les pluriels en <i>de</i>","Attribut : jamais de -e","<i>een</i> + het-woord singulier : seul cas sans -e devant un nom","Exemples corrects"],"Regarde d'abord les indices : un diminutif (<i>het boekje</i>), un préfixe inaccentué (<i>het beroep</i>), une terminaison (<i>de kwaliteit, het museum</i>). Sans indice, l'article s'apprend avec le nom. Au pluriel, toujours <i>de</i> : <i>de huizen</i>. Pour l'adjectif : après <i>zijn</i>, rien (<i>Het huis is groot</i>). Devant le nom, toujours -e (<i>een grote tafel, het grote huis</i>), sauf après <i>een</i> avec un het-woord au singulier : <i>een groot huis</i>.")],
 fin:"Apprendre <i>restaurant</i> ne sert à rien ; apprendre <i>het restaurant</i> règle l'article, l'adjectif et le pronom d'un coup."}
]}]})(),
/* ---------------------------------------------------------------- 7 */
{id:'n7',ref:'Taalhandelingen : la vie privée',t:'Famille, études, loisirs, fêtes',but:"Tenir la conversation de la pause café : parler des siens, de ses études et de ses goûts, féliciter et inviter.",
n:[
(()=>{const v=vb(`+de ouders=les parents|+de broer=le frère|+de zus=la sœur|de nicht=la cousine|de nonkel=l'oncle|de opa=le grand-père|de familie=la famille
+het kind=l'enfant|de kinderen=les enfants|de jongen=le garçon|+het meisje=la fille|de baby=le bébé|de vriend=l'ami, le compagnon|de vriendin=l'amie, la copine`);
return{t:'La famille',av:Q("« Mes parents me manquent. »","<i>Ik mis mijn ouders.</i> :: En néerlandais, c'est <b>moi</b> le sujet : <i>missen</i> = ressentir l'absence de quelqu'un.","<i>Mijn ouders missen me.</i> :: « <b>Je</b> manque à mes parents » : le sens est inversé.","<i>Mijn ouders mankeren mij.</i> :: Calque du français.","<i>Ik mis van mijn ouders.</i> :: Pas de préposition."),
 c:v.c+`${tab(['Question','Réponse possible'],[['<i>Heb je kinderen?</i>','<i>Ja, twee jongens en een meisje.</i>'],['<i>Hoe oud is hij? Hoe oud zijn ze?</i>','<i>Hij is vijf jaar.</i>'],['<i>Waar wonen je ouders?</i>','<i>Mijn familie woont in Madrid.</i>'],['<i>Heb je een nonkel in België?</i>','<i>Ik heb een nonkel die in Brussel woont.</i>']])}<p class="ex"><i>Ik mis mijn ouders en mijn broer en zus. Mijn nicht heeft een kleine baby. Mijn opa is gestorven.</i></p><p class="pg"><i>mijn familie</i> est un singulier : <i>Mijn familie woon<b>t</b> in Madrid.</i> <i>mijn ouders</i> est un pluriel : <i>Mijn ouders won<b>en</b>…</i></p>`,
 q:[v.dire,v.ecrit,td(`Mes parents me manquent.|Ik mis mijn ouders|Le sujet de missen est celui qui ressent l'absence.
Mon frère me manque.|Ik mis mijn broer|Le sujet de missen est celui qui ressent l'absence.
As-tu des enfants ?|Heb {je/jij} kinderen|Pas d'article partitif.
Quel âge a-t-elle ?|Hoe oud is {ze/zij}|L'âge avec zijn.
Quel âge ont-ils ?|Hoe oud zijn {ze/zij}|L'âge avec zijn, au pluriel.
Ma famille habite à Madrid.|Mijn familie woont in Madrid|familie : singulier.
Oui, deux garçons et une fille.|Ja twee jongens en een meisje|jongen, jongens ; het meisje.
Où habitent tes parents ?|Waar wonen {je/jouw} ouders|ouders : pluriel.`)]}})(),
{t:'En couple : états et durées',
 av:Q("« Nous sommes mariés depuis dix ans. »","<i>We zijn al tien jaar getrouwd.</i> :: Présent + <i>al</i> + durée.","<i>We zijn sinds tien jaar getrouwd geweest.</i> :: Ni <i>sinds</i> ni passé : l'état dure encore.","<i>We hebben al tien jaar getrouwd.</i> :: <i>getrouwd</i> se construit ici avec <i>zijn</i>.","<i>We zijn getrouwd in tien jaar.</i> :: Cela ne dit pas la durée."),
 c:`${tab(['Néerlandais','Français'],[['<b>Ik ben vrijgezel.</b>','Je suis célibataire.'],['<b>Ik heb een vriend, een vriendin.</b>',"J'ai un compagnon, une copine."],['<b>We zijn drie jaar samen.</b>','Nous sommes ensemble depuis trois ans.'],['<b>We zijn al tien jaar getrouwd.</b>','Nous sommes mariés depuis dix ans.'],['<b>Het is uit tussen ons.</b>',"C'est fini entre nous."],['<b>Ik ben gescheiden.</b>','Je suis divorcé(e).']])}<p>« depuis » + durée : pas de mot spécial. La durée se place juste après le verbe, <i>al</i> l'insiste.</p><p class="ex">« Ils sont ensemble depuis deux ans. » Sujet <i>ze</i>, verbe <i>zijn</i>, durée, état : <i>Ze zijn <b>al twee jaar</b> samen.</i></p><p class="pg"><i>een vriend</i> veut dire « un ami » ou « un compagnon ». Le contexte tranche : <i>Ik heb een vriend</i> (en couple), <i>een vriend van mij</i> (un ami).</p>`,
 q:[qs(`Karim vit seul et n'a personne dans sa vie.|<i>Hij is vrijgezel.</i> :: Célibataire.|<i>Hij is getrouwd.</i> :: Marié.|<i>Hij is samen.</i> :: <i>samen</i> demande deux personnes.|<i>Hij is uit.</i> :: <i>Het is uit</i> : « c'est fini ».
Nele et Wout se sont séparés hier.|<i>Het is uit tussen Nele en Wout.</i> :: C'est fini entre eux.|<i>Nele en Wout zijn samen.</i> :: Ensemble.|<i>Nele en Wout zijn al getrouwd.</i> :: Déjà mariés.|<i>Nele en Wout zijn uit.</i> :: Le sujet est <i>het</i>.
Mme Claes n'est plus mariée : le tribunal a tranché.|<i>Ze is gescheiden.</i> :: Divorcée.|<i>Ze is getrouwd.</i> :: Mariée.|<i>Ze heeft een vriend.</i> :: Elle a un compagnon : on ne le sait pas.|<i>Ze is samen.</i> :: <i>samen</i> demande deux personnes.`),
 mo(`Nous sommes ensemble depuis trois ans.||we zijn al_drie_jaar samen|Présent, durée, état.
Nous sommes mariés depuis dix ans.||we zijn al_tien_jaar getrouwd|Présent, durée, état.
Depuis combien de temps êtes-vous mariés ? (à deux amis)||hoelang zijn jullie al getrouwd|Mot interrogatif, verbe, sujet, puis al.
Mon oncle habite à Bruxelles depuis cinq ans.||mijn_nonkel woont al_vijf_jaar in_Brussel|Durée avant lieu.`),
 td(`Je suis célibataire.|Ik ben vrijgezel|vrijgezel, sans article.
Es-tu marié ?|Ben {je/jij} getrouwd|getrouwd zijn.
Je suis divorcée.|Ik ben gescheiden|gescheiden zijn.
J'ai une copine.|Ik heb een vriendin|vriend, vriendin.
C'est fini entre nous.|Het is uit tussen ons|Expression figée.`)]},
{t:"L'école et les études",
 av:Q("Maxim a 14 ans. Il est en troisième secondaire.","<i>Hij zit in het derde middelbaar.</i> :: <i>zitten</i> : être dans une classe. <i>het middelbaar</i> : le secondaire.","<i>Hij zit in het derde leerjaar.</i> :: <i>leerjaar</i> : l'école primaire.","<i>Hij is de derde middelbaar.</i> :: On dit <i>zit in</i>.","<i>Hij zit in de derde kleuterklas.</i> :: L'école maternelle."),
 c:`<p>L'enseignement belge, avec <b>zitten in</b> :</p>${tab(['Niveau','Néerlandais','Exemple'],[['maternelle','<i>de kleuterklas</i>','<i>Anne zit in <b>de</b> tweede kleuterklas.</i>'],['primaire','<i>het leerjaar</i>','<i>Maïté zit in <b>het</b> vijfde leerjaar.</i>'],['secondaire','<i>het middelbaar</i>','<i>Maxim zit in <b>het</b> derde middelbaar.</i>'],['haute école','<i>de hogeschool</i>','<i>Toon studeert boekhouding <b>op</b> de hogeschool.</i>'],['université','<i>de universiteit</i>','<i>Dorien gaat <b>naar</b> de universiteit.</i>']])}<ul><li><i>Welke richting doet hij?</i> : quelles études fait-il ? <i>Hij doet een master psychologie.</i></li><li><i>Lore zit <b>op kot</b> in Leuven.</i> : elle a un kot à Louvain.</li></ul><p class="ex">— <i>Hoe oud is je zus?</i> — <i>Negentien. Ze gaat naar de universiteit en ze zit op kot in Gent.</i></p><p class="pg"><i>hogeschool</i> n'est pas l'école secondaire (<i>high school</i>), mais la haute école.</p>`,
 q:[kl("À quel niveau est-on ?","maternelle|primaire|secondaire|supérieur",`0|<i>Anne zit in de tweede kleuterklas.</i>|kleuterklas : maternelle.
0|<i>Hij gaat naar de eerste kleuterklas.</i>|kleuterklas : maternelle.
1|<i>Maïté zit in het vijfde leerjaar.</i>|leerjaar : primaire.
1|<i>Ze zit in het zesde leerjaar.</i>|leerjaar : primaire.
2|<i>Maxim zit in het derde middelbaar.</i>|middelbaar : secondaire.
2|<i>Hij zit in het laatste jaar middelbaar.</i>|middelbaar : secondaire.
3|<i>Toon doet boekhouding op de hogeschool.</i>|hogeschool : haute école.
3|<i>Ze doet een master psychologie.</i>|Un master : supérieur.
3|<i>Lore zit op kot in Leuven.</i>|Un kot d'étudiante : supérieur.`),
 tr("Complète avec un seul mot.",`Lore woont niet thuis: ze zit op * in Leuven.|kot|op kot zitten : avoir un kot.
Mijn broer * in het vijfde leerjaar.|zit|zitten in : être dans une classe.
Toon studeert boekhouding * de hogeschool.|op / aan|op de hogeschool dans le document ; aan devant une école s'emploie aussi.
Dorien gaat * de universiteit.|naar|gaan naar.
Welke * doet je zus? Economie.|richting|de richting : l'orientation d'études.
Ze zit in * derde middelbaar.|het|het middelbaar.
Anne zit in * tweede kleuterklas.|de|de kleuterklas.
Hij * een master psychologie.|doet / volgt|een master doen.`),
 td(`Ma sœur est en cinquième primaire.|Mijn zus zit in het vijfde leerjaar|zitten in + het leerjaar.
Il va à l'université.|Hij gaat naar de universiteit|gaan naar.
Quelles études fait-elle ?|Welke richting doet {ze/zij}|Littéralement : quelle orientation.
J'ai un kot à Mons.|Ik zit op kot in Bergen / Ik heb een kot in Bergen|op kot zitten.
Mon frère est en troisième secondaire.|Mijn broer zit in het derde middelbaar|zitten in + het middelbaar.`)]},
{t:"Dire ce qu'on aime faire : graag",
 av:Q("« J'aime lire. »","<i>Ik lees graag.</i> :: On conjugue l'activité, puis on ajoute <i>graag</i>, « volontiers ».","<i>Ik graag lees.</i> :: Rien entre le sujet et le verbe.","<i>Ik lees graag een lezen.</i> :: Une seule fois le verbe.","<i>Ik ben graag lezen.</i> :: Pas de <i>zijn</i>."),
 c:`<p>Le français a un verbe (« aimer ») ; le néerlandais ajoute un petit mot après le verbe conjugué.</p>${tab(['Phrase','Sens'],[['<i>Ik lees <b>graag</b>.</i>',"J'aime lire."],['<i>Ik speel <b>graag</b> voetbal.</i>',"J'aime jouer au foot."],['<i>Ik drink <b>niet graag</b> koffie.</i>',"Je n'aime pas boire du café."],['<i>Speel jij <b>graag</b> tennis?</i>','Aimes-tu jouer au tennis ?']])}<ul><li>Place : verbe, (sujet), <b>(niet) graag</b>, complément.</li><li>Négation : <i>niet</i> juste devant <i>graag</i>.</li></ul><p class="ex">« Je n'aime pas travailler à la maison. » Activité : <i>ik werk van thuis uit</i>. + <i>niet graag</i> : <i>Ik werk <b>niet graag</b> van thuis uit.</i></p><p class="pg">Pour une <b>chose</b> ou une <b>personne</b>, on emploie <i>houden van</i> : <i>Ik hou van muziek.</i> Pour une <b>activité</b> : <i>graag</i>.</p>`,
 q:[td(`J'aime cuisiner.|Ik kook graag|koken, radical kook, + graag.
J'aime jouer au foot.|Ik speel graag voetbal / Ik voetbal graag|graag après le verbe, avant le complément.
Je n'aime pas boire du café.|Ik drink niet graag koffie|niet graag, avant le complément.
Elle aime lire.|{Ze/Zij} leest graag|lezen : leest.
Aimes-tu danser ?|Dans {je/jij} graag|Verbe, sujet, graag. Pas de -t devant je.
Nous n'aimons pas faire du vélo.|{We/Wij} fietsen niet graag|niet graag.
Il aime voyager.|Hij reist graag|reizen : reist.
Que fais-tu pendant ton temps libre ?|Wat doe {je/jij} in {je/jouw} vrije tijd|in je vrije tijd.`),
 mo(`J'aime jouer de la guitare.||ik speel graag gitaar|graag après le verbe, avant le complément.
Je n'aime pas aller aux fêtes.||ik ga niet graag naar_feestjes|niet devant graag, puis le complément.
Aimes-tu jouer au tennis ?||speel jij graag tennis|Verbe, sujet, graag, complément.
Je n'aime pas avoir des réunions l'après-midi.||ik heb niet graag meeting in_de_namiddag|niet graag, objet, temps.
Mon frère aime jardiner.||mijn_broer werkt graag in_de_tuin|graag avant le lieu.`),
 ju(`+Ik lees graag.|Verbe + graag.
-Ik graag lees.|Rien entre le sujet et le verbe : Ik lees graag.
+Ze danst niet graag.|niet devant graag.
-Ze danst graag niet.|niet devant graag : Ze danst niet graag.
+Kook jij graag?|Verbe, sujet, graag.
-Ik graag voetbal speel.|Ik speel graag voetbal.
+Ik hou van muziek.|Une chose : houden van.
-Ik ben graag koken.|Ik kook graag.
+Mijn ouders wandelen graag.|Verbe + graag.`)]},
(()=>{const v=vb(`+lezen=lire|+koken=cuisiner|tekenen=dessiner|schilderen=peindre|tuinieren=jardiner|klussen=bricoler|renoveren=rénover|tv-kijken=regarder la télé|spelletjes spelen=jouer à des jeux de société
+zwemmen=nager|+lopen=courir|+fietsen=faire du vélo|+wandelen=faire des promenades|+dansen=danser|voetballen=jouer au foot|klimmen=faire de l'escalade|sporten=faire du sport
een keer per week=une fois par semaine|twee keer per week=deux fois par semaine|elke dag=chaque jour|elke woensdag=chaque mercredi|elke week=chaque semaine`);
return{t:'Loisirs, sports et fréquence',av:Q("« Je vais courir trois fois par semaine. »","<i>Ik ga drie keer per week lopen.</i> :: <i>gaan</i> conjugué, la fréquence, puis l'infinitif à la fin.","<i>Ik ga lopen drie keer per week.</i> :: L'infinitif ferme la phrase.","<i>Ik ga drie keren in de week te lopen.</i> :: Pas de <i>te</i> après <i>gaan</i>, et on dit <i>per week</i>.","<i>Ik lopen drie keer per week.</i> :: Le verbe doit être conjugué."),
 c:v.c+`<p>Deux façons de dire un sport :</p><ul><li>le verbe seul : <i>Ik zwem elke woensdag.</i></li><li><b>gaan</b> + infinitif à la fin : <i>Ik <b>ga</b> elke woensdag <b>zwemmen</b>.</i></li></ul><p class="ex"><i>We spelen elke week volleybal. Ik volg elke dinsdag lessen. Ik ga drie keer per week lopen: ik ben aan mijn conditie aan het werken.</i></p><p class="pg">Au singulier après un nombre : <i>drie <b>keer</b></i>, <i>drie <b>jaar</b></i>, <i>drie <b>uur</b></i>. Et la fréquence passe avant l'infinitif.</p>`,
 q:[v.lire,v.dire,mo(`Je vais courir trois fois par semaine.||ik ga drie_keer_per_week lopen|gaan, fréquence, infinitif à la fin.
Elle va nager chaque mercredi.||ze gaat elke_woensdag zwemmen|gaan, fréquence, infinitif à la fin.
Nous jouons au volleyball chaque semaine.|commence par le sujet|we spelen elke_week volleybal|Verbe, fréquence, complément.
Chaque mardi, je suis des cours.|commence par le temps|elke_dinsdag volg ik lessen|Temps en tête : inversion.
Veux-tu aller faire de l'escalade ?||wil je gaan klimmen|Modal, sujet, puis les deux infinitifs.`),
 v.ecrit]}})(),
{t:"L'anniversaire",
 av:Q("« Mon anniversaire est le 11 avril. »","<i>Ik ben jarig op elf april.</i> :: <i>jarig zijn</i> : fêter son anniversaire. On dit aussi <i>Mijn verjaardag is op elf april.</i>","<i>Ik ben verjaardag op elf april.</i> :: <i>verjaardag</i> est un nom : <i>mijn verjaardag is…</i>","<i>Mijn jarig is op elf april.</i> :: <i>jarig</i> est un adjectif : <i>ik ben jarig</i>.","<i>Ik heb jarig op elf april.</i> :: <i>jarig <b>zijn</b></i>."),
 c:`${tab(['Tu veux','Tu dis'],[['demander la date','<i>Wanneer is je verjaardag? Wanneer ben je jarig?</i>'],['la donner','<i>Mijn verjaardag is <b>op</b> elf april. Ik ben jarig <b>op</b> elf april.</i>'],['féliciter','<i>Proficiat! Gelukkige verjaardag!</i>'],['souhaiter une bonne fête','<i>Vier dat goed! Geniet ervan! Amuseer je!</i>'],['inviter','<i>Kom je naar mijn verjaardagsfeest?</i>'],['offrir','<i>Een klein cadeautje voor je verjaardag.</i>'],['payer la tournée','<i>Ik trakteer!</i>']])}<p class="ex">— <i>Ik ben vandaag jarig!</i> — <i>Proficiat, Lotte! Hoe oud ben je nu?</i> — <i>Twintig. Kom, ik trakteer!</i></p><p class="pg"><i>Amuseer <b>je</b>!</i> (tu) ; <i>Amuseer <b>u</b>!</i> (politesse, ou usage flamand). La date se dit avec <b>op</b> et un nombre cardinal : <i>op elf april</i>.</p>`,
 q:[qs(`Ta collègue t'annonce : <i>Ik ben vandaag jarig!</i>|<i>Proficiat!</i> :: « Félicitations ! »|<i>Insgelijks!</i> :: « De même ! »|<i>Het spijt me dat te horen.</i> :: « Je suis désolé de l'apprendre. »|<i>Graag gedaan!</i> :: « De rien ! »
C'est ton anniversaire. Tu offres un café à toute l'équipe.|<i>Ik trakteer!</i> :: « C'est moi qui paie. »|<i>Proficiat!</i> :: Ce sont les autres qui te le disent.|<i>Vier dat goed!</i> :: « Fête ça bien » : à celui dont c'est l'anniversaire.|<i>Ik ben moe!</i> :: « Je suis fatigué. »
Un ami part à une fête. Tu lui souhaites de bien s'amuser.|<i>Amuseer je!</i> :: <i>zich amuseren</i>, à l'impératif, en tutoyant.|<i>Amuseer jij!</i> :: Le pronom réfléchi est <i>je</i>.|<i>Amuseer me!</i> :: « Amuse-moi ! »|<i>Beterschap!</i> :: « Bon rétablissement ! »`),
 td(`Quand est ton anniversaire ?|Wanneer is {je/jouw} verjaardag / Wanneer ben {je/jij} jarig|verjaardag (nom) ou jarig (adjectif).
Mon anniversaire est le onze avril.|Mijn verjaardag is op elf april / Ik ben jarig op elf april / Mijn verjaardag is op 11 april / Ik ben jarig op 11 april|op + jour + mois.
Félicitations !|Proficiat|Convient à toute bonne nouvelle.
Viens-tu à ma fête d'anniversaire ?|Kom {je/jij} naar mijn verjaardagsfeest / Kom {je/jij} naar mijn verjaardagsfeestje|komen naar ; pas de -t devant je.
Je régale !|Ik trakteer|trakteren, radical trakteer.`),
 kl("Nom ou adjectif : <i>verjaardag</i> ou <i>jarig</i> ?","verjaardag|jarig",`0|<i>Wanneer is je …?</i>|Après un possessif : le nom.
0|<i>Mijn … is in juni.</i>|Après un possessif : le nom.
0|<i>Gelukkige …!</i>|Après un adjectif : le nom.
1|<i>Wanneer ben je …?</i>|Après zijn, avec une personne : jarig.
1|<i>Mijn broer is morgen ….</i>|Après zijn, avec une personne : jarig.
1|<i>Wie is er vandaag …?</i>|Après zijn, avec une personne : jarig.`,4)]},
(()=>{const v=vb(`+Kerstmis=Noël|kerstavond=le réveillon de Noël|+Pasen=Pâques|+Nieuwjaar=le Nouvel An|oudejaarsavond=le réveillon du Nouvel An|de ramadan=le ramadan
de feestdag=le jour férié|het eindejaar=la fin de l'année|+vieren=fêter|het cadeau=le cadeau|het feestje=la petite fête`);
return{t:"Les fêtes et les vœux",av:Q("« Joyeux Noël et bonne année ! »","<i>Vrolijk Kerstfeest en gelukkig Nieuwjaar!</i> :: <i>vrolijk</i> pour Noël et Pâques, <i>gelukkig</i> pour le Nouvel An.","<i>Vrolijke Kerstfeest en gelukkige Nieuwjaar!</i> :: <i>het feest, het jaar</i> : sans article et au singulier, pas de -e.","<i>Goed Kerstmis en goed Nieuwjaar!</i> :: Calque du français.","<i>Fijn weekend en tot volgend jaar!</i> :: Ce sont d'autres souhaits."),
 c:v.c+`${tab(['Occasion','Vœu'],[['le Nouvel An','<i>Gelukkig Nieuwjaar!</i>'],['Noël','<i>Vrolijk Kerstfeest!</i>'],['Pâques','<i>Vrolijk Pasen!</i>'],['un anniversaire','<i>Gelukkig<b>e</b> verjaardag!</i>']])}<p class="ex"><i>We vieren Kerstmis bij mijn ouders. Met oudejaarsavond hebben we een feestje.</i></p><p class="pg"><i>Gelukkig Nieuwjaar</i> (<i>het jaar</i>), mais <i>Gelukkig<b>e</b> verjaardag</i> (<i>de verjaardag</i>) : la règle de l'adjectif, encore. Et pas d'article devant une fête : <i>Het is bijna Pasen.</i></p>`,
 q:[v.lire,v.dire,qs(`Le 31 décembre, minuit.|<i>Gelukkig Nieuwjaar!</i> :: Le vœu du Nouvel An.|<i>Gelukkige verjaardag!</i> :: Pour un anniversaire.|<i>Vrolijk Kerstfeest!</i> :: Pour Noël.|<i>Vrolijk Pasen!</i> :: Pour Pâques.
Le 25 décembre au matin.|<i>Vrolijk Kerstfeest!</i> :: Le vœu de Noël.|<i>Gelukkig Nieuwjaar!</i> :: Une semaine trop tôt.|<i>Gelukkige verjaardag!</i> :: Pour un anniversaire.|<i>Fijn weekend!</i> :: Bon week-end.
Pourquoi dit-on <i>Gelukkig<b>e</b> verjaardag</i> mais <i>Gelukkig Nieuwjaar</i> ?|<i>de verjaardag</i>, mais <i>het jaar</i> :: Sans article ou avec <i>een</i>, l'adjectif reste nu devant un het-woord singulier.|<i>verjaardag</i> est au pluriel :: C'est un singulier.|C'est une erreur admise :: Les deux formes suivent la règle.|<i>Nieuwjaar</i> prend une majuscule :: La majuscule n'a pas d'effet sur l'adjectif.`),
 td(`Bonne année !|Gelukkig Nieuwjaar|het jaar : pas de -e.
Joyeux Noël !|Vrolijk Kerstfeest / Vrolijk Kerstmis|het feest : pas de -e.
Joyeuses Pâques !|Vrolijk Pasen|Sans article.
C'est bientôt Noël.|Het is bijna Kerstmis|Pas d'article devant une fête.
Nous fêtons Noël à la maison.|{We/Wij} vieren Kerstmis thuis / {We/Wij} vieren thuis Kerstmis|vieren, sans article.`)]}})()
],
cas:[
{t:'La pause café avec Lotte',
 x:"<p>Lotte, du bureau de Gand, t'écrit avant votre première réunion :</p><p><i>Hoi! Ik ben Lotte. Ik ben 32 en ik ben al vijf jaar getrouwd met Bram. We hebben twee kinderen: Noor zit in de tweede kleuterklas en Staf zit in het eerste leerjaar. Mijn ouders wonen in Spanje, ik mis ze wel. In mijn vrije tijd ga ik twee keer per week lopen en ik kook graag. Voetbal kijk ik niet graag, maar Bram wel! En jij? Heb je broers of zussen? Wat doe jij graag?</i></p>",
 et:[
 M("Qu'as-tu appris ?","+Lotte est mariée depuis cinq ans. :: <i>al vijf jaar getrouwd</i>.","+Sa fille Noor est en maternelle. :: <i>de tweede kleuterklas</i>.","-Staf est en première secondaire. :: <i>het eerste leerjaar</i> : première primaire.","+Bram aime regarder le foot. :: <i>maar Bram wel</i> : mais lui, si.","-Ses parents lui rendent souvent visite. :: Elle dit seulement qu'ils lui manquent : <i>ik mis ze</i>."),
 Q("<i>ik mis ze wel</i> : que ressent-elle, et pour qui ?","Ses parents lui manquent. :: Sujet <i>ik</i>, complément <i>ze</i> : les parents.","Elle manque à ses parents. :: Le sujet serait <i>ze</i> : <i>ze missen me</i>.","Elle a raté ses parents hier. :: <i>missen</i> veut aussi dire « rater » (un train), mais le contexte parle d'éloignement.","Elle ne pense pas à eux. :: L'inverse."),
 Tn("Réponds que tu as un frère et deux sœurs, en une phrase.","Ik heb een broer en twee zussen / Ik heb één broer en twee zussen / Ja ik heb een broer en twee zussen / Ja ik heb één broer en twee zussen","<i>hebben</i> ; <i>zus</i>, u court : <i>zussen</i>.",{err:[['ik heb een broer en twee zusen','u court : double s.'],['ik heb een broer en twee zus','Pluriel : zussen.']]}),
 Tn("Dis-lui que tu aimes lire et cuisiner. Commence par <i>Ik lees</i>.","Ik lees graag en ik kook graag / Ik lees en kook graag / Ik lees en ik kook graag / Ik lees graag en kook graag","<i>graag</i> après le verbe conjugué.",{h:['Conjugue les deux verbes, puis place <i>graag</i>.']}),
 O("Demande-lui : « Est-ce que Bram aime jouer au football ? »",["speelt","Bram","graag","voetbal"],"Verbe, sujet, <i>graag</i>, complément : <i>Speelt Bram graag voetbal?</i>"),
 Q("Tu veux savoir l'âge des enfants.","<i>Hoe oud zijn ze?</i> :: L'âge avec <i>zijn</i>, au pluriel.","<i>Hoe oud hebben ze?</i> :: Calque du français « avoir ».","<i>Hoe oud is ze?</i> :: Une seule personne.","<i>Hoelang zijn ze?</i> :: <i>hoelang</i> : la durée."),
 R("Réponds à Lotte : 60 à 80 mots. Ta famille, tes études, ce que tu aimes et n'aimes pas faire, un sport avec sa fréquence, une question en retour.",["<i>graag</i> et <i>niet graag</i> bien placés","<i>zitten in</i> ou <i>studeren aan</i> pour les études","Fréquence avant l'infinitif : <i>Ik ga … keer per week …</i>","<i>missen</i> avec le bon sujet, si tu l'emploies","Question sans -t devant <i>je</i>"],"<i>Dag Lotte! Ik ben Thomas en ik ben negentien jaar. Ik heb een broer en twee zussen. Mijn broer zit in het derde middelbaar. Ik studeer economie aan de Universiteit van Mons en ik zit op kot in Bergen. In mijn vrije tijd lees ik graag. Ik ga ook twee keer per week zwemmen. Koken doe ik niet graag! Hoe oud zijn Noor en Staf? En waar in Spanje wonen je ouders?</i>")],
 fin:"Deux réflexes évitent les calques : <i>Ik mis…</i> (c'est moi qui ressens) et <i>Ik … graag</i> (l'activité est le verbe)."},
{t:"L'invitation de Wout",
 x:"<p>Tu trouves cette carte sur ton bureau :</p><p><i>Ik ben jarig! Op zaterdag 16 mei word ik dertig. Kom je naar mijn verjaardagsfeest? Het begint om 20 uur, bij mij thuis: Kerkstraat 14, Gent. Ik trakteer! Geef je me een antwoord voor 10 mei? Wout</i></p>",
 et:[
 K("Repère les informations.","quand|où|avant quand répondre|qui paie","0 zaterdag 16 mei, 20 uur :: La date et l'heure.","1 bij mij thuis :: Chez lui.","2 voor 10 mei :: <i>voor</i> : avant le 10 mai.","3 Ik trakteer! :: Il régale."),
 Q("<i>Ik word dertig</i> signifie :","Je vais avoir trente ans. :: <i>worden</i> : devenir.","J'ai trente ans depuis longtemps. :: Ce serait <i>Ik ben al dertig</i>.","J'invite trente personnes. :: Aucun invité n'est mentionné.","J'habite au numéro trente. :: L'adresse est Kerkstraat 14."),
 Tn("Félicite-le en un mot.","Proficiat / Gefeliciteerd","<i>Proficiat!</i> : félicitations."),
 Tn("Confirme : « Je viens volontiers. » (trois mots)","Ik kom graag","<i>kom</i>, un seul o ; <i>graag</i> après le verbe.",{err:[['ik koom graag','komen est l\'exception : kom, avec un seul o.'],['ik graag kom','Rien entre le sujet et le verbe.']]}),
 Q("Ta collègue Nele ne peut pas venir. Que t'écrit-elle ?","<i>Zaterdag kan ik niet: ik moet werken.</i> :: Inversion après <i>zaterdag</i>, infinitif à la fin.","<i>Zaterdag ik kan niet: ik moet werken.</i> :: Verbe en deuxième position.","<i>Zaterdag kan ik niet: ik moet werk.</i> :: Après un modal : l'infinitif.","<i>Zaterdag kant ik niet: ik moet werken.</i> :: <i>ik kan</i>, sans -t."),
 Q("Sur le cadeau, tu écris :","<i>Een klein cadeautje voor je verjaardag</i> :: <i>het cadeautje</i> : <i>een klein</i>, sans -e.","<i>Een kleine cadeautje voor je verjaardag</i> :: Les diminutifs sont des het-woorden : <i>klein</i>.","<i>Een klein cadeautje voor je jarig</i> :: <i>jarig</i> est un adjectif ; ici, le nom <i>verjaardag</i>.","<i>De klein cadeautje voor je verjaardag</i> :: Diminutif : <i>het</i>, et après l'article défini, -e."),
 R("Écris ta réponse à Wout : 45 à 60 mots. Félicite-le, accepte, dis comment et quand tu arrives, demande si tu peux venir avec quelqu'un, termine par une formule adaptée.",["Félicitations et réponse claire","<i>Ik kom</i> avec un seul o","Temps en tête : inversion","Modal + infinitif à la fin dans la demande (<i>Mag ik … meebrengen?</i> ou <i>Kan mijn vriendin ook komen?</i>)","Adieu cohérent avec la date"],"<i>Dag Wout, proficiat! Dertig jaar, dat moeten we vieren. Ik kom graag naar je feest. Zaterdag neem ik de trein van zes uur in Mons. Rond acht uur kom ik aan in Gent. Kan mijn vriendin ook komen? Ze danst heel graag. We hebben een klein cadeautje voor je verjaardag. Tot zaterdag! Thomas</i>")],
 fin:"Une invitation se lit en quatre questions : quand, où, avant quand répondre, qui paie."}
]},
/* ---------------------------------------------------------------- 8 */
{id:'n8',ref:'Taalhandelingen : au travail ; syllabus p. 32-33',t:'Trajets, repas, week-end, météo',but:"Suivre et mener les conversations d'une journée de bureau, du quai de gare au vendredi soir.",
n:[
{t:"Le trajet : durée et heure",
 av:Q("<i>Ik vertrek om halfzeven.</i> À quelle heure part-il ?","6 h 30 :: <i>half</i> vise l'heure <b>suivante</b> : à mi-chemin de sept heures.","7 h 30 :: L'erreur classique : 7 h 30 se dit <i>halfacht</i>.","6 h :: <i>om zes uur</i>.","dans une demi-heure :: Ce serait une durée : <i>een half uur</i>."),
 c:`${tab(['Tu veux dire','Néerlandais'],[['combien de temps tu mets','<i>Ik <b>doe er</b> anderhalf uur <b>over</b>.</i>'],['demander la durée','<i>Hoelang doe je erover?</i>'],["l'heure de départ",'<i>Ik vertrek <b>om</b> zeven uur.</i>'],["l'heure approximative",'<i>Ik kom aan <b>rond</b> acht uur.</i>'],['le moyen','<i>Ik kom <b>met</b> de auto.</i>'],['les embouteillages','<i>Ik sta elke dag in de file. Ik zit vast in het verkeer.</i>']])}<ul><li><b>half + heure suivante</b> : <i>halfacht</i> = 7 h 30, <i>half negen</i> = 8 h 30.</li><li><b>anderhalf uur</b> : une heure et demie.</li><li>Verbes qui se séparent : <b>aankomen</b>, <i>ik <b>kom</b> om acht uur <b>aan</b></i> ; <b>vastzitten</b>, <i>ik <b>zit vast</b></i>.</li></ul><p class="ex">— <i>Hoelang doe je erover?</i> — <i>Ik doe er een uur over. Ik vertrek om zeven uur en ik kom aan rond acht uur.</i></p><p class="pg">Le document écrit « Hoe lang doe je erover? » en deux mots, alors que le syllabus réserve <i>hoelang</i>, en un mot, à la durée. Écris <i>hoelang</i>, et sache reconnaître l'autre.</p>`,
 q:[X(()=>{const U_=['een','twee','drie','vier','vijf','zes','zeven','acht','negen','tien','elf','twaalf'],h=ri(1,12),s=U_[h%12],b=U_[h-1];return Tn(`Écris l'heure en toutes lettres, sans <i>uur</i> : ${h} h 30.`,`half ${s} / half${s}`,`${nl(`<b>half ${s}</b>`)} : à mi-chemin de ${h%12+1} h. S'écrit aussi en un mot.`,{err:[[`half ${b}`,`${nl('half '+b)} : une heure trop tôt. half vise l'heure suivante.`],[`half${b}`,'Une heure trop tôt : half vise l\'heure suivante.'],[`${b} uur dertig`,'Compréhensible, mais la forme usuelle passe par half.']]})}),
 tr("Complète avec un seul mot.",`Ik doe er anderhalf uur *.|over|erover doen : mettre (un certain temps).
Ik vertrek * zeven uur.|om|Heure précise : om.
Ik kom aan * half negen, dat hangt van de file af.|rond|Heure approximative : rond.
Ik kom * de auto.|met|Moyen de transport : met.
Ik sta elke dag in de *.|file|in de file staan : être dans les embouteillages.
Ik zit * in het verkeer.|vast|vastzitten : être coincé.
De trein komt om acht uur *.|aan|aankomen se sépare : komt … aan.
Hoelang * je erover?|doe|erover doen ; pas de -t devant je.
Ik doe * een uur over om naar Brussel te rijden.|er|Ik doe er … over om te …`),
 td(`Je mets une heure et demie.|Ik doe er anderhalf uur over|er … over doen.
Tu mets combien de temps ?|{Hoelang/Hoe lang} doe {je/jij} erover|erover doen.
Je pars à sept heures.|Ik vertrek om zeven uur|vertrekken, une seule consonne : vertrek.
Je viens en voiture.|Ik kom met de {auto/wagen}|komen met.
Je suis chaque jour dans les embouteillages.|Ik sta elke dag in de file|in de file staan ; temps avant lieu.
J'arrive vers huit heures.|Ik kom rond acht uur aan / Ik kom aan rond acht uur|aankomen se sépare.`)]},
(()=>{const v=vb(`+het station=la gare|het perron=le quai|het spoor=la voie|het loket=le guichet|de halte=l'arrêt|+de trein=le train|het bushokje=l'abribus
de bestemming=la destination|de richting=la direction|de vertraging=le retard|de pendelaar=le navetteur|de file=l'embouteillage|het verkeer=le trafic|het woon-werkverkeer=la navette
opstappen=monter|afstappen=descendre|overstappen=changer (de train)|vertrekken=partir|aankomen=arriver|rijden=rouler, conduire
goedkoop=bon marché|duur=cher|voordelig=avantageux|afgeschaft=supprimé`);
return{t:'Train, bus, correspondances',av:Q("Haut-parleur : <i>De trein naar Gent van 7.52 uur is afgeschaft.</i>","Le train ne circulera pas. :: <i>afgeschaft</i> : supprimé.","Le train a du retard. :: Ce serait <i>heeft vertraging</i>.","Le train part d'une autre voie. :: On annoncerait un <i>spoor</i>.","Il faut changer à Gand. :: Ce serait <i>overstappen</i>."),
 c:v.c+`<p class="ex"><i>Ik neem de trein in Hasselt om halfzeven. Ik moet in Leuven overstappen. Ik stap af in Brussel-Noord. Mijn trein heeft vertraging.</i></p><p class="pg">Les verbes en <i>op-, af-, over-, aan-</i> se coupent au présent : <i>ik <b>stap af</b></i>. Après un modal, ils restent entiers, à la fin : <i>ik moet <b>afstappen</b></i>.</p>`,
 q:[v.lire,v.dire,td(`Mon train a du retard.|Mijn trein heeft vertraging|vertraging hebben, sans article.
Mon train est supprimé.|Mijn trein is afgeschaft|afgeschaft zijn.
Je dois changer à Louvain.|Ik moet overstappen in Leuven / Ik moet in Leuven overstappen|Modal + infinitif entier.
Je descends à Bruxelles-Nord.|Ik stap af in Brussel-Noord / Ik stap in Brussel-Noord af|afstappen se sépare : stap … af.
Je prends le train à Mons à sept heures.|Ik neem de trein in {Bergen/Mons} om zeven uur / Ik neem om zeven uur de trein in {Bergen/Mons} / Ik pak de trein in {Bergen/Mons} om zeven uur|nemen, ou pakken.
Où est la gare ?|Waar is het station|het station.`),
 kl("Verbe séparé ou entier ?","séparé|entier",`0|<i>Ik (afstappen) in Gent.</i>|Conjugué au présent : ik stap af in Gent.
0|<i>Wanneer (aankomen) de trein?</i>|Conjugué : Wanneer komt de trein aan?
0|<i>We (overstappen) in Leuven.</i>|Conjugué : We stappen over in Leuven.
0|<i>Hij (opstappen) in Mons.</i>|Conjugué : Hij stapt op in Mons.
1|<i>Ik moet in Gent (afstappen).</i>|Après un modal : infinitif entier.
1|<i>Kan ik hier (opstappen)?</i>|Après un modal : infinitif entier.
1|<i>We kunnen in Leuven (overstappen).</i>|Après un modal : infinitif entier.
1|<i>De trein zal om acht uur (aankomen).</i>|Après zullen : infinitif entier.`)]}})(),
{t:"Arriver en retard : s'excuser et expliquer",
 av:Q("« J'ai raté mon train. »","<i>Ik heb mijn trein gemist.</i> :: <i>hebben</i> + participe à la fin de la phrase.","<i>Ik heb gemist mijn trein.</i> :: Le participe ferme la phrase.","<i>Ik mis mijn trein.</i> :: Au présent : « je rate mon train ».","<i>Ik ben mijn trein gemist.</i> :: <i>missen</i> se conjugue avec <i>hebben</i>."),
 c:`${tab(['Étape','Phrase'],[["s'excuser",'<i>Sorry dat ik te laat ben!</i>'],['cause : la route','<i>Ik zat vast in de file. Er was een ongeval op de E40.</i>'],['cause : le train','<i>Ik heb mijn trein gemist. Mijn trein had vertraging.</i>'],['cause : le réveil','<i>Ik heb mij overslapen.</i>']])}<p>Pour parler d'un fait passé, deux moules à connaître par cœur :</p><ul><li><b>was, had, zat</b> : <i>er <b>was</b> een ongeval, ik <b>zat</b> vast</i> (la situation).</li><li><b>hebben</b> + participe à la fin : <i>ik <b>heb</b> mijn trein <b>gemist</b></i> (l'événement).</li></ul><p class="ex"><i>Sorry dat ik te laat ben! Er was een ongeval op de E40 en ik zat vast in de file.</i></p><p class="pg"><i>Ik heb <b>mij</b> overslapen</i> : le verbe est réfléchi, <i>zich overslapen</i>. Littéralement : « je me suis trop endormi ».</p>`,
 q:[qs(`Ton réveil n'a pas sonné.|<i>Ik heb mij overslapen.</i> :: <i>zich overslapen</i> : ne pas entendre son réveil.|<i>Ik heb goed geslapen.</i> :: « J'ai bien dormi. »|<i>Ik zat vast in de file.</i> :: Les embouteillages.|<i>Ik kan uitslapen.</i> :: « Je peux faire la grasse matinée. »
L'autoroute était bloquée par un accident.|<i>Er was een ongeval op de E40.</i> :: <i>een ongeval</i> : un accident.|<i>Mijn trein was afgeschaft.</i> :: Le train.|<i>Ik heb mij overslapen.</i> :: Le réveil.|<i>Er was een feestje op de E40.</i> :: Une fête.
Tu entres dans une réunion déjà commencée.|<i>Sorry dat ik te laat ben!</i> :: « Désolé pour mon retard. »|<i>Het spijt me dat te horen.</i> :: « Désolé de l'apprendre. »|<i>Tot straks!</i> :: « À tantôt ! »|<i>Te laat, sorry.</i> :: Télégraphique : on dirait « Trop tard, désolé ».`),
 td(`Désolé pour mon retard !|Sorry dat ik te laat ben|sorry dat + sujet … verbe à la fin.
J'ai raté mon train.|Ik heb mijn trein gemist|Participe à la fin.
J'étais coincé dans les embouteillages.|Ik zat vast in de file / Ik zat vast in het verkeer|vastzitten : zat vast.
Il y a eu un accident.|Er was een ongeval|er was : il y avait, il y a eu.
Je ne me suis pas réveillé.|Ik heb {mij/me} overslapen|zich overslapen.`),
 X(()=>pk([O("Remets les excuses dans l'ordre d'une conversation réelle.",["Sorry dat ik te laat ben!","Geen probleem. Wat is er gebeurd?","Mijn trein was afgeschaft en ik zat vast in Brussel.","Dat is miserie! Wil je een koffie?","Graag, dank je!"],"Excuse, question, cause, réaction, réponse."),
  O("Remets la phrase dans l'ordre.<p>« J'ai raté mon train ce matin. »</p>",["ik","heb","deze morgen","mijn trein","gemist"],"Auxiliaire en deuxième position, temps, complément, participe à la fin."),
  O("Remets la phrase dans l'ordre, en commençant par le temps.<p>« Ce matin, il y a eu un accident sur la E40. »</p>",["deze morgen","was","er","een ongeval","op de E40"],"Temps en tête, verbe, <i>er</i>, puis le sujet réel et le lieu.")]))]},
(()=>{const v=vb(`+de bank=la banque|de gemeente=la commune|+de bakker=la boulangerie|+de supermarkt=le supermarché|de kapper=le salon de coiffure|de snackbar=la friterie|+het restaurant=le restaurant
het strand=la plage|de zee=la mer|+het bos=le bois, la forêt|het centrum=le centre|de kerk=l'église|de moskee=la mosquée
+het station=la gare|het stadion=le stade|+het museum=le musée|het theater=le théâtre|de bioscoop=le cinéma|+de bibliotheek=la bibliothèque|de fitness=la salle de sport`);
return{t:"Où ? Vers où ? Les lieux",av:Q("« Elle est vite allée à la banque. »","<i>Ze is even naar de bank.</i> :: <b>naar</b> : la direction. <i>even</i> : pour un instant.","<i>Ze is even in de bank.</i> :: <b>in</b> : elle s'y trouve.","<i>Ze is even aan de bank.</i> :: <i>aan</i> : au bord de, contre.","<i>Ze is even van de bank.</i> :: <i>van</i> : la provenance."),
 c:v.c+`${tab(['Question','Réponse'],[['<i>Waar <b>is</b> Fatima?</i>','<i>Ze is <b>op</b> kantoor. Ze zit <b>in</b> de cafetaria.</i>'],['<i>Waar <b>ga</b> je naartoe?</i>','<i>Ik ga <b>naar</b> het centrum.</i>'],['<i>Waar <b>kan ik</b> het toilet <b>vinden</b>?</i>','<i>Naast de cafetaria.</i>']])}<ul><li><b>in</b> : on y est. <b>naar</b> : on s'y rend. <b>op</b> kantoor : au bureau.</li><li><i>Ik moet <b>even naar</b> …</i> : je dois vite aller à… <i>Hij is <b>even naar</b> …</i> : il est vite allé à…</li></ul><p class="ex"><i>Ik woon <b>in</b> het centrum</i> (je m'y trouve), mais <i>Ik ga <b>naar</b> het centrum</i> (je m'y rends).</p><p class="pg">Le français dit « à » dans les deux cas : « je suis <b>à</b> Gand, je vais <b>à</b> Gand ». Demande-toi s'il y a <b>mouvement vers</b>.</p>`,
 q:[v.ecrit,kl("Position ou direction ?","in / op : j'y suis|naar : j'y vais",`0|<i>Ik zit … de cafetaria.</i>|zitten : on y est : in.
0|<i>Ze is … kantoor.</i>|Expression : op kantoor.
0|<i>We wonen … het centrum.</i>|wonen : in.
0|<i>Hij wacht … het station.</i>|wachten, sur place : in.
1|<i>Ik ga … de bakker.</i>|gaan : naar.
1|<i>Ik moet even … het toilet.</i>|Mouvement : naar.
1|<i>We rijden morgen … Gent.</i>|rijden vers : naar.
1|<i>Waar ga je … toe?</i>|naartoe : la direction.`),
 td(`Où sont les toilettes ?|Waar is het toilet / Waar is de wc / Waar zijn de toiletten|Singulier en néerlandais : het toilet, de wc.
Où vas-tu ?|Waar ga {je/jij} naartoe / Waar ga {je/jij} heen|waar … naartoe.
Je vais au centre.|Ik ga naar het centrum|Direction : naar. het centrum.
Es-tu au bureau ?|Ben {je/jij} op kantoor|op kantoor, sans article.
Il est vite allé à la gare.|Hij is even naar het station|even naar.
J'habite au centre.|Ik woon in het centrum|Position : in.
Je dois vite aller à la banque.|Ik moet even naar de bank|moeten, even naar.`)]}})(),
{t:'Le repas de midi',
 av:Q("« J'ai envie d'un dessert. »","<i>Ik heb zin in een dessertje.</i> :: <i>zin hebben <b>in</b></i>.","<i>Ik heb zin van een dessertje.</i> :: La préposition est <i>in</i>.","<i>Ik ben zin in een dessertje.</i> :: Le verbe est <i>hebben</i>.","<i>Ik heb een dessertje bij.</i> :: « J'ai apporté un dessert. »"),
 c:`${tab(['Tu veux dire','Néerlandais'],[["la faim",'<i>Ik heb honger. Ik ga dood van de honger.</i>'],["l'envie",'<i>Waar heb je zin <b>in</b>? Ik heb zin <b>in</b> soep.</i>'],['proposer','<i><b>Gaan we</b> iets eten? <b>Gaan we</b> een broodje halen?</i>'],['commander','<i>We kunnen een pizza bestellen.</i>'],["ce que tu as apporté",'<i>Ik heb soep <b>bij</b>. Ik heb overschot <b>bij</b>.</i>'],['le régime','<i>Ik sta op dieet. Ik moet een beetje opletten.</i>'],["l'habitude",'<i>Ik eet \'s middags altijd warm.</i>']])}<p class="ex">— <i>Ik heb honger! Gaan we een broodje halen?</i> — <i>Nee, dank je. Ik heb een slaatje bij.</i></p><p class="pg"><b>bij hebben</b> : avoir sur soi, avoir apporté ; <i>bij</i> va à la fin. Pas de partitif : <i>Ik heb soep bij</i>, « j'ai apporté <b>du</b> potage ».</p>`,
 q:[td(`J'ai faim.|Ik heb honger|Sans article, avec hebben.
De quoi as-tu envie ?|Waar heb {je/jij} zin in|zin hebben in : la préposition va à la fin.
J'ai envie d'un dessert.|Ik heb zin in een {dessertje/dessert}|zin hebben in.
On va chercher un sandwich ?|Gaan {we/wij} een broodje halen|gaan + infinitif à la fin.
J'ai apporté du potage.|Ik heb soep bij|bij hebben, sans partitif.
Nous pouvons commander une pizza.|{We/Wij} kunnen een pizza bestellen|Modal + infinitif à la fin.
Je suis au régime.|Ik sta op {dieet/regime}|op dieet staan.`),
 qs(`<i>Heb je iets bij om te eten?</i> Tu as une salade dans ton sac.|<i>Ja, ik heb een slaatje bij.</i> :: <i>bij hebben</i> : avoir apporté.|<i>Ja, ik heb zin in een slaatje.</i> :: Tu en as envie, mais tu n'en as pas.|<i>Ja, ik neem een slaatje.</i> :: Tu le commandes.|<i>Nee, ik heb een slaatje bij.</i> :: La réponse serait « oui ».
<i>Gaan we een pizza bestellen?</i> Tu surveilles ta ligne.|<i>Liever niet, ik moet een beetje opletten.</i> :: « Je dois faire un peu attention. »|<i>Graag, ik sta op dieet.</i> :: Contradictoire.|<i>Ik ga dood van de honger!</i> :: « Je crève de faim ! »|<i>Ik heb overschot.</i> :: « J'ai des restes » ; il manque <i>bij</i>.
<i>Waar heb je zin in?</i>|<i>In een broodje met kaas.</i> :: La réponse reprend <i>in</i>.|<i>Naar de cafetaria.</i> :: Répond à <i>Waar ga je naartoe?</i>|<i>Ja, graag.</i> :: Ce n'est pas une question oui/non.|<i>Om twaalf uur.</i> :: Répond à <i>Hoe laat?</i>`),
 mo(`On va à la cantine ?||gaan we naar_de_cafetaria|Question oui/non : verbe, sujet, lieu.
À midi, je mange toujours chaud.|commence par le temps|'s_middags eet ik altijd warm|Temps en tête : inversion.
J'essaie de perdre quelques kilos.||ik probeer wat te_vermageren|proberen te + infinitif.
Nous pouvons commander une pizza.||we kunnen een_pizza bestellen|Modal, complément, infinitif à la fin.`)]},
{t:'Raconter son week-end',
 av:Q("« On est allés chez des amis. »","<i>We zijn bij vrienden geweest.</i> :: <i>zijn</i> + lieu + <i>geweest</i>, participe à la fin.","<i>We zijn geweest bij vrienden.</i> :: Le participe ferme la phrase.","<i>We hebben bij vrienden geweest.</i> :: <i>geweest</i> se construit avec <i>zijn</i>.","<i>We zijn naar vrienden gegaan bij.</i> :: <i>bij vrienden</i> : chez des amis."),
 c:`<p>Trois moules suffisent pour répondre à <i>Hoe was je weekend?</i></p>${tab(['Moule','Exemples'],[['<b>We zijn</b> + lieu + <b>geweest</b>','<i>We zijn bij familie geweest. We zijn op restaurant geweest. We zijn naar het bos geweest.</i>'],['<b>We zijn</b> (complément) <b>gaan</b> + infinitif','<i>We zijn gaan wandelen. We zijn iets gaan eten. We zijn gaan shoppen.</i>'],['<b>We hebben</b> + complément + <b>participe</b>','<i>We hebben het huishouden gedaan. We hebben gekuist. We hebben de was gedaan.</i>']])}<p>Relances : <i>Iets speciaals gedaan?</i> Réponse prudente : <i>Niks speciaals.</i></p><p class="ex">— <i>Hoe was je weekend?</i> — <i>Leuk! Zaterdag zijn we gaan fietsen en zondag hebben we gekuist.</i> Deux inversions : le jour est en tête.</p><p class="pg"><b>zijn</b> ou <b>hebben</b> ? Déplacement ou présence quelque part : <i>zijn</i>. Activité accomplie : <i>hebben</i>. Dans les deux cas, le participe est à la fin.</p>`,
 q:[kl("<i>zijn</i> ou <i>hebben</i> ?","We zijn|We hebben",`0|… gaan sporten.|zijn gaan + infinitif.
0|… bij vrienden geweest.|geweest : zijn.
0|… iets gaan drinken.|zijn gaan + infinitif.
0|… op restaurant geweest.|geweest : zijn.
1|… het huishouden gedaan.|gedaan : hebben.
1|… gekuist.|gekuist : hebben.
1|… de was gedaan.|gedaan : hebben.
1|… goed geslapen.|geslapen : hebben.`),
 mo(`Nous sommes allés au resto.|commence par le sujet|we zijn op_restaurant geweest|zijn + lieu + geweest.
On a fait la lessive.|commence par le sujet|we hebben de_was gedaan|hebben + complément + participe.
Samedi, on a fait une promenade.|commence par le jour|zaterdag zijn we gaan wandelen|Jour en tête : inversion ; zijn gaan + infinitif.
Dimanche, on a nettoyé.|commence par le jour|zondag hebben we gekuist|Jour en tête : inversion ; participe à la fin.
On a pris un verre.|commence par le sujet|we zijn iets gaan drinken|zijn iets gaan drinken : aller boire un verre.`),
 td(`Comment était ton week-end ?|Hoe was {je/jouw} weekend|hoe was + sujet.
Rien de spécial.|Niks speciaals / Niets speciaals|niks, niets.
On a fait du vélo.|{We/Wij} zijn gaan fietsen|zijn gaan + infinitif.
On a nettoyé.|{We/Wij} hebben gekuist|hebben + participe.
On est allés chez des amis.|{We/Wij} zijn bij vrienden geweest|zijn + lieu + geweest.
Je n'ai pas bien dormi.|Ik heb niet goed geslapen|hebben + participe à la fin.`)]},
(()=>{const v=vb(`de vakantie=les vacances|het verlof=le congé|de verlofdag=le jour de congé|de uitstap=l'excursion|het bezoek=la visite|het kamp=le stage pour enfants|thuis=à la maison
de krokusvakantie=le congé de Carnaval|de paasvakantie=les vacances de Pâques|de zomervakantie=les vacances d'été|de herfstvakantie=les vacances d'automne|de kerstvakantie=les vacances de Noël
rusten=se reposer|slapen=dormir|uitslapen=faire la grasse matinée|kamperen=faire du camping|de brug maken=faire le pont|zich amuseren=s'amuser`);
return{t:'Projets de week-end et vacances',av:Q("« Samedi soir, nous aurons une fête. »","<i>Zaterdagavond hebben we een feestje.</i> :: Le présent suffit quand un mot indique le futur. Et le jour en tête entraîne l'inversion.","<i>Zaterdagavond we hebben een feestje.</i> :: Le verbe doit être en deuxième position.","<i>Zaterdagavond zullen we hebben een feestje.</i> :: L'infinitif irait à la fin, et le futur est ici inutile.","<i>Een feestje zaterdagavond hebben we.</i> :: Un seul groupe devant le verbe."),
 c:v.c+`<p>Trois façons de parler de l'avenir :</p><ul><li><b>le présent</b> + un mot de temps : <i>Morgen heb ik training.</i></li><li><b>gaan</b> + infinitif : <i>We gaan kamperen. Ga je iets speciaals doen dit weekend?</i></li><li><b>zullen</b>, plus rare : <i>We zullen zien.</i></li></ul><p class="ex">— <i>Heb je al plannen voor de vakantie?</i> — <i>Ja, we gaan op vakantie naar Spanje.</i> — <i>Fijne vakantie!</i></p><p class="pg">« Matin » se dit <i>morgen</i> avec dimanche, mais <i>voormiddag</i> pour la matinée avancée : le document traduit <i>Zondag<b>morgen</b></i> par « samedi matin », c'est « <b>dimanche</b> matin ». Et <i>de krokusvakantie</i> est le congé de Carnaval, pas celui de printemps.</p>`,
 q:[v.lire,td(`As-tu déjà des projets pour le week-end ?|Heb {je/jij} al plannen voor het weekend|al : déjà. het weekend.
Fais-tu le pont ?|Maak {je/jij} de brug|de brug maken.
Nous partons en vacances en Espagne.|{We/Wij} gaan op vakantie naar Spanje|op vakantie gaan naar.
Je ne sais pas encore.|Ik weet het nog niet|nog niet : pas encore.
On verra.|{We/Wij} zullen zien|zullen + infinitif.
Bonnes vacances !|{Fijne/Goede} vakantie / Prettige vakantie|de vakantie : -e.
Je dois travailler.|Ik moet werken|moeten + infinitif.
On va faire du camping.|{We/Wij} gaan kamperen|gaan + infinitif.`),
 mo(`Samedi après-midi, j'ai cours de dessin.|commence par le temps|zaterdagnamiddag heb ik tekenles|Temps en tête : inversion.
Demain, je peux faire la grasse matinée.|commence par le temps|morgen kan ik uitslapen|Temps, modal, sujet, infinitif.
Nous restons à la maison avec les enfants.||we blijven thuis met_de_kinderen|Sujet, verbe, suite.
Vas-tu faire quelque chose de spécial ce week-end ?||ga je dit_weekend iets_speciaals doen|gaan, sujet, temps, complément, infinitif à la fin.
Je n'ai plus de jours de congé.||ik heb geen verlofdagen meer|geen … meer : ne … plus de.`),v.dire]}})(),
(()=>{const v=vb(`+warm=chaud|snikheet=atrocement chaud|+koud=froid|ijskoud=glacial|+droog=sec|mistig=brumeux|bewolkt=nuageux|zonnig=ensoleillé|grijs=gris
+de regen=la pluie|de sneeuw=la neige|+de zon=le soleil|+het weer=le temps, la météo|het onweer=l'orage|regenen=pleuvoir|sneeuwen=neiger`);
return{t:'La météo et la fatigue',av:Q("<i>Het regent dat het giet.</i>","Il pleut à verse. :: <i>gieten</i> : verser. En Belgique : « il drache ».","Il pleut un peu. :: L'expression marque l'excès.","Il va pleuvoir. :: On dirait <i>ze geven regen</i>.","Il a cessé de pleuvoir. :: Le verbe est au présent."),
 c:v.c+`${tab(['Phrase','Sens'],[['<i>Het is goed weer. Het is slecht weer.</i>','il fait beau, il fait mauvais'],['<i>Het wordt koud, maar zonnig.</i>','il va faire froid, mais ensoleillé'],['<i>Ze geven regen.</i>','on annonce de la pluie'],['<i>Wat een weer!</i>','quel temps ! (bon ou mauvais)'],['<i>Ik ben moe. Ik ben kapot.</i>','je suis fatigué, crevé'],['<i>Ik heb een klopje.</i>',"j'ai un coup de mou"],['<i>Ik moet slaap inhalen.</i>',"j'ai du sommeil à rattraper"]])}<p class="ex">— <i>Da's triestig hè, zo'n grijs weer?</i> — <i>Ja, en ze geven de hele week regen!</i></p><p class="pg">« Il fait » se dit <b>het is</b> : <i>Het <b>is</b> koud</i>. ✗ <i>Het maakt koud</i>. Et « on annonce » : <b>ze geven</b>, « ils donnent ».</p>`,
 q:[v.lire,td(`Il fait froid.|Het is koud|« Il fait » : het is.
Il fait beau.|Het is goed weer / Het is mooi weer|het weer : goed, sans -e.
Il pleut.|Het regent|regenen, e muet : regent.
Il va faire froid.|Het wordt koud / Het zal koud worden|worden : devenir.
On annonce de la pluie.|Ze geven regen|ze geven, sans article.
Je suis fatigué.|Ik ben moe|zijn + moe.
Il fait mauvais.|Het is slecht weer|het weer : slecht, sans -e.
Il pleut toute la journée.|Het regent de hele dag|de hele dag : toute la journée.`),
 kl("Beau ou mauvais ?","beau temps|mauvais temps",`0|<i>Het is warm en zonnig.</i>|Chaud et ensoleillé.
0|<i>Het is goed weer.</i>|Il fait beau.
0|<i>Het is droog en de zon schijnt.</i>|Sec, et le soleil brille.
1|<i>Het regent dat het giet.</i>|Il drache.
1|<i>Ze geven onweer.</i>|On annonce de l'orage.
1|<i>Het is grijs en mistig.</i>|Gris et brumeux.
1|<i>Het is ijskoud en het sneeuwt.</i>|Glacial, et il neige.`,4),
 qs(`Un collègue te dit : <i>Ik ben kapot!</i>|<i>Heb je niet goed geslapen?</i> :: Il est crevé : la question est naturelle.|<i>Proficiat!</i> :: « Félicitations ! »|<i>Is je computer kapot?</i> :: <i>kapot</i> veut aussi dire « cassé », mais il parle de lui.|<i>Het is goed weer!</i> :: « Il fait beau ! »
<i>Wat voor weer geven ze volgende week?</i>|<i>Ze geven regen.</i> :: La question porte sur les prévisions.|<i>Het weer is een krant.</i> :: N'a pas de sens.|<i>Volgende week ben ik thuis.</i> :: Ne répond pas à la question.|<i>Ik geef ze volgende week.</i> :: <i>geven</i> : ici, « annoncer ».
Tu as froid dans le bureau.|<i>Kan je de verwarming opzetten?</i> :: « Peux-tu allumer le chauffage ? »|<i>Kan je de zon opzetten?</i> :: « Allumer le soleil ».|<i>Het is snikheet!</i> :: Atrocement chaud.|<i>Kan je buiten werken?</i> :: « Travailler dehors ».`)]}})()
],
cas:[
{t:'Un lundi de navetteuse',
 x:"<p>Lundi, 8 h 40. Tu reçois ce message de Nele, attendue à 9 h à Mons pour une réunion avec un client :</p><p><i>Hoi! Miserie vandaag. Mijn trein van halfacht is afgeschaft. Ik neem nu de trein van 8.35 uur, maar ik moet in Brussel overstappen en die trein heeft al tien minuten vertraging. Ik kom aan rond halfelf. Kan jij de klant zien? Er is koffie in de keuken en de tekst ligt op mijn bureau. Heel erg bedankt! Ik trakteer vanmiddag.</i></p>",
 et:[
 Tn("À quelle heure devait partir son premier train ? Réponds en chiffres (exemple : 9 h 15).","7 h 30 / 7h30 / 7.30 / 7 30 / 7.30 uur / 07 h 30 / 07h30","<i>halfacht</i> : à mi-chemin de huit heures, donc 7 h 30.",{err:[['8 h 30','halfacht : une demi-heure avant huit heures.'],['8h30','halfacht : une demi-heure avant huit heures.']]}),
 Tn("Vers quelle heure arrivera-t-elle ? En chiffres.","10 h 30 / 10h30 / 10.30 / 10 30 / 10.30 uur","<i>halfelf</i> : à mi-chemin de onze heures, donc 10 h 30.",{err:[['11 h 30','halfelf : une demi-heure avant onze heures.'],['11h30','halfelf : une demi-heure avant onze heures.']]}),
 M("Que lui est-il arrivé ?","+Son premier train a été supprimé. :: <i>afgeschaft</i>.","+Elle a une correspondance à Bruxelles. :: <i>in Brussel overstappen</i>.","+Le deuxième train a du retard. :: <i>tien minuten vertraging</i>.","-Elle ne s'est pas réveillée. :: Ce serait <i>Ik heb mij overslapen</i>.","-Elle est coincée dans les embouteillages. :: Ce serait <i>Ik zit vast in de file</i>."),
 Q("Le client, M. Claes, arrive à 9 h. Tu l'accueilles et tu excuses Nele.","<i>Goedemorgen, meneer Claes. Nele komt later: haar trein is afgeschaft.</i> :: Salutation de l'heure, verbe en -t, cause claire.","<i>Goedemorgen, meneer Claes. Nele kom later: haar trein is afgeschaft.</i> :: Troisième personne : <i>komt</i>.","<i>Goedemiddag, meneer Claes. Nele is te laat.</i> :: Il est 9 h du matin, et la raison manque.","<i>Hoi! Nele heeft haar trein gemist.</i> :: Trop familier, et inexact : le train était supprimé."),
 Tn("Propose-lui un café en le vouvoyant : « Voulez-vous un café ? »","{Wilt/Wil} u een koffie / {Wilt/Wil} u koffie / Drinkt u een koffie / Drinkt u koffie","<i>willen</i> avec <i>u</i> : <i>wilt</i> ou <i>wil</i>."),
 O("Réponds à Nele : « Pas de problème, je vois le client maintenant. » Remets la deuxième partie dans l'ordre, sujet en tête.",["ik","zie","de klant","nu"],"Sujet, verbe, complément défini, temps : <i>Geen probleem, ik zie de klant nu.</i>"),
 R("Écris à ta responsable, que tu vouvoies, un message de 45 à 60 mots : Nele est en retard, pourquoi, quand elle arrive, qui s'occupe du client, où est le client maintenant.",["Vouvoiement, salutation et adieu formels","Heure avec <i>rond</i> et <i>half</i> bien employé","<i>is afgeschaft</i> ou <i>heeft vertraging</i>","Position : <i>in de cafetaria</i>, <i>op kantoor</i>","Verbes à la troisième personne en -t"],"<i>Goedemorgen, mevrouw Leroy. Nele is vandaag te laat: haar trein van halfacht is afgeschaft en de volgende trein heeft vertraging. Ze komt aan rond halfelf. De klant, meneer Claes, is al op kantoor. Hij zit nu in de cafetaria en hij drinkt een koffie. Ik praat met hem en ik geef hem de tekst. Hebt u nog vragen? Tot straks!</i>")],
 fin:"Dans un message de retard, trois informations comptent : la cause, l'heure d'arrivée, qui prend le relais."},
{t:'Vendredi : le repas et les projets',
 x:"<p>11 h 45, messagerie de l'équipe :</p><p><b>Wout</b> : <i>Ik ga dood van de honger! Gaan we een broodje halen?</i><br><b>Lotte</b> : <i>Ik heb overschot bij. Maar ik heb wel zin in een dessertje!</i><br><b>Karim</b> : <i>Ik sta op dieet… Buiten eten? Het is droog en zonnig.</i><br><b>Nele</b> : <i>Goed idee! Maar ze geven regen vanaf 13 uur.</i></p>",
 et:[
 K("Qui dit quoi ?","Wout|Lotte|Karim|Nele","0 a très faim :: <i>Ik ga dood van de honger.</i>","1 a apporté des restes :: <i>Ik heb overschot bij.</i>","2 est au régime :: <i>Ik sta op dieet.</i>","3 annonce de la pluie :: <i>Ze geven regen.</i>","1 a envie d'un dessert :: <i>Ik heb zin in een dessertje.</i>"),
 Tn("Propose : « Nous pouvons commander une pizza. »","{We/Wij} kunnen een pizza bestellen","Modal en deuxième position, infinitif à la fin.",{err:[['we kunnen bestellen een pizza','L\'infinitif ferme la phrase.']]}),
 Q("Il est midi. Vu le message de Nele, quelle proposition est la plus logique ?","<i>We eten nu buiten, want straks regent het.</i> :: On mange dehors maintenant ; la pluie est annoncée à partir de 13 h.","<i>We eten straks buiten, want nu regent het.</i> :: C'est l'inverse.","<i>We eten binnen, want het sneeuwt.</i> :: Personne ne parle de neige.","<i>We eten buiten om 14 uur.</i> :: Il pleuvra."),
 Tn("Demande à Karim ce qu'il a prévu : « As-tu déjà des projets pour le week-end ? »","Heb {je/jij} al plannen voor het weekend","<i>heb</i> sans -t devant <i>je</i> ; <i>al</i> : déjà.",{err:[['hebt je al plannen voor het weekend','Devant je : heb.'],['hebt jij al plannen voor het weekend','Devant jij : heb.'],['heb je plannen voor het weekend','Il manque « déjà » : al.']]}),
 O("Il répond : « Samedi, nous allons faire du camping avec des amis. » Remets dans l'ordre, jour en tête.",["zaterdag","gaan","we","met vrienden","kamperen"],"Jour en tête, <i>gaan</i>, sujet, compagnie, infinitif à la fin."),
 Q("Tu lui souhaites un bon week-end et de bien s'amuser.","<i>Fijn weekend en amuseer je!</i> :: <i>het weekend</i> : <i>fijn</i>, sans -e. <i>zich amuseren</i> : <i>je</i>.","<i>Fijne weekend en amuseer je!</i> :: <i>het weekend</i> : pas de -e sans article.","<i>Fijn weekend en amuseer jij!</i> :: Pronom réfléchi : <i>je</i>.","<i>Fijn vakantie en amuseer je!</i> :: <i>de vakantie</i> : <i>fijne</i>, et il ne part pas en vacances."),
 R("Lundi, Nele te demande : <i>Hoe was je weekend? Iets speciaals gedaan?</i> Réponds en 55 à 75 mots : une activité du samedi, une du dimanche, le temps qu'il a fait, ta forme ce matin, une question en retour.",["<i>zijn … gaan</i> + infinitif, ou <i>zijn … geweest</i>","<i>hebben</i> + participe à la fin","Jour en tête : inversion","Météo avec <i>het was</i>","Une question finale"],"<i>Mijn weekend was heel leuk! Zaterdag zijn we gaan fietsen in de Ardennen. Het was goed weer: droog en zonnig. 's Avonds zijn we op restaurant geweest. Zondag was het slecht weer, dus we zijn thuis gebleven. We hebben gekuist en ik heb een boek gelezen. Maar ik heb niet goed geslapen: ik ben een beetje moe vandaag. En jij? Hoe was jouw weekend?</i>")],
 fin:"Proposer (<i>Gaan we…?</i>), réagir (<i>Ik heb zin in…</i>), raconter (<i>We zijn… geweest</i>) : trois moules, et la conversation tient."}
]},
]})}
