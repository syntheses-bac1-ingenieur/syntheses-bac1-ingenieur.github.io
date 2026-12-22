// Essai de la lecture des nombres : node outils/essais/nombre.mjs
import fs from 'node:fs';import assert from 'node:assert/strict';
const {lireNombre}=new Function(fs.readFileSync(new URL('../script/nombre.js',import.meta.url),'utf8')+';return{lireNombre}')();
const E=/n’est pas un nombre/,A=/peut se lire/;
// [saisie, comptabilité et droit, autres cours]
const CAS=[
  ['',null,null],['  ',null,null],['%',null,null],['0',0,0],['12000',12000,12000],['12 000',12000,12000],['12\u202f000,50',12000.5,12000.5],['1 234 567',1234567,1234567],
  ['12.000',12000,A],['5.000',5000,A],['1.025',1025,A],['-3.000',-3000,A],['12.000 €',12000,A],['€ 12.000',12000,A],
  ['1.234.567',1234567,1234567],['1.234,56',1234.56,1234.56],['12.000,00',12000,12000],
  ['12,5',12.5,12.5],['12.5',12.5,12.5],['12.50',12.5,12.5],['0.125',0.125,0.125],['0,125',0.125,0.125],['1234.567',1234.567,1234.567],[',5',0.5,0.5],['.5',0.5,0.5],['12,',12,12],['12.',12,12],
  ['10 %',10,10],['-5 %',-5,-5],['−5',-5,-5],['–5',-5,-5],['− 3 000',-3000,-3000],['+7',7,7],['1e3',1000,1000],
  ['abc',E,E],['12abc',E,E],['12,5,3',E,E],['1,234.56',E,E],['1.2.3',E,E],['60 20',E,E],['12 00',E,E],['-',E,E],['--5',E,E],['5-3',E,E],['1/2',E,E],['Infinity',E,E],['1e999',E,E],['0x10',E,E],
];
let n=0;for(const [s,...R] of CAS)R.forEach((r,i)=>{const f=()=>lireNombre(s,!i);if(r instanceof RegExp)assert.throws(f,x=>r.test(x.message),`« ${s} » aurait dû être refusé`);else assert.equal(f(),r,`« ${s} »`);n++});
console.log(n,'lectures justes');
