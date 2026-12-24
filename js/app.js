const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];

// Screen switcher (small screens)
$$('#switch button').forEach(b=>b.onclick=()=>{
  $$('#switch button').forEach(x=>x.classList.toggle('on',x===b));
  $$('.phone').forEach(p=>p.classList.toggle('active',p.id===b.dataset.s));
});

// Chat
function say(text,cls){const p=document.createElement('p');p.className=cls;p.textContent=text;$('#log').append(p);$('#log').scrollTop=1e6}
const replies=['Copy that, Nori.','Watch your air down there.','Bring me back a pearl!','The tide turns soon.'];let r=0;
$('#send').onsubmit=e=>{e.preventDefault();const t=$('#msg').value.trim();if(!t)return;say(t,'out');$('#msg').value='';setTimeout(()=>say(replies[r++%replies.length],'in'),800)};

// Simulated voice note (animation only)
for(let i=0;i<24;i++){const b=document.createElement('i');b.style.height=6+Math.abs(Math.sin(i*1.7))*20+'px';$('#wave').append(b)}
let timer,pos=0;
$('#play').onclick=()=>{
  if(timer){clearInterval(timer);timer=null;$('#play').textContent='▶';return}
  $('#play').textContent='❚❚';
  timer=setInterval(()=>{const bars=$$('#wave i');if(pos>=bars.length){clearInterval(timer);timer=null;pos=0;bars.forEach(b=>b.className='');$('#play').textContent='▶';return}bars[pos++].className='on'},330);
};

// Star rating
for(let i=0;i<5;i++){const b=document.createElement('button');b.textContent='★';b.setAttribute('aria-label',i+1+' stars');b.onclick=()=>$$('#rate button').forEach((x,j)=>x.classList.toggle('on',j<=i));$('#rate').append(b)}

// Diver
let pearls=12,air=70,level=3,xp=0;
const tip=t=>$('#tip').textContent=t;
const draw=()=>{$('#pearls').textContent=pearls;$('#air').style.width=air+'%';$('#lvl').textContent='Level '+level+' diver'};
function jump(){const d=$('#diver');d.classList.remove('jump');d.getBoundingClientRect();d.classList.add('jump');setTimeout(()=>d.classList.remove('jump'),700)}
$('#diver').onclick=()=>{jump();tip('Nori is ready to dive!')};
$('#diver').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();$('#diver').onclick()}};
$$('.pearl').forEach(p=>p.onclick=()=>{pearls++;draw();tip('Pearl collected.');p.hidden=true;setTimeout(()=>p.hidden=false,3000)});
$$('.dock button').forEach(b=>b.onclick=()=>{
  const t=b.dataset.t;
  if(t==='Refill'){air=100;tip('Air refilled.')}
  if(t==='Train'){if(air<20)tip('Low air. Refill first.');else{air-=20;jump();if(++xp%3===0){level++;tip('Level up!')}else tip('Training done.')}}
  if(t==='Gear')tip('Brass helmet and coral fins equipped.');
  draw();
});
setInterval(()=>{const b=document.createElement('span'),s=6+Math.random()*14;b.className='bubble';b.style.cssText=`width:${s}px;height:${s}px;left:${Math.random()*95}%`;$('#sea').append(b);setTimeout(()=>b.remove(),4000)},700);

// Reef route
const stops=[['Kelp',22,8,'A swaying forest.'],['Shell',68,20,'A very large clam.'],['Cave',35,35,'Something glows inside.'],['Wreck',75,50,'An old sailing ship.'],['Coral',30,66,'Bright and crowded.'],['Trench',68,80,'Very deep. Very quiet.'],['Chest',32,93,'The prize of the garden.']];
let done=2,sel=null;
$('#path').innerHTML=`<svg class="route" viewBox="0 0 100 100" preserveAspectRatio="none"><polyline points="${stops.map(s=>s[1]+','+s[2]).join(' ')}" fill="none" stroke="#ffffff55" stroke-width="3" stroke-dasharray="6 7" vector-effect="non-scaling-stroke"/></svg>`;
const nodes=stops.map((s,i)=>{const b=document.createElement('button');b.className='node';b.textContent=s[0];b.style.cssText=`left:${s[1]}%;top:${s[2]}%`;b.onclick=()=>{sel=i;map()};$('#path').append(b);return b});
function map(){
  nodes.forEach((n,i)=>n.className='node'+(i<done?' done':i===done?' open':'')+(i===sel?' sel':''));
  $('#prog').textContent=done+' of '+stops.length+' explored';
  if(sel===null)return;
  $('#name').textContent=stops[sel][0];
  $('#desc').textContent=sel<done?'Explored. '+stops[sel][3]:sel===done?stops[sel][3]:'Locked. Explore the glowing stop first.';
  $('#go').hidden=sel!==done;
}
$('#go').onclick=()=>{done++;pearls+=5;draw();map();$('#desc').textContent='Explored! You earned 5 pearls.'};
map();draw();
