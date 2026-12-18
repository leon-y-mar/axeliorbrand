// Axelior mark · geometría compartida (exploración estática + motion)
const C=200,TAU=Math.PI*2;
const P=(x,y)=>({x,y}),dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),ang=(a,b)=>Math.atan2(a.y-b.y,a.x-b.x),vec=(c,a,r)=>P(c.x+r*Math.cos(a),c.y+r*Math.sin(a));
const lerp=(a,b,t)=>a+(b-a)*t,cl=(x,a,b)=>Math.min(1,Math.max(0,(x-a)/(b-a)));
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,easeOut=t=>1-Math.pow(1-t,3),bump=t=>Math.sin(Math.PI*Math.min(1,Math.max(0,t)));
// Puente metaball entre dos círculos (algoritmo de Varun Vachhar, "Metaballs", 2016)
function meta(a,b,v=.5,hs=2.4,reach=2.5){const r1=a.r,r2=b.r,d=dist(a,b);
 if(r1<=0||r2<=0||d>r1+r2*reach||d<=Math.abs(r1-r2))return'';let u1=0,u2=0;
 if(d<r1+r2){u1=Math.acos((r1*r1+d*d-r2*r2)/(2*r1*d));u2=Math.acos((r2*r2+d*d-r1*r1)/(2*r2*d));}
 const ab=ang(b,a),ms=Math.acos((r1-r2)/d);
 const a1=ab+u1+(ms-u1)*v,a2=ab-u1-(ms-u1)*v,a3=ab+Math.PI-u2-(Math.PI-u2-ms)*v,a4=ab-Math.PI+u2+(Math.PI-u2-ms)*v;
 const p1=vec(a,a1,r1),p2=vec(a,a2,r1),p3=vec(b,a3,r2),p4=vec(b,a4,r2);
 const d2=Math.min(v*hs,dist(p1,p3)/(r1+r2))*Math.min(1,d*2/(r1+r2)),h1=vec(p1,a1-Math.PI/2,r1*d2),h2=vec(p2,a2+Math.PI/2,r1*d2),h3=vec(p3,a3+Math.PI/2,r2*d2),h4=vec(p4,a4-Math.PI/2,r2*d2);
 const f=p=>`${p.x.toFixed(2)},${p.y.toFixed(2)}`;
 return `<path d="M${f(p1)}C${f(h1)} ${f(h3)} ${f(p3)}A${r2} ${r2} 0 ${d>r1?1:0} 0 ${f(p4)}C${f(h4)} ${f(h2)} ${f(p2)}Z"/>`;}
// 4 pares sobre el arco. dR: desfase radial (órbita), k: asimetría de tamaño
function pairs({n=4,R=100,r=32,ov=0,rot=45,dR=0,k=1}={}){const out=[];const sep=2*r*(1-ov),d=2*Math.asin(Math.min(1,sep/2/R));
 for(let i=0;i<n;i++){const b=(rot+i*360/n-90)*Math.PI/180;
  [-.5,.5].forEach((s,j)=>{const rr=R+(j?dR:-dR),a=b+s*d;out.push({x:C+rr*Math.cos(a),y:C+rr*Math.sin(a),r:j?r*(2-k):r*k,pair:i,j});});}
 return out;}
const circ=(d,extra='')=>d.r>0?`<circle cx="${d.x.toFixed(2)}" cy="${d.y.toFixed(2)}" r="${d.r.toFixed(2)}" ${extra}/>`:'';
const svg=body=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="400" height="400"><g fill="#fff">${body}</g></svg>`;
const dots=ds=>ds.map(d=>circ(d)).join('');
const within=(ds,v)=>ds.filter(d=>!d.j).map(d=>meta(d,ds.find(e=>e.pair===d.pair&&e.j),v)).join('');
const between=(ds,v,reach)=>{const n=ds.length/2;return ds.filter(d=>d.j).map(d=>meta(d,ds.find(e=>e.pair===(d.pair+1)%n&&!e.j),v,2.4,reach)).join('')};
const mixD=(a,b,t)=>({...a,...b,x:lerp(a.x,b.x,t),y:lerp(a.y,b.y,t),r:lerp(a.r,b.r,t)});
