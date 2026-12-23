(()=>{
"use strict";
const $=sel=>document.querySelector(sel),app=$('#app'),panel=$('#copy'),meter=$('#progress'),label=$('#stage-label'),guide=$('#guide'),travel=$('#travel'),credits=$('#credits'),alert=$('#toast'),canvas=$('#city');
const n=route.length, fmt=i=>String(i).padStart(2,'0'),clamp=(a,l,h)=>Math.min(h,Math.max(l,a));
const icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>',nav=(title,id='forward')=>'<button type="button" class="go" data-act="'+id+'">'+title+icon('arrow')+'</button>',small=(title,id)=>'<button class="sub" data-act="'+id+'">'+title+'</button>';
const db='tyumen.walk.sounds.1';
function memo(key,val){try{if(val===undefined)return localStorage.getItem(db+key);localStorage.setItem(db+key,String(val))}catch{}}
let solved=clamp(parseInt(memo('earned')||0,10)||0,0,n),pref=memo('music'),calm=memo('calm')===null?matchMedia('(prefers-reduced-motion: reduce)').matches:memo('calm')==='1';
let i=0,pos=0,view='intro',start=0,t=0,age=0,dist=0,talk=1.6,move=0,last=0,from=0,target=0,auto=false,drag=null,toastId,change=0,run=[],done=new Set(),wait=false,count=1,sampling=false,queue=[],ready=false,dirty=true,rest=0,answered=0,initAudio=false,focused=false,goAt=0;
function clearTimers(){for(const id of queue)clearTimeout(id);queue=[]}
function later(fn,ms){let old=change;queue.push(setTimeout(()=>{if(old===change)fn()},calm?Math.min(ms,180):ms))}
function toast(msg){alert.hidden=false;alert.textContent=msg;clearTimeout(toastId);toastId=setTimeout(()=>alert.hidden=true,2300)}
function mode(v){
 if(view==='end'&&v!=='end')Song.stopCoda();
 change++;clearTimers();view=v;app.dataset.view=v;start=t;age=0;drag=null;wait=false;sampling=false;alert.hidden=true;dirty=true;
 if(v!=='travel'){move=0;auto=false;target=pos=i;dist=0}
 meter.hidden=v==='intro';credits.hidden=v!=='intro';travel.hidden=v!=='travel';panel.hidden=v==='travel';label.hidden=v==='intro'||v==='travel';label.textContent=route[i].place;
 app.toggleAttribute("data-water",i===6||i===7);Song.place(i);updateMeter();Town.prime(i);Town.prime(i+1);Town.prime(i-1);
}
function render(html){
 panel.innerHTML=html;
 if(focused){const b=panel.querySelector('button:not(:disabled)');if(b)b.focus({preventScroll:true})}
}
function updateMeter(){
 $('#meter').innerHTML=route.map((_,idx)=>'<i class="'+(idx<solved?'earned ':'')+(idx===(view==='travel'?from+1:i)?'here':'')+'"></i>').join('');
 $('#number').textContent=fmt(view==='travel'?from+2:i+1)+' / '+fmt(n);
 meter.setAttribute('aria-label','Собрано звуков '+solved+' из '+n)
}
function cover(){
 i=0;mode('intro');
 render('<div class="cover"><div class="eyebrow">'+icon('note')+'Игра-прогулка &nbsp; · &nbsp; 15 мест</div>'+
 '<h1>По Тюмени<span>с Кикиморой</span></h1><p>Собери звуки города от Круглой бани до музыкальных часов. Узнаешь, как поёт Тюмень!</p>'+
 '<div class="startblock">'+(solved&&solved<n?nav('Продолжить','resume')+small('С начала','again'):solved===n?nav('Моя мелодия','result')+small('Играть ещё','again'):nav('Пошли гулять','begin'))+'</div></div>')
}
function head(title,add=''){return '<div class="headrow"><span class="tag">'+title+'</span>'+add+'</div>'}
function footer(link,title,id){return '<div class="footrow">'+link+nav(title,id)+'</div>'}
function speaker(name,line,pic,reply=false){
 const heads={0:[2.55,59,15],2:[1.88,54,22],3:[4.23,47.6,13.5],23:[4.05,56,13.6],4:[2.46,35,37],5:[1.62,43,29],6:[2.16,53,22],8:[3.45,53,14],9:[3.9,55,12],10:[3.9,48,12],12:[2.03,48,29],14:[4.08,58.2,10.4],15:[2.26,61,19],17:[3.25,50,15],19:[2.78,44,19],20:[2.67,57,34]};
 let [scale,x,y]=reply?heads[route[i].guest]:[1,50,50];
 return '<div class="speech '+(reply?'reply':'')+'"><div class="portrait"><img alt="" src="'+pic+'" style="--scale:'+scale+';--faceX:-'+x+'%;--faceY:-'+y+'%'+'"></div><div><b class="byline">'+name+'</b><p>'+line+'</p></div></div>'
}
function enter(num){
 if(num<0||num>=n||num>solved)return;
 i=num;mode('talk');let r=route[i];talk=Math.min(1.76,.67+r.lines[0].length*.015);if(calm)talk=0;
 render('<article class="card conversation" style="--say:'+talk+'s">'+speaker('Кикимора',r.lines[0],'town/kika.webp')+speaker(r.who,r.lines[1],'cast/'+r.guest+'.webp?art=17e',true)+footer(i<solved?small('К заданию','quiz'):small('Ещё раз','speak'),i<solved?'К факту':'К заданию',i<solved?'reward':'quiz')+'</article>')
}
function field(){return panel.querySelector('.exercise')}
function hint(str,err=true){let node=$('#feedback');if(node){node.textContent=str;node.classList.toggle('info',!err)}}
function task(){
 mode('quiz');let r=route[i];done.clear();run=[];count=r.start??r.min??1;
 render('<article class="card puzzle">'+head('Задание '+fmt(i+1),small('Диалог','speak'))+'<h2>'+r.ask+'</h2><div class="exercise"></div><p class="hint" id="feedback" role="status"></p></article>');
 const f=field();
 if(Activities.has(r.kind)){
   let finished=false;
   Activities.mount(f,r,calm,()=>{if(finished||view!=='quiz')return;finished=wait=true;later(win,810)},hint,small,later)
 }else if(r.kind==='pick'){
  f.innerHTML=r.answers.map((ans,k)=>'<button class="choice" data-pick="'+k+'"><span class="num">'+'АБВ'[k]+'</span>'+ans+'</button>').join('')
 }else if(r.kind==='count'){
  f.innerHTML='<div class="counter"><button class="iconbtn" aria-label="Уменьшить" data-inc="-1">−</button><output></output><button class="iconbtn" aria-label="Увеличить" data-inc="1">+</button></div>'+footer(small('Подсказка','hint'),'Проверить','count');
  showCount()
 }else if(r.kind==='tiles')tiles();
 else if(r.kind==='match')pairs();
 else if(r.kind==='echo'){
  f.innerHTML='<div class="slots" style="--cols:4"></div><div class="pads">'+r.pads.map((s,k)=>'<button class="pad" data-pad="'+k+'"><b>'+(k+1)+'</b>'+s+'</button>').join('')+'</div><div class="footrow">'+small('Показать ритм','rhythm')+small('Сбросить','reset')+'</div>';beats([]);sampling=true;later(()=>{sampling=false;playPattern()},350)
 }
 if(focused)f.querySelector('button:not(:disabled)')?.focus({preventScroll:true});
}
function showCount(){
 let r=route[i];$('.counter output').textContent=count;
 for(let b of field().querySelectorAll('button[data-inc]'))b.disabled=b.dataset.inc<0?count<=r.min:count>=r.max
}
function tiles(){
 let r=route[i];field().innerHTML='<div class="slots" style="--cols:'+r.pieces.length+'">'+r.pieces.map((p,k)=>'<div class="slot '+(run[k]!=null?'active':'')+'">'+(run[k]!=null?r.pieces[run[k]]:k+1)+'</div>').join('')+'</div>'+
 '<div class="tiles" style="--cols:'+r.pieces.length+'">'+r.pieces.map((s,k)=>'<button class="tile" data-tile="'+k+'" '+(run.includes(k)?'disabled':'')+'>'+s+'</button>').join('')+'</div><div class="footrow">'+small('Подсказка','hint')+small('Сбросить','reset')+'</div>'
}
function pairs(){
 let r=route[i];field().innerHTML='<div class="pairs">'+r.solution.map((p,k)=>{let found=done.has(k),open=found||run.includes(k),type=r.patterns[p];return '<button aria-label="Плитка '+(k+1)+(open?', '+({flower:'цветок',heart:'сердце',leaf:'лист',lock:'замок',key:'ключ'})[type]:'')+'" data-pair="'+k+'" class="match '+(found?'done':open?'open':'')+'" '+(open?'disabled':'')+'>'+(open?icon(type):'?')+'</button>'}).join('')+'</div><div class="footrow"><b class="tag">Пар '+done.size/2+' из 3</b>'+small('Подсказка','hint')+'</div>'
}
function beats(seq){
 let r=route[i];$('.slots').innerHTML=r.solution.map((p,k)=>'<div class="slot '+(k<seq.length?'active':'')+'">'+(k<seq.length?seq[k]+1:'·')+'</div>').join('')
}
function flash(k){
 let b=panel.querySelector('[data-pad="'+k+'"]');if(!b)return;b.classList.add('flash');Song.tap(k,i===2);
 queue.push(setTimeout(()=>b.classList.remove('flash'),246))
}
function playPattern(){
 if(wait||sampling||view!=='quiz'||route[i].kind!=='echo')return;clearTimers();
 let sequence=route[i].solution;run=[];sampling=true;beats([]);Song.hush();hint('Запомни порядок огоньков',false);
 sequence.forEach((k,j)=>queue.push(setTimeout(()=>{flash(k);beats(sequence.slice(0,j+1))},j*506)));
 queue.push(setTimeout(()=>{sampling=false;hint('Теперь твоя очередь',false);beats([])},sequence.length*506+363))
}
function error(node){
 Song.fx('oops');hint(route[i].hint);if(node){node.classList.remove('wrong');void node.offsetWidth;node.classList.add('wrong');later(()=>node.classList.remove('wrong'),620)}
}
function answer(b){
 if(wait||view!=='quiz')return;
 const r=route[i],d=b.dataset;
 if(d.pick!=null){
    if(+d.pick!==r.solution){error(b);b.setAttribute('aria-invalid',true);return}
    win();return
 }
 if(d.inc){count=clamp(count+Number(d.inc),r.min,r.max);showCount();hint('');return}
 if(d.tile!=null){
   let k=+d.tile;if(run.includes(k))return;run.push(k);Song.fx('click',run.length);tiles();
   if(run.length<r.solution.length)return;
   wait=true;
   if(run.every((el,j)=>el===r.solution[j])){later(win,450);return}
   error($('.slots'));later(()=>{run=[];wait=false;tiles()},1150);return
 }
 if(d.pair!=null){
    let k=+d.pair;if(done.has(k)||run.includes(k))return;
    run.push(k);Song.fx('click',k);pairs();if(run.length===1)return;
    let [a,b]=run;wait=true;
    if(r.solution[a]===r.solution[b]){
       done.add(a);done.add(b);run=[];wait=false;hint('');pairs();if(done.size===r.solution.length){wait=true;later(win,450)}
    }else{later(()=>{run=[];wait=false;pairs()},820)}
    return
 }
 if(d.pad!=null){
    if(sampling)return;
    clearTimers();for(let e of panel.querySelectorAll('.pad'))e.classList.remove('flash');
    let k=+d.pad;flash(k);run.push(k);beats(run);hint('');
    if(run.some((v,j)=>v!==r.solution[j])){error($('.slots'));run=[];wait=true;later(()=>{wait=false;beats([])},770);return}
    if(run.length===r.solution.length){wait=true;later(win,500)}
 }
}
function win(){
 if(view!=='quiz')return;
 if(i===solved){solved+=1;memo('earned',solved)}
 reward(true)
}
function reward(fresh=false){
 if(i>=solved)return;
 const r=route[i];mode('reward');answered=t;
 if(fresh)Song.cue(i);
 render('<article class="card reward"><div class="headrow"><button class="collected" data-act="playnote" aria-label="Послушать звук '+r.sound+'">'+icon('note')+' '+r.sound+'</button><span class="tag">'+fmt(i+1)+' / '+n+'</span></div><h2>'+r.title+'</h2><p>'+r.fact+'</p>'+footer('<a target="_blank" rel="noopener noreferrer" href="'+r.link+'">Источник ↗</a>',i===n-1?'Вся мелодия':'Дальше',i===n-1?'finish':'travel')+'</article>')
}
function ending(play=true){
 if(solved!==n)return;i=n-1;mode('end');
 render('<article class="card final">'+head('Все 15 звуков собраны')+'<h2>Вот как поёт Тюмень!</h2><p>«Капля, хлопки, перезвон… А последнее „гав“ — моё!» — радуется Мотя.</p><div class="footrow">'+small('Все места','atlas')+nav('Послушать','playall')+'</div><div class="footrow">'+small('Новая игра','again')+'<a href="https://aysad26.github.io/svetlaya-nechist/" target="_blank" rel="noopener">К героям книг ↗</a></div></article>');
 if(play&&Song.on)Song.final()
}
function walk(automatic=true){
 if(view!=='reward'||solved<=i||i===n-1)return;
 const pointer=drag;
 from=i;mode('travel');drag=pointer;pos=from;target=from+(automatic?1:0);auto=automatic;dist=0;
 travel.innerHTML='<div class="trail"><span>Дальше — '+route[i+1].place+'<small hidden></small></span><button data-act="auto" class="go"></button></div>';
 travel.querySelector('button').onclick=()=>{auto=!auto;target=auto?from+1:pos;updateTrail()};
 updateTrail();Town.prime(from+1);Town.prime(from+2);
}
function updateTrail(){
 let tip=travel.querySelector('small');tip.hidden=auto;tip.textContent=Town.portrait?'Веди пальцем влево':'Прокручивай колесо мыши или жми →';
 let btn=travel.querySelector('button');btn.innerHTML=auto?'Остановиться':'Идти дальше'+icon('arrow');
 btn.setAttribute('aria-label',auto?'Остановить шаг и идти прокруткой':'Идти автоматически');
}
function go(step){
 if(guide.open||view==='intro'||view==='end')return;
 if(view==='reward'&&step>0&&age>.32&&i<n-1)walk(false);
 if(view!=='travel')return;
 auto=false;updateTrail();
 target=clamp(target+step,from,from+1);dirty=true;
}
function sound(want){
 let ok=Song.toggle(want);initAudio=true;pref=ok?'1':'0';memo('music',pref);$('#music').setAttribute('aria-pressed',ok);$('#music').setAttribute('aria-label',ok?'Выключить музыку':'Включить музыку');$('#music').title=ok?'Выключить музыку':'Включить музыку';if(want&&!ok)toast('Звук недоступен, но все задания можно пройти без него')
}
function wake(){if(!initAudio&&pref!=='0')sound(true)}
function drawGuide(){
 $('#notes').textContent='Собрано звуков '+solved+' из '+n+'. '+(solved<n?'Открывай новые места по порядку.':'Можно вернуться в любое место.');
 $('#places').innerHTML=route.map((item,j)=>'<button type="button" class="'+(j===i?'current':'')+'" data-stop="'+j+'" '+(j>solved?'disabled':'')+'><span>'+fmt(j+1)+'</span>'+item.place+(j<solved?icon('note'):'')+'</button>').join('');
 $('#calm').textContent=calm?'Включить движение':'Уменьшить движение';$('#restart').textContent='С начала';$('#restart').hidden=!solved;
}
function menu(){drawGuide();if(!guide.open)guide.showModal();guide.scrollTop=0}
function again(){
 if(!solved){guide.close();wake();enter(0);return}
 if(!guide.open)guide.showModal();
 $('#notes').textContent='Сейчас собрано звуков '+solved+' из 15. Начать заново и сбросить прогресс?';
 $('#places').innerHTML='<button data-reset="yes">Да, начать заново</button><button data-reset="no">Сохранить прогресс</button>';$('#restart').hidden=true
}
guide.addEventListener('close',()=>{dirty=true;last=performance.now()});
$('#closeGuide').onclick=()=>guide.close();
guide.onclick=e=>{
 if(e.target===guide){let box=guide.getBoundingClientRect();if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)guide.close();return}
 let b=e.target.closest('button');if(!b||b.disabled)return;
 if(b.dataset.stop!=null){
   let j=+b.dataset.stop;if(j>solved)return;
   guide.close();wake();enter(j)
 }else if(b.dataset.reset==='yes'){guide.close();memo('earned',0);solved=0;wake();enter(0)}
 else if(b.dataset.reset==='no')guide.close()
};
function setCalm(){app.toggleAttribute('data-calm',calm);memo('calm',calm?'1':'0');dirty=true}
$('#calm').onclick=()=>{calm=!calm;setCalm();drawGuide()};
$('#restart').onclick=again;
$('#atlas').onclick=menu;$('#home').onclick=cover;
$('#music').onclick=()=>{sound(!Song.on);if(Song.on&&view==='end')Song.final()};
const actions={
 begin(){wake();enter(0)},resume(){wake();enter(solved)},result(){wake();ending()},again,
 speak(){enter(i)},quiz:task,reward(){reward()},travel(){walk(true)},finish:ending,
 hint(){hint(route[i].hint)},reset(){task()},rhythm:playPattern,
 count(){if(count===route[i].solution)win();else error($('.counter'))},
 playnote(){if(!Song.on)sound(true);Song.cue(i)},atlas:menu,playall(){if(!Song.on)sound(true);Song.final();toast('Пятнадцать огоньков · мелодия города')}
};
panel.onclick=e=>{let b=e.target.closest('button');if(!b||b.disabled||guide.open||b.closest('.toy'))return;
 let action=b.dataset.act;if(action&&actions[action])actions[action]();else answer(b)
};
document.addEventListener('keydown',e=>{
 if(e.key==='Tab')focused=true;
 if(guide.open)return;
 if(e.key==='Escape'){menu();return}
 if(view==='intro'&&e.key==='Enter'&&document.activeElement===document.body){e.preventDefault();panel.querySelector('button')?.click();return}
 if(view==='quiz'&&/^[1-6]$/.test(e.key)){let b=field()?.querySelectorAll('.choice,.pad,.tile,.match,.toy button')[+e.key-1];if(b&&!e.repeat)b.click();return}
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
    if(view==='quiz'&&route[i].kind==='count'){field().querySelector('[data-inc="'+(e.key==='ArrowRight'?1:-1)+'"]')?.click();return}
    e.preventDefault();go(e.key==='ArrowRight'?.107:-.107)
 }
 if(view==='travel'&&(e.code==='Space'||e.key==='Enter')&&document.activeElement!==travel.querySelector('button')){e.preventDefault();if(!e.repeat)travel.querySelector('button').click()}
});
document.addEventListener('pointerdown',()=>focused=false);
function down(e){
 if((view!=='travel'&&view!=='reward')||e.button!==0)return;
 if(view==='travel'){target=pos;auto=false;updateTrail()}
 canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,e.pointerId]
}
function shift(e){
 if(!drag||drag[2]!==e.pointerId)return;
 const dx=drag[0]-e.clientX,dy=drag[1]-e.clientY;
 let diff=Math.abs(dx)>Math.abs(dy)?dx:dy;if(!diff)return;
 go(diff/(Town.width*(Town.portrait?1.02:.76)));drag=[e.clientX,e.clientY,e.pointerId]
}
canvas.onpointerdown=down;canvas.onpointermove=shift;canvas.onpointercancel=canvas.onlostpointercapture=canvas.onpointerup=()=>drag=null;
window.addEventListener('wheel',e=>{
 if(e.ctrlKey||guide.open||e.target.closest('.card')&&e.target.closest('.card').scrollHeight>e.target.closest('.card').clientHeight)return;
 const d=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;
 if(d&&(view==='travel'||view==='reward')){e.preventDefault();go(d*(e.deltaMode===1?19:e.deltaMode===2?590:1)/(Town.portrait?690:1100))}
},{passive:false});
function draw(){
 Town.draw({view,pos,i,t,age,calm,move,solved,dist,talk,elapsed:t-answered});
}
function update(now){
 requestAnimationFrame(update);
 if(!ready||document.hidden||guide.open)return;
 let dt=Math.min(.08,(now-last)/1000);
 if(last&&dt<(view==='travel'?1/65:1/32)&&!dirty)return;
 last=now;t+=dt;age=t-start;
 if(view==='travel'){
   const gap=target-pos;
   const space=Town.geometry('talk');
   const stride=space.stride/space.world*1200;
   const rtime=calm?.28:stride/444;
   let v=Math.sign(gap)*Math.min(1/rtime,Math.abs(gap)*11);
   let step=Math.sign(gap)*Math.min(Math.abs(gap),Math.abs(v)*dt);
   if(Math.abs(gap)<.0011)step=gap;
   pos=clamp(pos+step,from,from+1);
   dist=(pos-from)*stride;
   move+=((Math.min(1,Math.abs(step/Math.max(.001,dt))*rtime))-move)*Math.min(1,dt*13);
   if(pos>=from+1-.00003){enter(from+1)}
 }else if(calm&&!dirty)return;
 draw();dirty=false;
}
function resize(){Town.fit();dirty=true;if(ready){draw();canvas.classList.add('painted')}}
window.addEventListener('walkimage',()=>{dirty=true});
window.addEventListener('resize',resize);window.visualViewport?.addEventListener('resize',resize);
document.addEventListener('visibilitychange',()=>{last=0;Song.pause(document.hidden);dirty=true});
app.toggleAttribute('data-calm',calm);cover();requestAnimationFrame(update);
Town.ready.then(()=>{ready=true;resize();Town.prime(1);document.fonts.ready.then(resize)}).catch(()=>toast('Не все рисунки загрузились. Обнови страницу.'));
})();
