// Icônes Phosphor (licence MIT), copiées dans icones.json
import fs from 'node:fs';
const I=JSON.parse(fs.readFileSync(new URL('./icones.json',import.meta.url),'utf8'));
export const NOMS=Object.keys(I);
export const svg=n=>{if(!I[n])throw new Error('icône '+n);return I[n]};
export const variables=()=>NOMS.map(n=>{const s=svg(n).replace(' fill="currentColor"','').replaceAll('"',"'").replace(/#/g,'%23').replace(/</g,'%3C').replace(/>/g,'%3E');return `--ic-${n}:url("data:image/svg+xml,${s}")`}).join(';');
export const inline=(n,c='')=>svg(n).replace('<svg ',`<svg aria-hidden="true" focusable="false"${c?` class="${c}"`:''} `);
