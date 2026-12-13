// Tiempos de los cuatro bloques del guion de seis participantes.
const cues=[
  {at:0,title:'La casa verde',image:'piura-noche.jpg'},
  {at:40,title:'Mario Vargas Llosa',image:'vargas.jpg'},
  {at:85,title:'Un recuerdo de infancia',image:'desierto.jpg'},
  {at:135,title:'Piura',image:'casas.jpg'},
  {at:190,title:'Santa María de Nieva',image:'nieva.jpg'},
  {at:230,title:'La Amazonía peruana',image:'nieva-rio.jpg'},
  {at:270,title:'Dos mundos, un mismo Perú',image:'mapa-novela.jpg'},
  {at:325,title:'La sociedad de Piura',image:'piura.jpg'},
  {at:375,title:'Las apariencias',image:'catedral.jpg'},
  {at:425,title:'La selva aislada',image:'santiago.jpg'},
  {at:475,title:'Abuso y desigualdad',image:'awajun.jpg'},
  {at:525,title:'Historias entrelazadas',image:'mapa-novela.jpg'},
  {at:570,title:'Bonifacia, «La Selvática»',image:'awajun.jpg'},
  {at:635,title:'Un destino impuesto',image:'amazonia.jpg'},
  {at:695,title:'Lituma y los inconquistables',image:'piura-noche.jpg'},
  {at:755,title:'Fushía y Jum',image:'santiago.jpg'},
  {at:815,title:'Don Anselmo y la Casa Verde',image:'casas.jpg'},
  {at:875,title:'Deseos y contradicciones',image:'piura-noche.jpg'},
  {at:930,title:'Una novela que sigue vigente',image:'mineria.jpg'},
  {at:990,title:'La Amazonía hoy',image:'ucayali.jpg'},
  {at:1050,title:'Dos realidades del Perú',image:'mapa-novela.jpg'},
  {at:1110,title:'Una obra que invita a pensar',image:'vargas.jpg'},
  {at:1160,title:'La casa verde',image:'piura.jpg'}
];
const total=1200,stage=document.getElementById('stage'),timeline=document.getElementById('timeline'),elapsed=document.getElementById('elapsed'),title=document.getElementById('cue-title'),music=document.getElementById('music'),panels=[document.getElementById('image-a'),document.getElementById('image-b')];
let seconds=0,playing=true,last=performance.now(),current=-1,front=0,hideTimer,audioUnlocked=false;
music.volume=.12;
music.play().then(()=>audioUnlocked=true).catch(()=>{});
for(const cue of cues){const image=new Image();image.src='assets/'+cue.image}
function format(s){return String(Math.floor(s/60)).padStart(2,'0')+':'+String(Math.floor(s%60)).padStart(2,'0')}
function render(){const i=Math.max(0,cues.findLastIndex(c=>c.at<=seconds));if(i!==current){const cue=cues[i],back=1-front;panels[back].style.backgroundImage=`url("assets/${cue.image}")`;panels[back].setAttribute('aria-label',cue.title);panels[back].classList.add('active');panels[front].classList.remove('active');front=back;current=i;title.textContent=cue.title}elapsed.textContent=format(seconds);timeline.value=Math.floor(seconds);timeline.style.background=`linear-gradient(to right,#fff ${seconds/total*100}%,#ffffff75 ${seconds/total*100}%)`}
function setTime(value){seconds=Math.max(0,Math.min(total,value));render()}
function showControls(){stage.classList.add('show-controls');clearTimeout(hideTimer);hideTimer=setTimeout(()=>{if(!timeline.matches(':active')&&!timeline.matches(':focus'))stage.classList.remove('show-controls')},2200)}
function unlockAudio(){if(audioUnlocked)return false;audioUnlocked=true;music.play().catch(()=>{});return true}
function toggle(){playing=!playing;if(playing)music.play().catch(()=>{});else music.pause();document.getElementById('play-state').textContent=playing?'Reproduciendo':'Pausado';showControls()}
function tick(now){if(playing){seconds=Math.min(total,seconds+(now-last)/1000);if(seconds===total){playing=false;music.pause()}}music.volume=seconds>1185?.12*(1200-seconds)/15:.12;last=now;render();requestAnimationFrame(tick)}
timeline.addEventListener('pointerdown',unlockAudio);timeline.addEventListener('input',e=>{setTime(Number(e.target.value));showControls()});timeline.addEventListener('change',()=>timeline.blur());stage.addEventListener('pointermove',showControls);stage.addEventListener('touchstart',showControls,{passive:true});stage.addEventListener('click',e=>{if(e.target!==timeline&&!unlockAudio())toggle()});document.addEventListener('keydown',e=>{if(e.code==='Space'){e.preventDefault();if(!unlockAudio())toggle()}if(e.code==='ArrowRight')setTime(seconds+5);if(e.code==='ArrowLeft')setTime(seconds-5);if(e.code==='KeyM'){unlockAudio();music.muted=!music.muted}if(e.code==='KeyF')document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()});render();requestAnimationFrame(tick);
