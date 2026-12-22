// Atelier : matières, lumière et outils communs à tous les objets.
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
export {T};
export const C={laque:0x0c0f0e,laiton:0xdcb878,vert:0x12724f,ivoire:0xf4f6f5,gris:0x3a423e,rouge:0xa8322a};
export const M={
  laque:new T.MeshPhysicalMaterial({color:C.laque,roughness:.34,metalness:.0,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:1.25}),
  laiton:new T.MeshStandardMaterial({color:C.laiton,roughness:.3,metalness:1,envMapIntensity:1.0}),
  vert:new T.MeshPhysicalMaterial({color:C.vert,roughness:.32,clearcoat:.7,clearcoatRoughness:.16,envMapIntensity:1.1}),
  ivoire:new T.MeshPhysicalMaterial({color:C.ivoire,roughness:.42,clearcoat:.25,clearcoatRoughness:.4,envMapIntensity:.85}),
  gris:new T.MeshStandardMaterial({color:C.gris,roughness:.5,metalness:.1}),
  rouge:new T.MeshPhysicalMaterial({color:C.rouge,roughness:.35,clearcoat:.6})
};
export const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
export const lerp=(a,b,t)=>a+(b-a)*t;
export const io=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;          // départ et arrivée doux
export const out=t=>1-Math.pow(1-t,3);
export const seg=(p,a,b)=>clamp((p-a)/(b-a));                    // portion [a,b] de la boucle
export const va=(p,a,b,c,d)=>io(seg(p,a,b))-io(seg(p,c,d));      // aller puis retour
export const boite=(w,h,d,r=.05,m=M.laque,s=4)=>{const g=new T.Mesh(new RoundedBoxGeometry(w,h,d,s,Math.min(r,w/2-.001,h/2-.001,d/2-.001)),m);g.castShadow=g.receiveShadow=true;return g};
export const cyl=(r,h,m=M.laiton,s=40,r2=r)=>{const g=new T.Mesh(new T.CylinderGeometry(r2,r,h,s),m);g.castShadow=g.receiveShadow=true;return g};
export const bille=(r,m=M.vert,s=40)=>{const g=new T.Mesh(new T.SphereGeometry(r,s,Math.round(s*.7)),m);g.castShadow=g.receiveShadow=true;return g};
export const tour=(pts,m,s=56)=>{const g=new T.Mesh(new T.LatheGeometry(pts.map(p=>new T.Vector2(p[0],p[1])),s),m);g.castShadow=g.receiveShadow=true;return g};
export const tige=(a,b,r,m=M.laiton)=>{const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A);const g=cyl(r,d.length(),m,20);g.position.copy(A).addScaledVector(d,.5);g.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return g};
export const extr=(sh,prof,m,bv=.02,seg=3)=>{const g=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:prof-2*bv,bevelEnabled:bv>0,bevelSize:bv,bevelThickness:bv,bevelSegments:seg,curveSegments:48}),m);g.geometry.translate(0,0,-(prof-2*bv)/2);g.castShadow=g.receiveShadow=true;return g};
// ruban : une fonction y=f(x) donnée une épaisseur et une profondeur
export const ruban=(f,x0,x1,ep,prof,m,n=64)=>{const s=new T.Shape(),h=[],b=[];for(let i=0;i<=n;i++){const x=lerp(x0,x1,i/n),e=1e-3,d=(f(x+e)-f(x-e))/(2*e),k=Math.hypot(1,d),nx=-d/k,ny=1/k;h.push([x+nx*ep/2,f(x)+ny*ep/2]);b.push([x-nx*ep/2,f(x)-ny*ep/2])}
  s.moveTo(...h[0]);h.slice(1).forEach(p=>s.lineTo(...p));b.reverse().forEach(p=>s.lineTo(...p));s.closePath();return extr(s,prof,m,.018)};
export const groupe=(...o)=>{const g=new T.Group();o.forEach(x=>g.add(x));return g};
export const en=(o,x=0,y=0,z=0)=>{o.position.set(x,y,z);return o};
// socle commun : un plateau laqué, liseré de laiton
export const socle=(w=3.5,d=2.5)=>{const g=new T.Group();g.add(en(boite(w,.26,d,.07,M.laque,5),0,-.13,0));const l=en(boite(w+.012,.022,d+.012,.01,M.laiton,2),0,-.215,0);l.castShadow=false;g.add(l);return g};
// texte gravé (canvas) pour les rares inscriptions utiles
export const texte=(t,w,h,{coul='#0c0f0e',fond=null,taille=.7,gras=700,police='Mona, system-ui, sans-serif'}={})=>{const k=256,c=document.createElement('canvas');c.width=Math.round(k*w/h);c.height=k;const x=c.getContext('2d');if(fond){x.fillStyle=fond;x.fillRect(0,0,c.width,c.height)}x.fillStyle=coul;x.font=`${gras} ${k*taille}px ${police}`;x.textAlign='center';x.textBaseline='middle';x.fillText(t,c.width/2,c.height/2+k*.04);const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=4;return new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:tx,transparent:!fond,roughness:.6}))};
// ombre de contact : dégradé radial, moins cher et plus doux qu'une ombre portée au sol
let _omb;export const ombre=(w,d,a=.55)=>{if(!_omb){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d'),g=x.createRadialGradient(128,128,0,128,128,128);[[0,1],[.45,.82],[.62,.5],[.78,.2],[.9,.05],[1,0]].forEach(([p,v])=>g.addColorStop(p,`rgba(0,0,0,${v})`));x.fillStyle=g;x.fillRect(0,0,256,256);_omb=new T.CanvasTexture(c)}const m=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:_omb,transparent:true,opacity:a,depthWrite:false}));m.rotation.x=-Math.PI/2;return m};
// studio : trois boîtes à lumière sur fond noir, converties en réflexions. Écrit en étapes (yield) pour pouvoir rendre la main entre deux.
export function* studioEtapes(renderer){const s=new T.Scene();s.background=new T.Color(0x060807);const pl=(w,h,i,x,y,z)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(i,i,i),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m)};
  pl(7,2.2,9,0,6,1.5);pl(1.1,6,7,-6,2,2.5);pl(1.4,5,3.2,6,1.6,-1);pl(5,1,2.2,1,1.5,-7);pl(9,9,.32,0,-6,0);pl(9,5.5,1.05,-3.2,2.6,7.5);pl(2.2,1.2,3.4,3.8,3.2,6);pl(3,3,.8,7,1,3);
  const p=new T.PMREMGenerator(renderer);const e=p.fromScene(s,.035).texture;yield;s.background=new T.Color(.5,.5,.5);pl(12,6,1.25,-2,3,8);pl(8,5,.9,-8,1,2);const e2=p.fromScene(s,.05).texture;M.laiton.envMap=e2;M.laiton.needsUpdate=true;p.dispose();return e}
export const studio=r=>{const g=studioEtapes(r);let x;do x=g.next();while(!x.done);return x.value};
export function eclairer(scene,env){scene.environment=env;const k=new T.DirectionalLight(0xffffff,2.1);k.position.set(-2.6,5.2,3.6);k.castShadow=true;k.shadow.mapSize.set(1024,1024);k.shadow.radius=5;k.shadow.bias=-.0004;k.shadow.normalBias=.025;const c=k.shadow.camera;c.left=c.bottom=-3.4;c.right=c.top=3.4;c.near=1;c.far=14;scene.add(k);const f=new T.DirectionalLight(0xffffff,.5);f.position.set(4,2,2);scene.add(f)}
