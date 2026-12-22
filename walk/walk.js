const $=s=>document.querySelector(s),$$=s=>Array.from(document.querySelectorAll(s));
const questions=[["Тура","На берегу","Какая река\nтечёт через\nТюмень?",["Тобол","Тура"],1,"Тобол рядом","Наша речка сама впадает в Тобол.\nВ её имени всего четыре буквы.","Это Тура!","На высоком берегу Туры в 1586 году\nзаложили город Тюмень."],["Набережная","На набережной","Сколько ярусов\nу тюменской\nнабережной?",["Четыре","Два"],0,"Есть ещё!","С воды видно нижний ярус.\nПовыше ещё три. Считаем вместе?","Все четыре!","Нижний ярус у самой воды.\nС верхнего видно другой берег."],["Цветной бульвар","У музыкальных часов","Кого видно\nв окошках\nчасов?",["Музыкантов","Героев сказок"],1,"Слышишь звон?","Музыка здесь и правда звучит.\nА в окошки заглянула сказка.","Угадали!","В окошках живут герои сказок.\nДиаметр самих часов — 11 метров."]];

const names=['Мост Влюблённых','Высокий берег','Набережная','Цветной бульвар'];
const cover=$('#card'),page=$('#page'),route=$('#route'),stage=$('#stage'),hero=$('#hero'),canvas=$('#path');
const ct=hero.getContext('2d'),road=canvas.getContext('2d');
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
let mood='hello';
let pos=0,target=0,unlocked=1,current=-1,lastD=-1,stepNo=0,done=[false,false,false],auto=null,gesture=-9,finished=false,playing=false,ctx=null,audioOn=false,drag=null,ready=false,quietUntil=0,scene=-1,keyboard=false;
let W,H,mobile,dpr,distScale,baseY,walkH,baseX,rise,run=4*Puppet.stride;
function resize(){
 W=innerWidth;H=innerHeight;mobile=W<=H;
 dpr=Math.min(devicePixelRatio||1,2);canvas.width=W*dpr;canvas.height=H*dpr;road.setTransform(dpr,0,0,dpr,0,0);
 let visible=mobile?(H<=720?.45:.49)*H:H,side=mobile?W:W*(W<=1050?.53:.563);
 walkH=Math.min(visible*(mobile?(H<730?.69:.729):.671),side*(mobile?.688:.799));baseY=visible*(mobile?.905:.88);
 baseX=Math.max(side*(mobile?.303:.295),walkH*.472);rise=mobile?H*(H<=720?.398:.364):0;
 distScale=walkH/535;
 hero.width=Math.round(560*distScale*dpr);hero.height=Math.round(620*distScale*dpr);
 hero.style.width=560*distScale+'px';hero.style.height=620*distScale+'px';
 lastD=-1;paint(performance.now()/1000);
}
function tone(p,dur=.3,gain=.03,delay=0,kind='sine'){
 if(!audioOn||!ctx)return;let osc=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime+delay;
 osc.type=kind;osc.frequency.value=p;osc.connect(g).connect(ctx.destination);
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(gain,t+.008);
 g.gain.exponentialRampToValueAtTime(.0001,t+dur);
 osc.start(t);osc.stop(t+dur+.01)
}
$('#sound').onclick=async()=>{if(!ctx)ctx=new AudioContext();if(ctx.state=='suspended')await ctx.resume();audioOn=!audioOn;let but=$('#sound');but.title=audioOn?'Выключить звуки':'Включить звуки';but.setAttribute('aria-label',but.title);but.setAttribute('aria-pressed',audioOn);tone(660);tone(880,.26,.023,.075)};
let keys=['Старт','Река','Набережная','Часы'];
let stops=keys.map((name,i)=>{let b=document.createElement('button');b.textContent=name;b.title=i?(i===1?'Река':questions[i-1][0]):'К началу';b.onclick=()=>go(i);route.append(b);return b});
function progress(){
 stops.forEach((n,i)=>{n.disabled=i>unlocked;n.className=(pos>=i-.001?'done ':'')+(Math.abs(pos-i)<.004?'here':'');n.setAttribute('aria-current',Math.abs(pos-i)<.004?'step':'false')});
 let at=Math.floor(pos),v=pos-at;let xx=stops.map((n,i)=>i===0?9:i===3?route.clientWidth-9:n.offsetLeft+n.offsetWidth/2);
 $('#line i').style.width=Math.max(0,xx[at]+((xx[at+1]||xx[at])-xx[at])*v-4)+'px';
}
const act=(label,id='next')=>'<button id="'+id+'" class="action">'+label+'</button>';
const tag=label=>'<div class="tag">'+label+'</div>';
function panel(i,force=false){
 if(!force&&current===i)return;current=i;
 document.querySelector('main').classList.toggle('walking',i<0);
 page.inert=i<0;if(i<0)return;
 gesture=performance.now()/1000;mood=i===0?'hello':done[i-1]?'yes':'ask';
 if(i===0){
  cover.innerHTML=tag("Три остановки · Три загадки")+'<h1>По Тюмени<br><em>с Кикиморой</em></h1><p>От Моста Влюблённых до Цветного бульвара. Разгадай мою загадку, и я покажу, что дальше!</p><div class="startline">'+act('Пошли гулять')+'<div class="scrolltip"><span class="mouse"></span><span class="desk">Или крути колёсико мыши</span><span class="mobile">Или проведи<br>влево</span></div></div>';
 }else{
  let q=questions[i-1];
  if(done[i-1]){
   cover.innerHTML=tag(i===3?'Все загадки отгаданы!':q[1])+'<h2 style="color:var(--green)">'+q[7]+'</h2><p>'+q[8].replace(/\n/g,' ')+'</p>'+(i===3?'<div class="outro">'+act('Ещё раз','restart')+'<a class="cont" href="https://aysad26.github.io/svetlaya-nechist/" rel="noopener" target="_blank">Мир книг</a></div>':act('Идём дальше'));
  }else{
   cover.innerHTML=tag(q[1])+'<h2>'+q[2]+'</h2><div class="choices">'+q[3].map(s=>'<button class="pick">'+s+'</button>').join('')+'</div><p role="status" class="hint" hidden></p>';
   $$('.pick').forEach((node,k)=>node.onclick=()=>{
    gesture=performance.now()/1000;
    if(k===q[4]){if(i===1){stops[1].textContent="Тура";$('#place span').textContent=names[1]="Берег Туры"}done[i-1]=true;unlocked=Math.min(3,i+1);quietUntil=performance.now()+400;[523.25,659.26,784].forEach((p,j)=>tone(p,.48,.045,j*.096));panel(i,true);progress()}
    else{mood='retry';node.classList.add('wrong');let hint=$('.hint');hint.hidden=false;hint.textContent=q[6].replace(/\n/g,' ');tone(300,.18,.045);tone(262,.24,.03,.115)}
   });
  }
 }
 cover.classList.remove('change');void cover.offsetWidth;cover.classList.add('change');
 if($('#next'))$('#next').onclick=()=>go(i+1);
 if($('#restart'))$('#restart').onclick=()=>{done.fill(false);stops[1].textContent="Река";names[1]="Высокий берег";unlocked=1;target=pos=0;auto=null;panel(0);progress();paint(performance.now()/1000)};
 if(keyboard)cover.querySelector('button')?.focus({preventScroll:true})
}
function cap(x){return Math.min(unlocked,Math.max(0,x))}
function go(i){
 if(i<0||i>unlocked)return;
 target=i;const delta=i-pos;
 if(Math.abs(delta)<.003||reduce){pos=i;auto=null;panel(i);paint(performance.now()/1000);return}
 auto={from:pos,to:i,start:performance.now(),duration:Math.max(400,Math.abs(delta)*4120)};
 panel(-1);
}
function shift(by){
 auto=null;target=cap(target+by);
 if(Math.abs(target-Math.round(target))<.007)target=Math.round(target);
 if(reduce)pos=target;
}
function sky(g,y,dist,s,time){
 const anim=reduce?0:time;
 // Three small gulls with separately articulated wings.
 const drift=((anim*7)%(W*.79)),u=dist*distScale;
 for(let i=0;i<3;i++){
  let size=Math.max(10,Math.min(W,H)*.019)*(1-.12*i);
  let x=(W*(mobile?.79:.296)+drift+size*2.4*i-(u*.24)%W+W*2)%(W*1.16)-W*.08;
  let h=y*(.128+.046*(i%2))+5*Math.sin(anim+i);
  let wing=.26+.42*Math.sin(anim*3.9-1.32*i);
  g.save();g.translate(x,h);g.scale(size,size);g.rotate(.11*Math.sin(i+anim*.7));
  g.fillStyle='#316556';
  for(let flip of [-1,1]){
   g.save();g.scale(flip,1);g.rotate(-wing);g.beginPath();g.moveTo(0,.04);g.bezierCurveTo(.22,-.28,.7,-.30,1,-.11);g.quadraticCurveTo(.56,-.2,0,.18);g.closePath();g.fill();g.restore()
  }g.restore()
 }
}
function paint(time){
 const travel=pos*run,stop=Math.abs(pos-Math.round(pos)),s=Math.min(1,stop*5),phase=s*s*(3-2*s);
 const sy=baseY+phase*rise,x=baseX+phase*W*(mobile?.109:.106);
 const fresh=lastD!==pos;
 if(fresh){
  let a=Math.min(3,Math.floor(pos+.50));
  if(a!==scene){
   scene=a;$('#place span').textContent=names[a];stage.setAttribute('aria-label','Кикимора. '+names[a])
  }
  hero.style.transform='translate3d('+Math.round(x-282*distScale)+'px,'+Math.round(sy-588*distScale)+'px,0)';
  lastD=pos;progress()
 }
 Panorama.scene(road,W,H,pos,baseY,x,sy,walkH,phase,travel,distScale,mobile,reduce?0:time);
 sky(road,sy,travel,phase,time);
 if(!ready)return;
 ct.setTransform(1,0,0,1,0,0);ct.clearRect(0,0,hero.width,hero.height);
 ct.setTransform(distScale*dpr,0,0,distScale*dpr,0,0);
 Puppet.draw(ct,travel,Math.min(1,stop*27),time,current<0?-1:time-gesture,reduce,mood,Math.max(0,current))
}
let prev=performance.now(),lastPaint=0;
function animate(t){
 const dt=Math.min(45,t-prev);prev=t;
 if(auto){
  let z=Math.max(0,Math.min(1,(t-auto.start)/auto.duration));
  let v=z<.12?z*z/.24:z>.88?.88-(1-z)*(1-z)/.24:z-.06;
  pos=cap(auto.from+(auto.to-auto.from)*v/.88);if(z>=1){pos=auto.to;auto=null;quietUntil=t+140}
 }else{
  let step=(target-pos)*(1-Math.exp(-dt/(drag?26:53))),limit=dt*.00064;
  pos=cap(pos+Math.min(limit,Math.max(-limit,step)));if(Math.abs(target-pos)<.00045)pos=target
 }
 let foot=Math.floor(pos*8+.05);
 if(foot!==stepNo){stepNo=foot;tone(130+(foot%2)*15,.104,.026,0,'triangle')}
 let resting=!auto&&!drag&&Math.abs(pos-Math.round(pos))<.001&&Math.abs(target-pos)<.001;
 if(resting)panel(Math.round(pos));else if(Math.abs(pos-Math.round(pos))>.006)panel(-1);
 if(pos!==lastD||t-lastPaint>33&&(!reduce||t-gesture*1000<1600)){paint(t/1000);lastPaint=t}
 requestAnimationFrame(animate)
}
$('#forward').onclick=()=>go(Math.min(unlocked,Math.floor(pos+.002)+1));
$('#brand').onclick=e=>{e.preventDefault();go(0)};
addEventListener('resize',resize);
addEventListener('wheel',e=>{
 if(e.ctrlKey)return;
 e.preventDefault();keyboard=false;if(performance.now()<quietUntil)return;
 let dy=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;
 if(auto)target=pos;let v=dy*(e.deltaMode===1?18:e.deltaMode===2?H:1)/Math.max(930,W*.86);
 shift(Math.min(.137,Math.max(-.137,v)))
},{passive:false});
addEventListener('pointerdown',e=>{
 keyboard=false;if(e.button!==0||e.target.closest('button,a'))return;
 if(auto){auto=null;target=pos}
 drag={x:e.clientX,y:e.clientY,start:target,id:e.pointerId};stage.classList.add('grabbing');
});
addEventListener('pointermove',e=>{
 if(!drag||drag.id!==e.pointerId)return;
 let x=drag.x-e.clientX,y=drag.y-e.clientY;let val=Math.abs(y)>Math.abs(x)?y:x;
 target=cap(drag.start+val/Math.max(508,W*.81));if(reduce)pos=target;
});
function release(){if(!drag)return;drag=null;stage.classList.remove('grabbing');if(Math.abs(target-Math.round(target))<.07)target=Math.round(target)}
addEventListener('pointerup',release);addEventListener('pointercancel',release);
addEventListener('keydown',e=>{
 keyboard=true;
 if(e.key==='Home'){e.preventDefault();go(0)}
 if(e.key==='Escape'&&auto){auto=null;target=pos}
 if(['ArrowRight','ArrowDown','PageDown','ArrowLeft','ArrowUp','PageUp'].includes(e.key)){
  e.preventDefault();let back=['ArrowLeft','ArrowUp','PageUp'].includes(e.key);go(back?Math.max(0,Math.ceil(pos-.004)-1):Math.min(unlocked,Math.floor(pos+.004)+1))
 }
});
addEventListener('island-ready',()=>{if(W)paint(performance.now()/1000)});
resize();panel(0);progress();
Puppet.ready.then(()=>{ready=true;gesture=performance.now()/1000;paint(performance.now()/1000)}).catch(()=>{hero.style.background='url(art/KikaWalk.webp) center / contain no-repeat'});
requestAnimationFrame(animate)

