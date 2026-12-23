// Axelior · motor de motion para la web (requiere mark.js y core.js)
// Reusa las escenas del sistema de iconos (trama 1 bit) + génesis del logo + mosaico de píxeles.
(function(){
const D=(x,y,r,o={})=>({x,y,r,tone:1,...o});
const ring=(x,y,r,w,tone=1)=>({x,y,r,w,tone});
const pairAt=(cx,cy,r,ang,k=1)=>{const s=r*k,c=Math.cos(ang),si=Math.sin(ang),rr=lerp(r*Math.SQRT2,r,sm(Math.min(1,k)));return[D(cx-c*s,cy-si*s,rr),D(cx+c*s,cy+si*s,rr)]};
const lem=(s,a)=>{const S=Math.sin(s),Co=Math.cos(s),q=1+S*S;return[50+a*Co/q,50+a*S*Co/q]};
const fromS=(S,k=.25,ox=0,oy=0)=>({d:S.d.map(d=>D(d.x*k+ox,d.y*k+oy,d.r*k)),n:S.n.map(([a,b,v])=>[a,b,v]),h:S.h.map(h=>({x:h.x*k+ox,y:h.y*k+oy,r:h.r*k}))});

// ---------- escenas (espacio 100×100) ----------
const SCN={
 // iconos del sistema
 producto:{dur:2.4,f:t=>{const p=spring(t*2.4,.45,.45),R=[];for(let k=0;k<2;k++){const u=(t+k*.5)%1;R.push(ring(50,50,14+u*32,3*(1-u),(1-u)*.8))}return{d:[D(50,50,14*Math.min(1.15,p))],rings:R}}},
 arquitectura:{dur:3,f:t=>{const a=spring(t*3-.2,.5,.6),b=spring(t*3-.95,.5,.6),z=eIO(cl(t,.82,1));
  const P=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([sx,sy])=>D(50+sx*18*a*(1-z),50+sy*18*b*(1-z),lerp(20,10,sm(Math.min(1,(a+b)/2)))));
  return{d:P,n:[[0,1,.55*(1-sm(cl(a,.7,1)))],[2,3,.55*(1-sm(cl(a,.7,1)))],[0,3,.55*(1-sm(cl(b,.7,1)))],[1,2,.55*(1-sm(cl(b,.7,1)))]]}}},
 ingenieria:{dur:3,f:t=>{const th=u=>{u=((u%1)+1)%1;return 90*(u-.85*Math.sin(4*Math.PI*u)/(4*Math.PI))},spd=u=>(1-.85*Math.cos(4*Math.PI*u))/1.85;
  const sp=spd(t),Rc=28.6+3*sp,r=7.8*(1-.08*sp),sep=2*r*(1+.14*sp);
  const at=(u,k,j,o={})=>{const a=(45+th(u)+90*k)*Math.PI/180,cx=50+Math.cos(a)*Rc,cy=50+Math.sin(a)*Rc,ph=a+Math.PI/2-2*th(u)*Math.PI/180,dx=Math.cos(ph)*sep*(j?1:-1)*.5,dy=Math.sin(ph)*sep*(j?1:-1)*.5;return D(cx+dx,cy+dy,o.r||r,o)};
  const d=[],n=[];for(let q=4;q>=1;q--){const u=t-q*.018;for(let k=0;k<4;k++)for(let j=0;j<2;j++)d.push(at(u,k,j,{r:r*(1-q*.12),tone:(.5-q*.09)*(.3+.7*sp)}))}
  const b=d.length;for(let k=0;k<4;k++){d.push(at(t,k,0),at(t,k,1));n.push([b+2*k,b+2*k+1,.25+.4*sp])}
  return{d,n,rings:[ring(50,50,Rc,.6,.18+.2*sp)]}}},
 devsecops:{dur:3,f:t=>{const s=t*TAU,[x1,y1]=lem(s,30),[x2,y2]=lem(s+Math.PI,30);const tr=[];for(let k=1;k<=6;k++){const[x,y]=lem(s-k*.22,30);tr.push(D(x,y,4.2-k*.45,{tone:.55-k*.06}))}
  return{d:[...tr,D(x1,y1,9),D(x2,y2,9)],n:[[6,7,.5]]}}},
 axel:{dur:2.4,f:t=>{const b=bump(cl(t,.15,.75)),w=lerp(4,12,b);return{d:[D(36,50,12)],rings:[ring(64,50,12-w/2,w)],n:[],halo:b>.4}}},
 red:{dur:2.6,f:t=>{const N=[D(50,24,9),D(76,70,9),D(24,70,9)],n=[];[[0,1],[1,2],[2,0]].forEach(([a,b],i)=>{const v=bump(cl(t,i*.25,i*.25+.45));if(v>.05)n.push([a,b,.12+.35*v])});N.forEach((d,i)=>d.r*=1+.15*bump(cl(t,i*.25+.2,i*.25+.45)));return{d:N,n}}},
 datos:{dur:2.8,f:t=>{const ds=[],n=[];[74,50,26].forEach((y,i)=>{const k=spring(t*2.8-.2-i*.45,.4,.55),o=1-eIO(cl(t,.86,1));const P=pairAt(50,y,10,0,Math.min(1.05,k));P.forEach(p=>{p.r*=o*(k>0?1:0)});n.push([ds.length,ds.length+1,.6*(1-sm(cl(k,.7,1)))]);ds.push(...P)});return{d:ds,n}}},
 seguridad:{dur:2.6,f:t=>{const c=spring(t*2.6-.2,.5,.6),o=1-eIO(cl(t,.85,1)),R=lerp(42,28,Math.min(1,c));const ds=[D(50,50,11*(1+.08*bump(cl(t,.55,.75))))];for(let i=0;i<8;i++){const a=i/8*TAU-Math.PI/2+(1-Math.min(1,c))*.8,ap=cl(t*2.6,.1+i*.06,.3+i*.06);ds.push(D(50+R*Math.cos(a),50+R*Math.sin(a),5.2*ap*o))}return{d:ds,halo:c>.95&&t<.85}}},
 escalar:{dur:4,f:t=>{const G=t<.62?t/.62*4.6:t<.85?4.6:7+(t-.85)/.15*1.75;return fromS(genesis(G),.25)}},
 buscar:{dur:3,f:t=>{const cx=46+10*Math.cos(t*TAU),cy=46+10*Math.sin(t*TAU),dd=[];for(let y=14;y<=86;y+=12)for(let x=14;x<=86;x+=12){const q=Math.hypot(x-cx,y-cy),inL=q<16;dd.push(D(x,y,inL?3.6:1.8,{tone:inL?1:.45}))}return{d:[...dd,D(cx+17,cy+17,4),D(cx+22,cy+22,4.6)],rings:[ring(cx,cy,17,4)]}}},
 cargando:{dur:1.2,f:t=>({d:pairs({r:9,R:30,ov:0}).map((d,i)=>{const s=((t-i/8)%1+1)%1,e=(1-s)**2;return D(d.x-150,d.y-150,d.r*(.75+.25*e),{tone:.35+.65*e})})})},
 // escenas de marca (nuevas, con el mismo motor)
 splash:{dur:7,f:t=>fromS(splashLoop(t*7),.25)},                // logo: origen → 4 pares → humano+Axel → desarme
 esfera:{dur:6,f:t=>{const b=1+.025*Math.sin(t*TAU);return{d:[D(50,50,44*b)]}}}, // esfera tramada (referencia slide 2)
 anillo:{dur:8,f:t=>{const w=16+3*Math.sin(t*TAU);return{d:[],rings:[ring(50,50,34,w,.95),ring(50,50,34+w/2+3,1.4,.5*(.5+.5*Math.sin(t*TAU*2)))]}}},
 latido:{dur:1.8,f:t=>fromS(SC[1].fn(t*1.8,{}),.25)},
 transfer:{dur:5.2,f:t=>fromS(SC[3].fn(t*5.2,{axel:true}),.25)},
 humano:{dur:3.6,f:t=>fromS(SC[4].fn(t*3.6),.25)},
};

// ---------- render a grises → trama ----------
const SRC=document.createElement('canvas'),sx=SRC.getContext('2d',{willReadFrequently:true});
function shade(sc,G,light=165.648){SRC.width=SRC.height=G;const c=sx,k=G/100,L=light*Math.PI/180;c.setTransform(1,0,0,1,0,0);c.fillStyle='#000';c.fillRect(0,0,G,G);c.setTransform(k,0,0,k,0,0);
 const g=v=>{const q=Math.round(255*Math.min(1,Math.max(0,v)));return`rgb(${q},${q},${q})`};
 if(sc.halo){c.save();c.shadowColor='rgba(255,255,255,.55)';c.shadowBlur=14*k;c.fillStyle='#444';sc.d.forEach(d=>{if(d.r>.3){c.beginPath();c.arc(d.x,d.y,d.r,0,TAU);c.fill()}});c.restore()}
 (sc.rings||[]).forEach(r=>{if(r.w<=.1||r.tone<=.02)return;c.strokeStyle=g(.85*r.tone);c.lineWidth=r.w;c.beginPath();c.arc(r.x,r.y,Math.max(.1,r.r),0,TAU);c.stroke()});
 (sc.n||[]).forEach(([a,b,v])=>{const A=sc.d[a],B=sc.d[b];if(!A||!B||A.r<.5||B.r<.5)return;const m=neck(A,B,v).match(/d="([^"]+)"/);if(m){c.fillStyle=g(.8*Math.min(A.tone,B.tone));c.fill(new Path2D(m[1]))}});
 sc.d.forEach(d=>{if(d.r<=.3)return;const hx=d.x-Math.cos(L)*d.r*.4,hy=d.y-Math.sin(L)*d.r*.4,gr=c.createRadialGradient(hx,hy,d.r*.05,d.x,d.y,d.r);
  gr.addColorStop(0,g(d.tone));gr.addColorStop(.45,g(d.tone*.86));gr.addColorStop(1,g(d.tone*.5));c.fillStyle=gr;c.beginPath();c.arc(d.x,d.y,d.r,0,TAU);c.fill()});
 (sc.h||[]).forEach(h=>{c.fillStyle='#000';c.beginPath();c.arc(h.x,h.y,h.r,0,TAU);c.fill()});
 const im=c.getImageData(0,0,G,G).data,lum=new Float32Array(G*G);for(let i=0;i<G*G;i++)lum[i]=Math.min(1,Math.max(0,(im[i*4]/255-.5)*1.15+.5));return lum}
const bayer=n=>{let m=[[0]];while(m.length<n){const s=m.length,o=[];for(let y=0;y<2*s;y++){o.push([]);for(let x=0;x<2*s;x++)o[y].push(m[y%s][x%s]*4+[[0,2],[3,1]][y<s?0:1][x<s?0:1])}m=o}return m.map(r=>r.map(v=>(v+.5)/(n*n)))};
const BY={bayer4:bayer(4),bayer8:bayer(8)};
const DIFF={fs:[[1,0,7/16],[-1,1,3/16],[0,1,5/16],[1,1,1/16]],atkinson:[[1,0,1/8],[2,0,1/8],[-1,1,1/8],[0,1,1/8],[1,1,1/8],[0,2,1/8]]};
function dither(lum,N,algo){const out=new Uint8Array(N*N);
 if(BY[algo]){const M=BY[algo],n=M.length;for(let y=0;y<N;y++)for(let x=0;x<N;x++)out[y*N+x]=lum[y*N+x]>M[y%n][x%n];return out}
 const e=Float32Array.from(lum),K=DIFF[algo];for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=y*N+x,o=e[i]>.5?1:0,err=e[i]-o;out[i]=o;for(const[dx,dy,w]of K){const X=x+dx,Y=y+dy;if(X>=0&&X<N&&Y<N)e[Y*N+X]+=err*w}}return out}
function paint(cv,b,N,ink,paper){const c=cv.getContext('2d'),W=cv.width,p=W/N;if(paper){c.fillStyle=paper;c.fillRect(0,0,W,W)}else c.clearRect(0,0,W,W);c.fillStyle=ink;
 for(let y=0;y<N;y++){let x=0;while(x<N){if(b[y*N+x]){let x2=x;while(x2<N&&b[y*N+x2])x2++;c.fillRect(Math.floor(x*p),Math.floor(y*p),Math.ceil((x2-x)*p),Math.ceil(p));x=x2}else x++}}}

// ---------- mosaico de píxeles (marco, degradado, disperso) ----------
const hash=(a,b)=>{let h=(a*374761393+b*668265263)^0x5bd1e995;h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296};
function mosaic(cv,o,t){const r=cv.getBoundingClientRect(),dpr=Math.min(2,devicePixelRatio||1),W=Math.round(r.width*dpr),H=Math.round(r.height*dpr);
 if(!W||!H)return;if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}
 const c=cv.getContext('2d'),s=o.cell*dpr,cols=Math.ceil(W/s),rows=Math.ceil(H/s);c.clearRect(0,0,W,H);
 for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){const u=(x+.5)/cols,v=(y+.5)/rows;let d;
  if(o.mode==='frame'){const e=Math.min(u,1-u,v,1-v)*2;d=1-Math.min(1,e/o.reach)}       // denso en los bordes
  else if(o.mode==='right')d=cl(u,1-o.reach,1);                                         // desvanece hacia la izquierda
  else if(o.mode==='left')d=1-cl(u,0,o.reach);
  else if(o.mode==='bottom')d=cl(v,1-o.reach,1);
  else if(o.mode==='top')d=1-cl(v,0,o.reach);
  else d=o.reach;
  d=d**1.4;if(d<=0)continue;const i=y*997+x,ph=hash(i,7)*o.period,step=Math.floor((t+ph)/o.period),n=hash(i,step),n2=hash(i,3);
  if(n2<d*.92){c.fillStyle=n<d*.55?o.c1:o.c2;c.globalAlpha=1;c.fillRect(x*s,y*s,Math.ceil(s),Math.ceil(s))}}
 c.globalAlpha=1}

