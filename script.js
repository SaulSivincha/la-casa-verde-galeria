// Tiempos de los cuatro bloques del guion de seis participantes.
const cues=[
  {at:0,title:'La casa verde',image:'piura-noche.jpg'},
  {at:20,title:'Piura de noche',image:'plaza-piura-2.jpg'},
  {at:40,title:'Mario Vargas Llosa',image:'vargas.jpg'},
  {at:65,title:'La ciudad que recordaba',image:'piura-calle.jpg'},
  {at:85,title:'Un recuerdo de infancia',image:'desierto.jpg'},
  {at:100,title:'El desierto piurano',image:'castilla-2.jpg'},
  {at:110,title:'El paisaje de Piura',image:'tambo.jpg'},
  {at:116,title:'El norte desértico',image:'tambo-2.jpg'},
  {at:122,title:'La costa norte',image:'castilla-3.jpg'},
  {at:135,title:'Piura',image:'casas.jpg'},
  {at:148,title:'El centro histórico',image:'huancavelica.jpg'},
  {at:160,title:'Las calles de Piura',image:'casa-antigua.jpg'},
  {at:175,title:'Casas y memorias',image:'tacna.jpg'},
  {at:190,title:'Santa María de Nieva',image:'nieva.jpg'},
  {at:210,title:'La vida junto al río',image:'nieva-pueblo.jpg'},
  {at:230,title:'La Amazonía peruana',image:'nieva-rio.jpg'},
  {at:250,title:'Comunidades junto al río',image:'pinglo.jpg'},
  {at:270,title:'Dos mundos, un mismo Perú',image:'mapa-novela.jpg'},
  {at:300,title:'Un país de contrastes',image:'puente-piura.jpg'},
  {at:325,title:'La sociedad de Piura',image:'piura.jpg'},
  {at:338,title:'La ciudad y sus reglas',image:'grau.jpg'},
  {at:350,title:'La vida pública',image:'carmen.jpg'},
  {at:375,title:'Las apariencias',image:'catedral.jpg'},
  {at:425,title:'La selva aislada',image:'santiago.jpg'},
  {at:438,title:'Los caminos del agua',image:'santiago-2.jpg'},
  {at:450,title:'El río Santiago',image:'santiago-panorama.jpg'},
  {at:475,title:'Abuso y desigualdad',image:'awajun.jpg'},
  {at:495,title:'La vida en la ribera',image:'poza-panorama.jpg'},
  {at:525,title:'Historias entrelazadas',image:'mapa-novela.jpg'},
  {at:550,title:'El desierto habitado',image:'tambo-pueblo.jpg'},
  {at:570,title:'Bonifacia, «La Selvática»',image:'awajun.jpg'},
  {at:610,title:'Cultura awajún',image:'ceramica-awajun.jpg'},
  {at:622,title:'La cerámica awajún',image:'awajun-ceramica.jpg'},
  {at:635,title:'Un destino impuesto',image:'amazonia.jpg'},
  {at:660,title:'Identidad y memoria',image:'awajun-disenos.jpg'},
  {at:695,title:'Lituma y los inconquistables',image:'piura-noche.jpg'},
  {at:755,title:'Fushía y Jum',image:'santiago.jpg'},
  {at:780,title:'Una región de ríos',image:'la-poza.jpg'},
  {at:798,title:'La selva y sus recorridos',image:'poza-2.jpg'},
  {at:815,title:'Don Anselmo y la Casa Verde',image:'casas.jpg'},
  {at:875,title:'Deseos y contradicciones',image:'piura-noche.jpg'},
  {at:930,title:'Una novela que sigue vigente',image:'mineria.jpg'},
  {at:990,title:'La Amazonía hoy',image:'ucayali.jpg'},
  {at:1050,title:'Dos realidades del Perú',image:'mapa-novela.jpg'},
  {at:1110,title:'Una obra que invita a pensar',image:'vargas.jpg'},
  {at:1160,title:'La casa verde',image:'piura.jpg'}
];
const total=1020,$=id=>document.getElementById(id),stage=$('stage'),timeline=$('timeline'),elapsed=$('elapsed'),title=$('cue-title'),music=$('music'),panels=[$('image-a'),$('image-b')];
for(const cue of cues)cue.at=Math.round(cue.at*total/1200);
const speeds=[1,1.25,1.5,2,.75];
let seconds=0,playing=true,last=performance.now(),current=-1,front=0,hideTimer,audioReady=false,speedIndex=0,volume=.25;
music.volume=volume;
for(const cue of cues){const image=new Image();image.src='assets/'+cue.image}
function format(s){return String(Math.floor(s/60)).padStart(2,'0')+':'+String(Math.floor(s%60)).padStart(2,'0')}
function render(){const i=Math.max(0,cues.findLastIndex(c=>c.at<=seconds));if(i!==current){const cue=cues[i],back=1-front;panels[back].style.backgroundImage=`url("assets/${cue.image}")`;panels[back].setAttribute('aria-label',cue.title);panels[back].classList.add('active');panels[front].classList.remove('active');front=back;current=i;title.textContent=cue.title}elapsed.textContent=format(seconds);$('top-time').textContent=format(seconds)+' / 17:00';$('top-progress-fill').style.width=seconds/total*100+'%';timeline.value=Math.floor(seconds);timeline.style.background=`linear-gradient(to right,#fff ${seconds/total*100}%,#ffffff75 ${seconds/total*100}%)`}
function setTime(value){seconds=Math.max(0,Math.min(total,value));render()}
function showControls(){stage.classList.add('show-controls');clearTimeout(hideTimer);hideTimer=setTimeout(()=>{if(!stage.matches(':hover')&&!$('transport').contains(document.activeElement))stage.classList.remove('show-controls');else if(!$('transport').matches(':hover'))stage.classList.remove('show-controls')},2800)}
function updateButtons(){$('play-button').textContent=playing?'Ⅱ':'▶';$('play-button').setAttribute('aria-label',playing?'Pausar':'Reproducir');$('sound-button').textContent=!audioReady?'♪':music.muted||volume===0?'🔇':'🔊';$('sound-button').setAttribute('aria-label',!audioReady?'Activar música':music.muted?'Activar sonido':'Silenciar');$('speed-button').textContent=speeds[speedIndex]+'×'}
function syncAudio(){music.playbackRate=speeds[speedIndex];if(playing&&audioReady&&!music.muted){music.play().catch(()=>{audioReady=false;updateButtons()})}else music.pause();updateButtons()}
function enableAudio(){audioReady=true;music.muted=false;syncAudio()}
function toggle(){if(seconds>=total&&!playing)setTime(0);playing=!playing;syncAudio();$('play-state').textContent=playing?'Reproduciendo':'Pausado';showControls()}
function tick(now){if(playing){seconds=Math.min(total,seconds+(now-last)/1000*speeds[speedIndex]);if(seconds>=total){playing=false;syncAudio()}}music.volume=seconds>total-15?volume*(total-seconds)/15:volume;last=now;render();requestAnimationFrame(tick)}
timeline.addEventListener('input',e=>{setTime(Number(e.target.value));showControls()});
$('transport').addEventListener('click',e=>e.stopPropagation());
$('play-button').addEventListener('click',toggle);
$('sound-button').addEventListener('click',()=>{if(!audioReady||music.muted)enableAudio();else{music.muted=true;syncAudio()}showControls()});
$('volume').addEventListener('input',e=>{volume=Number(e.target.value)/100;if(volume>0){audioReady=true;music.muted=false}syncAudio();showControls()});
$('speed-button').addEventListener('click',()=>{speedIndex=(speedIndex+1)%speeds.length;syncAudio();showControls()});
$('fullscreen-button').addEventListener('click',()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen());
stage.addEventListener('pointermove',showControls);stage.addEventListener('touchstart',showControls,{passive:true});stage.addEventListener('click',toggle);
document.addEventListener('keydown',e=>{if(e.code==='Space'){e.preventDefault();toggle()}if(e.code==='ArrowRight')setTime(seconds+5);if(e.code==='ArrowLeft')setTime(seconds-5);if(e.code==='KeyM'){if(!audioReady||music.muted)enableAudio();else{music.muted=true;syncAudio()}}if(e.code==='KeyF')document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()});
audioReady=true;syncAudio();showControls();render();requestAnimationFrame(tick);
