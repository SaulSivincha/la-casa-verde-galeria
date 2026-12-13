const cues = [
  {at:0,block:'BLOQUE 01 · ORIGEN',tag:'APERTURA',title:'La casa verde',subtitle:'Un viaje entre Piura y la Amazonía peruana',image:'piura-noche.jpg'},
  {at:45,block:'BLOQUE 01 · ORIGEN',tag:'PIURA · 1945',title:'Una casa en el desierto',subtitle:'El recuerdo de infancia que encendió la novela',image:'desierto.jpg'},
  {at:120,block:'BLOQUE 01 · ORIGEN',tag:'EL AUTOR',title:'Mario Vargas Llosa',subtitle:'Dos recuerdos separados por años y por paisajes',image:'vargas.jpg'},
  {at:195,block:'BLOQUE 01 · ORIGEN',tag:'AMAZONÍA · 1958',title:'Santa María de Nieva',subtitle:'El segundo mundo que transformó la historia',image:'nieva.jpg'},
  {at:270,block:'BLOQUE 02 · DOS MUNDOS',tag:'PIURA',title:'El desierto y la ciudad',subtitle:'La doble moral bajo el sol de Piura',image:'piura.jpg'},
  {at:355,block:'BLOQUE 02 · DOS MUNDOS',tag:'LA SELVA',title:'La ley del más fuerte',subtitle:'Ríos, distancia y ausencia del Estado',image:'nieva-rio.jpg'},
  {at:450,block:'BLOQUE 02 · DOS MUNDOS',tag:'ESTRUCTURA',title:'Historias entrelazadas',subtitle:'El relato salta entre lugares, voces y tiempos',image:'desierto.jpg'},
  {at:570,block:'BLOQUE 03 · PERSONAJES',tag:'BONIFACIA',title:'La Selvática',subtitle:'Desarraigo, pérdida y supervivencia',image:'amazonia.jpg'},
  {at:680,block:'BLOQUE 03 · PERSONAJES',tag:'LITUMA Y LOS INCONQUISTABLES',title:'Violencia cotidiana',subtitle:'La masculinidad y sus consecuencias',image:'piura-noche.jpg'},
  {at:765,block:'BLOQUE 03 · PERSONAJES',tag:'FUSHÍA Y JUM',title:'Poder y explotación',subtitle:'La selva como escenario del abuso',image:'nieva-rio.jpg'},
  {at:850,block:'BLOQUE 03 · PERSONAJES',tag:'DON ANSELMO Y ANTONIA',title:'La primera Casa Verde',subtitle:'Deseo, obsesión y una historia perturbadora',image:'piura-noche.jpg'},
  {at:930,block:'BLOQUE 04 · VIGENCIA',tag:'HOY',title:'Una novela que incomoda',subtitle:'Explotación, racismo y desigualdad siguen en el debate',image:'amazonia.jpg'},
  {at:1050,block:'BLOQUE 04 · VIGENCIA',tag:'LECTURA',title:'Perderse para entender',subtitle:'Un mapa de personajes ayuda a recorrer la novela',image:'vargas.jpg'},
  {at:1140,block:'BLOQUE 04 · CIERRE',tag:'CIERRE',title:'Nuestros propios contrastes',subtitle:'La casa verde como símbolo de deseos, miedos y contradicciones',image:'piura.jpg'}
];
const total=1200, $=id=>document.getElementById(id);
let seconds=0,playing=true,last=performance.now(),current=-1,front=0;
const panels=[$('image-a'),$('image-b')];
for(const cue of cues){const image=new Image();image.src='assets/'+cue.image;}
function clock(s){return String(Math.floor(s/60)).padStart(2,'0')+':'+String(Math.floor(s%60)).padStart(2,'0')}
function render(){
  const i=Math.max(0,cues.findLastIndex(c=>c.at<=seconds));
  if(i!==current){const c=cues[i],back=1-front;panels[back].style.backgroundImage=`url("assets/${c.image}")`;panels[back].setAttribute('aria-label',c.title);panels[back].classList.add('active');panels[front].classList.remove('active');front=back;current=i;$('block-label').textContent=c.block;$('cue-time').textContent=clock(c.at);$('cue-tag').textContent=c.tag;$('cue-title').textContent=c.title;$('cue-subtitle').textContent=c.subtitle;$('slide-count').textContent=String(i+1).padStart(2,'0')+' / '+cues.length;}
  $('elapsed').textContent=clock(seconds);$('timeline').value=Math.floor(seconds);$('timeline').style.background=`linear-gradient(to right,#d2df9a ${seconds/total*100}%,#ffffff65 ${seconds/total*100}%)`;
}
function setTime(t){seconds=Math.max(0,Math.min(total,t));render()}
function toggle(){playing=!playing;$('play').textContent=playing?'Ⅱ':'▶';$('play').setAttribute('aria-label',playing?'Pausar':'Reproducir')}
function tick(now){if(playing){seconds=Math.min(total,seconds+(now-last)/1000);if(seconds>=total){playing=false;$('play').textContent='▶';$('play').setAttribute('aria-label','Reproducir')}}last=now;render();requestAnimationFrame(tick)}
$('play').onclick=toggle;$('previous').onclick=()=>setTime(cues[Math.max(0,current-1)].at);$('next').onclick=()=>setTime(cues[Math.min(cues.length-1,current+1)].at);$('timeline').oninput=e=>setTime(Number(e.target.value));$('fullscreen').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();$('credits-toggle').onclick=()=>$('credits').hidden=!$('credits').hidden;$('credits-close').onclick=()=>$('credits').hidden=true;
document.addEventListener('keydown',e=>{if(e.code==='Space'){e.preventDefault();toggle()}if(e.code==='ArrowRight')setTime(cues[Math.min(cues.length-1,current+1)].at);if(e.code==='ArrowLeft')setTime(cues[Math.max(0,current-1)].at)});
render();requestAnimationFrame(tick);
