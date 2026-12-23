// Axelior · chat flotante "Pregúntale a Axel"
// Responde solo con el contenido de Axelior (KB). Usa la capacidad `sample` del artefacto.
(function(){
const KB=`Axelior AI es un centro de excelencia tecnológico con cuatro dominios: Producto, Arquitectura, Ingeniería y DevSecOps.
Lema: "Orquesta tu estrategia de tecnología desde un solo producto".
Cómo trabaja: su proceso parte de entender al cliente, sus necesidades y sus indicadores más importantes, para habilitar en el producto las capacidades necesarias para escalar la estrategia cada año. Es un ciclo anual: entender → habilitar → escalar, y volver a empezar con mejores datos.
Antes de Axelior: iniciativas sueltas y deuda técnica que crece; la tecnología avanza por proyectos aislados sin conexión con lo que mide el negocio. Con Axelior: una estrategia que escala cada año; cada capacidad responde a un indicador y deja una base más sólida.
Integra especialistas que acompañan al cliente en la ejecución de la estrategia. Se anticipa a cualquier deuda técnica.
Dominios:
- Producto: descubrimiento, roadmap por resultados y analítica de producto; conecta cada entrega con un indicador del negocio.
- Arquitectura: arquitectura empresarial y de soluciones, modernización y gobierno técnico; decidir con claridad y anticiparse a la deuda técnica.
- Ingeniería: equipos especialistas que construyen y evolucionan plataformas con calidad, integrados al equipo del cliente; desarrollo web y móvil, datos e integración, calidad continua.
- DevSecOps: del commit a producción de forma segura, automatizada y observable; CI/CD, seguridad desde el diseño, nube y observabilidad.
A quién sirve: líderes de negocio (conectar la inversión en tecnología con los indicadores que reportan) y líderes de tecnología (sumar especialistas en cuatro dominios sin perder el control de su arquitectura).
Capacidades que habilita (dominio · capacidad · indicador que mueve · tipo):
Producto · Descubrimiento de producto · Adopción y retención · Diagnóstico
Producto · Roadmap por resultados · Tiempo a mercado · Taller
Arquitectura · Arquitectura empresarial · Costo de operación · Diagnóstico
Arquitectura · Plan de modernización · Deuda técnica · Implementación
Ingeniería · Equipo dedicado · Velocidad de entrega · Implementación
Ingeniería · Datos e integración · Calidad del dato · Implementación
DevSecOps · CI/CD y automatización · Frecuencia de despliegue · Implementación
DevSecOps · Seguridad desde el diseño · Riesgo y cumplimiento · Diagnóstico
Axel: la IA de Axelior. Centraliza las capacidades tecnológicas de la empresa y ayuda a anticiparse a la deuda técnica. Se puede solicitar una demo.
Primer paso: agendar una conversación; Axelior parte de los indicadores del cliente y en la primera sesión muestra qué capacidades habilitar primero.
Sitio: axelior.ai.
NO hay información publicada sobre: precios, nombres de clientes, casos con cifras, ubicación de oficinas, tamaño del equipo, plazos exactos ni correo o teléfono de contacto.`;

const SYS=`Eres Axel, el asistente del sitio web de Axelior AI. Respondes en español, con tono cercano y claro, en 2 a 5 frases cortas. Texto plano: sin markdown, sin asteriscos, sin títulos; si enumeras, usa guiones al inicio de línea.
Usa SOLO la información de la BASE. Si te preguntan algo que no está en la BASE (precios, clientes, cifras, plazos, datos de contacto, temas ajenos a Axelior), dilo con honestidad y sugiere agendar una conversación con el equipo. Nunca inventes datos, clientes, cifras ni promesas.
Si la pregunta es sobre un problema del usuario, relaciónalo con el dominio y la capacidad de la BASE que mejor encaje.

BASE:
${KB}`;

const SUG=['¿Qué hace Axelior?','¿Cómo es su proceso?','¿Qué incluye DevSecOps?','Tenemos mucha deuda técnica, ¿por dónde empezar?'];

// ---------- UI ----------
const css=`
.ax-fab{position:fixed;right:20px;bottom:20px;z-index:90;display:flex;align-items:center;gap:10px;min-height:52px;padding:0 18px 0 8px;border:0;border-radius:999px;background:#111015;color:#fff;font:500 15px Geist,system-ui,sans-serif;cursor:pointer;box-shadow:0 12px 30px -10px rgba(36,18,61,.55);transition:transform .2s}
.ax-fab:hover{transform:translateY(-2px)}
.ax-fab canvas{width:38px;height:38px;border-radius:50%;background:#B371FF}
.ax-fab[aria-expanded=true]{display:none}
.ax-fab{transition:transform .2s,padding .25s,gap .25s}.ax-fab span{max-width:200px;overflow:hidden;white-space:nowrap;transition:max-width .25s,opacity .2s}
.ax-fab.mini{padding:0 7px;gap:0}.ax-fab.mini span{max-width:0;opacity:0}
.ax-pan{position:fixed;right:20px;bottom:20px;z-index:91;width:min(400px,calc(100vw - 24px));height:min(620px,calc(100dvh - 110px));display:none;flex-direction:column;background:#fff;color:#111015;border-radius:24px;overflow:hidden;box-shadow:0 30px 80px -20px rgba(36,18,61,.45),0 0 0 1px rgba(17,16,21,.06);font:15px/1.5 Geist,system-ui,sans-serif}
.ax-pan.on{display:flex;animation:axin .25s ease both}@keyframes axin{from{opacity:0;transform:translateY(12px)}}
.ax-hd{display:flex;align-items:center;gap:12px;padding:14px 14px 14px 16px;background:#B371FF}
.ax-hd canvas{width:40px;height:40px;border-radius:50%;background:#111015}
.ax-hd b{display:block;font-weight:600;font-size:16px}.ax-hd small{display:block;font-size:13px;color:#2A1A3D}
.ax-x{margin-left:auto;width:40px;height:40px;border-radius:50%;border:0;background:rgba(17,16,21,.1);cursor:pointer;display:grid;place-items:center}
.ax-x:hover{background:rgba(17,16,21,.18)}
.ax-log{flex:1;overflow-y:auto;padding:18px 16px;display:flex;flex-direction:column;gap:10px;background:#F6F5F8}
.ax-m{max-width:86%;padding:10px 14px;border-radius:18px;white-space:pre-wrap;overflow-wrap:anywhere}
.ax-m.a{align-self:flex-start;background:#fff;border:1px solid #E6E2EC;border-bottom-left-radius:6px}
.ax-m.u{align-self:flex-end;background:#111015;color:#fff;border-bottom-right-radius:6px}
.ax-m.e{align-self:center;background:#F3EBFF;color:#3B2160;font-size:14px;text-align:center}
.ax-m.w{color:#7A7386}
.ax-sug{display:flex;flex-wrap:wrap;gap:6px;margin-top:4px}
.ax-sug button{border:1px solid #D8CFE6;background:#fff;color:#111015;border-radius:999px;min-height:36px;padding:0 12px;font:14px Geist,system-ui;cursor:pointer;text-align:left}
.ax-sug button:hover{border-color:#7F35E6;color:#5A24B8}
.ax-f{display:flex;gap:8px;padding:12px;border-top:1px solid #EEE9F4;background:#fff}
.ax-f textarea{flex:1;resize:none;border:1px solid #DDD5E8;border-radius:16px;padding:11px 14px;font:16px/1.35 Geist,system-ui;max-height:120px;min-height:46px;color:#111015}
.ax-f textarea:focus{outline:0;border-color:#7F35E6}
.ax-send{width:46px;height:46px;flex:none;border-radius:50%;border:0;background:#B371FF;color:#111015;cursor:pointer;display:grid;place-items:center}
.ax-send:disabled{opacity:.45;cursor:default}
.ax-note{font-size:12px;color:#7A7386;padding:0 16px 10px;background:#fff}
@media(max-width:520px){.ax-pan{right:0;bottom:0;width:100vw;height:100dvh;border-radius:0}.ax-fab{right:14px;bottom:14px}}
@media (prefers-reduced-motion:reduce){.ax-pan.on{animation:none}.ax-fab{transition:none}}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

const wrap=document.createElement('div');
wrap.innerHTML=`<button class="ax-fab" id="axFab" aria-expanded="false" aria-controls="axPan"><canvas data-ax="latido" data-g="40" data-ink="#111015" aria-hidden="true"></canvas><span>Pregúntale a Axel</span></button>
<section class="ax-pan" id="axPan" role="dialog" aria-label="Chat con Axel">
 <div class="ax-hd"><canvas data-ax="axel" data-g="40" data-ink="#B371FF" aria-hidden="true"></canvas><div><b>Axel</b><small>Asistente de Axelior</small></div>
  <button class="ax-x" id="axX" aria-label="Cerrar chat"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#111015" stroke-width="1.8" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13"/></svg></button></div>
 <div class="ax-log" id="axLog" aria-live="polite"></div>
 <form class="ax-f" id="axF"><label class="sr" for="axIn" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">Escribe tu pregunta</label>
  <textarea id="axIn" rows="1" placeholder="Escribe tu pregunta…" maxlength="600"></textarea>
  <button class="ax-send" id="axSend" type="submit" aria-label="Enviar"><svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 9h11M9.5 4.5L14 9l-4.5 4.5"/></svg></button></form>
 <div class="ax-note">Responde con la información publicada de Axelior. Puede equivocarse.</div>
</section>`;
document.body.appendChild(wrap);
const $=id=>document.getElementById(id),fab=$('axFab'),pan=$('axPan'),log=$('axLog'),f=$('axF'),inp=$('axIn'),send=$('axSend');
window.AX?.scan(wrap);

const hist=[];let busy=false,ctrl=null,samp,sampTried=false;
const add=(cls,text)=>{const d=document.createElement('div');d.className='ax-m '+cls;d.textContent=text;log.appendChild(d);log.scrollTop=log.scrollHeight;return d};
function greet(){add('a','Hola, soy Axel. Te cuento qué hace Axelior, cómo trabajamos y qué capacidades podemos habilitar en tu producto. ¿Qué te gustaría saber?');
 const s=document.createElement('div');s.className='ax-sug';s.innerHTML=SUG.map(q=>`<button type="button">${q}</button>`).join('');log.appendChild(s);
 s.onclick=e=>{const b=e.target.closest('button');if(b){s.remove();ask(b.textContent)}}}
greet();

const open=()=>{pan.classList.add('on');fab.setAttribute('aria-expanded','true');setTimeout(()=>inp.focus(),50)};
const close=()=>{pan.classList.remove('on');fab.setAttribute('aria-expanded','false');fab.focus()};
fab.onclick=open;fab.setAttribute('aria-label','Pregúntale a Axel');
const mini=()=>fab.classList.toggle('mini',scrollY>400);addEventListener('scroll',mini,{passive:true});mini();$('axX').onclick=close;
pan.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
// los CTA "Hablemos" siguen yendo a contacto; el chat es un canal aparte
inp.addEventListener('input',()=>{inp.style.height='auto';inp.style.height=Math.min(120,inp.scrollHeight)+'px'});
inp.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();f.requestSubmit()}});
f.onsubmit=e=>{e.preventDefault();const q=inp.value.trim();if(q&&!busy){inp.value='';inp.style.height='auto';ask(q)}};

async function getSample(){if(!sampTried){sampTried=true;try{samp=await Promise.race([window.claude?.use?.('sample'),new Promise(r=>setTimeout(()=>r(null),15000))])}catch(_){samp=null}}return samp}

async function ask(q){busy=true;send.disabled=true;add('u',q);hist.push({role:'user',content:q});
 const out=add('a w','Pensando…');
 const s=await getSample();
 if(!s){out.className='ax-m e';out.textContent='El asistente no está disponible en esta vista. Puedes escribirnos desde la sección de contacto.';hist.pop();busy=false;send.disabled=false;return}
 const msgs=hist.slice(-12).map((m,i,a)=>i===0&&m.role==='user'?{role:'user',content:SYS+'\n\nPREGUNTA DEL VISITANTE:\n'+m.content}:m);
 if(msgs[0].role!=='user')msgs.shift();
 if(msgs.length>1&&!msgs[0].content.startsWith('Eres Axel'))msgs[0]={role:'user',content:SYS+'\n\nPREGUNTA DEL VISITANTE:\n'+msgs[0].content};
 ctrl=new AbortController();
 try{const r=await s(msgs,{cache:false,modelTier:'quick',signal:ctrl.signal,onText:({text})=>{if(text){out.className='ax-m a';out.textContent=text;log.scrollTop=log.scrollHeight}}});
  const t=(r?.text||out.textContent||'').trim();out.className='ax-m a';out.textContent=t;hist.push({role:'assistant',content:t})}
 catch(err){hist.pop();out.className='ax-m e';out.textContent=err?.code==='rate_limited'?'Hay muchas consultas en este momento. Intenta de nuevo en un minuto.':err?.code==='not_granted'?'El asistente no tiene permiso para responder en esta vista.':'No pude responder ahora. Intenta de nuevo o escríbenos desde contacto.'}
 busy=false;send.disabled=false;inp.focus()}
})();
