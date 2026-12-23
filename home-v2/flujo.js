// Axelior · de fuentes a resultados. Requiere mark.js, core.js y engine.js.
// Uso: FLUJO.mount(elemento, 'gotas' | 'trama'). El ancho del elemento decide el formato.
(function(){
const INK='#111015',V='#B371FF',V2='#7F35E6';

// ---------- contenido (editar aquí) ----------
const SRC=[
 {id:'gcp',n:'Google Cloud',m:'GCP',d:'48 servicios'},
 {id:'azure',n:'Azure DevOps',m:'Azure',d:'312 work items'},
 {id:'aws',n:'AWS',m:'AWS',d:'126 recursos'},
 {id:'pg',n:'PostgreSQL',m:'Postgres',d:'84 tablas'},
];
const OUT=[ // s: índice de la fuente que origina el resultado · ic: escena del sistema de iconos
 {n:'Tareas de dev',t:'12 historias listas',l:'12 historias listas para tomar en el sprint',s:1,ic:'ingenieria'},
 {n:'FinOps',t:'6 máquinas sin uso',l:'6 máquinas encendidas que nadie usa',s:0,ic:'buscar'},
 {n:'Arquetipos',t:'Plantilla de API',l:'Plantilla de API lista para el próximo servicio',s:3,ic:'arquitectura'},
 {n:'Cloud',t:'3 sin réplica',l:'3 servicios críticos corren sin réplica',s:2,ic:'red'},
 {n:'DevSecOps',t:'2 secretos por rotar',l:'2 secretos expuestos en un pipeline',s:1,ic:'devsecops'},
 {n:'Datos',t:'1 índice faltante',l:'Falta un índice en la tabla de pedidos',s:3,ic:'datos'},
];

// ---------- utilidades ----------
const img=i=>`<img src="logos/${SRC[i].id}.svg" alt="" width="28" height="28">`;
const srcHTML=sub=>`<ul class="src">${SRC.map((s,i)=>`<li>${img(i)}<span><b class="lg">${s.n}</b><b class="sm">${s.m}</b>${sub?`<small>${s.d}</small>`:''}</span></li>`).join('')}</ul>`;
const box=(e,root)=>{const a=e.getBoundingClientRect(),b=root.getBoundingClientRect();return{x:a.left-b.left,y:a.top-b.top,w:a.width,h:a.height}};
const mid=b=>({x:b.x+b.w/2,y:b.y+b.h/2});
const mixHex=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(lerp(parseInt(a.substr(i,2),16),parseInt(b.substr(i,2),16),t)).toString(16).padStart(2,'0')).join('');
const curve=(a,b,vert)=>{const c1=vert?{x:a.x,y:(a.y+b.y)/2}:{x:(a.x+b.x)/2,y:a.y},c2=vert?{x:b.x,y:(a.y+b.y)/2}:{x:(a.x+b.x)/2,y:b.y};
 return{d:`M${a.x} ${a.y}C${c1.x} ${c1.y} ${c2.x} ${c2.y} ${b.x} ${b.y}`,at:u=>{const v=1-u,f=k=>v*v*v*a[k]+3*v*v*u*c1[k]+3*v*u*u*c2[k]+u*u*u*b[k];return{x:f('x'),y:f('y')}}}};
// un par se funde y se vuelve a dividir (misma física que "Latido")
const fuse=u=>u<0?1:u<.18?1-eIn(cl(u,0,.18)):spring(u-.18,.45,.5);
const ringOf=(k4,rot=0)=>{const S={d:[],n:[],h:[]};k4.forEach((k,p)=>{S.n.push([2*p,2*p+1,.6*(1-sm(cl(k,.7,1)))]);S.d.push(...pairDots(p,SEP0*k,lerp(RF*SQ2,RF,sm(Math.min(1,k))),100,rot))});return S};

// ========== Gotas ==========
// Ruta muestreada por longitud: la gota avanza parejo aunque la curva cambie.
const route=d=>{const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',d);const L=p.getTotalLength(),N=64,q=[];for(let i=0;i<=N;i++){const a=p.getPointAtLength(L*i/N);q.push({x:a.x,y:a.y})}
 return{d,at:u=>{const f=Math.min(1,Math.max(0,u))*N,i=Math.min(N-1,Math.floor(f));return{x:lerp(q[i].x,q[i+1].x,f-i),y:lerp(q[i].y,q[i+1].y,f-i)}}}};
function gotas(el){
 el.innerHTML=srcHTML(1)+`<div class="hub"></div><ul class="tiles">${OUT.map(o=>`<li><i></i><b>${o.n}</b><span>${o.t}</span>${img(o.s)}</li>`).join('')}</ul><svg class="ov" aria-hidden="true"><g class="ln"></g><g class="mk"></g></svg>`;
 const ln=el.querySelector('.ln'),mk=el.querySelector('.mk'),tiles=[...el.querySelectorAll('.tiles li')],src=[...el.querySelectorAll('.src li')];
 const PER=1.45,T0=.4,FULL=T0+5*PER+1.9,OFF=FULL+2.2,DUR=OFF+1;let G; // FULL: seis dominios encendidos · OFF: se vacían
 const measure=()=>{const m=el.classList.contains('m'),h=box(el.querySelector('.hub'),el),c=mid(h),k=h.w/400,hub=FINAL.map(d=>({x:c.x+(d.x-C)*k,y:c.y+(d.y-C)*k})),near=p=>hub.reduce((b,q,i)=>dist(q,p)<dist(hub[b],p)?i:b,0);
  const inn=src.map(e=>{const b=box(e,el),p=m?{x:b.x+b.w/2,y:b.y+b.h}:{x:b.x+b.w,y:b.y+b.h/2},i=near(p);return{i,c:route(curve(p,hub[i],m).d)}});
  const B=tiles.map(e=>box(e,el)),gx=(B[0].x+B[0].w+B[1].x)/2,top=B[0].y;
  const out=B.map((b,j)=>{const y=b.y+b.h/2;if(!m){const p={x:b.x,y},i=near(p);return{i,c:route(curve(hub[i],p,false).d)}}
   // móvil: baja por el canal central y entra por el costado de la ficha
   const L=j%2===0,i=near({x:c.x+(L?-1:1),y:c.y+999}),a=hub[i],x=L?b.x+b.w:b.x;return{i,c:route(`M${a.x} ${a.y}C${a.x} ${a.y+30} ${gx} ${top-34} ${gx} ${top-4}L${gx} ${y-10}Q${gx} ${y} ${x} ${y}`)}});
  G={k,c,inn,out};ln.innerHTML=inn.concat(out).map(x=>`<path d="${x.c.d}"/>`).join('')};
 // gota con estela: se estira con la velocidad
 const drop=(c,f,u,r)=>{const M=16;let s='',h;for(let i=0;i<=M;i++){const v=i/M;h=c.at(f(u-.05*(1-v)));s+=`<circle cx="${h.x.toFixed(1)}" cy="${h.y.toFixed(1)}" r="${(r*(.3+.7*v)).toFixed(2)}"/>`}return{h,s}};
 const draw=T=>{const t=T%DUR,k4=[1,1,1,1],press=[0,0,0,0],hit=(p,u)=>{if(u>=0&&u<1.3)k4[p]=fuse(u)},fi=u=>eIO(cl(u,.05,.8)),fo=u=>eIO(cl(u,1.05,1.75));
  OUT.forEach((o,i)=>{const u=t-T0-i*PER;hit(FINAL[G.inn[o.s].i].pair,u-.76);hit(FINAL[G.out[i].i].pair,u-.98);press[o.s]=Math.max(press[o.s],bump(cl(u,-.18,.3)))});
  [0,1,2,3].forEach(p=>hit(p,t-FULL-.15-p*.09)); // remate: el isotipo late completo
  const S=ringOf(k4),toHub=p=>({x:C+(p.x-G.c.x)/G.k,y:C+(p.y-G.c.y)/G.k});let nk='',dr='';
  OUT.forEach((o,i)=>{const u=t-T0-i*PER,I=G.inn[o.s],Q=G.out[i],R=el.classList.contains('m')?6:7.5;
   if(u>.02&&u<.84){const r=R*sm(cl(u,.02,.2))*(1-eIn(cl(u,.72,.84))),w=fi(u);if(r>.3){const g=drop(I.c,fi,u,r);dr+=`<g fill="${INK}">${g.s}</g>`;if(w>.8)nk+=neck(S.d[I.i],{...toHub(g.h),r:r/G.k},.6*sm(cl(w,.78,.97)))}}
   if(u>1.04&&u<1.86){const r=R*sm(cl(u,1.04,1.2))*(1-eIn(cl(u,1.74,1.86))),w=fo(u),col=mixHex(INK,V2,cl(w,.1,.45));if(r>.3){const g=drop(Q.c,fo,u,r);dr+=`<g fill="${col}">${g.s}</g>`;if(w<.2)nk+=neck(S.d[Q.i],{...toHub(g.h),r:r/G.k},.6*(1-sm(cl(w,.03,.2))))}}
   const st=tiles[i].style,off=eIO(cl(t,OFF+i*.07,OFF+.5+i*.07)),on=(1-(1-cl(u,1.72,2.35))**3)*(1-off);
   st.setProperty('--on',on.toFixed(3));st.setProperty('--tx',(sm(cl(u,1.85,2.25))*(1-off)).toFixed(3));st.setProperty('--lg',Math.max(0,spring(u-1.95,.42,.62)*(1-off)).toFixed(3))});
  src.forEach((e,i)=>{e.style.transform=`scale(${(1-.035*press[i]).toFixed(4)})`});
  mk.innerHTML=`${dr}<g fill="${INK}" transform="translate(${G.c.x-200*G.k} ${G.c.y-200*G.k}) scale(${G.k})">${nk}${dots(S.d)}${S.n.map(([a,b,v])=>neck(S.d[a],S.d[b],v)).join('')}</g>`};
 return{measure,draw,key:FULL+1.8}}

// ========== Trama ==========
// Cada icono se arma con los píxeles que salen del isotipo. from/to: tramo de la escena en que el icono se lee bien.
const SPAN={ingenieria:[0,9],buscar:[0,9],arquitectura:[.5,.8],red:[.05,9],devsecops:[.12,9],datos:[.55,.84]};
function trama(el){
 el.innerHTML=`<canvas class="px" aria-hidden="true"></canvas>`+srcHTML(0)+`<div class="hub"><canvas width="480" height="480" aria-hidden="true"></canvas></div><div class="foco"><canvas width="432" height="432" aria-hidden="true"></canvas><div class="fx"><b></b><p></p></div><ul>${OUT.map(o=>`<li>${o.n}</li>`).join('')}</ul></div>`;
 const px=el.querySelector('.px'),hc=el.querySelector('.hub canvas'),ic=el.querySelector('.foco canvas'),fx=el.querySelector('.fx'),li=[...el.querySelectorAll('.foco li')],lg=[...el.querySelectorAll('.src li')];
 const PER=2.8,LEAD=.85,LAND=1.2,N=72,Z=OUT.length;let G,last=-1,act=-1,tick=-1,cells=[],wasStill=false;
 const bits=(sc,n)=>AX.dither(AX.shade(sc,n),n,'atkinson'),scene=(o,s)=>{const[a,b]=SPAN[o.ic],sc=AX.SCN[o.ic];return sc.f(Math.min(b,a+s/sc.dur)%1)};
 const measure=()=>{const dpr=Math.min(2,devicePixelRatio||1);px.width=el.clientWidth*dpr;px.height=el.clientHeight*dpr;
  const m=el.classList.contains('m'),h=box(el.querySelector('.hub'),el),c=mid(h);
  G={dpr,m,c,R:h.w*.35,I:box(ic,el),S:lg.map(e=>{const b=box(e.querySelector('img'),el),q=box(e,el);return m?{x:b.x+b.w/2,y:q.y+q.h+4}:{x:b.x+b.w,y:b.y+b.h/2}})};last=act=tick=-1;wasStill=false};
 // celdas de 2×2 del icono ya formado: son el destino de cada píxel
 const target=o=>{const b=bits(scene(o,0),N),r=[];for(let y=0;y<N;y+=2)for(let x=0;x<N;x+=2){let q=0;for(const[i,j]of[[0,0],[1,0],[0,1],[1,1]])if(b[(y+j)*N+x+i])q|=1<<(j*2+i);if(q)r.push({x,y,q,h:AX.hash(x,y),a:AX.hash(y+7,x+3)})}return r};
 const draw=T=>{const q=Math.floor(T*30);if(q===tick)return;tick=q;const A=T+LEAD,n=Math.floor(T/PER)%Z,u=T%PER,o=OUT[n]; // n: resultado visible
  const na=Math.floor(A/PER)%Z,ua=A%PER,s=OUT[na].s;                                                                 // na: fuente que ya envía el siguiente
  if(n!==last){last=n;fx.firstChild.textContent=o.n;fx.lastChild.textContent=o.l;li.forEach((e,i)=>e.classList.toggle('on',i===n));cells=target(o)}
  if(na!==act){act=na;lg.forEach((e,i)=>e.classList.toggle('on',i===s))}
  const out=cl(u,PER-.38,PER-.05),ti=sm(cl(u,.75,1.1));fx.style.opacity=(ti*(1-sm(out))).toFixed(3);fx.style.transform=`translateY(${((1-ti)*10).toFixed(1)}px)`;
  // isotipo: absorbe en cascada y al dividirse lanza los píxeles; quieto el resto del tiempo
  const f=u+.12,busy=f<1.6;if(busy||!wasStill){const R=ringOf([0,1,2,3].map(p=>{const v=f-p*.07;return v<1.3?fuse(v):1}));
   AX.paint(hc,bits({d:R.d.map(d=>({x:d.x*.25,y:d.y*.25,r:d.r*.25,tone:1})),n:R.n},96),96,V2);wasStill=!busy}
  const live=u>=LAND,ctx=ic.getContext('2d');
  if(live){const b=bits(scene(o,u-LAND),N);if(out>0)for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(AX.hash(x>>1,y>>1)<out)b[y*N+x]=0;AX.paint(ic,b,N,V2)}else ctx.clearRect(0,0,432,432);
  const c=px.getContext('2d');c.setTransform(G.dpr,0,0,G.dpr,0,0);c.clearRect(0,0,el.clientWidth,el.clientHeight);
  // entrada: ráfaga de la fuente activa hacia el isotipo
  const cell=G.m?5:6;for(let i=0;i<64;i++){const h=AX.hash(i,11),j=AX.hash(i,5)-.5,w=cl(ua,h*.5,h*.5+.55);if(w<=0||w>=1)continue;const a=G.S[s],e=w*w*(3-2*w)*.6+w*w*.4,d=dist(a,G.c),b={x:lerp(G.c.x,a.x,G.R/d),y:lerp(G.c.y,a.y,G.R/d)},L=dist(a,b)||1,sp=j*(G.m?40:64)*Math.sin(Math.PI*w);
   c.fillStyle=AX.hash(i,17)>.45?V2:V;c.fillRect(Math.round((lerp(a.x,b.x,e)-(b.y-a.y)/L*sp)/cell)*cell,Math.round((lerp(a.y,b.y,e)+(b.x-a.x)/L*sp)/cell)*cell,cell-1,cell-1)}
  // salida: cada píxel vuela desde el borde del isotipo hasta su lugar en el icono
  if(u>.18&&!live){const s1=G.I.w/N,B=G.I;c.fillStyle=V2;for(const p of cells){const w=cl(u,.18+p.h*.42,.72+p.h*.42);if(w<=0)continue;const tx=B.x+p.x*s1,ty=B.y+p.y*s1;
    if(w>=1){for(let k=0;k<4;k++)if(p.q>>k&1)c.fillRect(tx+(k&1)*s1,ty+(k>>1)*s1,s1+.3,s1+.3);continue}
    const an=(p.a-.5)*2.2+(G.m?Math.PI/2:0),x0=G.c.x+Math.cos(an)*G.R,y0=G.c.y+Math.sin(an)*G.R,e=eIO(w),g=s1*2,cur=Math.sin(Math.PI*w)*(p.h-.5)*(G.m?30:56);
    if(w<.12&&p.a>.5)continue;const X=lerp(x0,tx,e)+(G.m?cur:0),Y=lerp(y0,ty,e)+(G.m?0:cur);c.fillRect(Math.round(X/g)*g,Math.round(Y/g)*g,g-.6,g-.6)}}};
 return{measure,draw,key:1.9}}

// ---------- montaje y reloj ----------
const KIND={gotas,trama},items=[];let rate=1,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,last=performance.now();
const io=new IntersectionObserver(es=>es.forEach(e=>{e.target._f.vis=e.isIntersecting}),{rootMargin:'60px'});
const ro=new ResizeObserver(es=>es.forEach(e=>fit(e.target._f)));
function fit(f){if(!f.el.clientWidth)return;f.el.classList.toggle('m',f.el.clientWidth<740);f.a.measure();f.ok=true;f.a.draw(f.t)}
function mount(el,kind){el.classList.add('flujo',kind);el.setAttribute('role','img');el.setAttribute('aria-label','Google Cloud, Azure DevOps, AWS y PostgreSQL llegan al isotipo de Axelior, que devuelve tareas de dev, arquetipos, DevSecOps, FinOps, cloud y datos');
 const f={el,a:KIND[kind](el)};f.t=paused?f.a.key:0;el._f=f;items.push(f);fit(f);ro.observe(el);io.observe(el);return f}
function loop(now){const dt=Math.max(0,Math.min(.05,(now-last)/1000));last=now;if(!paused)items.forEach(f=>{if(f.vis&&f.ok){f.t+=dt*rate;f.a.draw(f.t)}});requestAnimationFrame(loop)}
requestAnimationFrame(loop);document.fonts?.ready.then(()=>items.forEach(fit));
window.FLUJO={mount,items,get paused(){return paused},set paused(v){paused=v},get rate(){return rate},set rate(v){rate=v},seek:t=>items.forEach(f=>{f.t=t;if(f.ok)f.a.draw(t)})};
})();
