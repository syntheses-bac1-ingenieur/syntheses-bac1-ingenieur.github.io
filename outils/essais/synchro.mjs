// Progression commune à deux appareils : node outils/essais/synchro.mjs (demande Playwright). Le serveur est imité, avec les règles de outils/synchro.rules.
import fs from 'node:fs';import http from 'node:http';import assert from 'node:assert';import {createRequire} from 'node:module';import {execSync} from 'node:child_process';import {fileURLToPath} from 'node:url';
const req=createRequire(import.meta.url);let pw;try{pw=req('playwright')}catch{pw=req(execSync('npm root -g').toString().trim()+'/playwright')}
const R=fileURLToPath(new URL('../..',import.meta.url)),fichier=u=>R+decodeURIComponent(u.replace(/[?#].*/,'')).replace(/\/$/,'/index.html'),TYPES={html:'text/html',js:'text/javascript',css:'text/css',json:'application/json'};
const s=http.createServer((q,r)=>fs.readFile(fichier(q.url),(e,d)=>{r.writeHead(e?404:200,{'Content-Type':TYPES[fichier(q.url).split('.').pop()]||'application/octet-stream'});r.end(d)}));await new Promise(f=>s.listen(0,'127.0.0.1',f));
const U=`http://127.0.0.1:${s.address().port}`,docs=new Map();let n=0,ecrits=0,bloque=false;
const serveur=async rt=>{const q=rt.request(),u=new URL(q.url()),id=u.pathname.split('/').pop(),d=docs.get(id),rep=(status,j={})=>rt.fulfill({status,contentType:'application/json',headers:{'Access-Control-Allow-Origin':'*'},body:JSON.stringify(j)});
  if(bloque)return rt.abort();if(!/^[0-9a-f]{64}$/.test(id))return rep(403);
  if(q.method()==='GET')return d?rep(200,d):rep(404);if(q.method()==='DELETE'){docs.delete(id);return rep(200)}
  const t=u.searchParams.get('currentDocument.updateTime'),c=JSON.parse(q.postData()).fields;if(t?!d||d.updateTime!==t:!!d)return rep(400,{error:{status:'FAILED_PRECONDITION'}});
  if(Object.keys(c).join()!=='d'||Buffer.from(c.d.bytesValue,'base64').length>900000)return rep(403);ecrits++;const x={fields:c,updateTime:'t'+ ++n};docs.set(id,x);rep(200,x)};
const b=await pw.chromium.launch(),mal=[];
const appareil=async(nom,o={})=>{const c=await b.newContext({reducedMotion:'reduce',...o});await c.route('https://firestore.googleapis.com/**',serveur);const g=await c.newPage();g.on('pageerror',e=>mal.push(nom+' : '+e.message));g.on('dialog',d=>d.accept());g.nom=nom;return g};
const aller=async(g,p)=>{await g.goto('about:blank');await g.goto(U+p);await g.waitForTimeout(900)},cle=(g,k)=>g.evaluate(k=>localStorage.getItem(k),k),X='/cours/microeconomie-exercices/',REP='#q1_1_a';
const mac=await appareil('ordinateur'),tel=await appareil('téléphone',pw.devices['iPhone 13']);
// 1. fusion
await aller(mac,'/progression/');
const F=(...a)=>mac.evaluate(a=>SYNCHRO.fusionner(...a),a),J=JSON.stringify;
assert.deepEqual(await F({a:'1'},{},{a:'1'}),{},'une suppression locale suit');assert.deepEqual(await F({a:'1'},{a:'1'},{}),{},'une suppression distante suit');
assert.deepEqual(await F({k:J({x:1})},{k:J({x:1,y:1})},{k:J({x:1,z:1})}),{k:J({x:1,y:1,z:1})},'deux ajouts se cumulent');
assert.deepEqual(await F({k:J({x:true})},{k:J({})},{k:J({x:true,z:1})}),{k:J({z:1})},'case décochée ici, ajout là-bas');
assert.deepEqual(await F({},{b:'55'},{b:'80'}),{b:'80'},'meilleur score');
const t=(await F({},{'micro-syl-qx':'12'},{'micro-syl-qx':'15'}))['micro-syl-qx'];assert(t.startsWith('12')&&t.endsWith('15'),'deux réponses écrites gardées');
assert.equal((await F({},{'cabinet-bac1':J({run:{t0:1,an:{}}})},{'cabinet-bac1':J({run:{t0:2,an:{0:1}}})}))['cabinet-bac1'],J({run:{t0:2,an:{0:1}}}),'séance de jeu entière');
// 2. deux appareils
const ecrire=async(g,sel,v)=>{await g.evaluate(([s,v])=>{const e=document.querySelector(s);e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}))},[sel,v]);await g.waitForTimeout(500)};
await aller(mac,X);const ids=await mac.evaluate(()=>[...document.querySelectorAll('main textarea')].slice(0,3).map(e=>'#'+e.id));await ecrire(mac,ids[0],'réponse du mac');
await aller(tel,X);await ecrire(tel,ids[1],'réponse du téléphone');assert.equal(docs.size,0,'rien ne part sans code');
await aller(mac,'/progression/');await mac.click('#creer');await mac.waitForSelector('#relie:not([hidden])');const code=await mac.textContent('#montre');assert.match(code,/^([0-9A-Z]{4}-){4}[0-9A-Z]{4}$/);
assert(!J([...docs]).includes(code.replaceAll('-',''))&&!Buffer.from([...docs.values()][0].fields.d.bytesValue,'base64').includes('mac'),'le serveur ne voit ni le code ni les réponses');
await aller(tel,'/progression/#'+code);assert(await tel.isVisible('#libre'),'un lien ne relie rien sans un clic');await tel.click('#f .btn');await tel.waitForSelector('#relie:not([hidden])');await tel.waitForTimeout(900);
assert.equal(await cle(tel,'micro-syl-'+ids[0].slice(1)),'réponse du mac');assert.equal(await cle(tel,'micro-syl-'+ids[1].slice(1)),'réponse du téléphone');
await aller(mac,X);await mac.waitForTimeout(700);assert.equal(await mac.inputValue(ids[1]),'réponse du téléphone','la page ouverte sur le mac montre la réponse du téléphone');
// 3. page restée ouverte : elle avertit, et ses réponses en mémoire n'écrasent rien
await mac.click('h1:visible, h2:visible');await ecrire(tel,'body','').catch(()=>{});await aller(tel,X);await ecrire(tel,ids[2],'plus tard');await tel.evaluate(()=>SYNCHRO.synchroniser());
await ecrire(mac,ids[0],'réponse du mac, corrigée');await mac.evaluate(()=>SYNCHRO.synchroniser());assert(await mac.isVisible('.synchro-avis'),'avis sur la page ouverte');
await aller(mac,X);assert.equal(await mac.inputValue(ids[2]),'plus tard');assert.equal(await mac.inputValue(ids[0]),'réponse du mac, corrigée');await aller(tel,X);await tel.waitForTimeout(600);assert.equal(await tel.inputValue(ids[0]),'réponse du mac, corrigée');
// 4. sans connexion, puis retour
bloque=true;await ecrire(tel,ids[1],'écrit hors connexion');await tel.evaluate(()=>SYNCHRO.synchroniser());assert.equal(await cle(tel,'micro-syl-'+ids[1].slice(1)),'écrit hors connexion');bloque=false;await aller(tel,X);await aller(mac,X);await mac.waitForTimeout(600);assert.equal(await mac.inputValue(ids[1]),'écrit hors connexion');
// 5. au repos, plus aucune écriture
const e0=ecrits;await mac.evaluate(()=>SYNCHRO.synchroniser());await mac.evaluate(()=>SYNCHRO.synchroniser());assert(ecrits-e0<=1,'écritures inutiles : '+(ecrits-e0));
// 6. mauvais code, suppression
const autre=await appareil('autre');await aller(autre,'/progression/');await autre.fill('#code','ABC');await autre.click('#f .btn');assert(await autre.isVisible('#err'));await autre.fill('#code','0000-0000-0000-0000-0000');await autre.click('#f .btn');await autre.waitForTimeout(400);assert.match(await autre.textContent('#err'),/n’existe pas/);
await aller(mac,'/progression/');await mac.click('#effacer');await mac.waitForSelector('#libre:not([hidden])');assert.equal(docs.size,0);await aller(tel,X);await tel.waitForTimeout(500);assert.equal(await cle(tel,'s-sync'),null,'appareil dissocié quand la copie est supprimée');assert.equal(await tel.inputValue(ids[0]),'réponse du mac, corrigée','mais rien n’est perdu');
await b.close();s.close();assert.deepEqual(mal,[]);console.log('Synchronisation correcte.',ecrits,'écritures.');