// ---------- registro y bucle ----------
const still=matchMedia('(prefers-reduced-motion: reduce)');
const items=[],vis=new Set();
const io=new IntersectionObserver(es=>es.forEach(e=>{e.isIntersecting?vis.add(e.target):vis.delete(e.target)}),{rootMargin:'80px'});
function draw(cv,T){const o=cv._ax;if(o.kind==='mosaic'){mosaic(cv,o,still.matches?0:T);return}
 const sc=SCN[o.scene];if(!sc)return;const t=still.matches?o.key:((T*o.speed/sc.dur)+o.off)%1;
 paint(cv,dither(shade(sc.f(t),o.G,o.light),o.G,o.algo),o.G,o.ink,o.paper)}
function scan(root=document){root.querySelectorAll('canvas[data-ax]:not([data-on]),canvas[data-mosaic]:not([data-on])').forEach(cv=>{cv.dataset.on=1;const ds=cv.dataset;
 if(ds.mosaic!==undefined)cv._ax={kind:'mosaic',mode:ds.mosaic||'frame',cell:+ds.cell||24,reach:+ds.reach||.5,c1:ds.c1||'#B371FF',c2:ds.c2||'#E4CCFF',period:+ds.period||2.2};
 else{const G=+ds.g||72;cv._ax={kind:'ax',scene:ds.ax,G,algo:ds.algo||'atkinson',ink:ds.ink||'#B371FF',paper:ds.paper||'',speed:+ds.speed||1,off:+ds.off||0,key:+ds.key||.5,light:+ds.light||165.648};
  const px=Math.max(2,Math.round(+ds.px||(480/G)));cv.width=cv.height=G*px}
 items.push(cv);io.observe(cv);draw(cv,0)})}
let T=0,last=performance.now(),acc=0;
function loop(now){const dt=Math.max(0,Math.min(.05,(now-last)/1000));last=now;T+=dt;acc+=dt;
 if(acc>=1/24){acc=0;vis.forEach(cv=>{if(cv.offsetParent!==null)draw(cv,T)})}requestAnimationFrame(loop)}
requestAnimationFrame(loop);
still.addEventListener?.('change',()=>items.forEach(cv=>draw(cv,T)));
addEventListener('resize',()=>items.forEach(cv=>cv._ax.kind==='mosaic'&&draw(cv,T)));

// ---------- logotipo (4 pares sobre el arco) ----------
const markSVG=(fill='currentColor')=>`<svg viewBox="40 40 320 320" aria-hidden="true"><g fill="${fill}">${dots(pairs({r:32,ov:0}))}</g></svg>`;
function marks(root=document){root.querySelectorAll('[data-mark]').forEach(el=>{if(!el.firstChild)el.innerHTML=markSVG()})}

window.AX={shade,dither,paint,hash,scan,marks,draw,redraw:()=>items.forEach(cv=>draw(cv,T)),SCN};
})();
