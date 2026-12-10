// Axelior Mitosis · motor compartido (física + escenas). Requiere mark.js
// ---------- física ----------
const SQ2=Math.SQRT2;
const spring=(t,resp=.5,damp=.7)=>{if(t<=0)return 0;const w=TAU/resp;if(damp>=1)return 1-(1+w*t)*Math.exp(-w*t);const wd=w*Math.sqrt(1-damp*damp);return 1-Math.exp(-damp*w*t)*(Math.cos(wd*t)+(damp*w/wd)*Math.sin(wd*t))};
const wob=(t,a=.06)=>t<=0?0:a*Math.exp(-7*t)*Math.sin(28*t);
const sm=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)};
const eIO=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,eIn=t=>t*t*t;
const rotP=(x,y,deg)=>{const a=deg*Math.PI/180,c=Math.cos(a),s=Math.sin(a),dx=x-C,dy=y-C;return[C+dx*c-dy*s,C+dx*s+dy*c]};
const neck=(a,b,v)=>{if(v<=.04)return'';const d=dist(a,b);if(d<.15*Math.min(a.r,b.r))return'';return meta(a,b,v,2.4,3)};

// ---------- geometría ----------
const RF=32,R1=RF*2,R2=RF*SQ2,R0=RF*2*SQ2;               // masa conservada: 1 → 2 → 4 → 8
const FINAL=pairs({r:RF,ov:0});                           // forma final: 4 pares de puntos
const ANG=[0,1,2,3].map(p=>(45+p*90-90)*Math.PI/180);
const L1=FINAL.map(f=>P(C+(f.pair<2?1:-1)*70,C));
const L2=FINAL.map(f=>P(C+70*Math.cos(ANG[f.pair]),C+70*Math.sin(ANG[f.pair])));
const T1=.9,T2=p=>p<2?2.15:2.23,T3=p=>3.4+p*.06,SP1=[.7,.62],SP2=[.62,.6],SP3=[.55,.58],TG=9;

function genesis(t,o={}){
 const S={d:[],n:[],h:[]};if(t>=8.75)return S;
 const s1=spring(t-T1,...SP1),birth=spring(t-.05,.5,.55);
 for(let i=0;i<8;i++){const F=FINAL[i],p=F.pair;
  const s2=spring(t-T2(p),...SP2),s3=spring(t-T3(p),...SP3);
  let x=C+(L1[i].x-C)*s1+(L2[i].x-L1[i].x)*s2+(F.x-L2[i].x)*s3;
  let y=C+(L1[i].y-C)*s1+(L2[i].y-L1[i].y)*s2+(F.y-L2[i].y)*s3;
  let r=R0+(R1-R0)*sm(s1)+(R2-R1)*sm(s2)+(RF-R2)*sm(s3);
  if(t<T1)r=R0*birth*(1+wob(t-.45,.03));
  r*=1-.035*bump(cl(t,T1-.18,T1+.02))-.03*bump(cl(t,T2(p)-.16,T2(p)+.02))-.025*bump(cl(t,T3(p)-.14,T3(p)+.02));
  r*=1+wob(t-(T1+.8))+wob(t-(T2(p)+.75))+wob(t-(T3(p)+.7),.05);
  let rot=-28*(1-spring(t-T1,2.6,.78));
  if(t>4.6&&t<7.1){const k=1+.008*Math.sin(TAU*(t-4.6)/2.4)*bump(cl(t,4.6,7.1));x=C+(x-C)*k;y=C+(y-C)*k}
  if(t>=7){const pre=bump(cl(t,7,7.3)),f=eIO(cl(t,7.15+p*.04,7.95+p*.04));
   x=C+(x-C)*(1+.06*pre)*(1-f);y=C+(y-C)*(1+.06*pre)*(1-f);r=lerp(r,R0,f*f);rot+=40*f**3}
  if(t>=8.2)r=R0*(1+.05*bump(cl(t,8.2,8.34)))*(1-eIn(cl(t,8.3,8.75)));
  [x,y]=rotP(x,y,rot);S.d.push({x,y,r,pair:p,j:F.j})}
 const D=S.d;
 if(t>T1&&t<T1+.8)S.n.push([0,4,.6*(1-sm(cl(t,T1+.45,T1+.8)))]);
 [[0,2],[4,6]].forEach(([a,b])=>{const tt=T2(D[a].pair);if(t>tt&&t<tt+.75)S.n.push([a,b,.6*(1-sm(cl(t,tt+.4,tt+.75)))])});
 for(let p=0;p<4;p++){const t3=T3(p);if(t>t3&&t<t3+.8)S.n.push([2*p,2*p+1,.6*(1-sm(cl(t,t3+.35,t3+.7)))]);
  if(t>7.1)S.n.push([2*p,2*p+1,.55*cl(t,7.15,7.45)]);
  if(t>7.1)S.n.push([2*p+1,2*((p+1)%4),.5*cl(t,7.15,7.5)])}
 if(o.axel)D.forEach(d=>{if(d.j){const p=d.pair,h=d.r*.56*sm(cl(t,T3(p)+.15,T3(p)+.6))*(1-sm(cl(t,7.1,7.6)));if(h>.5)S.h.push({x:d.x,y:d.y,r:h})}});
 return S}

