import * as T from 'three';
import {ombre,studio,studioEtapes,eclairer} from './atelier.js';
import {OBJETS} from './collection.js';
let R=null,ENV=null;const cache=new Map();
// Le site fournit son contexte WebGL, déjà vérifié ; sans lui (outils), le moteur crée le sien, rendu logiciel compris.
let fourni=null;export const brancher=(canvas,context)=>{fourni={canvas,context}};
function creer(){const R=new T.WebGLRenderer({...(fourni||{canvas:document.createElement('canvas')}),alpha:true,antialias:true,powerPreference:'high-performance',preserveDrawingBuffer:true});R.outputColorSpace=T.SRGBColorSpace;R.toneMapping=T.NeutralToneMapping;R.toneMappingExposure=.92;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.setClearColor(0,0);R.debug.checkShaderErrors=false;return R}
export function moteur(){if(!R)R=creer();if(!ENV)ENV=studio(R);return R}
// Préparation sans bloquer la page : le navigateur reprend la main entre deux étapes et les matières se compilent en arrière-plan.
const pause=()=>new Promise(r=>setTimeout(r));let depart=null;const prets=new Map();
const demarrer=()=>depart??=(async()=>{if(!R)R=creer();await pause();if(!ENV){const g=studioEtapes(R);let x;while(!(x=g.next()).done)await pause();ENV??=x.value}await pause()})();
const faits=new Set();export const pret=nom=>faits.has(nom);
export function preparer(nom){let p=prets.get(nom);if(!p){p=(async()=>{await demarrer();const o=objet(nom);await pause();await R.compileAsync(o.scene,o.cam);await pause();faits.add(nom)})();prets.set(nom,p)}return p}
export function objet(nom){if(cache.has(nom))return cache.get(nom);moteur();const s=new T.Scene();eclairer(s,ENV);const o=OBJETS[nom]();s.add(o.g);const om=ombre(5.0,3.5,.6);om.position.y=-.262;s.add(om);const cam=new T.PerspectiveCamera(24,4/3,.1,60);const r={...o,scene:s,cam,nom};cache.set(nom,r);return r}
export function cadrer(o,w,h,dx=0,dy=0){const c=o.cam;c.aspect=w/h;const k=Math.max(1,(4/3)/c.aspect);const th=-.42+dx*.34,ph=.265+dy*.12,d=9.7*k;c.position.set(Math.sin(th)*Math.cos(ph)*d,.98+Math.sin(ph)*d,Math.cos(th)*Math.cos(ph)*d);c.lookAt(0,.98,0);c.updateProjectionMatrix()}
export function rendre(nom,w,h,dpr=1,p=0,a=0,dx=0,dy=0){const r=moteur(),o=objet(nom);r.setPixelRatio(dpr);r.setSize(w,h,false);cadrer(o,w,h,dx,dy);o.anim(p,a);r.render(o.scene,o.cam);return r.domElement}
export const NOMS=Object.keys(OBJETS);
export const duree=n=>objet(n).duree;
