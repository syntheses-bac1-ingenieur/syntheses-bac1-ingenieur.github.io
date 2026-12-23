/* Anglais B2 : contenu rédigé à partir des seules synthèses « Anglais B2 », « Temps » et « Les prépositions » (Destination B2, fiches du cours, The Firm) ; les phrases d'exercice sont originales */
{
const{rnd,ri,pk,sh,Q,M,K,O,T,R,G,X,H,U}=L;
/* tableaux de données : une ligne par entrée, colonnes séparées par | ; « * » marque le trou */
const li=t=>t.trim().split('\n').map(x=>x.trim().split('|'));
const en=s=>`<i>${s}</i>`,B='______',plein=(p,r)=>en(p.replace('*',`<b>${r.split(' / ')[0]}</b>`)),creux=p=>`<p>${en(p.replace('*',B))}</p>`;
const tab=(h,r)=>`<table>${h?`<tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr>`:''}${r.map(l=>`<tr>${l.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
/* tr : phrase à trou | réponse / variante | pourquoi | indice */
const tr=(c,t)=>{const l=li(t);return X(()=>{const[p,a,s,h]=pk(l),v=a.split(' / ');return T(c+creux(p),v.join('|'),`${plein(p,a)}<br>${s}${v.length>1?`<br>Aussi accepté : ${v.slice(1).join(', ')}.`:''}`,h?{h:[h]}:{})})};
/* qt : phrase à trou | bonne :: pourquoi | mauvaise :: pourquoi … */
const qt=(c,t)=>{const l=li(t);return X(()=>{const[p,...o]=pk(l);return Q(c+creux(p),...o)})};
/* ju : +phrase juste | pourquoi, ou -phrase fausse | correction ; cinq phrases tirées, au moins une juste et une fausse */
const ju=(t,c='Coche les phrases correctes.')=>{const l=li(t);return X(()=>{let x;do x=sh(l).slice(0,5);while(x.every(y=>y[0][0]==='+')||x.every(y=>y[0][0]==='-'));return M(c,...x.map(([p,w])=>`${p[0]}${en(p.slice(1))} :: ${w}`))})};
/* tm, mots voisins : mot=sens;mot=sens | phrase avec le [mot] | … */
const tm=(t,intro='')=>{const l=li(t).map(([g,...p])=>{g=g.split(';').map(x=>x.split('='));return p.map(y=>{const m=/\[(.+?)\]/.exec(y);return{g,p:y.replace(m[0],'*'),r:m[1]}})}),gl=g=>g.map(([w,s])=>`<b>${w}</b> : ${s}`).join(' ; ');
 return{c:intro+tab(null,l.map(x=>[x[0].g.map(([w,s])=>`<b>${w}</b> : ${s}`).join('<br>')])),
 un:X(()=>{const{g,p,r}=pk(pk(l));return Q('Choisis le mot juste.'+creux(p),...[...g].sort((a,b)=>(b[0]===r)-(a[0]===r)).map(([w,s])=>`${w} :: ${s}`))}),
 cinq:X(()=>{let x;do x=sh(l).slice(0,5).map(e=>{const{g,p,r}=pk(e),v=rnd()<.5,w=v?r:pk(g.filter(z=>z[0]!==r))[0];return[v,p,w,r,g]});while(x.every(y=>y[0])||!x.some(y=>y[0]));
  return M('Coche les phrases où le mot en gras est bien choisi.',...x.map(([v,p,w,r,g])=>`${v?'+':'-'}${plein(p,w)} :: ${v?'':`Il fallait <b>${r}</b>. `}${gl(g)}.`))})}};
/* pv, phrasal verbs : verbe=sens | phrase où le trou reçoit la base verbale */
const pv=(t,intro='')=>{const l=li(t).map(([a,p])=>{const[w,s]=a.split('=');return{v:w.split(' / ')[0],w,s,p}});
 return{c:intro+tab(['Phrasal verb','Sens'],l.map(x=>[`<b>${x.w}</b>`,x.s])),
 un:X(()=>{const[x,...m]=sh(l).slice(0,4);return Q(`Quel phrasal verb signifie « ${x.s} » ?${creux(x.p)}`,...[x,...m].map(y=>`${y.v} :: ${y.s}`))}),
 ecrit:X(()=>{const x=pk(l);return T(`Écris le phrasal verb qui signifie « ${x.s} » (${s_(x.v)}).${creux(x.p)}`,x.w.replaceAll(' / ','|'),`${plein(x.p,x.v)}<br><b>${x.w}</b> : ${x.s}.`,{h:[`Le verbe est <b>${x.v.split(' ')[0]}</b> : il manque ${x.v.split(' ').length>2?'les deux particules':'la particule'}.`]})})}};
const s_=v=>v.split(' ').length+' mots';
/* pa, un seul mot par trou : phrase | mot / variante | expression à retenir */
const pa=(t,intro='')=>{const l=li(t);return{c:intro+`<ul>${[...new Set(l.map(x=>x[2]))].map(x=>`<li>${x}</li>`).join('')}</ul>`,q:X(()=>{const[p,a,s]=pk(l),v=a.split(' / ');return T('Complète avec un seul mot.'+creux(p),v.join('|'),`${plein(p,a)}<br>${s}${v.length>1?`<br>Aussi accepté : ${v.slice(1).join(', ')}.`:''}`)})}};
/* wf, dérivation : BASE | phrase | forme | famille */
const wf=t=>{const l=li(t);return{c:tab(['Mot de base','Famille'],l.map(x=>[`<b>${x[0].toLowerCase()}</b>`,x[3]])),q:X(()=>{const[b,p,a,s]=pk(l),v=a.split(' / ');return T(`Transforme le mot <b>${b}</b> pour compléter la phrase.${creux(p)}`,v.join('|'),`${plein(p,a)}<br>Famille de ${b.toLowerCase()} : ${s}.`)})}};
/* une station de vocabulaire = trois notions */
const voc=(a,b,c,d)=>[{t:a.t,av:a.x.un,c:a.x.c,q:[a.x.un,a.x.cinq]},{t:'Phrasal verbs : '+b.t,av:b.x.un,c:b.x.c,q:[b.x.un,b.x.ecrit]},{t:'Prépositions et mots dérivés',av:c.q,c:c.c+(d?`<p>${en('Word formation')} : repère d'abord la classe du mot manquant (nom, verbe, adjectif, adverbe), puis demande-toi si le sens exige un contraire ou un pluriel.</p>`+d.c:''),q:[c.q,...(d?[d.q]:[])]}];

/* ---------- conjugaison : base | 3e personne | -ing | prétérit | participe | complément ---------- */
const VB=li(`work|works|working|worked|worked|from home
study|studies|studying|studied|studied|the contract
stop|stops|stopping|stopped|stopped|at the border
travel|travels|travelling|travelled|travelled|to Dublin
watch|watches|watching|watched|watched|the presentation
go|goes|going|went|gone|to the gym
take|takes|taking|took|taken|notes
write|writes|writing|wrote|written|a report
make|makes|making|made|made|progress
begin|begins|beginning|began|begun|the interview
swim|swims|swimming|swam|swum|in the lake
run|runs|running|ran|run|in the park
buy|buys|buying|bought|bought|tickets online
fly|flies|flying|flew|flown|to Lisbon
drive|drives|driving|drove|driven|to the airport
speak|speaks|speaking|spoke|spoken|to the client
choose|chooses|choosing|chose|chosen|a new logo
wear|wears|wearing|wore|worn|a uniform
teach|teaches|teaching|taught|taught|English
drink|drinks|drinking|drank|drunk|black coffee
eat|eats|eating|ate|eaten|at the office
send|sends|sending|sent|sent|the invoices
meet|meets|meeting|met|met|the investors
pay|pays|paying|paid|paid|by card`);
const TN={ps:'present simple',pc:'present continuous',ppf:'present perfect simple',ppfc:'present perfect continuous',pas:'past simple',pasc:'past continuous',pspf:'past perfect simple',pspfc:'past perfect continuous',ut:'used to',will:'futur avec will',gt:'futur avec be going to',fc:'future continuous',fpf:'future perfect simple',fpfc:'future perfect continuous'};
const TF={ps:'base verbale, avec -s à la 3<sup>e</sup> personne ; do / does + base à la négation et à la question',pc:'am / is / are + -ing',ppf:'have / has + participe passé',ppfc:'have / has + been + -ing',pas:'prétérit ; did + base à la négation et à la question',pasc:'was / were + -ing',pspf:'had + participe passé',pspfc:'had + been + -ing',ut:'used to + base ; did … use to, sans d, à la négation et à la question',will:'will + base',gt:'am / is / are + going to + base',fc:'will + be + -ing',fpf:'will + have + participe passé',fpfc:'will + have + been + -ing'};
/* k : 0 affirmation, 1 négation, 2 question ; sg : troisième personne du singulier */
const form=(t,s,v,k=0,sg=/^(he|she|it)$/i.test(s))=>{const[b,z,g,p,pp]=v,be=s==='I'?'am':sg?'is':'are',was=s==='I'||sg?'was':'were',hv=sg?'has':'have';
 if(t==='ps'||t==='pas'||t==='ut'){const u=t==='ut',d=t==='ps'?(sg?'does':'do'):'did';return k?(k===1?`${s} ${d} not `:`${d} ${s} `)+(u?'use to ':'')+b:`${s} `+(u?'used to '+b:t==='pas'?p:sg?z:b)}
 const[a,...r]={pc:[be,g],ppf:[hv,pp],ppfc:[hv,'been',g],pasc:[was,g],pspf:['had',pp],pspfc:['had','been',g],will:['will',b],gt:[be,'going to',b],fc:['will','be',g],fpf:['will','have',pp],fpfc:['will','have','been',g]}[t];
 return(k===2?[a,s]:k?[s,a,'not']:[s,a]).concat(r).join(' ')};
const cj=ts=>X(()=>{const t=pk(ts),v=pk(VB),s=pk(['I','you','he','she','we','they']),k=pk([0,1,1,2,2]),c=v[5],e=[],sg=/^(he|she)$/.test(s),a=form(t,s,v,k);
 if(k&&t==='ps'&&sg)e.push([a.replace(new RegExp(v[0]+'$'),v[1]),`Après does, le verbe reste à la base : ${v[0]}.`]);
 if(k&&t==='pas')e.push([a.replace(new RegExp(v[0]+'$'),v[3]),`Après did, le verbe reste à la base : ${v[0]}.`]);
 if(k&&t==='ut')e.push([a.replace('use to','used to'),'Après did : use to, sans d.']);
 if(/^(ppf|pspf|fpf)$/.test(t)&&v[3]!==v[4])e.push([a.replace(new RegExp(v[4]+'$'),v[3]),`Après have ou had : le participe passé (${v[4]}), pas le prétérit (${v[3]}).`]);
 return T(`Conjugue au <b>${TN[t]}</b>, ${['à l\'affirmation','à la négation','à la question'][k]}. Écris toute la phrase.<p>${en(`${s} / ${v[0]} / ${c}`)}</p>`,`${a} ${c}`,`${TF[t]}. Verbe : ${v[0]}, ${v[3]}, ${v[4]}.`,{err:e.map(([x,m])=>[`${x} ${c}`,m]),h:[`Formule : ${TF[t]}.`]})});
/* chron : événement | chapitre, dans l'ordre ; cinq événements tirés à remettre en ordre */
const chron=t=>{const l=li(t);return X(()=>{const x=sh(l.map((_,i)=>i)).slice(0,5).sort((a,b)=>a-b).map(i=>l[i]);return O('Remets ces cinq événements dans l\'ordre du roman.',x.map(y=>y[0]),x.map(y=>`${en(y[0])} Chapitre ${y[1]}.`).join('<br>'))})};
/* 115 verbes irréguliers de la synthèse : base | prétérit | participe | sens */
const IRRV=li(`arise|arose|arisen|survenir
be|was/were|been|être
bear|bore|borne|supporter
beat|beat|beaten|battre
become|became|become|devenir
begin|began|begun|commencer
bend|bent|bent|plier
bet|bet|bet|parier
bite|bit|bitten|mordre
blow|blew|blown|souffler
break|broke|broken|casser
bring|brought|brought|apporter
broadcast|broadcast|broadcast|diffuser
build|built|built|construire
burn|burnt/burned|burnt/burned|brûler
burst|burst|burst|éclater
buy|bought|bought|acheter
catch|caught|caught|attraper
choose|chose|chosen|choisir
come|came|come|venir
cost|cost|cost|coûter
cut|cut|cut|couper
dig|dug|dug|creuser
do|did|done|faire
draw|drew|drawn|dessiner, tirer
dream|dreamt/dreamed|dreamt/dreamed|rêver
drink|drank|drunk|boire
drive|drove|driven|conduire
eat|ate|eaten|manger
fall|fell|fallen|tomber
feed|fed|fed|nourrir
feel|felt|felt|(se) sentir
fight|fought|fought|se battre
find|found|found|trouver
fly|flew|flown|voler (avion, oiseau)
forbid|forbade|forbidden|interdire
forget|forgot|forgotten|oublier
forgive|forgave|forgiven|pardonner
freeze|froze|frozen|geler
get|got|got|obtenir, devenir
give|gave|given|donner
go|went|gone|aller
grow|grew|grown|grandir, cultiver
hang|hung|hung|accrocher, suspendre
have|had|had|avoir
hear|heard|heard|entendre
hide|hid|hidden|cacher
hit|hit|hit|frapper
hold|held|held|tenir
hurt|hurt|hurt|blesser, faire mal
keep|kept|kept|garder
know|knew|known|savoir, connaître
lay|laid|laid|poser, mettre (la table)
lead|led|led|mener
learn|learnt/learned|learnt/learned|apprendre
leave|left|left|partir, laisser
lend|lent|lent|prêter
let|let|let|laisser, permettre
lie|lay|lain|être allongé
light|lit|lit|allumer
lose|lost|lost|perdre
make|made|made|faire, fabriquer
mean|meant|meant|signifier, vouloir dire
meet|met|met|rencontrer
mistake|mistook|mistaken|confondre
pay|paid|paid|payer
put|put|put|mettre
read|read|read|lire
ride|rode|ridden|monter (vélo, cheval)
ring|rang|rung|sonner, téléphoner
rise|rose|risen|monter, se lever
run|ran|run|courir
say|said|said|dire
see|saw|seen|voir
seek|sought|sought|chercher
sell|sold|sold|vendre
send|sent|sent|envoyer
set|set|set|fixer, placer
shake|shook|shaken|secouer
shine|shone|shone|briller
shoot|shot|shot|tirer (arme)
show|showed|shown|montrer
shut|shut|shut|fermer
sing|sang|sung|chanter
sink|sank|sunk|couler
sit|sat|sat|s'asseoir
sleep|slept|slept|dormir
slide|slid|slid|glisser
smell|smelt/smelled|smelt/smelled|sentir (odeur)
speak|spoke|spoken|parler
spell|spelt/spelled|spelt/spelled|épeler
spend|spent|spent|dépenser, passer (du temps)
spill|spilt/spilled|spilt/spilled|renverser (liquide)
spoil|spoilt/spoiled|spoilt/spoiled|gâcher
spread|spread|spread|(se) répandre
stand|stood|stood|être debout
steal|stole|stolen|voler (dérober)
stick|stuck|stuck|coller
strike|struck|struck|frapper, faire grève
swear|swore|sworn|jurer
sweep|swept|swept|balayer
swim|swam|swum|nager
swing|swung|swung|se balancer
take|took|taken|prendre
teach|taught|taught|enseigner
tear|tore|torn|déchirer
tell|told|told|dire, raconter
think|thought|thought|penser
throw|threw|thrown|jeter, lancer
understand|understood|understood|comprendre
upset|upset|upset|contrarier
wake|woke|woken|(se) réveiller
wear|wore|worn|porter (vêtement)
win|won|won|gagner
write|wrote|written|écrire`);

cours({id:'anglais',nom:'Anglais',service:'Clients internationaux',ch:[
/* ---------------------------------------------------------------- 1 */
{id:'a1',ref:'Units 1-2',t:'Présent et voyages',but:"Choisir entre les quatre temps du présent, et organiser un déplacement sans faux ami.",
n:[
{t:'Present simple ou present continuous',
 av:Q("Un collègue dit : <i>« I always check in online. »</i> Un autre soupire : <i>« He's always checking his phone in meetings! »</i> Quelle différence ?","la première phrase donne une fréquence, la seconde exprime un agacement :: <i>always</i> + simple : fréquence. <i>always</i> + continu : habitude qui irrite.","aucune, <i>always</i> se combine indifféremment avec les deux temps :: Le temps change le sens : la seconde phrase est un reproche.","la seconde décrit une action en cours au moment où il parle :: Avec <i>always</i>, le continu ne décrit pas l'instant présent, mais une habitude jugée agaçante."),
 c:`<p>Le français n'a qu'un présent ; l'anglais t'oblige à choisir. Une seule question : <b>est-ce vrai en général, ou seulement maintenant, pour un temps ?</b></p>${tab(['Present simple','Present continuous'],[['base, avec <b>-s</b> à la 3<sup>e</sup> personne ; <b>do / does</b> + base','<b>am / is / are + -ing</b>'],['habitude, fréquence<br><i>She cycles to school every day.</i>','en cours maintenant<br><i>Look! The plane is landing.</i>'],['situation permanente, état, vérité<br><i>The Thames flows through London.</i>','situation temporaire<br><i>I\'m staying with friends until I find a flat.</i>'],['horaire officiel, même futur<br><i>The ferry leaves at 7.30 tomorrow.</i>','situation qui évolue<br><i>Tickets are getting more and more expensive.</i>']])}<ul><li>L'adverbe de fréquence se place avant le verbe principal, mais après <i>be</i> : <i>He often travels. He is often late.</i></li><li>Orthographe : <i>go → goes, watch → watches, fly → flies</i>, mais <i>play → plays</i> ; <i>take → taking, stop → stopping, lie → lying, travel → travelling</i>.</li><li><i>do / does</i> peut insister, pour contredire : <i>I do like flying, I just hate airports.</i></li></ul><p class="ex"><i>My sister ___ (work) in a bank</i> : situation permanente, <b>works</b>. <i>This month she ___ (work) in Luxembourg</i> : pour un temps, <b>is working</b>.</p><p class="pg">Un seul -s par phrase : <i>Does</i> le porte déjà. ✗ <i>Does she needs</i> → <i>Does she need</i>.</p>`,
 q:[tr("Mets le verbe au bon temps du présent, simple ou continu.",`My brother * (work) for a bank in Luxembourg: he has a permanent contract.|works|Situation permanente : present simple.
Please be quiet: the baby * (sleep).|is sleeping|En cours maintenant : present continuous.
The shop * (not / open) on Sundays.|does not open|Habitude : present simple. Does not + base verbale.
Fuel * (get) more and more expensive.|is getting|Situation qui évolue : present continuous.
How often * (you / travel) for work?|do you travel|How often demande une fréquence : present simple.
Sorry, I can't talk now. I * (drive).|am driving|En cours maintenant : present continuous.
The Meuse * (flow) through Namur and Liège.|flows|Vérité générale : present simple, avec -s.
I * (stay) with a cousin until my flat is ready.|am staying|Situation temporaire : present continuous.
You * (always / interrupt) me! It's so annoying.|are always interrupting|always + continu : agacement. L'adverbe se place entre be et le verbe en -ing.
Our flight * (leave) at 6.15 tomorrow, according to the website.|leaves|Horaire officiel : present simple, même pour le futur.
She usually * (take) the tram, but today she's walking.|takes|usually : habitude, donc present simple.
Why * (you / wear) a suit today? Is there a meeting?|are you wearing|Aujourd'hui, pour un temps : present continuous.
Water * (boil) at 100 °C.|boils|Vérité scientifique : present simple.
This week the trains * (not / run) because of the strike.|are not running|Situation temporaire (this week) : present continuous.`),
 ju(`+He is often late for meetings.|L'adverbe de fréquence se place après be.
-I am travelling to London twice a month.|Fréquence : present simple. I travel to London twice a month.
+Does she need a visa?|Does + base verbale.
-Does she needs a visa?|Does porte déjà le -s : Does she need a visa?
+I do like your idea, but it is too expensive.|do d'insistance, suivi de la base.
-I am needing a new suitcase.|need est un verbe d'état, sans forme continue : I need a new suitcase.
+She's always losing her passport!|always + continu : agacement.
-My parents lives in Tournai.|Sujet pluriel, pas de -s : My parents live in Tournai.
+We don't eat out very often.|Fréquence : present simple.
-Look! The plane lands.|Action en cours : The plane is landing.
+The ferry leaves at 7.30 tomorrow.|Horaire officiel : present simple, même pour le futur.
-It doesn't matters.|Après doesn't, la base : It doesn't matter.
+I'm staying at my sister's this week.|Situation temporaire.
-She flys to Rome every month.|Consonne + y devient -ies : She flies.`),
 cj(['ps','pc'])]},
{t:'Le present perfect relie le passé au présent',
 av:Q("« J'habite à Mons depuis 2020. » Quelle traduction est correcte ?","I have lived in Mons since 2020. :: L'état a commencé en 2020 et dure encore : present perfect.","I live in Mons since 2020. :: Calque du français. « Depuis » exige le present perfect.","I lived in Mons since 2020. :: Le past simple présente une situation finie ; <i>since</i> va jusqu'à maintenant.","I have lived in Mons for 2020. :: <i>for</i> introduit une durée ; 2020 est un point de départ, donc <i>since</i>."),
 c:`<p><b>have / has + participe passé</b>. L'auxiliaire est toujours <i>have</i>, même quand le français emploie « être » : je suis allé → <i>I have gone</i>.</p>${tab(['Emploi','Exemple'],[['état commencé dans le passé, encore vrai','<i>She has had this car for ten years.</i>'],['série d\'actions jusqu\'à maintenant','<i>We\'ve visited four countries since Monday.</i>'],['expérience, moment non précisé','<i>Have you ever been to Scotland?</i>'],['résultat présent','<i>I\'ve lost my boarding pass: I can\'t find it anywhere.</i>'],['après <i>It\'s the first time</i>','<i>It\'s the first time I\'ve flown alone.</i>']])}<ul><li><b>for</b> + durée (<i>for two hours</i>) ; <b>since</b> + point de départ (<i>since 2020</i>).</li><li><i>already, just, ever, never</i> se placent entre <i>have</i> et le participe ; <b>yet</b> en fin de phrase, à la négation ou à la question ; <b>still</b> avant l'auxiliaire négatif : <i>He still hasn't called.</i></li></ul><p class="ex"><i>She has gone to Rome</i> : elle y est encore. <i>She has been to Rome</i> : elle y est allée et elle est revenue.</p><p class="pg">En américain, le past simple remplace souvent le present perfect (<i>I already ate</i>). À l'examen, suis l'usage britannique : <i>I've already eaten</i>.</p>`,
 q:[X(()=>K("Complète : <i>for</i> ou <i>since</i> ?","for|since",...sh(["0 ___ two hours :: Une durée.","0 ___ ages :: « Depuis une éternité » : une durée.","0 ___ ten years :: Une durée.","0 ___ a long time :: Une durée.","0 ___ the last six months :: Une durée, même si elle va jusqu'à maintenant."]).slice(0,3),...sh(["1 ___ 2020 :: Un point de départ.","1 ___ last Monday :: Un point de départ.","1 ___ I was a child :: Le début est donné par une proposition : un point de départ.","1 ___ nine o'clock :: Une heure : un point de départ.","1 ___ the beginning of the year :: Un point de départ."]).slice(0,3))),
 tr("Mets le verbe au present perfect simple. Attention à la place de l'adverbe.",`It's the first time I * (fly) alone.|have flown / have ever flown|It's the first time + present perfect. Fly, flew, flown.
I * (know) Tom since primary school.|have known|since + point de départ. Know est un verbe d'état : forme simple.
She * (be) to Canada twice, so she knows Montreal well.|has been|Aller et retour : been, pas gone.
“Where's Julie?” “She * (go) to the bank. She'll be back in an hour.”|has gone / has just gone|Elle y est encore : gone, pas been.
* (you / finish) the report yet?|have you finished|yet en fin de question ; l'auxiliaire passe devant le sujet.
We * (not / receive) your payment yet.|have not received|yet en fin de phrase négative.
He still * (not / answer) my email.|has not answered|still se place avant l'auxiliaire négatif.
I * (already / book) the hotel, so don't worry.|have already booked|already se place entre have et le participe.
They * (have) this office for ten years.|have had|Ils l'ont encore : état qui dure. Have, had, had.
Our sales manager * (visit) four countries so far this month.|has visited|so far : jusqu'à maintenant.
I * (never / eat) sushi. Is it good?|have never eaten|Expérience jusqu'à maintenant ; never entre have et le participe.
Oh no! I * (lose) my keys: I can't get in.|have lost|Résultat présent : je ne les ai pas.`),
 tr("Complète la seconde phrase pour garder le même sens.",`I started working here three years ago. I * here for three years.|have worked / have been working|Un début passé + une durée : present perfect avec for.
This is my first visit to Paris. It's the first time I * Paris.|have visited / have been to / have ever visited / have ever been to|It's the first time + present perfect.
I last saw Paul in May. I * Paul since May.|have not seen|since May : jusqu'à maintenant.
She moved to Mons in 2019 and she still lives there. She * in Mons since 2019.|has lived / has been living|État qui dure depuis 2019.
They bought this house ten years ago. They * this house for ten years.|have had / have owned|On passe de l'achat, ponctuel, à la possession, qui dure.
He went to London this morning and he is still there. He * to London.|has gone|Il y est encore : gone.
The last time I ate meat was two years ago. I * meat for two years.|have not eaten|Négation + for : depuis combien de temps cela ne s'est pas produit.
We have never met before. It's the * time we have met.|first|never before équivaut à the first time.`)]},
{t:'Résultat ou durée ? Et les verbes d\'état',
 av:Q("Ta collègue a les yeux rouges. Que lui demandes-tu ?","Have you been crying? :: L'activité vient de s'arrêter et laisse une trace visible : present perfect continuous.","Have you cried? :: La forme simple met en avant un résultat ou un nombre de fois, pas la trace d'une activité récente.","Do you cry? :: Le present simple interroge sur une habitude.","Are you cried? :: Forme impossible : <i>cry</i> se conjugue avec <i>have</i>."),
 c:`${tab(['Present perfect simple','Present perfect continuous'],[['have / has + participe passé','<b>have / has been + -ing</b>'],['le <b>résultat</b>, le <b>nombre</b>, ce qui est fini<br><i>I\'ve written three emails.</i>','la <b>durée</b> de l\'activité, finie ou non<br><i>I\'ve been writing emails all morning.</i>'],['toujours avec <i>ever, never</i> et les verbes d\'état<br><i>I\'ve known her for years.</i>','la <b>trace</b> d\'une activité récente<br><i>Your eyes are red: have you been crying?</i>']])}<p>Parfois, la différence est mince : <i>I've worked / been working here since May</i>.</p><p><b>Verbes d'état</b>, sans forme continue, à aucun temps : pensée (<i>believe, know, mean, understand</i>), désir (<i>hate, like, need, prefer, want</i>), sens (<i>hear, see, smell, taste</i>), apparence (<i>look, seem</i>), possession (<i>belong to, have, own, include</i>), existence (<i>be, exist</i>).</p><p class="ex">Certains verbes ont deux sens. <i>I have a ticket</i> (possession), <i>I'm having lunch</i> (manger). <i>I think it's a good idea</i> (opinion), <i>I'm thinking of moving</i> (envisager). <i>He is rude</i> (caractère), <i>he's being rude</i> (comportement passager).</p><p class="pg">✗ <i>I'm knowing him since 2015.</i> Deux erreurs : <i>know</i> est un verbe d'état, et <i>since</i> appelle le present perfect. <i>I've known him since 2015.</i></p>`,
 q:[X(()=>K("Forme simple obligatoire, ou forme continue attendue ?","simple|continue",...sh(["0 I ___ (know) what you mean. :: Verbe d'état : I know.","0 This bag ___ (belong) to a passenger. :: Possession : belongs.","0 I ___ (think) it's a good idea. :: Opinion : I think.","0 The soup ___ (taste) delicious! :: Avoir un goût : tastes.","0 She ___ (have) two brothers. :: Possession, relation : has.","0 He ___ (seem) tired this morning. :: Apparence : seems."]).slice(0,3),...sh(["1 She can't answer: she ___ (have) lunch with a client. :: have = manger : is having.","1 We ___ (think) of moving to Ghent. :: think of = envisager : are thinking.","1 I ___ (look) for my keys. :: look for = chercher : am looking.","1 You ___ (be) very rude today! That's not like you. :: Comportement passager : are being.","1 Quiet! I ___ (listen) to the announcement. :: Action en cours : am listening."]).slice(0,3))),
 tr("Present perfect simple ou continuous ?",`I * (write) three reports this morning. They're on your desk.|have written|Un nombre, un résultat : forme simple.
I * (write) reports all morning and I still haven't finished.|have been writing|La durée d'une activité inachevée : forme continue.
Your shoes are covered in mud. * (you / run) in the forest?|have you been running|Trace visible d'une activité récente : forme continue.
I * (know) her for years.|have known|Verbe d'état : forme simple.
How long * (you / learn) English?|have you been learning|Durée d'une activité qui continue : forme continue.
She * (read) the whole contract, so she can explain it to you.|has read|C'est fini, le résultat compte : forme simple.
He's exhausted: he * (drive) since five this morning.|has been driving|Durée et trace visible : forme continue.
They * (open) four new shops since January.|have opened|Un nombre : forme simple.
I * (never / understand) this rule.|have never understood|never et verbe d'état : forme simple.
You're out of breath. * (you / run)?|have you been running|Trace visible : forme continue.
How many emails * (you / send) today?|have you sent|How many demande un nombre : forme simple.
My hands are dirty because I * (repair) my bike.|have been repairing|Trace visible d'une activité récente : forme continue.`),
 cj(['ppf','ppfc'])]},
...voc({t:'Voyages : les mots voisins',x:tm(`travel=voyager en général, indénombrable;journey=le trajet de A à B;trip=un déplacement avec séjour et but;voyage=un long voyage en mer|Air [travel] has become much cheaper.|My [journey] to work takes forty minutes each way.|We went on a school [trip] to Bruges.|The Titanic sank on her maiden [voyage].
fare=le prix d'un trajet;ticket=le billet;fee=les frais d'un service ou d'une entrée|The taxi [fare] from the airport was €40.|The museum charges an entrance [fee].|Show your [ticket] to the driver when you get on.
live=habiter, durablement;stay=séjourner, pour un temps|We always [stay] at a small hotel when we go to Edinburgh.|My grandparents still [live] in the house where they were born.
view=la vue depuis un lieu;sight=une chose à voir|Our room had a wonderful [view] of the sea.|The Grand-Place is the most famous [sight] in Brussels.
miss=rater un train, un avion;lose=perdre, égarer|Run, or we'll [miss] the last bus!|Be careful not to [lose] your passport.
border=la frontière;edge=le bord;line=la ligne, la file|We crossed the [border] between Belgium and France.|Don't stand so close to the [edge] of the platform.|Please wait behind the yellow [line].
world=le monde, les pays et les gens;earth=la planète, la terre|She has travelled all over the [world].|The [earth] goes round the sun.
take=emmener, en s'éloignant;bring=apporter, vers ici;go=aller|Can you [take] me to the station?|Don't forget to [bring] your laptop when you come to my office.
length=la longueur d'une chose;distance=l'écart entre deux lieux|What is the [distance] between Mons and Liège?|The [length] of the bridge is 300 metres.
area=une zone, un quartier;territory=un territoire administré|We live in a quiet [area] near the park.|Gibraltar is a British overseas [territory].
book=réserver;keep=garder|I'd like to [book] a table for two.|You should [keep] your receipt in case you want a refund.
guide=guider en expliquant;lead=mener|Does this path [lead] to the castle?
season=la saison d'une activité;period=une période quelconque|Hotels are full during the tourist [season].
arrive=arriver, in une ville, at un lieu précis;reach=atteindre, sans préposition|We should [reach] the summit before noon.|What time do you [arrive] at the airport?
native=natal, maternel;home=d'origine, où l'on a grandi|English is not my [native] language.|I still visit my [home] town every summer.`,`<p>Le français dit « voyage » partout ; l'anglais distingue. Lis chaque groupe en cherchant <b>ce qui sépare</b> les mots, pas ce qui les rapproche. Ajoute <i>excursion</i> : une sortie courte.</p>`)},
{t:'transports',x:pv(`catch up with=rattraper|You go ahead: I'll * you later.
check in=s'enregistrer, à l'hôtel ou à l'aéroport|You can * online from 24 hours before the flight.
check out=quitter l'hôtel et payer|Guests must * before 11 a.m.
drop off=déposer quelqu'un|I'll * the children at school on my way to work.
get back=rentrer, être de retour|What time did you * from Brussels last night?
go away=partir en week-end, en vacances|Do you want to * for a few days in May?
keep up with=suivre le rythme de|Slow down! I can't * you.
make for=se diriger vers|If the alarm rings, * the nearest exit.
pick up=aller chercher quelqu'un en voiture|Can you * my parents at the station?
pull in=se garer sur le côté|Let's * at the next service station: I need a coffee.
run over=renverser, écraser|Be careful not to * the cat when you reverse.
see off=accompagner quelqu'un au départ|We all went to the airport to * our friends.
set out / set off=se mettre en route|We should * before dawn to avoid the traffic.
take off=décoller|The plane couldn't * because of the fog.
turn round=faire demi-tour|The road is closed: we'll have to *.`,`<p>Un phrasal verb s'apprend en bloc : le verbe seul ne donne presque jamais le sens. Cache la colonne de droite et teste-toi avant de continuer.</p>`)},
pa(`I'm afraid * flying.|of|be afraid <b>of</b> doing : avoir peur de
Book your seats well * advance.|in|<b>in</b> advance : à l'avance
We met * accident at the airport.|by|<b>by</b> accident : par hasard
They're * holiday in Spain until Sunday.|on|be / go <b>on</b> holiday : être, partir en vacances
You'll see the castle * the left.|on|<b>on</b> the left : à gauche
The ambulance was driving * full speed.|at|<b>at</b> full speed : à toute vitesse
We went * a tour of the old town.|on|go <b>on</b> a tour of, go <b>on</b> a trip
I met her * the way to the station.|on|<b>on</b> the way : en chemin
We had no map and we soon lost our *.|way / bearings|lose / find your <b>way</b> : se perdre, trouver son chemin
My opinion differs * yours.|from|differ <b>from</b>
He dreams * travelling round the world.|of / about|dream <b>of / about</b> doing
I'm not very keen * long flights.|on|keen <b>on</b> doing sth ; keen <b>to</b> do sth
She arrived * Dublin at midnight.|in|arrive <b>in</b> une ville, un pays ; arrive <b>at</b> un lieu précis ; jamais arrive to
We arrived * the airport two hours early.|at|arrive <b>in</b> une ville, un pays ; arrive <b>at</b> un lieu précis ; jamais arrive to
They invited us * spend a week in Wales.|to|invite sb <b>to</b> do`,`<p>Le mot qui précède impose sa préposition. Ne traduis pas depuis le français : apprends le bloc.</p>`),
wf(`ARRANGE|All the travel * have been made: we leave on Friday.|arrangements|arrangement, rearrange
ARRIVE|On *, please go straight to the reception desk.|arrival|arrival
BROAD|Travelling can * your mind.|broaden|broaden (élargir), breadth (largeur)
CULTURE|There are important * differences between the two countries.|cultural|cultural(ly), cultured, uncultured
DIFFER|There is a big * between a trip and a journey.|difference|different(ly), difference
DIRECT|Could you give me * to the museum, please?|directions|direction, director, directly, indirect(ly)
DISTANT|The * between the two airports is 40 km.|distance|distance, distantly
ENTER|The * to the museum is in Church Street.|entrance / entry|entrance
INHABIT|The island has only 300 *.|inhabitants|inhabitant
PHOTOGRAPH|The magazine sent a * to take pictures of the hotel.|photographer|photographer, photography, photographic
RECOGNISE|The old station has changed so much that it is *.|unrecognisable / unrecognizable|recognition, recognisable, unrecognisable
TOUR|In summer, the city is full of *.|tourists|tourist, tourism
WORLD|The company employs 12,000 people *.|worldwide|worldwide
TIME|Check the * first: there are fewer trains on Sundays.|timetable / timetables|timetable`))],
cas:[
{t:'Le déplacement à Édimbourg',x:`<p>Le cabinet t'envoie rencontrer une cliente écossaise. Voici son message.</p><p><i>Dear colleague,<br>I'm really looking forward to meeting you on Thursday. We've been working on this project since March, and it's the first time we've had a partner in Belgium. Your flight leaves Charleroi at 6.55 and I'll pick you up at the airport. Don't bring a big suitcase: on budget airlines, hold luggage costs extra. At the moment I'm staying at my sister's, because my own flat is far from the office.<br>Best wishes, Fiona Grant</i></p>`,
 et:[Q("Pourquoi Fiona écrit-elle <i>I'm staying at my sister's</i> et non <i>I stay</i> ?","parce que la situation est temporaire :: <i>At the moment</i> et <i>stay</i> (séjourner) vont ensemble : elle n'habite pas là pour de bon.","parce que <i>stay</i> est un verbe d'état :: C'est l'inverse : un verbe d'état refuse la forme continue.","parce qu'elle parle d'un projet futur :: <i>At the moment</i> décrit le présent."),
 Q("<i>We've been working on this project since March.</i> Que sais-tu du projet ?","il a commencé en mars et il n'est pas terminé :: Present perfect continuous + since : l'activité dure jusqu'à maintenant.","il s'est terminé en mars :: Il faudrait un past simple et un moment fini : <i>We finished in March</i>.","il commencera en mars :: Le present perfect ne parle jamais du futur."),
 M("Coche ce que le message affirme réellement.","+The plane leaves Belgium early in the morning. :: Vol de 6 h 55 au départ de Charleroi.","+Fiona has never had a Belgian partner before. :: <i>It's the first time we've had</i>…","-Fiona lives with her sister all year round. :: Situation temporaire : <i>At the moment I'm staying</i>…","+Taking a bag in the hold is not included in the price. :: <i>Hold luggage costs extra</i> : le bagage en soute est payant.","-You have to take a taxi from the airport. :: <i>I'll pick you up</i> : elle vient te chercher."),
 T("Tu réponds. Conjugue : <i>I ______ (fly) with this airline twice, so I know the rules.</i>","have flown","Expérience, nombre de fois, moment non précisé : present perfect simple. Fly, flew, <b>flown</b>.",{err:[["flew","Aucun moment précis n'est donné, et le nombre de fois va jusqu'à maintenant : present perfect."],["have flew","Après have : le participe passé (flown), pas le prétérit (flew)."],["have been flying","Un nombre de fois (twice) appelle la forme simple."]]}),
 Q("Tu veux dire que tu ne prends qu'un bagage à main. Quel mot employer avec une Écossaise ?","hand luggage :: Anglais britannique : <i>hand luggage</i> ou <i>cabin luggage</i>. Indénombrable : pas de -s.","carry-on baggage :: Compréhensible, mais c'est le mot américain. Ta cliente est britannique.","hand luggages :: <i>luggage</i> est indénombrable : jamais de -s."),
 M("Un collègue a rédigé un brouillon de réponse. Coche les phrases <b>fautives</b>.","+I work here since 2024. :: <i>since</i> exige le present perfect : I have worked here since 2024.","-I usually take the train to the airport. :: Correct : habitude, adverbe avant le verbe.","+I am looking forward to meet you. :: <i>look forward to</i> + -ing : to meeting you.","+I never have been to Scotland. :: <i>never</i> se place entre l'auxiliaire et le participe : I have never been to Scotland.","-Does the hotel serve breakfast before six? :: Correct : does + base."),
 R("Écris à Fiona une réponse de 60 à 80 mots : remercie-la, dis depuis quand tu travailles au cabinet, précise que c'est ton premier voyage en Écosse, parle de ton bagage et pose une question sur l'hôtel.",["une formule d'ouverture et une formule de clôture","un present perfect avec <i>since</i> ou <i>for</i>","<i>It's the first time I've…</i> suivi d'un participe passé correct","un present simple pour un fait ou un horaire","<i>luggage</i> sans -s, sans <i>a</i>","une question bien construite (auxiliaire + sujet + verbe)"],"<i>Dear Fiona,<br>Thank you very much for your message. I have worked for the firm since September, and it's the first time I've been to Scotland, so I'm really looking forward to meeting you. I'm only bringing hand luggage. My flight leaves at 6.55 and lands at about 7.30, local time. Does the hotel serve breakfast to guests who arrive early in the morning?<br>Best wishes,</i>")],
 fin:"Trois réflexes : <i>since</i> et <i>for</i> appellent le present perfect, une situation temporaire appelle la forme continue, et <i>luggage</i> reste indénombrable."},
{t:'Une cliente à Londres, un client à New York',x:`<p>Le cabinet accueille deux visiteurs, une Britannique et un Américain. Leurs mots diffèrent, et certaines habitudes aussi. La fiche du cours « Travel and Transport » donne les équivalences.</p>`,
 et:[K("Britannique ou américain ?","britannique|américain","0 underground :: Le métro ; américain : subway.","1 downtown :: Le centre-ville ; britannique : city centre.","0 motorway :: L'autoroute ; américain : freeway, highway.","1 elevator :: L'ascenseur ; britannique : lift.","0 return ticket :: L'aller-retour ; américain : round-trip ticket.","1 rest room :: Les toilettes publiques ; britannique : public toilet."),
 T("Le client américain demande <i>a one-way ticket</i>. Que dirait la cliente britannique ? <i>a ______ ticket</i>","single","<i>single / return</i> au Royaume-Uni, <i>one-way / round-trip</i> aux États-Unis."),
 Q("Au restaurant, l'Américain propose : <i>« Let's go Dutch. »</i> Que veut-il dire ?","que chacun paie sa part :: <i>go Dutch</i> : partager l'addition.","qu'il t'invite :: C'est le contraire : chacun paie pour soi.","que vous mangiez néerlandais :: L'expression ne parle pas de cuisine."),
 Q("<i>In some cultures, being late is frowned upon.</i> Cela signifie qu'être en retard y est…","mal vu :: <i>frown upon</i> : désapprouver.","courant :: L'expression porte sur le jugement, pas sur la fréquence.","interdit par la loi :: Trop fort : il s'agit d'une désapprobation sociale."),
 T("Complète avec le verbe qui convient : <i>I didn't mean to ______ offence. I didn't know it was rude to use first names.</i>","cause|give","<i>cause offence</i> : offenser, vexer. <i>give offence</i> existe aussi."),
 Q("La cliente a pris <i>a red-eye flight</i> et souffre de <i>jet lag</i>. Son problème ?","elle a voyagé de nuit et supporte mal le décalage horaire :: <i>red-eye flight</i> : vol de nuit ; <i>jet lag</i> : effet du décalage horaire.","elle a une infection aux yeux :: L'expression vient des yeux fatigués après une nuit en avion.","son avion a eu du retard :: Un retard se dit <i>delay</i>."),
 R("La fiche demande : <i>Are business trips a thing of the past?</i> Réponds en anglais, en 50 à 70 mots, avec une position claire, un argument pour chaque camp et deux mots du vocabulaire du voyage.",["une position claire dès la première phrase","un argument pour les appels vidéo (coût, temps)","un argument pour la rencontre en personne (confiance)","deux mots du chapitre bien employés (trip, fare, flight, jet lag…)","aucun <i>travel</i> précédé de <i>a</i>"],"<i>Not completely. Video calls are cheaper and more time-efficient: there is no fare to pay and no jet lag. However, a face-to-face meeting builds trust, and many companies still approve business travel for important clients. In my view, firms should keep fewer but longer trips, and use video calls for everyday questions.</i>")],
 fin:"Choisis une variété d'anglais et garde-la d'un bout à l'autre d'un texte. À l'examen, l'usage de référence du cours est britannique."}]},
/* ---------------------------------------------------------------- 2 */
{id:'a2',ref:'Units 3-4',t:'Passé et sport',but:"Raconter dans l'ordre, dater, dire ce qui était en cours et ce qui avait déjà eu lieu.",
n:[
{t:'Past simple ou past continuous',
 av:Q("Dans quelle phrase le repas était-il <b>déjà</b> en préparation à mon arrivée ?","When I arrived, he was cooking. :: <i>was cooking</i> : action déjà en cours à ce moment-là.","When I arrived, he cooked. :: Deux actions qui se suivent : je suis arrivé, puis il a cuisiné.","When I arrived, he had cooked. :: Le repas était déjà prêt : l'action était terminée."),
 c:`${tab(['Past simple','Past continuous'],[['prétérit ; <b>did</b> + base','<b>was / were + -ing</b>'],['action terminée, étapes d\'un récit<br><i>She picked up the ball, ran forward and scored.</i>','en cours à un moment passé<br><i>At eight o\'clock I was having breakfast.</i>'],['habitude ou actions répétées<br><i>On holiday we swam every day.</i>','arrière-plan d\'un récit<br><i>It was raining and the fans were singing.</i>'],['situation passée, fait daté<br><i>The Games took place in 1896.</i>','deux actions simultanées<br><i>While I was cooking, he was setting the table.</i>']])}<p><b>Interruption</b> : l'action longue au continu, l'action courte au simple. <i>I was watching the match when the power went off.</i></p><p><i>always</i> + continu garde sa valeur d'agacement : <i>My brother was always borrowing my bike.</i></p><p class="ex"><i>When the referee arrived, we ___ (train)</i> : l'entraînement avait commencé avant et durait encore, <b>were training</b>.</p><p class="pg">L'imparfait français ne se traduit pas toujours par le continu. « On nageait tous les jours » : actions répétées, donc <i>we swam every day</i>, pas ✗ <i>we were swimming every day</i>. Et <i>you were</i>, jamais ✗ <i>you was</i>.</p>`,
 q:[tr("Past simple ou past continuous ?",`We * (miss) the last bus and walked home.|missed|Deux actions qui se suivent : past simple.
I * (watch) the match when the power went off.|was watching|Action longue interrompue : past continuous.
At eight o'clock yesterday evening, I * (have) dinner with a client.|was having|En cours à un moment précis : past continuous.
While Tom * (cook), I was setting the table.|was cooking|Deux actions simultanées : past continuous.
She * (pick) up the ball, ran forward and scored.|picked|Étapes d'un récit : past simple.
On holiday we * (swim) every day.|swam|Actions répétées : past simple. Swim, swam, swum.
It * (rain) and the fans were singing. Then the referee blew the whistle.|was raining|Arrière-plan du récit : past continuous.
When the phone rang, I * (answer) it immediately.|answered|Réaction, action qui suit : past simple.
My brother * (always / borrow) my bike without asking.|was always borrowing|always + continu : agacement.
* (you / play) any sport at school?|did you play|Habitude passée : did + base.
I * (not / hear) you because I was listening to music.|did not hear|hear est un verbe d'état : past simple, did not + base.
The first modern Olympic Games * (take) place in 1896.|took|Fait daté : past simple. Take, took, taken.
What * (you / do) when I called you last night?|were you doing|En cours au moment de l'appel : past continuous.`),
 ju(`+Did you enjoy the match?|Did + base verbale.
-Did you enjoyed the match?|Did porte déjà le passé : Did you enjoy the match?
+I was having a shower when the doorbell rang.|Action longue interrompue par une action courte.
-I had a shower when the doorbell was ringing.|Rôles inversés : I was having a shower when the doorbell rang.
-You was late yesterday.|be au passé : you were, même au singulier.
+We went camping every summer.|Actions répétées : past simple.
-We were going camping every summer.|Actions répétées : We went camping every summer.
+They didn't have time to train.|didn't + base.
-They didn't had time to train.|Après didn't : la base, have.
+I did call you, twice!|did d'insistance, suivi de la base.
-He travelled by train when he met his wife.|Arrière-plan en cours : He was travelling by train when he met his wife.
-I was needing help yesterday.|need est un verbe d'état : I needed help yesterday.`),
 cj(['pas','pasc'])]},
{t:'Past simple ou present perfect',
 av:Q("« Je l'ai vu hier. »","I saw him yesterday. :: <i>yesterday</i> est un moment fini : past simple.","I have seen him yesterday. :: Le passé composé pousse à cette erreur. Un moment fini interdit le present perfect.","I had seen him yesterday. :: Le past perfect suppose un autre moment passé, postérieur."),
 c:`<p>Une seule question : <b>le moment est-il fini ?</b></p>${tab(['Moment fini : past simple','Jusqu\'à maintenant : present perfect'],[['<i>yesterday, last week, two days ago, in 2019, on Monday, When…?</i>','<i>since, for, so far, yet, already, ever, never, in the last six months</i>'],['<i>The firm moved to Antwerp last year.</i>','<i>Sales have doubled since then.</i>']])}<p>Une même phrase peut réunir les deux : <i>They updated the software on Monday, but it has crashed five times since then.</i></p><p class="ex"><i>I ___ (lose) my keys</i> : si je les cherche encore, <b>have lost</b>. <i>I ___ (lose) my keys yesterday, but I found them</i> : <b>lost</b>.</p><p class="pg">Le passé composé français couvre les deux temps. Ce n'est pas la forme française qui décide, c'est le moment : fini ou non.</p>`,
 q:[tr("Past simple ou present perfect ?",`The firm * (move) to Antwerp last year.|moved|last year : moment fini.
Sales * (double) since the new manager arrived.|have doubled|since : jusqu'à maintenant.
They * (update) the software on Monday.|updated|on Monday : moment fini.
The program * (crash) five times since Monday.|has crashed|since Monday : jusqu'à maintenant.
When * (you / buy) this racket?|did you buy|When demande un moment fini : did + base.
* (you / ever / play) squash?|have you ever played|Expérience, moment non précisé.
I * (see) this film two years ago.|saw|ago : moment fini. See, saw, seen.
I * (not / see) this film yet.|have not seen|yet : jusqu'à maintenant.
Our team * (win) three matches so far this season.|has won / have won|so far : jusqu'à maintenant.
We * (win) the match yesterday.|won|yesterday : moment fini.
He * (break) his leg in 2019.|broke|Date passée. Break, broke, broken.
Oh no! Somebody * (break) the window.|has broken|Résultat visible maintenant, moment non précisé.
She * (work) here from 2015 to 2020.|worked|Période finie : past simple.
How long * (you / know) your trainer?|have you known|Du passé à maintenant, verbe d'état : present perfect simple.`),
 ju(`+I saw him yesterday.|Moment fini : past simple.
-I have seen him yesterday.|yesterday est un moment fini : I saw him yesterday.
+She has been to Rome three times.|Nombre de fois jusqu'à maintenant.
-When have you arrived?|When demande un moment fini : When did you arrive?
+We signed the contract last Monday.|Moment fini.
-We have signed the contract last Monday.|last Monday est fini : We signed.
+I've just eaten, thanks.|« Je viens de manger » : have just + participe.
-I didn't see her since May.|since va jusqu'à maintenant : I haven't seen her since May.
+Have you finished yet?|yet : jusqu'à maintenant.
-I live here since two years.|« Depuis » + durée : I have lived here for two years.
+He played for Anderlecht for ten years, then he retired.|Période finie : past simple avec for.
-Did you ever be to Ireland?|Expérience jusqu'à maintenant : Have you ever been to Ireland?`)]},
{t:'Le past perfect, passé du passé',
 av:Q("<i>When we got to the cinema, the film ___. We missed the beginning.</i>","had already started :: Le début a eu lieu avant notre arrivée : past perfect.","started :: Le film aurait commencé à notre arrivée : nous n'aurions rien manqué.","has already started :: Le present perfect part du présent ; ici le repère est passé.","was starting :: Le film serait en train de commencer : le début ne serait pas manqué."),
 c:`<p>Le past perfect place une action <b>avant un autre moment passé</b>.</p>${tab(['Simple : had + participe','Continu : had been + -ing'],[['résultat, nombre, antériorité, verbes d\'état<br><i>She wasn\'t hungry because she had just eaten.</i>','durée jusqu\'à un moment passé<br><i>By the time the ambulance arrived, we had been waiting for an hour.</i>'],['après <i>It was the first time</i><br><i>It was the first time I had seen snow.</i>','trace visible à ce moment-là<br><i>His clothes were muddy because he had been playing rugby.</i>']])}<p>C'est la logique du present perfect, décalée dans le passé : <i>It's the first time I've seen…</i> devient <i>It was the first time I had seen…</i></p><p class="ex">1. Repère les deux moments : <i>was exhausted</i> et <i>run</i>. 2. Lequel est antérieur ? <i>run</i>. 3. Durée ou trace ? Oui. <i>I was exhausted because I <b>had been running</b>.</i></p><p class="pg">Le past perfect ne sert pas à dire « il y a longtemps ». Si <i>before</i> ou <i>after</i> rend l'ordre clair, le past simple suffit : <i>I (had) finished before he arrived.</i></p>`,
 q:[tr("Past perfect simple ou continuous ?",`When we got to the stadium, the match * (already / start).|had already started|Antérieur à notre arrivée. already entre had et le participe.
She wasn't hungry because she * (just / eat).|had just eaten|Antérieur, résultat : forme simple.
His clothes were muddy because he * (play) rugby.|had been playing|Trace d'une activité antérieure : forme continue.
By the time the ambulance arrived, we * (wait) for an hour.|had been waiting / had waited|Durée jusqu'à un moment passé : plutôt la forme continue.
It was the first time I * (see) snow.|had seen / had ever seen|It was the first time + past perfect.
I * (know) him for years before we became business partners.|had known|Verbe d'état : forme simple.
They couldn't get in because they * (lose) their keys.|had lost|Résultat antérieur : forme simple.
I was out of breath because I * (run).|had been running|Trace : forme continue.
When I opened my bag, I realised that I * (forget) my passport.|had forgotten|L'oubli est antérieur à la découverte.
She was nervous: she * (never / fly) before that trip.|had never flown|Expérience jusqu'à un moment passé. Fly, flew, flown.
The ground was wet because it * (rain) all night.|had been raining / had rained|Durée et trace.`),
 tr("Réunis les deux phrases : la première action a eu lieu avant la seconde.",`The match started. Then we arrived. When we arrived, the match *.|had started / had already started|Le début est antérieur à l'arrivée.
I left my wallet at home. I noticed it at the station. At the station, I noticed that I * my wallet at home.|had left|L'oubli est antérieur. Leave, left, left.
They sold all the tickets. Then I phoned. When I phoned, they * all the tickets.|had sold / had already sold|Vente antérieure à l'appel. Sell, sold, sold.
He trained for six months. Then he ran the marathon. Before he ran the marathon, he * for six months.|had trained / had been training|Durée jusqu'à un moment passé.
She never spoke in public. Then she gave that speech. Before that speech, she * in public.|had never spoken|Expérience jusqu'à un moment passé. Speak, spoke, spoken.
We drove for five hours. Then we stopped for lunch. We * for five hours when we stopped for lunch.|had been driving / had driven|Durée jusqu'à un moment passé.`),
 cj(['pspf','pspfc'])]},
{t:'used to, would, be used to, get used to',
 av:Q("<i>I'm used to getting up early.</i> Que dit cette personne ?","elle a l'habitude de se lever tôt :: <i>be used to</i> + -ing : être habitué à.","elle se levait tôt autrefois :: Ce serait <i>I used to get up early</i>.","elle s'habitue peu à peu à se lever tôt :: Ce serait <i>I'm getting used to getting up early</i>."),
 c:`${tab(['Forme','Sens','Exemple'],[['<b>used to</b> + base','habitude <b>ou état</b> passé, fini','<i>There used to be a cinema here.</i>'],['<b>would</b> + base','habitude passée, <b>jamais un état</b>','<i>Every summer we would go camping.</i>'],['<b>be used to</b> + -ing ou nom','être habitué à','<i>I\'m used to the noise.</i>'],['<b>get used to</b> + -ing ou nom','s\'habituer à','<i>She\'s getting used to working in a team.</i>']])}<p>Négation et question : <i>I <b>didn't use to</b> like football. <b>Did you use to</b> swim?</i> Pas de <b>d</b> après <i>did</i>.</p><p class="ex">« Quand j'étais petit, nous avions un chien. » <i>have</i> = posséder, un état : <i>we <b>used to</b> have a dog</i>, pas ✗ <i>we would have a dog</i>.</p><p class="pg">Dans <i>be used to</i>, <i>to</i> est une préposition : elle se construit avec un nom ou -ing. ✗ <i>I'm used to get up early.</i></p>`,
 q:[X(()=>K("<i>would</i> convient-il aussi bien que <i>used to</i> ?","les deux|used to seulement",...sh(["0 Every Sunday my grandfather ___ take us fishing. :: Habitude répétée.","0 On rainy days we ___ play cards for hours. :: Habitude répétée.","0 When we were students, we ___ meet at this café every Friday. :: Habitude répétée.","0 After training, the coach ___ buy us all a drink. :: Habitude répétée."]).slice(0,2),...sh(["1 We ___ have a dog. :: Posséder : un état.","1 There ___ be a factory here. :: Exister : un état.","1 I ___ live in Liège. :: Habiter : un état.","1 She ___ hate vegetables. :: Un sentiment : un état.","1 He ___ be very shy. :: Un trait de caractère : un état."]).slice(0,3))),
 tr("Complète la phrase avec la forme correcte.",`I * (play) chess when I was a child, but I stopped years ago. (used)|used to play|Habitude passée finie : used to + base.
There * (be) a cinema here, but it closed in 2010. (used)|used to be|État passé fini : used to + base.
I'm used to * (get) up early.|getting|be used to + -ing.
She * (not / like) football, but now she loves it. (use)|did not use to like|Après did : use to, sans d.
* (you / swim) a lot when you were young? (use)|did you use to swim|Après did : use to, sans d.
It took me months to get used to * (drive) on the left.|driving|get used to + -ing : le processus.
Every summer we * (go) camping in the Ardennes. (would)|would go|Habitude passée répétée : would + base.
He isn't used to * (work) in a team.|working|be used to + -ing.
She used to * (travel) a lot for work; now she works from home.|travel|used to + base : habitude passée.
After a few weeks, she * (get) used to her new team.|got / had got|get used to au past simple : elle s'est habituée.
Don't worry, you'll soon get used to * (speak) English at work.|speaking|get used to + -ing.`),
 cj(['ut'])]},
{t:'Les verbes irréguliers',
 av:Q("<i>He ___ on the sofa all afternoon yesterday.</i> (« Il est resté allongé »)","lay :: <i>lie, lay, lain</i> : être allongé.","laid :: C'est le prétérit de <i>lay</i>, poser quelque chose : <i>She laid the table.</i>","lied :: C'est le prétérit de <i>lie</i>, mentir."),
 c:`<p>115 verbes à connaître, mais quatre modèles seulement.</p>${tab(['Modèle','Exemple','Aussi'],[['trois formes identiques','<i>cut, cut, cut</i>','<i>put, hit, let, cost, set</i>'],['prétérit = participe','<i>buy, bought, bought</i>','<i>bring, catch, teach, think, find</i>'],['participe = base','<i>come, came, come</i>','<i>become, run</i>'],['tout différent','<i>take, took, taken</i>','<i>go, see, write, speak</i>']])}<ul><li><i>be</i> : <i>was / were, been</i>.</li><li><i>lie, lay, lain</i> (être allongé) et <i>lay, laid, laid</i> (poser).</li><li><i>read, read, read</i> : même orthographe, mais le prétérit et le participe se prononcent comme <i>red</i>.</li><li><i>get, got, got</i> en britannique ; <i>gotten</i> est américain.</li><li><i>pay, paid ; say, said ; lay, laid</i>, malgré le modèle <i>play, played</i>.</li><li>Deux formes admises : <i>learnt / learned, burnt / burned, dreamt / dreamed</i>.</li></ul><p class="pg">Le participe suit <i>have, had</i> et <i>be</i> ; le prétérit s'emploie seul. ✗ <i>I have went</i>, ✗ <i>it was wrote</i>.</p>`,
 q:[X(()=>{const v=sh(IRRV).slice(0,6),k=([b,p,pp])=>p===pp?(b===p?0:1):pp===b?2:3,n=['trois formes identiques','prétérit = participe','participe = base','tout différent'];return K("Classe ces verbes selon leur modèle.",n.join('|'),...v.map(x=>`${k(x)} <b>${x[0]}</b> (${x[3]}) :: ${x[0]}, ${x[1]}, ${x[2]} : ${n[k(x)]}.`))}),
 X(()=>{const[b,p,pp,s]=pk(IRRV);return T(`<b>${b}</b> (${s}) : écris le past simple puis le participe passé, séparés par un espace.`,p.split('/').flatMap(x=>pp.split('/').map(y=>x+' '+y)).join('|'),`<b>${b}, ${p}, ${pp}</b> : ${s}.`)}),
 X(()=>{const[b,p,pp,s]=pk(IRRV.filter(x=>x[1]!==x[2]&&x[0]!=='be')),h=rnd()<.5;return T(h?`Quel est le <b>participe passé</b> de <b>${b}</b> (${s}) ?`:`Quel est le <b>past simple</b> de <b>${b}</b> (${s}) ?`,h?pp:p,`${b}, ${p}, ${pp}.`,{err:[[h?p:pp,h?'C\'est le prétérit. Le participe suit have.':'C\'est le participe passé. Le prétérit s\'emploie seul.']]})})]},
...voc({t:'Sport : les mots voisins',x:tm(`pitch=terrain de football ou de rugby;court=terrain de tennis ou de basket;track=piste d'athlétisme;course=parcours de golf;ring=ring de boxe;rink=patinoire|Twenty-two players ran onto the football [pitch].|The two tennis players walked onto the [court].|The boxers climbed into the [ring].|We went skating at the new ice [rink].|He runs ten laps of the [track] every morning.|This golf [course] has eighteen holes.
umpire=arbitre au tennis, au cricket;referee=arbitre au football, au rugby, en boxe|The football [referee] showed the defender a red card.|The tennis player argued with the [umpire].
win=gagner un match, un prix;beat=battre un adversaire;score=marquer un but, un point|Which team will [win] the cup this year?|They always [beat] us when they play at home.|She managed to [score] two goals.
final=la finale d'une compétition;finale=le final d'un spectacle;end=la fin;ending=le dénouement d'une histoire|Our team will play in the cup [final] on Saturday.|I love films with a happy [ending].|The fireworks were the grand [finale] of the festival.|At the [end] of the day, everybody was exhausted.
interval=l'entracte au théâtre;half time=la mi-temps d'un match|We bought ice creams during the [interval] of the play.|At [half time], the score was 1-1.
play=une pièce de théâtre;game=un jeu, une partie|We saw a [play] by Shakespeare at the National Theatre.|Let's have a [game] of chess.
bat=une batte de cricket ou de baseball;stick=une crosse de hockey;rod=une canne à pêche;racket=une raquette de tennis|He hit the ball with his cricket [bat].|I broke my hockey [stick] in the last match.|She took her fishing [rod] to the lake.|You need a good [racket] to play tennis.
draw=faire match nul;equal=égaler|If the two teams [draw], there will be a second match.|Nobody has ever managed to [equal] her record.
spectators=les spectateurs sur place;viewers=les téléspectateurs|Millions of [viewers] watched the match on TV.|The [spectators] in the stadium stood up and cheered.
amateur=non payé, qui joue pour le plaisir;professional=payé pour jouer|He earns millions: he's a famous [professional] footballer.|She has never been paid: she's a talented [amateur] player.
competitors=les participants à une épreuve;opponents=les adversaires|Over 200 [competitors] took part in the race.|We beat our [opponents] 3-0.
sport=le sport en général;athletics=l'athlétisme|Running, jumping and throwing are the main events in [athletics].|Swimming is my favourite [sport].`,`<p>« Terrain », « arbitre », « gagner » : un mot français, plusieurs mots anglais. C'est le <b>sport</b> ou le <b>complément</b> qui décide.</p>`)},
{t:'loisirs',x:pv(`bring forward=avancer une date|Can we * the meeting from Friday to Wednesday?
carry on=continuer|Please *: I didn't want to interrupt you.
get round to=trouver enfin le temps de|I must * repairing my bike one day.
get up to=fabriquer, souvent des bêtises|What did the children * while we were out?
go in for=participer à, s'adonner à|I've decided to * the tennis competition next month.
go off=ne plus aimer|You can * a food if you eat it every day.
join in=participer, se joindre au groupe|Don't just watch us: come and *!
knock out=éliminer d'une compétition|If we win tonight, we'll * the champions.
look out=faire attention|*! There's a car coming!
pull out=se retirer|She had to * of the race because of a knee injury.
put off=reporter|We'll have to * the match until next week because of the snow.
put up with=supporter, tolérer|I can't * this noise any longer.
take to=se mettre à aimer|Some people * golf immediately; others never do.
take up=commencer un loisir|I'd like to * yoga to relax after work.`)},
pa(`Don't worry about the result: just * your best.|do|<b>do</b> your best : faire de son mieux
I'm afraid * heights, so I never climb ladders.|of|be afraid <b>of</b> heights : avoir le vertige
We'll take * to drive: two hours each.|turns|take <b>turns</b> : faire à tour de rôle
It's your * to throw the dice.|turn / go|it's your <b>turn</b>, your <b>go</b> : c'est ton tour
She takes great pleasure * teaching children.|in|take pleasure <b>in</b> ; get pleasure <b>from</b>
The bus was exactly * time: it left at 8.00, as planned.|on|<b>on</b> time : à l'heure ; <b>in</b> time : à temps
She concentrates * her studies during the week.|on|concentrate <b>on</b>
Tennis is very popular * young people here.|with / among|popular <b>with / among</b>
My brother is mad * football.|about|mad <b>about</b> : fou de
I'm interested * joining the club.|in|interested <b>in</b> doing
He's very fond * playing cards.|of|fond <b>of</b> doing
She has a real talent * languages.|for|have a talent <b>for</b> sth, <b>for</b> doing
Our team will compete * twelve others.|against / with|compete <b>against / with</b> sb, <b>for</b> a prize
The rain stopped us * playing.|from|stop sb <b>from</b> doing
At last we were * the winning side.|on|<b>on</b> the winning side
She spends a lot of time * (train) for the race.|training|spend time <b>doing</b>`),
wf(`ALLOW|Each student receives a small monthly *.|allowance|disallow, allowance (allocation), allowable
ASSOCIATE|She is a member of the local chess *.|association|association, associated, unassociated, disassociate
COMPETE|He hates losing: he's extremely *.|competitive|competition, competitor, competitive(ly)
ENJOY|It was a really * evening: thank you!|enjoyable|enjoyment, enjoyable
EQUIP|Ski * is expensive, so many people hire it.|equipment|equipment (indénombrable), equipped
FORTUNE|*, nobody was hurt in the accident.|Fortunately|fortunate(ly), unfortunate(ly), misfortune
INTEREST|It was the most * match of the season.|interesting|interesting(ly), uninteresting
KNOW|He has a good * of the rules.|knowledge|knowledge (indénombrable), knowledgeable
LOSE|The * of their captain was a blow to the team.|loss|lost, loss
MAINTAIN|The swimming pool is closed for *.|maintenance|maintenance
MEDAL|She's an Olympic gold *.|medallist / medalist|medallist, medallion
OPPOSE|Her * in the final was much taller than her.|opponent|opposition, opponent, opposite, opposing
PRACTICE|High heels are not very * for a walk in the mountains.|practical|practise (verbe), practical, impractical, practically
TRAIN|The team has a new *, a former champion.|trainer|trainer, retrain`))],
cas:[
{t:'Accident au tournoi interentreprises',x:`<p>Pendant le tournoi, le capitaine d'une équipe cliente s'est blessé. L'assurance, britannique, demande un rapport. Tu disposes du témoignage de l'arbitre.</p><p><i>The ambulance arrived at four o'clock. By then, the captain had already gone to the changing room. He had hurt his knee while he was running after a high ball, and I had stopped the match before anyone could help him off the pitch.</i></p>`,
 et:[O("Remets les faits dans l'ordre où ils se sont produits.",["The captain runs after a high ball.","He hurts his knee.","The referee stops the match.","The captain goes to the changing room.","The ambulance arrives."],"Le past perfect remonte avant quatre heures ; <i>while he was running</i> donne l'action en cours au moment de la blessure ; <i>before anyone could help him off the pitch</i> place l'arrêt du match avant le départ vers les vestiaires."),
 Q("Pourquoi l'arbitre écrit-il <i>had already gone</i> et non <i>went</i> ?","parce que le départ vers les vestiaires est antérieur à l'arrivée de l'ambulance :: <i>By then</i> fixe un repère passé ; ce qui précède se met au past perfect.","parce que cela s'est passé il y a longtemps :: Le past perfect n'exprime pas l'éloignement, mais l'antériorité.","parce que l'action était en cours :: Il faudrait un past continuous : <i>was going</i>."),
 T("Complète : <i>It ______ (rain) heavily when the accident happened.</i>","was raining","Arrière-plan, en cours au moment de l'accident : past continuous.",{err:[["rained","La pluie servait d'arrière-plan : forme continue."],["had been raining","Possible si la pluie s'était arrêtée ; ici elle tombait au moment de l'accident."]]}),
 T("Complète : <i>The captain was tired because the team ______ (play) for two hours.</i>","had been playing|had played","Durée jusqu'à un moment passé, avec un effet visible : past perfect continuous. La forme simple reste correcte.",{err:[["was playing","La durée (for two hours) remonte avant ce moment : past perfect."],["has been playing","Le repère est passé (was tired) : had, pas has."]]}),
 M("Un collègue a commencé le rapport. Coche les phrases <b>fautives</b>.","+The players was very shocked. :: Sujet pluriel : <i>were</i>.","-Nobody saw the hole in the pitch. :: Correct : <i>nobody</i> est déjà négatif.","+We have called the ambulance at 3.40. :: Moment fini : <i>We called</i>.","+The referee didn't stopped the clock. :: Après <i>didn't</i> : la base, <i>stop</i>.","-He was running when he fell. :: Correct : action en cours interrompue."),
 Q("Le rapport cite le responsable du match de <b>football</b>. Quel mot ?","the referee :: Football, rugby, boxe.","the umpire :: Tennis, cricket.","the opponent :: C'est l'adversaire."),
 R("Rédige le rapport : 80 à 100 mots, au passé, dans l'ordre logique, sans jugement sur les responsabilités.",["le cadre au past continuous (temps, action en cours)","les faits au past simple, dans l'ordre","au moins un past perfect pour un fait antérieur","<i>did not</i> + base s'il y a une négation","le vocabulaire juste : <i>pitch, referee, match</i>","aucun present perfect avec une heure ou une date"],"<i>The accident happened at about half past three during the final. It was raining and the pitch was wet. The two teams had been playing for almost two hours. While the captain was running after a high ball, he fell and hurt his knee. The referee stopped the match immediately and the organiser called an ambulance at 3.40. Two players helped the captain to the changing room. When the ambulance arrived at four o'clock, he had already put ice on his knee. The match did not start again.</i>")],
 fin:"Un récit solide repose sur trois plans : l'arrière-plan au past continuous, les faits au past simple, ce qui précède au past perfect."},
{t:'Une équipe qui ne tourne pas rond',x:`<p>Un client te demande d'animer une réunion pour son équipe. La fiche du cours « Units 3 and 4 : teamwork » fournit le vocabulaire et les formules de réunion.</p>`,
 et:[K("Ces expressions décrivent-elles un membre qui aide l'équipe ou qui la freine ?","aide|freine","0 He always pitches in when we're busy. :: <i>pitch in</i> : donner un coup de main.","1 She doesn't pull her weight. :: <i>pull your weight</i> : faire sa part. Ici, elle ne la fait pas.","0 They gel with everybody. :: <i>gel with</i> : bien s'entendre avec.","1 His attitude hinders the project. :: <i>hinder</i> : gêner, freiner.","0 She took one for the team. :: Se sacrifier pour le groupe.","0 He leads the way in new technology. :: <i>lead the way</i> : montrer la voie."),
 Q("L'équipe atteint ses objectifs, mais gaspille du temps et du papier. Elle est…","effective but not efficient :: <i>effective</i> : qui atteint son résultat. <i>efficient</i> : qui ne gaspille ni temps ni effort.","efficient but not effective :: C'est l'inverse : le résultat est là, l'économie de moyens non.","neither effective nor efficient :: Elle atteint pourtant son but."),
 T("La fiche contient une erreur : <i>« a teamwork »</i>. Pourquoi est-ce faux ? Écris la bonne forme (un seul mot).","teamwork","<i>teamwork</i> est indénombrable : ni <i>a</i>, ni pluriel. Comme <i>work, knowledge, equipment</i>.",{err:[["teamworks","Indénombrable : pas de pluriel non plus."],["a teamwork","C'est justement la forme fautive : supprime l'article."]]}),
 O("Remets les formules dans l'ordre d'une réunion.",["Let's get started.","Shall we begin with the first point on the agenda?","What do you think about this idea?","Can we all agree on this?","Let's summarise what we've decided."],"Ouvrir, fixer l'ordre du jour, recueillir les avis, obtenir un accord, conclure."),
 T("Une participante se souvient : <i>We ______ (have) a meeting every Monday, but we stopped last year.</i> Emploie <i>used</i>.","used to have","Habitude passée finie : <i>used to</i> + base. <i>would have</i> conviendrait aussi au sens de « tenir une réunion », mais le mot imposé est <i>used</i>.",{err:[["were used to have","<i>be used to</i> signifie « être habitué à »."],["used to having","<i>used to</i> (habitude passée) + base."]]}),
 T("Un autre répond : <i>I'm not used to ______ (work) in an open office.</i>","working","<i>be used to</i> + -ing ou nom.",{err:[["work","Ici <i>to</i> est une préposition : -ing."]]}),
 R("Raconte en anglais, en 80 mots environ, une expérience de travail en équipe : la situation, un problème, la façon dont le groupe l'a résolu.",["la situation de départ au past simple ou continuous","un fait antérieur au past perfect, ou une habitude avec <i>used to</i>","deux expressions de la fiche (<i>pull your weight, be on the same page, reach a common goal…</i>)","<i>teamwork</i> sans article ni pluriel","une phrase de conclusion"],"<i>Last year I worked on a marketing project with four other students. At first, we weren't on the same page: two people had already started writing before we had chosen a topic. One of us wasn't pulling his weight, so we appointed a leader and gave everyone a clear task. After that, we used to meet every Tuesday to check our progress. In the end, we reached our common goal and got a good mark. Good teamwork needs clear roles from the outset.</i>")],
 fin:"<i>efficient</i> et <i>effective</i> ne se remplacent pas, <i>teamwork</i> n'a ni article ni pluriel, et <i>used to</i> ne se confond pas avec <i>be used to</i>."}]},
/* ---------------------------------------------------------------- 3 */
{id:'a3',ref:'Units 5-6',t:'Futur, prépositions et sciences',but:"Annoncer un projet, un horaire ou une décision avec la bonne forme, et placer at, on, in sans traduire.",
n:[
{t:'will, shall ou be going to',
 av:Q("Il fait étouffant. Tu proposes d'ouvrir la fenêtre. Que dis-tu ?","Shall I open the window? :: Proposer, avec <i>I</i> ou <i>we</i> en question : <i>shall</i>.","Will I open the window? :: Pour une offre à la première personne, <i>will</i> est exclu.","Am I going to open the window? :: Tu demanderais une prédiction sur toi-même.","Do I open the window? :: Le present simple interroge sur une habitude."),
 c:`${tab(['will + base','be going to + base'],[['décision prise en parlant<br><i>It\'s freezing: I\'ll close the window.</i>','intention déjà décidée<br><i>I\'m going to study medicine.</i>'],['offre, requête, promesse<br><i>I\'ll carry your bag. Will you send me the file?</i>','preuve visible<br><i>Look at those clouds: it\'s going to rain.</i>'],['prédiction sans preuve présente<br><i>One day, cars will drive themselves.</i>','situation qu\'on ne contrôle pas<br><i>I\'ve made a serious mistake. I\'m going to lose my job.</i>'],['premier conditionnel<br><i>If it rains, we\'ll stay inside.</i>','']])}<p><b>Shall I… ? Shall we… ?</b> : offre ou suggestion en question.</p><p>Pour un simple fait futur, les deux formes se valent ; <i>will</i> est plus formel.</p><p class="ex">« Le téléphone sonne. » « <i>I'll answer it.</i> » : décidé à l'instant. « Pourquoi ce pot de peinture ? » « <i>I'm going to paint the kitchen.</i> » : décidé avant.</p><p class="pg"><i>Will you come to the party?</i> ressemble à une invitation. Pour demander une intention : <i>Are you going to come?</i></p>`,
 q:[tr("Complète avec <i>will</i> ou <i>be going to</i>.",`Look at those clouds! It * (rain).|is going to rain|Preuve visible : going to.
“I'm thirsty.” “Wait, I * (get) you a glass of water.”|will get|Décision prise en parlant, offre : will.
I've already decided: I * (study) law next year.|am going to study|Intention déjà décidée : going to.
Be careful! You * (drop) those glasses.|are going to drop|Preuve visible : going to.
It's freezing in here. I * (close) the window.|will close|Décision prise en parlant : will.
I promise I * (not / tell) anyone.|will not tell|Promesse : will. La contraction est won't.
She has bought some paint because she * (paint) the kitchen this weekend.|is going to paint|Le projet est décidé : going to.
If it rains, we * (stay) inside.|will stay|Premier conditionnel : will dans la principale.
“This bag is heavy.” “Give it to me: I * (carry) it.”|will carry|Offre faite sur le moment : will.
I've made a serious mistake. I * (lose) my job.|am going to lose|Situation qu'on ne contrôle pas, annoncée par les faits : going to.
* (you / send) me the file, please?|will you send|Requête : will you.`),
 qt("Choisis la forme juste.",`* we start with the first point on the agenda?|Shall :: Suggestion avec <i>we</i> en question.|Will :: Pour suggérer, <i>shall</i>.|Are :: <i>Are</i> demanderait <i>going to</i> ou -ing.
“The phone's ringing.” “* get it.”|I'll :: Décision prise à l'instant.|I'm going to :: Annoncerait une décision déjà prise avant la sonnerie.|I'm getting :: Le present continuous annonce un arrangement organisé.
We * visit my grandparents this weekend: we decided it last week.|are going to :: Décision déjà prise.|will :: <i>will</i> marquerait une décision prise maintenant.|visit to :: Forme impossible.
* I call a taxi for you?|Shall :: Offre avec <i>I</i> en question.|Will :: Pour une offre à la première personne : <i>shall</i>.|Would :: Ne sert pas à proposer ici.
Watch out! That tree * fall!|is going to :: Preuve visible.|will :: La preuve est sous tes yeux : <i>going to</i>.|shall :: Réservé aux offres et suggestions avec <i>I</i> ou <i>we</i>.
I think I * go to bed early tonight. I'm exhausted.|will :: <i>I think</i> + décision prise en parlant.|am going :: Il manquerait <i>to</i>.|shall to :: Pas de <i>to</i> après un modal.`),
 cj(['will','gt'])]},
{t:'Horaire, arrangement ou intention',
 av:Q("<i>« We're having dinner with the Smiths on Saturday. »</i> Que nous apprend la forme verbale ?","le rendez-vous est déjà organisé :: Le present continuous à valeur de futur suppose un plan : lieu, heure, personne prévenue.","le dîner est en cours :: <i>on Saturday</i> renvoie au futur.","c'est une décision prise à l'instant :: Il faudrait <i>We'll have dinner</i>…"),
 c:`<p>Le futur s'exprime aussi avec deux temps du présent.</p>${tab(['Forme','Quand','Exemple'],[['present simple','horaire, programme officiel','<i>The last train leaves at 23.40.</i>'],['present continuous','arrangement organisé : jour, heure, personne prévenue','<i>We\'re meeting the bank manager on Tuesday.</i>'],['be going to','intention, sans organisation précise','<i>We\'re going to visit the factory one day.</i>']])}<p class="ex"><i>We're visiting the factory on Monday at ten</i> : tout est réservé. <i>We're going to visit the factory one day</i> : c'est l'intention, rien n'est fixé.</p><p class="pg">Pas de present continuous pour ce qu'on ne maîtrise pas. ✗ <i>It's raining tomorrow.</i> → <i>It's going to rain tomorrow.</i></p>`,
 q:[X(()=>K("Quelle forme convient le mieux ?","present simple|present continuous|be going to",...sh(["0 The film ___ (start) at 8.30, according to the website. :: Horaire officiel : starts.","0 The last train ___ (leave) at 23.40. :: Horaire : leaves.","0 The conference ___ (end) on Friday at noon, as the programme says. :: Programme : ends."]).slice(0,2),...sh(["1 I ___ (see) the dentist on Tuesday at ten; I've made an appointment. :: Rendez-vous pris : I'm seeing.","1 We ___ (have) dinner with the Smiths on Saturday; they've invited us. :: Arrangement : we're having.","1 She ___ (fly) to Rome tomorrow; her ticket is booked. :: Arrangement : she's flying."]).slice(0,2),...sh(["2 I ___ (learn) Spanish one day. :: Intention sans organisation : I'm going to learn.","2 Look at him! He ___ (fall)! :: Preuve visible, hors de contrôle : he's going to fall.","2 I've lost the client's file. I ___ (be) in trouble. :: Situation non contrôlée : I'm going to be."]).slice(0,2))),
 tr("Mets le verbe à la forme de futur la plus naturelle : present simple, present continuous ou <i>be going to</i>.",`The museum * (close) at 6 p.m. today, so hurry up.|closes|Horaire officiel : present simple.
I * (meet) Fiona at 2.30 tomorrow: everything is arranged.|am meeting|Arrangement organisé : present continuous.
We * (visit) Japan one day, but nothing is planned yet.|are going to visit|Intention sans organisation : be going to.
Our train * (arrive) at 10.12 and the meeting starts at 11.|arrives|Horaire : present simple.
I can't come on Friday: I * (have) lunch with the bank manager.|am having|Rendez-vous pris : present continuous.
She * (not / come) tomorrow: she has just cancelled the appointment.|is not coming|Arrangement annulé : present continuous.
The sky is black. There * (be) a storm.|is going to be|Preuve visible : be going to.`)]},
{t:'Après when, as soon as, until, if : le présent',
 av:Q("« Appelle-moi quand tu arriveras. »","Call me when you arrive. :: Après <i>when</i>, l'anglais emploie le présent, même pour le futur.","Call me when you will arrive. :: Calque du futur français. Jamais de <i>will</i> dans une proposition de temps.","Call me when you arrived. :: Le past simple renverrait à une arrivée passée."),
 c:`<p>Après <b>when, as soon as, before, after, until / till, while, once</b> et <b>if</b>, l'anglais met le <b>présent</b> là où le français met un futur. <i>will</i> reste dans la principale.</p>${tab(['Conjonction','Exemple'],[['when','<i>I\'ll tell you when I know more.</i>'],['as soon as','<i>Text me as soon as the parcel arrives / has arrived.</i>'],['until','<i>We won\'t start until everyone has sat down.</i>'],['while, once','<i>Water the plants while I\'m away. Once we\'ve signed, the work can begin.</i>']])}<p>Present simple, continuous ou perfect, selon le sens. Le present perfect insiste sur l'achèvement : <i>once we've signed</i>.</p><p class="ex">« Nous commencerons dès qu'il sera là. » Principale : <i>We'll start</i>. Proposition de temps : <i>as soon as he <b>is</b> here.</i></p><p class="pg">Deux verbes au futur en français, un seul <i>will</i> en anglais : ✗ <i>If it will rain, we'll stay in.</i></p>`,
 q:[tr("Mets le verbe à la forme correcte.",`I'll call you as soon as I * (get) home.|get|as soon as + présent.
We won't start until everyone * (arrive).|arrives / has arrived|until + présent, simple ou perfect.
When you * (see) Paul tomorrow, give him this letter.|see|when + présent, même avec tomorrow.
If prices * (go) up next year, we'll buy less.|go|if + présent ; will dans la principale.
Please water the plants while I * (be) away next week.|am|while + présent.
Once we * (sign) the contract, the work can begin.|have signed / sign|once + présent, plutôt perfect : l'action doit être achevée.
Text me when your plane * (land).|lands / has landed|when + présent.
I * (tell) you the result when I know it.|will tell|Dans la principale, will est normal.
He'll phone us before he * (leave).|leaves|before + présent.
After she * (finish) her studies, she'll work abroad.|finishes / has finished|after + présent.
We'll stay inside until the rain * (stop).|stops / has stopped|until + présent.`),
 ju(`+Call me when you arrive.|when + présent.
-Call me when you will arrive.|Pas de will après when : when you arrive.
-If it will rain, we'll stay at home.|Pas de will après if : If it rains.
+We'll leave as soon as the taxi comes.|as soon as + présent, will dans la principale.
-I'll wait until you will be ready.|until + présent : until you are ready.
+Once you've finished, we can go.|once + present perfect : action achevée.
-Once you will finish, call me.|once + présent : Once you finish.
+I'll read your report before the meeting starts.|before + présent.
-She'll be happy when she'll see you.|when + présent : when she sees you.
+If you're still working at seven, I'll bring you a sandwich.|if + present continuous.`)]},
{t:'Se projeter : future continuous, future perfect',
 av:Q("<i>By June, she ___ at the bank for ten years.</i>","will have been working :: En juin, la durée atteindra dix ans : future perfect continuous.","will work :: Annoncerait une activité qui commence, sans mesurer la durée écoulée.","will be working :: Dirait seulement que l'activité est en cours, pas depuis combien de temps.","works :: Le present simple ne regarde pas vers juin."),
 c:`<p>Place-toi <b>à un moment futur</b> et demande où en est l'action.</p>${tab(['Forme','À ce moment-là, l\'action…','Exemple'],[['will be + -ing','est en cours','<i>At nine tomorrow, I\'ll be sitting my exam.</i>'],['will have + participe','est déjà terminée','<i>By Friday, I\'ll have finished the report.</i>'],['will have been + -ing','dure depuis un certain temps','<i>In June, she\'ll have been living here for ten years.</i>']])}<p>Le future continuous décrit aussi une habitude future : <i>Soon we'll all be paying with our phones.</i></p><p class="ex">« Demain à 9 h » : en cours, <i>will be + -ing</i>. « D'ici vendredi » : terminé avant, <i>will have + participe</i>. <b>by</b> est le signal le plus sûr.</p><p class="pg"><i>probably</i> se place après <i>will</i> mais avant <i>won't</i> : <i>You'll probably have left. We probably won't have left.</i></p>`,
 q:[tr("Future continuous ou future perfect ?",`At nine tomorrow, I * (sit) my exam.|will be sitting|En cours à un moment futur.
By Friday, I * (finish) the report.|will have finished|by + échéance : terminé avant.
This time tomorrow, we * (fly) over the Alps.|will be flying|En cours à un moment futur.
In June, she * (live) here for ten years.|will have been living / will have lived|Durée jusqu'à un moment futur.
By the end of the month, they * (build) the bridge.|will have built|by + échéance : terminé avant. Build, built, built.
Don't phone at eight: we * (have) dinner.|will be having|En cours à ce moment-là.
By 2030, the company * (open) fifty shops.|will have opened|Un nombre atteint avant une échéance.
At midnight, he * (drive) for twelve hours.|will have been driving|Durée jusqu'à un moment futur.
I'll recognise you easily: you * (wear) a red coat.|will be wearing|En cours au moment de la rencontre.
Come at ten: the children * (go) to bed by then.|will have gone|by then : terminé avant. Go, went, gone.`),
 ju(`+You'll probably have left by then.|probably après will.
-We won't probably have finished by six.|probably se place avant won't : We probably won't have finished.
+We probably won't have finished by six.|probably avant won't.
-By Friday, I'll finish the report completely.|Échéance avec by : I'll have finished.
+This time tomorrow, I'll be lying on the beach.|En cours à un moment futur.
-At nine tomorrow, I'll sitting my exam.|Il manque be : I'll be sitting.
+By then, they'll have been married for ten years.|Durée jusqu'à un moment futur, verbe d'état.
-By 2030, she will has retired.|Après will : have, toujours à la base.`),
 cj(['fc','fpf','fpfc'])]},
{t:'at, on, in : le temps et le lieu',
 av:Q("<i>See you ___ Monday morning!</i>","on :: Le jour l'emporte sur la partie de la journée.","in :: <i>in the morning</i>, mais <i>on Monday morning</i>.","at :: <i>at</i> introduit une heure ou un moment précis.","(rien) :: Rien devant <i>next, last, this, every</i> seulement."),
 c:`<p>Devant un trou, trois questions, dans cet ordre. 1. Un mot voisin impose-t-il sa préposition (<i>proud <b>of</b>, arrive <b>in</b></i>) ? 2. Sinon, est-ce un moment ? 3. Sinon, est-ce un lieu ?</p>${tab(['','Temps','Lieu'],[['<b>at</b>','heure, moment précis : <i>at 8, at noon, at night, at the weekend, at the age of 18</i>','point : <i>at the station, at the bus stop</i>'],['<b>on</b>','jour, date : <i>on Monday, on 3 May, on Monday morning</i>','surface : <i>on the table, on the wall</i>'],['<b>in</b>','mois, année, saison, partie du jour : <i>in July, in 2030, in winter, in the morning</i>','intérieur, ville, pays : <i>in the kitchen, in London</i>'],['<b>rien</b>','<i>next week, last year, this morning, every day</i>','']])}<ul><li><b>for</b> + durée, <b>since</b> + point de départ, <b>during</b> + période nommée : <i>during the film</i>.</li><li><i>on time</i> (à l'heure), <i>in time</i> (à temps) ; <i>at the end of</i> (à la fin de), <i>in the end</i> (finalement).</li><li><i>arrive <b>in</b></i> une ville, un pays ; <i>arrive <b>at</b></i> un lieu précis ; jamais ✗ <i>arrive to</i>.</li></ul><p class="ex"><i>We arrived ___ London ___ Monday.</i> <i>arrive</i> + ville : <b>in</b>. Un jour : <b>on</b>.</p><p class="pg"><b>of</b> relie (<i>a cup of tea</i>) ; <b>off</b> sépare (<i>get off the bus, turn off the light</i>).</p>`,
 q:[X(()=>K("Choisis la préposition de temps.","at|on|in|rien",...["0 ___ noon :: Moment précis.|0 ___ night :: Expression figée.|0 ___ the weekend :: Usage britannique.|0 ___ the age of 18 :: Moment précis.|0 ___ the end of the week :: Moment précis.","1 ___ 8 December :: Une date.|1 ___ Monday morning :: Le jour l'emporte.|1 ___ my birthday :: Un jour.","2 ___ July :: Un mois.|2 ___ 2026 :: Une année.|2 ___ winter :: Une saison.|2 ___ the afternoon :: Une partie de la journée.|2 ___ the 1990s :: Une décennie.","3 ___ next Friday :: Rien devant next.|3 ___ last year :: Rien devant last.|3 ___ this morning :: Rien devant this.|3 ___ every summer :: Rien devant every."].flatMap((g,i)=>sh(g.split('|')).slice(0,i===0||i===2?2:1)))),
 tr("Complète avec un seul mot.",`We arrived * London on Monday.|in|arrive in + ville ou pays.
They arrived * the airport two hours early.|at|arrive at + lieu précis.
I study best * night.|at|at night, mais in the morning.
The plant is * the corner of the room.|in|À l'intérieur d'une pièce : in the corner.
She fell asleep * the film.|during|Pendant une période nommée : during.
I've lived here * six years.|for|Une durée : for.
We looked everywhere for a hotel. * the end, we slept in the car.|In|in the end : finalement.
* the end of the match, everybody cheered.|At|at the end of : à la fin de.
Turn left * the traffic lights.|at|Un point sur un trajet : at.
I work * 9 to 5.|from|from… to… : point de départ et d'arrivée.
We got * the bus and walked the last kilometre.|off|off marque la séparation : descendre du bus.
There's a strange picture * the wall.|on|Une surface : on.
Hurry! If we run, we'll be just * time to catch the train.|in|in time : à temps ; on time : à l'heure.
I haven't slept well * Sunday.|since|Un point de départ : since.`),
 ju(`-Let's meet on next Friday.|Rien devant next : Let's meet next Friday.
+Let's meet next Friday.|Rien devant next, last, this, every.
-We discussed about the problem.|discuss se construit sans préposition : We discussed the problem.
+Could you explain the rule to me?|explain sth to sb.
-Could you explain me the rule?|explain sth to sb : explain the rule to me.
-In average, I sleep seven hours.|on average.
+She's proud of her son.|proud of.
-He's very good in maths.|good at.
+The rain stopped us from playing.|stop sb from + -ing.
-I'm looking forward to see you.|look forward to + -ing : to seeing you.
+I've worked here for six months.|for + durée.
-We arrived to London at noon.|arrive in London.
+The game is popular with teenagers.|popular with ou among.
-See you in Monday morning!|Le jour l'emporte : on Monday morning.`)]},
...voc({t:'Sciences : les mots voisins',x:tm(`artificial=fabriqué par l'homme;false=faux, imité|My grandfather has [false] teeth.|The stadium is lit with [artificial] light.
natural=de la nature, normal;physical=du corps, matériel|It's [natural] to feel nervous before an exam.|Regular [physical] exercise is good for your heart.
true=vrai;accurate=exact, précis|Is it [true] that you're leaving?|These scales are very [accurate]: they weigh to the nearest gram.
aim=le but;cause=ce qui provoque;reason=l'explication, le motif|The [cause] of the fire is still unknown.|The [aim] of this study is to find a cure.|What's the [reason] for your absence?
estimate=estimer, à peu près;calculate=calculer, exactement|Use the formula to [calculate] the exact area of the triangle.|Without figures, we can only [estimate] the cost.
electric=qui fonctionne à l'électricité;electronic=à circuits|He plays the [electric] guitar in a band.|Please switch off all [electronic] devices before take-off.
method=un procédé systématique;way=une manière, plus courant|That's not the right [way] to hold a hammer!|The scientists have developed a new [method] of analysis.
engine=un moteur de voiture, d'avion;motor=un petit moteur électrique;machine=un appareil|The plane had to land because its left [engine] was on fire.|The electric [motor] in my toothbrush is broken.|Put your clothes in the washing [machine].
progress=les progrès, indénombrable;development=une évolution, un fait nouveau|We've made a lot of [progress] this week.|The latest [development] in this story surprised everybody.
modern=actuel, contemporain;new=neuf, récent|My phone is broken: I need a [new] one.|Stress is part of [modern] life.
industry=un secteur d'activité;factory=une usine|He has always worked in the car [industry].|The [factory] in Ghent produces 500 cars a day.
award=un prix décerné;reward=une récompense pour un effort, une aide|She won the [award] for best actress.|The police are offering a [reward] for any information about the robbery.
take place=avoir lieu, prévu;occur=se produire, souvent sans prévenir|The exam will [take place] in room 12 on Monday.|Accidents often [occur] when drivers are tired.
invent=créer ce qui n'existait pas;discover=trouver ce qui existait déjà|Who was the first person to [discover] penicillin?|Did Bell really [invent] the telephone?
research=la recherche, indénombrable;experiment=une expérience|They carried out a scientific [experiment] on plants.|A lot of [research] has been done into this disease.`)},
{t:'sciences et technique',x:pv(`break down=tomber en panne|Old cars often * in cold weather.
carry out=réaliser une expérience, une étude|The students will * an experiment on plants.
come off=réussir, se passer comme prévu|We planned the surprise for weeks, but it didn't *.
come on=progresser|Your English will really * if you practise every day.
come up with=trouver une idée, un plan|We need to * a better plan.
cut off=couper l'alimentation|If you don't pay, they'll * the electricity.
find out=découvrir, se renseigner|Can you * what time the museum opens?
give off=dégager une odeur, de la chaleur|Some plants * a strong smell at night.
narrow down=restreindre les possibilités|We have to * the list to three candidates.
plug in=brancher|Did you * the printer? It isn't working.
put through=passer un appel, une personne au téléphone|One moment, please: I'll * your call.
turn into=se transformer en|At zero degrees, water begins to * ice.
turn off=éteindre|Please * the lights when you leave.
work out=trouver la solution|I can't * how this machine opens.`)},
pa(`* average, our students sleep seven hours a night.|On|<b>on</b> average : en moyenne
What was the cause * the accident?|of|the cause <b>of</b> sth ; the reason <b>for</b> sth
After a long discussion, we came * the conclusion that it was too expensive.|to|come <b>to</b>, reach the conclusion that
They're doing research * the causes of cancer.|into / on|do, carry out research <b>into / on</b>
He sold his car in an attempt * save money.|to|in an attempt <b>to</b> do ; make an attempt <b>at</b> sth
Could you explain this graph * me?|to|explain sth <b>to</b> sb, jamais explain me
I'm looking forward * seeing the results.|to|look forward <b>to</b> doing
The fire resulted * the closure of the factory.|in|result <b>in</b> + conséquence ; result <b>from</b> + cause
The accident resulted * a mistake: the driver had misread the sign.|from|result <b>in</b> + conséquence ; result <b>from</b> + cause
Marie Curie is known * the mother of modern physics.|as|known <b>as</b> : sous le nom de ; known <b>for</b> : connu pour
They're considering her * the job.|for|consider sb <b>for</b> sth ; consider <b>doing</b>
I wonder * it will work.|if / whether|wonder <b>if / whether</b>
Did you manage * repair the printer?|to|manage, plan, intend <b>to</b> do
We discussed the problem * our teacher.|with|discuss sth <b>with</b> sb, jamais discuss about
I find it impossible * concentrate here.|to|find it impossible <b>to</b> do`),
wf(`APPEAR|Everyone was surprised by her sudden *.|appearance|appearance, apparently
BUILD|It's the tallest * in the city.|building|builder, building
DISCOVER|The * of penicillin changed medicine.|discovery|discovery
INVENT|Thomas Edison was a famous American *.|inventor|inventor, invention
EXPLAIN|There is no scientific * for what happened.|explanation|explanation (plus de i : pas explaination)
IMPORTANT|Nobody doubts the * of this research.|importance|unimportant, importance, importantly
INTRODUCE|He wrote a short * to the book.|introduction|introduction, introductory
OBSERVE|The report is based on careful *.|observation / observations|observer, observation
POSSIBLE|It's * to finish this in one hour: we need a whole day.|impossible|impossible, possibility, possibly
PSYCHOLOGY|She's training to be a child *.|psychologist|psychologist, psychological(ly)
RESEARCH|She works as a * in a laboratory.|researcher|researcher
REVOLUTION|The internet was a * idea at the time.|revolutionary|revolutionary
SCIENCE|There is no * proof that it works.|scientific|scientist, scientific(ally), unscientific
TECHNOLOGY|The flight was delayed because of a * problem.|technical|technological(ly), technical(ly), technician, technique
WOOD|They sat at an old * table.|wooden|wooden`))],
cas:[
{t:'Le lancement du prototype',x:`<p>Un client de Louvain-la-Neuve lance un appareil de mesure. La cheffe de projet t'envoie ses notes ; tu dois préparer le message destiné aux partenaires anglophones.</p><p><i>Launch event: 14 May, Brussels Expo. Doors open 9.00. Demo 10.30 (official programme). I've arranged a meeting with the Dutch partners: 14 May, 2 p.m. We want to open an office in Dublin one day, nothing planned yet. The final tests must be finished before 10 May.</i></p>`,
 et:[T("Horaire officiel : <i>The doors ______ (open) at 9 a.m.</i>","open","Programme officiel : present simple. <i>The doors</i> est un pluriel : pas de -s.",{err:[["opens","Sujet pluriel (<i>the doors</i>) : pas de -s."],["are opening","Pour un horaire officiel : present simple."],["will open","Compréhensible, mais pour un programme, le cours demande le present simple."]]}),
 T("Rendez-vous organisé : <i>We ______ (meet) our Dutch partners at 2 p.m.</i>","are meeting","Arrangement organisé avec une autre personne : present continuous.",{err:[["meet","Ce n'est pas un horaire public, mais un rendez-vous pris : present continuous."],["will meet","L'arrangement est déjà fait : present continuous."]]}),
 Q("Le projet de bureau à Dublin : quelle phrase est fidèle aux notes ?","We're going to open an office in Dublin one day. :: Une intention, sans organisation.","We're opening an office in Dublin on Monday. :: Annonce un arrangement daté que les notes excluent.","We open an office in Dublin. :: Le present simple annoncerait un programme officiel."),
 T("Les tests : <i>By 10 May, we ______ (finish) the final tests.</i>","will have finished","<i>by</i> + échéance : terminé avant un moment futur, future perfect.",{err:[["will finish","<i>by</i> demande que l'action soit déjà terminée à cette date : will have finished."],["have finished","Le repère est futur : will have finished."]]}),
 M("Coche les phrases <b>fautives</b> du brouillon.","+I'll send you the programme when it will be ready. :: Pas de <i>will</i> après <i>when</i> : when it is ready.","-Please let me know as soon as you have booked your train. :: Correct : as soon as + present perfect.","+Will I reserve a table for lunch? :: Pour proposer : <i>Shall I</i>.","+See you in 14 May! :: Une date : <i>on 14 May</i>.","-The demonstration starts at 10.30. :: Correct : programme officiel."),
 T("Un partenaire est en retard. Tu décides sur-le-champ : <i>Don't worry, I ______ (wait) for you at the station.</i>","will wait","Décision et offre prises en parlant : will.",{err:[["am going to wait","La décision est prise à l'instant : will."],["am waiting","Le present continuous annoncerait un arrangement antérieur."]]}),
 R("Rédige le message aux partenaires : 80 à 100 mots, avec l'horaire, le rendez-vous, une offre d'aide et une formule de clôture.",["present simple pour les horaires","present continuous pour le rendez-vous de 14 h","<i>on 14 May</i>, <i>at</i> + heure","aucune forme <i>will</i> après <i>when, as soon as, if</i>","une offre avec <i>Shall I</i> ou <i>I'll</i>","<i>look forward to</i> + -ing"],"<i>Dear partners,<br>We are pleased to invite you to the launch of our new measuring device on 14 May at Brussels Expo. The doors open at 9 a.m. and the demonstration starts at 10.30. We are meeting our Dutch partners at 2 p.m., and you are welcome to join us. Shall I book a hotel room for you? If you let me know your arrival time, I'll pick you up at the station. I'll send you the full programme as soon as it is ready.<br>We look forward to seeing you in Brussels.<br>Kind regards,</i>")],
 fin:"Horaire : present simple. Rendez-vous pris : present continuous. Intention : going to. Décision sur le moment : will. Après <i>when</i> ou <i>if</i> : jamais <i>will</i>."},
{t:'Le rapport du laboratoire',x:`<p>Un laboratoire partenaire a testé la résistance d'un matériau. Son rapport, en anglais, arrive incomplet : tu dois le compléter et le corriger avant de l'envoyer au client.</p><p><i>Our team (1) ______ an experiment on 200 samples. The new machine is very (2) ______: it measures to the nearest micron. We (3) ______ the conclusion that heat is the main (4) ______ of the damage. (5) ______ average, the samples broke after 40 minutes.</i></p>`,
 et:[T("Trou 1 : « a réalisé » (phrasal verb au past simple, deux mots).","carried out","<i>carry out an experiment</i> : réaliser une expérience. Prétérit : carried.",{err:[["carry out","Le rapport est au passé : carried out."],["made","On ne <i>fait</i> pas une expérience avec <i>make</i> : do, perform ou carry out an experiment."]]}),
 Q("Trou 2 : la machine donne des mesures <b>exactes</b>.","accurate :: exact, précis.","true :: vrai, conforme à la réalité : <i>a true story</i>.","natural :: normal, de la nature."),
 T("Trou 3 : « sommes arrivés à » la conclusion (deux mots, past simple).","came to|have reached|reached","<i>come to the conclusion that</i> ou <i>reach the conclusion that</i>.",{err:[["arrived to","Calque du français. On dit <i>come to</i> ou <i>reach</i> the conclusion."],["came at","come <b>to</b> the conclusion."]]}),
 Q("Trou 4 : ce qui <b>provoque</b> les dégâts.","cause :: Ce qui provoque ; <i>the cause <b>of</b></i>.","reason :: Un motif, une explication ; <i>the reason <b>for</b></i>.","aim :: Un but."),
 T("Trou 5 : un mot.","on","<i>on average</i>, jamais <i>in average</i>.",{err:[["in","Calque de « en moyenne » : on average."]]}),
 M("Coche les phrases <b>fautives</b> de la conclusion.","+We made many researches on this material. :: <i>research</i> est indénombrable : We did a lot of research.","-The high temperature resulted in serious damage. :: Correct : result in + conséquence.","+I will explain you the results next week. :: <i>explain sth to sb</i> : explain the results to you.","+We must discuss about the next step. :: <i>discuss</i> sans préposition.","-A lot of progress has been made. :: Correct : indénombrable, verbe au singulier."),
 R("Rédige la conclusion du rapport : 60 à 80 mots. Résultat, cause, prochaine étape avec une forme de futur adaptée.",["un nombre ou une moyenne avec <i>on average</i>","<i>the cause of</i> ou <i>result from / result in</i> bien employé","<i>research</i> ou <i>progress</i> sans pluriel","une forme de futur justifiée (going to, present continuous ou will)","aucun <i>about</i> après <i>discuss</i>"],"<i>On average, the samples broke after 40 minutes. The damage resulted from the high temperature, not from a mistake in production. Our research shows that a thicker layer could solve the problem. We have already made a lot of progress, and we are going to carry out a second experiment with a new sample. We are meeting the manufacturer on Tuesday to discuss the next step, and we will send you the results as soon as they are ready.</i>")],
 fin:"<i>research, progress, equipment, information</i> : pas de pluriel. <i>discuss</i> sans <i>about</i>, <i>explain</i> avec <i>to</i>, <i>on average</i>."}]},
/* ---------------------------------------------------------------- 4 */
{id:'a4',ref:'Units 7-8',t:'Articles, quantités et médias',but:"Savoir quand se taire : l'article zéro, les noms indénombrables et la nuance entre few et a few.",
n:[
{t:'a / an, the, ou rien',
 av:Q("« La vie est courte. » / « La vie d'un journaliste est stressante. »","Life is short. / The life of a journalist is stressful. :: Sens général : pas d'article. Vie précise : <i>the</i>.","The life is short. / The life of a journalist is stressful. :: L'article français trompe : au sens général, l'anglais n'en met pas.","Life is short. / Life of a journalist is stressful. :: La seconde est précisée par <i>of a journalist</i> : il faut <i>the</i>."),
 c:`${tab(['Article','Quand','Exemple'],[['<b>a / an</b>','singulier dénombrable, non précis ou première mention','<i>I\'ve just bought a car.</i>'],['<b>the</b>','précis, déjà connu, unique','<i>The car I bought is red. The sun, the internet.</i>'],['<b>the</b>','une espèce, une invention, au singulier','<i>The bicycle changed people\'s lives.</i>'],['<b>rien</b>','pluriel ou indénombrable, au sens général','<i>Doctors often work long hours. Water boils at 100 °C.</i>']])}<p><b>a</b> ou <b>an</b> ? C'est le <b>son</b> qui décide, pas la lettre : <i>an hour, an honest answer, an MP</i>, mais <i>a university, a European country, a one-way ticket</i>.</p><p class="ex"><i>___ water in this river is clean.</i> Quelle eau ? Celle de cette rivière : <b>The</b>. <i>___ water boils at 100 °C.</i> L'eau en général : <b>rien</b>.</p><p class="pg">En français, « les médecins » peut être général ou précis. En anglais, tu dois trancher : <i>doctors</i> (tous) ou <i>the doctors</i> (ceux dont on parle).</p>`,
 q:[X(()=>K("Quel article ?","a / an|the|rien",...sh(["0 I've just bought ___ car. :: Première mention, non précis.","0 We need ___ new printer. :: Singulier non précis.","0 He gave me ___ honest answer. :: an : le h est muet."]).slice(0,2),...sh(["1 ___ sun is very strong today. :: Unique.","1 ___ car I bought last week has broken down. :: Précisée par la relative.","1 Could you close ___ door, please? :: On sait laquelle.","1 ___ bicycle changed people's lives. :: Une invention, au singulier.","1 ___ students in my class are friendly. :: Précisés : ceux de ma classe."]).slice(0,2),...sh(["2 ___ doctors often work long hours. :: Les médecins en général.","2 ___ water boils at 100 °C. :: Indénombrable, sens général.","2 I'm afraid of ___ dogs. :: Les chiens en général.","2 ___ life is short. :: La vie en général."]).slice(0,2))),
 X(()=>K("<i>a</i> ou <i>an</i> ? Prononce le mot avant de répondre.","a|an",...sh(["0 ___ university :: Son /j/, comme dans <i>you</i> : une consonne.","0 ___ European country :: Son /j/ : une consonne.","0 ___ one-way ticket :: Son /w/ : une consonne.","0 ___ uniform :: Son /j/ : une consonne.","0 ___ useful tool :: Son /j/ : une consonne."]).slice(0,3),...sh(["1 ___ hour :: h muet.","1 ___ honest man :: h muet.","1 ___ MP :: La lettre M se dit /em/ : une voyelle.","1 ___ umbrella :: Son voyelle.","1 ___ interview :: Son voyelle."]).slice(0,3))),
 ju(`+Life is short.|Sens général : pas d'article.
-The life is short.|Sens général : Life is short.
+The life of a journalist is stressful.|Vie précisée par of a journalist.
+She waited for an hour.|h muet.
-He studies at an university.|Son /j/ : a university.
-I like the music, all kinds of music.|Sens général : I like music.
+The music in this film is wonderful.|Musique précise.
-The dogs are intelligent animals.|Les chiens en général : Dogs are intelligent animals.
+The moon is very bright tonight.|Unique.
-I need new phone.|Singulier dénombrable : a new phone.
+Doctors often work long hours.|Pluriel, sens général.`)]},
{t:'Les articles dans les expressions',
 av:Q("<i>He's in hospital.</i> et <i>He's in the hospital, visiting his mother.</i>","la première parle d'un patient, la seconde d'un visiteur :: Sans article : on y est pour la fonction du lieu.","la première est fautive :: Les deux existent en anglais britannique, avec deux sens.","les deux signifient la même chose :: L'article change la raison de la présence."),
 c:`${tab(['','Avec <i>the</i>','Sans article'],[['temps','<i>in the morning, in the 1990s</i>','<i>at night, on Friday, in June, in 2030</i>'],['lieux','<i>the Alps, the Atlantic, the River Thames, the UK</i>','<i>Mount Everest, Lake Geneva, Paris, Oxford Street</i>'],['loisirs','<i>play the piano, on the radio, go to the cinema</i>','<i>play tennis, listen to music, on television</i>'],['transport','<i>on the bus</i>','<i>by bus, on foot, go home</i>'],['bâtiments','<i>go to the hospital</i> : visiter','<i>go to hospital, to prison, to school, to church</i> : patient, détenu, élève, fidèle'],['organisations, études','<i>the police, the army</i>','<i>study maths</i>']])}<p>Avec <b>a</b> : le métier (<i>She works as a nurse</i>), <i>take a taxi</i>, <i>have a cold, have a headache</i>, mais <i>have toothache, have (the) flu</i>. Une fonction unique s'en passe : <i>He became president.</i></p><p class="ex">Un instrument : <i>play <b>the</b> guitar</i>. Un sport : <i>play football</i>.</p><p class="pg">Le métier exige <i>a</i> : ✗ <i>She is engineer</i> → <i>She is <b>an</b> engineer.</i> Et l'américain dit <i>to the hospital</i> même pour le patient.</p>`,
 q:[X(()=>K("Complète l'expression.","the|rien|a",...sh(["0 play ___ piano :: Instrument de musique.","0 on ___ radio :: Mais on television, sans article.","0 go to ___ cinema","0 ___ Alps :: Chaîne de montagnes.","0 ___ River Thames :: Un fleuve.","0 in ___ 1990s :: Une décennie."].map(x=>x.includes('::')?x:x+' :: Expression figée.')).slice(0,2),...sh(["1 play ___ tennis :: Un sport.","1 at ___ night :: Mais in the morning.","1 by ___ bus :: Mais on the bus.","1 go ___ home :: Jamais to devant home avec go.","1 ___ Lake Geneva :: Un lac.","1 on ___ foot :: Expression figée.","1 study ___ maths :: Une matière."]).slice(0,3),...sh(["2 take ___ taxi :: Un taxi quelconque.","2 have ___ headache :: Mais have toothache.","2 work as ___ nurse :: Un métier."]).slice(0,1))),
 ju(`+She works as an engineer.|Métier : a / an.
-My brother is teacher.|Métier : a teacher.
+He plays the guitar in a band.|Instrument : the.
-He plays the football every Sunday.|Sport : pas d'article.
+We came by train.|by + moyen de transport, sans article.
-She goes to the school every day: she's twelve.|Élève : go to school, sans article.
+He was sent to prison for two years.|Détenu : sans article.
-I never work at the night.|at night.
+I heard it on the radio.|on the radio, mais on television.
-They climbed the Mount Everest.|Montagne seule : Mount Everest. Chaîne : the Alps.
+I've got a headache.|a headache, a cold, mais toothache.
-Let's go to home.|go home, sans préposition ni article.`),
 qt("Choisis la suite correcte.",`After the accident, the driver was taken to *. (British English)|hospital :: Patient : pas d'article en britannique.|the hospital :: Usage américain, ou visiteur en britannique.|a hospital :: Pas l'expression figée.
My uncle lives in *.|the UK :: Nom formé d'un nom commun (<i>Kingdom</i>) : <i>the</i>.|UK :: Il faut <i>the UK</i>, comme <i>the USA</i>.|an UK :: Un seul pays porte ce nom : <i>the</i>.
Every evening she listens to *.|music :: Sens général, loisir : pas d'article.|the music :: Seulement pour une musique précise.|a music :: <i>music</i> est indénombrable.
She became * of the company in 2020.|president :: Fonction unique : l'article disparaît après <i>become</i>.|a president :: Il n'y en a qu'un dans l'entreprise.|one president :: <i>one</i> compterait les présidents.`)]},
{t:'Dénombrable ou indénombrable',
 av:Q("« Les nouvelles sont bonnes. »","The news is good. :: <i>news</i> se termine par -s mais reste singulier et indénombrable.","The news are good. :: Le -s trompe : <i>news</i> est toujours suivi d'un verbe au singulier.","The new is good. :: <i>new</i> est l'adjectif « nouveau »."),
 c:`<p>Un nom <b>indénombrable</b> refuse trois choses : <i>a / an</i>, le pluriel, et un verbe au pluriel.</p><p><b>La liste à savoir</b> : <i>advice, equipment, furniture, hair, homework, information, knowledge, luggage, money, news, research, work</i>.</p><p>Pour les compter, on passe par une unité : <i>a <b>piece of</b> advice, an <b>item of</b> news, two <b>pieces of</b> luggage</i>.</p><p><b>Toujours pluriels</b> : <i>clothes, jeans, trousers, scissors, glasses</i>. <i>My new jeans <b>are</b> too long.</i></p><p class="ex">Certains noms changent de sens. <i>a glass</i> : un verre ; <i>glass</i> : le verre. <i>a hair</i> : un cheveu ; <i>hair</i> : la chevelure. <i>a paper</i> : un journal ; <i>paper</i> : le papier.</p><p class="pg">Tous ces mots sont dénombrables en français : « un conseil, des informations, des bagages, des recherches ». Ne traduis pas l'article : <i>some advice, information, luggage, research</i>.</p>`,
 q:[X(()=>K("Range ces noms.","dénombrable|indénombrable|toujours pluriel",...sh(["advice","equipment","furniture","homework","information","knowledge","luggage","money","news","research"]).slice(0,3).map(x=>`1 <b>${x}</b> :: Ni <i>a</i>, ni pluriel, verbe au singulier.`),...sh(["suggestion","suitcase","job","chair","coin","channel","fact"]).slice(0,2).map(x=>`0 <b>${x}</b> :: <i>a ${x}, two ${x}s</i>.`),...sh(["jeans","trousers","scissors","clothes","glasses (lunettes)"]).slice(0,1).map(x=>`2 <b>${x}</b> :: Verbe toujours au pluriel.`))),
 tr("Complète avec un mot, ou avec le verbe au présent.",`The news * (be) much better than we expected.|is|news : indénombrable, verbe au singulier.
My new jeans * (be) too long.|are|jeans : toujours pluriel.
The information on this website * (be) wrong.|is|information : indénombrable, verbe au singulier.
Her luggage * (weigh) 25 kilos.|weighs|luggage : indénombrable, verbe au singulier.
Let me give you a * of advice.|piece / bit / word|advice se compte avec a piece of.
The scissors * (be) in the kitchen drawer.|are|scissors : toujours pluriel.
Her hair * (be) long and dark.|is|hair, la chevelure : indénombrable.
This research * (show) that sleep improves memory.|shows|research : indénombrable, verbe au singulier.
All the equipment * (be) stolen last night.|was|equipment : indénombrable ; last night : passé.
These trousers * (not / fit) me any more.|do not fit|trousers : toujours pluriel.`),
 ju(`+Can you give me some advice?|advice : indénombrable.
-Can you give me an advice?|some advice, ou a piece of advice.
-These informations are wrong.|This information is wrong.
+I have a lot of work to do.|work : indénombrable.
-I have many works to do.|a lot of work.
+There's a hair in my soup!|a hair : un cheveu, dénombrable.
-Her hairs are blond.|La chevelure : Her hair is blond.
+We bought two pieces of furniture.|furniture se compte avec pieces of.
-We bought new furnitures.|new furniture, sans pluriel.
+The news is good.|Verbe au singulier.
-He made a lot of researches.|He did a lot of research.
+Our luggage has arrived.|Verbe au singulier.`)]},
{t:'many, much, few, little',
 av:Q("<i>I have few friends in Mons.</i> / <i>I have a few friends in Mons.</i> Qui se sent seul ?","la première personne :: <i>few</i> sans article : trop peu. <i>a few</i> : quelques-uns, idée positive.","la seconde personne :: <i>a few friends</i> : quelques amis, c'est positif.","les deux :: L'article <i>a</i> renverse le point de vue."),
 c:`${tab(['','Dénombrable, pluriel','Indénombrable, singulier'],[['beaucoup : négation, question','<b>many</b> : <i>There aren\'t many good shows.</i>','<b>much</b> : <i>He doesn\'t show much interest.</i>'],['beaucoup : affirmation','<b>a lot of, lots of</b> : <i>a lot of prizes</i>','<b>a lot of, lots of</b> : <i>a lot of money</i>'],['un peu, quelques (positif)','<b>a few</b> : <i>I\'ve got a few questions.</i>','<b>a little</b> : <i>There\'s a little milk left.</i>'],['peu, pas assez (négatif)','<b>few</b> : <i>Few people understood.</i>','<b>little</b> : <i>We have little time left.</i>']])}<p>Deux décisions : le nom est-il dénombrable ? L'idée est-elle positive ou négative ?</p><p class="ex"><i>Hurry up! We have ___ time.</i> <i>time</i> est indénombrable, et l'idée est « pas assez » : <b>little</b>.</p><p class="pg"><b>only</b> demande la forme avec <i>a</i> : <i>only a few, only a little</i>. Et <i>very</i> demande la forme sans <i>a</i> : <i>very few, very little</i>.</p>`,
 q:[X(()=>K("Choisis le quantificateur.","a few|few|a little|little",...["0 I've got ___ questions, if you have a minute. :: Quelques : idée positive, dénombrable.|0 He stayed with us for ___ days, and we had a great time. :: Quelques jours.","1 Very ___ people understood the joke: nobody laughed. :: Trop peu ; <i>very few</i>.|1 Sadly, very ___ students passed the exam. :: Trop peu.","2 There's still ___ milk left: enough for your coffee. :: Un peu, assez.|2 Could I have ___ sugar, please? :: Un peu de sucre, demande.","3 Hurry up: we have very ___ time left. :: Pas assez ; <i>very little</i>.|3 I'm afraid there's very ___ hope of finding them. :: Presque pas d'espoir."].map(g=>pk(g.split('|'))))),
 tr("Complète avec un seul mot : <i>many, much, few, little</i> ou <i>lot</i>.",`There aren't * good films on TV tonight.|many|films : dénombrable, négation.
He doesn't show * interest in politics.|much|interest : ici indénombrable, négation.
How * channels do you get?|many|channels : dénombrable.
How * luggage have you got?|much|luggage : indénombrable.
She has won a * of prizes.|lot|Affirmation : a lot of.
There were too * mistakes in the report.|many|mistakes : dénombrable.
There's too * noise in this office.|much|noise : indénombrable.
Only a * people came: five or six.|few|only a few + dénombrable.
Just a * milk in my tea, please.|little / bit|a little + indénombrable.
Be quick: there's very * time.|little|very little : presque pas.
Very * tourists come here in winter: the hotels are empty.|few|very few : presque pas, dénombrable.`),
 ju(`+How much information do we have?|information : indénombrable.
-How many informations do we have?|How much information.
+There are too many cars in the city centre.|cars : dénombrable.
-There is too much people here.|people est pluriel : too many people.
+She has a lot of experience.|Affirmation : a lot of.
-I have few money, but I can help you.|money : indénombrable ; idée positive : a little money.
+Only a few people came.|only a few.
-Only few people came.|only a few people.
+We have very little time.|very little.
-Can I have a few sugar?|sugar : indénombrable : a little sugar.`)]},
...voc({t:'Médias : les mots voisins',x:tm(`deny=nier;refuse=refuser de faire|He'll [deny] that he took the money.|I'm sure she'll [refuse] to sign the contract.
agree=être d'accord, consentir à faire;accept=accepter une offre, un fait|I [accept] your invitation with pleasure.|Did he [agree] to help you?
headline=le gros titre d'un journal;heading=le titre d'une section|The scandal was the front-page [headline] in every paper.|Give each paragraph of your report a [heading].
press=la presse écrite;media=l'ensemble des médias|Newspapers and magazines are called the [press].|Television, radio and websites are all part of the [media].
programme=une émission (britannique);program=un programme informatique|What's your favourite TV [programme]?|This computer [program] corrects spelling mistakes.
channel=une chaîne;broadcast=une émission diffusée|There's nothing on this [channel]: try BBC One.|The live [broadcast] of the match was interrupted.
bulletin=un journal à heure fixe;newsflash=un flash spécial|We interrupt this programme for a [newsflash].|The evening news [bulletin] starts at 7.30.
talk show=des entretiens avec des invités;quiz show=des questions de culture générale;game show=des jeux, des épreuves|Three actors were interviewed on last night's [talk show].|She knew the capital of Peru and won the [quiz show].
announcer=un présentateur, un speaker;commentator=un commentateur sportif|The football [commentator] shouted when Belgium scored.|The [announcer] introduced the next programme.
tabloid=un journal populaire;broadsheet=un journal de qualité|Big photos, gossip and scandals: it's a typical [tabloid].|If you want serious analysis, read a [broadsheet].
journalist=un journaliste;columnist=un chroniqueur, avec une rubrique régulière|He's a weekly [columnist]: his page appears every Friday.`,`<p><i>feature</i> : reportage, dossier de fond ; <i>article</i> : article. Et <i>program</i>, en américain, désigne aussi l'émission.</p>`)},
{t:'presse et télévision',x:pv(`bring up=aborder un sujet|Please don't * politics at dinner.
come on=commencer, pour une émission|What time does the news *?
come out=paraître, être publié|When does her new book *?
fill in=remplir un formulaire|Please * this form and sign it.
flick through=feuilleter|I'll just * a magazine while I'm waiting.
go into=entrer dans les détails de|I don't want to * the details now.
hand out=distribuer|Could you * these leaflets at the entrance?
look up=chercher dans un dictionnaire, une liste|If you don't know a word, you can * its meaning online.
make out=distinguer, comprendre avec peine|His handwriting is terrible: I can't * a single word.
make up=inventer une histoire, une excuse|Did he really * that story?
put forward=proposer|Everyone was invited to * ideas.
see through=ne pas être dupe de|Don't worry, the judge will * his lies.
stand out=se distinguer, ressortir|Use a bright colour to make the title *.
turn over=tourner la page|Please don't * the page until I tell you.`)},
pa(`Don't worry: the fire is * control now.|under|<b>under</b> control ; <b>out of</b> control ; <b>in</b> control of
Can you give me a description * the thief?|of|a description <b>of</b>
Can you tell the difference * these two papers?|between|the difference <b>between</b>
Don't take your freedom * granted.|for|take sth <b>for</b> granted : considérer comme acquis
Television has a strong influence * children.|on|have an influence <b>on</b>
I saw it * the news last night.|on|<b>on</b> the news : au journal ; <b>in</b> the news : dans l'actualité
The debate will take * tomorrow evening.|place|take <b>place</b> : avoir lieu
* my view, the story is exaggerated.|In|<b>in</b> my view : à mon avis
Watch * for fake news!|out|watch <b>out</b> for : prendre garde à
I don't believe * ghosts.|in|believe <b>in</b> sth ; believe <b>that</b>
The minister refused to comment * the story.|on|comment <b>on</b> ; make a comment <b>about</b>
I always confuse him * his brother.|with|confuse X <b>with</b> Y
I haven't heard * him since June: no letter, no call.|from|hear <b>from</b> sb : avoir des nouvelles ; hear <b>about</b> sth : entendre parler de
He was described * a genius.|as|describe sb <b>as</b>
Please inform us * any change of address.|of / about|inform sb <b>of / about</b>
There's no point * complaining.|in|there's no point <b>(in)</b> doing
We were all surprised * the result.|at / by|surprised <b>at / by</b>`),
wf(`ANNOUNCE|The president will make an important * tonight.|announcement|announcement, unannounced
BELIEF|His story is completely *: nobody trusts him.|unbelievable|disbelief, believe, believable, unbelievable, (un)believably
COMMUNICATE|Good * is essential in a team.|communication|communication, communicative, uncommunicative
CONVINCE|He gave a very * speech, and we all changed our minds.|convincing|convinced, convincing, unconvincing
DISCUSS|After a long *, they reached an agreement.|discussion|discussion
EDIT|The * of the newspaper has resigned.|editor|editor, editorial, edited
HUMOUR|It's a * story: I laughed all the way through.|humorous|humorous (sans u devant r), humourless
INFORM|Thank you for all this *: it is very useful.|information|information, informed, informative, uninformative
JOURNAL|She wants to study * at university.|journalism|journalist, journalism, journalistic
POLITICS|He became a * because he wanted to change the law.|politician|political(ly), politician
POWER|The big media groups are extremely *.|powerful|powerful(ly), powerless(ly), empower
RIDICULE|What a * idea! It makes no sense at all.|ridiculous|ridiculous(ly)
SECOND|Firstly, it's expensive; *, it's slow.|secondly / second|secondly, secondary
WRITE|She's a famous * of detective stories.|writer|writer, writing, written, unwritten`))],
cas:[{t:'Le communiqué de presse',x:`<p>Une entreprise de Charleroi crée cinquante emplois. Elle veut l'annoncer à la presse britannique et te transmet ce brouillon, traduit mot à mot du français.</p><p><i>(1) The company Meca-Sud has announced the good news: it will create fifty jobs. (2) These informations were given yesterday by the director. (3) He explained that the company needs engineers and that the training is free. (4) My sister is engineer there, and she plays the football with the director. (5) Only few candidates have applied so far.</i></p>`,
 et:[M("Coche les phrases qui contiennent <b>au moins une faute</b>.","-Phrase 1 :: Correcte : <i>news</i> est ici un complément, sans pluriel fautif.","+Phrase 2 :: <i>information</i> est indénombrable : <i>This information was given</i>.","-Phrase 3 :: Correcte : <i>engineers</i> en général, sans article ; <i>the training</i> est la formation précise que l'entreprise propose.","+Phrase 4 :: Deux fautes : <i>an engineer</i> ; <i>plays football</i>.","+Phrase 5 :: <i>Only a few candidates</i>."),
 T("Corrige la phrase 2 : <i>______ given yesterday by the director.</i> (trois mots)","this information was","<i>information</i> : indénombrable, donc <i>this</i> et un verbe au singulier.",{err:[["these information were","Indénombrable : ni <i>these</i>, ni <i>were</i>."],["these informations were","C'est la faute d'origine : pas de pluriel."]]}),
 T("Corrige la phrase 4 : <i>My sister is ______ there.</i>","an engineer","Devant un métier au singulier : a / an.",{err:[["a engineer","Son voyelle : an."],["engineer","L'article est obligatoire devant un métier."]]}),
 Q("Tu dois donner un <b>gros titre</b> au texte. On parle de…","headline :: Le titre d'un journal ou d'un communiqué.","heading :: Le titre d'une section dans un document.","feature :: Un reportage, un dossier."),
 Q("Un journaliste demande si l'entreprise va licencier à Liège. Le directeur <b>nie</b>. Que dit le texte ?","He denied that jobs would be cut in Liège. :: <i>deny</i> : nier un fait.","He refused that jobs would be cut in Liège. :: <i>refuse</i> + <i>to</i> : refuser de faire.","He agreed that jobs would be cut in Liège. :: Il dirait le contraire."),
 K("Complète le texte corrigé.","a / an|the|rien","1 ___ jobs announced yesterday are in the production department. :: Ces emplois-là : précis.","2 The company offers ___ training to all new workers. :: Indénombrable, sens général.","0 Every candidate will have ___ interview in June. :: Singulier non précis.","2 The director comes to work by ___ bike. :: by + moyen de transport.","1 The project has the support of ___ European Union. :: Institution unique."),
 R("Réécris le communiqué en 70 à 90 mots : un titre, l'annonce, une citation du directeur, les postes recherchés, l'adresse pour postuler.",["un titre court, sans verbe inutile","<i>news, information, training</i> sans pluriel","aucun article devant un pluriel de sens général","<i>a few / only a few</i> ou <i>many</i> bien choisi","au moins deux mots du chapitre (<i>announcement, headline, inform sb of…</i>)"],"<i><b>Meca-Sud creates fifty jobs in Charleroi</b><br>Meca-Sud announced yesterday that it will create fifty jobs next year. “This is good news for the region,” said the director. The company is looking for engineers and technicians, and it offers free training to all new workers. So far, only a few candidates have applied. Every candidate will have an interview in June. For more information, please visit the company's website or send an application by email.</i>")],
 fin:"Avant chaque nom, trois questions : dénombrable ? précis ou général ? expression figée ? L'article français ne répond à aucune des trois."}]},
/* ---------------------------------------------------------------- 5 */
{id:'a5',ref:'Units 9-10',t:'Conditionnels et vie en société',but:"Distinguer le probable, l'imaginaire et le regret, et choisir le temps qui convient de chaque côté du if.",
n:[
{t:'Zéro et premier conditionnel : le réel',
 av:Q("« S'il pleut demain, on annulera. »","If it rains tomorrow, we'll cancel. :: <i>if</i> + présent, <i>will</i> dans la principale.","If it will rain tomorrow, we'll cancel. :: Pas de <i>will</i> après <i>if</i>.","If it rained tomorrow, we'll cancel. :: Le prétérit rendrait l'hypothèse peu probable, et demanderait <i>would</i>."),
 c:`${tab(['Type','Forme','Exemple'],[['zéro : vérité générale','if + présent, <b>présent</b>','<i>If you heat ice, it melts.</i>'],['premier : condition probable','if + présent, <b>will</b> + base','<i>If you finish early, we\'ll go for a walk.</i>']])}<ul><li>Après <i>if</i>, tout présent convient : simple, continuous (<i>If you're still working at seven…</i>) ou perfect (<i>If you've finished…</i>).</li><li>Dans la principale, <i>will</i> cède la place à <i>may, might, can, should, have to</i> ou à un <b>impératif</b> : <i>If you need help, call me.</i></li><li><i>If you <b>should</b> see Paul…</i> : c'est possible, mais peu probable.</li></ul><p>Virgule si la condition vient en premier ; aucune si elle vient en second.</p><p class="ex"><i>If water reaches 100 °C, it ___ (boil).</i> Toujours vrai : <b>boils</b>. <i>If the water boils over, I ___ (turn off) the gas.</i> Cette fois-ci : <b>will turn off</b>.</p><p class="pg">Le français dit « si tu <b>as</b> le temps, tu viendras » : même logique, présent puis futur. L'erreur vient surtout de <i>when</i> et de <i>if</i> traduits par un futur.</p>`,
 q:[tr("Conditionnel zéro ou premier : complète.",`If you heat ice, it * (melt).|melts|Vérité générale : présent des deux côtés.
If it rains tomorrow, we * (cancel) the picnic.|will cancel|Condition probable : will + base.
If you're still working at seven, I * (bring) you something to eat.|will bring|if + present continuous, will + base.
If you * (finish) early, we'll go for a walk.|finish|Après if : présent.
If you see Paul, * (tell) him to call me.|tell|Instruction : impératif.
Plants die if they * (not / get) any water.|do not get|Vérité générale : présent des deux côtés.
If she * (not / hurry), she'll miss the bus.|does not hurry|Après if : présent, avec does not.
I * (help) you if you ask me politely.|will help|Condition probable : will + base.
If you've finished the report, you * (be) free tomorrow.|will be|if + present perfect, will + base.
If the alarm * (ring), leave the building immediately.|rings|Après if : présent, avec -s.`),
 ju(`+If it rains, we'll stay inside.|if + présent, will.
-If it will rain, we'll stay inside.|Pas de will après if.
+You'll get wet if you go out now.|Condition en second : pas de virgule.
+If you need any help, just ask.|Impératif dans la principale.
-If you'll need help, call me.|Après if : If you need help.
+If he's still asleep, don't wake him up.|if + présent, impératif.
-If she come early, we'll have dinner together.|3e personne : If she comes early.
+If it's sunny, we might go to the beach.|might remplace will : moins certain.
-We'll be late if we won't leave now.|Après if : if we don't leave now.
+If you mix blue and yellow, you get green.|Vérité générale.`)]},
{t:'Deuxième conditionnel : l\'imaginaire présent',
 av:Q("<i>If I had more time, I'd learn Chinese.</i> Que sait-on ?","je n'ai pas le temps maintenant :: Le prétérit ne parle pas du passé : il rend l'hypothèse irréelle au présent.","j'avais plus de temps autrefois :: <i>had</i> est un prétérit irréel, pas un passé.","j'apprendrai sûrement le chinois :: Il faudrait un premier conditionnel : <i>If I have time, I'll</i>…"),
 c:`<p><b>if + past simple ou continuous, would + base</b>. Le prétérit marque la <b>distance avec le réel</b>, pas le passé.</p><ul><li>Irréel ou peu probable : <i>If I won the lottery, I'd travel round the world.</i></li><li>Conseil : <i>If I <b>were</b> you, I'd apologise.</i> (<i>If I was you</i> : familier.)</li><li><b>could</b> remplace <i>would be able to</i> : <i>If we had a car, we could visit them more often.</i></li></ul>${tab(['Probable','Imaginaire'],[['<i>If I <b>pass</b>, I<b>\'ll</b> celebrate.</i> C\'est possible, j\'ai étudié.','<i>If I <b>passed</b>, I<b>\'d</b> celebrate.</i> Je n\'y crois guère.']])}<p class="ex">« Je n'ai pas de voiture, donc je ne viens pas. » Irréel présent : <i>If I <b>had</b> a car, I <b>would come</b>.</i></p><p class="pg">Jamais <i>would</i> après <i>if</i> : ✗ <i>If I would have time</i> → <i>If I had time</i>. C'est le calque de « si j'aurais ».</p>`,
 q:[tr("Deuxième conditionnel : complète.",`If I * (have) more time, I'd learn Chinese.|had|Irréel présent : prétérit après if.
If I * (be) you, I'd apologise.|were|Conseil : If I were you.
If we had a car, we * (visit) them more often. (can)|could visit|could = would be able to.
If you * (live) in Paris, would you speak French every day?|lived / were living|Irréel présent : prétérit, simple ou continu.
What * (you / do) if you won a million euros?|would you do|Question : would + sujet + base.
If she * (not / work) so much, she would see her friends.|did not work|Irréel présent : did not + base.
If I could cook, I * (invite) you for dinner.|would invite|would + base.
He * (be) happier if he changed jobs.|would be|would + base.
If they * (know) the answer, they'd tell us.|knew|Irréel présent : prétérit. Know, knew, known.`),
 tr("Transforme : dis ce qui se passerait si la situation était différente.",`I don't have a car, so I don't visit you. If I * a car, I would visit you.|had|Présent réel, prétérit irréel.
We can't go out because it's raining. If it * raining, we could go out.|was not / were not|Négation irréelle au présent.
She lives far away, so we rarely see her. If she * nearer, we'd see her more often.|lived|Présent réel, prétérit irréel.
You should see a doctor. If I * you, I'd see a doctor.|were|Conseil : If I were you.
He speaks too fast, so I don't understand him. If he spoke more slowly, I * him.|would understand / could understand / would be able to understand|would + base.
I'm not tall enough, so I can't reach it. If I were taller, I * it.|could reach / would be able to reach / would reach|could = would be able to.`),
 ju(`+If I were you, I'd say sorry.|Conseil.
-If I would have more money, I'd buy a boat.|Pas de would après if : If I had.
+What would you do if you lost your job?|would + base ; if + prétérit.
-If I had a garden, I will grow tomatoes.|Irréel : would grow.
+If we had a bigger flat, we could invite friends.|could = would be able to.
-If she didn't lived so far, we'd see her.|Après didn't : la base, live.
+He'd be healthier if he did more sport.|Condition en second.
-If I was knowing the answer, I'd tell you.|know est un verbe d'état : If I knew.`)]},
{t:'Troisième conditionnel et phrases mixtes',
 av:Q("« Si tu étais parti plus tôt, tu aurais eu le train. »","If you had left earlier, you would have caught the train. :: <i>if</i> + past perfect, <i>would have</i> + participe.","If you would have left earlier, you would have caught the train. :: Pas de <i>would</i> après <i>if</i>.","If you left earlier, you would catch the train. :: Deuxième conditionnel : parlerait du présent ou du futur."),
 c:`${tab(['Type','Forme','Exemple'],[['troisième : le passé qui n\'a pas eu lieu','if + <b>past perfect</b>, <b>would have + participe</b>','<i>If I had known, I would have come.</i>'],['mixte : passé vers présent','if + past perfect, <b>would + base</b>','<i>If I had studied law, I would be a lawyer now.</i>'],['mixte : présent vers passé','if + prétérit, <b>would have + participe</b>','<i>If I spoke Spanish, I would have understood the guide yesterday.</i>']])}<p>Traite chaque moitié séparément : <b>à quel moment</b> se situe la condition ? Et la conséquence ?</p><p><i>might, could, should have</i> nuancent : <i>If I'd revised, I might have passed.</i></p><p class="ex">« Je ne savais pas que tu étais malade, donc je ne suis pas venu. » Tout est passé : <i>If I <b>had known</b> you were ill, I <b>would have visited</b> you.</i></p><p class="pg"><i>'d</i> vaut <i>had</i> dans la condition et <i>would</i> dans la principale : <i>If I'd (had) known, I'd (would) have come.</i></p>`,
 q:[tr("Troisième conditionnel ou phrase mixte : complète.",`If you had left earlier, you * (catch) the train.|would have caught|Conséquence passée : would have + participe.
If I * (know) you were ill, I would have visited you.|had known|Condition passée : past perfect.
If I had studied law, I * (be) a lawyer now.|would be|Conséquence présente (now) : would + base.
If I spoke Spanish, I * (understand) the guide yesterday.|would have understood / could have understood|Conséquence passée (yesterday).
If she * (not / help) me, I would never have finished.|had not helped|Condition passée : had not + participe.
If I'd revised, I * (pass). (might)|might have passed|might have + participe : moins certain.
We would still be waiting if you * (not / call).|had not called|Condition passée, conséquence présente.
If they had saved more money, they * (not / be) in debt today.|would not be|Conséquence présente (today).
He wouldn't have crashed if he * (drive) more slowly.|had driven / had been driving|Condition passée. Drive, drove, driven.
If you had asked me, I * (tell) you the truth.|would have told|Conséquence passée. Tell, told, told.`),
 tr("Transforme : imagine l'inverse de ce qui s'est passé.",`She didn't take the map, so she got lost. If she * the map, she wouldn't have got lost.|had taken|Condition passée. Take, took, taken.
He is tired today because he went to bed late. If he had gone to bed earlier, he * tired today.|would not be|Conséquence présente (today).
Without your help, I would have failed. If you * me, I would have failed.|had not helped|without devient une condition négative.
I didn't see the sign because I wasn't paying attention. If I had been paying attention, I * the sign.|would have seen|Conséquence passée. See, saw, seen.
They missed the start because the bus was late. If the bus * on time, they wouldn't have missed the start.|had been|Condition passée.
I didn't call you because I had no signal. If I had had a signal, I * you.|would have called|Conséquence passée.`),
 X(()=>{const D=li(`leave|leaves|left|left|earlier|catch|caught|the train
study|studies|studied|studied|harder|pass|passed|the exam
save|saves|saved|saved|more money|buy|bought|a car
take|takes|took|taken|a taxi|arrive|arrived|on time
ask|asks|asked|asked|for help|finish|finished|the report
know|knows|knew|known|the answer|tell|told|the teacher
read|reads|read|read|the contract|notice|noticed|the mistake
speak|speaks|spoke|spoken|Dutch|get|got|the job
go|goes|went|gone|to bed earlier|feel|felt|better
book|books|booked|booked|in advance|pay|paid|less`),[b,z,p,pp,c,b2,pp2,c2]=pk(D),s=pk(['I','you','she','he','we','they']),t=pk([1,2,3,3]),g=/^(she|he)$/.test(s),a=[`${g?z:b}`,p,`had ${pp}`][t-1],r=[`will ${b2}`,`would ${b2}`,`would have ${pp2}`][t-1],n=['premier','deuxième','troisième'][t-1];
  return T(`Écris la phrase entière au <b>${n} conditionnel</b>, en commençant par <i>If</i>.<p>${en(`if / ${s} / ${b} ${c} → ${s} / ${b2} ${c2}`)}</p>`,`If ${s} ${a} ${c}, ${s} ${r} ${c2}`,`${['if + présent, will + base','if + prétérit, would + base','if + past perfect, would have + participe passé'][t-1]}. ${n[0].toUpperCase()+n.slice(1)} conditionnel : ${['condition probable','irréel du présent ou du futur','irréel du passé'][t-1]}.`,{err:[[`If ${s} would ${b} ${c}, ${s} would ${b2} ${c2}`,'Jamais would après if.'],[`If ${s} would have ${pp} ${c}, ${s} would have ${pp2} ${c2}`,'Jamais would après if : past perfect.']],h:[`${['if + présent, will + base','if + prétérit, would + base','if + past perfect, would have + participe passé'][t-1]}.`]})})]},
{t:'unless, in case, provided ; conditions sans if',
 av:Q("<i>Take an umbrella in case it rains.</i> Quand prends-tu le parapluie ?","maintenant, par précaution :: <i>in case</i> : au cas où. L'action précède l'événement possible.","seulement au moment où il pleut :: Ce serait <i>Take an umbrella if it rains</i>.","s'il ne pleut pas :: Ce serait <i>unless</i> : sauf si."),
 c:`${tab(['Mot','Sens','Exemple'],[['<b>unless</b>','sauf si, si… ne… pas','<i>I won\'t go unless you come with me.</i>'],['<b>in case</b>','au cas où','<i>Take an umbrella in case it rains.</i>'],['<b>as long as</b>','à condition que','<i>You can borrow my car as long as you drive carefully.</i>'],['<b>provided (that)</b>','pourvu que','<i>Provided the weather is good, the match will go ahead.</i>']])}<p>Après ces quatre mots, comme après <i>if</i> : présent, jamais <i>will</i>.</p><p><b>Sans <i>if</i></b>, dans un registre formel, l'auxiliaire passe devant le sujet :</p><ul><li><i><b>Should</b> you need any help, please contact reception.</i></li><li><i><b>Were</b> the company to close, 200 jobs would be lost.</i></li><li><i><b>Had</b> we known, we would have come earlier.</i></li></ul><p class="ex"><i>We'll miss the train ___ we hurry.</i> « sauf si nous nous dépêchons » : <b>unless</b>.</p><p class="pg"><i>unless</i> contient déjà la négation : ✗ <i>unless you don't come</i>. Et l'inversion négative ne se contracte pas : <i>Had I <b>not</b> met her</i>, jamais ✗ <i>Hadn't I met her</i>.</p>`,
 q:[qt("Choisis le mot de liaison.",`I won't go * you come with me.|unless :: sauf si.|in case :: au cas où : n'a pas de sens ici.|as long as :: à condition que : dirait l'inverse.
Take a torch * the lights go out.|in case :: au cas où, par précaution.|unless :: sauf si : absurde ici.|provided :: pourvu que : on ne souhaite pas la panne.
You can borrow my car * you drive carefully.|as long as :: à condition que.|unless :: sauf si : dirait l'inverse.|in case :: au cas où : ce n'est pas une précaution.
* the weather is good, the match will go ahead.|Provided that :: pourvu que.|Unless :: sauf si : dirait l'inverse.|In case :: au cas où : ce n'est pas une précaution.
We'll miss the train * we hurry.|unless :: sauf si nous nous dépêchons.|if :: Se dépêcher ne fait pas rater le train.|in case :: au cas où : pas de sens ici.
I'll give you my number * you need help.|in case :: au cas où, par précaution.|unless :: sauf si : dirait l'inverse.|as long as :: Tu n'aurais mon numéro qu'à cette condition.`),
 tr("Réécris sans <i>if</i> : un seul mot manque.",`If you need any help, please contact reception. * you need any help, please contact reception.|Should|Premier conditionnel formel : Should + sujet + base.
If we had known, we would have come earlier. * we known, we would have come earlier.|Had|Troisième conditionnel formel : Had + sujet + participe.
If the company closed, 200 jobs would be lost. * the company to close, 200 jobs would be lost.|Were|Deuxième conditionnel formel : Were + sujet + to + base.
If I had not met her, I would never have moved here. Had I * met her, I would never have moved here.|not|L'inversion négative ne se contracte pas.
If I were richer, I would buy that house. * I richer, I would buy that house.|Were|Were + sujet.
If anyone calls, please take a message. * anyone call, please take a message.|Should|Should + sujet + base : call sans -s.`),
 ju(`+Unless you leave now, you'll be late.|sauf si tu pars.
-Unless you don't leave now, you'll be late.|Double négation : Unless you leave now.
-Take some money in case you will need it.|Présent après in case : in case you need it.
+Take some money in case you need it.|Par précaution.
+Had I known, I would have told you.|Inversion : If I had known.
-Hadn't I met her, I would be alone.|Pas de contraction : Had I not met her.
+Should you have any questions, please call us.|Inversion formelle.
-You can stay as long as you will be quiet.|Présent : as long as you are quiet.
+Were I to win, I would share the money.|Inversion formelle, irréel.`)]},
...voc({t:'Relations : les mots voisins et les faux amis',x:tm(`sympathetic=compatissant (faux ami);likeable=sympathique|She was very [sympathetic] when I told her about my problems.|He's funny, relaxed and [likeable]: everyone wants to be his friend.
sensitive=sensible, susceptible (faux ami);sensible=raisonnable|Be careful what you say: he's very [sensitive].|Wear [sensible] shoes: we're going to walk all day.
relationship=une relation entre personnes;connection=un lien entre des faits, des choses|She has a very close [relationship] with her sister.|The police found no [connection] between the two crimes.
blame=la responsabilité qu'on attribue;fault=la faute de quelqu'un|It's not my [fault] if you're late.|He always puts the [blame] on others.
old=vieux, âgé;ancient=antique, très ancien|My [old] car broke down again.|They studied the pyramids of [ancient] Egypt.
crowd=une foule;audience=le public d'un spectacle|The [audience] applauded at the end of the play.|The police couldn't control the angry [crowd] in the street.
enjoy=apprécier, s'amuser (yourself);please=faire plaisir à|It's impossible to [please] everybody.|Did you [enjoy] yourself at the party?
support=soutenir;assist=aider, assister (formel)|Which football team do you [support]?
kind=gentil;polite=poli|It's [polite] to say thank you.|She's such a [kind] woman: she looks after sick animals.
company=la compagnie, ou une entreprise;group=un groupe|I really enjoy his [company]: he's so funny.|A [group] of friends went hiking together.
popular=apprécié de beaucoup;famous=célèbre|She's very [popular] with her classmates.|Tourists come to see this world-[famous] painting.
typical=caractéristique;usual=habituel;ordinary=ordinaire|He arrived late, as [usual].|It's [typical] of him to forget his keys.
close=proche, intime;near=près, dans l'espace|He's a [close] friend of mine.|Is there a bank [near] here?
unknown=inconnu;infamous=tristement célèbre|The name of the thief is still [unknown].|Al Capone was an [infamous] gangster: everybody had heard of his crimes.
nervous=anxieux;bad-tempered=irritable|I always feel [nervous] before an exam.|He's so [bad-tempered]: he shouts at everyone.`,`<p>Deux faux amis majeurs, à savoir avant tout le reste : <b>sympathetic</b> ne veut pas dire « sympathique », <b>sensible</b> ne veut pas dire « sensible ».</p>`)},
{t:'relations humaines',x:pv(`ask after=demander des nouvelles de|My grandmother never forgets to * you.
bring up=élever un enfant|It isn't easy to * a child alone.
fall for=se laisser prendre à ; tomber amoureux de|How could you * such an old trick?
fall out=se brouiller|I don't want to * with my best friend.
get on=bien s'entendre|Do you * with your colleagues?
grow up=grandir|I want to be a pilot when I *.
look down on=mépriser|You shouldn't * people because they are poor.
look up to=admirer|Young players need a champion to *.
make up=se réconcilier|They often argue, but they always * afterwards.
pass away=décéder|Nobody expected her to * so suddenly.
pick on=s'en prendre à, harceler|The older boys used to * him at school.
put down=rabaisser|He likes to * other people in public.
settle down=se ranger, mener une vie stable|One day I'd like to * and have children.
stand up for=défendre|You must * your rights.`,`<p>Un quinzième se rencontre surtout au passif : <i>be <b>taken aback</b></i>, être décontenancé.</p>`)},
pa(`Could you do me a *?|favour / favor|do sb a <b>favour</b> : rendre service ; be in <b>favour</b> of
It's easy to make * with people if you smile.|friends|make <b>friends</b> with
She fell * love with a musician.|in|be / fall <b>in</b> love with
Don't talk to him: he's * a bad mood.|in|be <b>in</b> a good / bad mood
They had an argument * money.|about / over|have an argument <b>about</b> sth <b>with</b> sb
Who will take care * the children?|of|take care <b>of</b> ; care <b>for / about</b>
The actress was * disguise, so nobody recognised her.|in|<b>in</b> disguise : déguisé
You promised! Now you must * your promise.|keep|<b>keep</b> a promise, <b>break</b> a promise
They took pity * the homeless dog.|on|take pity <b>on</b>
My parents don't approve * my decision.|of|approve <b>of</b> sth, of doing
I completely agree * you.|with|agree <b>with</b> sb, <b>on</b> sth, <b>to</b> do
The new law bans drivers * using their phones.|from|ban sb <b>from</b> doing
She convinced me * her innocence.|of|convince sb <b>of</b> sth, <b>to</b> do
I object * paying twice.|to|object <b>to</b> doing
You can always rely * her.|on / upon|rely <b>on</b>
He's now financially independent * his parents.|of / from|independent <b>of / from</b>
It * courage to tell the truth.|takes / took|it <b>takes</b> courage to do ; have the courage to do`),
wf(`ABLE|He has the * to make everyone laugh.|ability|unable, ability, inability, disabled, disability
ACHIEVE|Winning the prize was her greatest *.|achievement|achievement
ARGUE|They had a violent * about money.|argument|argument, argumentative
CARE|Be *! The floor is wet.|careful|careful(ly), careless(ly), caring, uncaring
FRIEND|Their * began at primary school.|friendship|friendship, friendly, unfriendly
HAPPY|Money doesn't always bring *.|happiness|unhappy, happiness, unhappiness, (un)happily
JEALOUS|He was full of * when his brother won.|jealousy|jealousy, jealously
KIND|Thank you for your *.|kindness|unkind, kindness, kindly
MARRY|Their * lasted forty years.|marriage|marriage, married, unmarried
NERVE|She waited * outside the office.|nervously|nervous(ly), nervousness
OBEY|The child was punished because he was *.|disobedient|disobey, (dis)obedient(ly), (dis)obedience
PERSON|She has a very strong *.|personality|personal(ly), impersonal, personality
POLITE|It's * to speak with your mouth full.|impolite|impolite, politely, politeness
RELATE|All our friends and * came to the wedding.|relatives / relations|relative(ly), relation, relationship
WILLING|He showed great * to help.|willingness|unwilling, (un)willingness, (un)willingly`))],
cas:[{t:'Négocier avec des si',x:`<p>Un client belge négocie avec un fournisseur de Manchester, qui répond ceci.</p><p><i>Dear Sir or Madam,<br>If you order 500 units, we will give you a 5% discount. If you ordered 2,000, we could even offer free delivery, but I understand that this is not realistic for you. Unfortunately, your last order came too late: had we received it a day earlier, we would have delivered by Friday. Should you need a sample, please contact my assistant. We can keep this price as long as you pay within thirty days.<br>Yours faithfully, P. Harris</i></p>`,
 et:[K("Que pense le fournisseur de chaque situation ?","possible|peu réaliste|jamais arrivé","0 ordering 500 units :: Premier conditionnel : <i>If you order…, we will…</i>","1 ordering 2,000 units :: Deuxième conditionnel : <i>If you ordered…, we could…</i>","2 receiving the order a day earlier :: Troisième conditionnel : <i>had we received…, we would have…</i>"),
 T("Réécris avec <i>if</i> : <i>had we received it a day earlier</i> → <i>if ______ a day earlier</i> (quatre mots).","we had received it","<i>Had we received</i> est l'inversion formelle de <i>If we had received</i>.",{err:[["we received it","Il manque l'antériorité : had received."],["we would have received it","Jamais <i>would</i> après <i>if</i>."]]}),
 Q("<i>We can keep this price as long as you pay within thirty days.</i> Si le client paie après quarante jours…","il perd le prix convenu :: <i>as long as</i> : à condition que.","il garde le prix pendant quarante jours :: <i>as long as</i> n'exprime pas ici une durée, mais une condition.","il obtient une remise supplémentaire :: Rien ne le dit."),
 T("Le client répond : <i>We ______ (order) 500 units if you deliver before June.</i>","will order","Condition probable : <i>if</i> + présent, <i>will</i> + base.",{err:[["would order","<i>if you deliver</i> est au présent : premier conditionnel."],["order","Offre conditionnelle pour l'avenir : will."]]}),
 M("Coche les phrases <b>fautives</b> du brouillon de réponse.","+If you will accept this price, we will sign on Monday. :: <i>If you accept</i>.","-Unless you deliver before June, we will look for another supplier. :: Correct : <i>unless</i> + présent.","+We would have paid earlier if we would have received the invoice. :: <i>if we had received</i>.","-Please send us two samples in case one is damaged. :: Correct : par précaution.","+If we had more storage space, we will order 2,000 units. :: Irréel : <i>we would order</i>."),
 Q("Le client veut conclure en rappelant qu'il est quelqu'un de <b>raisonnable</b>. Il écrit :","We are sensible people. :: <i>sensible</i> : raisonnable.","We are sensitive people. :: <i>sensitive</i> : sensible, susceptible.","We are sympathetic people. :: <i>sympathetic</i> : compatissant."),
 R("Rédige la réponse du client en 80 à 100 mots : accepte 500 unités sous condition, demande un geste sur le délai de paiement, exprime un regret sur la commande précédente.",["un premier conditionnel correct","un deuxième ou un troisième conditionnel correct","<i>unless, provided that, as long as</i> ou <i>in case</i> bien employé","aucun <i>will / would</i> après <i>if</i>","ouverture et clôture formelles, sans contraction"],"<i>Dear Mr Harris,<br>Thank you for your offer. We will order 500 units if you deliver them before 1 June. We would accept a higher price if you gave us sixty days to pay. If we had checked our stock in time, we would have sent our last order earlier, and we apologise for that. We are ready to sign on Monday, provided that the delivery date is written in the contract. Please send us two samples in case one is damaged.<br>Yours sincerely,</i>")],
 fin:"Le temps choisi après <i>if</i> dit au lecteur à quel point tu crois à ton hypothèse. En négociation, <i>if you ordered</i> et <i>if you order</i> n'envoient pas le même message."}]},
/* ---------------------------------------------------------------- 6 */
{id:'a6',ref:'Units 11-12',t:'Comparer ; la loi et le crime',but:"Comparer des éléments sans faute de forme, exprimer une conséquence, et parler d'une enquête sans accuser à tort.",
n:[
{t:'Former le comparatif et le superlatif',
 av:Q("« Ce bureau est plus grand que l'autre. »","This office is bigger than the other one. :: Une syllabe, voyelle + consonne : la consonne double, puis -er.","This office is more big than the other one. :: <i>more</i> ne s'emploie pas avec un adjectif d'une syllabe.","This office is biger than the other one. :: Il manque le doublement : <i>bigger</i>.","This office is bigger that the other one. :: <i>than</i> introduit la comparaison. <i>that</i> est un autre mot."),
 c:`<p>Compte les syllabes.</p>${tab(['Adjectif','Comparatif','Superlatif'],[['une syllabe : <i>tall</i>','<i>taller</i>','<i>the tallest</i>'],['une syllabe en -e : <i>wide</i>','<i>wider</i>','<i>the widest</i>'],['voyelle + consonne : <i>big</i>','<i>bigger</i>','<i>the biggest</i>'],['deux syllabes en -y : <i>busy</i>','<i>busier</i>','<i>the busiest</i>'],['deux syllabes ou plus : <i>modern</i>','<i>more modern</i>','<i>the most modern</i>'],['irréguliers : <i>good, bad, far</i>','<i>better, worse, farther / further</i>','<i>the best, the worst, the farthest / furthest</i>'],['quantités : <i>much / many, little</i>','<i>more, less</i>','<i>the most, the least</i>']])}<p><b>Adverbes</b> : <i>more carefully, more often</i>, mais <i>faster, harder, earlier, later, sooner, nearer</i>, et <i>badly → worse</i>. Quelques adjectifs acceptent les deux formes : <i>cleverer / more clever</i>.</p><p class="ex"><i>expensive</i> : trois syllabes, <b>more expensive</b>. <i>easy</i> : deux syllabes en -y, <b>easier</b>. <i>hot</i> : voyelle + consonne, <b>hotter</b>.</p><p class="pg">Un seul marqueur : ✗ <i>more easier</i>, ✗ <i>the most fastest</i>. Et <i>worse</i> n'a pas de rival : ✗ <i>badder, worser</i>.</p>`,
 q:[(()=>{const l=li(`tall|taller|tallest|une syllabe
cheap|cheaper|cheapest|une syllabe
wide|wider|widest|une syllabe en -e : + -r, -st
safe|safer|safest|une syllabe en -e : + -r, -st
big|bigger|biggest|voyelle + consonne : la consonne double
hot|hotter|hottest|voyelle + consonne : la consonne double
thin|thinner|thinnest|voyelle + consonne : la consonne double
busy|busier|busiest|-y devient -i
easy|easier|easiest|-y devient -i
happy|happier|happiest|-y devient -i
heavy|heavier|heaviest|-y devient -i
modern|more modern|most modern|deux syllabes, sans -y final
useful|more useful|most useful|deux syllabes, sans -y final
expensive|more expensive|most expensive|trois syllabes
dangerous|more dangerous|most dangerous|trois syllabes
good|better|best|irrégulier
bad|worse|worst|irrégulier
far|farther / further|farthest / furthest|irrégulier, deux formes
little|less|least|irrégulier
much|more|most|irrégulier
carefully|more carefully|most carefully|adverbe en -ly
often|more often|most often|adverbe ; jamais oftener dans le cours`);return X(()=>{const[b,c,s,r]=pk(l),h=rnd()<.55,v=(h?c:s).split(' / ');return T(`Écris le <b>${h?'comparatif de supériorité':'superlatif'}</b> de <b>${b}</b>.`,v.flatMap(x=>h?[x]:['the '+x,x]).join('|'),`${en(`${b}, ${c}, the ${s}`)} : ${r}.`,{err:[[h?v[0]+' than':'the '+c.split(' / ')[0],h?'Écris seulement le comparatif, sans than.':'C\'est le comparatif. Le superlatif se termine par -est ou commence par the most.'],[h?s.split(' / ')[0]:c.split(' / ')[0],h?'C\'est le superlatif.':'C\'est le comparatif.']]})})})(),
 tr("Mets le mot entre parenthèses au comparatif ou au superlatif.",`This phone is much * (cheap) than mine.|cheaper|much renforce un comparatif.
It's the * (good) film I have ever seen.|best|ever + present perfect : superlatif.
Yesterday was the * (hot) day of the year.|hottest|Un jour face à toute l'année : superlatif. Consonne doublée.
She drives * (carefully) than her brother.|more carefully|Adverbe en -ly : more.
The traffic is * (bad) today than yesterday.|worse|bad, worse, the worst.
Which is the * (busy) airport in Europe?|busiest|Superlatif : -y devient -iest.
This question is * (difficult) than the previous one.|more difficult|Trois syllabes : more.
If you'd left * (early), you'd have caught the train.|earlier|Adverbe irrégulier dans le cours : earlier.
She works * (hard) than anyone else in the office.|harder|hard, harder ; jamais more hardly.
We go out * (often) than we used to.|more often|often, more often.
That was the * (little) interesting lecture of all.|least|little, less, the least.`),
 ju(`+My brother is taller than me.|Une syllabe : taller, puis than.
-My brother is more tall than me.|Une syllabe : taller.
+This is the most modern building in the city.|Deux syllabes sans -y : the most.
-This exercise is more easier.|Un seul marqueur : easier.
+She sings worse than I do.|badly, worse.
-He is the most fast runner in the team.|the fastest runner.
+Your suitcase is much heavier than mine.|much renforce le comparatif.
-Your suitcase is very heavier than mine.|Devant un comparatif : much, pas very.
-It's best film I've ever seen.|Il manque the : It's the best film.
+Could you speak more slowly, please?|Adverbe en -ly : more.
-It's hoter than yesterday.|Consonne doublée : hotter.
-London is bigger that Paris.|than introduit la comparaison.`)]},
{t:'Comparer : deux éléments ou tout un groupe',
 av:Q("<i>No other city in the country is more expensive than London.</i> Que faut-il comprendre ?","London is the most expensive city in the country. :: Négation + comparatif = superlatif.","London is cheaper than the other cities. :: Le contraire.","Some cities are more expensive than London. :: <i>No other city</i> l'exclut."),
 c:`${tab(['Construction','Exemple'],[['comparatif + <b>than</b> : deux éléments','<i>My brother is older than me.</i>'],['<b>the</b> + superlatif : un élément et son groupe','<i>She\'s the fastest runner in the team.</i>'],['superlatif + present perfect + <b>ever</b>','<i>It\'s the best film I have ever seen.</i>'],['comparatif + <b>than anyone else</b>','<i>He works harder than anyone else in the office.</i>'],['<b>No other</b> + comparatif = superlatif','<i>No other city is more expensive than London.</i>'],['<b>much</b> + comparatif','<i>This phone is much cheaper than mine.</i>']])}<p class="ex">« Je n'ai jamais mangé de meilleure pizza. » Deux écritures : <i>I've never eaten a <b>better</b> pizza. It's <b>the best</b> pizza I've ever eaten.</i></p><p class="pg">Avec deux éléments seulement, le comparatif suffit. Le superlatif suppose un groupe : <i>in the team, of the three, I have ever seen</i>.</p>`,
 q:[X(()=>{let p,d,n;do{p=[1,2,3].map(()=>ri(20,60)*5);d=[1,2,3].map(()=>ri(3,21));n=[1,2,3].map(()=>ri(55,98))}while(new Set(p).size<3||new Set(d).size<3||new Set(n).size<3);
  const N=['Alpha','Beta','Gamma'],o=(a,s)=>[0,1,2].sort((i,j)=>s*(a[i]-a[j])),[p0,p1,p2]=o(p,1),[d0,d1,d2]=o(d,1),[n0,n1,n2]=o(n,-1),w=(t,v)=>`${v?'+':'-'}${en(t[0])} :: ${t[1]}`;
  let x;do x=[
   rnd()<.5?w([`${N[p0]} is the cheapest of the three.`,`${p[p0]} € : le prix le plus bas.`],1):w([`${N[p1]} is the cheapest of the three.`,`${N[p0]} coûte moins cher : ${p[p0]} € contre ${p[p1]} €.`],0),
   rnd()<.5?w([`No other supplier is more expensive than ${N[p2]}.`,`${p[p2]} € : le prix le plus élevé.`],1):w([`No other supplier is more expensive than ${N[p1]}.`,`${N[p2]} est plus cher : ${p[p2]} €.`],0),
   rnd()<.5?w([`${N[d0]} delivers faster than anyone else.`,`${d[d0]} jours : le délai le plus court.`],1):w([`${N[d1]} delivers faster than anyone else.`,`${N[d0]} livre plus vite : ${d[d0]} jours contre ${d[d1]}.`],0),
   rnd()<.5?w([`${N[d2]} delivers more slowly than ${N[d1]}.`,`${d[d2]} jours contre ${d[d1]}.`],1):w([`${N[d0]} delivers more slowly than ${N[d2]}.`,`C'est l'inverse : ${d[d0]} jours contre ${d[d2]}.`],0),
   rnd()<.5?w([`${N[n0]} has the best customer rating.`,`${n[n0]} % : la meilleure note.`],1):w([`${N[n1]}'s customer rating is worse than ${N[n2]}'s.`,`${n[n1]} % contre ${n[n2]} % : elle est meilleure.`],0)];while(x.every(y=>y[0]==='+')||x.every(y=>y[0]==='-'));
  return M(`Trois fournisseurs ont répondu à l'appel d'offres. Coche les phrases <b>exactes</b>.${tab(['','Alpha','Beta','Gamma'],[['price per unit',...p.map(v=>v+' €')],['delivery time',...d.map(v=>v+' days')],['customer rating',...n.map(v=>v+' %')]])}`,...x)}),
 tr("Complète la seconde phrase pour garder le même sens.",`No other student is faster than Emma. Emma is * student.|the fastest|Négation + comparatif = superlatif, avec the.
I've never read a better book. It's * book I've ever read.|the best|never + comparatif = superlatif + ever.
My car was cheaper than yours. Your car was * than mine.|more expensive|On inverse les deux termes et l'adjectif.
Nobody in the office works harder than Tom. Tom works harder than * in the office.|anyone else / anybody else / everyone else / everybody else|than anyone else : que n'importe qui d'autre.
This is the worst hotel I've ever stayed in. I've never stayed in a * hotel.|worse|never + comparatif.
Paul is older than Julie. Julie is * than Paul.|younger / less old|On inverse les deux termes.
Iron is heavier than wood. Wood is * than iron.|lighter / less heavy|On inverse les deux termes.
The first test was easier than this one. This test is * than the first one.|more difficult / harder / less easy|On inverse les deux termes.
There isn't a more dangerous road in Belgium. It's * road in Belgium.|the most dangerous|Négation + comparatif = superlatif.`),
 qt("Choisis la suite correcte.",`She's the best manager *.|I've ever worked with :: Superlatif + present perfect + <i>ever</i>.|I never worked with :: Il faut <i>ever</i> après un superlatif.|I ever work with :: Le bilan va jusqu'à maintenant : present perfect.
He earns more than * in the company.|anyone else :: N'importe qui d'autre.|everyone :: Il gagnerait plus que lui-même : il faut <i>else</i>.|someone else :: Seulement plus qu'une autre personne ; pas l'idée de « tous les autres ».
Your proposal is * better than theirs.|much :: <i>much</i> renforce un comparatif.|very :: <i>very</i> renforce un adjectif simple : <i>very good</i>.|more :: <i>better</i> porte déjà le comparatif.
Of the two offers, the second one is *.|cheaper :: Deux éléments : comparatif.|more cheap :: Une syllabe : <i>cheaper</i>.|cheap than :: Il manque -er.
It's * airport in the world.|the busiest :: Un élément face à tout le groupe.|the busier :: Le comparatif oppose deux éléments.|most busy :: Il manque <i>the</i>, et <i>busy</i> donne <i>busiest</i>.`)]},
{t:'so … that, such … that',
 av:Q("<i>It was ______ nice day that we had lunch outside.</i>","such a :: Un groupe nominal suit (<i>nice day</i>), au singulier : <i>such a</i>.","so :: <i>so</i> se place devant un adjectif ou un adverbe seul : <i>The day was so nice.</i>","so a :: Cette construction n'est pas celle du cours : <i>such a nice day</i>.","such :: Singulier dénombrable : il manque <i>a</i>."),
 c:`<p>Regarde le mot qui suit. Un <b>nom</b> au bout du groupe : <b>such</b>. Pas de nom : <b>so</b>.</p>${tab(['Forme','Exemple'],[['<b>so</b> + adjectif ou adverbe','<i>The film was so long that I fell asleep. He spoke so fast that nobody understood.</i>'],['<b>so many / so much</b> + nom','<i>There were so many people that we couldn\'t get in.</i>'],['<b>such a</b> + adjectif + nom singulier','<i>It was such a nice day that we had lunch outside.</i>'],['<b>such</b> + adjectif + pluriel ou indénombrable','<i>They are such kind people. It was such awful weather.</i>'],['<b>such a lot of</b> + nom','<i>We had such a lot of homework that we stayed in.</i>']])}<p><i>that</i> peut disparaître : <i>The film was so long I fell asleep.</i></p><p class="ex"><i>The suitcase was <b>so heavy</b> that I couldn't lift it.</i> = <i>It was <b>such a heavy suitcase</b> that I couldn't lift it.</i></p><p class="pg"><i>many, much</i> prennent <b>so</b> ; <i>a lot of</i> prend <b>such</b>. ✗ <i>so a lot of people</i>.</p>`,
 q:[X(()=>K("Quel mot manque ?","so|such|such a",...sh(["0 The film was ___ long that I fell asleep. :: Adjectif seul.","0 He spoke ___ fast that nobody understood. :: Adverbe.","0 There were ___ many people that we couldn't get in. :: Devant <i>many</i>.","0 There was ___ much noise that I couldn't work. :: Devant <i>much</i>."]).slice(0,2),...sh(["1 They are ___ kind people. :: Nom pluriel : pas de <i>a</i>.","1 It was ___ awful weather that we stayed in. :: <i>weather</i> est indénombrable.","1 She gave me ___ good advice that I followed it. :: <i>advice</i> est indénombrable."]).slice(0,2),...sh(["2 It was ___ nice day that we ate outside. :: Nom singulier dénombrable.","2 We had ___ lot of homework that we stayed in. :: <i>such a lot of</i>.","2 He's ___ good teacher that everybody passes. :: Nom singulier dénombrable."]).slice(0,2))),
 tr("Réunis les deux phrases ou reformule, sans changer le sens.",`The suitcase was very heavy. I couldn't lift it. The suitcase was * that I couldn't lift it.|so heavy|Adjectif seul : so.
The coffee was very hot. I couldn't drink it. It was * coffee that I couldn't drink it.|such hot|coffee, la boisson en général : indénombrable, donc such sans a.
It was a very boring lecture. We left. It was * lecture that we left.|such a boring|Nom singulier : such a.
She was very tired. She went to bed at eight. She was * that she went to bed at eight.|so tired|Adjectif seul : so.
He drove very fast. The police stopped him. He drove * that the police stopped him.|so fast|Adverbe : so.
The questions were very difficult. Nobody could answer. They were * questions that nobody could answer.|such difficult|Nom pluriel : such sans a.
There was a lot of traffic. We missed our flight. There was * traffic that we missed our flight.|so much / such a lot of|traffic est indénombrable : so much, ou such a lot of.
A lot of people came. We ran out of chairs. * people came that we ran out of chairs.|So many / Such a lot of|people est pluriel : so many, ou such a lot of.`),
 ju(`+It was so cold that the lake froze.|Adjectif seul : so.
-It was so cold weather that the lake froze.|Groupe nominal : such cold weather.
+They're such nice neighbours.|Nom pluriel : such sans a.
-She's so good dancer.|Groupe nominal au singulier : such a good dancer.
+There were so many mistakes that I started again.|so many + pluriel.
-There were such many mistakes that I started again.|Devant many : so.
+He's such a careful driver that I never worry.|such a + adjectif + nom singulier.
-It was such awful day.|Singulier dénombrable : such an awful day.
-We had so a lot of work that we stayed late.|such a lot of, ou so much.
+The book was so good I read it in one day.|that peut disparaître.`)]},
{t:'enough et too',
 av:Q("« Tu as eu une chance incroyable ! » Laquelle convient ?","You were very lucky! :: <i>very, really, extremely</i> : intensité positive.","You were too lucky! :: <i>too</i> exprime un excès, donc un problème.","You were enough lucky! :: <i>enough</i> se place après l'adjectif, et signifie « suffisamment ».","You were so luck! :: <i>so</i> demande un adjectif : <i>so lucky</i>."),
 c:`${tab(['Mot','Place','Exemple'],[['<b>enough</b> : assez','<b>avant</b> le nom','<i>We haven\'t got enough chairs.</i>'],['','<b>après</b> l\'adjectif ou l\'adverbe','<i>He isn\'t tall enough. She didn\'t run fast enough.</i>'],['<b>too</b> : trop','avant l\'adjectif ou l\'adverbe','<i>You\'re driving too fast.</i>'],['','<b>too many / too much</b> + nom','<i>There\'s too much sugar in this cake.</i>']])}<p>La suite est la même : <b>(for sb) to + base</b>. <i>The box was too heavy <b>for me to carry</b>. The water is warm enough <b>for the children to swim</b>.</i></p><p class="ex">Trois phrases, un seul fait : <i>The suitcase was so heavy that I couldn't lift it. It was such a heavy suitcase that I couldn't lift it. The suitcase was too heavy for me to lift.</i></p><p class="pg">Le complément ne se répète pas : ✗ <i>too heavy for me to carry it</i>. Et « assez bon », au sens de « plutôt bon », se dit <i>quite good</i>, pas <i>good enough</i>.</p>`,
 q:[tr("Complète avec <i>too</i> ou <i>enough</i> et le mot entre parenthèses.",`This coffee is * (hot) to drink. I'll wait a minute.|too hot|Excès, donc un problème : too + adjectif.
He isn't * (old) to vote: he's only sixteen.|old enough|enough se place après l'adjectif.
We haven't got * (chairs) for everyone.|enough chairs|enough se place avant le nom.
She didn't run * (fast) to win the race.|fast enough|enough se place après l'adverbe.
There's * (sugar) in this cake: I can't eat it.|too much sugar|sugar est indénombrable : too much.
The box was * (heavy) for me to carry.|too heavy|Excès : too + adjectif + for sb + to.
There are * (cars) in the city centre: we never move.|too many cars|Nom pluriel : too many.
Is the water * (warm) for the children to swim?|warm enough|Suffisamment : après l'adjectif.
You're driving * (fast)! Slow down.|too fast|Excès : too + adverbe.
Do we have * (money) for a taxi, or should we walk?|enough money|enough se place avant le nom.`),
 tr("Reformule sans changer le sens.",`The soup is so hot that I can't eat it. The soup is * for me to eat.|too hot|so … that + impossibilité = too … to.
He's too young to drive. He isn't * to drive.|old enough|too young = not old enough.
She was so shy that she couldn't speak in public. She was too shy * in public.|to speak|too + adjectif + to + base.
The box is too big to go through the door. The box isn't * to go through the door.|small enough|too big = not small enough.
I'm not strong enough to lift this. I'm too * to lift this.|weak|not strong enough = too weak.
The shelf was so high that I couldn't reach it. The shelf was too high for me *.|to reach|Pas de it : le complément est déjà le sujet.
We don't have enough time to finish. We have too * time to finish.|little|time est indénombrable : too little.
There aren't enough seats. There are too * seats.|few|Nom pluriel : too few.`),
 ju(`+She isn't old enough to drive.|Après l'adjectif.
-She isn't enough old to drive.|old enough.
+We've got enough money.|Avant le nom.
-The box was too heavy for me to carry it.|Le complément ne se répète pas : for me to carry.
+The box was too heavy for me to carry.|too + adjectif + for sb + to.
-There's too much people in this lift.|people est pluriel : too many people.
+The film was quite good.|« Assez bon » au sens de « plutôt » : quite.
-This tea is too hot for drink.|too hot to drink.
+You were extremely lucky.|Intensité positive.
-I've got enough of time.|enough time, sans of.`)]},
...voc({t:'La loi et le crime : les mots voisins',x:tm(`proof=la preuve qui établit le fait;evidence=des éléments de preuve, indénombrable|Keep the receipt as [proof] of purchase.|The police found a new piece of [evidence] at the scene.
suspect=soupçonner;arrest=arrêter;charge=inculper (with)|The police [suspect] that he is lying.|They will probably [charge] him with theft.|Two officers went to his house to [arrest] him.
rule=une règle;law=une loi;justice=la justice;right=un droit individuel|Parliament passed a new [law] last month.|You have the [right] to remain silent.|The first [rule] of this game is simple: no talking.|The victim's family demanded [justice].
vandal=celui qui dégrade des biens;hooligan=un voyou violent|A [vandal] sprayed paint on the bus shelter.|A football [hooligan] attacked two fans after the match.
judge=le juge;jury=les jurés, ensemble|The twelve members of the [jury] couldn't agree.|The [judge] sentenced him to five years in prison.
sentence=condamner à une peine (to);imprison=emprisonner|The judge is going to [sentence] him to ten years.|The new government wants to [imprison] its opponents.
suspect=une personne soupçonnée, avant l'inculpation;accused=l'accusé, au procès|The police are still looking for a [suspect].|At the trial, the [accused] denied everything.
prosecute=poursuivre en justice;persecute=persécuter|The shop will [prosecute] anyone who steals.|The regime began to [persecute] religious minorities.
innocent=innocent;guilty=coupable (of)|She was released because she was [innocent].|He was found [guilty] of murder and sent to prison.
decision=une décision;verdict=la réponse du jury au procès|The jury has finally reached a [verdict]: not guilty.|We have to make a [decision] about our holidays.
capital punishment=la peine de mort;corporal punishment=les châtiments corporels|Hitting pupils is a form of [corporal punishment].|Many countries no longer execute murderers: they have abolished [capital punishment].
witness=un témoin, qui raconte ce qu'il a vu;bystander=un passant, simple spectateur|The [witness] told the court what she had seen.|An innocent [bystander] was hurt during the robbery.
commit=commettre un crime;break=enfreindre une loi, une règle|Why did he [commit] such a terrible crime?|If you [break] the law, you will be punished.
robber=un voleur qui menace ou agresse;burglar=un cambrioleur;thief=un voleur, terme général|The bank [robber] threatened the cashier with a gun.|The [burglar] got into the house through a window.|A [thief] took my phone from my bag, and I didn't notice.`,`<p>Le français emploie « voleur », « preuve » et « suspect » largement. L'anglais juridique distingue <b>l'étape</b> (enquête ou procès) et <b>la manière</b> (menace, effraction, discrétion). <i>lawyer</i> : avocat, terme général ; <i>solicitor</i> : avocat-conseil au Royaume-Uni.</p>`)},
{t:'police et justice',x:pv(`back down=céder, renoncer à une exigence|The union refused to *, and the strike continued.
break out=s'évader|Three prisoners tried to * of jail last night.
bring in=introduire une loi, un système|The government wants to * a new law on online fraud.
chase after=courir après|A policeman had to * the thief for two streets.
come forward=se présenter pour aider ou témoigner|The police are asking witnesses to *.
get away with=s'en tirer sans punition|He cheated in the exam and thought he would * it.
go off=exploser|The bomb could * at any moment.
hand in=remettre à une autorité|Please * any lost objects at the police station.
hold up=braquer|Two masked men tried to * the bank.
let off=ne pas punir|The judge may * first offenders with a warning.
look into=enquêter sur|Detectives have promised to * the matter.
make off=s'enfuir|The thieves managed to * with the jewels.
take down=noter ce qui est dit|The officer began to * my statement.
take in=tromper, berner|His charm may * a lot of people, but not me.`)},
pa(`The match was cancelled on * of the rain.|account|on <b>account</b> of : en raison de
The judge will take his age * account.|into|take sth <b>into</b> account
Don't let them take * of your kindness.|advantage|take <b>advantage</b> of sth ; have an advantage <b>over</b> sb
Who is * blame for the accident?|to|be <b>to</b> blame <b>for</b> ; put the blame <b>on</b> sb
Heavy rain can * a lot of damage to crops.|do / cause|<b>do / cause</b> damage <b>to</b>
She's always finding fault * my work.|with|find fault <b>with</b> ; be <b>at</b> fault
I have no intention * apologising.|of|have no intention <b>of</b> doing
Sorry, I took your coat * mistake.|by|<b>by</b> mistake : par erreur
People often mistake her * her sister.|for|mistake A <b>for</b> B
It wasn't an accident: you did it * purpose!|on|<b>on</b> purpose : exprès ; the purpose <b>of</b> sth
He saved money in * to buy a car.|order|in <b>order</b> to do
You must ask * permission before you leave.|for|ask <b>for</b> permission ; give sb permission <b>to</b> do
We need to find a solution * this problem.|to|a solution <b>to</b>
The reason * the delay is unknown.|for|the reason <b>for</b> sth, <b>why</b> + phrase
They accused him * stealing the money.|of|accuse sb <b>of</b> doing
She was arrested * shoplifting.|for|arrest sb <b>for</b> doing
He was charged * murder.|with|charge sb <b>with</b> sth
I'll never forgive him * lying to me.|for|forgive sb <b>for</b> doing
I only caught a glimpse * the thief.|of|catch a glimpse <b>of</b>
The boy was made * pay for the damage.|to|make sb do, mais be made <b>to</b> do
They threatened * call the police.|to|threaten <b>to</b> do ; threaten sb <b>with</b> sth`),
wf(`ACCUSE|He denied the * that he had stolen the car.|accusation|accused, accusation
ADDICT|Some video games are highly *.|addictive|addicted, addictive, addiction
CONVICT|He already had a * for fraud.|conviction|convicted, conviction
CRIME|The police arrested a dangerous *.|criminal|criminal
EVIDENT|There was no * against her, so she was released.|evidence|evidence (indénombrable), evidently
FORGE|The experts say this painting is a *.|forgery|forgery, forger
HONEST|It's * to keep money that isn't yours.|dishonest|dishonest, (dis)honesty, (dis)honestly
INVESTIGATE|The police have opened an *.|investigation|investigative, investigation, investigator
LAW|Her * advised her to say nothing.|lawyer / lawyers|lawyer, (un)lawful
MURDER|The * was sentenced to life imprisonment.|murderer|murderer
OFFENCE|He apologised for his * remarks.|offensive|offensive, offend, offender
PRISON|He was sentenced to ten years' *.|imprisonment|prisoner, imprison(ed), imprisonment
PROVE|We know he did it, but we have no *.|proof|proof, (un)proven, disprove
ROB|Three men carried out the bank *.|robbery|robbery, robber
THEFT|The * escaped through the window.|thief / thieves|thief (pluriel : thieves)
SECURE|His loud jokes hide a deep *.|insecurity|insecure, (in)security`))],
cas:[{t:'Les notes de frais de la filiale irlandaise',x:`<p>La filiale irlandaise d'un client soupçonne une fraude. Le contrôleur interne t'envoie ses chiffres. Tu dois rédiger une note en anglais sans accuser personne à tort.</p>${tab(['','Employee A','Employee B','Employee C'],[['trips this year','6','6','4'],['hotel, average per night','€110','€240','€95'],['missing receipts','0','9','1']])}<p><i>“One hotel bill looks strange: the date is wrong and the logo is not the same as on the hotel's website.”</i></p>`,
 et:[M("Coche les phrases <b>exactes et correctes</b>.","+B's hotels were the most expensive of the three. :: 240 € par nuit, le maximum.","+A travelled more often than C. :: Six voyages contre quatre.","-C's hotels were cheaper that A's. :: Le fait est exact, mais il faut <i>than</i>.","-B is the employee who lost the more receipts. :: Un élément face au groupe : superlatif, <i>the most receipts</i>.","+No other employee lost more receipts than B. :: Neuf reçus : négation + comparatif = superlatif."),
 T("Complète : <i>B's bills were ______ high that the accounting department asked questions.</i>","so","Adjectif seul (<i>high</i>) : <i>so … that</i>.",{err:[["such","Il n'y a pas de nom après <i>high</i> : so."],["too","<i>too</i> se construit avec <i>to</i> + base ; ici la suite est <i>that</i>."]]}),
 T("Reformule : <i>There were ______ missing receipts that the accounting department asked questions.</i> (deux mots)","so many","Nom pluriel : <i>so many … that</i>.",{err:[["such many","Devant <i>many</i> : so."],["so much","<i>receipts</i> est dénombrable : so many."]]}),
 K("À quelle étape appartient chaque expression ?","enquête|procès","0 to look into a case :: Enquêter.","0 to collect evidence :: Rassembler des éléments de preuve.","0 the suspect :: Personne soupçonnée, avant l'inculpation.","1 the accused :: L'accusé, au procès.","1 the jury :: Les jurés.","1 to reach a verdict :: Rendre un verdict."),
 Q("Que peut écrire l'entreprise sans accuser à tort ?","There is some evidence of fraud, but we have no proof yet. :: Des indices, pas de preuve établie : exact et prudent.","B is guilty of fraud. :: <i>guilty</i> affirme une culpabilité que seul un tribunal prononce.","B was charged with fraud. :: <i>charge</i> : inculper. Aucune autorité ne l'a fait.","B committed a robbery. :: <i>robbery</i> : vol avec violence ou menace. Rien de tel ici."),
 M("Relis le brouillon d'un collègue. Coche les phrases <b>fautives</b>.","+An evidence was found in the file. :: Indénombrable : <i>some evidence</i>, <i>a piece of evidence</i>.","+We are not enough sure to call the police. :: <i>sure enough</i> : après l'adjectif.","-The bill is not clear enough to read. :: Correct.","+If it is true, B has committed the law. :: <i>break the law</i>, mais <i>commit a crime</i>.","-It was such a serious problem that we called a lawyer. :: Correct : <i>such a</i> + adjectif + nom."),
 R("Rédige la note à la direction : 80 à 100 mots. Les faits chiffrés, la comparaison entre les trois employés, le niveau de certitude, la mesure proposée.",["au moins un comparatif et un superlatif, exacts d'après le tableau","une phrase avec <i>so … that</i> ou <i>such … that</i>","<i>evidence</i> sans article ni pluriel","aucun mot qui affirme la culpabilité (<i>guilty, thief, crime</i>)","une proposition concrète (<i>look into, ask for, interview</i>)"],"<i>During our check of travel expenses, we compared three employees. A and B travelled more often than C, but B's hotels were the most expensive: €240 per night on average. B also has nine missing receipts, far more than the others. One hotel bill looked so unusual that we contacted the hotel. At this stage, there is some evidence of a problem, but there is no proof of fraud. We suggest that a lawyer look into the matter, and that B be given enough time to explain these expenses before any decision is made.</i>")],
 fin:"<i>evidence</i> n'est pas <i>proof</i>, <i>suspect</i> n'est pas <i>accused</i>. En anglais des affaires, choisir le mauvais mot peut suffire à diffamer."}]},
/* ---------------------------------------------------------------- 7 */
{id:'a7',ref:'Units 13-14',t:'Modaux et santé',but:"Choisir le modal d'après la fonction : capacité, permission, obligation, reproche ou déduction.",
n:[
{t:'Capacité et permission',
 av:Q("« Je pourrai t'aider la semaine prochaine. »","I will be able to help you next week. :: <i>can</i> n'a ni infinitif ni futur : <i>be able to</i> prend le relais.","I will can help you next week. :: Deux modaux ne se suivent jamais.","I could to help you next week. :: Jamais <i>to</i> après un modal, sauf <i>ought to</i>."),
 c:`${tab(['Fonction','Forme','Exemple'],[['capacité présente ou future','<b>can</b>','<i>I can swim two kilometres. We can meet tomorrow.</i>'],['capacité générale passée','<b>could</b>','<i>She could read when she was four.</i>'],['capacité passée non utilisée','<b>could have</b> + participe','<i>I could have taken the bus, but I decided to walk.</i>'],['infinitif, futur, perfect','<b>be able to</b>','<i>I\'d love to be able to ski. I\'ve been able to drive since 2019.</i>'],['permission','<b>can, could, may</b> + base','<i>Can I borrow your pen? May I come in?</i>'],['permission passée','<b>was / were allowed to</b>','<i>We were allowed to leave early yesterday.</i>']])}<p>Politesse : <i>may</i> &gt; <i>could</i> &gt; <i>can</i>.</p><p class="ex">« Hier, on a pu partir plus tôt. » On nous en a donné le droit : <i>We <b>were allowed to</b> leave early</i>, pas <i>we could</i>. Au discours indirect, <i>could</i> convient : <i>The teacher said we could leave early.</i></p><p class="pg">Un modal est suivi de la base, sans <i>to</i> : ✗ <i>I can to speak Dutch.</i> Et <i>I could have taken the bus</i> signifie que je ne l'ai <b>pas</b> pris.</p>`,
 q:[tr("Complète avec <i>can, could, be able to</i> ou <i>be allowed to</i> et le verbe entre parenthèses, s'il y en a un.",`She * (read) when she was only four.|could read|Capacité générale passée : could + base.
I'd love to * (ski) one day.|be able to ski|Après to : be able to, car can n'a pas d'infinitif.
She'll * (help) you next week.|be able to help|Après will : be able to.
I've * (drive) since 2019.|been able to drive|Present perfect : been able to.
I * (take) the bus, but I decided to walk.|could have taken|Capacité passée non utilisée : could have + participe.
We * (leave) early yesterday: the teacher gave us permission.|were allowed to leave|Permission passée réelle : was / were allowed to.
* I come in, please? (la forme la plus polie)|May|may est plus poli que could et can.
My grandfather * (speak) four languages when he was young.|could speak|Capacité générale passée.
If only I * (speak) Japanese!|could speak|Situation hypothétique : could.
You * (call) me! I was at home all evening.|could have called|Possibilité passée non utilisée.`),
 ju(`+We were allowed to use a calculator in the exam yesterday.|Permission passée réelle.
-We will can start on Monday.|Deux modaux ne se suivent pas : We will be able to start.
+I'd like to be able to play the piano.|Infinitif : be able to.
-He can to speak three languages.|Jamais to après can : He can speak.
+I could have come by train, but I drove.|Capacité non utilisée.
-She musts leave now.|Un modal ne prend pas de -s : She must leave.
+The teacher said we could leave early.|could au discours indirect.
-I've could drive since 2019.|Perfect : I've been able to drive.
+May I ask a question?|Demande polie.
-Do you can swim?|Un modal forme seul sa question : Can you swim?`)]},
{t:'Obligation, interdiction, liberté',
 av:Q("<i>You mustn't come.</i> / <i>You don't have to come.</i>","la première interdit, la seconde laisse le choix :: <i>mustn't</i> : interdiction. <i>don't have to</i> : absence d'obligation.","les deux interdisent :: « Tu ne dois pas » est ambigu en français ; l'anglais tranche.","les deux laissent le choix :: <i>mustn't</i> est une interdiction ferme."),
 c:`${tab(['Fonction','Forme','Exemple'],[['obligation que je ressens','<b>must</b>','<i>I must call my gran.</i>'],['obligation imposée de l\'extérieur','<b>have to</b>','<i>We have to wear a uniform.</i>'],['obligation passée, future','<b>had to, will have to</b>','<i>We had to wait two hours.</i>'],['interdiction','<b>mustn\'t</b>','<i>You mustn\'t touch that!</i>'],['pas d\'obligation','<b>needn\'t, don\'t have to, don\'t need to</b>','<i>You needn\'t bring anything.</i>'],['fait, mais inutile','<b>needn\'t have</b> + participe','<i>I needn\'t have cooked so much.</i>'],['pas nécessaire, fait ou non','<b>didn\'t need to, didn\'t have to</b>','<i>I didn\'t need to take a taxi because Tom drove me.</i>']])}<p>Question : <i>Do I have to… ?</i>, plutôt que <i>Must I… ?</i> Et <i>need</i> + -ing a un sens passif : <i>The car needs washing.</i></p><p class="ex">J'ai cuisiné pour dix, quatre sont venus. J'ai cuisiné pour rien : <i>I <b>needn't have cooked</b> so much.</i></p><p class="pg"><i>must</i> n'a ni passé ni infinitif. ✗ <i>I musted</i>, ✗ <i>Did you had to</i> → <i>I had to</i>, <i>Did you <b>have</b> to… ?</i></p>`,
 q:[X(()=>K("Que dit chaque phrase ?","obligation|interdiction|pas d'obligation",...sh(["0 We have to wear a uniform at work. :: Règle extérieure : <i>have to</i>.","0 I must finish this report tonight. :: Obligation que je m'impose.","0 You'll have to show your passport. :: Obligation future.","0 I had to get up at five yesterday. :: Obligation passée."]).slice(0,2),...sh(["1 You mustn't touch that. :: <i>mustn't</i> : interdit.","1 Passengers must not cross the tracks. :: <i>must not</i> : interdit."]).slice(0,1),...sh(["2 You needn't bring anything. :: Rien n'est exigé.","2 You don't have to pay today. :: Le choix t'appartient.","2 She doesn't need to come on Friday. :: Sa présence n'est pas exigée."]).slice(0,2))),
 tr("Complète avec le modal ou semi-modal juste et le verbe entre parenthèses.",`You * (touch) that wire! It's dangerous.|must not touch|Interdiction : must not.
We * (wait) for two hours at the airport last night.|had to wait|Obligation passée : had to.
You * (come) if you're tired: it's not obligatory. (have)|do not have to come|Absence d'obligation : do not have to.
I * (cook) so much: nobody was hungry. (need)|need not have cooked|Fait, mais inutile : need not have + participe.
You * (show) your passport when you arrive tomorrow. (have)|will have to show|Obligation future : will have to.
Did you * (pay) for the parking? (have)|have to pay|Après did : la base, have to.
I'd hate to * (get up) at five every day. (have)|have to get up|must n'a pas d'infinitif : have to.
I * (take) a taxi because Tom drove me home. (need, past)|did not need to take|Pas nécessaire, donc pas fait : did not need to.
The car is dirty. It needs * (wash).|washing / to be washed|need + -ing : sens passif.
Doctors * (wear) gloves for operations: it's the rule. (have)|have to wear|Règle extérieure : have to.`),
 ju(`+Did you have to work last weekend?|Did + base.
-Did you had to work last weekend?|Après did, la base : Did you have to.
+You don't have to come if you're busy.|Absence d'obligation.
-You mustn't come if you're busy: it's up to you.|Le choix est libre : You don't have to come.
+I needn't have bought any bread: we had plenty.|Achat fait, mais inutile.
-Yesterday I must leave early.|Passé : I had to leave early.
+We'll have to find another solution.|Obligation future.
-We will must find another solution.|will have to.
+This room needs cleaning.|need + -ing : sens passif.
-You needn't to bring anything.|needn't + base, sans to.`)]},
{t:'Conseil et reproche',
 av:Q("<i>You should have told me earlier!</i>","tu ne me l'as pas dit, et je te le reproche :: <i>should have</i> + participe : critique d'un fait passé.","tu me l'as dit à temps :: La phrase dit l'inverse.","je te conseille de me le dire :: Le conseil présent serait <i>You should tell me</i>."),
 c:`${tab(['Moment','Forme','Exemple'],[['conseil, maintenant','<b>should / ought to</b> + base','<i>You should drink more water.</i>'],['reproche, passé','<b>should have / ought to have</b> + participe','<i>You should have told me earlier!</i>'],['reproche, forme continue','<b>ought to have been</b> + -ing','<i>You ought to have been revising instead of playing games.</i>']])}<p>Le même modal exprime une <b>attente</b> : <i>The parcel should arrive tomorrow</i> (c'est probable). <i>The train should have arrived by now</i> (il était attendu, il n'est pas là).</p><p class="ex">« Tu n'as pas mis ta ceinture. C'était imprudent. » <i>You <b>should have worn</b> your seat belt.</i> « Tu as conduit trop vite. » <i>You <b>shouldn't have driven</b> so fast.</i></p><p class="pg">« Tu aurais dû » se traduit mot à mot par ✗ <i>you would have must</i>. En anglais : <i>should have</i> + <b>participe</b>, jamais le prétérit : ✗ <i>should have went</i>.</p>`,
 q:[tr("Complète avec <i>should</i> ou <i>should have</i>, et la négation si nécessaire.",`You look exhausted. You * (go) to bed early tonight.|should go|Conseil présent : should + base.
You * (tell) me earlier! Now it's too late.|should have told|Reproche : should have + participe.
He * (drive) so fast: he had an accident.|should not have driven|Reproche négatif. Drive, drove, driven.
You * (eat) so much sugar: it's bad for your teeth.|should not eat|Conseil négatif : should not + base.
She failed because she never studied. She * (study) more.|should have studied|Reproche : should have + participe.
The parcel was sent on Monday, so it * (arrive) tomorrow.|should arrive|Attente probable : should + base.
The train * (arrive) by now. I wonder what has happened.|should have arrived|Attendu, mais non réalisé.
I feel sick. I * (eat) that old fish.|should not have eaten|Regret : should not have + participe.
You * (see) a doctor about that cough.|should see|Conseil présent.`),
 tr("Reformule avec <i>should</i> ou <i>should have</i>.",`It was wrong of you to lie to her. You * to her.|should not have lied|Reproche négatif. Lie (mentir), lied, lied.
Why didn't you ask for help? You * for help.|should have asked|Reproche : should have + participe.
My advice is to take a day off. You * a day off.|should take|Conseil : should + base.
It was a mistake to sell the house. We * the house.|should not have sold|Regret. Sell, sold, sold.
It's a bad idea to skip breakfast. You * breakfast.|should not skip|Conseil négatif.
I regret not going to the dentist sooner. I * to the dentist sooner.|should have gone|Regret. Go, went, gone.`),
 ju(`+You ought to see a specialist.|ought to : le seul modal suivi de to.
-You should to see a specialist.|should + base, sans to.
+They should have warned us.|Reproche.
-They should have went home.|Participe : should have gone.
+You shouldn't have opened that letter.|Reproche négatif.
-You would have must call me.|Calque : You should have called me.
+She ought to have been working, not sleeping.|Reproche, forme continue.
-You should drank more water yesterday.|Passé : should have drunk.
+The results should be here by Friday.|Attente probable.`)]},
{t:'Déduire : must, can\'t, may, might, could',
 av:Q("Les lumières sont éteintes et la voiture n'est pas là. Quelle déduction ?","They can't be at home. :: Déduction négative : <i>can't</i>.","They mustn't be at home. :: <i>mustn't</i> exprime une interdiction, jamais une déduction dans le cours.","They must be at home. :: Les indices disent l'inverse.","They don't have to be at home. :: Absence d'obligation : sans rapport."),
 c:`${tab(['Certitude','Présent : modal + base','Passé : modal + have + participe'],[['presque sûr que oui','<i>They <b>must</b> be at home.</i>','<i>He <b>must have</b> missed the bus.</i>'],['presque sûr que non','<i>That <b>can\'t</b> be Ana.</i>','<i>She <b>can\'t have</b> finished already!</i>'],['possible','<i>It <b>may / might / could</b> be true.</i>','<i>She <b>may / might / could have</b> forgotten.</i>']])}<p>Méthode : 1. Quelle certitude ? 2. Présent ou passé ? 3. Affirmation ou négation ?</p><p class="ex"><i>I'm sure he wasn't at home.</i> Certain, passé, négatif : <i>He <b>can't have been</b> at home.</i></p><p class="pg">Le contraire de <i>must</i> (déduction) est <b>can't</b>. <i>It mustn't be true</i> ne veut pas dire « ce n'est sûrement pas vrai ». <i>couldn't</i> est aussi correct.</p>`,
 q:[X(()=>{const[b,z,p,pp,c]=pk(li(`know|knows|knew|known|the answer
live|lives|lived|lived|near the station
work|works|worked|worked|in this building
speak|speaks|spoke|spoken|Dutch
have|has|had|had|a key
need|needs|needed|needed|help
want|wants|wanted|wanted|a refund
own|owns|owned|owned|a car`)),s=pk(['she','he','they','the client']),pl=s==='they',S=s[0].toUpperCase()+s.slice(1),k=pk([0,1,2]),t=rnd()<.6,
  ph=t?[`I'm sure ${s} ${p} ${c}.`,`I'm sure ${s} didn't ${b} ${c}.`,`Perhaps ${s} ${p} ${c}.`][k]:[`I'm sure ${s} ${pl?b:z} ${c}.`,`I'm sure ${s} ${pl?'don\'t':'doesn\'t'} ${b} ${c}.`,`Perhaps ${s} ${pl?b:z} ${c}.`][k],
  q=t?`have ${pp}`:b,m=[['must'],['can not','could not'],['may','might','could']][k];
  return T(`Reformule avec un modal. Écris la phrase entière.<p>${en(ph)}</p>`,m.map(x=>`${S} ${x} ${q} ${c}`).join('|'),`${['Presque sûr que oui : must','Presque sûr que non : can\'t (ou couldn\'t)','Possible : may, might ou could'][k]}. ${t?'Passé : modal + have + participe':'Présent : modal + base'}.<br>${en(`${S} <b>${m[0].replace('can not','can\'t')} ${q}</b> ${c}.`)}`,{err:[[`${S} must not ${q} ${c}`,'Déduction négative : can\'t. mustn\'t interdit.'],...(t?m.map(x=>[`${S} ${x} ${b} ${c}`,'La phrase de départ est au passé : modal + have + participe.']):m.map(x=>[`${S} ${x} have ${pp} ${c}`,'La phrase de départ est au présent : modal + base.'])),...(p!==pp?m.map(x=>[`${S} ${x} have ${p} ${c}`,`Après have : le participe passé, ${pp}.`]):[])],h:['Quelle certitude : oui, non ou peut-être ? Puis : présent ou passé ?']})}),
 qt("Choisis la suite logique.",`She's been working for twelve hours. She * exhausted.|must be :: Presque certain, présent.|can't be :: Dirait qu'elle n'est sûrement pas fatiguée.|must have been :: Au passé ; ici on parle de son état actuel.
That * Paul: he's in Canada this week.|can't be :: Impossible logiquement.|mustn't be :: Interdiction, pas déduction.|might be :: On sait qu'il est au Canada : ce n'est pas possible.
He isn't here yet. He * the bus.|must have missed :: Déduction sur le passé.|must miss :: Au présent ; le bus est déjà passé.|should miss :: Exprimerait une attente ou un conseil.
Take a coat: it * cold tonight.|might get :: Simple possibilité.|can't get :: Dirait que c'est impossible.|must have got :: Déduction sur le passé.
I don't know where my phone is. I * it in the taxi.|may have left :: Possibilité passée.|must leave :: Obligation ou déduction présente.|can't leave :: Impossibilité ou interdiction, au présent.
Be careful! You *!|could have fallen :: Ce qui aurait pu arriver.|must have fallen :: Dirait que tu es sûrement tombé.|can't have fallen :: Dirait que tu n'es sûrement pas tombé.`),
 X(()=>K("Quelle est la fonction du modal ?","déduction|obligation|capacité|reproche",...sh(["0 The lights are on: they must be at home. :: Déduction à partir d'un indice.","1 You must wear a helmet on this site. :: Obligation.","0 She can't have finished already! :: Déduction négative.","2 I can't swim. :: Capacité.","3 You should have called me. :: Critique d'un fait passé.","2 She could read when she was four. :: Capacité passée.","1 We had to wait outside. :: Obligation passée.","3 You ought to have told the truth. :: Critique d'un fait passé.","0 He must have missed the bus. :: Déduction sur le passé."]).slice(0,5)))]},
...voc({t:'La santé : les mots voisins',x:tm(`infection=une infection;pollution=la pollution|The doctor said I had a throat [infection].|Air [pollution] is a serious problem in big cities.
operation=une opération, dénombrable;surgery=la chirurgie, indénombrable|She's going to have an [operation] on her knee.|He needs heart [surgery] as soon as possible.
remedy=un remède, souvent maison;cure=un traitement qui guérit;therapy=une thérapie|There's still no [cure] for this disease, only treatments that slow it down.|Honey and lemon is an old home [remedy] for a cough.|After the accident, she went to group [therapy] to talk about her fears.
plaster=le plâtre;bandage=un bandage|He broke his leg and it's in [plaster] for six weeks.|The nurse put a clean [bandage] around my wrist.
sore=douloureux, adjectif;hurt=faire mal, verbe;pain=une douleur, nom|I can't sing: I've got a [sore] throat.|My feet [hurt] after that long walk.|I've got a terrible [pain] in my back.
effect=un effet;result=un résultat|This medicine has no side [effect] at all.|We're waiting for the [result] of the blood test.
ward=une salle d'hôpital;clinic=un centre de consultation|She works as a nurse on the children's [ward].|He goes to a private [clinic] for his check-ups.
illness=la maladie, un état;disease=une maladie précise, souvent contagieuse|Smoking increases the risk of heart [disease].|He was away from work for months because of [illness].
healthy=en bonne santé, sain;fit=en bonne forme physique|I run three times a week to keep [fit].|A [healthy] diet includes fruit and vegetables.
injured=blessé, pour une personne;damaged=endommagé, pour un objet|Two people were badly [injured] in the crash.|The car was badly [damaged] in the crash.
fever=la fièvre;rash=une éruption cutanée|The red [rash] on her arms was caused by a plant.|His temperature was 40 °C: he had a high [fever].
prescription=une ordonnance;recipe=une recette de cuisine|The doctor gave me a [prescription] for antibiotics.|Could I have the [recipe] for this cake?
thin=maigre, parfois négatif;slim=mince, positif|You look great: so [slim] and healthy!|He looks terribly [thin]: is he eating enough?
examine=examiner un patient, un objet;investigate=enquêter sur|The doctor will [examine] your knee.|The police will [investigate] the robbery.`,`<p>Pour « mal », l'anglais change de <b>classe de mot</b> : <i>a <b>sore</b> throat</i> (adjectif), <i>my throat <b>hurts</b></i> (verbe), <i>a <b>pain</b> in my chest</i> (nom). <i>dose</i> : la quantité d'un médicament ; <i>fix</i> : familier, une dose de drogue.</p>`)},
{t:'santé et forme',x:pv(`break out=éclater (guerre, incendie)|A fire could * at any time.
bring on=provoquer une maladie|Stress can * a headache.
come down with=attraper une maladie bénigne|I think I'm going to * a cold.
come round / come to=reprendre connaissance|The patient should * in a few minutes.
cut down on=réduire sa consommation de|You really should * sugar.
feel up to=se sentir capable de|I'm so tired: I don't * going out.
get over=se remettre de|It took her weeks to * the flu.
give up=arrêter une habitude|My father wants to * smoking.
look after=s'occuper de|Who will * your dog while you're away?
pass out=s'évanouir|It was so hot that I thought I would *.
pull through=s'en sortir, après une maladie grave|He's very ill, but the doctors think he'll *.
put down=faire piquer un animal|The vet had to * our old dog.
put on=prendre du poids|I don't want to * weight during the holidays.
wear off=s'estomper, pour un médicament|The pain will come back when the tablets *.`)},
pa(`Have you * an appointment with the dentist?|made / got|<b>make, have, break</b> an appointment
She's now out * danger.|of|<b>in</b> danger ; <b>out of</b> danger
You should * more exercise.|do / take / get|<b>do / take / get</b> exercise
Fresh air will * you good.|do|<b>do</b> sb good ; be good <b>for</b> sb
My grandmother is * very good health.|in|<b>in</b> good / poor health
The nurse gave me * injection.|an|have <b>an</b> injection, give sb <b>an</b> injection
She goes to the gym to * in shape.|keep / get / stay|<b>get in(to)</b> shape ; <b>keep in</b> shape
He was addicted * painkillers.|to|addicted <b>to</b>
You would benefit * a few days' rest.|from|benefit <b>from</b> ; a benefit <b>of</b>
She complained * the doctor about the long wait.|to|complain <b>to</b> sb <b>about</b> sth ; complain <b>of</b> un symptôme
I can't cope * all this stress.|with|cope <b>with</b>
Smoking can lead * serious illness.|to|lead <b>to</b> sth, <b>to</b> doing
He was operated * last night.|on|operate <b>on</b> sb
She suffers * asthma.|from|suffer <b>from</b>
I'm tired * waiting.|of|tired <b>of</b> doing
Don't worry * the results.|about|worry <b>about</b>
The museum is well worth * (visit).|visiting|worth <b>doing</b>
You are more likely * catch a cold in winter.|to|likely <b>to</b> do ; it is likely <b>that</b>
The village is in need * a doctor.|of|in need <b>of</b> ; no need <b>for</b>
There is no alternative * surgery.|to|an alternative <b>to</b>`),
wf(`ALLERGY|I can't eat nuts: I'm * to them.|allergic|allergic
AWARE|He was completely * of the danger.|unaware|unaware, awareness
BENEFIT|A short walk after lunch is * to your health.|beneficial|beneficial
COMFORT|These shoes are so * that my feet hurt.|uncomfortable|discomfort, (un)comfortable, (un)comfortably
COOPERATE|Thank you for your *.|cooperation / co-operation|cooperation, (un)cooperative
EMPHASIS|I want to * how important this is.|emphasise / emphasize|emphasise, emphatic
FIT|This test measures your physical *.|fitness|unfit, fitness
ILL|She missed three weeks of school because of *.|illness|illness
INJURE|He couldn't play because of a knee *.|injury|injury, injuries
OPERATE|The * lasted four hours, but it was a success.|operation|operation, operator, operating
POISON|Don't touch those mushrooms: they're *.|poisonous|poisonous, poisoning
RECOVER|We wish you a quick *.|recovery|recovery
STRONG|These exercises will * your back.|strengthen|strength, strengthen, strongly
SURGERY|The * washed her hands before the operation.|surgeon|surgeon, surgical(ly)
TREAT|This * has no side effects.|treatment|treatment`))],
cas:[{t:'Audit santé et sécurité',x:`<p>Un client installe ses bureaux à Dublin. L'inspecteur du travail a laissé ses notes. Tu dois en tirer un compte rendu clair pour la direction.</p><p><i>– Fire exit: boxes in front of it. Not allowed!<br>– First-aid training: one person per floor, the law says so.<br>– Gym membership for staff: good idea, not compulsory.<br>– Ladder accident last month. No report was written, that was wrong.<br>– Strange smell in room 4: probably the printer? Not sure.<br>– Three workers had headaches in room 4. The smell almost certainly caused them.</i></p>`,
 et:[K("Traduis chaque note en fonction de modal.","must / have to|mustn't|don't have to|should have|may / might","1 blocking the fire exit :: « Not allowed » : interdiction.","0 training one person per floor :: « The law says so » : obligation extérieure.","2 offering gym membership :: « Not compulsory » : pas d'obligation.","3 writing an accident report last month :: « That was wrong » : critique d'un fait passé.","4 the printer as the cause of the smell :: « Not sure » : possibilité."),
 T("Interdiction : <i>Boxes ______ (block) the fire exit.</i>","must not block","Interdiction : <i>must not</i> + base.",{err:[["do not have to block","Cela signifierait que ce n'est pas obligatoire : l'inverse de la note."],["must not to block","Pas de <i>to</i> après <i>must</i>."]]}),
 T("Reproche : <i>The company ______ (write) a report after the accident.</i>","should have written|ought to have written","Critique d'un fait passé : <i>should have</i> + participe. Write, wrote, written.",{err:[["should have wrote","Après <i>have</i> : le participe, <i>written</i>."],["should write","Le rapport appartenait au mois dernier : <i>should have written</i>."],["must have written","Ce serait une déduction : « ils l'ont sûrement écrit »."]]}),
 T("Quasi-certitude, passé : <i>The smell ______ (cause) the headaches.</i>","must have caused","Déduction affirmative sur le passé : <i>must have</i> + participe.",{err:[["must cause","Les maux de tête ont déjà eu lieu : <i>must have caused</i>."],["should have caused","Exprimerait une attente ou un reproche."],["may have caused","La note dit « almost certainly » : must."]]}),
 Q("« Des affiches rappellent les gestes à faire en cas de blessure. » Les personnes blessées sont…","injured :: Une personne se blesse : <i>injured</i>.","damaged :: Pour un objet : <i>a damaged ladder</i>.","sore :: Douloureux : <i>a sore arm</i>."),
 M("Coche les phrases <b>fautives</b> du brouillon.","+The staff must to know where the exit is. :: <i>must know</i>, sans <i>to</i>.","-You needn't replace the printer now. :: Correct : pas d'obligation, <i>needn't</i> + base.","+It mustn't be the heating: it was off. :: Déduction négative : <i>It can't be the heating</i>.","-The company will have to train six people. :: Correct : obligation future.","+Did the workers had to leave the room? :: Après <i>did</i> : <i>have to</i>."),
 R("Rédige le compte rendu : 90 à 110 mots. Une obligation, une interdiction, une liberté, un reproche, une déduction.",["<i>must</i> ou <i>have to</i> pour l'obligation légale","<i>must not</i> pour la sortie de secours","<i>do not have to</i> ou <i>need not</i> pour la salle de sport","<i>should have</i> + participe pour le rapport manquant","<i>must have</i> ou <i>may be</i> pour l'odeur","registre formel, sans contraction"],"<i>During the visit, the inspector noticed several problems. Boxes must not block the fire exit: they have to be removed today. By law, you must train one person per floor in first aid. You do not have to offer gym membership to your staff, but it would be good for their health. After last month's accident, a report should have been written. Finally, there is a strange smell in room 4. It may come from the printer, and it must have caused the headaches of three workers. A technician should examine the printer as soon as possible. The staff must not use this room until then.</i>")],
 fin:"<i>must not</i> interdit, <i>do not have to</i> libère. Dans un document de sécurité, confondre les deux change la règle."}]},
/* ---------------------------------------------------------------- 8 */
{id:'a8',ref:'Units 15-16',t:'Le passif et la table',but:"Effacer ou mettre en valeur l'agent, dire qu'on fait faire, et rapporter une opinion sans la signer.",
n:[
{t:'Former le passif',
 av:Q("<i>They are painting the kitchen.</i> Au passif ?","The kitchen is being painted. :: Le temps se porte sur <i>be</i> : <i>are painting</i> devient <i>is being painted</i>.","The kitchen is painted. :: Ce serait le passif de <i>They paint the kitchen</i>.","The kitchen is been painted. :: <i>been</i> suit <i>have</i> ; ici l'action est en cours : <i>being</i>.","The kitchen is painting. :: La cuisine peindrait elle-même."),
 c:`<p><b>be au temps de la phrase active + participe passé.</b> L'objet devient sujet, et c'est lui qui commande <i>is</i> ou <i>are</i>.</p>${tab(['Temps','Exemple'],[['present simple','<i>Coffee <b>is grown</b> in Brazil.</i>'],['present continuous','<i>The kitchen <b>is being painted</b>.</i>'],['present perfect','<i><b>Has</b> the bill <b>been paid</b>?</i>'],['past simple','<i>The bridge <b>was built</b> in 1890.</i>'],['past continuous','<i>The room <b>was being cleaned</b>.</i>'],['past perfect','<i>The tickets <b>had been sold</b>.</i>'],['futur','<i>The results <b>will be published</b> on Friday.</i>'],['future perfect','<i>The work <b>will have been finished</b> by June.</i>'],['modal','<i>The form <b>must be signed</b>. It <b>should have been signed</b> yesterday.</i>'],['-ing','<i>I hate <b>being interrupted</b>.</i>']])}<ul><li><b>by</b> + agent, seulement s'il apporte une information : <i>written by a 16-year-old</i>. <b>with</b> + instrument : <i>opened with a knife</i>.</li><li>Pas de passif pour les verbes sans objet : <i>arrive, die, appear</i>, ni pour <i>have, let, lack</i>.</li></ul><p class="ex"><i>Someone has stolen my bike.</i> 1. Objet : <i>my bike</i>. 2. Temps : present perfect, donc <i>has been</i>. 3. Participe : <i>stolen</i>. 4. Agent inconnu, supprimé. <i>My bike <b>has been stolen</b>.</i></p><p class="pg">Pas de passif au present perfect continuous : ✗ <i>has been being built</i>. On dit <i>has been <b>under construction</b> for two years</i>.</p>`,
 q:[(()=>{const l=li(`the kitchen|0|clean|cleaning|cleaned|cleaned
the reports|1|check|checking|checked|checked
the invoices|1|send|sending|sent|sent
the meals|1|prepare|preparing|prepared|prepared
the bread|0|bake|baking|baked|baked
the menu|0|translate|translating|translated|translated
the vegetables|1|buy|buying|bought|bought
the wine|0|choose|choosing|chose|chosen
the notes|1|write|writing|wrote|written
the van|0|drive|driving|drove|driven
the tables|1|move|moving|moved|moved
the money|0|count|counting|counted|counted`);return X(()=>{const[o,pl,b,g,p,pp]=pk(l),P=+pl,is=P?'are':'is',was=P?'were':'was',has=P?'have':'has',O=o[0].toUpperCase()+o.slice(1);
  const[a,r,n,e]=pk([[`They ${b} ${o} every week.`,`${is} ${pp} every week`,'Present simple : am / is / are + participe'],
   [`They are ${g} ${o} at the moment.`,`${is} being ${pp} at the moment`,'Present continuous : is / are being + participe',`${is} ${pp} at the moment`],
   [`They ${p} ${o} yesterday.`,`${was} ${pp} yesterday`,'Past simple : was / were + participe',`${is} ${pp} yesterday`],
   [`They were ${g} ${o} when I arrived.`,`${was} being ${pp} when I arrived`,'Past continuous : was / were being + participe',`${was} ${pp} when I arrived`],
   [`They have just ${pp} ${o}.`,`${has} just been ${pp}`,'Present perfect : has / have been + participe',`${has} just ${pp}`],
   [`They will ${b} ${o} tomorrow.`,`will be ${pp} tomorrow`,'Futur : will be + participe',`will ${pp} tomorrow`],
   [`They are going to ${b} ${o} tomorrow.`,`${is} going to be ${pp} tomorrow`,'Futur : is / are going to be + participe',`will be ${pp} tomorrow`],
   [`They will have ${pp} ${o} by Friday.`,`will have been ${pp} by Friday`,'Future perfect : will have been + participe',`will be ${pp} by Friday`],
   [`They must ${b} ${o} today.`,`must be ${pp} today`,'Modal : modal + be + participe',`must ${pp} today`],
   [`They should have ${pp} ${o} yesterday.`,`should have been ${pp} yesterday`,'Modal au passé : modal + have been + participe',`should be ${pp} yesterday`]]);
  return T(`Mets la phrase entière au passif, sans complément d'agent.<p>${en(a)}</p>`,`${O} ${r}`,`${n}.<br>${en(`${O} ${r}.`)}`,{err:[...(e?[[`${O} ${e}`,'Le temps de la phrase active doit se retrouver sur be : '+n[0].toLowerCase()+n.slice(1)+'.']]:[]),...(p!==pp?[[`${O} ${r.replace(pp,p)}`,`Participe passé, pas prétérit : ${pp}.`]]:[]),[`${O} ${r} by them`,'by them n\'apporte aucune information : supprime l\'agent.']],h:['1. L\'objet devient sujet. 2. be prend le temps de la phrase active. 3. Participe passé.']})})})(),
 tr("Complète au passif, au temps qui convient.",`Coffee * (grow) in Brazil.|is grown|Vérité générale : present simple. Grow, grew, grown.
The bridge * (build) in 1890.|was built|Date passée : past simple. Build, built, built.
* (the bill / pay) yet?|has the bill been paid|yet : present perfect. L'auxiliaire passe devant le sujet.
We can't use the kitchen: it * (paint) at the moment.|is being painted|En cours : is being + participe.
When we arrived, the room * (clean), so we waited outside.|was being cleaned|En cours dans le passé : was being + participe.
The results * (publish) next Friday.|will be published / are going to be published / are being published|Futur : will be + participe.
This form must * (sign) by both partners.|be signed|Modal + be + participe.
The parcel should * (deliver) yesterday, but nothing has come.|have been delivered|Modal au passé : have been + participe.
I hate * (interrupt) when I'm speaking.|being interrupted|Après hate : being + participe.
When I phoned at noon, all the tickets * (already / sell).|had already been sold|Antérieur : had been + participe.
Three bikes * (steal) here since Monday.|have been stolen|since : present perfect. Steal, stole, stolen.`),
 X(()=>K("Que fais-tu du complément d'agent ?","by + agent|with + instrument|le supprimer",...sh(["0 This novel was written / a 16-year-old. :: L'âge de l'auteur est l'information intéressante.","0 The telephone was invented / Bell. :: L'inventeur est l'information nouvelle."]).slice(0,rnd()<.5?1:2),...sh(["1 The door was opened / a knife. :: Le couteau est l'instrument.","1 The soup was stirred / a wooden spoon. :: La cuillère est l'instrument."]).slice(0,rnd()<.5?1:2),...sh(["2 The steak has been overcooked / someone. :: <i>by someone</i> n'apprend rien.","2 The thief was arrested / the police yesterday. :: L'agent est évident.","2 My bike has been stolen / somebody. :: Agent inconnu."]).slice(0,2))),
 ju(`+The house is being painted.|Présent en cours : is being + participe.
-The house is been painted.|is being painted (en cours), ou has been painted (terminé).
-This letter was wrote by hand.|Participe passé : was written.
+The form must be signed.|Modal + be + participe.
-The form must signed.|Il manque be : must be signed.
-He was died in 1990.|die n'a pas d'objet, donc pas de passif : He died in 1990.
+The bridge has been under construction for two years.|Tournure de remplacement du passif continu parfait.
-Rice grown in China.|Il manque be : Rice is grown in China.
+The parcels should have been delivered by now.|Modal au passé : should have been + participe.
-Two men was arrested last night.|Sujet pluriel : were arrested.`)]},
{t:'Rapporter une opinion : It is said that',
 av:Q("« On dit qu'il a quitté le pays. »","He is said to have left the country. :: L'opinion est présente (<i>is said</i>), le fait est passé (<i>to have left</i>).","He is said to leave the country. :: L'infinitif simple placerait le départ au présent.","He said to have left the country. :: À la voix active, c'est lui qui parlerait.","It says that he left the country. :: « On dit » : <i>It <b>is said</b> that</i>…"),
 c:`<p>Pour rapporter une opinion générale sans citer personne, deux constructions équivalentes.</p>${tab(['Fait rapporté','It is … that','Sujet + is … to'],[['présent','<i>It is thought that she is the best player.</i>','<i>She is thought <b>to be</b> the best player.</i>'],['passé','<i>It is believed that he left the country.</i>','<i>He is believed <b>to have left</b> the country.</i>'],['en cours','<i>It is said that they are planning a new album.</i>','<i>They are said <b>to be planning</b> a new album.</i>']])}<p>Verbes : <i>say, believe, think, claim, estimate, know, report</i>. Avec <i>argue, suggest, calculate</i>, préfère <i>It is … that</i>.</p><p class="ex"><i>People believe that the painting was stolen in 1990.</i> L'opinion est actuelle, le vol est passé : <i>The painting <b>is believed to have been stolen</b> in 1990.</i></p><p class="pg">Deux temps à régler séparément : celui de l'<b>opinion</b> (sur <i>be</i>) et celui du <b>fait</b> (sur l'infinitif).</p>`,
 q:[tr("Reformule au passif impersonnel, sans changer le sens.",`People say that he is rich. He * rich.|is said to be|Fait présent : to + base.
People believe that the painting was stolen in 1990. The painting * stolen in 1990.|is believed to have been|Fait passé : to have + participe.
They say she speaks six languages. She * six languages.|is said to speak|Fait présent : to + base.
Everyone knows that he works at night. He * at night.|is known to work|Fait présent : to + base.
Experts think that the fire started in the kitchen. The fire * in the kitchen.|is thought to have started|Fait passé : to have + participe.
People say that they are planning a new album. They * a new album.|are said to be planning|Fait en cours : to be + -ing.
People think that she is the best player. It * she is the best player.|is thought that / is thought|Construction avec It : is thought that.
Journalists report that the minister has resigned. The minister * resigned.|is reported to have|Fait passé : to have + participe.
People claim that this diet is dangerous. This diet * dangerous.|is claimed to be|Fait présent : to + base.
They estimated that the house was worth €1 million. The house * worth €1 million.|was estimated to be|L'opinion est passée : was estimated.`),
 X(()=>K("Le fait rapporté est-il présent ou passé par rapport à l'opinion ?","présent ou en cours|passé",...sh(["0 She is said to be ill. :: to + base.","0 They are thought to be negotiating. :: to be + -ing : en cours.","0 He is known to live alone. :: to + base.","1 He is believed to have left. :: to have + participe.","1 The company is said to have lost millions. :: to have + participe.","1 The letter is thought to have been written in 1900. :: to have been + participe.","1 She is reported to have resigned. :: to have + participe."]).slice(0,5))),
 ju(`+She is said to be very talented.|Fait présent.
-She is said be very talented.|Il manque to : is said to be.
+It is believed that he is in Spain.|Construction avec It.
-It is believed him to be in Spain.|It is believed that he is in Spain, ou He is believed to be in Spain.
+He is thought to have written the letter.|Fait passé : to have + participe.
-He is thought to wrote the letter.|to have written.
+It has been suggested that the school should close.|suggest : construction avec It.
-They are said to have plan a strike.|to be planning (en cours), ou to have planned (passé).`)]},
{t:'Faire faire : have / get something done',
 av:Q("<i>I had my car repaired.</i> Qui a réparé la voiture ?","quelqu'un d'autre, à ma demande :: <i>have</i> + objet + participe : faire faire.","moi-même :: Ce serait <i>I repaired my car</i>. L'ordre des mots change tout.","personne, la réparation est prévue :: <i>had</i> : la réparation a eu lieu."),
 c:`<p><b>have / get + objet + participe passé</b></p>${tab(['Sens','Exemple'],[['un service que j\'organise','<i>I <b>have</b> my hair <b>cut</b> every month. We\'re <b>having</b> a new kitchen <b>fitted</b> tomorrow.</i>'],['un événement que je subis','<i>She <b>had</b> her phone <b>stolen</b> on the train.</i>'],['plus familier : get','<i>Can you <b>get</b> these photos <b>printed</b>?</i>']])}<p>Si tu nommes la personne qui agit :</p><ul><li><b>get</b> sb <b>to</b> do : <i>I'll get my brother to fix it.</i></li><li><b>have</b> sb do, sans <i>to</i> : <i>I'll have my brother fix it.</i></li></ul><p class="ex">« Nous faisons peindre nos bureaux. » <i>have</i> au présent continu, objet, participe : <i>We <b>are having</b> our offices <b>painted</b>.</i></p><p class="pg">L'objet se place <b>avant</b> le participe. <i>I had my car repaired</i> : au garage. <i>I had repaired my car</i> : past perfect, je l'avais fait moi-même.</p>`,
 q:[tr("Complète avec la structure « faire faire ».",`I never cut my hair myself. I * (my hair / cut) at Leo's every month. (have)|have my hair cut|have + objet + participe. Cut, cut, cut.
We * (a new kitchen / fit) tomorrow. (have, present continuous)|are having a new kitchen fitted|Arrangement futur : are having + objet + participe.
She * (her phone / steal) on the train yesterday. (have)|had her phone stolen|Événement subi : had + objet + participe.
Can you get these photos * (print) before Friday?|printed|get + objet + participe.
Where did you have your suit * (make)?|made|have + objet + participe.
I'll get my brother * (fix) the bike.|to fix|get sb to do.
I'll have my brother * (fix) the bike.|fix|have sb do, sans to.
You should * (your eyes / test). (have)|have your eyes tested|Modal + have + objet + participe.
The manager got everyone * (sign) the card.|to sign|get sb to do.
We had our bags * (search) at the airport.|searched|have + objet + participe.`),
 tr("Reformule avec <i>have</i> ou <i>get</i>, sans changer le sens.",`A mechanic repaired my car. I * repaired.|had my car / got my car|L'objet se place avant le participe.
Somebody stole her bag. She * stolen.|had her bag|Événement subi.
An optician is going to test my eyes. I'm going to * tested.|have my eyes / get my eyes|have + objet + participe.
A firm cleans our offices every night. We * every night.|have our offices cleaned / get our offices cleaned|Habitude : present simple.
I asked my sister to translate the letter, and she did. I got my sister * the letter.|to translate|get sb to do.
I asked my sister to translate the letter, and she did. I had my sister * the letter.|translate|have sb do, sans to.
Someone is painting their house this week. They're * this week.|having their house painted / getting their house painted|Present continuous : having + objet + participe.`),
 ju(`+I had my hair cut yesterday.|Chez le coiffeur.
-I had cut my hair at the hairdresser's yesterday.|L'ordre des mots : I had my hair cut.
+We're having our website redesigned.|Service en cours.
-We're having redesigned our website.|Objet avant le participe : having our website redesigned.
+I'll get someone to help you.|get sb to do.
-I'll have my brother to fix it.|have sb do, sans to : I'll have my brother fix it.
+He had his wallet stolen in Rome.|Événement subi.
-Where did you get your shoes repair?|Participe : repaired.`)]},
{t:'Deux compléments : give sb sth',
 av:Q("« On m'a proposé un emploi. »","I was offered a job. :: La personne peut devenir le sujet du passif.","It was offered me a job. :: Calque de « il m'a été proposé ».","Me was offered a job. :: Le sujet se met au cas sujet : <i>I</i>."),
 c:`${tab(['Construction','Exemple'],[['verbe + personne + chose','<i>My aunt sent <b>me</b> a postcard.</i>'],['verbe + chose + to / for + personne','<i>My aunt sent a postcard <b>to me</b>.</i>'],['passif, sujet = la personne','<i><b>I</b> was sent a postcard.</i>'],['passif, sujet = la chose','<i><b>A postcard</b> was sent to me.</i>']])}<ul><li><b>to</b> avec <i>give, send, show, lend, offer, owe, pass, promise, teach, tell, write</i> : la chose va vers la personne.</li><li><b>for</b> avec <i>buy, get, make</i> : on agit pour quelqu'un. <i>She made a cake <b>for</b> us.</i></li></ul><p class="ex"><i>They will show you the factory.</i> Personne en tête : <i>You <b>will be shown</b> the factory.</i></p><p class="pg">Le français n'autorise pas « je fus envoyé une carte ». L'anglais, si, et c'est même la tournure la plus naturelle : <i>I was sent…, we were told…, she was paid…</i></p>`,
 q:[X(()=>K("<i>to</i> ou <i>for</i> ?","to|for",...sh(["0 He lent his car ___ me. :: lend sth to sb.","0 She showed the photos ___ everyone. :: show sth to sb.","0 We sent the invoice ___ the client. :: send sth to sb.","0 They gave a prize ___ the winner. :: give sth to sb.","0 He owes a lot of money ___ the bank. :: owe sth to sb."]).slice(0,3),...sh(["1 She made a cake ___ us. :: make sth for sb.","1 I bought a present ___ my mother. :: buy sth for sb.","1 Could you get a glass of water ___ me? :: get sth for sb."]).slice(0,2))),
 tr("Reformule sans changer le sens.",`They gave me a prize. I * a prize.|was given|Personne en sujet : was given.
My aunt sent me a postcard. A postcard * me by my aunt.|was sent to|Chose en sujet : was sent to.
Someone has offered her a job. She * a job.|has been offered|Present perfect passif.
They will show you the factory. You * the factory.|will be shown|Futur passif. Show, showed, shown.
They promised us a refund. We * a refund.|were promised|Sujet pluriel : were promised.
She made us a cake. She made a cake * us.|for|make sth for sb.
He lent me his car. He lent his car * me.|to|lend sth to sb.
They are teaching the children English. The children * English.|are being taught|Present continuous passif. Teach, taught, taught.
They should have told us the truth. We * the truth.|should have been told|Modal au passé, au passif.
The company pays him €3,000 a month. He * €3,000 a month.|is paid|Present simple passif.`),
 ju(`+I was given a prize.|Personne en sujet.
-It was given me a prize.|I was given a prize, ou A prize was given to me.
+She made a cake for us.|make sth for sb.
-She made a cake to us.|make sth for sb.
+A letter was sent to all our clients.|Chose en sujet, avec to.
-A letter was sent all our clients.|Il manque to.
+My parents bought me a bike.|Personne juste après le verbe, sans préposition.
-My parents bought to me a bike.|bought me a bike, ou bought a bike for me.
+We were told the truth.|Personne en sujet.
-Us were told the truth.|Sujet : We.`)]},
...voc({t:'La table : les mots voisins',x:tm(`chop=hacher, couper en morceaux;slice=couper en tranches;grate=râper|First, [chop] the onion into small pieces.|Could you [slice] the bread, please? We need twelve pieces.|I like to [grate] some cheese over my pasta.
bake=cuire au four (pain, gâteau);fry=frire;roast=rôtir;boil=faire bouillir|I'm going to [bake] a chocolate cake.|You must [boil] the water before you add the pasta.|Shall I [fry] your egg in butter?|We always [roast] a whole chicken on Sundays.
cook=un cuisinier ou une cuisinière, la personne;cooker=une cuisinière, l'appareil;chef=un chef de cuisine|My brother is a good [cook]: his soups are famous in the family.|Something is burning: turn off the [cooker]!|The head [chef] of this restaurant has won two awards.
oven=le four;grill=le gril;hob=les plaques de cuisson|Put the cake in the [oven] for forty minutes.|There are three saucepans on the [hob].|Put the steaks under the [grill] for five minutes.
kitchen=la cuisine, la pièce;cuisine=la cuisine, la gastronomie|They're having breakfast in the [kitchen].|This guide is about Italian [cuisine].
lunch=le déjeuner;dinner=le repas principal, le soir|I usually have a sandwich for [lunch], around noon.|We had a candlelit [dinner] last night.
plate=une assiette;bowl=un bol;saucer=une soucoupe;dish=un plat|Would you like a [bowl] of soup?|She put the cup back on its [saucer].|He put two slices of meat on his [plate].|Paella is a famous Spanish [dish].
vegetarian=qui ne mange pas de viande;vegan=qui ne consomme aucun produit animal;vegetable=un légume|He's [vegan]: he doesn't even eat eggs or cheese.|She's [vegetarian], but she eats eggs and cheese.|The carrot is my favourite [vegetable].
fast food=la restauration rapide;takeaway=un plat à emporter|I don't want to cook: let's order a [takeaway].|Burgers and chips are typical [fast food].
kettle=une bouilloire;teapot=une théière|Fill the [kettle] and switch it on.|She poured the tea from a silver [teapot].
freezer=un congélateur;fridge=un réfrigérateur|Put the milk back in the [fridge].|Ice cream must be kept in the [freezer].
frozen=congelé;freezing=glacial|Close the window: it's [freezing] in here!|There are some [frozen] peas in the freezer.
mix=mélanger;stir=remuer, avec une cuillère;whisk=fouetter|You have to [whisk] the egg whites until they are stiff.|Don't forget to [stir] your coffee: the sugar is at the bottom.|If you [mix] blue and yellow, you get green.
soft drink=une boisson sans alcool;fizzy drink=une boisson gazeuse|I don't like bubbles, so I never order a [fizzy drink].|She's driving, so she'd like a [soft drink], not a beer.
menu=la carte du restaurant;catalogue=un catalogue|There are three fish dishes on the [menu].|I ordered this lamp from a [catalogue].`)},
{t:'repas et visites',x:pv(`come round / go round=passer chez quelqu'un|Would you like to * for dinner on Friday?
drop in on=passer à l'improviste chez|Let's * Anna: she lives just here.
go off=se gâter, pour un aliment|Milk can * quickly in hot weather.
go on=continuer|Please *: I'm listening.
keep on=continuer à (+ -ing)|If you * eating like that, you'll be ill.
leave out=omettre|You can * the garlic if you don't like it.
put off=dégoûter, dissuader|The smell may * some people, but this cheese is delicious.
run into=croiser par hasard|I often * old friends at the market.
run out of=ne plus avoir de|We're going to * milk: can you buy some?
take to=prendre goût à|It took me a while, but I'm starting to * Indian food.
try out=essayer, tester|I'd like to * a new recipe tonight.
turn out=s'avérer, tourner bien ou mal|Don't worry: everything will * fine.
turn up=arriver, souvent à l'improviste|You can't just * without calling first.`,`<p>Un quatorzième s'emploie surtout au continu : <i>It's <b>getting on for</b> midnight</i>, il est presque minuit.</p>`)},
pa(`She complimented me * my cooking.|on|compliment sb <b>on</b> sth
Who's going to * the washing-up?|do|<b>do</b> the washing-up ; <b>wash</b> the dishes
Could you * the table? Dinner is almost ready.|lay / set|<b>lay / set</b> the table ; <b>clear</b> the table
The fridge is full * vegetables.|of|full <b>of</b> ; filled <b>with</b>
The bowl was filled * fruit.|with|full <b>of</b> ; filled <b>with</b>
Please * a note of our new address.|make / take|<b>make / take</b> a note of ; note sth <b>down</b>
Shall we go out * a meal?|for|go out <b>for</b> a meal
Let's drink * the health of the new couple!|to|drink <b>to</b> sb's health
I associate this smell * my grandmother's kitchen.|with|associate sth <b>with</b>
It's hard to choose * these two desserts.|between|choose <b>between</b> ; choose <b>to</b> do
The soup is lacking * flavour.|in|lacking <b>in</b> ; a lack <b>of</b> ; lack sth
There's a lack * fresh fruit in his diet.|of|lacking <b>in</b> ; a lack <b>of</b> ; lack sth
He is regarded * one of the best chefs in the country.|as|regard sb <b>as</b>
I suggest * (go) out for dinner.|going|suggest <b>doing</b>, suggest <b>that</b> ; jamais suggest to do
What are you waiting *?|for|wait <b>for</b> sb, sth ; wait and see
I only wear this suit on special *.|occasions|on a special <b>occasion</b>
He * to eat too fast.|tends|<b>tend</b> to do : avoir tendance à
Are you willing * work on Sundays?|to|willing <b>to</b> do : disposé à`),
wf(`ANXIOUS|She waited * for the results.|anxiously|anxiously, anxiety
APPRECIATE|We gave her flowers to show our *.|appreciation|(un)appreciative(ly), appreciation
CONTAIN|Put the rest of the soup in a plastic *.|container|container, content(s)
CREATE|This chef is famous for her *.|creativity / creations|creative(ly), creation, creativity, creator
DISGUST|This milk has gone off: it tastes *.|disgusting|disgusting, disgusted
GROW|The * of online sales has been spectacular.|growth|growth, grown-up, growing, grown, home-grown, grower
MIX|Pour the * into a large bowl.|mixture|mixed, mixture, mixer
ORIGIN|The restaurant was * a factory.|originally|(un)original(ly), originate, originator
PREPARE|The * of this meal took six hours.|preparation|preparation, preparatory, (un)prepared
SAFE|Food * is our first concern.|safety|unsafe, (un)safely, safety, save, saviour, saver
SURPRISE|The meal was * cheap for such a good restaurant.|surprisingly|(un)surprising(ly), surprised
SWEET|Honey is a natural *.|sweetener|sweetly, sweetener, sweetness
THOROUGH|Wash your hands * before you cook.|thoroughly|thoroughly, thoroughness`))],
cas:[{t:'Le traiteur du séminaire',x:`<p>Tu organises à Bruxelles un séminaire de quarante personnes, dont six viennent de Dublin. Un traiteur anglophone t'envoie sa présentation.</p><p><i>All our meals are prepared on the day by our own chefs. Vegetables are bought from local farms, and nothing is frozen. The food is delivered two hours before the meal and the tables are laid by our staff. Last year we were awarded a prize for our vegan menu. Allergies must be reported five days before the event.</i></p>`,
 et:[M("Coche ce que le texte affirme.","+Your team does not have to lay the tables. :: <i>the tables are laid by our staff</i>.","-The vegetables are kept in a freezer. :: <i>nothing is frozen</i> : rien n'est congelé.","+You have to tell them about allergies in advance. :: <i>must be reported five days before</i>.","+The company received a prize last year. :: <i>we were awarded a prize</i> : on nous a décerné un prix.","-The meals are cooked the day before. :: <i>prepared on the day</i> : le jour même."),
 T("Réécris au passif : <i>They will deliver the meals at noon.</i> → <i>The meals ______ at noon.</i>","will be delivered","Futur passif : <i>will be</i> + participe.",{err:[["will deliver","Ce serait la voix active : les repas livreraient eux-mêmes."],["are delivered","Garde le futur : <i>will be delivered</i>."]]}),
 T("« Nous faisons préparer le repas par un traiteur. » <i>We ______ (have / the meal / prepare) by a caterer.</i>","are having the meal prepared|have the meal prepared","<i>have</i> + objet + participe. Pour un événement prévu, le present continuous est le plus naturel.",{err:[["are having prepared the meal","L'objet se place avant le participe : <i>the meal prepared</i>."],["have prepared the meal","Present perfect : vous l'auriez préparé vous-mêmes."]]}),
 T("<i>People say that this caterer is the best in Brussels.</i> → <i>This caterer ______ the best in Brussels.</i>","is said to be","Fait présent : <i>is said to</i> + base.",{err:[["said to be","Il manque <i>is</i>."],["is said to have been","Cela placerait le fait dans le passé."]]}),
 Q("Une invitée ne consomme aucun produit d'origine animale. Tu écris :","One guest is vegan. :: Aucun produit animal.","One guest is vegetarian. :: Pas de viande, mais œufs et fromage possibles.","One guest is a vegetable. :: Un légume. À éviter."),
 M("Coche les phrases <b>fautives</b> de ton brouillon.","+Two guests are lacking of time. :: <i>lack sth</i> : <i>Two guests lack time</i>.","+I suggest to serve the soup first. :: <i>I suggest serving</i>, ou <i>I suggest that you serve</i>.","-The room can be used from ten o'clock. :: Correct : modal + <i>be</i> + participe.","+The bill will be payed in June. :: <i>pay, paid, paid</i> : <i>will be paid</i>.","-We were told that you also offer soft drinks. :: Correct : personne en sujet."),
 R("Rédige la commande : 80 à 100 mots. Nombre de personnes, date, horaire, régimes et allergies, service attendu, demande de confirmation.",["au moins trois passifs, à des temps différents","le bon mot pour les régimes : <i>vegan, vegetarian</i>","<i>suggest</i> + -ing ou <i>that</i>, s'il est employé","les horaires avec <i>at</i>, la date avec <i>on</i>","une demande de confirmation polie"],"<i>Dear Sir or Madam,<br>I would like to order a lunch for forty people on 12 March. The meal should be served at 12.30, so the food must be delivered before 10.30. We were told that the tables are laid by your staff: could you confirm this? Three guests are vegetarian and one is vegan. One person is allergic to nuts, so no nuts can be used in any dish. We suggest serving soft drinks and water only. The bill will be paid within thirty days. Could you please confirm the price by Friday?<br>Yours faithfully,</i>")],
 fin:"Le passif sert à écrire une consigne sans accuser personne : <i>the food must be delivered before 10.30</i>. Le causatif dit que tu paies quelqu'un pour le faire."}]},
/* ---------------------------------------------------------------- 9 */
{id:'a9',ref:'Units 17-18',t:'-ing ou infinitif ; apprendre',but:"Savoir quelle forme chaque verbe impose au suivant, et quand le choix change le sens.",
n:[
{t:'Verbe + -ing, ou verbe + to',
 av:Q("<i>I look forward to ______ from you.</i>","hearing :: Ici <i>to</i> est une préposition : elle est suivie d'un nom ou d'un verbe en -ing.","hear :: Ce <i>to</i> n'est pas la marque de l'infinitif.","be heard :: Passif sans raison : c'est toi qui recevras des nouvelles."),
 c:`<p>Le premier verbe décide de la forme du second.</p>${tab(['+ <b>-ing</b>','+ <b>to</b> + base'],[['après <b>toute préposition</b> : <i>interested in joining, good at drawing</i>','verbes d\'<b>intention, de décision, d\'effort</b>'],['<i>admit, avoid, delay, deny, enjoy, fancy, feel like, finish, give up, keep (on), mind, miss, postpone, practise, put off, resist, risk, suggest</i>','<i>afford, agree, arrange, attempt, choose, decide, expect, fail, hope, manage, offer, plan, pretend, promise, refuse, seem, tend, want, would like</i>'],['<i>I can\'t help laughing. I can\'t stand people talking during films.</i>','avec un objet : <i>My parents want <b>me to study</b> law.</i>']])}<ul><li><i>look forward <b>to</b>, be used <b>to</b>, object <b>to</b></i> : <i>to</i> est une préposition, donc -ing.</li><li><i>begin, start, continue, hate, prefer, can't stand</i> acceptent les deux, avec le même sens.</li></ul><p class="ex"><i>Would you mind ___ (close) the door?</i> <i>mind</i> est dans la liste -ing : <b>closing</b>. <i>She managed ___ (finish).</i> <i>manage</i> : effort, <b>to finish</b>.</p><p class="pg"><i>suggest</i> refuse l'infinitif : ✗ <i>I suggest to go</i> → <i>I suggest <b>going</b></i>, ou <i>I suggest <b>that we go</b></i>.</p>`,
 q:[(()=>{const I=li(`admit|admettre
appreciate|apprécier
avoid|éviter
can't help|ne pas pouvoir s'empêcher de
delay|retarder
deny|nier
dislike|ne pas aimer
enjoy|aimer
escape|échapper à
fancy|avoir envie de
feel like|avoir envie de
finish|finir
give up|arrêter
involve|impliquer
keep on|continuer à
mention|mentionner
mind|voir un inconvénient à
miss|regretter l'absence de
postpone|reporter
practise|s'entraîner à
put off|remettre à plus tard
resist|résister à
risk|risquer
suggest|suggérer`),V=li(`afford|avoir les moyens de
agree|accepter
appear|sembler
arrange|prévoir
attempt|tenter
choose|choisir
decide|décider
expect|s'attendre à
fail|ne pas réussir à
happen|se trouver
hope|espérer
manage|réussir à
offer|proposer
plan|prévoir
prepare|se préparer à
pretend|faire semblant de
promise|promettre
refuse|refuser
seem|sembler
tend|avoir tendance à
want|vouloir
would like|aimer, au conditionnel`);return X(()=>{const n=ri(2,4);return K("Quelle forme suit chaque verbe ?","-ing|to + base",...sh(I).slice(0,n).map(([v,s])=>`0 <b>${v}</b> (${s}) :: ${en(v+' doing')}.`),...sh(V).slice(0,6-n).map(([v,s])=>`1 <b>${v}</b> (${s}) :: ${en(v+' to do')}.`))})})(),
 tr("Mets le verbe à la forme correcte.",`She avoided * (answer) the question.|answering|avoid + -ing.
They decided * (sell) the house.|to sell|decide + to + base.
I'm interested in * (join) the club.|joining|Après une préposition : -ing.
Would you mind * (close) the door?|closing|mind + -ing.
He refused * (sign) the contract.|to sign|refuse + to + base.
I look forward to * (hear) from you.|hearing|to est ici une préposition : -ing.
She managed * (finish) on time.|to finish|manage + to + base.
We can't afford * (buy) a new car.|to buy|afford + to + base.
I suggest * (meet) on Friday.|meeting|suggest + -ing, jamais l'infinitif.
He denied * (break) the window.|breaking / having broken|deny + -ing.
I expect * (receive) an answer by Monday.|to receive|expect + to + base.
They object to * (pay) twice.|paying|object to : to est une préposition.
He promised * (call) me back.|to call|promise + to + base.
I couldn't help * (laugh) when he fell off his chair.|laughing|can't help + -ing.
Have you finished * (use) the printer?|using|finish + -ing.
My parents want me * (study) law.|to study|want + objet + to + base.`),
 ju(`+I'm looking forward to meeting you.|to est une préposition.
-I'm looking forward to meet you.|to meeting you.
+She suggested going by train.|suggest + -ing.
-She suggested to go by train.|suggested going, ou suggested that we go.
+I can't stand people talking during films.|can't stand + objet + -ing.
-He enjoys to cook.|enjoy + -ing : He enjoys cooking.
+He pretended to be ill.|pretend + to + base.
-We hope seeing you soon.|hope + to + base : We hope to see you soon.
+It started raining. / It started to rain.|start accepte les deux, même sens.
-I want that you help me.|want + objet + to + base : I want you to help me.
+She's good at solving problems.|Préposition + -ing.
-He gave up to smoke.|give up + -ing : He gave up smoking.`)]},
{t:'let, make, see : la base, sans to',
 av:Q("<i>My boss made me work late. I was made ______ late.</i>","to work :: Au passif, <i>make</i> reprend <i>to</i>.","work :: Correct à l'actif seulement : <i>made me work</i>.","working :: <i>make</i> ne se construit pas avec -ing."),
 c:`${tab(['Structure','Exemple'],[['<b>let, make, help</b> + objet + <b>base</b>','<i>My boss let me leave early. She made us wait.</i>'],['<b>see, hear</b> + objet + <b>base</b> : action complète','<i>I saw him cross the road.</i> (du début à la fin)'],['<b>see, hear</b> + objet + <b>-ing</b> : action en cours','<i>I saw him crossing the road.</i> (j\'en ai vu une partie)'],['passif de <b>make, see, hear</b> : <b>to</b> + base','<i>He was made to apologise.</i>']])}<p>Avec les autres verbes, l'objet est suivi de <b>to</b> : <i>want me to go, ask him to wait, encourage them to try, expect us to pay.</i></p><p class="ex"><i>They made him apologise.</i> Au passif : <i>He was made <b>to</b> apologise.</i></p><p class="pg">« Laisse-moi t'aider » : <i>Let me help you</i>, jamais ✗ <i>Let me to help you</i>. Et <i>let</i> n'a pas de passif : on dit <i>We were allowed to leave</i>.</p>`,
 q:[tr("Mets le verbe à la forme correcte.",`My boss let me * (leave) early yesterday.|leave|let + objet + base.
She made us * (wait) for an hour.|wait|make + objet + base.
He was made * (apologise) in front of everyone.|to apologise / to apologize|Passif de make : to + base.
I saw him * (cross) the road from one side to the other.|cross|Action vue du début à la fin : base.
When I looked out, he was in the middle of the street. I saw him * (cross) the road.|crossing|Action en cours : -ing.
Could you help me * (carry) these boxes?|carry / to carry|help + objet + base ; to est aussi accepté.
They don't let visitors * (take) photos.|take|let + objet + base.
She expects us * (pay) in advance.|to pay|expect + objet + to + base.
We were made * (wait) outside in the rain.|to wait|Passif de make : to + base.
The teacher encouraged us * (ask) questions.|to ask|encourage + objet + to + base.
Let me * (help) you with that suitcase.|help|let + objet + base.
The noise made me * (jump).|jump|make + objet + base.`),
 tr("Reformule sans changer le sens.",`They made him pay for the damage. He * for the damage.|was made to pay|Passif de make : to + base.
My parents didn't allow me to go out. My parents didn't let me *.|go out|let + objet + base.
My boss allowed me to leave early. My boss * early.|let me leave|let + objet + base. Let, let, let.
We had to wear a tie: it was the head teacher's rule. The head teacher * a tie.|made us wear|make + objet + base.
Someone saw the man enter the building. The man * the building.|was seen to enter / was seen entering|Passif de see : to + base.
“Please wait here,” she told me. She asked * there.|me to wait|ask + objet + to + base.`),
 ju(`+Let me explain.|let + objet + base.
-Let me to explain.|Let me explain.
+She made me laugh.|make + objet + base.
-She made me to laugh.|À l'actif, pas de to : She made me laugh.
+He was made to leave the room.|Passif de make : to + base.
-He was made leave the room.|Au passif : was made to leave.
+I heard them arguing all evening.|Action en cours : -ing.
-They let us to use the pool.|let + objet + base : let us use.
+I want them to listen.|want + objet + to + base.
-I'd like that you call me.|I'd like you to call me.`)]},
{t:'-ing ou to : quand le sens change',
 av:Q("<i>He stopped to buy a paper.</i> Qu'a-t-il fait ?","il s'est arrêté pour acheter un journal :: <i>stop to do</i> : s'arrêter afin de.","il a cessé d'acheter un journal :: Ce serait <i>He stopped buying a paper</i>.","il a oublié d'acheter un journal :: Ce serait <i>He forgot to buy</i>."),
 c:`${tab(['Verbe','+ -ing','+ to + base'],[['<b>remember, forget</b>','souvenir : <i>I remember meeting her in 2015.</i>','action à faire : <i>Remember to lock the door.</i>'],['<b>stop</b>','cesser : <i>He stopped smoking.</i>','s\'arrêter pour : <i>He stopped to buy a paper.</i>'],['<b>try</b>','tester : <i>Try restarting the computer.</i>','faire un effort : <i>I tried to open the jar.</i>'],['<b>regret</b>','un fait passé : <i>I regret shouting at him.</i>','annonce formelle : <i>We regret to inform you…</i>'],['<b>mean</b>','impliquer : <i>Moving means leaving my friends.</i>','avoir l\'intention : <i>I didn\'t mean to hurt you.</i>'],['<b>go on</b>','continuer : <i>He went on talking.</i>','passer à la suite : <i>She went on to become a doctor.</i>'],['<b>like</b>','plaisir : <i>I like swimming.</i>','habitude jugée utile : <i>I like to check my emails early.</i>']])}<p class="ex">Repère le temps. <b>-ing</b> regarde en arrière ou décrit l'activité ; <b>to</b> regarde vers l'avant. <i>Don't forget ___ (post) the letter</i> : encore à faire, <b>to post</b>.</p><p class="pg"><i>We regret to inform you</i> annonce une mauvaise nouvelle. <i>We regret informing you</i> dirait que tu regrettes de l'avoir annoncée.</p>`,
 q:[tr("Mets le verbe à la forme correcte. Le contexte décide.",`Remember * (lock) the door when you leave.|to lock|Action à faire : remember to do.
I remember * (meet) her in 2015: she was wearing a red hat.|meeting|Souvenir : remember doing.
He stopped * (smoke) five years ago, and he feels much better.|smoking|Cesser : stop doing.
We stopped * (buy) some petrol, then we drove on.|to buy|S'arrêter pour : stop to do.
The screen is frozen? Try * (restart) the computer: it sometimes helps.|restarting|Tester une solution : try doing.
I tried * (open) the jar, but I wasn't strong enough.|to open|Faire un effort : try to do.
We regret * (inform) you that the position has been filled.|to inform|Annonce formelle : regret to do.
I regret * (shout) at him yesterday. I'm sorry now.|shouting / having shouted|Fait passé : regret doing.
Moving abroad means * (leave) my friends.|leaving|Impliquer : mean doing.
I'm so sorry: I didn't mean * (hurt) you.|to hurt|Avoir l'intention : mean to do.
After law school, she went on * (become) a judge.|to become|Étape suivante : go on to do.
He went on * (talk) although nobody was listening.|talking|Continuer : go on doing.
I'll never forget * (see) the sea for the first time.|seeing|Souvenir : forget doing.
Don't forget * (post) the letter on your way home.|to post|Action à faire : forget to do.`),
 qt("Que veut dire la phrase ?",`I forgot to call him. = *|I didn't call him. :: L'action restait à faire et n'a pas été faite.|I called him, but I don't remember it. :: Ce serait <i>I forgot calling him</i>.|I don't want to call him. :: Rien ne le dit.
She stopped talking to her sister. = *|They no longer speak. :: <i>stop doing</i> : cesser.|She paused in order to talk to her sister. :: Ce serait <i>She stopped to talk</i>.|She tried to talk to her sister. :: Ce serait <i>tried to talk</i>.
I remember locking the door. = *|I locked it, and I can see it in my mind. :: Souvenir : <i>remember doing</i>.|I must not forget to lock it. :: Ce serait <i>I must remember to lock it</i>.|I never lock it. :: Contresens.
This job means travelling a lot. = *|It involves a lot of travelling. :: <i>mean doing</i> : impliquer.|I intend to travel a lot. :: Ce serait <i>I mean to travel</i>.|I used to travel a lot. :: Rien n'indique le passé.
Have you tried taking an aspirin? = *|It's a suggestion: it might help. :: <i>try doing</i> : tester une solution.|Was it difficult to take it? :: Ce serait <i>tried to take</i>.|Did you forget to take it? :: Ce serait <i>forget to take</i>.`),
 ju(`+Remember to bring your passport tomorrow.|Action à faire.
-Remember bringing your passport tomorrow.|tomorrow : action à faire, donc to bring.
+I regret telling him the truth last week.|Fait passé.
-I'll never forget to meet you that first day.|Souvenir : forget meeting.
+He stopped to answer the phone, then he went on working.|S'arrêter pour, puis continuer.
-I stopped to eat meat two years ago: I'm vegetarian.|Cesser : I stopped eating meat.
+Sorry, I didn't mean to interrupt you.|Intention.
-Sorry, I didn't mean interrupting you.|Intention : mean to interrupt.
+Have you tried switching it off and on again?|Tester une solution.
-We regret informing you that your flight is cancelled.|Annonce formelle : We regret to inform you.`)]},
{t:'Préférer, conseiller, dire dans quel but',
 av:Q("<i>I'd rather you ______ anyone.</i> (« Je préférerais que tu ne le dises à personne »)","didn't tell :: <i>would rather</i> + une autre personne + <b>prétérit</b>, même pour le futur.","don't tell :: Le présent n'est pas possible après <i>I'd rather you</i>.","not tell :: Sans autre personne seulement : <i>I'd rather not tell anyone</i>.","won't tell :: Pas de <i>will</i> ici."),
 c:`${tab(['Construction','Exemple'],[['<b>prefer</b> A <b>to</b> B, en général','<i>I prefer tea to coffee. I prefer walking to driving.</i>'],['<b>would prefer to</b> + base, cette fois-ci','<i>I\'d prefer to stay in tonight rather than go out.</i>'],['<b>would rather</b> + base + than + base','<i>I\'d rather walk than take the bus.</i>'],['<b>would rather</b> + personne + <b>prétérit</b>','<i>I\'d rather you didn\'t tell anyone.</i>'],['<b>had better</b> + base : conseil','<i>You\'d better take an umbrella. You\'d better not be late.</i>'],['but : <b>to, in order to, so as to</b> + base','<i>She left early so as to catch the train.</i>'],['but : <b>so (that)</b> + phrase','<i>I wrote it down so that I wouldn\'t forget.</i>'],['but négatif : <b>in order not to, so as not to</b>','<i>I left early so as not to miss the bus.</i>']])}<p class="ex">« Tu ferais mieux de partir. » <i>had better</i> + base : <i>You<b>'d better go</b></i>. Le <i>'d</i> vaut <i>had</i>, mais le sens est présent.</p><p class="pg">Pas de <i>to</i> après <i>would rather</i> ni après <i>had better</i>. Et le but négatif ne s'exprime pas par <i>not to</i> seul : ✗ <i>I ran not to be late</i> → <i>so as not to be late</i>.</p>`,
 q:[tr("Complète la phrase.",`I prefer tea * coffee.|to|prefer A to B, jamais than.
I prefer * (walk) to driving.|walking|Préférence générale : -ing + to + -ing.
I'd rather * (walk) than take the bus.|walk|would rather + base.
I'd prefer * (stay) in tonight.|to stay|would prefer + to + base.
I'd rather you * (not / tell) anyone.|did not tell|would rather + personne + prétérit.
You'd better * (take) an umbrella: it's going to rain.|take|had better + base.
You'd better * (not / be) late again!|not be|had better not + base.
She left early so as * (not / miss) the bus.|not to miss|so as not to + base.
I wrote it down so that I * (not / forget). (would)|would not forget|so that + sujet + would, après un verbe au passé.
I'd rather * (not / go) out tonight.|not go|would rather not + base.
We'd rather he * (come) on Tuesday.|came|would rather + personne + prétérit.`),
 tr("Reformule sans changer le sens.",`I would prefer to eat at home. I'd rather * at home.|eat|would rather + base.
It would be a good idea to call a lawyer. You'd better * a lawyer.|call|had better + base.
Please don't open the window. I'd rather you * the window.|did not open|would rather + personne + prétérit.
I like trains more than planes. I prefer trains * planes.|to|prefer A to B.
She whispered because she didn't want to wake the baby. She whispered so * to wake the baby.|as not|so as not to + base.
He works at night because he wants to study during the day. He works at night in * study during the day.|order to|in order to + base.
I'll leave a note so as not to worry them. I'll leave a note so * they don't worry.|that|so that + phrase.
It would be a bad idea to be late. You'd better * late.|not be|had better not + base.`),
 ju(`+I'd rather stay at home than go out.|would rather + base + than + base.
-I'd rather to stay at home.|Pas de to après would rather.
+You'd better not touch that.|had better not + base.
-You'd better to leave now.|Pas de to après had better.
+I prefer reading to watching TV.|-ing + to + -ing.
-I prefer reading than watching TV.|prefer A to B.
+She'd rather I drove.|would rather + personne + prétérit.
-I'd rather you don't smoke here.|I'd rather you didn't smoke here.
+We left early so as not to be late.|But négatif.
-We left early not to be late.|so as not to, ou in order not to.`)]},
...voc({t:'Les études : les mots voisins',x:tm(`take=passer un examen;pass=réussir un examen|I'm going to [take] my driving test tomorrow: wish me luck!|She worked so hard that I'm sure she'll [pass] the exam.
prefect=un élève responsable;pupil=un élève;student=un étudiant|The [prefect] makes sure that the younger children behave in the corridor.|She's a law [student] at university.|Every [pupil] in this primary school has a tablet.
read=lire;study=étudier|Did you [read] the article I sent you?|I must [study] hard for my exams.
qualifications=les diplômes;qualities=les qualités personnelles|Patience and honesty are her best [qualities].|You need the right [qualifications], such as a degree in law, to get this job.
lesson=un cours, une séance;subject=une matière|History is my favourite [subject].|My piano [lesson] lasts forty minutes.
achieve=accomplir, obtenir par son travail;reach=atteindre un lieu, un niveau, un accord|If we leave now, we'll [reach] Namur before dark.|She worked for years to [achieve] her ambition.
test=un contrôle, court;exam=un examen|We have a ten-minute spelling [test] every Friday.|The final [exam] lasts four hours and covers the whole year.
count=compter;measure=mesurer|You should [measure] the window before you buy curtains.|Can you [count] from one to ten in Dutch?
task=une tâche;effort=un effort|If you make an [effort], you'll succeed.|The first [task] on my list is to answer the emails.
primary=primaire;secondary=secondaire|She teaches six-year-olds in a [primary] school.|After primary school, pupils go to a [secondary] school.
degree=un diplôme universitaire;certificate=un certificat;results=les résultats|She has a [degree] in physics from the University of Leeds.|The exam [results] will be published on Friday.|At the end of the first-aid course, you'll receive a [certificate].
know=savoir, connaître;recognise=reconnaître|He had shaved off his beard, so I didn't [recognise] him.|Do you [know] the answer?
colleague=un collègue de travail;classmate=un camarade de classe|A [classmate] lent me her notes from the history lesson.|I had lunch with a [colleague] from the accounts department.
speak=parler une langue, s'exprimer (plus formel);talk=discuter, bavarder|How many languages do you [speak]?|The children at the back of the class [talk] to each other all the time.
teach=enseigner;learn=apprendre|My mother is going to [teach] me to swim.|I want to [learn] how to cook.`,`<p>Le piège classique : « passer un examen » se dit <b>take</b> (ou <i>sit, do</i>) <i>an exam</i>. <b>pass</b> an exam, c'est le <b>réussir</b>. <i>high school</i> est le terme américain pour l'école secondaire.</p>`)},
{t:'les études',x:pv(`catch on=comprendre, saisir|He's very quick: he'll soon *.
come round to / come around to=se laisser convaincre par|At first she hated the idea, but she'll * it.
cross out=barrer, rayer|If you make a mistake, just * the word.
dawn on=venir à l'esprit de|It will soon * him that he was wrong.
deal with=gérer, traiter|Who's going to * this complaint?
drop out of=abandonner ses études|He wants to * university and start a company.
get at=vouloir dire|What are you trying to *? I don't understand.
get on with=continuer un travail|Stop talking and * your work!
give in=céder|The children begged for sweets, but I didn't *.
keep up with=suivre le rythme de|The lessons go so fast that I can't * the others.
sail through=réussir facilement|She's so well prepared that she'll * the exam.
set out=exposer clairement|You should * your main ideas in the introduction.
think over=réfléchir à|It's a big decision: I need to * your offer.`)},
pa(`Please pay * to the instructions.|attention|pay <b>attention</b> to ; attract, draw sb's attention
I'd like to draw your attention * this problem.|to|draw sb's attention <b>to</b>
Let's * a break: we've been working for two hours.|have / take|<b>have / take</b> a break
Have you * your homework yet?|done|<b>do</b> your homework
I can't decide: I still haven't made * my mind.|up|make <b>up</b> your mind ; change your mind ; be <b>in</b> two minds
* my opinion, this exercise is too easy.|In|<b>in</b> my opinion
There's no * in arguing with him.|point|there's no <b>point</b> in doing ; see the point of
This sentence doesn't * sense.|make|<b>make</b> sense ; make sense <b>of</b> sth
I'd like to * a suggestion: let's start earlier.|make|<b>make</b> a suggestion ; accept a suggestion
She is capable * doing better.|of|capable <b>of</b> doing ; able <b>to</b> do
I admire her * her courage.|for|admire sb <b>for</b>
He's always boasting * his results.|about / of|boast <b>about / of</b>
We congratulated her * her success.|on|congratulate sb <b>on</b>
He succeeded * passing the exam.|in|succeed <b>in</b> doing ; manage <b>to</b> do
This film isn't suitable * young children.|for|suitable <b>for</b>
Your handwriting is similar * mine.|to|similar <b>to</b>
You learn best * doing.|by|learn <b>by</b> doing ; learn <b>about</b> ; learn <b>to</b> do
He failed * answer the last question.|to|fail <b>to</b> do`),
wf(`ATTEND|* at these lectures is compulsory.|Attendance|attention, (in)attentive(ly), attendance, attendant
BEHAVE|The teacher complained about his bad *.|behaviour / behavior|behaviour
EDUCATE|A good * opens many doors.|education|education, educator, educational(ly)
FAIL|His * in the exam surprised everybody.|failure|failure, failing
IMPROVE|There has been a clear * in your results.|improvement|improvement, improved
INTENSE|She studied * for three weeks.|intensely / intensively|intensity, intensify, intensely
LITERATE|Some adults are *: they can't read or write.|illiterate|illiterate, (il)literacy, literature
REASON|The price is very *: only ten euros.|reasonable|(un)reasonable, (un)reasonably, reasoning
REVISE|My exam is tomorrow: I must do some *.|revision|revision, revised
SCHOLAR|She won a * to study in Cambridge.|scholarship|scholarship, scholarly, scholastic
SOLVE|We finally found a * to the problem.|solution|solution, (un)solvable
STUDY|He's a very * boy: he's always in the library.|studious|student, studies, studious
THINK|It was very * of you to send flowers.|thoughtful|thought, (un)thinkable, thoughtful, thoughtless
UNDERSTAND|His reaction is *: he's exhausted.|understandable|(mis)understanding, understandable, understandably
CERTIFY|You'll get a * at the end of the course.|certificate|certificate, certified`))],
cas:[{t:'Le plan de formation',x:`<p>Une entreprise de Namur veut former son personnel à l'anglais. L'école retenue, à Leeds, confirme son offre. Le fichier est arrivé abîmé : six verbes sont à remettre à la bonne forme.</p><p><i>Thank you for your call. I would like (1) ______ (offer) you two options. If your employees enjoy (2) ______ (work) in groups, we suggest (3) ______ (choose) the evening course. If they would rather (4) ______ (study) alone, the online course is more suitable. We never make anyone (5) ______ (take) a test on the first day. We look forward to (6) ______ (hear) from you.</i></p>`,
 et:[T("Trous 1, 2 et 3 : écris les trois formes, dans l'ordre, séparées par une virgule.","to offer working choosing","<i>would like <b>to offer</b>, enjoy <b>working</b>, suggest <b>choosing</b></i>.",{err:[["to offer working to choose","<i>suggest</i> refuse l'infinitif : <i>choosing</i>."],["to offer to work choosing","<i>enjoy</i> + -ing : <i>working</i>."],["offering working choosing","<i>would like</i> + <i>to</i> + base."]]}),
 T("Trous 4, 5 et 6 : écris les trois formes, dans l'ordre, séparées par une virgule.","study take hearing","<i>would rather <b>study</b>, make anyone <b>take</b>, look forward to <b>hearing</b></i>.",{err:[["study take hear","Dans <i>look forward to</i>, <i>to</i> est une préposition : <i>hearing</i>."],["to study take hearing","<i>would rather</i> + base, sans <i>to</i>."],["study to take hearing","<i>make</i> + objet + base, sans <i>to</i>."]]}),
 Q("<i>We never make anyone take a test on the first day.</i> Que propose l'école le premier jour ?","aucun test obligatoire :: <i>make sb do</i> : obliger à faire.","aucun examen réussi :: <i>take a test</i> signifie le passer, pas le réussir.","un test facultatif dont les résultats comptent :: Le texte ne parle pas de résultats."),
 T("La directrice écrit : <i>We had better ______ (not / wait) until June.</i>","not wait","<i>had better not</i> + base.",{err:[["not to wait","Pas de <i>to</i> après <i>had better</i>."],["not waiting","<i>had better</i> + base."]]}),
 M("Coche les phrases <b>fautives</b> de la réponse.","+Some employees stopped to learn English at school. :: Cesser : <i>stopped learning</i>.","-I'd rather the course started in March. :: Correct : <i>would rather</i> + sujet + prétérit.","+Everybody will pass the test on 3 March; we hope that many will succeed. :: Passer un test : <i>take the test</i>. <i>pass</i> signifie le réussir.","-They all have good qualifications, but they lack practice. :: Correct : <i>qualifications</i>, les diplômes.","+We chose the evening course for not to disturb the work. :: But négatif : <i>so as not to disturb</i>."),
 Q("La directrice veut dire qu'elle se souvient d'avoir déjà travaillé avec l'école.","I remember working with you in 2024. :: Souvenir : <i>remember</i> + -ing.","I remember to work with you in 2024. :: <i>remember to do</i> : ne pas oublier de faire.","I remember me working with you. :: <i>remember</i> n'est pas pronominal."),
 R("Rédige la réponse de la directrice : 80 à 100 mots. Remercier, choisir une option, justifier par un but, exprimer une préférence sur le calendrier, conclure.",["un verbe de la liste -ing et un verbe de la liste <i>to</i>, bien construits","une préférence avec <i>would rather</i> ou <i>would prefer</i>","un but avec <i>in order to, so as to</i> ou <i>so that</i>","<i>take</i> et <i>pass</i> correctement distingués","<i>look forward to</i> + -ing"],"<i>Dear Mr Hill,<br>Thank you for sending us your offer. After discussing it with our staff, we have decided to choose the evening course. Most employees enjoy working in groups, and they want to practise speaking. We would rather the course started in March, so that everyone can take the test before the summer. We hope that they will all pass it. Could you please send us the timetable? We had better book a room now, so as not to have any problems later.<br>We look forward to hearing from you.<br>Yours sincerely,</i>")],
 fin:"Le français a une seule forme après un verbe : l'infinitif. L'anglais en a trois : -ing, <i>to</i> + base, base seule. C'est le premier verbe, pas le sens français, qui décide."}]},
/* ---------------------------------------------------------------- 10 */
{id:'a10',ref:'Units 19-20',t:'Questionner ; l\'environnement',but:"Poser une question directe, la vérifier avec un tag, l'adoucir dans une formule polie.",
n:[
{t:'Former une question',
 av:Q("« Qui a cassé la fenêtre ? »","Who broke the window? :: <i>Who</i> est le sujet : pas de <i>did</i>.","Who did break the window? :: <i>did</i> n'apparaît que si <i>Who</i> est complément : <i>Who did you call?</i>","Who has the window broken? :: Ordre des mots impossible."),
 c:`${tab(['Le verbe contient…','Question','Exemple'],[['<i>be, have</i> auxiliaire ou un modal','l\'auxiliaire passe devant le sujet','<i>Is she working? Have you finished? Can you help?</i>'],['un verbe ordinaire','<b>do / does / did</b> + sujet + <b>base</b>','<i>Do you have time? What does it mean?</i>'],['<i>Who, What</i> <b>sujet</b>','aucun auxiliaire ajouté','<i>Who called? What happened?</i>'],['<i>Who, What</i> <b>complément</b>','<b>do / does / did</b>','<i>Who did you call? What did you say?</i>']])}<p>La préposition reste en fin de phrase : <i>Who did you speak <b>to</b>?</i> En style formel : <i><b>To whom</b> did you speak?</i></p><p class="ex"><i>Someone invited Tom.</i> On cherche le sujet : <i>Who invited Tom?</i> <i>Tom invited someone.</i> On cherche le complément : <i>Who did Tom invite?</i></p><p class="pg">Après <i>do, does, did</i>, toujours la base : ✗ <i>Did you saw it?</i> Et ✗ <i>What means “rural”?</i> → <i>What does “rural” mean?</i></p>`,
 q:[(()=>{const l=li(`called|call
invited|invite
saw|see
helped|help
met|meet
paid|pay
chose|choose
heard|hear
caught|catch
drove home|drive|home`);return X(()=>{const[p,b,z='']=pk(l),n=pk(['Tom','Anna','the manager','the client']),N=n[0].toUpperCase()+n.slice(1),s=rnd()<.5,pp=p.replace(' home',''),e=z?' '+z:'';
  return T(`Pose la question qui porte sur <b>someone</b>. Commence par <i>Who</i>.<p>${en(s?`<b>Someone</b> ${pp} ${n}${e}.`:`${N} ${pp} <b>someone</b>${e}.`)}</p>`,s?`Who ${pp} ${n}${e}`:`Who did ${n} ${b}${e}`,s?'On cherche le sujet : pas de did, le verbe garde sa forme.':'On cherche le complément : did + sujet + base.',{err:s?[[`Who did ${b} ${n}${e}`,'Who est le sujet : pas de did.']]:[[`Who did ${n} ${pp}${e}`,`Après did, la base : ${b}.`],[`Who ${n} ${pp}${e}`,'Who est complément : il faut did.']],h:['Who remplace-t-il le sujet ou le complément ?']})})})(),
 tr("Complète la question.",`* (they / enjoy) the film last night?|did they enjoy|Verbe ordinaire au passé : did + sujet + base.
What * (this word / mean)?|does this word mean|mean est un verbe ordinaire : does + sujet + base.
How * (you / spell) your name?|do you spell|do + sujet + base.
* (she / work) today, or is she on holiday?|is she working|En cours : be passe devant le sujet.
* (you / finish) your report yet?|have you finished|yet : present perfect ; have passe devant le sujet.
Who * (break) the window? I want a name!|broke|Who est sujet : pas de did.
Who * (you / invite) to your party last week?|did you invite|Who est complément : did + sujet + base.
What * (happen) yesterday?|happened|What est sujet : pas de did.
What * (he / say) when you told him?|did he say|What est complément : did + sujet + base.
Which * (you / prefer), tea or coffee?|do you prefer|do + sujet + base.
How long * (you / know) each other?|have you known|Du passé à maintenant : present perfect.
Who * (you / speak) to yesterday?|did you speak|Complément de to : did + sujet + base, préposition à la fin.`),
 ju(`+Who called?|Who est sujet.
-Who did call?|Who est sujet : Who called?
+Did you see the accident?|Did + base.
-Did you saw the accident?|Après did, la base : see.
-What means “rural”?|What does “rural” mean?
+Whose bag is this?|be passe devant le sujet.
-How long you have been here?|How long have you been here?
-Where you live?|Where do you live?
+Who did you speak to?|Préposition en fin de question.
-Does she can drive?|Un modal forme seul sa question : Can she drive?
+Should we wait?|Modal + sujet + base.
+What happened?|What est sujet.`)]},
{t:'Les question tags',
 av:Q("<i>Nobody noticed, ______?</i>","did they :: <i>Nobody</i> est négatif : tag affirmatif, avec <i>they</i>.","didn't they :: Deux négations. <i>Nobody</i> porte déjà la négation.","did he :: <i>nobody, someone, everyone</i> sont repris par <i>they</i>.","isn't it :: « N'est-ce pas » est invariable ; le tag anglais, non."),
 c:`<p>« N'est-ce pas ? » ne change jamais. Le tag anglais reprend <b>l'auxiliaire</b> et le <b>pronom</b>, et <b>inverse la polarité</b>.</p>${tab(['Phrase','Tag'],[['<i>You\'re French,</i>','<i>aren\'t you?</i>'],['<i>You haven\'t seen my keys,</i>','<i>have you?</i>'],['<i>He lives here,</i> (verbe ordinaire)','<i>doesn\'t he?</i>'],['<i>I\'m late,</i>','<i>aren\'t I?</i>'],['<i>Let\'s order pizza,</i>','<i>shall we?</i>'],['<i>Close the door,</i>','<i>will you? would you? could you?</i>'],['<i>Don\'t be late,</i>','<i>will you?</i>'],['<i>Someone called,</i>','<i>didn\'t they?</i>'],['<i>You never listen,</i> (<i>no, never, hardly, nobody…</i>)','<i>do you?</i>'],['<i>There\'s a problem,</i>','<i>isn\'t there?</i>']])}<p>Voix qui descend : tu cherches l'accord. Voix qui monte : tu vérifies.</p><p class="ex"><i>She can drive.</i> Auxiliaire : <i>can</i>. Phrase affirmative, donc tag négatif : <i>can't</i>. Pronom : <i>she</i>. <i>She can drive, <b>can't she</b>?</i></p><p class="pg"><i>never, hardly, nobody</i> rendent la phrase négative même sans <i>not</i> : le tag est affirmatif.</p>`,
 q:[X(()=>{const t=pk(['ps','pc','ppf','pas','pasc','will']),v=pk(VB),s=pk(['You','He','She','We','They']),k=pk([0,1]),sg=/^(He|She)$/.test(s),p=s.toLowerCase(),x=form(t,s,v,1).split(' ')[1],neg=x==='will'?'won\'t':x+'n\'t';
  return T(`Ajoute le tag.<p>${en(`${form(t,s,v,k)} ${v[5]}, ${B}?`)}</p>`,`${k?x:neg} ${p}`,`${k?'Phrase négative, tag affirmatif':'Phrase affirmative, tag négatif'} ; auxiliaire : <b>${x}</b> ; pronom : <b>${p}</b>. ${en(`${k?x:neg} ${p}?`)}`,{err:[[`${k?neg:x} ${p}`,'La polarité s\'inverse : phrase affirmative, tag négatif, et inversement.'],['isn\'t it','Le tag reprend l\'auxiliaire et le sujet de la phrase.']],h:['Quel est l\'auxiliaire ? Sans auxiliaire visible : do, does ou did.']})}),
 tr("Ajoute le tag. Attention aux cas particuliers.",`I'm late, *?|aren't I|Exception : I am donne aren't I.
I'm not wrong, *?|am I|Phrase négative : tag affirmatif.
Let's order pizza, *?|shall we|Let's : shall we.
Close the door, *?|will you / would you / could you|Impératif : will you, would you ou could you.
Don't be late, *?|will you|Impératif négatif : will you.
Someone called, *?|didn't they|someone est repris par they.
No one noticed, *?|did they|No one est négatif : tag affirmatif, avec they.
You never listen, *?|do you|never rend la phrase négative : tag affirmatif.
There's no milk left, *?|is there|no rend la phrase négative ; there reste dans le tag.
There's a problem, *?|isn't there|there reste dans le tag.
They've got a dog, *?|haven't they / don't they|have got : haven't they. En américain : don't they.
Everyone enjoyed the party, *?|didn't they|everyone est repris par they.
He hardly speaks, *?|does he|hardly rend la phrase négative : tag affirmatif.
There will be some food, *?|won't there|will donne won't ; there reste dans le tag.
Your parents should be here by now, *?|shouldn't they|Le modal est repris ; your parents devient they.
This coffee doesn't taste very good, *?|does it|Phrase négative : tag affirmatif ; this coffee devient it.`),
 ju(`+You're coming, aren't you?|Polarité inversée.
-You're coming, isn't it?|Le tag reprend le sujet : aren't you?
+She has a lovely flat, doesn't she?|have, verbe principal : doesn't she, ou hasn't she.
-He lives here, isn't he?|Verbe ordinaire : doesn't he?
-Nobody called, didn't they?|nobody est négatif : did they?
+Nobody called, did they?|Tag affirmatif après nobody.
-I'm right, amn't I?|Exception : aren't I?
+Let's go, shall we?|Let's : shall we.
-Let's go, do we?|Let's : shall we?
+They left early, didn't they?|Verbe ordinaire au passé.
-They left early, haven't they?|Past simple : didn't they?`)]},
{t:'La question indirecte, ou la politesse',
 av:Q("« Pourriez-vous me dire où se trouve la gare ? »","Could you tell me where the station is? :: Après la formule polie, l'ordre redevient sujet + verbe.","Could you tell me where is the station? :: L'inversion n'a lieu qu'une fois, dans <i>Could you</i>.","Could you tell me where does the station is? :: Ni <i>do</i> ni inversion après la formule."),
 c:`<p>Formule d'introduction + <b>mot interrogatif</b> ou <b>if / whether</b> + <b>sujet + verbe</b>.</p>${tab(['Question directe','Question indirecte'],[['<i>Where <b>is the station</b>?</i>','<i>Could you tell me where <b>the station is</b>?</i>'],['<i>When <b>does the course start</b>?</i>','<i>Could you let me know when <b>the course starts</b>?</i>'],['<i>Is the shop open?</i>','<i>Do you know <b>if / whether</b> the shop is open?</i>'],['<i>Why was the train cancelled?</i>','<i>I\'d like to know why <b>the train was</b> cancelled.</i>']])}<p>Point d'interrogation seulement si la formule est elle-même une question : pas après <i>I wonder…</i> ni <i>I'd like to know…</i></p><p class="ex"><i>Where does the bus stop?</i> 1. Retire <i>does</i>. 2. Rends son <b>-s</b> au verbe. 3. Sujet puis verbe : <i>Could you tell me where <b>the bus stops</b>?</i></p><p class="pg">Quand <i>does</i> ou <i>did</i> disparaît, le verbe récupère sa marque : <i>What time <b>did</b> it <b>end</b>?</i> devient <i>what time it <b>ended</b></i>.</p>`,
 q:[tr("Transforme la question directe en question indirecte.",`Where does the bus stop? Could you tell me *?|where the bus stops|does disparaît, le verbe reprend -s.
Where is the station? Could you tell me *?|where the station is|Sujet puis verbe.
When does the course start? Could you let me know *?|when the course starts|does disparaît, le verbe reprend -s.
How much does this cost? I wonder if you could tell me *.|how much this costs|does disparaît, le verbe reprend -s.
Is the shop open? Do you know *?|if the shop is open / whether the shop is open|Question fermée : if ou whether.
Why was the train cancelled? I'd like to know *.|why the train was cancelled|Sujet puis verbe.
Who is that man? Do you know *?|who that man is|Sujet puis verbe.
Can I pay by card? Could you tell me *?|if I can pay by card / whether I can pay by card|Question fermée : if ou whether.
What time did the meeting end? Do you know *?|what time the meeting ended|did disparaît, le verbe passe au prétérit.
Has the manager arrived? Do you know *?|if the manager has arrived / whether the manager has arrived|Question fermée : if ou whether.
How long will it take? I'd like to know *.|how long it will take|Sujet puis verbe.
Did they receive our letter? I wonder *.|if they received our letter / whether they received our letter|did disparaît, le verbe passe au prétérit.`),
 tr("Retrouve la question directe.",`Could you tell me where you live? → *?|where do you live|do réapparaît.
I'd like to know when the film starts. → *?|when does the film start|does reprend le -s du verbe.
Do you know if she speaks Dutch? → *?|does she speak Dutch|if disparaît, does reprend le -s.
I wonder why he left. → *?|why did he leave|did reprend la marque du passé : base verbale.
Could you tell me how much it is? → *?|how much is it|be passe devant le sujet.`),
 ju(`+Could you tell me where the bank is?|Sujet puis verbe.
-Could you tell me where is the bank?|where the bank is.
+I'd like to know when the film starts.|Pas de does.
-I'd like to know when does the film start.|when the film starts.
+Do you know whether he's coming?|Question fermée.
-Do you know is the shop open?|Question fermée : if / whether the shop is open.
+I wonder what time it is.|Pas de point d'interrogation.
-I wonder what time is it?|I wonder what time it is.
-Can you tell me how did you do it?|how you did it.
+Could you let me know what you think?|Sujet puis verbe.`)]},
...voc({t:'Climat et nature : les mots voisins',x:tm(`urban=urbain;suburban=de banlieue;rural=rural, de la campagne|There are only farms and small villages in this [rural] area.|Offices, buses and crowded streets are part of [urban] life.|He lives in a quiet [suburban] street, twenty minutes from the city centre.
smog=le brouillard de pollution;fog=un brouillard épais;smoke=la fumée;mist=une brume légère|Black [smoke] was coming out of the burning house.|The [fog] was so thick that the airport closed.|Traffic and factories cause [smog] over big cities.|A light [mist] covered the lake at dawn.
weather=le temps qu'il fait;climate=le climat d'une région|What's the [weather] like today?|Tropical plants need a warm, wet [climate].
forecast=une prévision météo;prediction=une prédiction|According to the weather [forecast], it will snow tomorrow.|Nobody believed the fortune-teller's [prediction].
waste=les déchets industriels ou ménagers, le gaspillage;litter=les détritus jetés par terre;rubbish=les ordures|Don't drop [litter] in the street: use a bin!|Industrial [waste] from the factory polluted the river.|Could you take the [rubbish] out? The kitchen bin is full.
clean=propre;clear=clair, dégagé|There wasn't a cloud: the sky was [clear].|Put on a [clean] shirt: this one is dirty.
pour=pleuvoir à verse;drizzle=bruiner;flood=inonder|Take a big umbrella: it's going to [pour]!|When the river rises, it can [flood] the whole village.|It's only starting to [drizzle]: you'll hardly get wet.
environment=l'environnement;surroundings=le cadre, les alentours|The hotel is in beautiful [surroundings], next to a lake.|We must protect the [environment] from pollution.
field=un champ;land=la terre, un terrain;desert=un désert;plain=une plaine|The farmer grows wheat in this [field].|It almost never rains in the [desert].|He bought some [land] to build a house on.
wind=le vent;air=l'air|A strong [wind] blew the roof off.|Open the window: we need some fresh [air].
extinct=disparu, pour une espèce;endangered=menacé|Dinosaurs have been [extinct] for millions of years.|This is an [endangered] species: there are only fifty left.
reservoir=un réservoir d'eau;lake=un lac;puddle=une flaque;pond=une mare|After the rain, the child jumped in a [puddle].|There are goldfish in our little garden [pond].|It took us three hours to sail across the [lake].|The city gets its drinking water from this [reservoir].
recycle=recycler;reuse=réutiliser|Don't throw that bag away: you can [reuse] it next time you go shopping.|This factory can [recycle] old bottles into new glass.
thunder=le tonnerre;lightning=la foudre, l'éclair|The tree was struck by [lightning].|My dog is afraid of the noise of [thunder].
global=mondial;worldwide=dans le monde entier|The ice is melting because of [global] warming.|The company has two hundred shops [worldwide].`,`<p><i>weather</i> est indénombrable : <i>What lovely weather!</i>, jamais ✗ <i>a lovely weather</i>. <i>surroundings</i> est toujours pluriel.</p>`)},
{t:'climat et environnement',x:pv(`call for=exiger, nécessiter|This situation will * immediate action.
call off=annuler|We had to * the picnic because of the storm.
clear up=s'éclaircir, pour le temps|It's grey now, but it should * this afternoon.
cut off=isoler, couper|Heavy snow can * the village for days.
die down=se calmer, diminuer|Let's wait for the wind to *.
do up=rénover|They want to * an old farmhouse.
face up to=faire face à|We must * our responsibilities.
put out=éteindre un feu|It took firefighters six hours to * the fire.
put up with=supporter|I can't * this heat any longer.
set in=s'installer, pour le mauvais temps|Repair the roof before the cold weather starts to *.
stand for=signifier, pour un sigle|What do the letters “UK” *?
tear down=démolir|They plan to * the old factory.
throw away=jeter|Don't * those bottles: we can recycle them.`,`<p>Deux autres séparent toujours leurs éléments : <i>This rain <b>gets</b> me <b>down</b></i> (me déprime) ; <i>I <b>put</b> the problem <b>down to</b> bad planning</i> (je l'attribue à).</p>`)},
pa(`The driver lost * of the car on the ice.|control|lose, take <b>control</b> of ; <b>in</b> / <b>out of</b> control
The fire was * of control.|out|lose, take <b>control</b> of ; <b>in</b> / <b>out of</b> control
Pollution has an effect * our health.|on|have an effect <b>on</b> ; <b>take</b> effect
We walked for hours. * the end, we found the path.|In|<b>in</b> the end : finalement ; <b>at</b> the end <b>of</b> ; come to an end
Don't make such a fuss * it!|about / over|make a fuss <b>about</b>
It takes a long time * clean a polluted river.|to|take a long time <b>to</b> do ; as long as
Take a look * this map.|at|have / take a look <b>at</b> ; look like
The children made a * in the kitchen: there was flour everywhere!|mess|<b>make</b> a mess ; <b>in</b> a mess
Companies must take responsibility * their waste.|for|take responsibility <b>for</b>
We lost * of the path in the fog.|sight|lose / catch <b>sight</b> of ; <b>at</b> first sight
This meeting is a * of time.|waste|a <b>waste</b> of time
I'm staying in bed: I feel a bit * the weather.|under|<b>under</b> the weather : un peu malade
You find plastic in rivers all * the world.|over|all <b>over</b> the world
Are you aware * the danger?|of|aware <b>of</b>
The hills were covered * snow.|in / with|covered <b>in / with</b>
We were disappointed * the weather.|with / by|disappointed <b>with / by</b> sth ; disappointed <b>in</b> sb
Are you familiar * this area?|with|familiar <b>with</b> sth ; familiar <b>to</b> sb
The region is famous * its wine.|for|famous <b>for</b>
She glanced * the thermometer.|at|glance <b>at</b>
The storm prevented us * leaving.|from|prevent sb <b>from</b> doing
We're running short * water.|of|short <b>of</b>`),
wf(`ACCURATE|The forecast was completely *: they said rain, and it was sunny.|inaccurate|accurately, inaccurate(ly), (in)accuracy
DANGER|The tiger is an * species.|endangered|dangerous(ly), endanger, endangered
DEVELOP|The * of solar energy is a priority.|development|(un)developed, developing, developer, development
ENVIRONMENT|The factory caused serious * damage.|environmental|environmental(ly), environmentalist
EXTREME|It was * cold last night.|extremely|extremely, extremity, extremist
FREEZE|The lake is *: you can walk on it.|frozen|frozen, freezing, freezer
GLOBE|Climate change is a * problem.|global|global(ly)
GREAT|The new law will * reduce pollution.|greatly|greatly, greatness
HARM|These chemicals are * to fish.|harmful|harmful(ly), harmless(ly), (un)harmed
LIKELY|It's * to rain today: there isn't a cloud in the sky.|unlikely|unlikely, likelihood
NATURE|Floods and earthquakes are * disasters.|natural|(un)natural(ly)
POLLUTE|Air * is a danger to our health.|pollution|(un)polluted, pollution, pollutant
RESIDE|Hundreds of local * complained about the noise.|residents|residential, resident, residence
SUN|Take your sunglasses: it's a * day.|sunny|sunny, sunshine
NEIGHBOUR|We live in a very quiet *.|neighbourhood / neighborhood|neighbourhood`))],
cas:[{t:'L\'audit environnemental',x:`<p>Une usine de peinture du Tournaisis reçoit une auditrice de Bristol. Tu prépares l'entretien avec le responsable du site. L'auditrice t'a transmis ses questions en vrac.</p><p><i>– Where does the waste go?<br>– Did the factory flood last winter?<br>– Nobody checks the tanks at night, do they?<br>– Do the neighbours complain about the smell?</i></p>`,
 et:[T("Rends la première question polie : <i>Could you tell me ______?</i>","where the waste goes","<i>does</i> disparaît, <i>go</i> reprend sa marque : <i>goes</i>.",{err:[["where does the waste go","Après <i>Could you tell me</i> : sujet puis verbe, sans <i>does</i>."],["where the waste go","<i>waste</i> est au singulier : <i>goes</i>."],["where goes the waste","Sujet puis verbe : <i>where the waste goes</i>."]]}),
 T("Rends la deuxième question polie : <i>I would like to know ______.</i>","if the factory flooded last winter|whether the factory flooded last winter","Question fermée : <i>if</i> ou <i>whether</i>. <i>did</i> disparaît, le verbe passe au prétérit.",{err:[["did the factory flood last winter","Il manque <i>if</i>, et <i>did</i> doit disparaître."],["if the factory did flood last winter","Correct seulement pour insister ; la forme neutre est <i>flooded</i>."],["if did the factory flood last winter","Après <i>if</i> : sujet puis verbe."]]}),
 Q("Troisième question : pourquoi <i>do they</i> et non <i>don't they</i> ?","<i>Nobody</i> rend déjà la phrase négative :: Le tag est donc affirmatif ; <i>nobody</i> est repris par <i>they</i>.","parce que la phrase est au présent :: Le temps explique <i>do</i>, pas l'absence de négation.","parce que l'auditrice est sûre d'elle :: L'intonation l'indiquerait ; la polarité, non."),
 T("La réponse attendue est « Ms Dubois signed the safety report ». Quelle question poses-tu pour obtenir ce nom ?","who signed the safety report","<i>Who</i> est sujet : pas de <i>did</i>.",{err:[["who did sign the safety report","<i>Who</i> est le sujet : pas de <i>did</i>."],["who has signed the safety report","Possible, mais la réponse est au past simple : <i>signed</i>."]]}),
 Q("« Les rejets de l'usine » : quel mot ?","industrial waste :: Déchets industriels.","litter :: Des détritus jetés par terre, un papier dans la rue.","rubbish :: Les ordures ménagères.","surroundings :: Les alentours."),
 M("Coche les questions <b>fautives</b> de ton brouillon.","+What means “hazardous”? :: <i>What does “hazardous” mean?</i>","-Who is responsible for the tanks? :: Correct : <i>Who</i> est sujet de <i>is</i>.","+You keep a record of accidents, isn't it? :: <i>don't you?</i>","+Do you know when was the last inspection? :: <i>when the last inspection was</i>.","-How often do you test the water? :: Correct."),
 R("Rédige la page d'ouverture de l'entretien : une phrase d'accueil, puis six questions, dont deux indirectes, une avec un tag et une où <i>Who</i> est sujet.",["deux questions indirectes à l'ordre sujet + verbe","un tag juste (auxiliaire, polarité, pronom)","une question <i>Who</i> sujet, sans <i>did</i>","les autres questions avec <i>do / does / did</i> ou un auxiliaire","deux mots du chapitre au moins (<i>waste, harmful, residents, prevent… from</i>)"],"<i>Thank you for seeing us today. I'd like to ask you a few questions about the site.<br>1. Could you tell me where the industrial waste goes?<br>2. Do you know whether the factory flooded last winter?<br>3. Who checks the tanks at night?<br>4. How do you prevent harmful products from reaching the river?<br>5. Have local residents ever complained about the smell?<br>6. You keep a record of all accidents, don't you?</i>")],
 fin:"Une inversion par phrase. Si la politesse l'a déjà prise (<i>Could you tell me</i>), la vraie question se remet à l'endroit."}]},
/* ---------------------------------------------------------------- 11 */
{id:'a11',ref:'Units 21-22',t:'Rapporter des paroles ; l\'argent',but:"Transformer un échange en compte rendu : temps, pronoms, repères et verbe introducteur.",
n:[
{t:'Rapporter une affirmation',
 av:Q("<i>“I'll call you tomorrow,”</i> she told me last week.","She told me she would call me the next day. :: <i>will</i> devient <i>would</i>, <i>you</i> devient <i>me</i>, <i>tomorrow</i> devient <i>the next day</i>.","She told me she will call me tomorrow. :: Une semaine plus tard, <i>tomorrow</i> désigne un autre jour.","She said me she would call me the next day. :: <i>say</i> ne prend pas de personne directement : <i>told me</i>.","She told me she would call you tomorrow. :: Le pronom et le repère de temps n'ont pas changé de point de vue."),
 c:`<p>Verbe introducteur au passé : chaque temps recule <b>d'un cran</b>.</p>${tab(['Paroles','Rapporté'],[['<i>I work</i>','<i>she worked</i>'],['<i>I\'m leaving</i>','<i>he was leaving</i>'],['<i>I\'ve lost</i> ; <i>I lost</i>','<i>she had lost</i>'],['<i>I was sleeping</i> ; <i>I\'ve been waiting</i>','<i>he had been sleeping ; had been waiting</i>'],['<i>will, can, may</i>','<i>would, could, might</i>'],['<i>must, have to</i>','<i>had to</i>'],['<i>would, could, should, might</i>, past perfect','inchangés']])}${tab(['Repère','Rapporté'],[['<i>now, today, tonight</i>','<i>then, that day, that night</i>'],['<i>tomorrow, next week</i>','<i>the next / following day, the following week</i>'],['<i>yesterday, last week, two days ago</i>','<i>the day before, the week before, two days before</i>'],['<i>here, this</i>','<i>there, that / the</i>']])}<p><b>say</b> sans personne, ou <i>say <b>to</b> sb</i> ; <b>tell</b> + personne.</p><p class="ex"><i>“I've lost my wallet.”</i> Temps : <i>had lost</i>. Pronoms : <i>I</i> → <i>he</i>, <i>my</i> → <i>his</i>. <i>He said (that) he had lost his wallet.</i></p><p class="pg">Un fait toujours vrai ne recule pas : <i>He said water boils at 100 °C.</i> Et si tu rapportes le jour même, <i>tomorrow</i> peut rester.</p>`,
 q:[X(()=>{const v=pk(VB),g=pk(['She','He']),p=g.toLowerCase(),k=rnd()<.3?1:0,[t,u,d,r]=pk([['will','','tomorrow',['the next day','the following day','the day after']],['pas','pspf','yesterday',['the day before','the previous day']],['pc','pasc','today',['that day']],['gt','','next week',['the following week','the week after']],['ppf','pspf','',['']],['ps','pas','every week',['every week']],['ppfc','pspfc','',['']]]),n=k?'not ':'',
  f=t==='will'?`${p} would ${n}${v[0]}`:t==='gt'?`${p} was ${n}going to ${v[0]}`:form(u,p,v,k),z=x=>x?' '+x:'',c=v[5];
  return T(`Rapporte la phrase une semaine plus tard. Commence par <i>${g} said</i>.<p>${en(`“${form(t,'I',v,k)} ${c}${z(d)}.”`)}</p>`,r.flatMap(x=>[`${g} said ${f} ${c}${z(x)}`,`${g} said that ${f} ${c}${z(x)}`]).join('|'),`${t==='will'?'will devient would':t==='gt'?'am going to devient was going to':`${TN[t]} devient ${TN[u]}`}${d&&d!==r[0]?` ; <i>${d}</i> devient <i>${r[0]}</i>`:''}.<br>${en(`${g} said (that) ${f} ${c}${z(r[0])}.`)}`,{err:[...(d&&d!==r[0]?[[`${g} said ${f} ${c} ${d}`,`Le temps est juste, mais ${d} doit changer : ${r[0]}.`]]:[]),[`${g} said ${form(t,p,v,k)} ${c}${z(r[0])}`,'Le verbe introducteur est au passé : recule le temps d\'un cran.'],[`${g} said ${form(t,p,v,k)} ${c}${z(d)}`,'Recule le temps d\'un cran et adapte le repère de temps, s\'il y en a un.']],h:['Trois changements à vérifier : pronom, temps du verbe, repère de temps.']})}),
 tr("Rapporte les paroles, plusieurs jours après.",`“I've lost my wallet.” He said he * wallet.|had lost his|Present perfect devient past perfect ; my devient his.
“I like this jacket.” She said she * jacket.|liked the / liked that|Present simple devient past simple ; this devient the ou that.
“I must leave.” He said he *.|had to leave|must devient had to.
“We can't come to your party.” They told me they * to my party.|could not come|can devient could.
“I may be late.” He said he * late.|might be|may devient might.
“I live here.” She said she *.|lived there|Present simple devient past simple ; here devient there.
“I'm busy tonight.” He said he was busy * night.|that|tonight devient that night.
“I saw her two days ago.” He said he had seen her two days *.|before / previously / earlier|two days ago devient two days before.
“You should see a doctor.” He said I * a doctor.|should see|should ne change pas.
“We met last week.” She said they had met the week *.|before|last week devient the week before.
“These are cheap,” he said. He said * were cheap.|they|these + verbe devient they.`),
 ju(`+She told me she was tired.|tell + personne.
-She said me she was tired.|said (to me), ou told me.
+He said he had bought it online.|Past simple devient past perfect.
-He told that he was leaving.|tell exige une personne : He said that…, ou He told me that…
+She said she would call the next day.|will et tomorrow ont changé.
-She said she will call tomorrow, but she never did.|would call the next day.
+He said water boils at 100 °C.|Vérité générale : pas de décalage.
-They said they must leave early the day before.|must devient had to.
+He said he had already paid.|Le past perfect ne change pas.
-I said her the truth.|I told her the truth.`)]},
{t:'Rapporter une question, un ordre',
 av:Q("<i>“Where do you live?” he asked.</i>","He asked where I lived. :: Ordre sujet + verbe, sans <i>do</i>, temps décalé.","He asked where did I live. :: Pas d'inversion ni d'auxiliaire dans une question rapportée.","He asked where I live? :: Le temps recule, et le point d'interrogation disparaît.","He asked me that where I lived. :: Pas de <i>that</i> devant un mot interrogatif."),
 c:`${tab(['Paroles','Rapporté'],[['question ouverte : <i>“Why did you leave?”</i>','<b>asked + mot interrogatif + sujet + verbe</b><br><i>He asked me why I had left.</i>'],['question fermée : <i>“Can you help me?”</i>','<b>asked + if / whether + sujet + verbe</b><br><i>She asked me if I could help her.</i>'],['ordre : <i>“Wait!”</i>','<b>told + personne + to + base</b><br><i>He told me to wait.</i>'],['ordre négatif : <i>“Don\'t touch it!”</i>','<b>told + personne + not to + base</b><br><i>She told us not to touch it.</i>'],['demande : <i>“Could you wait, please?”</i>','<b>asked + personne + to + base</b><br><i>He asked me to wait.</i>']])}<p class="ex"><i>“Did you see my brother yesterday?” Anna asked me.</i> Question fermée : <i>if</i>. <i>did see</i> → <i>had seen</i>. <i>my</i> → <i>her</i>. <i>yesterday</i> → <i>the day before</i>. <i>Anna asked me if I <b>had seen her</b> brother <b>the day before</b>.</i></p><p class="pg">C'est la même logique que la question indirecte de la station 10, avec un cran de plus dans le passé.</p>`,
 q:[tr("Rapporte la question ou l'ordre.",`“Can you help me?” She asked me * help her.|if I could / whether I could|Question fermée : if ou whether ; can devient could.
“Why did you leave?” He asked me * left.|why I had|Past simple devient past perfect ; pas de did.
“Where will you be tomorrow?” She asked me * the next day.|where I would be|will devient would ; sujet puis verbe.
“Do you like your job?” He asked me if * job.|I liked my|do disparaît ; your devient my.
“What time does the shop close?” I asked what time *.|the shop closed|does disparaît ; present devient past.
“Have you ever been to Rome?” She asked me if I * to Rome.|had ever been|Present perfect devient past perfect.
“Wait here!” He told me * there.|to wait|Ordre : told + personne + to + base.
“Don't touch the screen!” She told us * the screen.|not to touch|Ordre négatif : not to + base.
“Could you close the door, please?” He asked me * the door.|to close|Demande : asked + personne + to + base.
“Did you see my brother yesterday?” Anna asked me if I had seen * the day before.|her brother|my devient her.
“How much did it cost?” He asked me * cost.|how much it had|Past simple devient past perfect ; sujet puis verbe.
“Are you leaving?” She asked me * leaving.|if I was / whether I was|Question fermée : if ou whether.`),
 qt("Choisis la version correcte.",`“Where is the bank?” He asked me *.|where the bank was :: Sujet puis verbe, temps décalé.|where was the bank :: Pas d'inversion.|where the bank is it :: <i>it</i> est de trop.
“Are you ready?” She asked *.|if we were ready :: Question fermée : <i>if</i> ou <i>whether</i>.|were we ready :: Pas d'inversion : il faut <i>if</i>.|that we were ready :: <i>that</i> introduit une affirmation.
“Sit down!” He told *.|us to sit down :: <i>tell</i> + personne + <i>to</i> + base.|to us to sit down :: <i>tell</i> prend la personne sans <i>to</i>.|us sit down :: Il manque <i>to</i>.
“Don't be late!” She told *.|me not to be late :: <i>not to</i> + base.|me to not be late :: Le cours place <i>not</i> avant <i>to</i>.|me don't be late :: L'impératif doit devenir un infinitif.
“What do you want?” He asked me *.|what I wanted :: Pas de <i>do</i>, temps décalé.|what did I want :: Pas d'inversion.|what do I want :: Ni <i>do</i> ni présent.`),
 ju(`+He asked where I lived.|Sujet puis verbe.
-He asked where did I live.|where I lived.
+She asked if I was married.|Question fermée.
-She asked was I married.|Il manque if : if I was married.
+I asked them to leave.|Demande.
-I asked to them to leave.|ask + personne, sans to : I asked them to leave.
+He told us not to worry.|Ordre négatif.
-He told us to don't worry.|not to worry.
-She asked me how old was I.|how old I was.
+They asked whether the train had left.|Question fermée ; past simple devient past perfect.`)]},
{t:'Choisir le verbe introducteur',
 av:Q("<i>“I didn't take the money,” she said.</i> Quelle phrase la rapporte le mieux ?","She denied taking the money. :: <i>deny</i> + -ing : nier avoir fait.","She refused to take the money. :: <i>refuse</i> : ne pas vouloir faire. Ici, elle nie un fait.","She denied to take the money. :: Bon verbe, mauvaise construction : <i>deny</i> + -ing.","She apologised for taking the money. :: Elle reconnaîtrait l'avoir pris."),
 c:`<p>Un bon compte rendu remplace dix <i>said</i> par le verbe exact. Chacun impose sa construction.</p>${tab(['Construction','Verbes','Exemple'],[['<b>to</b> + base','<i>agree, refuse, offer, promise, threaten, claim</i>','<i>She refused to pay.</i>'],['personne + <b>to</b> + base','<i>ask, tell, order, advise, remind, warn</i>','<i>She advised me to wait.</i>'],['<b>-ing</b>','<i>deny, admit, suggest</i>','<i>He admitted breaking it.</i>'],['préposition + <b>-ing</b>','<i>apologise <b>for</b>, accuse sb <b>of</b>, insist <b>on</b></i>','<i>He apologised for being late.</i>'],['<b>that</b> + phrase','<i>state, claim, explain, deny, suggest</i>','<i>The report states that prices will rise.</i>']])}<p>Un verbe peut avoir plusieurs constructions : <i>She denied the accusation. She denied (that) she was guilty. She denied stealing it.</i></p><p class="ex"><i>“Let's go by train.”</i> C'est une suggestion : <i>He suggested <b>going</b> by train</i>, ou <i>He suggested <b>that we go</b> by train</i>.</p><p class="pg">✗ <i>He suggested to go</i>, ✗ <i>He apologised to be late</i>, ✗ <i>He explained me</i>.</p>`,
 q:[X(()=>K("Quelle construction suit le verbe ?","to + base|personne + to + base|-ing|préposition + -ing",...sh(["0 refuse :: <i>refuse to pay</i>","0 promise :: <i>promise to help</i>","0 threaten :: <i>threaten to leave</i>","0 offer :: <i>offer to help</i>","0 agree :: <i>agree to pay</i>"]).slice(0,2),...sh(["1 advise :: <i>advise sb to wait</i>","1 remind :: <i>remind sb to call</i>","1 warn :: <i>warn sb not to do</i>","1 order :: <i>order sb to leave</i>"]).slice(0,2),pk(["2 deny :: <i>deny taking</i>","2 admit :: <i>admit breaking</i>","2 suggest :: <i>suggest going</i>"]),pk(["3 apologise :: <i>apologise for being late</i>","3 insist :: <i>insist on paying</i>","3 accuse sb :: <i>accuse sb of stealing</i>"]))),
 tr("Rapporte avec le verbe donné.",`“I'm sorry I'm late,” he said. He apologised * late.|for being|apologise for + -ing.
“I didn't take the money,” she said. She denied * the money.|taking / having taken|deny + -ing.
“Let's go by train,” he said. He suggested * by train.|going|suggest + -ing, jamais to.
“I won't pay,” she said. She refused *.|to pay|refuse + to + base.
“I'll help you,” he told me. He promised * me.|to help|promise + to + base.
“You stole my phone!” she told him. She accused him * her phone.|of stealing / of having stolen|accuse sb of + -ing.
“You should see a lawyer,” she told me. She advised me * a lawyer.|to see|advise sb to do.
“Don't forget to lock the door,” he told me. He reminded me * the door.|to lock|remind sb to do.
“Leave, or I'll call the police,” he said. He threatened * the police.|to call|threaten + to + base.
“Shall I carry your bag?” he asked. He offered * my bag.|to carry|offer + to + base.
“Yes, I broke the window,” he said. He admitted * the window.|breaking / having broken|admit + -ing.
“I'm going to pay, and that's final!” she said. She insisted * paying.|on|insist on + -ing.
“Don't swim there: it's dangerous,” he told us. He warned us * there.|not to swim|warn sb not to do.`),
 ju(`+She suggested waiting.|suggest + -ing.
-She suggested us to wait.|suggested waiting, ou suggested that we wait.
+He admitted that he was wrong.|admit + that.
-He denied to know her.|deny + -ing : denied knowing her.
+They accused him of lying.|accuse sb of + -ing.
-They accused him to lie.|accused him of lying.
+I apologised for forgetting her birthday.|apologise for + -ing.
-She insisted to pay.|insisted on paying.
+The report states that prices will rise.|state + that.
-He reminded to me to call.|remind sb to do : reminded me to call.
+She warned us not to be late.|warn sb not to do.`)]},
...voc({t:'L\'argent : les mots voisins',x:tm(`economic=qui concerne l'économie;economical=économe, qui consomme peu|Small cars are more [economical]: they use less petrol.|The country is going through an [economic] crisis.
receipt=un ticket de caisse, un reçu;bill=une facture, une addition|Keep the [receipt] in case you want to return the shoes.|Could we have the [bill], please? We'd like to pay and leave.
make=la marque d'une voiture, d'un appareil;brand=la marque d'un produit de consommation|What [make] is your car?|This is my favourite [brand] of coffee.
bargain=une bonne affaire;sale=les soldes, une vente|Only £5 for this coat? What a [bargain]!|I bought these boots in the January [sale].
till=la caisse, le tiroir à argent;checkout=la caisse où l'on paie, au supermarché|There was a long queue at the supermarket [checkout].|The thief opened the [till] and took all the notes.
products=les produits;goods=les marchandises|The police found stolen [goods] in his garage.|This company makes beauty [products].
refund=un remboursement;exchange=un échange|It doesn't work, and I want my money back: I'd like a [refund].|Could I have an [exchange]? I need the same shirt in a larger size.
fake=faux, contrefait;plastic=en plastique|He sold tourists [fake] designer watches.|Please don't use [plastic] bags: paper ones are better.
discount=une remise sur le prix;offer=une offre, une promotion|Students get a 10% [discount].|There's a special [offer] this week: buy one, get one free.
price=le prix affiché;cost=le coût|The [cost] of living is very high in big cities.|I can't see the [price] on the label.
change=la monnaie rendue;cash=l'argent liquide|Here's £20. Keep the [change].|I never carry [cash]: I always pay by card.
wealth=la richesse;fortune=une fortune|That car must have cost a [fortune]!|Much of the country's [wealth] comes from oil.`,`<p>Le piège le plus fréquent en gestion : <b>economic</b> (la croissance, une crise) et <b>economical</b> (une voiture, une solution qui coûte peu).</p>`)},
{t:'l\'argent',x:pv(`bank on=compter sur|Don't * getting a pay rise this year.
come across=tomber sur, par hasard|You sometimes * rare books in this shop.
come by=se procurer, avec difficulté|Good jobs are hard to *.
come into=hériter de|When his aunt dies, he'll * a lot of money.
do without=se passer de|I can't * my morning coffee.
get by=s'en sortir financièrement|It's hard to * on such a small salary.
get through=consommer, dépenser entièrement|We * three loaves of bread every week.
give away=donner|She decided to * all her money to charity.
live on=vivre de|Nobody can * €300 a month.
look round=faire le tour d'un lieu|Would you like to * the shop before you choose?
make out=libeller un chèque|Who shall I * this cheque to?
make up for=compenser|Nothing can * the time we lost.
put by=mettre de côté|I try to * a little money every month.
save up for=économiser pour|She wants to * a new bike.`)},
pa(`A large * of money has disappeared.|amount / sum|an <b>amount</b> of ; amount <b>to</b>
They charged me €50 * the repair.|for|charge sb <b>for</b>
Who is in * of the accounts department?|charge|in <b>charge</b> of ; take charge of
He's * debt: he owes the bank €10,000.|in|<b>in</b> debt ; get <b>into</b> debt ; clear a debt
There's a great demand * organic food.|for|a demand <b>for</b> ; <b>in</b> demand ; <b>on</b> demand
We stayed in a hotel * the company's expense.|at|<b>at</b> sb's expense
There's been an increase * prices.|in|an increase <b>in</b>
It cost at * €200, maybe more.|least|at <b>least</b> ; last but not least
She spends too much money * clothes.|on|spend money <b>on</b> sth, <b>on</b> doing
I'm a bit short * money this month.|of|short <b>of</b> money
The meeting was organised * short notice.|at|<b>at</b> short notice ; take notice <b>of</b>
The company * a profit of €2 million.|made|<b>make</b> a profit, a fortune ; <b>earn</b> money
I usually * the shopping on Saturdays.|do|<b>do</b> the shopping ; <b>go</b> shopping
I can't afford * buy a house.|to|afford <b>to</b> do
He apologised * the mistake.|for|apologise <b>for</b>
Does this umbrella belong * you?|to|belong <b>to</b>
Can I borrow €10 * you?|from|borrow sth <b>from</b> sb ; lend sth <b>to</b> sb
He begged her * some money.|for|beg sb <b>for</b> sth ; beg sb <b>to</b> do
They argued * money all evening.|about / over|argue <b>with</b> sb <b>about</b> sth
How much did you pay * that bag?|for|pay sb <b>for</b> sth`),
wf(`ACCEPT|This behaviour is completely *: stop it at once!|unacceptable|acceptance, accepting, (un)acceptable, (un)acceptably
ASSIST|If you need any *, please call us.|assistance|assistance, assistant
DAY|The cleaner comes *, even on Sundays.|daily|daily, everyday
ECONOMY|This little car is very *: it uses hardly any petrol.|economical|economic, (un)economical(ly), economics, economist
END|The queue seemed *: we waited for three hours.|endless / unending|endless(ly), ending, unending
EXPENSE|These shoes were surprisingly *: only €15.|inexpensive|(in)expensive(ly), expenses
FINANCE|The company closed because of * problems.|financial|financial(ly), finances
INVEST|Buying this house was a good *.|investment|investment, investor
LUXURY|They stayed in a * five-star hotel.|luxurious|luxuries, luxurious(ly)
PAY|We haven't received your * yet.|payment|payment
POOR|Millions of people live in *.|poverty|poorly, poverty
REAL|I didn't * that I had lost my wallet.|realise / realize|unreal, really, realise, realisation, reality, realistic(ally)
VALUE|Don't leave * objects in your car.|valuable|(in)valuable, (in)valuably, valueless, valuation
WEALTH|He's so * that he owns three planes.|wealthy|wealthy`)
)],
cas:[{t:'La réunion avec la banque',x:`<p>Le 4 mars, tu as assisté à une réunion entre ton client, M. Lambert, et une banque de Londres. Voici tes notes. Tu rédiges le compte rendu le 11 mars.</p><p><i>Ms Green (bank): “We can lend you £200,000.” “Have you ever been in debt?”<br>Mr Lambert: “We paid off our last loan in 2023.” “We will send you our accounts tomorrow.” “Please don't tell our competitors.”</i></p>`,
 et:[T("<i>“We can lend you £200,000.”</i> → <i>Ms Green said that the bank ______ the company £200,000.</i>","could lend","<i>can</i> devient <i>could</i>.",{err:[["can lend","Le compte rendu est au passé : <i>could</i>."],["could borrow","<i>borrow</i> : emprunter. La banque prête : <i>lend</i>."]]}),
 T("<i>“Have you ever been in debt?”</i> → <i>She asked ______ in debt.</i>","if they had ever been|whether they had ever been|if the company had ever been|whether the company had ever been|them if they had ever been|them whether they had ever been|if he had ever been|him if he had ever been|whether he had ever been","Question fermée : <i>if / whether</i>, puis sujet + verbe. Present perfect devient past perfect.",{err:[["had they ever been","Pas d'inversion : <i>if they had ever been</i>."],["if they have ever been","Recule d'un cran : <i>had been</i>."],["if they ever were","<i>Have you been</i> devient <i>had been</i>."]]}),
 T("<i>“We paid off our last loan in 2023.”</i> → <i>Mr Lambert replied that they ______ in 2023.</i>","had paid off their last loan|had paid their last loan off","Past simple devient past perfect ; <i>our</i> devient <i>their</i>.",{err:[["paid off their last loan","Le cours demande de reculer d'un cran : <i>had paid off</i>."],["had paid off our last loan","<i>our</i> devient <i>their</i>."]]}),
 T("<i>“We will send you our accounts tomorrow.”</i> → <i>He promised ______ their accounts the next day.</i>","to send her|to send|that they would send her|that they would send|they would send her|they would send","<i>promise</i> + <i>to</i> + base, ou <i>promise that</i> + <i>would</i>. <i>tomorrow</i> devient <i>the next day</i>.",{err:[["sending","<i>promise</i> + <i>to</i> + base."],["to send you","<i>you</i>, c'était Ms Green : <i>her</i>."]]}),
 Q("<i>“Please don't tell our competitors.”</i>","He asked her not to tell their competitors. :: Demande négative : <i>ask sb not to do</i>.","He asked her don't tell their competitors. :: L'impératif devient un infinitif.","He said her not to tell their competitors. :: <i>say</i> ne prend pas de personne : <i>told her</i> ou <i>asked her</i>.","He denied telling their competitors. :: Il nierait l'avoir fait. Contresens."),
 M("Coche les phrases <b>fautives</b> du brouillon.","+The bank said us that the rate was 4%. :: <i>told us</i>.","+Mr Lambert asked how long would it take. :: Sujet puis verbe : <i>how long it would take</i>.","+The bank agreed to borrow them the money. :: Prêter : <i>lend</i>.","-He apologised for being late. :: Correct : <i>apologise for</i> + -ing.","-The company has made a profit every year since 2020. :: Correct : <i>make a profit</i>."),
 R("Rédige le compte rendu : 90 à 110 mots. Au moins quatre verbes introducteurs différents, aucun guillemet.",["date et participants dans la première phrase","temps décalés d'un cran","repères adaptés (<i>the next day</i>, pas <i>tomorrow</i>)","quatre verbes introducteurs au moins, bien construits","<i>lend</i> et <i>borrow</i> dans le bon sens"],"<i>On 4 March, Mr Lambert met Ms Green from the bank in London. Ms Green explained that the bank could lend the company £200,000. She asked whether the company had ever been in debt. Mr Lambert replied that they had paid off their last loan in 2023, and he promised to send their accounts the next day. He also asked Ms Green not to tell their competitors about the project. She agreed to keep the information confidential, but she warned him that the decision would take three weeks. She suggested meeting again at the end of the month.</i>")],
 fin:"Un compte rendu change trois choses à la fois : qui parle, quand, et où. Le verbe introducteur, lui, dit ce que la personne a <b>fait</b> en parlant."}]},
/* ---------------------------------------------------------------- 12 */
{id:'a12',ref:'Units 23-24',t:'Relatives, participes et spectacle',but:"Relier deux informations en une phrase, sans virgule de trop ni sujet en double.",
n:[
{t:'Choisir le pronom relatif',
 av:Q("« La chanteuse dont l'album a remporté le prix n'a que dix-neuf ans. »","The singer whose album won the prize is only nineteen. :: <i>whose</i> : possession.","The singer who's album won the prize is only nineteen. :: <i>who's</i> = <i>who is</i>.","The singer that her album won the prize is only nineteen. :: <i>whose</i> remplace déjà <i>her</i>.","The singer which album won the prize is only nineteen. :: <i>which</i> n'exprime pas la possession."),
 c:`${tab(['Antécédent','Pronom','Exemple'],[['une personne','<b>who</b>','<i>The woman who lives next door is a pilot.</i>'],['une chose, un animal','<b>which</b>','<i>The phone which I bought is broken.</i>'],['la possession','<b>whose</b> + nom','<i>The singer whose album won is only 19.</i>'],['un lieu','<b>where</b> = <i>in which</i>','<i>That\'s the café where we first met.</i>'],['un moment','<b>when</b>','<i>I remember the day when we met.</i>'],['une raison','<b>why</b>','<i>That\'s the reason why she left.</i>'],['après une préposition','<b>whom</b> (personne), <b>which</b> (chose)','<i>The man to whom I spoke. The town in which I grew up.</i>']])}<p>À l'oral, la préposition passe à la fin : <i>the man (who) I spoke <b>to</b></i>.</p><p class="ex"><i>The town ___ I grew up is small.</i> Un lieu, sans préposition ailleurs dans la phrase : <b>where</b>. <i>The town in ___ I grew up</i> : après une préposition, <b>which</b>.</p><p class="pg">Le pronom remplace le sujet ou le complément : on ne les répète pas. ✗ <i>the man who <b>he</b> called</i>, ✗ <i>the house where I was born <b>in</b></i>.</p>`,
 q:[X(()=>K("Quel pronom relatif ?","who|which|whose|where",...sh(["0 The woman ___ lives next door is a pilot. :: Une personne, sujet.","0 I've hired someone ___ speaks four languages. :: Une personne, sujet.","1 The phone ___ I bought last week is broken. :: Une chose.","1 The town in ___ I grew up is very small. :: Après une préposition.","2 The singer ___ album won the prize is nineteen. :: Son album : possession.","2 A company ___ employees are happy works better. :: Ses employés : possession.","2 The man ___ car was stolen has called the police. :: Sa voiture : possession.","3 That's the café ___ we first met. :: Un lieu.","3 The hotel ___ we stayed had a pool. :: Un lieu, sans autre préposition."]).slice(0,5))),
 tr("Complète avec un seul mot.",`The woman * lives next door is a pilot.|who / that|Une personne, sujet du verbe.
The phone * I bought last week is already broken.|which / that|Une chose, complément.
I'll always remember the day * we met.|when / that|Un moment.
That's the café * we first met.|where|Un lieu.
Nobody knows the reason * she left.|why / that|Une raison.
The man to * I spoke was very helpful.|whom|Une personne, après une préposition.
The singer * album won the prize is only nineteen.|whose|Possession.
The town in * I grew up is very small.|which|Une chose, après une préposition.
The hotel * we stayed had two swimming pools.|where|Un lieu.
I met a man * brother is a famous actor.|whose|Possession : son frère.`),
 ju(`+The man who called you is here.|who est le sujet de called.
-The man who he called you is here.|Un seul sujet : who called you.
-The singer who's album won is nineteen.|who's = who is ; il faut whose.
+The person to whom I spoke was kind.|Après une préposition : whom.
-The person to that I spoke was kind.|Après une préposition, jamais that : to whom.
-The house where I was born in has been sold.|where contient déjà in : where I was born.
+The house I was born in has been sold.|Pronom omis, préposition à la fin.
-The book what I lent you was expensive.|what n'est pas un pronom relatif de ce type : which, that ou rien.
+The film that I saw last night was boring.|that remplace which.
-This is the café which we first met.|Un lieu : where, ou in which.`)]},
{t:'Avec ou sans virgules',
 av:Q("<i>My sister, who lives in Rome, is a doctor.</i> Combien de sœurs ai-je ?","une seule :: Entre virgules, la relative ajoute une information. <i>My sister</i> suffit à l'identifier.","plusieurs :: Sans virgules, oui : <i>My sister who lives in Rome</i> la distinguerait des autres.","la phrase ne le dit pas :: Les virgules le disent."),
 c:`${tab(['Sans virgules','Entre virgules'],[['identifie : <b>de qui, de quoi</b> parle-t-on ?','ajoute une information en plus'],['<b>that</b> possible','<b>jamais that</b>'],['pronom complément supprimable','<b>jamais</b> de suppression'],['<i>The book (that) I lent you was mine.</i>','<i>Paris, which I love, is expensive.</i>']])}<ul><li>Un pronom <b>sujet</b> ne disparaît jamais : <i>The man <b>who</b> called wants to see you.</i></li><li>Après une virgule, <b>which</b> peut reprendre <b>toute la phrase</b> : <i>We found seats near the stage, <b>which</b> was lucky.</i></li></ul><p class="ex">Test : retire la relative. <i>The man wants to see you</i> : quel homme ? Elle était indispensable, donc pas de virgules. <i>My mother still plays tennis</i> : la phrase tient, donc virgules.</p><p class="pg">« Ce qui » reprenant une phrase se dit <b>which</b>, pas <i>what</i> : ✗ <i>…near the stage, what was lucky</i>.</p>`,
 q:[X(()=>K("Les virgules ont été retirées. Fallait-il en mettre ?","sans virgules|entre virgules",...sh(["0 The man who called this morning wants to see you. :: Sans la relative, on ignore de quel homme il s'agit.","0 Do you know the girl who is talking to Tom? :: Elle identifie la fille.","0 The keys that you lost are on my desk. :: <i>that</i> : jamais entre virgules.","0 People who live near the airport complain about the noise. :: Elle précise de quelles personnes on parle."]).slice(0,rnd()<.5?2:3),...sh(["1 My mother who is sixty still plays tennis. :: On n'a qu'une mère : information en plus.","1 The Eiffel Tower which was built in 1889 is in Paris. :: Nom propre, déjà identifié.","1 London which I love is very expensive. :: Nom propre, déjà identifié.","1 We arrived early which was lucky. :: <i>which</i> reprend toute la phrase."]).slice(0,2))),
 X(()=>K("Peut-on supprimer le pronom relatif ?","oui|non",...sh(["0 The film that I saw was boring. :: Complément, relative sans virgules.","0 The girl who you met is my cousin. :: Complément de <i>met</i>.","0 This is the song that I told you about. :: Complément de <i>about</i>."]).slice(0,2),...sh(["1 The man who called is waiting. :: Sujet de <i>called</i>.","1 The company that makes this phone is Korean. :: Sujet de <i>makes</i>.","1 Paris, which I love, is expensive. :: Entre virgules : jamais.","1 My car, which I bought in May, has broken down. :: Entre virgules : jamais."]).slice(0,3))),
 tr("Réunis les deux phrases.",`My brother is a chef. He lives in Lyon. My brother, * in Lyon, is a chef.|who lives|Information en plus : who, entre virgules.
I've lost the pen. You gave it to me. I've lost the pen * me.|you gave / that you gave / which you gave|Pronom complément, supprimable ; pas de it.
We arrived early. This was lucky. We arrived early, * lucky.|which was|which reprend toute la phrase.
We wanted to stay in a hotel. It was full. The hotel * to stay was full.|where we wanted / in which we wanted|Un lieu : where, sans préposition.
That's the student. Her essay won the prize. That's the student * won the prize.|whose essay|Possession : whose + nom.
My flat is very small. It's on the fifth floor. My flat, * on the fifth floor, is very small.|which is|Information en plus : which, entre virgules.
A man wants to see you. He called this morning. The man * this morning wants to see you.|who called / that called|Pronom sujet : jamais supprimé.`),
 ju(`+Paris, which I love, is expensive.|Information en plus.
-Paris, that I love, is expensive.|Jamais that entre virgules.
+We found seats near the stage, which was lucky.|which reprend toute la phrase.
-We found seats near the stage, what was lucky.|which was lucky.
-The man called this morning wants to see you.|Pronom sujet obligatoire : The man who called.
+The book I lent you was mine.|Pronom complément supprimé.
-My mother, she is sixty, still plays tennis.|My mother, who is sixty, still plays tennis.
+Anyone who arrives late will have to wait.|Pronom sujet, relative sans virgules.
-London, I love, is very expensive.|Entre virgules, pas de suppression : London, which I love.`)]},
{t:'Raccourcir avec un participe',
 av:Q("<i>Walking home, ______</i>","I saw a fox. :: Celui qui marche est le sujet de la principale : <i>I</i>.","the rain started. :: La pluie ne rentrait pas à pied.","a fox crossed the road. :: Ce serait le renard qui rentrait chez lui.","it was dark. :: <i>it</i> ne marche pas."),
 c:`${tab(['Participe','Valeur','Exemple'],[['<b>-ing</b>','actif : simultané ou cause','<i>Walking home, I met an old friend. Being tired, she went to bed.</i>'],['<b>participe passé</b>','passif','<i>Shocked by the news, he sat down.</i>'],['<b>having</b> + participe','actif, <b>antérieur</b>','<i>Having packed, we left for the airport.</i>'],['à la place d\'une relative','actif : <b>-ing</b> ; passif : <b>participe</b>','<i>The man sitting next to me… The actor chosen for the role…</i>'],['après une préposition','<b>-ing</b>','<i>After finishing the essay, I went out.</i>']])}<p class="ex"><i>The house that was built in 1900 is for sale.</i> <i>was built</i> est passif : <i>The house <b>built</b> in 1900 is for sale.</i></p><p class="pg"><b>Même sujet</b> des deux côtés, toujours. ✗ <i>Having finished dinner, the dishes were washed</i> : la vaisselle n'a pas dîné.</p>`,
 q:[tr("Mets le verbe au participe qui convient.",`* (be) tired, she went to bed early.|Being|Cause, actif : -ing.
The man * (sit) next to me snored during the whole flight.|sitting|Remplace who was sitting : actif.
The actor * (choose) for the role is French.|chosen|Remplace who was chosen : passif.
* (shock) by the news, he sat down.|Shocked|Sens passif : participe passé.
* (see) the film twice before, I knew the ending.|Having seen|Antérieur : having + participe.
* (walk) home last night, I met an old friend.|Walking|Simultané, actif : -ing.
After * (pack), we left for the airport.|packing / having packed|Après une préposition : -ing.
The car * (park) outside belongs to my boss.|parked|Remplace which is parked : passif.
People * (live) near the airport complain about the noise.|living|Remplace who live : actif.
* (write) in 1850, the novel is still popular.|Written|Sens passif. Write, wrote, written.`),
 tr("Raccourcis avec un participe.",`Because she was ill, she stayed at home. * ill, she stayed at home.|Being|Cause, actif : -ing.
The students who are waiting outside have an exam. The students * outside have an exam.|waiting|Relative active : -ing.
The house that was built in 1900 is for sale. The house * in 1900 is for sale.|built|Relative passive : participe passé.
When we had finished dinner, we went out. * dinner, we went out.|Having finished / After finishing / After having finished|Antérieur : having + participe.
He was frightened by the noise, so he ran away. * by the noise, he ran away.|Frightened / Being frightened|Sens passif : participe passé.
The film that was shown last night was in Dutch. The film * last night was in Dutch.|shown|Relative passive. Show, showed, shown.`),
 ju(`+Walking home, I met an old friend.|Même sujet : I.
-Walking home, the rain started.|La pluie ne marchait pas : When I was walking home, the rain started.
+Having finished dinner, we went out.|Même sujet : we.
-Having finished dinner, the dishes were washed.|Sujet différent : Having finished dinner, we washed the dishes.
+The man standing by the door is my boss.|Actif : who is standing.
-The man stood by the door is my boss.|Actif : standing.
+Written in 1850, the novel is still popular.|Passif : le roman a été écrit.
-Writing in 1850, the novel is still popular.|Le roman n'écrit pas : Written in 1850.
-Shocking by the news, he sat down.|Sens passif : Shocked by the news.
+Being ill, he stayed at home.|Cause, même sujet.`)]},
...voc({t:'Le spectacle : les mots voisins',x:tm(`enjoy=apprécier, s'amuser (yourself);entertain=divertir un public|He can [entertain] a crowd for hours with his stories.|Did you [enjoy] the concert?
play=jouer un rôle, un instrument;act=jouer la comédie, être acteur;star=avoir le rôle principal (in)|She's a singer, but she can't [act]: she sounds false in every film.|Who's going to [play] Hamlet?|This time she has the main part: she's going to [star] in a big film.
audition=une audition;rehearsal=une répétition|He had an [audition] for the part, but he didn't get it.|The last [rehearsal] takes place the day before the first performance.
rehearse=répéter un spectacle;practise=s'exercer|The actors meet every evening to [rehearse] the play.|You should [practise] the piano every day.
novel=un roman;fiction=la fiction, un genre indénombrable|I've just finished a historical [novel].|She prefers [fiction] to true stories.
watch=regarder ce qui bouge;see=voir;look=diriger les yeux (at)|We usually [watch] TV after dinner.|Please [look] at this photo.|It was so dark that I couldn't [see] anything.
listen=écouter (to);hear=entendre|Please [listen] to me when I'm speaking!|Speak up: I can't [hear] you.
scene=une scène, une partie de la pièce;scenery=le décor;stage=la scène, l'estrade|The actors walked onto the [stage].|In the last [scene] of the play, the king dies.|The [scenery] was painted to look like a forest.
band=un groupe de rock ou de pop;orchestra=un orchestre|He plays the electric guitar in a rock [band].|Eighty musicians play in the symphony [orchestra].
review=la critique d'un film, d'un livre;criticism=la critique, les reproches|I read a very good [review] of that film.|He can't accept [criticism]: he gets angry at once.
ticket=un billet;fee=un droit d'entrée, des frais|I've lost my train [ticket].|The museum charges a small entrance [fee].
comic=une bande dessinée;cartoon=un dessin animé ou humoristique|The children are watching a [cartoon] on TV.|He bought a [comic] to read on the train.`,`<p><b>bored</b> (qui s'ennuie) et <b>boring</b> (ennuyeux) : même logique pour <i>interested / interesting, excited / exciting, amused / amusing</i>. <i>group</i> est le terme général pour <i>band</i>.</p>`)},
{t:'spectacles et rencontres',x:pv(`come round / come around=revenir, pour un événement régulier|I can't wait for Christmas to * again.
count on=compter sur|You can * me: I'll be there.
drop off=s'endormir|I was so tired that I began to * during the film.
drown out=couvrir un son|The music was loud enough to * our voices.
fall for=se laisser prendre à|Don't * his tricks!
get along with=bien s'entendre avec|Do you * your neighbours?
go down as=rester dans les mémoires comme|This concert will * the best of the year.
grow on=plaire de plus en plus à|You may not like this song at first, but it will * you.
let down=décevoir|I promised to help, and I won't * my friends.
put on=monter un spectacle|The students want to * a play this year.
show off=frimer|He only bought that car to *.
take after=ressembler à un parent|Do you * your mother or your father?
take off=avoir un succès rapide|Her career began to * after that film.`,`<p>Un quatorzième s'emploie surtout au passif : <i>She was <b>named after</b> her grandmother</i>, on lui a donné le nom de sa grand-mère.</p>`)},
pa(`Did you * fun at the party?|have|<b>have</b> fun ; <b>make</b> fun <b>of</b> sb
It isn't kind to make fun * people.|of|<b>have</b> fun ; <b>make</b> fun <b>of</b> sb
Please make yourself * home.|at|make yourself <b>at</b> home ; leave home
He can't * a joke: he always forgets the end.|tell|<b>tell</b> a joke ; get a joke
Everybody laughed * his hat.|at|laugh <b>at</b> ; laugh out loud
Would you like to take part * the show?|in|take part <b>in</b> ; have a part in a play
They're going to * a party on Saturday.|have / throw|<b>have / throw</b> a party
Music plays an important part * her life.|in|play a part / role <b>in</b>
We had to join a long * outside the theatre.|queue|join a <b>queue</b> ; queue up
They sat * silence for ten minutes.|in|<b>in</b> silence ; <b>in</b> a low voice
She spoke * a low voice.|in|<b>in</b> silence ; <b>in</b> a low voice
He made a good impression * the director.|on|make an impression <b>on</b>
You should apologise * her for being rude.|to|apologise <b>to</b> sb <b>for</b> doing
Avoid * (sit) in the front row.|sitting|avoid <b>doing</b>
This film is bound * win a prize.|to|bound <b>to</b> do : être certain de
You deserve * win.|to|deserve <b>to</b> do
Let's go out instead * watching TV.|of|instead <b>of</b> doing
You're supposed * switch off your phone.|to|supposed <b>to</b> do
She's very talented * drawing.|at|talented <b>at</b> doing
The show proved * be a great success.|to|prove <b>to</b> be : s'avérer`),
wf(`ACT|The summer camp offers many sports and other *.|activities|(in)active(ly), acting, actor, actress, action, (in)activity
AMUSE|To our great *, the clown fell into the pool.|amusement|(un)amusing(ly), amusement
BORE|The film was so * that I fell asleep.|boring|boring(ly), bored, boredom
CONVERSE|I had an interesting * with the director.|conversation|conversation
CURRENT|She's * working on a new album.|currently|currently
ENTERTAIN|There is free * for the children: clowns, music and games.|entertainment|entertaining, entertainment, entertainer
EXCITE|The children screamed with *.|excitement|(un)exciting, excited(ly), excitement
FAME|She became * after her first film.|famous|(in)famous(ly)
INVOLVE|I don't want to get * in this argument.|involved|(un)involved, involvement
PERFORM|The band gave a brilliant * last night.|performance|performance, performer, performing
POPULAR|The * of this series is growing every week.|popularity|unpopular, popularly, popularity
SAY|As the * goes, time is money.|saying|saying
SUGGEST|Can I make a *?|suggestion|suggestion, suggestive(ly)
VARY|The menu offers a wide * of dishes.|variety|(in)variable, varied, various(ly), variation, variety`))],
cas:[{t:'Le programme du gala',x:`<p>Une association liégeoise organise un gala pour un hôpital. Le programme anglais n'est qu'une suite de phrases courtes. Tu dois en faire un texte fluide.</p><p><i>Our gala takes place in the Opera House. The Opera House was built in 1920. The evening is presented by Nora Field. Her last film won two prizes. A jazz band will play during dinner. We discovered the band in Ostend. All the money goes to a hospital. The hospital treats sick children.</i></p>`,
 et:[T("Phrases 1 et 2 : <i>Our gala takes place in the Opera House, ______ in 1920.</i>","which was built|built","Information en plus, après une virgule : <i>which was built</i>, ou le participe passé seul.",{err:[["that was built","Jamais <i>that</i> après une virgule."],["who was built","Un bâtiment : <i>which</i>."],["where was built","<i>where</i> suppose qu'on fait quelque chose dans ce lieu ; ici, <i>which</i> est le sujet de <i>was built</i>."]]}),
 T("Phrases 3 et 4 : <i>The evening is presented by Nora Field, ______ won two prizes.</i>","whose last film","Possession : <i>whose</i> + nom.",{err:[["who's last film","<i>who's</i> = <i>who is</i>."],["who her last film","<i>whose</i> remplace <i>who</i> et <i>her</i>."],["which last film","Une personne et une possession : <i>whose</i>."]]}),
 Q("Phrases 5 et 6. <i>The jazz band we discovered in Ostend will play during dinner.</i> Manque-t-il un pronom ?","non :: <i>that</i> ou <i>which</i> serait complément de <i>discovered</i> : on peut le supprimer.","oui, il est obligatoire :: Il ne l'est que lorsqu'il est sujet, ou entre virgules.","oui, il faut <i>who</i> avant <i>will play</i> :: <i>The jazz band</i> est déjà le sujet de <i>will play</i>."),
 T("Phrases 7 et 8 : <i>All the money goes to a hospital ______ sick children.</i>","which treats|that treats|treating","Pronom sujet, obligatoire : <i>which</i> ou <i>that</i>. Le participe <i>treating</i> convient aussi.",{err:[["treats","Le pronom sujet ne se supprime pas."],["where treats","<i>which</i> est ici le sujet de <i>treats</i>."],["who treats","Un hôpital : <i>which</i> ou <i>that</i>."]]}),
 M("Coche les phrases <b>fautives</b> du brouillon suivant.","+Arriving at the theatre, a glass of wine will be offered to you. :: Le verre n'arrive pas au théâtre : <i>Arriving at the theatre, you will be offered a glass of wine</i>.","-Shocked by the situation of the hospital, she decided to help. :: Correct : participe passé, même sujet.","+Nora Field, that started in radio, loves jazz. :: Entre virgules : <i>who</i>.","-Guests who wish to park must book in advance. :: Correct : relative indispensable, sans virgules.","+The tickets what you ordered are ready. :: <i>that, which</i>, ou rien."),
 Q("Le journal local a publié un article élogieux sur le gala précédent. Tu cites…","a great review :: La critique d'un spectacle, d'un film.","a great criticism :: <i>criticism</i> : des reproches.","a great scene :: Une scène."),
 R("Réécris le programme en un texte de 80 à 100 mots, à partir des huit phrases. Ajoute une phrase d'invitation.",["deux relatives entre virgules, sans <i>that</i>","une relative sans virgules","<i>whose</i> bien employé","un participe, avec le même sujet que la principale","aucune répétition inutile (<i>The Opera House… The Opera House…</i>)"],"<i>Our gala takes place on 5 May in the Opera House, which was built in 1920. The evening is presented by Nora Field, whose last film won two prizes. Having visited our hospital last year, she immediately agreed to help us. The jazz band we discovered in Ostend will play during dinner, which will be served at eight. All the money goes to a hospital that treats sick children. Guests who wish to park near the Opera House should book in advance. We hope to see you there, and we thank everyone taking part in this special evening.</i>")],
 fin:"Des phrases courtes ne font pas un texte. Relative si l'information compte, participe si elle accompagne, et toujours le bon sujet."}]},
/* ---------------------------------------------------------------- 13 */
{id:'a13',ref:'Units 25-26',t:'Souhaits, regrets, contrastes ; la mode',but:"Exprimer ce que tu voudrais autrement, et concéder un point sans perdre l'argument.",
n:[
{t:'Le prétérit qui ne parle pas du passé',
 av:Q("« Il est temps que nous partions. »","It's time we left. :: <i>It's time</i> + sujet + <b>prétérit</b> : le départ n'a pas encore eu lieu.","It's time we leave. :: Le présent n'est pas admis par le cours après <i>it's time we</i>.","It's time we will leave. :: Pas de <i>will</i> ici."),
 c:`<p>En anglais, le prétérit marque l'<b>éloignement</b> : dans le temps, ou par rapport au réel.</p>${tab(['Tournure','Exemple'],[['deuxième conditionnel','<i>I\'d buy that coat if I <b>had</b> more money.</i>'],['<b>it\'s (high / about) time</b> + sujet','<i>It\'s high time you <b>got</b> a job.</i>'],['<b>would rather</b> + autre sujet','<i>I\'d rather you <b>didn\'t</b> tell her.</i>'],['<b>suppose, imagine, what if</b>, peu probable','<i>What if you <b>won</b> the lottery?</i>'],['question polie','<i><b>Did</b> you want me to call you a taxi?</i>']])}<p><i>What if</i> + <b>présent</b> : plus probable. <i>What if you <b>miss</b> the train?</i></p><p class="ex"><i>I'd rather you ___ (come) on Tuesday.</i> Mardi est à venir, mais un autre sujet suit <i>would rather</i> : <b>came</b>.</p><p class="pg">Avec le <b>même</b> sujet, <i>would rather</i> est suivi de la base : <i>I'd rather <b>stay</b></i>. Avec un <b>autre</b> sujet, du prétérit : <i>I'd rather you <b>stayed</b></i>.</p>`,
 q:[X(()=>K("Le verbe en gras parle-t-il vraiment du passé ?","oui, passé réel|non, présent ou futur",...sh(["0 We <b>left</b> at six yesterday. :: Fait daté.","0 When I <b>was</b> a child, we lived in Mons. :: Situation passée.","0 He <b>got</b> his first job in 2010. :: Fait daté."]).slice(0,2),...sh(["1 It's time we <b>left</b>. :: Le départ est à venir.","1 If I <b>had</b> more money, I'd travel. :: Irréel présent.","1 I'd rather you <b>didn't</b> smoke here. :: Préférence sur le présent.","1 What if you <b>lost</b> your job? :: Hypothèse sur l'avenir.","1 <b>Did</b> you want me to call a taxi? :: Politesse."]).slice(0,3))),
 tr("Mets le verbe au temps qui convient.",`It's time we * (leave): the last train is at ten.|left|It's time + sujet + prétérit.
It's high time you * (get) a job.|got|It's high time + sujet + prétérit.
I'd rather you * (not / tell) her.|did not tell|would rather + autre sujet + prétérit.
Suppose you * (lose) your job: what would you do?|lost|Hypothèse peu probable : prétérit.
What if you * (win) the lottery? Would you stop working?|won|Hypothèse peu probable : prétérit.
What if we * (miss) the train? It leaves in ten minutes!|miss|Risque réel : présent.
I'd buy that coat if I * (have) more money.|had|Deuxième conditionnel.
It's about time they * (repair) this road.|repaired|It's about time + sujet + prétérit.
I'd rather * (stay) at home than go out.|stay|Même sujet : base verbale.
I'd rather he * (come) by train.|came|would rather + autre sujet + prétérit.`),
 ju(`+It's time you went to bed.|Prétérit.
-It's time you go to bed.|It's time you went to bed.
+I'd rather you stayed.|Autre sujet : prétérit.
-I'd rather you don't tell her.|I'd rather you didn't tell her.
+I'd rather stay at home.|Même sujet : base.
-I'd rather stayed at home tonight.|Même sujet : I'd rather stay.
+What if it rains tomorrow?|Risque réel : présent.
+What if you won a million euros?|Peu probable : prétérit.
-It's high time you will find a job.|It's high time you found a job.
+Did you want me to open the window?|Question polie.`)]},
{t:'wish, if only, hope',
 av:Q("« Je regrette de ne pas avoir étudié davantage. »","I wish I had studied harder. :: Regret sur le passé : <i>wish</i> + past perfect.","I wish I studied harder. :: Souhait sur le présent : tu n'étudies pas assez maintenant.","I wish I would have studied harder. :: Pas de <i>would</i> : past perfect.","I hope I studied harder. :: <i>hope</i> exprime un espoir, pas un regret."),
 c:`${tab(['Je parle…','wish / if only +','Exemple'],[['du présent : souhait','<b>prétérit</b>','<i>I wish I <b>knew</b> the answer. If only it <b>wasn\'t</b> raining!</i>'],['du passé : regret','<b>past perfect</b>','<i>I wish I <b>had studied</b> harder. If only we<b>\'d left</b> earlier!</i>'],['du comportement d\'un autre : reproche','<b>would</b>','<i>I wish you <b>would stop</b> interrupting me!</i>'],['d\'une capacité que je n\'ai pas','<b>could</b>','<i>I wish I <b>could speak</b> Chinese.</i>']])}<p><b>hope</b>, pour un espoir réaliste : <i>I hope it <b>will be</b> sunny tomorrow. I hope <b>to pass</b>.</i> Et <i>I wish <b>to speak</b> to the manager</i> : désir formel.</p><p class="ex"><i>I didn't bring my umbrella, and now I'm wet.</i> Le fait est passé : <i>I wish I <b>had brought</b> my umbrella.</i></p><p class="pg">✗ <i>I wish I would…</i> n'existe pas : on ne se fait pas de reproche avec <i>would</i>. Et <i>I wish I <b>knew</b></i> signifie « je ne sais pas, maintenant ».</p>`,
 q:[tr("Complète : exprime le souhait, le regret ou le reproche.",`I don't know the answer. I wish I * the answer.|knew|Souhait sur le présent : prétérit.
I didn't study enough. I wish I * more.|had studied|Regret sur le passé : past perfect.
You always interrupt me! I wish you * interrupting me.|would stop|Reproche : would.
I can't speak Chinese. I wish I * Chinese.|could speak / spoke / knew|Capacité hypothétique : could.
We left too late. If only we * earlier!|had left|Regret sur le passé : past perfect.
I spent all my money, and now I'm sorry. I wish I * all my money.|had not spent|Regret sur le passé : past perfect négatif.
I live far from the sea. I wish I * nearer the sea.|lived / could live|Souhait sur le présent : prétérit.
She told him the secret, and she regrets it. She wishes she * him the secret.|had not told|Regret sur le passé.
It's raining, and I want to go out. If only it * raining!|was not / were not / would stop / stopped|Souhait sur le présent : prétérit, ou would.
We don't have a garden. I wish we * a garden.|had|Souhait sur le présent : prétérit.`),
 qt("Choisis la forme correcte.",`I * it will be sunny tomorrow.|hope :: Espoir réaliste : <i>hope</i> + <i>will</i>.|wish :: <i>wish</i> ne se construit pas avec <i>will</i>.|would like :: <i>would like</i> + <i>to</i> + base.
I wish I * play the piano.|could :: Capacité hypothétique.|can :: Pas de présent après <i>wish</i>.|would :: Jamais <i>I wish I would</i>.
I wish you * making that noise!|would stop :: Reproche sur un comportement.|will stop :: Pas de <i>will</i> après <i>wish</i>.|stop :: Pas de présent après <i>wish</i>.
He wishes he * that car: it's always at the garage.|hadn't bought :: Regret sur le passé : past perfect.|didn't buy :: Souhait sur le présent ; l'achat est passé.|wouldn't buy :: Reproche, jamais sur soi-même.
If only we * more time! We have to leave now.|had :: Souhait sur le présent : prétérit.|have :: Pas de présent.|will have :: Pas de <i>will</i>.
Dear Sir, I * to make a complaint.|wish :: <i>wish to</i> + base : désir formel.|am wishing :: Verbe d'état : forme simple.|hope that :: <i>hope that</i> + phrase complète, jamais <i>to</i>.`),
 ju(`+I wish I had more time.|Souhait sur le présent.
-I wish I have more time.|Prétérit : had.
+If only I had listened to you!|Regret sur le passé.
-I wish I would be taller.|Jamais I wish I would : I wish I were taller.
+I hope you'll feel better soon.|Espoir réaliste.
-I wish you will feel better soon.|I hope you'll feel better soon.
+I wish he wouldn't smoke in the house.|Reproche.
-I wish I didn't eat so much at lunch: I feel sick now.|Le repas est passé : I wish I hadn't eaten so much.
+She wishes she could come with us.|Capacité hypothétique.
-If only we would have left earlier!|Past perfect : If only we had left earlier!`)]},
{t:'Concéder et opposer',
 av:Q("« Malgré la pluie, le match a eu lieu. »","Despite the rain, the match went ahead. :: <i>despite</i> + nom, sans <i>of</i>.","Despite of the rain, the match went ahead. :: <i>of</i> va avec <i>in spite</i>.","Although the rain, the match went ahead. :: <i>although</i> + sujet + verbe.","Despite it rained, the match went ahead. :: Devant une phrase : <i>despite <b>the fact that</b> it rained</i>."),
 c:`<p>Choisis d'après <b>ce qui suit</b>.</p>${tab(['Ce qui suit','Mot','Exemple'],[['sujet + verbe','<b>although, though, even though</b>','<i>Although it was cold, we went swimming.</i>'],['nom, -ing','<b>despite, in spite of</b>','<i>Despite the rain… In spite of feeling ill…</i>'],['sujet + verbe','<b>despite the fact that</b>','<i>Despite the fact that it was late, she called.</i>'],['une nouvelle phrase','<b>however, nevertheless</b>','<i>The trip was expensive. However, it was worth it.</i>'],['un second fait opposé','<b>while, whereas</b>','<i>My brother loves sport, whereas I prefer reading.</i>']])}<ul><li><i>despite <b>having trained</b> hard</i> : l'entraînement est antérieur.</li><li><i>though</i> peut finir la phrase, familièrement : <i>It was cold. We went swimming, though.</i></li><li><i>nevertheless</i> est plus formel que <i>however</i> ; les deux demandent un point ou un point-virgule avant.</li></ul><p class="ex"><i>He was ill, but he went to work.</i> <i><b>Although he was</b> ill, he went to work. <b>Despite being</b> ill, he went to work. He was ill. <b>However</b>, he went to work.</i></p><p class="pg">Pas de double concession : ✗ <i>Although it rained, <b>but</b> we went out.</i></p>`,
 q:[X(()=>K("Quel mot de liaison ?","although|despite|however|whereas",...sh([pk(["0 ___ it was cold, we went swimming. :: Suivi de sujet + verbe.","0 He went to work, ___ he was ill. :: Suivi de sujet + verbe ; concession."]),pk(["1 ___ the rain, the match went ahead. :: Suivi d'un nom.","1 ___ feeling ill, he went to work. :: Suivi de -ing."]),"1 ___ the fact that it was late, she called me. :: <i>despite the fact that</i>.",pk(["2 The trip was expensive. ___, it was worth it. :: Relie deux phrases.","2 The plan was risky. ___, they went ahead. :: Relie deux phrases."]),"3 My brother loves sport, ___ I prefer reading. :: Deux faits opposés."]))),
 tr("Reformule sans changer le sens.",`Although it was cold, we went swimming. Despite *, we went swimming.|the cold / the cold weather / the fact that it was cold / it being cold|despite + nom, ou the fact that.
He was ill, but he went to work. In spite of * ill, he went to work.|being / feeling|in spite of + -ing.
Although he had trained hard, he lost. Despite * hard, he lost.|having trained / training|Antérieur : having + participe.
Despite the rain, we had a good time. Although *, we had a good time.|it rained / it was raining / it was rainy|although + sujet + verbe.
It was late, but she called me. Despite the * that it was late, she called me.|fact|despite the fact that + phrase.
The hotel was expensive, but it was worth it. The hotel was expensive. *, it was worth it.|However / Nevertheless / Nonetheless / Still|Entre deux phrases : however ou nevertheless.
He's rich, but he isn't happy. Even * he's rich, he isn't happy.|though|even though + sujet + verbe.
I like tea, but my sister prefers coffee. I like tea, * my sister prefers coffee.|whereas / while|Deux faits opposés.`),
 ju(`+Although it was late, nobody was tired.|although + sujet + verbe.
-Although the late hour, nobody was tired.|although + phrase : Despite the late hour.
+In spite of the noise, I slept well.|in spite of + nom.
-In spite the noise, I slept well.|in spite of, ou despite.
-Despite it was raining, we went out.|Despite the fact that it was raining, ou Although it was raining.
+Despite being tired, she finished the race.|despite + -ing.
-Although he was ill, but he went to work.|Un seul mot de concession.
+It was cold. We enjoyed it, though.|though en fin de phrase, familier.
-It was expensive, however I bought it.|Ponctuation forte : It was expensive. However, I bought it.
+She's a doctor, whereas her brother is a musician.|Deux faits opposés.`)]},
...voc({t:'La mode : les mots voisins',x:tm(`put on=mettre un vêtement, l'action;wear=porter un vêtement, l'état|It's freezing: [put on] your coat before you go out.|Do you [wear] glasses?
costume=un costume de théâtre, un déguisement;suit=un costume, un tailleur|He came to the party in a pirate [costume].|He bought a dark [suit] for his job interview.
dye=teindre;paint=peindre|She wants to [dye] her hair red.|We're going to [paint] the kitchen walls.
fit=être à la bonne taille;suit=aller bien, convenir au style;match=être assorti à|These jeans don't [fit]: I need a larger size.|Dark colours don't [suit] me: they make me look ill.|I want a bag to [match] my shoes: exactly the same red.
cloth=un tissu, un chiffon;clothing=les vêtements, indénombrable|Wipe the table with a damp [cloth].|You'll need warm [clothing] in the mountains.
design=concevoir;manufacture=fabriquer en série|They asked a famous artist to [design] the new logo.|They [manufacture] 10,000 pairs of shoes a week in this factory.
current=actuel;new=neuf, nouveau|These shoes have holes in them: I need a [new] pair.|The [current] director leaves in June, and nobody knows who will replace her.
look=un style, une allure;appearance=l'apparence|You should never judge people by their [appearance].|I love your new [look]: short hair really suits you!
supply=fournir (with);produce=produire|Two firms [supply] our shop with shoes.|This region has begun to [produce] its own wine.
glimpse=entrevoir;glance=jeter un coup d'œil (at)|I saw him [glance] at his watch several times.|From the back row, we could only [glimpse] the models.
average=moyen;everyday=de tous les jours|The [average] price of a suit in this shop is €300.|These are just my [everyday] clothes, not my best ones.`,`<p><b>fit</b> : la taille. <b>suit</b> : le style, la couleur. <b>match</b> : deux choses assorties. <i>These jeans fit me, but the colour doesn't suit me.</i> Ajoute <i>blouse</i> (chemisier) et <i>top</i> (haut), et <i>modern</i> : moderne, à ne pas confondre avec <i>current</i>.</p>`)},
{t:'vêtements et tendances',x:pv(`catch on=devenir à la mode|I don't think this style will ever * here.
do away with=supprimer|The school has decided to * uniforms.
draw up=établir un plan, un contrat|The lawyer will * the contract.
dress up=s'habiller élégamment, se déguiser|It's an informal party: you don't need to *.
go over=revoir, vérifier|Let's * the figures once more.
grow out of=devenir trop grand pour|Children quickly * their shoes.
hand down=transmettre|My parents want to * this watch to my sister.
line up=se mettre en rang|The models have to * behind the curtain.
pop into=passer rapidement à|I just need to * the bank.
take off=enlever un vêtement|Please * your shoes before you come in.
tear up=déchirer|Don't * that letter: I need it!
try on=essayer un vêtement|Can I * this jacket, please?
wear out=s'user|These cheap shoes will * in a month.`,`<p>Un quatorzième sépare ses éléments : <i>I'll <b>show</b> you <b>round</b> the factory</i>, je te ferai visiter l'usine.</p>`)},
pa(`This painting is a real work * art.|of|a work <b>of</b> art
She * me a compliment on my dress.|paid / gave|<b>pay</b> sb a compliment ; compliment sb <b>on</b>
You should * a good example to the younger children.|set|<b>set</b> an example ; follow sb's example
Long skirts are * fashion again.|in|<b>in</b> fashion ; go <b>out of</b> fashion
Those jeans went * of fashion years ago.|out|<b>in</b> fashion ; go <b>out of</b> fashion
Your hair is too long: you should * a haircut.|have / get|<b>have</b> a haircut
She has very good taste * clothes.|in|have good taste <b>in</b>
He has a tendency * talk too much.|to|have a tendency <b>to</b> do
There's a new trend * men's fashion.|in|a trend <b>in</b> ; follow, set a trend
I'd advise you * buying that coat: it's too expensive.|against|advise sb <b>against</b> doing ; advise sb <b>to</b> do
She's anxious * her exam results.|about|anxious <b>about</b> ; anxious <b>to</b> do
They criticised him * wearing jeans to the ceremony.|for|criticise sb <b>for</b> doing
She insisted * paying.|on|insist <b>on</b> doing
Don't hurry: we have plenty * time.|of|plenty <b>of</b>
I must prepare * the interview.|for|prepare <b>for</b> sth ; prepare <b>to</b> do
He's very proud * his work.|of|proud <b>of</b>
For more details, please refer * page 12.|to|refer <b>to</b>
Stop staring * me!|at|stare <b>at</b>
This brush is used * cleaning shoes.|for|use sth <b>for</b> doing ; use sth <b>to</b> do
A big bag is useful * carrying books.|for|useful <b>for</b>`),
wf(`ADVERTISE|I saw an * for this job in the newspaper.|advertisement / advert / ad|advertisement, ad(vert), advertising, advertiser
ATTRACT|The castle is the town's main tourist *.|attraction|(un)attractive(ly), attraction
BEAUTY|The room was * decorated.|beautifully|beautiful(ly)
DECIDE|We have to make a * by Friday.|decision|decision, (in)decisive(ly), undecided
DESIRE|Everybody wants to live here: it's a very * area.|desirable|(un)desirable
ENTHUSE|She's very * about her new job.|enthusiastic|(un)enthusiastic(ally), enthusiasm, enthusiast
EXPECT|Her visit was completely *: nobody knew she was coming.|unexpected|(un)expected(ly), expectation, expectancy
FASHION|He follows every trend and only buys * clothes.|fashionable|(un)fashionable, (un)fashionably
LIKE|The twins look exactly *.|alike|alike, dislike, unlike, likeness, (un)likeable, liking
PRODUCE|The factory will increase * to 500 cars a day.|production|product, producer, production, (un)productive(ly)
SIMILAR|There is a striking * between the two designs.|similarity|dissimilar(ly), similarity
STYLE|You look very * in that coat!|stylish|(un)stylish(ly), stylist, stylishness
SUCCEED|The show was a great *.|success|success, (un)successful(ly)
USE|This old phone is completely *: it doesn't even switch on.|useless / unusable|usage, useful(ly), useless(ly), user, (un)usable`))],
cas:[{t:'La marque qui perd ses clientes',x:`<p>Une marque de vêtements namuroise vend en ligne au Royaume-Uni. Les ventes reculent. Elle te transmet cinq commentaires et te demande une note pour son équipe à Londres.</p><p><i>1. “I wish you sold larger sizes.”<br>2. “The coat is beautiful, although it's expensive.”<br>3. “I wish I hadn't bought these shoes: they wore out in a month.”<br>4. “It's time you changed your website.”<br>5. “Despite the high price, the quality is poor.”</i></p>`,
 et:[K("Que contient chaque commentaire ?","souhait pour maintenant|regret d'un achat|deux faits opposés","0 commentaire 1 :: <i>wish</i> + prétérit : ils ne le font pas, et il le faudrait.","2 commentaire 2 :: <i>although</i> : beau, mais cher.","1 commentaire 3 :: <i>wish</i> + past perfect : l'achat est passé.","0 commentaire 4 :: <i>It's time</i> + prétérit : le changement reste à faire.","2 commentaire 5 :: <i>despite</i> : prix élevé, mais mauvaise qualité."),
 T("Résume le commentaire 1 : <i>Customers can't find larger sizes. They wish they ______ larger sizes.</i>","could find|found","Souhait sur le présent : <i>could find</i> ou <i>found</i>.",{err:[["can find","Pas de présent après <i>wish</i>."],["had found","Ce serait un regret sur le passé."],["would find","Pas de <i>would</i> quand le sujet se plaint de sa propre situation."]]}),
 T("Résume le commentaire 3 : <i>One customer wishes she ______ our shoes.</i>","had not bought","Regret sur le passé : <i>wish</i> + past perfect.",{err:[["did not buy","L'achat est passé : <i>had not bought</i>."],["would not have bought","Pas de <i>would</i> : <i>had not bought</i>."]]}),
 T("Reformule le commentaire 2 : <i>In spite of ______, the coat is beautiful.</i>","the price|its price|the high price|its high price|being expensive|the fact that it is expensive|its being expensive","<i>in spite of</i> + nom, + -ing, ou <i>the fact that</i> + phrase.",{err:[["it is expensive","Devant une phrase, il faut <i>the fact that</i>."],["expensive","Il faut un nom ou un verbe en -ing : <i>the price, being expensive</i>."]]}),
 Q("« Le pantalon est à ma taille, mais la couleur ne me va pas. »","The trousers fit me, but the colour doesn't suit me. :: <i>fit</i> : la taille. <i>suit</i> : le style, la couleur.","The trousers suit me, but the colour doesn't fit me. :: Les deux verbes sont inversés.","The trousers match me, but the colour doesn't fit me. :: <i>match</i> : deux objets assortis.","The trouser fits me, but the colour doesn't suit me. :: <i>trousers</i> est toujours pluriel."),
 M("Coche les phrases <b>fautives</b> du premier brouillon.","+Although the quality is poor, but customers like the style. :: Un seul mot de concession.","-It's high time we did something about our sizes. :: Correct : prétérit après <i>It's high time</i>.","+Despite the shoes are expensive, they wear out quickly. :: <i>Although the shoes are expensive</i>.","+We hope customers would come back. :: Espoir réaliste : <i>will come back</i>.","-Our coats are popular, whereas our shoes get bad reviews. :: Correct : deux faits opposés."),
 R("Rédige la note : 90 à 110 mots. Ce que les clientes apprécient, ce qu'elles regrettent, deux mesures, une phrase d'espoir réaliste.",["une concession avec <i>although / even though</i>","une concession avec <i>despite / in spite of</i> + nom ou -ing","un souhait ou un regret avec <i>wish</i>","<i>It's time</i> + prétérit, ou <i>would rather</i> + sujet + prétérit","<i>hope</i> + <i>will</i>, pas <i>wish</i> + <i>will</i>"],"<i>Our customers like the style of our coats, even though they find them expensive. However, many of them wish we sold larger sizes. Despite their high price, our shoes wear out too quickly, and one customer wishes she had not bought them. It's time we changed two things. First, we should work with a manufacturer who can supply better materials. Second, it's high time we did something about our website, which looks old. We would rather customers waited a week longer than received poor quality. We hope that these changes will bring them back before the summer.</i>")],
 fin:"<i>I wish you sold</i> est une demande, <i>I wish I hadn't bought</i> est une plainte. Lire le temps, c'est lire le client."}]},
/* ---------------------------------------------------------------- 14 */
{id:'a14',ref:'Units 27-28',t:'Inversion, possessif ; le travail',but:"Mettre une phrase en relief dans un style formel, et placer l'apostrophe sans hésiter.",
n:[
{t:'L\'inversion après une expression négative',
 av:Q("<i>Never ______ such a mess.</i>","have I seen :: Expression négative en tête : ordre de la question.","I have seen :: Ordre normal impossible après <i>Never</i> en tête.","did I have seen :: Un seul auxiliaire : <i>have</i> est déjà là.","I saw :: Il manque l'inversion."),
 c:`<p>Une expression <b>négative ou restrictive</b> en tête de phrase déclenche l'<b>ordre de la question</b> : auxiliaire + sujet + verbe. Style formel, effet d'insistance.</p>${tab(['Expression','Exemple'],[['<b>Never, Rarely, Seldom</b>','<i>Never have I seen such a mess. Rarely do we eat out.</i>'],['<b>No sooner … than</b>','<i>No sooner had she arrived than it started to rain.</i>'],['<b>Hardly … when</b>','<i>Hardly had we sat down when the lights went out.</i>'],['<b>Not only … but also</b>','<i>Not only did he lose, but he also hurt his leg.</i>'],['<b>Under no circumstances, At no time</b>','<i>Under no circumstances should you open this door.</i>'],['<b>Little</b> + <i>know, realise</i>','<i>Little did she know what was going to happen.</i>'],['<b>Not until, Only when</b> + phrase','<i>Only when I got home did I notice the scratch.</i>']])}<p>Aussi : <i>She was nervous, <b>as were</b> the other candidates. <b>So cold was it</b> that the lake froze.</i></p><p class="ex"><i>We rarely eat out.</i> 1. <i>Rarely</i> en tête. 2. Pas d'auxiliaire : j'ajoute <i>do</i>. 3. <i>Rarely <b>do we eat</b> out.</i></p><p class="pg">Avec <i>Not until</i> et <i>Only when</i>, l'inversion porte sur la <b>principale</b>, pas sur la subordonnée : <i>Not until <b>I had finished</b> was I allowed out.</i></p>`,
 q:[tr("Réécris la phrase en commençant par l'expression donnée.",`I have never seen such a mess. Never * such a mess.|have I seen|Auxiliaire have + sujet + participe.
We rarely eat out. Rarely * out.|do we eat|Pas d'auxiliaire : do + sujet + base.
It started to rain as soon as she arrived. No sooner * than it started to rain.|had she arrived|No sooner had + sujet + participe … than.
The lights went out just after we sat down. Hardly * when the lights went out.|had we sat down|Hardly had + sujet + participe … when.
He lost, and he also hurt his leg. Not only *, but he also hurt his leg.|did he lose|Past simple : did + sujet + base.
You should never open this door. Under no circumstances * this door.|should you open|Modal + sujet + base.
Nobody ever told me about the changes. At no time * about the changes.|was I told / did anybody tell me / did anyone tell me|Passif : was + sujet + participe.
She had no idea what was going to happen. Little * what was going to happen.|did she know|Little did + sujet + know : elle ne savait pas du tout.
I only noticed the scratch when I got home. Only when I got home * the scratch.|did I notice|L'inversion porte sur la principale.
I didn't find out until the next morning. Not until the next morning * out.|did I find|did + sujet + base.
He seldom makes mistakes. Seldom * mistakes.|does he make|3e personne : does + sujet + base.`),
 qt("Choisis le mot juste.",`No sooner had he left * she called.|than :: <i>No sooner … than</i>.|when :: <i>when</i> va avec <i>Hardly</i>.|that :: Pas dans cette construction.
Hardly had he left * she called.|when :: <i>Hardly … when</i>.|than :: <i>than</i> va avec <i>No sooner</i>.|that :: Pas dans cette construction.
* until I had finished was I allowed to leave.|Not :: <i>Not until</i> + phrase, puis inversion.|Only :: <i>Only when</i> ou <i>Only after</i>.|Hardly :: <i>Hardly had I</i>…
She was nervous, * were the other candidates.|as :: <i>as</i> + auxiliaire + sujet.|so :: <i>and so were</i>…|like :: <i>like</i> + nom, sans verbe.
* did he know that everyone was watching him.|Little :: <i>Little did he know</i> : il ne se doutait pas.|So :: <i>So did he</i> : lui aussi.|Few :: <i>few</i> est un quantificateur.
Not only did she win, * she also broke the record.|but :: <i>Not only … but also</i>.|and :: La paire est <i>not only … but also</i>.|than :: <i>than</i> va avec <i>No sooner</i>.`),
 ju(`+Rarely do we eat out.|do + sujet + base.
-Rarely we eat out.|Inversion obligatoire : Rarely do we eat out.
+We rarely eat out.|rarely à sa place normale : pas d'inversion.
-Never I have been so embarrassed.|Never have I been.
+No sooner had he left than she called.|No sooner … than.
-No sooner had he left when she called.|No sooner … than ; Hardly … when.
-Little he knew what was coming.|Little did he know.
+Only when I read the letter did I understand.|Inversion dans la principale.
-Only when did I read the letter I understood.|Only when I read the letter did I understand.
+At no time were we in danger.|be + sujet.
-Not only he lost, but he also hurt his leg.|Not only did he lose.`)]},
{t:'So do I, neither do I',
 av:Q("<i>“I can't swim.” “______”</i> (« Moi non plus. »)","Neither can I. :: Phrase négative : <i>Neither</i> ou <i>Nor</i>, puis auxiliaire + sujet.","So can I. :: « Moi aussi, je sais nager. »","Neither I can. :: Il faut l'inversion.","So can't I. :: <i>So</i> ne se combine pas avec une négation."),
 c:`${tab(['On me dit…','Je réponds',''],[['une phrase <b>affirmative</b>','<b>So</b> + auxiliaire + sujet','<i>“I love jazz.” “So do I.”</i>'],['une phrase <b>négative</b>','<b>Neither / Nor</b> + auxiliaire + sujet','<i>“I can\'t swim.” “Neither can I.”</i>']])}<p>L'auxiliaire est celui de la phrase entendue. S'il n'y en a pas : <i>do, does, did</i>.</p><ul><li><i>“I'm tired.” “So <b>am</b> I.”</i></li><li><i>“I went to Dublin.” “So <b>did</b> my sister.”</i></li><li><i>“I've never been there.” “Neither <b>have</b> we.”</i> (<i>never</i> rend la phrase négative)</li></ul><p class="ex"><i>“She works in Ghent.” “So ___ my brother.”</i> <i>works</i> : present simple, troisième personne, donc <b>does</b>.</p><p class="pg">Le pronom sujet, pas le complément : ✗ <i>Neither me</i> au lieu de <i>Neither do I</i> dans un registre soigné. Et ✗ <i>So I do</i> ne signifie pas « moi aussi ».</p>`,
 q:[X(()=>{const t=pk(['ps','pc','ppf','pas','pasc','will']),v=pk(VB),k=pk([0,1]),x={ps:'do',pc:'am',ppf:'have',pas:'did',pasc:'was',will:'will'}[t],a=k?[`Neither ${x} I`,`Nor ${x} I`]:[`So ${x} I`];
  return T(`Réponds « ${k?'Moi non plus':'Moi aussi'} » en trois mots.<p>${en(`“${form(t,'I',v,k).replace(/(do|did|have|was) not/,"$1n't").replace('will not',"won't").replace('I am',"I'm")} ${v[5]}.” “${B}.”`)}</p>`,a.join('|'),`${k?'Phrase négative : Neither ou Nor':'Phrase affirmative : So'} + auxiliaire (<b>${x}</b>) + sujet. ${en(`“${a[0]}.”`)}`,{err:[[`${k?'So':'Neither'} ${x} I`,k?'So répond à une phrase affirmative.':'Neither répond à une phrase négative.'],[`${k?'Neither':'So'} I ${x}`,'Il faut l\'inversion : auxiliaire puis sujet.'],...(t==='pas'||t==='ps'?[]:[[`${k?'Neither':'So'} do I`,`Reprends l'auxiliaire de la phrase : ${x}.`]])],h:['La phrase est-elle affirmative ou négative ? Quel est son auxiliaire ?']})}),
 tr("Complète la réponse courte.",`“She works in Ghent.” “* my brother.”|So does|Affirmatif, 3e personne au présent : So does.
“I went to Dublin last year.” “* my sister.”|So did|Affirmatif, past simple : So did.
“I've never been there.” “* we.”|Neither have / Nor have|never rend la phrase négative.
“We can't come on Friday.” “* Tom.”|Neither can / Nor can|Négatif : Neither + modal.
“The boss is angry.” “* the clients.”|So are|Affirmatif ; sujet pluriel : are.
“He won't sign.” “* his partner.”|Neither will / Nor will|Négatif : Neither will.
“They had already left.” “* everyone else.”|So had|Affirmatif, past perfect : So had.
“She doesn't drink coffee.” “* her husband.”|Neither does / Nor does|Négatif, 3e personne au présent.`),
 ju(`+“I love jazz.” “So do I.”|Affirmatif.
-“I love jazz.” “So I do.”|Il faut l'inversion : So do I.
+“I don't smoke.” “Neither do I.”|Négatif.
-“I don't smoke.” “So do I.”|So répond à une phrase affirmative : Neither do I.
+“He's Belgian.” “So are they.”|be, accordé avec le nouveau sujet.
-“I went home.” “So was I.”|Past simple : So did I.
+“I haven't finished.” “Nor have I.”|Nor = Neither.
-“We can't wait.” “Neither we can.”|Neither can we.
-“She lives here.” “So do he.”|3e personne : So does he.`)]},
{t:'Le possessif : \'s, s\' ou of',
 av:Q("« la paie des ouvriers »","the workers' pay :: Pluriel régulier en -s : l'apostrophe seule, après le s.","the worker's pay :: Un seul ouvrier.","the workers's pay :: Pas de second s après un pluriel en -s.","the workers pay :: Sans apostrophe, ce serait un verbe : « les ouvriers paient »."),
 c:`${tab(['Possesseur','Forme','Exemple'],[['singulier','<b>\'s</b>','<i>the manager\'s office</i>'],['pluriel irrégulier','<b>\'s</b>','<i>the children\'s toys, women\'s rights</i>'],['pluriel en -s','<b>\'</b>','<i>the workers\' pay, my parents\' house, the Smiths\' house</i>'],['durée','<b>\'s</b> ou <b>\'</b>','<i>an hour\'s wait, in ten minutes\' time</i>'],['groupe de mots','<b>\'s</b> à la fin','<i>Tom and Ana\'s flat</i>'],['une chose','<b>of</b>','<i>the back of the computer</i>']])}<ul><li>Devant un nom : <i>my, your, his, her, its, our, their</i>. À la place du nom : <i>mine, yours, his, hers, ours, theirs</i>.</li><li><i>She's a friend <b>of mine</b></i> = <i>one of my friends</i>.</li></ul><p class="ex">« le bureau des directeurs ». Écris d'abord le possesseur : <i>the managers</i>. Il finit par -s : j'ajoute l'apostrophe seule. <i>the managers<b>'</b> office</i>.</p><p class="pg"><b>its</b> : possessif. <b>it's</b> : <i>it is</i> ou <i>it has</i>. Remplace par <i>it is</i> : si la phrase casse, écris <i>its</i>. <i>The company lost <b>its</b> biggest client.</i></p>`,
 q:[X(()=>K("Comment exprimer la possession ?","'s|' seul|of",...sh(["0 the manager → office :: Singulier : <i>the manager's office</i>.","0 the children → toys :: Pluriel irrégulier : <i>the children's toys</i>.","0 women → rights :: Pluriel irrégulier : <i>women's rights</i>.","0 one hour → wait :: Durée au singulier : <i>an hour's wait</i>."]).slice(0,2),...sh(["1 the workers → pay :: Pluriel en -s : <i>the workers' pay</i>.","1 my parents → house :: Pluriel en -s : <i>my parents' house</i>.","1 the Smiths → house :: Nom de famille au pluriel : <i>the Smiths' house</i>.","1 ten minutes → time :: Durée au pluriel : <i>in ten minutes' time</i>."]).slice(0,2),pk(["2 the computer → back :: Une chose : <i>the back of the computer</i>.","2 the page → bottom :: Une chose : <i>the bottom of the page</i>."]))),
 tr("Transforme. Attention à l'apostrophe.",`the office of the manager = the * office|manager's|Singulier : 's.
the toys of the children = the * toys|children's|Pluriel irrégulier : 's.
the pay of the workers = the * pay|workers'|Pluriel en -s : apostrophe seule.
the house of my parents = my * house|parents'|Pluriel en -s : apostrophe seule.
the rights of women = * rights|women's|Pluriel irrégulier : 's.
a wait of one hour = an * wait|hour's|Durée au singulier : 's.
in ten minutes = in ten * time|minutes'|Durée au pluriel : apostrophe seule.
the flat of Tom and Ana = Tom and * flat|Ana's|Groupe de mots : 's à la fin.
She's one of my friends. = She's a friend of *.|mine|of + pronom possessif.
That car belongs to them. = That car is *.|theirs|Pronom possessif, sans apostrophe.
This desk belongs to her. = This desk is *.|hers|Pronom possessif, sans apostrophe.`),
 qt("Choisis la forme juste.",`The company lost * biggest client.|its :: Possessif, sans apostrophe.|it's :: <i>it is biggest client</i> : la phrase casse.|his :: Une entreprise : <i>its</i>.
* been a long day.|It's :: <i>It has been</i>.|Its :: Possessif : il manquerait un nom.|It :: Il manque l'auxiliaire <i>has</i>.
My office is on the first floor. Where's *?|yours :: Pronom, à la place de <i>your office</i>.|your :: Déterminant : il lui faut un nom.|your's :: N'existe pas.
We're going to * house for dinner.|the Smiths' :: La famille Smith : pluriel, apostrophe seule.|the Smith's :: Un seul Smith.|the Smiths :: Il manque l'apostrophe.
He's an old friend of *.|ours :: <i>of</i> + pronom possessif.|us :: <i>of</i> + pronom complément : pas dans cette construction.|our :: Déterminant : il lui faut un nom.`),
 ju(`+The company lost its biggest client.|Possessif, sans apostrophe.
-The company lost it's biggest client.|it's = it is ; il faut its.
+The children's toys are everywhere.|Pluriel irrégulier : 's.
-The childrens' toys are everywhere.|children est déjà pluriel : children's.
+He's a friend of mine.|of + pronom possessif.
-He's a friend of me.|a friend of mine.
+I'll be back in two weeks' time.|Durée au pluriel.
-That car is their's.|theirs, sans apostrophe.
+The end of the story is sad.|Une chose : of.
-My parent's house is in Mons: they bought it in 1990.|Deux parents : my parents' house.`)]},
...voc({t:'Le travail : les mots voisins',x:tm(`overtime=les heures supplémentaires;promotion=une promotion;pension=la retraite, la somme versée|She got a [promotion]: she's now head of the department.|When he turns 67, he'll receive a state [pension].|I did ten hours of [overtime] last week.
firm=un cabinet;business=les affaires|She works for a law [firm].|Is this trip for [business] or pleasure?
union=un syndicat;charity=une association caritative|The [union] has called a strike for better pay.|He gives money to a [charity] that helps homeless people.
employer=l'employeur;employee=un salarié;staff=le personnel, collectif|My [employer] pays me on the 25th of each month.|Every [employee] receives a contract on the first day.|The hotel has a [staff] of fifty.
job=un emploi, dénombrable;work=le travail, indénombrable;career=une carrière|I've just applied for a [job] as a waiter.|I have a lot of [work] to do this week.|She had a long and brilliant [career] in politics.
earn=gagner un salaire;win=gagner un prix, un match;gain=acquérir|How much does a nurse [earn]?|This job will help you to [gain] experience.|Our team is going to [win] the match.
raise=augmenter quelque chose, lever;rise=augmenter, monter|Prices will [rise] again next year.|The company is going to [raise] its prices.
wages=la paie, à l'heure ou à la semaine;salary=le salaire, au mois ou à l'année|She earns an annual [salary] of €40,000.|The workers get their [wages] every Friday.
commute=faire la navette domicile-travail;deliver=livrer|I [commute] from Mons to Brussels by train every day.|Can you [deliver] this parcel before noon?
retire=prendre sa retraite;resign=démissionner|He's going to [retire] when he turns 65.|She had an argument with her boss and decided to [resign].`,`<p>« Licencier » se traduit selon la <b>cause</b> : <i>fire</i>, pour une faute ; <i>sack</i>, le même sens, familier ; <i>100 workers were <b>made redundant</b></i>, pour raison économique. <i>company</i> est le terme général pour une entreprise.</p>`)},
{t:'l\'entreprise',x:pv(`back out=se désister|They've already signed, so they can't * now.
bring out=lancer un produit|The company will * a new model in May.
close down=fermer, pour une entreprise|If sales don't improve, the shop will have to *.
see to=s'occuper de|Don't worry about the tickets: I'll * them.
set out=entreprendre, avoir pour but (to do)|If you * to change everything at once, you'll fail.
set to=s'y mettre|There's a lot to do, so we'd better *.
set up=créer une entreprise|She wants to * her own company.
slow down=ralentir|The economy is beginning to *.
speed up=accélérer|New machines would * production.
stand in for=remplacer|Can you * me while I'm away?
take on=embaucher|We're so busy that we need to * three new people.
take over=racheter, prendre le contrôle de|A German group wants to * the company.
turn down=refuser|It was hard to * such a good offer.`,`<p>Un quatorzième sépare ses éléments : <i>It's hard, but I'll <b>see</b> it <b>through</b></i>, je le mènerai jusqu'au bout.</p>`)},
pa(`After three hours, we finally * an agreement.|reached / came to|<b>reach</b>, <b>come to</b> an agreement
She's in Paris * business.|on|<b>on</b> business ; do business <b>with</b>
I'd like to * a complaint.|make|<b>make</b> a complaint ; a letter of complaint
I'm going to * a day off tomorrow.|take / have|<b>take</b> a day off
We have to * a decision today.|make / take / reach|<b>make / take / reach</b> a decision
The night nurse goes * duty at ten in the evening, when the others go home.|on|<b>on</b> duty ; <b>off</b> duty
You should put more effort * your work.|into|put effort <b>into</b> ; make an effort
She wants to gain experience * marketing.|in|gain experience <b>in</b>
One moment, please: I'll put you * hold.|on|put, keep sb <b>on</b> hold
He takes an interest * politics.|in|take an interest <b>in</b> ; in your interest to do
I'm going to apply * that job.|for|apply <b>for</b>
He's been * of work for a year.|out|<b>out of</b> work ; <b>at</b> work
Three people were absent * the meeting.|from|absent <b>from</b>
Please attach your CV * the application form.|to|attach sth <b>to</b>
It all depends * the salary.|on|depend <b>on</b>
She's very good * her job.|at|good <b>at</b> ; good <b>to</b> sb ; good <b>for</b> sb
He wants to qualify * a teacher.|as|qualify <b>as</b>
Who is responsible * the budget?|for|responsible <b>for</b>
The firm specialises * tax law.|in|specialise <b>in</b>
She works * a nurse in Liège.|as|work <b>as</b> + métier ; work <b>for</b> + employeur`),
wf(`ADD|There is an * charge for delivery.|additional / added|added, addition, additional(ly)
APPLY|I've sent my * for the job.|application|(in)applicable, applied, applicant, application
COMMERCE|Critics loved the film, but it wasn't a * success.|commercial|commercial(ly)
DEDICATE|Thank you for your hard work and *.|dedication|dedicated, dedication
EFFECT|This is a highly * method: it works every time.|effective|(in)effective(ly)
EMPLOY|* is high: many people can't find a job.|Unemployment|(un)employed, (un)employable, (un)employment, employer, employee
HELP|The staff were very *: they answered all our questions.|helpful|(un)helpful(ly), helpless(ly), helping, helper
INDUSTRY|This used to be an * area, full of factories.|industrial|industrial(ly), industrious(ly)
MACHINE|The factory has invested in new *.|machinery / machines|machinery
MANAGE|The factory closed because of bad *.|management|managing, management, manager
MEET|I have an important * with a client at three.|meeting|meeting
PROFESSION|Arriving late for an interview is very *.|unprofessional|(un)professional(ly)
QUALIFY|He left school without any *.|qualifications|(un)qualified, qualifying, qualification
RESPONSIBLE|It's * to drive so fast.|irresponsible|irresponsible, (ir)responsibly, (ir)responsibility
SUPERVISE|Trainees work under the * of an engineer.|supervision|supervision, supervisor
WORK|The * are on strike for better pay.|workers|working, (un)workable, worker, works`))],
cas:[{t:'Le rachat',x:`<p>Un groupe allemand rachète une entreprise de Seneffe. La direction doit informer le personnel anglophone. Voici le début du message.</p><p><i>As you may have heard, the Krämer group is taking over our company. No sooner had we signed the agreement than the rumours started. At no time did we discuss closing the factory. Not only will all jobs be kept, but the group will also take on twenty people next year. Under no circumstances will your contracts be changed without the union's agreement.</i></p>`,
 et:[M("Coche ce que le message affirme.","+The factory will stay open. :: <i>At no time did we discuss closing the factory</i> : la fermeture n'a jamais été évoquée.","-The rumours started before the agreement was signed. :: <i>No sooner had we signed… than</i> : juste après.","+Twenty new people will be hired next year. :: <i>take on</i> : embaucher.","-The company can change the contracts alone. :: <i>Under no circumstances… without the union's agreement</i>.","+The jobs are not at risk. :: <i>Not only will all jobs be kept</i>."),
 T("Mets en relief : <i>We never discussed redundancies.</i> → <i>At no point ______ redundancies.</i>","did we discuss","Past simple : <i>did</i> + sujet + base.",{err:[["we discussed","Il faut l'inversion : <i>did we discuss</i>."],["did we discussed","Après <i>did</i> : la base."],["we did discuss","L'auxiliaire passe devant le sujet."]]}),
 T("Mets en relief : <i>We signed only after we had read every clause.</i> → <i>Only after we had read every clause ______.</i>","did we sign","L'inversion porte sur la principale : <i>did we sign</i>.",{err:[["we signed","Après <i>Only after…</i> : inversion dans la principale."],["had we signed","Le past perfect est dans la subordonnée ; la principale est au past simple."]]}),
 T("« les contrats des travailleurs » : <i>the ______ contracts</i> (un mot)","workers'|employees'","Pluriel en -s : apostrophe seule.",{err:[["worker's","Un seul travailleur."],["workers","Il manque l'apostrophe."],["workers's","Pas de second s."]]}),
 Q("Un journaliste demande si des salariés seront licenciés pour raison économique. Il emploie…","Will anyone be made redundant? :: Licenciement économique.","Will anyone be fired? :: Renvoi pour une faute.","Will anyone retire? :: Départ à la retraite.","Will anyone resign? :: Démission."),
 M("Coche les phrases <b>fautives</b> de la suite du message.","+The group is proud of it's Belgian factory. :: Possessif : <i>its</i>.","-We're looking forward to the new managers' visit. :: Correct : pluriel en -s, apostrophe seule.","+Rarely a takeover has been so well prepared. :: Inversion : <i>Rarely has a takeover been</i>.","+Your wages will raise by 2% in January. :: Sans complément : <i>rise</i>.","-If you have any questions, please apply to your manager. :: Correct : s'adresser à."),
 R("Rédige la fin du message : 80 à 100 mots, ton formel et rassurant. Ce qui change, ce qui ne change pas, à qui s'adresser.",["une inversion correcte après une expression négative","un possessif pluriel avec l'apostrophe au bon endroit","<i>its</i> et <i>it's</i> distingués","le vocabulaire juste (<i>rise, take on, staff, union, wages</i>)","aucune contraction, formule de clôture"],"<i>The takeover will change several things. The group will invest five million euros in new machinery, and its engineers will visit our factory next month. Wages will rise by 2% in January. However, your contracts will stay the same. At no time have the new owners asked us to reduce the staff, and we have the union's support for this agreement. Not until all your questions have been answered will we take any further decision. The employees' representatives will hold a meeting on Monday at 2 p.m. If you cannot attend, please contact the human resources department.<br>Yours sincerely,</i>")],
 fin:"L'inversion donne du poids à un engagement. Une par message suffit ; à chaque phrase, elle devient ridicule."}]},
/* ---------------------------------------------------------------- 15 */
{id:'a15',ref:'The Firm',t:'The Firm, de John Grisham',but:"Connaître l'intrigue, les personnages et les faux noms, puis t'en servir pour écrire.",
n:[
{t:'Le piège doré : chapitres 1 à 8',
 av:Q("Ailleurs, on propose à Mitch entre 68 000 et 76 000 dollars. À Memphis : 80 000, une BMW neuve et une aide pour une maison. À quoi sert cette générosité dans le roman ?","à le rendre dépendant du cabinet :: C'est le prix du rêve : un salaire, une voiture, une maison, et une liberté perdue.","à compenser une mauvaise réputation connue de tous :: On lui dit au contraire que presque personne ne quitte le cabinet.","à remercier sa famille, cliente du cabinet :: Mitch est né pauvre, dans le Kentucky."),
 c:`${tab(['Chapitre','À retenir'],[['1','Mitch McDeere, 25 ans, parmi les cinq premiers de Harvard, spécialiste du <b>droit fiscal international</b>. Marié à Abby. Un frère, Ray.'],['2','Bendini, Lambert & Locke, Front Street, Memphis. Règle n° 1 : <b>le secret</b>. 80 heures par semaine, 100 en période fiscale. Pas d\'alcool à midi. Deux villas aux Caïmans.'],['3','Au 5<sup>e</sup> étage, <b>DeVasher</b> écoute tout. Kozinski et Hodge parlent au FBI. À Chicago, Lazarov veut leur mort.'],['4','Kozinski et Hodge meurent à Grand Cayman dans l\'explosion de leur bateau. Le guide aussi.'],['5','Mitch travaille pour <b>Avery Tolleson</b> et facture 100 dollars de l\'heure. DeVasher retrouve Ray, en prison à Brushy Mountain : un « levier » possible.'],['6','Pendant un dîner, des micros sont posés dans toute la maison.'],['7','Cinq avocats morts en quinze ans. <b>Tarrance</b>, du FBI : ne fais confiance à personne.'],['8','Ray donne le nom d\'<b>Eddie Lomax</b>, détective privé. Mitch lui demande d\'enquêter.']])}<p class="ex">Pour raconter un chapitre : <b>qui</b>, <b>où</b>, <b>ce qui change</b>. Chapitre 4 : <i>Two associates die in a boat explosion at Grand Cayman, and Mitch begins to wonder.</i></p><p class="pg">Le livre écrit <i>Lamar Quin</i> ; la page des activités écrit « Quinn ». La page de copyright annonce « The <i>Film</i> » : c'est une coquille.</p>`,
 q:[ju(`+Mitch was one of the top five students in his year at Harvard Law School.|Chapitre 1.
+The firm offered him $80,000, a new BMW and help with a house.|Chapitre 1.
-The other firms offered him more money, but he preferred Memphis.|Chapitre 1 : les autres offres allaient de 68 000 à 76 000 dollars.
-Mitch comes from a rich family.|Chapitre 1 : il est né pauvre, dans le Kentucky.
+Mitch specialises in international tax law.|Chapitre 1.
-Lawyers at the firm can drink wine at lunchtime.|Chapitre 2 : pas d'alcool à midi.
+New associates work about eighty hours a week.|Chapitre 2 : 80 heures, 100 en période fiscale.
+DeVasher, the head of security, works on the fifth floor.|Chapitre 3.
-DeVasher secretly works for the FBI.|Chapitre 3 : il dirige la sécurité du cabinet.
+Kozinski and Hodge had been talking to the FBI.|Chapitres 3 et 4.
-Kozinski and Hodge were killed in a car crash in Memphis.|Chapitre 4 : l'explosion d'un bateau, à Grand Cayman.
+Microphones were hidden in every room of the McDeeres' house.|Chapitre 6.
-Tarrance advised Mitch to trust the partners.|Chapitre 7 : ne faire confiance à personne.
+Five lawyers from the firm had died in fifteen years.|Chapitre 7.
-Mitch hid his meeting with Tarrance from the firm.|Chapitre 7 : il le signale, et Locke lui interdit tout contact.
+Ray gave Mitch the name of a private investigator.|Chapitre 8 : Eddie Lomax.`,'Coche les phrases conformes au roman.'),
 chron(`Mitch accepts the firm's offer.|2
The McDeeres buy a house in East Meadowbrook.|4
Kozinski and Hodge are buried.|4
Mitch learns to bill his clients $100 an hour.|5
Microphones are hidden in the McDeeres' house.|6
Tarrance speaks to Mitch in a café.|7
Ray tells Mitch about Eddie Lomax.|8`)]},
{t:'L\'étau : chapitres 9 à 16',
 av:Q("Au chapitre 12, le directeur du FBI ne laisse que deux possibilités à Mitch. Lesquelles ?","aider le FBI, ou aller en prison avec les autres :: Voyles veut des copies de dossiers et un témoin.","quitter le cabinet, ou devenir associé :: Aucun avocat n'a quitté le cabinet vivant.","dénoncer Tarrance, ou perdre Abby :: C'est DeVasher qui le menace au sujet d'Abby."),
 c:`${tab(['Chapitre','À retenir'],[['9','Grand Cayman avec Avery. Mitch passe la nuit avec une femme sur la plage : DeVasher a les <b>photos</b>. <b>Barry Abanks</b>, père du guide mort, juge l\'accident louche.'],['10','Lomax rend son enquête : les morts étaient des meurtres. Mitch dit tout à Abby, loin des micros.'],['11','Un faux client tue Lomax. <b>Tammy</b>, sa secrétaire, devient l\'alliée de Mitch.'],['12','Washington. <b>Voyles</b> révèle tout : le cabinet appartient aux <b>Morolto</b>, une famille mafieuse de Chicago, et blanchit son argent.'],['13','Rendez-vous avec Tarrance dans un magasin de chaussures. DeVasher montre les photos à Mitch.'],['14','Tammy loue un bureau et un gros photocopieur. Échange de <b>mallettes identiques</b> dans l\'ascenseur.'],['15','Mitch négocie : <b>2 millions de dollars et la libération de Ray</b>.'],['16','Abby fait semblant de partir chez ses parents. Aux Caïmans, Tammy drogue Avery ; les deux femmes copient les dossiers toute la nuit.']])}<p class="ex">Pourquoi ces morts sont-elles suspectes ? Le camion qui a tué Alice Knauss était volé. Robert Lamm est mort là où l'on ne chasse pas. John Mickel a laissé une lettre <b>tapée</b> et une vieille arme de criminel. Le bateau de Kozinski et Hodge était loin de sa zone, et les corps étaient intacts.</p><p class="pg">Ne confonds pas <b>Tarrance</b> (FBI, Memphis) et <b>Tarry Ross</b> (FBI, corrompu, à partir du chapitre 17).</p>`,
 q:[ju(`+On Grand Cayman, Mitch spent the night with a woman on the beach.|Chapitre 9.
-DeVasher never found out about the woman on the beach.|Chapitre 9 : il possède les photos.
+Barry Abanks does not believe that his son's death was an accident.|Chapitre 9.
+The lorry that killed Alice Knauss had been stolen.|Chapitre 10.
-Mitch told Abby the truth in their living room.|Chapitre 10 : loin des micros.
+Lomax was shot by a man who pretended to be a client.|Chapitre 11 : « Al Kilbury ».
-After Lomax's death, Tammy refused to help Mitch.|Chapitre 11 : elle devient son alliée.
+The firm belongs to a Mafia family from Chicago.|Chapitre 12 : les Morolto.
-The FBI promised to leave Mitch alone if he refused to help.|Chapitre 12 : il irait en prison avec les autres.
+Mitch and Tammy exchanged identical briefcases in the lift.|Chapitre 14.
+Mitch asked for two million dollars and his brother's release.|Chapitre 15.
-Abby went to stay with her parents, as she had told everyone.|Chapitre 16 : elle s'envole pour les Caïmans.
+Tammy drugged Avery in order to take his keys.|Chapitre 16.
-The women needed a week to copy the files at Grand Cayman.|Chapitre 16 : une nuit.`,'Coche les phrases conformes au roman.'),
 chron(`Mitch travels to Grand Cayman with Avery.|9
Lomax tells Mitch what he has discovered.|10
Mitch tells Abby everything, far from the microphones.|10
A false client shoots Lomax.|11
Voyles explains who owns the firm.|12
Mitch and Tarrance pretend to fight in a shoe shop.|13
Tammy rents an office in the Cotton Shipping Building.|14
Mitch asks for two million dollars and Ray's release.|15
Abby and Tammy copy Avery's files.|16`)]},
{t:'La fuite : chapitres 17 à 25',
 av:Q("Pourquoi Mitch rompt-il avec le FBI au chapitre 20 ?","un agent du FBI, Tarry Ross, a vendu l'information à la Mafia :: Le FBI ne peut plus le protéger.","le FBI refuse de libérer Ray :: Ray s'est évadé au chapitre 19, comme convenu.","Tarrance est arrêté :: C'est Tarry Ross que Voyles fait arrêter."),
 c:`${tab(['Chapitre','À retenir'],[['17','Les copies sont triées à Brentwood, près de Nashville. <b>Tarry Ross</b> renseigne la Mafia.'],['18','Un ordinateur enregistre chaque copie : DeVasher comprend.'],['19','Ray s\'évade par une échelle de corde. On envoie Mitch aux Caïmans en jet : un piège.'],['20','Le cabinet prévoit de faire exploser le jet. Tarrance prévient Mitch par un code. Mitch rompt avec le FBI et s\'enfuit.'],['21','Ray et Abby se retrouvent au Perdido Beach Hilton.'],['22','Mitch transfère <b>10 millions</b> : 1 à sa mère, 1 aux parents d\'Abby, 1 à Tammy, 7 en Suisse. Ils se cachent au Blue Tide.'],['23','Panama City Beach. <b>Andy Patrick</b>, le réceptionniste, se tait contre 5 000 dollars par jour.'],['24','Seize heures de témoignage filmé. Lamar Quin reconnaît Ray… et ne dit rien.'],['25','Sur la jetée, Ray tue <b>Rimmer</b>. Abanks les emmène en bateau. <b>51 arrestations</b>.']])}<p class="ex">La fin en trois phrases : <i>Mitch gives the FBI the files and sixteen hours of evidence on film. Fifty-one members of the firm are arrested. Mitch, Abby and Ray sail away in the Caribbean.</i></p><p class="pg">Mitch prend 10 millions au cabinet, mais négocie 2 millions avec le FBI. Ce sont deux sommes différentes.</p>`,
 q:[ju(`+The copies of the files were sorted in a flat near Nashville.|Chapitre 17 : à Brentwood.
+Tarry Ross, an FBI agent, sold information to the Mafia.|Chapitres 17 et 20.
-Nobody could know how many copies Mitch had made.|Chapitre 18 : un ordinateur enregistre chaque copie.
+Ray escaped from prison with a rope ladder.|Chapitre 19.
-The firm planned to kill Mitch in his BMW.|Chapitre 20 : en faisant exploser le jet.
+Tarrance warned Mitch with the name “Judge Henry Hugo”.|Chapitre 20.
-Mitch trusted the FBI until the end of the story.|Chapitre 20 : il rompt avec le FBI.
+Mitch sent one million dollars to his mother.|Chapitre 22.
-Mitch gave the ten million dollars back to the firm.|Chapitre 22 : 3 millions à des proches, 7 en Suisse.
+Andy Patrick was paid $5,000 a day to keep quiet.|Chapitre 23.
-Lamar Quin recognised Ray and called DeVasher.|Chapitre 24 : il ne dit rien.
+Ray killed Aaron Rimmer on the pier.|Chapitre 25.
+Fifty-one members of the firm were arrested.|Chapitre 25.
-Mitch, Abby and Ray flew to South America.|Chapitre 25 : ils partent en bateau. C'est ce que Tammy fait croire au FBI.`,'Coche les phrases conformes au roman.'),
 chron(`Abby gives Tarrance the instructions for the first million.|17
DeVasher understands who has copied Avery's files.|18
Ray escapes from prison.|19
Tarrance warns Mitch: “Judge Henry Hugo”.|20
Ray waits for Abby at the Perdido Beach Hilton.|21
Mitch moves ten million dollars.|22
Andy Patrick agrees to keep quiet for money.|23
Lamar Quin recognises Ray and says nothing.|24
Barry Abanks takes them away by boat.|25`)]},
{t:'Qui est qui, et sous quel nom',
 av:Q("Qui se cache derrière le nom « Doris Greenwood » ?","Tammy, la secrétaire de Lomax :: Elle loue sous ce nom le bureau du Cotton Shipping Building.","Abby, la femme de Mitch :: Abby devient Rachel James, puis Jackie Nagel.","Kay Quin, la femme de Lamar :: Elle garde son nom."),
 c:`${tab(['Camp','Personnages'],[['<b>le cabinet</b>','Oliver Lambert (la façade aimable), Nathan Locke (yeux froids, grandi chez les Morolto), Avery Tolleson (mentor de Mitch), Lamar Quin (l\'ami), DeVasher (sécurité), Aaron Rimmer (son homme de main)'],['<b>la Mafia</b>','Joey Morolto (le chef), Lazarov (son représentant à Chicago)'],['<b>le FBI</b>','Wayne Tarrance, F. Denton Voyles (directeur), Tarry Ross (corrompu)'],['<b>avec Mitch</b>','Abby, Ray, Tammy Hemphill, Eddie Lomax, Barry Abanks, Andy Patrick']])}${tab(['Nom d\'emprunt','Qui','Où'],[['Doris ; Doris Greenwood ; Libby','Tammy','ses lettres ; le bureau ; le bar avec Avery'],['Rachel James ; Jackie Nagel','Abby','Perdido Beach Hilton ; Blue Tide'],['Sam Fortune ; « Barry Abanks »','Mitch','billets et colis ; mot de passe à Brentwood'],['Lee Stevens','Ray','Perdido Beach Hilton'],['Judge Henry Hugo','Tarrance','code au téléphone : « fuis »'],['Alfred','Tarry Ross','son nom pour les Palumbo'],['Al Kilbury','un tueur','le faux client de Lomax']])}<p class="ex">Astuce : classe chaque faux nom par <b>lieu</b>. Au Perdido Beach Hilton : Rachel James et Lee Stevens, donc Abby et Ray.</p><p class="pg">« Barry Abanks » est à la fois une personne et le mot de passe qu'emploie Mitch.</p>`,
 q:[(()=>{const l=li(`Mitch McDeere|the young lawyer who traps both the Mafia and the FBI
Abby McDeere|the teacher who first feels lonely, then helps her husband to escape
Ray McDeere|the brother who speaks several languages and escapes from prison
Oliver Lambert|the charming senior partner, a perfect cover for the firm
Nathan Locke|the partner with cold eyes, who grew up with the Moroltos
Avery Tolleson|the partner who trains Mitch, drinks and runs after women
Lamar Quin|the friend from the firm who recognises Ray and says nothing
DeVasher|the head of security, on the fifth floor
Lazarov|the Moroltos' man in Chicago
Aaron Rimmer|the blond man with a moustache who attacks Abby on the pier
Wayne Tarrance|the FBI agent who first speaks to Mitch in Memphis
Denton Voyles|the director of the FBI
Tarry Ross|the FBI agent who sells information to the Mafia
Eddie Lomax|the private investigator who used to be a policeman
Tammy Hemphill|the secretary who photocopies thousands of files for Mitch
Barry Abanks|the owner of a diving school whose son was killed
Andy Patrick|the hotel receptionist who has been in prison and keeps quiet for money`);return X(()=>{const x=sh(l).slice(0,4);return Q(`Who is ${en(x[0][1])}?`,...x.map(([n,d])=>`${n} :: ${d[0].toUpperCase()+d.slice(1)}.`))})})(),
 X(()=>K("Pour quel camp travaille chaque personnage au début de son rôle ?","le cabinet|la Mafia|le FBI|du côté de Mitch",...sh(["0 Oliver Lambert :: Associé principal.","0 Avery Tolleson :: Associé, mentor de Mitch.","0 DeVasher :: Chef de la sécurité.","0 Aaron Rimmer :: Homme de DeVasher.","0 Nathan Locke :: Associé."]).slice(0,2),pk(["1 Lazarov :: Représentant des Morolto.","1 Joey Morolto :: Chef de la famille."]),...sh(["2 Wayne Tarrance :: Agent à Memphis.","2 Denton Voyles :: Directeur.","2 Tarry Ross :: Agent du FBI, mais corrompu."]).slice(0,1),...sh(["3 Eddie Lomax :: Enquête pour lui.","3 Tammy Hemphill :: Copie les dossiers.","3 Barry Abanks :: Les sauve en bateau.","3 Andy Patrick :: Les cache au Blue Tide."]).slice(0,2))),
 (()=>{const l=li(`Doris|Tammy|elle signe ainsi ses lettres (ch. 11)
Doris Greenwood|Tammy|pour louer le bureau (ch. 14)
Libby|Tammy|au bar, avec Avery (ch. 16)
Judge Henry Hugo|Tarrance|le code qui signifie « fuis » (ch. 20)
Rachel James|Abby|au Perdido Beach Hilton (ch. 20-21)
Jackie Nagel|Abby|au Blue Tide (ch. 22)
Sam Fortune|Mitch|pour les billets et le colis de faux papiers (ch. 20, 23-24)
Lee Stevens|Ray|au Perdido Beach Hilton (ch. 21)
Alfred|Tarry Ross|son nom pour la famille Palumbo (ch. 17)
Al Kilbury|un tueur|le faux client qui piège Lomax (ch. 11)`),w=['Tammy','Tarrance','Abby','Mitch','Ray','Tarry Ross'],n=p=>l.filter(x=>x[1]===p).map(x=>x[0]).join(', ');return X(()=>{const[a,p,o]=pk(l);return Q(`Qui utilise le nom <b>${a}</b> ?`,`${p} :: ${o[0].toUpperCase()+o.slice(1)}.`,...sh(w.filter(x=>x!==p)).slice(0,3).map(x=>`${x} :: ${n(x).includes(',')?'Ses noms':'Son nom'} : ${n(x)}.`))})})()]},
{t:'Le vocabulaire du roman',
 av:Q("<i>The house was bugged.</i> Que faut-il comprendre ?","des micros cachés y avaient été posés :: <i>a bug</i> : un micro caché ; <i>to bug</i> : mettre sur écoute.","elle était infestée d'insectes :: Le sens courant de <i>bug</i>, mais pas dans ce roman.","l'installation électrique était en panne :: <i>break down</i> : tomber en panne."),
 c:`${tab(['Le cabinet','L\'enquête','L\'argent et la fuite'],[['<b>a firm</b> : un cabinet<br><b>a partner</b> : un associé, copropriétaire<br><b>an associate</b> : un collaborateur salarié<br><b>to bill a client</b> : facturer<br><b>tax law</b> : le droit fiscal<br><b>a briefcase</b> : une mallette','<b>a bug, bugged</b> : un micro caché, sur écoute<br><b>evidence</b> : des preuves, indénombrable<br><b>a witness</b> : un témoin<br><b>a private investigator</b> : un détective privé<br><b>a cop</b> : un flic<br><b>a badge</b> : un insigne<br><b>a lever</b> : un moyen de pression','<b>dirty money</b> : l\'argent sale<br><b>to wire money</b> : virer de l\'argent<br><b>on the run</b> : en fuite<br><b>a storage room</b> : un garde-meuble<br><b>a pier</b> : une jetée<br><b>a torch</b> : une lampe de poche<br><b>a widow</b> : une veuve']])}<p class="ex"><i>The money was <b>wired</b> to a bank in the Bahamas.</i> Un virement, pas un transport.</p><p class="pg"><i>partner</i> ne signifie pas ici « partenaire » : c'est l'associé, qui possède une part du cabinet. L'<i>associate</i>, malgré son nom, n'est <b>pas</b> associé : il est salarié.</p>`,
 q:[...(x=>[x.un,x.cinq])(tm(`partner=un associé, copropriétaire du cabinet;associate=un collaborateur salarié;client=un client|After years at the firm, he became a [partner] and owned part of it.|As a new [associate], Mitch received a salary, but none of the firm belonged to him.|Each [client] pays the firm $100 an hour.
evidence=des preuves, indénombrable;witness=un témoin|The FBI needed [evidence]: copies of the files.|Mitch agreed to be a [witness] and told the truth on film.
bug=mettre sur écoute;bill=facturer;wire=virer de l'argent|They decided to [bug] every room in the house.|Mitch learned to [bill] his clients by the hour.|Please [wire] the money to a bank in Switzerland.
briefcase=une mallette;storage room=un garde-meuble;pier=une jetée;torch=une lampe de poche|He carried the files in a black [briefcase].|They walked along the [pier] to the boat.|It was dark, so she took a [torch].|The boxes were kept in a [storage room].
widow=une veuve;cop=un flic;private investigator=un détective privé|Her husband died in the explosion: she's now a [widow].|Mitch paid a [private investigator] to ask questions about the deaths.|A traffic [cop] stopped the van.
lever=un moyen de pression;badge=un insigne;bug=un micro caché|For DeVasher, the photos were a [lever] to control Mitch.|The FBI agent showed his [badge].|They found a [bug] inside the telephone.
dirty money=l'argent du crime;clean money=l'argent dont l'origine paraît légale|The Mafia sent its [dirty money] to the Cayman Islands.|After passing through several banks, it looked like [clean money].`)),
 (()=>{const l=li(`un cabinet d'avocats|a law firm / a firm / firm / law firm
un micro caché|a bug / bug / a microphone / a hidden microphone
un moyen de pression|a lever / lever
un témoin|a witness / witness
une mallette|a briefcase / briefcase
une veuve|a widow / widow
en fuite|on the run
une jetée|a pier / pier
le droit fiscal|tax law
des preuves|evidence / some evidence
virer de l'argent|to wire money / wire money
un détective privé|a private investigator / private investigator
un garde-meuble|a storage room / storage room
l'argent sale|dirty money
un associé, copropriétaire|a partner / partner
un collaborateur salarié|an associate / associate`);return X(()=>{const[f,e]=pk(l);return T(`Traduis en anglais, avec le mot du roman : <b>${f}</b>.`,e.replaceAll(' / ','|'),`${en(e.split(' / ')[0])} : ${f}.`,{h:[`Première lettre du mot principal : <b>${e.split(' / ')[0].replace(/^(a|an|to|some) /,'')[0]}</b>.`]})})})()]},
{t:'Commenter les thèmes',
 av:Q("Quelle phrase commente le roman, au lieu de le raconter ?","The firm's gifts buy Mitch's freedom. :: Une idée générale, que des faits peuvent ensuite prouver.","The firm gives Mitch a BMW. :: Un fait. Utile comme exemple, insuffisant comme commentaire.","Mitch drives to Nashville in a van. :: Un fait, sans rapport avec un thème."),
 c:`${tab(['Thème','Faits qui le prouvent'],[['<b>le prix du rêve</b>','un salaire, une BMW, une maison… et une liberté perdue'],['<b>secret et surveillance</b>','micros, photos, photocopieurs reliés à un ordinateur ; le conseil de Tarrance'],['<b>loyauté et confiance</b>','Mitch ne se fie ni au cabinet ni au FBI, et gagne contre les deux'],['<b>le couple sous pression</b>','les semaines de cent heures éloignent Abby, qui devient ensuite l\'alliée décisive'],['<b>ambiguïté morale</b>','Mitch trompe Abby et prend 10 millions ; Ray tue Rimmer']])}<p class="ex">Un commentaire en trois temps. <b>Idée</b> : <i>Nobody in the novel is completely innocent.</i> <b>Preuve</b> : <i>Mitch takes ten million dollars, and Ray kills a man.</i> <b>Portée</b> : <i>The reader has to decide whether the end justifies the means.</i></p><p class="pg">Résumer n'est pas commenter. Si tes phrases commencent toutes par <i>Then</i>, tu résumes.</p>`,
 q:[X(()=>K("À quel thème se rattache chaque fait ?","le prix du rêve|surveillance|loyauté et confiance|le couple|ambiguïté morale",...sh([pk(["0 The firm helps Mitch to buy a house. :: La maison fait partie du piège.","0 Mitch receives a new BMW. :: Le cadeau qui attache."]),pk(["1 A computer records every photocopy. :: Tout est enregistré.","1 DeVasher listens to the couple's conversations. :: Micros dans toute la maison."]),pk(["2 Tarrance tells Mitch to trust no one. :: Ni le cabinet, ni le FBI.","2 An FBI agent sells Mitch's name to the Mafia. :: La trahison vient du camp supposé protecteur.","2 Lamar recognises Ray but says nothing. :: L'amitié l'emporte sur le cabinet."]),pk(["3 Mitch is never at home and Abby is unhappy. :: Les horaires éloignent le couple.","3 Abby flies to the Caymans to copy the files. :: Le couple se reforme autour du plan."]),pk(["4 Mitch keeps ten million dollars. :: Le héros n'est pas irréprochable.","4 Mitch is unfaithful to Abby. :: Le héros n'est pas irréprochable.","4 Ray kills Rimmer. :: Les « gentils » tuent aussi."])]))),
 ju(`+Money gives Mitch comfort, but it takes away his freedom.|Une idée, à prouver par la BMW, la maison et les micros.
-Mitch gets a job, then he gets a BMW, then he buys a house.|Un résumé, pas un commentaire.
+In this novel, trust is more dangerous than money.|Une idée, à prouver par Tarry Ross et les micros.
-Ray is in prison at Brushy Mountain.|Un fait isolé.
+The firm controls its lawyers by controlling their private lives.|Une idée, à prouver par les mariages, les photos et les micros.
-Tammy rents an office on the ninth floor.|Un fait isolé.
+Mitch defeats both the Mafia and the FBI because he believes neither of them.|Une interprétation, avec une cause.
-In chapter 25, they take a boat.|Un fait isolé.
+The author makes the reader doubt whether Mitch is a hero.|Une interprétation : adultère, dix millions.`,'Coche les phrases qui <b>commentent</b> le roman.')]},
{t:'Raconter le roman sans faute',
 av:Q("<i>By the time Avery woke up, the women ______ the files from ten cupboards.</i>","had copied :: Terminé avant le réveil : past perfect.","copied :: Laisserait croire qu'elles ont copié après son réveil.","were copying :: Il les aurait surprises.","have copied :: Le repère est passé : <i>had</i>."),
 c:`<p>Le roman fournit un exemple pour chaque règle du cours. C'est la meilleure révision avant une rédaction.</p>${tab(['Règle','Exemple tiré du roman'],[['past continuous (station 2)','<i>DeVasher was listening when the McDeeres came home.</i>'],['past perfect (station 2)','<i>Mitch had never left the country before he went to Grand Cayman.</i>'],['used to (station 2)','<i>Mitch and Abby used to talk a lot, but now they hardly talk.</i>'],['passif (station 8)','<i>Lomax was shot by a false client.</i>'],['discours rapporté (station 11)','<i>Tarrance told Mitch not to trust anyone.</i>'],['troisième conditionnel (station 5)','<i>If they had not talked to the FBI, they would not have died.</i>']])}<p class="ex"><i>Tomorrow McDeere ___ (get) a million dollars</i>, dit Tarry Ross. Le paiement est organisé : <b>is getting</b>, ou <b>is going to get</b>.</p><p class="pg">Choisis un temps de narration et garde-le : tout au présent (<i>Mitch accepts…</i>) ou tout au passé (<i>Mitch accepted…</i>).</p>`,
 q:[tr("Complète la phrase sur le roman.",`When Mitch arrived at the office at 5.30, no one else * (be) there.|was|État au passé : past simple.
DeVasher * (listen) when the McDeeres came home from the restaurant.|was listening|En cours à ce moment-là : past continuous.
Mitch * (never / leave) the country before he went to Grand Cayman.|had never left|Antérieur à un moment passé : past perfect.
By the time Avery woke up, the women * (copy) the files from ten cupboards.|had copied|Terminé avant le réveil : past perfect.
While Tammy * (photocopy) the files, Abby had the keys copied.|was photocopying|Actions simultanées : past continuous.
Abby * (fly) to the Caymans instead of driving to Kentucky.|flew|Action unique terminée : past simple.
Mitch and Abby * (talk) a lot, but now they hardly talk. (used)|used to talk|Habitude passée, finie.
Tomorrow McDeere * (get) a million dollars. (Tarry Ross parle d'un paiement organisé)|is going to get / is getting|Arrangement déjà organisé.`),
 tr("Une règle par phrase : complète.",`The firm * (own) by a Mafia family from Chicago.|is owned / was owned|Passif : be + participe (station 8).
Tarrance told Mitch * (not / trust) anyone.|not to trust|Ordre négatif rapporté : not to + base (station 11).
If Kozinski and Hodge had not talked to the FBI, they * (not / die).|would not have died|Troisième conditionnel (station 5).
The firm is said * (belong) to the Moroltos.|to belong|Passif impersonnel (station 8).
Perhaps Mitch now wishes he * (never / accept) the offer.|had never accepted|Regret sur le passé (station 13).
Avery, * keys opened the secret files, drank too much.|whose|Possession (station 12).
Mitch insisted on * (receive) two million dollars.|receiving|insist on + -ing (station 9).
Under no circumstances * (you / should / talk) to the FBI, said Locke.|should you talk|Inversion après une expression négative (station 14).
Abby had Avery's keys * (copy) while he was asleep.|copied|have + objet + participe (station 8).
The firm makes its lawyers * (work) eighty hours a week.|work|make + objet + base (station 9).
Lomax's death * (cannot / be) an accident.|cannot have been / could not have been|Déduction négative sur le passé (station 7).
DeVasher threatened * (send) the photos to Abby.|to send|threaten + to + base (station 11).
Money * (launder) through banks in the Cayman Islands.|is laundered / was laundered|Passif (station 8).`)]}],
cas:[{t:'Report for the FBI',x:`<p>Activité 16 du livre. Tu es Mitch. Denton Voyles veut un rapport écrit avant les arrestations. Le rapport doit être exact, ordonné et prouvé.</p>`,
 et:[O("Remets le plan dans l'ordre du cours.",["The firm is owned by the Morolto family.","Dirty money passes through the Cayman Islands and Commercial Guaranty, a bank in St Louis.","Five lawyers have been murdered.","All the associates are under surveillance.","The evidence: thousands of files and sixteen hours of film."],"Qui commande, ce que fait le cabinet, ses crimes, sa méthode de contrôle, puis les preuves."),
 M("Quels éléments peux-tu utiliser pour montrer que les morts n'étaient pas des accidents ?","+The lorry that killed Alice Knauss had been stolen. :: Chapitre 10. Le chauffeur n'a jamais été retrouvé.","-John Mickel had just bought a gun. :: Il n'a jamais acheté d'arme ; celle qu'on a trouvée était une vieille arme de criminel.","+Robert Lamm was found in a place where nobody hunts. :: Chapitre 10.","-Kozinski and Hodge had never dived before. :: C'étaient des plongeurs expérimentés.","+The boat was far from its usual position. :: Chapitre 9, selon Barry Abanks."),
 T("Passif : <i>The Morolto family owns the firm.</i> → <i>The firm ______ the Morolto family.</i>","is owned by","Présent simple passif + <i>by</i>.",{err:[["is owned","Il manque <i>by</i> devant l'agent."],["was owned by","La phrase de départ est au présent."]]}),
 T("Passif impersonnel : <i>People believe that the firm launders money.</i> → <i>The firm ______ launder money.</i>","is believed to","<i>is believed to</i> + base.",{err:[["believes to","Le cabinet ne croit rien : passif, <i>is believed to</i>."],["is believed","Il manque <i>to</i>."]]}),
 Q("Quelle formulation est correcte ?","There is a lot of evidence in these files. :: <i>evidence</i> est indénombrable.","There are many evidences in these files. :: Pas de pluriel.","There is an evidence in these files. :: Pas d'article <i>an</i> : <i>a piece of evidence</i>."),
 T("Troisième conditionnel, au passif : <i>If nobody had spoken, other lawyers ______ (kill).</i>","would have been killed","<i>would have been</i> + participe.",{err:[["would have killed","Ce serait l'actif : les avocats auraient tué."],["would be killed","La condition est passée : <i>would have been killed</i>."]]}),
 R("Rédige le rapport : 130 à 160 mots, cinq points dans l'ordre du plan. Style formel, aucune opinion.",["les cinq points du plan, dans l'ordre","au moins trois passifs corrects","<i>evidence</i> sans article ni pluriel","les chiffres exacts (cinq morts, seize heures de film)","aucune contraction, aucun jugement personnel"],"<i>To: F. Denton Voyles. Subject: Bendini, Lambert & Locke<br>1. The firm is owned by the Morolto family from Chicago. Mr Lazarov gives orders to DeVasher, who is responsible for security.<br>2. The firm launders money. Dirty money is taken to banks in the Cayman Islands and then wired to Commercial Guaranty in St Louis.<br>3. Five lawyers have been murdered. Alice Knauss was killed by a stolen lorry. Marty Kozinski and Joe Hodge, who were talking to the FBI, died when their boat was blown up.<br>4. All the associates are under surveillance. Their homes, cars and telephones are bugged.<br>5. The evidence is in the boxes: thousands of files have been copied, and I have recorded sixteen hours of film in which I explain each document. If necessary, I will answer further questions in writing.<br>Mitchell McDeere</i>")],
 fin:"Un rapport se lit dans l'ordre : qui, quoi, comment, avec quelles preuves. Chaque affirmation doit renvoyer à un document."},
{t:'La lettre de démission',x:`<p>Activité 17 du livre. Mitch écrit à Oliver Lambert pour quitter le cabinet. Le plan proposé par le cours : annoncer la démission, dire ce qu'il a appris sur la mort de ses collègues, expliquer pourquoi il ne peut plus travailler là.</p>`,
 et:[Q("Comment ouvrir et fermer la lettre ?","Dear Mr Lambert, … Yours sincerely, :: Destinataire nommé : <i>Yours sincerely</i>.","Dear Sir, … Yours sincerely, :: <i>Dear Sir</i> appelle <i>Yours faithfully</i>, et Mitch connaît Lambert.","Hi Oliver, … See you, :: Registre familier, inadapté.","Dear Mr Oliver, … Yours sincerely, :: <i>Mr</i> + nom de famille : <i>Mr Lambert</i>."),
 T("Première phrase : <i>I am writing ______ from my position as an associate.</i> (démissionner)","to resign","<i>resign</i> : démissionner. <i>I am writing to</i> + base.",{err:[["to retire","<i>retire</i> : prendre sa retraite."],["for resigning","But : <i>to</i> + base."],["to leave","Compréhensible, mais le terme exact est <i>resign</i>."]]}),
 T("Cause : <i>I have learnt how my colleagues really ______ (die).</i>","died","Fait passé, terminé : past simple.",{err:[["have died","Moment passé et terminé : <i>died</i>."],["dead","<i>dead</i> est l'adjectif « mort » ; il faut le verbe : <i>died</i>."],["were died","<i>die</i> n'a pas de passif."]]}),
 T("Raison : <i>I cannot work for a firm ______ owners are criminals.</i> (un mot)","whose","Possession : « dont les propriétaires ».",{err:[["who's","<i>who's</i> = <i>who is</i>."],["which","Possession : <i>whose</i> + nom."]]}),
 K("Registre formel ou familier ?","formel|familier","0 I regret to inform you that… :: Annonce formelle.","1 I'm fed up with this place. :: « J'en ai marre » : familier.","0 I would be grateful if you could confirm this in writing. :: Demande formelle.","1 You guys are liars. :: Familier et insultant.","0 I am no longer able to work for the firm. :: Neutre et ferme."),
 M("Coche les phrases <b>fautives</b> du brouillon.","+I regret inform you that I am leaving. :: <i>I regret <b>to</b> inform you</i>.","-I would rather leave than work with dishonest people. :: Correct : <i>would rather</i> + base.","+I wish I would never have come to Memphis. :: <i>I wish I had never come</i>.","+I am looking forward to receive your answer. :: <i>to receiving</i>.","-I had been told that nobody ever left the firm. Now I know why. :: Correct : past perfect passif."),
 R("Rédige la lettre : 110 à 140 mots. Formelle, ferme, sans insulte.",["ouverture et clôture qui se correspondent","la démission annoncée dès la première phrase","une cause précise tirée du roman","une relative (<i>who, which, whose</i>) et une forme de regret","aucune contraction, aucune insulte"],"<i>Dear Mr Lambert,<br>I am writing to resign from my position as an associate, with immediate effect.<br>When I accepted your offer, I was told that hardly anyone ever left the firm. I now understand why. I have learnt how my colleagues really died, and I know that their deaths were not accidents. I have also discovered that my home was bugged and that my private conversations were recorded.<br>I cannot work for a firm whose owners are criminals. I wish I had asked more questions before I signed my contract. The car, whose keys are in this envelope, is parked outside the office.<br>I would be grateful if you did not try to contact my wife or my family.<br>Yours sincerely,<br>Mitchell McDeere</i>")],
 fin:"Une lettre de démission dit trois choses : je pars, voici pourquoi, voici ce que j'attends. Le reste affaiblit la lettre."}]},
]})}