const render=(S,ink,bg,op=1)=>`<g fill="${ink}" opacity="${op}">${dots(S.d)}${S.n.map(([a,b,v])=>neck(S.d[a],S.d[b],v)).join('')}</g>${S.h.length?`<g fill="${bg}" opacity="${op}">${dots(S.h)}</g>`:''}`;

// ---------- escenas del sistema ----------
function pairDots(p,sep,r,R=100,rotDeg=0){const b=ANG[p]+rotDeg*Math.PI/180,d=2*Math.asin(Math.min(1,sep/2/R));return[-.5,.5].map((s,j)=>({x:C+R*Math.cos(b+s*d),y:C+R*Math.sin(b+s*d),r,pair:p,j}))}
const SEP0=2*RF;
const SC=[
 {id:'intro',name:'Intro',use:'Splash / arranque de app · 4.0 s',dur:4,desc:'Génesis comprimida al 230%: el logo aparece por división en menos de 2 segundos.',
  fn:(t,o)=>{const G=t<2?t*2.3:4.6+(t-2)*.6;const S=genesis(G,o);const out=cl(t,3.6,4);S.op=1-eIn(out);return S}},
 {id:'loading',name:'Latido',use:'Loading · 1.8 s',dur:1.8,desc:'Los pares se funden y se vuelven a dividir en cascada horaria, con anticipación y rebote. El área se conserva al fundirse.',
  fn:(t,o)=>{const S={d:[],n:[],h:[]};for(let p=0;p<4;p++){const u=((t-p*.16)%1.8+1.8)%1.8;
   const pre=bump(cl(u,0,.12))*.06,fu=eIn(cl(u,.1,.36)),sp=spring(u-.46,.45,.5),k=u<.46?(1+pre)*(1-fu):sp;
   const sep=SEP0*k,r=lerp(RF*SQ2,RF,sm(Math.min(1,k)))*(1+wob(u-.46,.04));const ds=pairDots(p,sep,r);S.n.push([S.d.length,S.d.length+1,.6*(1-sm(cl(k,.7,1)))]);S.d.push(...ds)}
   if(o.axel)S.d.forEach(d=>{if(d.j){const sep=dist(S.d[d.pair*2],d);const h=d.r*.56*sm(cl(sep/SEP0,.6,1));if(h>.5)S.h.push({x:d.x,y:d.y,r:h})}});return S}},
 {id:'idle',name:'Reposo vivo',use:'Logo en pantalla · 6 s',dur:6,desc:'Los pares respiran por debajo del 1%, cada uno desfasado. Sutil a propósito.',
  fn:(t,o)=>{const S={d:[],n:[],h:[]},rot=2*Math.sin(TAU*t/6);for(let p=0;p<4;p++){const sep=SEP0*(1+.035*Math.sin(TAU*t/3+p*Math.PI/2));
   S.d.push(...pairDots(p,sep,RF,100,rot))}
   if(o.axel)S.d.forEach(d=>d.j&&S.h.push({x:d.x,y:d.y,r:d.r*.56}));return S}},
 {id:'transfer',name:'Transferencia',use:'Estado conectado / sincronizando · 5.2 s',dur:5.2,desc:'Una gota brota de un dominio, se desprende con un chasquido, viaja en arco y la absorbe el siguiente dominio.',
  fn:(t,o)=>{const S={d:[],n:[],h:[]};const seg=Math.floor(t/1.3)%4,u=t%1.3;
   for(let p=0;p<4;p++)S.d.push(...pairDots(p,SEP0,RF));
   const src=S.d[seg*2+1],dst=S.d[((seg+1)%4)*2];
   src.r*=1-.06*bump(cl(u,0,.4))+wob(u-.36,.05);
   const a0=Math.atan2(src.y-C,src.x-C);let a1=Math.atan2(dst.y-C,dst.x-C);while(a1<a0)a1+=TAU;
   const bud=spring(u,.4,.6),tr=eIO(cl(u,.36,1)),aa=u<.36?a0+.2*bud:lerp(a0+.2,a1,tr),R=100+28*bump(tr);
   const dr={x:C+R*Math.cos(aa),y:C+R*Math.sin(aa),r:16*Math.min(1,bud*1.4)*(1-eIn(cl(u,1.05,1.28)))*(1+wob(u-.36,.08)),pair:9,j:0};
   S.d.push(dr);const di=S.d.length-1;
   if(u<.36)S.n.push([seg*2+1,di,.6*(1-sm(cl(u,.18,.36)))]);
   if(u>.85)S.n.push([di,((seg+1)%4)*2,.6*sm(cl(u,.85,1.05))]);
   dst.r*=1+.07*bump(cl(u,1,1.3))+wob(u-1.2,.04);
   if(o.axel)S.d.forEach(d=>{if(d.j&&d.pair<4)S.h.push({x:d.x,y:d.y,r:d.r*.56})});return S}},
 {id:'axel',name:'Humano + Axel',use:'Narrativa / onboarding · 3.6 s',dur:3.6,desc:'Cada humano se divide y la hija nace hueca: es su Axel. Trabajan juntos y vuelven a fundirse en uno.',
  fn:(t)=>{const S={d:[],n:[],h:[]};for(let p=0;p<4;p++){const u=t-p*.08;
   const sp=spring(u-.3,.55,.58),f=eIO(cl(u,2.55,3.25)),k=sp*(1-f);
   const r=lerp(R2,RF,sm(Math.min(1,k)))*(1-.03*bump(cl(u,.15,.32))+wob(u-.9,.04));const ds=pairDots(p,SEP0*k,r);
   S.n.push([S.d.length,S.d.length+1,.6*(1-sm(cl(k,.7,1)))]);S.d.push(...ds);
   const h=ds[1].r*.56*sm(cl(u,.5,1))*(1-sm(cl(u,2.5,2.9)));if(h>.5)S.h.push({x:ds[1].x,y:ds[1].y,r:h})}return S}},
];

