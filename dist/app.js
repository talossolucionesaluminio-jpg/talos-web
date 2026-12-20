const $=s=>document.querySelector(s), form=$('form');
function toggle(open){$('#links').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open)}
$('#menu').onclick=()=>toggle(!$('#links').classList.contains('open'));
$('header').addEventListener('click',e=>{if(e.target.closest('a'))toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
const casas=['Oliva','Boreal','Nagi','Prisma','Ferro','Raíz','Línea','Áurea'];
const estilos=['Mediterráneo','Nórdico','Japandi','Contemporáneo','Industrial','Rústico','Minimalista','Clásico'];
const productos=['Ventanas','Puertas de entrada','Grandes correderas','Cerramientos de terrazas','Mamparas de baño','Mosquiteras','Protección solar','Puertas interiores','Cerramientos especiales'];
const textos=['La sombra del olivo dibuja otra ventana sobre la cal.','Hasta el último minuto de luz cuenta entre los abedules.','Madera, sombra y un patio que cabe en la mirada.','El hormigón enmarca el paisaje. El vidrio deja que entre.','Una retícula de metal ordena el espacio entre muros de ladrillo.','La piedra conserva la memoria de la casa. Los huecos cambian su manera de vivirla.','Una línea entre el blanco y el horizonte.','Proporción y simetría, desde la fachada hasta la última hoja.'];
const tips=['Antes de elegir la apertura, piensa en el grifo y en lo que dejas sobre la encimera.','¿Qué quieres ver desde dentro cuando alguien llama?','Decide primero qué parte del paso quieres dejar libre al abrir.','Piensa en cómo ventilarás la terraza durante los meses de calor.','Deja sitio para entrar, abrir el grifo y limpiar las dos caras del vidrio.','¿Abres esta ventana para ventilar o también para tender? Ese gesto ayuda a elegir el tipo de malla y apertura.','Las lamas de una mallorquina cambian la luz que recibe la habitación. ¿A qué hora te molesta más el sol?','Separar la cocina sin perder de vista la mesa. ¿Qué ancho de paso necesitas?','Cuando el techo manda, el primer dibujo empieza por la pendiente.'];
const entries=casas.flatMap((c,s)=>productos.map((p,t)=>({s,t,id:'T'+(s+1)+(t+1),name:'Casa '+c+' · '+p,src:'ideas/'+s+'-'+t+'.webp'})));
const dlg=$("#view"); let choice=null;
let shared=[],saved=new Set(),mode=0,limit=9,list=[],active;
try{saved=new Set(JSON.parse(localStorage.talos||'[]').filter(id=>entries.some(x=>x.id===id)))}catch{}
const selected=()=>entries.filter(e=>saved.has(e.id));
function sync(){
$('#mine').textContent='♡ Mi selección ('+saved.size+')';
$('#quote').hidden=!saved.size;
$('#picked').innerHTML=saved.size?'<strong>Referencias que se incluirán</strong><p>'+selected().map(x=>x.id+' '+x.name).join('<br>')+'</p><a href="#inspiracion" id="edit">Editar selección ↗</a>':'';
if(saved.size)$('#edit').onclick=()=>switchTo(2);
document.querySelectorAll('[data-heart]').forEach(h=>{let yes=saved.has(h.dataset.heart);h.textContent=yes?'♥':'♡';h.setAttribute('aria-pressed',yes)});
if(active)$('#save').textContent=saved.has(active.id)?'♥ Quitar de mi selección':'♡ Guardar inspiración'
}
function heart(x){saved.has(x.id)?saved.delete(x.id):saved.add(x.id);try{localStorage.talos=JSON.stringify([...saved])}catch{}sync();if(mode===2&&!dlg.open)render()}
function render(){
const covers=choice===null&&mode!==2;
const labels=mode===0?estilos:productos;
list=covers?[]:entries.filter(x=>mode===2?saved.has(x.id):mode===0?x.s===choice:x.t===choice);
$("#grid").classList.toggle("covers",covers);
$("#back").hidden=covers||mode===2;$("#back").textContent=mode===0?"← Todos los estilos":"← Todos los productos";
$("#title").textContent=covers?"":mode===2?"Mi selección":mode===0?"Casa "+casas[choice]+" · "+estilos[choice]:productos[choice];
$("#desc").textContent=covers||mode===2?"":mode===0?textos[choice]:tips[choice];
if(covers){$("#count").textContent=mode===0?"8 estilos":"9 productos";$("#more").hidden=true;$("#grid").innerHTML=labels.map((label,i)=>{const x=mode===0?entries[i*9+[2,0,2,2,7,3,2,0][i]]:entries[[0,3,2,5,7,1,6,4,2][i]*9+i];return `<button class="cover" data-choice="${i}"><img loading="lazy" src="${x.src}" alt=""><span>${mode===0?"Casa "+casas[i]:"8 estilos"}<strong>${label}</strong></span></button>`}).join("");sync();return}
$('#count').textContent=list.length+' de 72 referencias';
$('#grid').innerHTML=list.slice(0,limit).map((x,i)=>'<article><button data-show="'+i+'"><img loading="lazy" src="'+x.src+'" alt="'+estilos[x.s]+'"><strong>'+x.name+'</strong><br>'+x.id+' · '+estilos[x.s]+'</button><button data-heart="'+x.id+'" aria-label="Favorito '+x.name+'"></button></article>').join('')||'<p>Guarda una idea pulsando el corazón en cualquier fotografía de producto.</p>';
$('#more').hidden=list.length<=limit;sync()
}
function switchTo(n){mode=n;choice=null;limit=9;document.querySelectorAll(".modes button").forEach((el,i)=>el.setAttribute("aria-pressed",i===n));render()}
document.querySelectorAll('.modes button').forEach((el,i)=>el.onclick=()=>switchTo(i));
$("#back").onclick=()=>{const old=choice;switchTo(mode);const el=$('[data-choice="'+old+'"]');el.focus({preventScroll:true});el.scrollIntoView({block:"center"})};
$('#more').onclick=()=>{limit+=9;render()};
function show(i){
active=list[(i+list.length)%list.length];$('#photo').src=active.src;$('#photo').alt=active.name;
$('#caption').textContent=active.name;$('#detail').textContent=active.id+' · '+estilos[active.s]+'. '+tips[active.t];
$('#pos').textContent=(list.indexOf(active)+1)+' / '+list.length;sync();if(!dlg.open)dlg.showModal()
}
$('#grid').onclick=e=>{let btn=e.target.closest('button');if(!btn)return;if(btn.dataset.choice!==undefined){choice=+btn.dataset.choice;render();$("#back").focus({preventScroll:true});$(".modes").scrollIntoView();return}if(btn.dataset.heart)heart(entries.find(x=>x.id===btn.dataset.heart));else show(+btn.dataset.show)};
$('#prev').onclick=()=>show(list.indexOf(active)-1);$('#next').onclick=()=>show(list.indexOf(active)+1);
dlg.onkeydown=e=>{if(e.key==='ArrowLeft')$('#prev').click();if(e.key==='ArrowRight')$('#next').click()};
$('#save').onclick=()=>heart(active);$('#close').onclick=()=>dlg.close();dlg.onclose=()=>{if(mode===2)render()};
$('#ask').onclick=()=>{if(!saved.has(active.id))heart(active);form.elements.tipo.value=productos[active.t];dlg.close()};
$('#quote').onclick=()=>{form.elements.tipo.value='Consulta sobre mi selección'};
switchTo(0);
form.onsubmit=e=>{e.preventDefault();const {pueblo,tipo,nota}=form.elements;
const body='Hola, me gustaría solicitar presupuesto.\nLocalidad: '+pueblo.value+'\nProyecto: '+tipo.value+'\n'+nota.value+'\nReferencias TALOS: '+selected().map(x=>x.id).join(", ")+(saved.size?"\n"+location.origin+location.pathname+"?ideas="+selected().map(x=>x.id).join("-")+"#inspiracion":"");
$('#aviso').textContent='Si no se abre tu correo, copia la consulta y envíala a talos.soluciones.aluminio@gmail.com.';
const copy=document.createElement('textarea');copy.value=body;copy.readOnly=true;copy.ariaLabel='Consulta para copiar';$('#aviso').append(copy);
location.href='mailto:talos.soluciones.aluminio@gmail.com?subject='+encodeURIComponent('Presupuesto · '+tipo.value)+'&body='+encodeURIComponent(body)};
const track=$('#track'),sound=$('#sound');
let audio,gain,filter,opening=false;
function slide(){
 const n=track.value/100;$('#hint').hidden=n>0;$('#pane').style.transform='translateX('+((1-n)*100)+'%)';$('#percent').textContent=track.value+' %';
 if(n>.12&&!opening&&audio?.state==='running'&&enabled)scheduleBirds?.(true);
 opening=n>.12;
 if(gain){gain.gain.setTargetAtTime(.13+6.17*Math.sqrt(n),audio.currentTime,.06);filter.frequency.setTargetAtTime(820+6500*Math.sqrt(n),audio.currentTime,.06)}
}
track.addEventListener('change',listen);
track.oninput=()=>{listen();cancelAnimationFrame(anim);slide()};
function garden(ctx){
 const bus=ctx.createGain(), limiter=ctx.createDynamicsCompressor();
 limiter.threshold.value=-9;limiter.knee.value=5;limiter.ratio.value=8;
 limiter.attack.value=.004;limiter.release.value=.18;
 bus.connect(filter).connect(gain).connect(limiter).connect(ctx.destination);
 const noise=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate),samples=noise.getChannelData(0);
 for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1;
 // Distant traffic under the birds, with slow, staggered swells.
 const road=ctx.createBufferSource(), low=ctx.createBiquadFilter(), high=ctx.createBiquadFilter(), level=ctx.createGain();
 road.buffer=noise;road.loop=true;low.frequency.value=1150;high.type='highpass';high.frequency.value=230;
 level.gain.value=.023;
 road.connect(high).connect(low).connect(level).connect(bus);
 for(const [hz,depth] of [[.093,.009],[.16,.006]]){
  const mod=ctx.createOscillator(),amount=ctx.createGain();
  mod.frequency.value=hz;amount.gain.value=depth;mod.connect(amount).connect(level.gain);mod.start()
 }
 road.start();
 function note(t,d,f,end,vol,pan,kind='bird'){
  const env=ctx.createGain(),p=ctx.createStereoPanner?.();
  if(p){p.pan.value=pan;env.connect(p).connect(bus)}else env.connect(bus);
  let o;
  if(kind==='leaf'){
   o=ctx.createBufferSource();o.buffer=noise;
   const band=ctx.createBiquadFilter();band.type='bandpass';band.frequency.value=f;band.Q.value=.85;
   o.connect(band).connect(env)
  }else{
   o=ctx.createOscillator();o.connect(env);
   const shape=Float32Array.from({length:96},(_,i)=>{
    const x=i/95;
    return f+(end-f)*x+(kind==='bell'?0:Math.sin(x*Math.PI)*f*.12+Math.sin(x*Math.PI*5)*f*.008)
   });
   o.frequency.setValueCurveAtTime(shape,t,d)
  }
  const attack=kind==='bell'?.006:Math.min(d*.24,.12);
  env.gain.setValueAtTime(0,t);env.gain.linearRampToValueAtTime(vol,t+attack);
  env.gain.setTargetAtTime(.00001,t+attack,(d-attack)/5);
  o.start(t);o.stop(t+d)
 }
 let lastCall=-10,next=0,previous=-1,leaves=1.5,bell=14;
 return (force=false)=>{
  if(ctx.state!=='running')return;
  const now=ctx.currentTime;
  if(now>=leaves){
   for(let i=0;i<8;i++)note(now+.05+i*.13,.18+Math.random()*.32,2400+Math.random()*2900,0,.001+Math.random()*.003,.6-i*.08,'leaf');
   leaves=now+6+Math.random()*12
  }
  if(now>=bell){
   for(const [hz,v] of [[523,.004],[785,.002],[1050,.003],[1430,.001]])note(now+.1,3.8,hz,hz,v,-.45,'bell');
   bell=now+40+Math.random()*48
  }
  if(now<next&&(!force||now-lastCall<.9))return;
  lastCall=now;
  const k=previous<0?0:(previous+1+Math.floor(Math.random()*3))%4;
  previous=k;
  const pan=Math.random()*1.4-.7, pitch=.89+Math.random()*.2;
  const songs=[
   [[0,.22,2140,3150],[.28,.13,2770,2090],[.48,.29,2560,1720]],
   [[0,.15,470,410],[.22,.47,516,437],[.82,.33,393,351]],
   [[0,.1,3520,2780],[.13,.09,3320,2350],[.25,.1,3370,2670],[.43,.14,3140,3010]],
   [[0,.31,1560,2220],[.44,.24,1980,1630],[.77,.16,1920,2530],[1,.3,2380,1490]]
  ];
  for(const [offset,d,f,g] of songs[k]){
   const at=now+.06+offset,v=(k===1?.036:.016)*(.65+.45*Math.random());
   note(at,d,f*pitch,g*pitch,v,pan);note(at,d,f*2*pitch,g*2*pitch,v*.1,pan);
   note(at+.078,d,f*pitch,g*pitch,v*.085,-pan)
  }
  next=now+1.4+Math.random()*1.9
 }
}
let enabled=true,timer,scheduleBirds,playId=0;
function quiet(){
 playId++;
 clearInterval(timer);timer=null;
 if(audio)audio.suspend().catch(()=>{})
}
function listen(){
 if(!enabled)return;
 if(timer&&audio?.state==='running')return;
 clearInterval(timer);timer=null;
 try{
  if(!audio){
   audio=new (window.AudioContext||window.webkitAudioContext)();
   gain=audio.createGain();filter=audio.createBiquadFilter();filter.type='lowpass';filter.Q.value=-4;
   gain.gain.value=0;slide();scheduleBirds=garden(audio)
  }
  const attempt=++playId;
  const retry=()=>{
   if(attempt!==playId||!enabled)return;
   quiet();sound.textContent='Pulsa para activar el sonido';enabled=false;sound.setAttribute('aria-pressed','false')
  };
  audio.resume().then(()=>{
   if(attempt!==playId||!enabled)return;
   if(audio.state!=='running'){retry();return}
   scheduleBirds(true);timer=setInterval(scheduleBirds,120)
  }).catch(retry);
  setTimeout(()=>{if(audio.state!=='running')retry()},1200)
 }catch{enabled=false;sound.textContent='Audio no disponible';sound.setAttribute('aria-pressed','false')}
}
sound.onclick=()=>{
 enabled=!enabled;sound.setAttribute('aria-pressed',String(enabled));
 sound.textContent=enabled?'Sonido activado · Silenciar':'Activar sonido';
 if(enabled)listen();else quiet()
};
if('IntersectionObserver' in window)new IntersectionObserver(([e])=>{if(!e.isIntersecting)quiet()}).observe($('#silencio'));
document.addEventListener('visibilitychange',()=>{if(document.hidden)quiet()});
shared=new URLSearchParams(location.search).get('ideas')?.split('-')||[];
if(shared.some(id=>entries.some(x=>x.id===id))){
 saved=new Set(entries.filter(x=>shared.includes(x.id)).map(x=>x.id));switchTo(2)
}
const frame=$('.frame');
let anim=0,drag=null;
function moveLeaf(to){
 listen();
 cancelAnimationFrame(anim);
 const from=Number(track.value),start=performance.now();
 const duration=matchMedia('(prefers-reduced-motion: reduce)').matches?0:220+6*Math.abs(to-from);
 function tick(now){
 const t=duration?Math.min(1,Math.max(0,(now-start)/duration)):1;
 track.value=from+(to-from)*t*t*(3-2*t);slide();
 if(t<1)anim=requestAnimationFrame(tick)
 }
 tick(start)
}
$('#openLeaf').onclick=()=>moveLeaf(100);
$('#shutLeaf').onclick=()=>moveLeaf(0);
frame.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0)return;
 listen();cancelAnimationFrame(anim);drag={id:e.pointerId,x:e.clientX,value:Number(track.value)};
 frame.setPointerCapture(e.pointerId)
};
frame.onpointermove=e=>{
 if(drag?.id!==e.pointerId)return;
 track.value=Math.max(0,Math.min(100,drag.value+(drag.x-e.clientX)*200/frame.clientWidth));slide()
};
frame.onlostpointercapture=()=>{drag=null};
frame.onpointerup=e=>{listen();const tap=drag&&Math.abs(e.clientX-drag.x)<5;drag=null;if(tap){moveLeaf(+track.value>50?0:100);return}if(track.value<5)moveLeaf(0);else if(track.value>95)moveLeaf(100)};
if(typeof window.addEventListener==='function')window.addEventListener('pageshow',e=>{
 if(e.persisted&&!shared.length){try{saved=new Set(JSON.parse(localStorage.talos||'[]'));render()}catch{}}
});
function updateQuestions(){
 const pending=Array.from(document.querySelectorAll('#checks input:not(:checked)'),box=>box.parentElement.textContent.trim());
 const link=$('#questions');
 link.textContent=pending.length?'Consultar lo que falta por correo ↗':'Pedir una revisión por correo ↗';
 link.href='mailto:talos.soluciones.aluminio@gmail.com?subject='+encodeURIComponent('Consulta sobre ventanas')+'&body='+encodeURIComponent(pending.length?'Hola, me gustaría aclarar estos puntos de mi presupuesto:\n• '+pending.join('\n• '):'Hola, me gustaría revisar mi presupuesto de ventanas con vosotros.');
}
$('#checks').onchange=updateQuestions;
updateQuestions();


