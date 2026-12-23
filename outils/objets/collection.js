// Collection : un objet par synthèse. anim(p,a) — p : position dans la boucle [0,1[, a : amplitude [0,1] (survol).
import * as T from 'three';
import {M,C,clamp,lerp,io,out,seg,va,boite,cyl,bille,tour,tige,extr,ruban,groupe,en,socle,texte} from './atelier.js';
const PI=Math.PI;
export const OBJETS={
  // Comptabilité — boulier : autant de perles à gauche (débit) qu'à droite (crédit)
  comptabilite(){const g=groupe(socle(3.5,1.7)),W=3,H=2.25,c=groupe();c.position.y=.06;
    [[-1],[1]].forEach(([s])=>c.add(en(boite(.17,H,.42,.05),s*W/2,H/2,0)));c.add(en(boite(W+.17,.17,.42,.05),0,H-.02,0),en(boite(W+.17,.13,.42,.05),0,.05,0));
    const R=5,N=8,r=.165,rs=[];for(let i=0;i<R;i++){const y=.36+i*.385;c.add(tige([-W/2,y,0],[W/2,y,0],.022));const l=[];for(let j=0;j<N;j++){const b=tour([[.03,-.13],[.12,-.115],[r,-.03],[r,.03],[.12,.115],[.03,.13]],j<4?M.vert:M.ivoire,36);b.rotation.z=PI/2;b.position.y=y;c.add(b);l.push(b)}rs.push(l)}
    const pas=.262,x0=-W/2+.09+pas/2,x1=W/2-.09-pas/2,repos=[4,3,5,4,2],cible=[4,6,2,5,7];
    g.add(c);return{g,duree:4.6,anim(p,a){rs.forEach((l,i)=>{const n=lerp(repos[i],cible[i],a*va(p,.04+i*.05,.34+i*.05,.56+i*.04,.86+i*.03));l.forEach((b,j)=>{const G=x0+j*pas,D=x1-(N-1-j)*pas,k=clamp(n-j);b.position.x=lerp(D,G,io(k));b.rotation.x=b.position.x*4})})}}},

  // Mathématiques — la tangente suit la courbe et devient horizontale aux extremums
  mathematiques(){const g=groupe(socle(3.5,1.7)),f=x=>.95+.42*(x*x*x-2.05*x),d=x=>.42*(3*x*x-2.05),X=1.52,s=new T.Shape();
    s.moveTo(-X,0);for(let i=0;i<=80;i++){const x=-X+2*X*i/80;s.lineTo(x,f(x))}s.lineTo(X,0);s.closePath();
    const bloc=extr(s,.78,M.ivoire,.025);bloc.position.y=.03;g.add(bloc);const li=ruban(f,-X,X,.05,.84,M.laiton,90);li.position.y=.035;g.add(li);
    for(const x of[-.827,.827]){const t=tige([x,.03,.42],[x,f(x),.42],.014,M.laque);g.add(t)}
    const b=bille(.17,M.vert),t=groupe(en(cyl(.026,1.75,M.laiton),0,0,0));t.children[0].rotation.z=PI/2;t.add(en(bille(.05,M.laiton,20),-.875,0,0),en(bille(.05,M.laiton,20),.875,0,0));g.add(b,t);
    const place=x=>{const a=Math.atan(d(x)),y=f(x)+.06;b.position.set(x-Math.sin(a)*.17,y+Math.cos(a)*.17,.0);t.position.set(x-Math.sin(a)*.03,y+Math.cos(a)*.02,.5);t.rotation.z=a;b.rotation.z=-x*5};
    return{g,duree:5.2,anim(p,a){const x=-.827+(1.654)*va(p,.06,.44,.54,.94);place(lerp(-.827,x,a))}}},

  // Syllabus d'exercices de maths — un escalier, une marche à la fois
  'mathematiques-exercices'(){const g=groupe(socle(3.5,1.7)),n=7,w=.44,h=.235,ms=[];for(let i=0;i<n;i++){const m=en(boite(w-.015,h*(i+1),1.05,.028,i%2?M.laque:M.ivoire),-1.32+i*w,h*(i+1)/2,0);g.add(m);ms.push(m)}
    for(let i=0;i<n;i++){const l=en(boite(w-.03,.02,.02,.008,M.laiton,2),-1.32+i*w,h*(i+1)+.004,.51);g.add(l)}
    const b=bille(.155);g.add(b);const m=tige([1.32,h*n,-.3],[1.32,h*n+.62,-.3],.018),s=new T.Shape();s.moveTo(0,0);s.lineTo(.4,-.13);s.lineTo(0,-.27);s.closePath();const dr=extr(s,.03,M.vert,.006);dr.position.set(1.33,h*n+.61,-.3);g.add(m,dr);
    const pos=k=>{const i=Math.floor(k),q=k-i,e=io(q);const x=-1.32+(i+e)*w,y0=h*(i+1),y1=h*(Math.min(i+1,n-1)+1);return[x,lerp(y0,y1,Math.min(1,q*1.6))+Math.sin(PI*q)*.3+.155]};
    return{g,duree:5.4,anim(p,a){const k=clamp(p/.72)*(n-1),r=seg(p,.8,.98);let[x,y]=pos(Math.min(k,n-1-1e-4));if(k>=n-1){x=-1.32+(n-1)*w;y=h*n+.155}if(r>0){const e=io(r);x=lerp(-1.32+(n-1)*w,-1.32,e);y=Math.max(h*n*(1-e)+.155+.12*Math.sin(PI*e),h+.155)}
      b.position.set(lerp(-1.32+2*w,x,a),lerp(h*3+.155,y,a),.18);b.rotation.z=-b.position.x*5;dr.rotation.y=a*Math.sin(p*PI*8)*.35}}},

  // Microéconomie — la demande se déplace, l'équilibre remonte le long de l'offre
  microeconomie(){const g=groupe(socle(3.5,1.7)),o=x=>.32+.16*x+.17*x*x,dm=x=>.34+1.72*Math.exp(-.78*x)+.06*(2.6-x),X0=-1.35;
    g.add(en(boite(.06,2.4,.06,.018,M.ivoire),X0,1.2,-.02),en(boite(2.86,.06,.06,.018,M.ivoire),X0+1.4,.045,-.02));
    const O=ruban(o,.15,2.55,.085,.5,M.laiton,60),D=ruban(dm,.12,2.35,.085,.5,M.vert,60),D0=ruban(dm,.12,2.35,.018,.5,M.gris,60);[O,D,D0].forEach(m=>{m.position.set(X0,.05,0);g.add(m)});D0.material=new T.MeshStandardMaterial({color:0x7c8782,transparent:true,opacity:.5});D0.castShadow=false;
    const b=bille(.135,M.ivoire),v=cyl(.016,1,M.ivoire,12),h=cyl(.016,1,M.ivoire,12);h.rotation.z=PI/2;g.add(b,v,h);
    const eq=s=>{let a=.2,c=2.6;for(let i=0;i<26;i++){const m=(a+c)/2;(o(m)<dm(m-s)?a=m:c=m)}return a};
    return{g,duree:4.6,anim(p,a){const s=.62*a*va(p,.06,.4,.56,.92),x=eq(s),y=o(x);D.position.x=X0+s;b.position.set(X0+x,y+.05,.32);v.position.set(X0+x,(y+.05)/2,.32);v.scale.y=y+.05;h.position.set(X0+x/2,y+.05,.32);h.scale.y=x}}},

  // Syllabus d'exercices de micro — l'étal du marché
  'microeconomie-exercices'(){const g=groupe(socle(3.5,1.9));g.add(en(boite(2.7,.62,1,.05,M.ivoire),0,.32,.1),en(boite(2.8,.07,1.12,.03),0,.66,.1));for(let i=0;i<5;i++)g.add(en(boite(.035,.5,.02,.005,M.laiton,2),-1.08+i*.54,.33,.61));
    [-1.3,1.3].forEach(x=>g.add(tige([x,0,-.36],[x,2.06,-.36],.035),tige([x,.66,.55],[x,1.72,.55],.028)));
    const au=groupe(),n=8,w=2.84/n;for(let i=0;i<n;i++){const s=new T.Shape();s.moveTo(0,0);s.lineTo(1.16,-.42);s.lineTo(1.16,-.56);s.absarc(1.16,-.56,.001,0,.1);s.lineTo(1.12,-.6);s.lineTo(0,-.06);s.closePath();const m=extr(s,w-.004,i%2?M.ivoire:M.vert,.012);m.rotation.y=-PI/2;m.position.set(-1.42+w/2+i*w,2.12,-.46);au.add(m)}g.add(au);
    const fr=[];[[-.9,M.vert,5],[0,M.laiton,4],[.9,M.vert,6]].forEach(([x,m,k],c)=>{g.add(en(boite(.76,.16,.72,.03,M.laque),x,.76,.12));for(let i=0;i<9;i++){const b=bille(.115,i%3==c?M.ivoire:m,24);b.position.set(x-.23+(i%3)*.23,.87,-.09+Math.floor(i/3)*.215);g.add(b);fr.push([b,i,c])}});
    const pr=groupe(en(boite(.46,.28,.03,.03,M.ivoire),0,0,0),en(texte('€',.3,.26,{taille:.9}),0,0,.018));pr.position.set(0,1.18,.62);g.add(pr,tige([0,.84,.6],[0,1.06,.6],.014));
    return{g,duree:4.4,anim(p,a){fr.forEach(([b,i,c])=>{const q=va(p,.04+c*.1+i*.012,.26+c*.1+i*.012,.6+c*.06,.8+c*.06);b.position.y=.87+a*Math.sin(PI*q)*.16+a*q*.02});pr.position.y=1.18+a*.16*va(p,.2,.44,.62,.86);pr.rotation.y=a*Math.sin(p*PI*2)*.35;au.children.forEach((m,i)=>m.rotation.z=a*.03*Math.sin(p*PI*4+i*.7))}}},

  // Statistique — les observations se rangent sous la courbe normale
  statistique(){const g=groupe(socle(3.5,1.7)),n=11,w=.27,N=x=>1.98*Math.exp(-x*x/(2*.62*.62)),b=[],r=[.5,.98,.62,1.3,.86,1.62,1.12,.74,1.24,.42,.66];
    for(let i=0;i<n;i++){const m=new T.Mesh(new T.BoxGeometry(1,1,1),i==5?M.vert:M.ivoire);m.castShadow=m.receiveShadow=true;m.scale.set(w-.045,1,.62);m.position.set((i-5)*w,.5,0);g.add(m);b.push(m)}
    const c=ruban(x=>N(x)+.09,-1.52,1.52,.04,.74,M.laiton,90);g.add(c);const mu=en(boite(.03,.05,1.1,.01,M.laiton,2),0,.02,.02);g.add(mu);
    return{g,duree:4.8,anim(p,a){b.forEach((m,i)=>{const k=a*va(p,.02+Math.abs(i-5)*.022,.34+Math.abs(i-5)*.022,.62,.94),h=lerp(r[i],Math.max(.07,N((i-5)*w)),.0+k);m.scale.y=h;m.position.y=h/2})}}},

  // Néerlandais — maisons à pignons, les fenêtres s'allument
  neerlandais(){const g=groupe(socle(3.5,1.7)),fen=[],H=[[-1.16,.92,1.28,M.ivoire,4],[-.18,.96,1.62,M.vert,3],[.86,1.02,1.4,M.laque,4]];
    const vitre=()=>new T.MeshStandardMaterial({color:0x2a2415,emissive:0xf2c66a,emissiveIntensity:0,roughness:.25,metalness:.2});
    H.forEach(([x,w,h,m,k],q)=>{const s=new T.Shape(),st=w/2/(k),sh=.17;s.moveTo(-w/2,0);s.lineTo(-w/2,h);for(let i=0;i<k-1;i++){s.lineTo(-w/2+(i+.0)*st,h+(i+1)*sh);s.lineTo(-w/2+(i+1)*st,h+(i+1)*sh)}s.lineTo(-st,h+k*sh);s.lineTo(st,h+k*sh);for(let i=k-2;i>=0;i--){s.lineTo(w/2-(i+1)*st,h+(i+1)*sh);s.lineTo(w/2-i*st,h+(i+1)*sh)}s.lineTo(w/2,h);s.lineTo(w/2,0);s.closePath();
      const z=[.02,-.05,.04][q],bo=extr(s,.92,m,.014,2);bo.position.set(x,0,z);g.add(bo);const F=z+.468,cadre=m===M.laque?M.laiton:M.laque;
      for(let r=0;r<(h>1.5?4:3);r++)for(let c=0;c<(r==(h>1.5?3:2)&&0?1:3);c++){if(r==0&&c==1)continue;const y=.3+r*.42,X=x+(c-1)*w*.29;if(y>h+.16)continue;g.add(en(boite(.19,.27,.03,.008,cadre,2),X,y,F));const v=vitre(),f=new T.Mesh(new T.PlaneGeometry(.145,.22),v);f.position.set(X,y,F+.017);g.add(f);fen.push([v,q*3+r*2+c])}
      g.add(en(boite(.24,.46,.04,.01,cadre,2),x,.23,F));g.add(en(bille(.018,m===M.laque?M.laque:M.laiton,12),x+.07,.24,F+.03));g.add(en(boite(.2,.24,.03,.01,cadre,2),x,h+.24,F));const v=vitre(),f=new T.Mesh(new T.PlaneGeometry(.15,.19),v);f.position.set(x,h+.24,F+.017);g.add(f);fen.push([v,q*3+7])});
    return{g,duree:5,anim(p,a){fen.forEach(([v,k])=>{const d=(k*.377)%1,r=(k%3==0)?1:0,l=va(p,.04+d*.4,.1+d*.4,.62+d*.26,.7+d*.26);v.emissiveIntensity=1.55*lerp(r,l,a)})}}},

  // Anglais — la tour de l'horloge : passé, présent, futur
  anglais(){const g=groupe(socle(3.5,1.7));g.add(en(boite(1.5,.16,1.3,.03,M.laque),0,.08,0),en(boite(.98,1.36,.98,.02,M.ivoire),0,.84,0));for(let i=0;i<4;i++)for(const[s,r]of[[1,0],[1,PI/2],[1,-PI/2]]){const l=en(boite(.028,1.18,.02,.006,M.laiton,2),-.33+i*.22,.84,.5);const q=groupe(l);q.rotation.y=r;g.add(q)}
    g.add(en(boite(1.12,.09,1.12,.02,M.laque),0,1.55,0),en(boite(1.04,.82,1.04,.03,M.ivoire),0,2,0),en(boite(1.18,.08,1.18,.02,M.laque),0,2.44,0));
    const toit=cyl(.76,.62,M.vert,4,.16);toit.rotation.y=PI/4;g.add(en(toit,0,2.78,0),en(cyl(.12,.13,M.laiton,4),0,3.14,0));const fl=cyl(.07,.42,M.laiton,20,.004);g.add(en(fl,0,3.41,0));
    const mains=[];[0,PI/2,-PI/2].forEach(r=>{const q=groupe();q.rotation.y=r;const f=cyl(.365,.03,M.ivoire,56);f.rotation.x=PI/2;q.add(en(f,0,2,.53));const an=new T.Mesh(new T.TorusGeometry(.365,.026,14,64),M.laiton);an.position.set(0,2,.545);q.add(an);for(let i=0;i<12;i++){const t=en(boite(i%3?.012:.022,i%3?.045:.075,.008,.003,M.laque,1),0,.3,0),w=groupe(t);w.position.set(0,2,.55);w.rotation.z=i*PI/6;q.add(w)}
      const pt=groupe(en(boite(.034,.2,.012,.005,M.laque,1),0,.085,0)),gd=groupe(en(boite(.024,.3,.012,.005,M.vert,1),0,.13,0));pt.position.set(0,2,.562);gd.position.set(0,2,.574);q.add(pt,gd,en(bille(.026,M.laiton,14),0,2,.58));mains.push([pt,gd]);g.add(q)});
    g.children.slice(1).forEach(o=>0);return{g:(()=>{const G=groupe(),S=g.children[0];g.remove(S);G.add(S,g);g.scale.setScalar(.8);return G})(),duree:5,anim(p,a){const h=10.15+a*(4*io(seg(p,.05,.5))-4*io(seg(p,.55,.98)));mains.forEach(([pt,gd])=>{pt.rotation.z=-h/12*2*PI;gd.rotation.z=-(h%1)*2*PI-Math.floor(h)*2*PI})}}},

  // Prépositions — dans, sur, à côté, au-dessus : la balle change de place, le cube non
  'anglais-prepositions'(){const g=groupe(socle(3.5,1.7)),k=1.42,c=groupe(),r=.036,q=k/2;for(const a of[-q,q])for(const b of[-q,q])c.add(tige([-q,a,b],[q,a,b],r),tige([a,-q,b],[a,q,b],r),tige([a,b,-q],[a,b,q],r));for(const x of[-q,q])for(const y of[-q,q])for(const z of[-q,q])c.add(en(bille(.055,M.laiton,18),x,y,z));c.position.set(-.32,q+.05,0);g.add(c);
    const pl=en(boite(k-.05,.02,k-.05,.008,M.ivoire,2),-.32,.045,0);g.add(pl);const b=bille(.33);g.add(b);const P=[[-.32,.39,0],[-.32,k+.42,0],[1.12,.33,.1]];
    return{g,duree:5.6,anim(p,a){const n=3,ps=[P[0],P[1],P[2]],s=p*n,i=Math.floor(s)%n,e=io(seg(s-Math.floor(s),.34,.92)),A=ps[i],B=ps[(i+1)%n],h=[0,.35,.0][i]+.0,ar=[.0,.42,1.5][i];const x=lerp(A[0],B[0],e),y=lerp(A[1],B[1],e)+Math.sin(PI*e)*ar,z=lerp(A[2],B[2],e);b.position.set(lerp(P[0][0],x,a),lerp(P[0][1],y,a),lerp(P[0][2],z,a));b.rotation.z=-b.position.x*3}}},

  // Droit civil — la balance oscille puis retrouve l'équilibre
  'droit-civil'(){const g=groupe(socle(3.5,1.7));g.add(tour([[0,0],[.62,0],[.62,.07],[.5,.1],[.46,.17],[.16,.24],[.09,.34],[.075,.5],[.1,.56],[.075,.62],[.06,1.2],[.06,1.9],[.09,1.96],[.06,2.02],[.05,2.16],[0,2.18]],M.laiton));g.add(en(bille(.1,M.laiton),0,2.3,0));
    const f=groupe(),L=1.24;const s=new T.Shape();s.moveTo(-L,-.02);s.quadraticCurveTo(-.5,.17,0,.1);s.quadraticCurveTo(.5,.17,L,-.02);s.lineTo(L,-.065);s.quadraticCurveTo(.5,.05,0,-.02);s.quadraticCurveTo(-.5,.05,-L,-.065);s.closePath();f.add(extr(s,.09,M.laiton,.014),en(bille(.075,M.vert,24),0,.05,.03));f.position.y=2.04;g.add(f);
    const pl=[-1,1].map(k=>{const q=groupe();q.add(en(bille(.034,M.laiton,14),0,0,0));for(let i=0;i<3;i++){const a=i*2*PI/3+PI/6;q.add(tige([0,0,0],[Math.cos(a)*.44,-1.05,Math.sin(a)*.44],.0085))}q.add(en(tour([[0,-.15],[.2,-.14],[.36,-.085],[.47,0],[.485,.01],[.455,.012],[.34,-.06],[.18,-.105],[0,-.115]],M.laiton),0,-1.05,0));g.add(q);return q});
    const po=[[.13,.26],[.1,.2]];pl[0].add(en(cyl(.17,.2,M.vert),0,-1.06,0),en(cyl(.05,.05,M.laiton,20),0,-.94,0));pl[1].add(en(boite(.36,.055,.27,.012,M.laque,2),0,-1.13,0),en(boite(.35,.05,.26,.006,M.ivoire,2),.005,-1.08,0),en(boite(.36,.05,.27,.012,M.vert,2),0,-1.03,0));
    const pose=r=>{f.rotation.z=r;pl.forEach((q,i)=>{const k=i?1:-1;q.position.set(Math.cos(r)*L*k,2.04+Math.sin(r)*L*k-.05,0);q.rotation.z=-r*.18})};
    return{g,duree:4.8,anim(p,a){const e=Math.exp(-p*3.4)*Math.sin(p*PI*2*2.6);pose(lerp(-.075,-.26*e-.0,a)*1)}}},

  // Examens blancs — le marteau tombe
  'droit-civil-examens'(){const g=groupe(socle(3.5,1.7));g.add(en(tour([[0,0],[.66,0],[.68,.05],[.62,.1],[.6,.17],[.55,.2],[0,.2]],M.laque),-.78,0,0),en(tour([[0,0],[.5,0],[.5,.022],[0,.022]],M.laiton),-.78,.2,0));
    const m=groupe(),t=groupe(tour([[0,-.47],[.24,-.47],[.27,-.43],[.27,-.33],[.215,-.29],[.215,.29],[.27,.33],[.27,.43],[.24,.47],[0,.47]],M.laque),en(cyl(.222,.07,M.laiton,48),0,.17,0),en(cyl(.222,.07,M.laiton,48),0,-.17,0),en(cyl(.235,.018,M.vert,40),0,.468,0),en(cyl(.235,.018,M.vert,40),0,-.468,0));m.add(t);
    const mn=tour([[0,0],[.055,0],[.055,.25],[.075,.6],[.06,1],[.075,1.45],[.09,1.62],[.06,1.72],[0,1.73]],M.laque,32);mn.rotation.z=-PI/2;m.add(en(mn,.1,0,0));const bg=cyl(.075,.05,M.laiton,32);bg.rotation.z=PI/2;m.add(en(bg,.26,0,0));const piv=groupe(m);m.position.set(-1.62,0,0);piv.position.set(.84,.72,0);g.add(piv);
    for(let i=0;i<4;i++)g.add(en(boite(.86,.035,.62,.008,i==3?M.ivoire:M.ivoire,2),1.12-i*.012,.03+i*.04,.28+i*.012));for(let i=0;i<3;i++){g.add(en(boite(.07,.012,.07,.004,i==1?M.laiton:M.vert,1),.82,.178,.14+i*.15),en(boite(.42,.008,.025,.003,M.gris,1),1.12,.175,.14+i*.15))}
    return{g,duree:3.4,anim(p,a){const c=(q)=>{const l=out(seg(q,0,.42)),d=seg(q,.5,.62);return d>0?(1-d*d)+Math.sin(PI*seg(q,.62,.8))*.1*(d>=1?1:0):l},v=p<.5?c(p*2):c((p-.5)*2)*.72;piv.rotation.z=-lerp(.24,v*.56,a)}}},

  // Vidéos — écran laqué, lecture
  videos(){const g=groupe(socle(3.5,1.7)),e=groupe(boite(2.9,1.72,.13,.09));e.add(en(boite(2.68,1.5,.02,.05,M.gris),0,0,.062));const s=new T.Shape(),r=.05;s.moveTo(-.24,.34);s.lineTo(.38,0);s.lineTo(-.24,-.34);s.closePath();const t=extr(s,.16,M.laiton,.035,4);t.position.set(-.02,.06,.19);e.add(t,en(boite(2.3,.035,.02,.01,M.laque,2),0,-.58,.08));const pr=en(boite(1,.037,.024,.01,M.vert,2),0,-.58,.084),cu=en(bille(.05,M.laiton,20),0,-.58,.1);e.add(pr,cu);e.position.set(0,1.06,0);e.rotation.x=-.07;g.add(e,en(boite(.9,.1,.7,.03),0,.05,0),en(boite(.16,.3,.12,.03),0,.2,-.04));
    return{g,duree:4.4,anim(p,a){const k=lerp(.34,.06+.9*io(seg(p,0,.92)),a);pr.scale.x=2.3*k;pr.position.x=-1.15+1.15*k;cu.position.x=-1.15+2.3*k;t.rotation.y=a*Math.sin(p*PI*2)*.5;t.scale.setScalar(1+a*.06*Math.sin(p*PI*4))}}},

  // Jeu — la mallette du stagiaire : elle s'entrouvre et les dossiers sortent un à un
  jeu(){const g=groupe(socle(3.5,1.7)),W=2.5,H=1.4,coque=(z,m)=>{const q=groupe(en(boite(W,H,.2,.09,m,5),0,H/2,0));q.position.set(0,.02,z);g.add(q);return q},ar=coque(-.32,M.vert),av=coque(.32,M.vert);g.add(en(boite(W-.16,H-.3,.6,.04,M.laque),0,(H-.3)/2+.02,0));
    [ar,av].forEach((q,i)=>q.add(en(boite(W+.012,.03,.212,.01,M.laiton,2),0,H-.16,0)));
    [-.72,.72].forEach(x=>{av.add(en(boite(.26,.34,.05,.02,M.laiton,3),x,H-.2,.12),en(boite(.1,.1,.03,.015,M.laque,2),x,H-.24,.155))});
    [-.4,.4].forEach(x=>av.add(en(cyl(.05,.1,M.laiton,24),x,H+.03,0),tige([x,H+.04,0],[x*.86,H+.27,0],.034,M.laiton)));av.add(tige([-.36,H+.27,0],[.36,H+.27,0],.058,M.laque),en(bille(.058,M.laque,20),-.36,H+.27,0),en(bille(.058,M.laque,20),.36,H+.27,0));
    const F=[[-.42,1.2,M.ivoire,-.16,.5],[.34,1.3,M.laque,-.05,.36],[-.1,1.5,M.ivoire,.06,.24],[.5,1,M.laiton,.15,.18]].map(([x,w,m,z,r],i)=>{const d=groupe(en(boite(w,1.2,.05,.02,m,3),0,.6,0));if(i<3)d.add(en(boite(w*.36,.16,.05,.02,m,3),-w*.28+i*.12,1.25,0));d.position.set(x,.1+r,z);g.add(d);return[d,.1+r]});
    return{g,duree:4.8,anim(p,a){const o=.1*a*va(p,.02,.2,.76,.96);ar.rotation.x=-o*.7;av.rotation.x=o;F.forEach(([d,y],i)=>{d.position.y=y+a*[.42,.5,.36,.4][i]*va(p,.08+i*.07,.34+i*.07,.62+i*.04,.9+i*.02)})}}},

  // Commentaires — deux bulles se répondent
  commentaires(){const g=groupe(socle(3.5,1.7)),bu=(w,h,m,k)=>{const s=new T.Shape(),r=.24;s.moveTo(-w/2+r,0);if(k<0){s.lineTo(-w/2+.42,0);s.lineTo(-w/2+.2,-.3);s.lineTo(-w/2+.78,0)}else{s.lineTo(w/2-.78,0);s.lineTo(w/2-.2,-.3);s.lineTo(w/2-.42,0)}s.lineTo(w/2-r,0);s.quadraticCurveTo(w/2,0,w/2,r);s.lineTo(w/2,h-r);s.quadraticCurveTo(w/2,h,w/2-r,h);s.lineTo(-w/2+r,h);s.quadraticCurveTo(-w/2,h,-w/2,h-r);s.lineTo(-w/2,r);s.quadraticCurveTo(-w/2,0,-w/2+r,0);return extr(s,.3,m,.035,4)};
    const A=groupe(bu(1.9,.98,M.ivoire,-1)),B=groupe(bu(1.7,.86,M.vert,1)),pts=[];for(let i=0;i<3;i++){const b=bille(.085,M.laque,22);b.position.set(-.36+i*.36,.5,.19);A.add(b);pts.push(b)}for(let i=0;i<2;i++)B.add(en(boite(i?.7:1.1,.07,.02,.02,M.ivoire,2),i?-.2:0,.56-i*.22,.17));A.position.set(-.62,1.28,-.16);B.position.set(.68,.34,.28);g.add(A,B);
    return{g,duree:3.8,anim(p,a){pts.forEach((b,i)=>b.position.y=.5+a*.13*Math.max(0,Math.sin((p*3-i*.16)*PI*2)));A.position.y=1.28+a*.05*Math.sin(p*PI*2);B.position.y=.34+a*.05*Math.sin(p*PI*2+2.2);B.rotation.y=a*.12*Math.sin(p*PI*2)}}}
};