const SQ2_=Math.SQRT2;

// ---------- Splash en bucle: origen → 4 pares → humano + Axel → desarme → origen ----------
// Desarme ≠ armado al revés: anticipación hacia afuera, atracción acelerada (eIn), impacto con vibración y giro creciente.
const SPLASH_DUR=7;
function splashLoop(t){
 const S={d:[],n:[],h:[]};
 const dis=(u)=>u<=0?0:-.08*bump(cl(u,0,.14))+eIn(cl(u,.12,.42));      // progreso de fusión 0→1
 const tA1=.45,tA2=p=>p<2?1.05:1.11,tA3=p=>1.65+p*.05;                 // armado
 const tD3=p=>4.35+p*.05,tD2=p=>p<2?4.95:5.01,tD1=5.55;               // desarme
 const birth=t<.45?spring(t,.4,.55):1;
 for(let i=0;i<8;i++){const F=FINAL[i],p=F.pair;
  const s1=spring(t-tA1,.5,.62)-dis(t-tD1),s2=spring(t-tA2(p),.45,.6)-dis(t-tD2(p)),s3=spring(t-tA3(p),.4,.58)-dis(t-tD3(p));
  let x=C+(L1[i].x-C)*s1+(L2[i].x-L1[i].x)*s2+(F.x-L2[i].x)*s3,y=C+(L1[i].y-C)*s1+(L2[i].y-L1[i].y)*s2+(F.y-L2[i].y)*s3;
  let r=R0+(R1-R0)*sm(s1)+(R2-R1)*sm(s2)+(RF-R2)*sm(s3);
  r*=1+wob(t-(tA1+.55))+wob(t-(tA2(p)+.5))+wob(t-(tA3(p)+.5),.05)+wob(t-(tD3(p)+.42),.07)+wob(t-(tD2(p)+.42),.07)+wob(t-(tD1+.42),.07);
  if(F.j)r*=1-.04*bump(cl(t,2.62+p*.07,2.8+p*.07));                      // anticipación del Axel
  if(t<tA1)r=R0*birth;
  if(t>6.05)r=R0*(1+.05*bump(cl(t,6.05,6.2)))*(1-eIn(cl(t,6.15,6.6)));  // vuelve al punto
  const rot=-28*(1-spring(t-tA1,1.6,.78))+38*eIn(cl(t,4.35,6.1));
  [x,y]=rotP(x,y,rot);S.d.push({x,y,r,pair:p,j:F.j})}
 const D=S.d,win=(a,b,v)=>{if(v>.04)S.n.push([a,b,v])};
 // cuellos del armado (se estrangulan) y del desarme (se forman al acercarse)
 if(t>tA1&&t<tA1+.6)win(0,4,.6*(1-sm(cl(t,tA1+.3,tA1+.55))));
 [[0,2],[4,6]].forEach(([a,b])=>{const t0=tA2(D[a].pair);if(t>t0&&t<t0+.55)win(a,b,.6*(1-sm(cl(t,t0+.25,t0+.5))))});
 for(let p=0;p<4;p++){const t0=tA3(p);if(t>t0&&t<t0+.55)win(2*p,2*p+1,.6*(1-sm(cl(t,t0+.25,t0+.5))));
  const d0=tD3(p);if(t>d0)win(2*p,2*p+1,.55*sm(cl(t,d0+.14,d0+.36)))}
 [[0,2],[4,6]].forEach(([a,b])=>{const d0=tD2(D[a].pair);if(t>d0)win(a,b,.55*sm(cl(t,d0+.14,d0+.36)))});
 if(t>tD1)win(0,4,.55*sm(cl(t,tD1+.14,tD1+.36)));
 // humano + Axel: la hija nueva se ahueca, se sostiene y se vuelve a llenar
 D.forEach(d=>{if(!d.j)return;const p=d.pair,o=sm(cl(t,2.7+p*.07,3.05+p*.07))*(1-sm(cl(t,3.9+p*.05,4.2+p*.05)));
  const h=d.r*.56*o*(1+wob(t-(3.05+p*.07),.08));if(h>.5)S.h.push({x:d.x,y:d.y,r:h})});
 return S}
