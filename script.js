// Tiempos de los cuatro bloques del guion de seis participantes.
const cues=[
  {at:0,title:'La casa verde',image:'piura-noche.jpg'},
  {at:50,title:'Un recuerdo de infancia',image:'desierto.jpg'},
  {at:125,title:'Piura',image:'piura.jpg'},
  {at:185,title:'Santa María de Nieva',image:'nieva.jpg'},
  {at:270,title:'Dos mundos, un mismo Perú',image:'mapa-novela.jpg'},
  {at:330,title:'La doble moral de Piura',image:'piura-noche.jpg'},
  {at:415,title:'Una selva aislada',image:'nieva-rio.jpg'},
  {at:510,title:'Historias que se entrelazan',image:'mapa-novela.jpg'},
  {at:570,title:'Bonifacia, «La Selvática»',image:'awajun.jpg'},
  {at:665,title:'Lituma y los inconquistables',image:'piura.jpg'},
  {at:745,title:'Fushía y Jum',image:'nieva-rio.jpg'},
  {at:810,title:'Don Anselmo y la Casa Verde',image:'piura-noche.jpg'},
  {at:930,title:'Una novela que sigue vigente',image:'mineria.jpg'},
  {at:1010,title:'Piura y la Amazonía hoy',image:'mapa-novela.jpg'},
  {at:1090,title:'Las contradicciones del Perú',image:'awajun.jpg'},
  {at:1150,title:'La casa verde',image:'vargas.jpg'}
];
const total=1200,stage=document.getElementById('stage'),timeline=document.getElementById('timeline'),elapsed=document.getElementById('elapsed'),title=document.getElementById('cue-title'),panels=[document.getElementById('image-a'),document.getElementById('image-b')];
let seconds=0,playing=true,last=performance.now(),current=-1,front=0,hideTimer;
for(const cue of cues){const image=new Image();image.src='assets/'+cue.image}
function format(s){return String(Math.floor(s/60)).padStart(2,'0')+':'+String(Math.floor(s%60)).padStart(2,'0')}
function render(){const i=Math.max(0,cues.findLastIndex(c=>c.at<=seconds));if(i!==current){const cue=cues[i],back=1-front;panels[back].style.backgroundImage=`url("assets/${cue.image}")`;panels[back].setAttribute('aria-label',cue.title);panels[back].classList.add('active');panels[front].classList.remove('active');front=back;current=i;title.textContent=cue.title}elapsed.textContent=format(seconds);timeline.value=Math.floor(seconds);timeline.style.background=`linear-gradient(to right,#fff ${seconds/total*100}%,#ffffff75 ${seconds/total*100}%)`}
function setTime(value){seconds=Math.max(0,Math.min(total,value));render()}
function showControls(){stage.classList.add('show-controls');clearTimeout(hideTimer);hideTimer=setTimeout(()=>{if(!timeline.matches(':active')&&!timeline.matches(':focus'))stage.classList.remove('show-controls')},2200)}
function toggle(){playing=!playing;document.getElementById('play-state').textContent=playing?'Reproduciendo':'Pausado';showControls()}
function tick(now){if(playing){seconds=Math.min(total,seconds+(now-last)/1000);if(seconds===total)playing=false}last=now;render();requestAnimationFrame(tick)}
timeline.addEventListener('input',e=>{setTime(Number(e.target.value));showControls()});timeline.addEventListener('change',()=>timeline.blur());stage.addEventListener('pointermove',showControls);stage.addEventListener('touchstart',showControls,{passive:true});stage.addEventListener('click',e=>{if(e.target!==timeline)toggle()});document.addEventListener('keydown',e=>{if(e.code==='Space'){e.preventDefault();toggle()}if(e.code==='ArrowRight')setTime(seconds+5);if(e.code==='ArrowLeft')setTime(seconds-5);if(e.code==='KeyF')document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()});render();requestAnimationFrame(tick);
