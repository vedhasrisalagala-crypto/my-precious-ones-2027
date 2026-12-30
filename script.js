// Original little melody created in the browser with Web Audio.
let ctx=null, timer=null, playing=false, note=0;
const tune=[523.25,659.25,783.99,659.25,587.33,698.46,880,783.99,659.25,783.99,987.77,880];
function sound(freq){
  if(!ctx)return;
  const o=ctx.createOscillator(),g=ctx.createGain();
  o.type='sine';o.frequency.value=freq;
  g.gain.setValueAtTime(.0001,ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(.045,ctx.currentTime+.05);
  g.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+.42);
  o.connect(g);g.connect(ctx.destination);o.start();o.stop(ctx.currentTime+.44);
}
const musicBtn=document.getElementById('musicBtn');
musicBtn.addEventListener('click',async()=>{
  const AC=window.AudioContext||window.webkitAudioContext;
  if(!AC)return;
  if(!playing){
    ctx=ctx||new AC();if(ctx.state==='suspended')await ctx.resume();
    playing=true;sound(tune[note++%tune.length]);
    timer=setInterval(()=>sound(tune[note++%tune.length]),470);
    document.getElementById('musicText').textContent='Pause music';
    document.getElementById('musicIcon').textContent='Ⅱ';
  }else{
    clearInterval(timer);playing=false;
    document.getElementById('musicText').textContent='Play beautiful music';
    document.getElementById('musicIcon').textContent='♫';
  }
});
function show(id){
  document.getElementById('surpriseOne').classList.add('hidden');
  document.getElementById('surpriseTwo').classList.add('hidden');
  document.getElementById('welcome').classList.add('hidden');
  document.getElementById(id).classList.remove('hidden');
  window.scrollTo({top:0,behavior:'smooth'});
  confetti();
}
document.getElementById('openBtn').addEventListener('click',()=>show('surpriseOne'));
document.getElementById('heartBtn').addEventListener('click',()=>show('surpriseTwo'));
document.querySelectorAll('[data-back]').forEach(b=>b.addEventListener('click',()=>{
  document.getElementById('surpriseOne').classList.add('hidden');
  document.getElementById('surpriseTwo').classList.add('hidden');
  document.getElementById('welcome').classList.remove('hidden');
  window.scrollTo({top:0,behavior:'smooth'});
}));
function confetti(){
  const bits=['✦','♥','✿','✧','❀'];
  for(let i=0;i<35;i++){
    const e=document.createElement('span');e.className='confetti';e.textContent=bits[i%bits.length];
    e.style.cssText=`position:fixed;top:-20px;left:${Math.random()*100}vw;color:${['#fff4bd','#fff','#ffcae1','#c6ffe2'][i%4]};font-size:${14+Math.random()*13}px;z-index:20;pointer-events:none;animation:drop ${2+Math.random()*2}s linear forwards`;
    document.body.appendChild(e);setTimeout(()=>e.remove(),4200);
  }
}
const style=document.createElement('style');style.textContent='@keyframes drop{to{transform:translateY(110vh) rotate(600deg);opacity:0}}';document.head.appendChild(style);
