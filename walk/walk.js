(()=>{
"use strict";
const $=sel=>document.querySelector(sel),app=$('#app'),panel=$('#copy'),meter=$('#progress'),label=$('#stage-label'),guide=$('#guide'),travel=$('#travel'),credits=$('#credits'),alert=$('#toast'),canvas=$('#city');
const n=route.length, fmt=i=>String(i).padStart(2,'0'),clamp=(a,l,h)=>Math.min(h,Math.max(l,a));
const icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>',nav=(title,id='forward')=>'<button type="button" class="go" data-act="'+id+'">'+title+icon('arrow')+'</button>',small=(title,id)=>'<button class="sub" data-act="'+id+'">'+title+'</button>';
const db='tyumen.walk.sounds.1';
function memo(key,val){try{if(val===undefined)return localStorage.getItem(db+key);localStorage.setItem(db+key,String(val))}catch{}}
let solved=clamp(parseInt(memo('earned')||0,10)||0,0,n),pref=memo('music'),calm=memo('calm')===null?matchMedia('(prefers-reduced-motion: reduce)').matches:memo('calm')==='1';
let i=0,pos=0,view='intro',start=0,t=0,age=0,dist=0,talk=1.6,move=0,last=0,from=0,target=0,auto=false,drag=null,toastId,change=0,run=[],done=new Set(),wait=false,count=1,sampling=false,queue=[],ready=false,dirty=true,rest=0,answered=0,initAudio=false,focused=false,goAt=0;
let review=false,pickDialogue=false;
// One voice at a time, independent from the music switch. Only fetch audio on demand.
const Speech=(()=>{
 let cache=new Map(),serial=0,active=null,waiting=false;
 let enabled=memo('voice')!=='0';
 const button=$('#voice');
 function ui(){
  button.setAttribute('aria-pressed',enabled);
  const label=enabled?'Выключить голоса':'Включить голоса';
  button.title=label;button.setAttribute('aria-label',label)
 }
 function stop(){
   serial++;waiting=false;
   if(active){let a=active;active=null;a.source.onended=null;
    try{a.gain.gain.setTargetAtTime(.0001,a.ctx.currentTime,.006);a.source.stop(a.ctx.currentTime+.026)}catch{}}
   Song.duck(false);
   document.querySelectorAll('.voicing').forEach(el=>el.classList.remove('voicing'));
   const slow=panel.querySelector('.held');if(slow)slow.classList.remove('held');

   dirty=true
 }
 function get(k,ctx){
   if(!cache.has(k)){
     const base='voices/'+fmt(k)+'.mp3';
     const work=fetch(base).then(r=>{if(!r.ok)throw Error('HTTP '+r.status);return r.arrayBuffer()}).then(bytes=>ctx.decodeAudioData(bytes)).then(buffer=>{
       const a=buffer.getChannelData(0),step=Math.round(.024*buffer.sampleRate),shape=[];
       for(let x=0;x<a.length;x+=step){
         let energy=0;for(let l=x;l<Math.min(a.length,x+step);l++)energy+=a[l]*a[l];
         shape.push(clamp((Math.log10(.00005+Math.sqrt(energy/step))+2.1)*.72,0,1))
       }return {buffer,shape}
     }).catch(e=>{cache.delete(k);throw e});
     cache.set(k,work);if(cache.size>7)cache.delete(cache.keys().next().value);
   }
   return cache.get(k)
 }
 function playlist(ids,after=null){
   stop();if(!enabled){if(after)after();return}
   let ctx;try{ctx=Song.context()}catch{}
   let token=serial;const quiz=panel.querySelector('.conversation');
   const fail=()=>{if(token!==serial)return;stop();
     {toast('Звук не загрузился. Можно прочитать диалог.');if(after)after()}
   };
   if(!ctx)return fail();
   if(quiz&&ids.length>1){quiz.classList.add('held');quiz.style.setProperty('--say','0s')}
   const next=(j)=>{
     if(token!==serial)return;
     if(j===ids.length){stop();if(after)after();return}
     waiting=true;
     let timeout=setTimeout(fail,9500);
     get(ids[j],ctx).then(({buffer,shape})=>{
       clearTimeout(timeout);if(token!==serial)return;
       waiting=false;
       let source=ctx.createBufferSource(),gain=ctx.createGain();source.buffer=buffer;gain.gain.value=.96;
       source.connect(gain);gain.connect(ctx.destination);
       document.querySelectorAll('.voicing').forEach(el=>el.classList.remove('voicing'));
       if(j&&quiz)quiz.classList.remove('held');
       let el=panel.querySelectorAll('.speech')[j];
       if(el)el.classList.add('voicing');
       if(quiz){if(!j)talk=buffer.duration;else talk=Math.max(.01,age-.02)}
       const at=ctx.currentTime+(j?.14:.014);
       active={ctx,gain,source,shape,start:at,id:ids[j],j};
       source.onended=()=>{if(token!==serial)return;active=null;source.disconnect();gain.disconnect();next(j+1)};
       Song.duck(true);source.start(at);dirty=true;
       if(ids[j+1])get(ids[j+1],ctx).catch(()=>{});
       if(document.hidden)Song.pause(true);
     }).catch(()=>{clearTimeout(timeout);fail()})
   };next(0)
 }
 function pose(){
   if(!enabled||view!=='talk'&&view!=='end')return null;
   if(!active)return {mouth:0,q:waiting?-.02:3.2,guest:false,lip:null};
   let a=active,dt=Math.max(0,a.ctx.currentTime-a.start),k=dt/.024,idx=Math.floor(k),u=k-idx;
   let mouth=(a.shape[idx]||0)*(1-u)+(a.shape[idx+1]||0)*u;
   const answering=a.j>0||a.id===31;return {mouth:answering?0:mouth,q:answering?2.75+dt:2.33*dt/a.source.buffer.duration,guest:answering&&mouth>.12,lip:answering?mouth:null}
 }
 function scene(n){playlist([n*2+1,n*2+2])}
 function final(play){playlist([31],()=>{if(play&&Song.on&&view==='end')Song.final()})}
 button.onclick=()=>{
   enabled=!enabled;memo('voice',enabled?'1':'0');ui();
   if(!enabled){stop();if(view==='talk')talk=calm?0:Math.min(talk,age)}
   else if(view==='talk')enter(i,review);
   else if(view==='end'){Song.stopCoda();final(false)}
   else try{Song.context()}catch{}
   toast(enabled?'Голоса включены':'Голоса выключены')
 };
 ui();return {stop,pose,scene,final,get busy(){return !!active||waiting},get on(){return enabled}}
})();

function clearTimers(){for(const id of queue)clearTimeout(id);queue=[]}
function later(fn,ms){let old=change;queue.push(setTimeout(()=>{if(old===change)fn()},calm?Math.min(ms,180):ms))}
function toast(msg){alert.hidden=false;alert.textContent=msg;clearTimeout(toastId);toastId=setTimeout(()=>alert.hidden=true,2300)}
function mode(v){
 Speech.stop();if(v!=='talk'&&v!=='end')review=false;
 if(view==='end'&&v!=='end')Song.stopCoda();
 change++;clearTimers();measure=true;view=v;app.dataset.view=v;start=t;age=0;drag=null;wait=false;sampling=false;alert.hidden=true;dirty=true;
 if(v!=='travel'){move=0;auto=false;target=pos=i;dist=0}
 meter.hidden=v==='intro';credits.hidden=v!=='intro';travel.hidden=v!=='travel';panel.hidden=v==='travel';label.hidden=v==='intro'||v==='travel';label.textContent=route[i].place;
 app.toggleAttribute("data-water",i===6||i===7);Song.place(i);updateMeter();Town.prime(i);if(v!=='intro'){Town.prime(i+1);Town.prime(i-1)}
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
 '<h1>По Тюмени<span>с Кикиморой</span></h1><p>Пройди от Круглой бани до музыкальных часов и собери мелодию Тюмени.</p>'+
 '<div class="startblock">'+(solved&&solved<n?nav('Продолжить','resume')+small('С начала','again'):solved===n?nav('Моя мелодия','result')+small('Играть ещё','again'):nav('Пошли гулять','begin'))+'</div></div>')
}
function head(title,add=''){return '<div class="headrow"><span class="tag">'+title+'</span>'+add+'</div>'}
function footer(link,title,id){return '<div class="footrow">'+link+nav(title,id)+'</div>'}
// Square portrait window, independent of the full illustration's height.
// [centre x, centre y, diameter] in the same 256-unit space used in friends.js.
const portraitWindows={
  kika:[137,119,224],
  0:[151,47,120],17:[124,70,158],23:[160,63,116],20:[174,172,137],
  6:[116,61,122],19:[105,90,132],2:[127,69,124],8:[122,58,108],
  9:[142,51,102],12:[97,135,167],15:[130,58,130],4:[72,151,153],
  14:[160,54,98],3:[112,120,152],5:[111,118,215]
};
function speaker(name,line,pic,reply=false){
 const [cx,cy,diameter]=portraitWindows[reply?route[i].guest:'kika'];
 const pct=n=>(100*n/diameter).toFixed(3)+'%';
 const crop='width:'+pct(256)+';left:'+pct(diameter/2-cx)+';top:'+pct(diameter/2-cy);
 return '<div class="speech '+(reply?'reply':'')+'"><div class="portrait"><img alt="" draggable="false" src="'+pic+'" style="'+crop+'"></div><div><b class="byline">'+name+'</b><p>'+line+'</p></div></div>'
}
function enter(num,listen=false){
 if(num<0||num>=n||num>solved&&!listen)return;
 review=listen;
 i=num;mode('talk');let r=route[i];talk=Math.min(1.76,.67+r.lines[0].length*.015);if(calm)talk=0;
 render('<article class="card conversation" style="--say:'+talk+'s">'+speaker('Кикимора',r.lines[0],'town/kika.webp')+speaker(r.who,r.lines[1],'cast/'+r.guest+'.webp?art=17e',true)+footer('<div class="replayBox">'+small('Ещё раз','speak')+(review?small('К списку','allLines'):i<solved?small('К заданию','quiz'):'')+'</div>',review?(i===n-1?'Финал':'Дальше'):i<solved?'К факту':'К заданию',review?'nextLine':i<solved?'reward':'quiz')+'</article>');
 Speech.scene(i)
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
const patternNames={leaf:'зелёный листок',flower:'алый цветок',heart:'золотое сердечко'};
function pairs(){
 const r=route[i];
 field().innerHTML='<div class="pairs">'+r.solution.map((p,k)=>{
   const found=done.has(k),open=found||run.includes(k),type=r.patterns[p];
   const label='Плитка '+(k+1)+(open?', '+patternNames[type]:'')+(found?', пара найдена':'');
   const face=open?icon(type):'<span class="mystery" aria-hidden="true">?</span>';
   return '<button type="button" aria-label="'+label+'" data-pair="'+k+'" class="match'+(found?' done':open?' open':'')+'"'+(open?' data-pattern="'+type+'" disabled':'')+'>'+face+'</button>'
 }).join('')+'</div><div class="footrow"><b class="tag">Пар '+done.size/2+' из 3</b>'+small('Подсказка','hint')+'</div>'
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
function ending(play=true,preview=false){
 if(solved!==n&&!preview)return;i=n-1;review=preview;mode('end');
 render('<article class="card final">'+head(preview?'Мотя · Финал прогулки':'Все 15 звуков собраны')+'<h2>Вот как поёт Тюмень!</h2><p>«Капля, хлопки, перезвон… А последнее „гав“ — моё!» — радуется Мотя.</p><div class="footrow">'+small('К диалогам','allLines')+nav('Послушать','playall')+'</div><div class="footrow">'+(review?small('На обложку','toCover'):small('Новая игра','again'))+'<a href="https://aysad26.github.io/svetlaya-nechist/" target="_blank" rel="noopener">К героям книг ↗</a></div></article>');
 if(play)Speech.final(true)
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
 const btn=$('#listenAll');btn.hidden=false;
 btn.innerHTML=pickDialogue?icon('map')+'К маршруту':icon('voiceIcon')+'Все диалоги';
 guide.querySelector('h2').textContent=pickDialogue?'Диалоги героев':'Маршрут';
 if(pickDialogue){
  $('#notes').textContent=Speech.on?'Прогресс в игре сохранится.':'Звук реплик выключен. Прогресс в игре сохранится.';
  $('#places').innerHTML=route.map((r,j)=>'<button type="button" class="'+(j===i?'current':'')+'" data-dialogue="'+j+'"><span>'+fmt(j+1)+'</span><b>'+r.who+'<small class="who">'+r.place+'</small></b></button>').join('')+'<button type="button" data-dialogue="15"><span>♫</span><b>Мотя<small class="who">Финал прогулки</small></b></button>';
  $('#calm').textContent=calm?'Включить движение':'Уменьшить движение';$('#restart').hidden=true;return
 }
 $('#notes').textContent='Собрано звуков '+solved+' из '+n+'. '+(solved<n?'Открывай новые места по порядку.':'Можно вернуться в любое место.');
 $('#places').innerHTML=route.map((item,j)=>'<button type="button" class="'+(j===i?'current':'')+'" data-stop="'+j+'" '+(j>solved?'disabled':'')+'><span>'+fmt(j+1)+'</span>'+item.place+(j<solved?icon('note'):'')+'</button>').join('');
 $('#calm').textContent=calm?'Включить движение':'Уменьшить движение';$('#restart').textContent='С начала';$('#restart').hidden=!solved;
}
function menu(){Speech.stop();Song.stopCoda();pickDialogue=false;drawGuide();if(!guide.open)guide.showModal();guide.scrollTop=0}
function again(){
 Speech.stop();$('#listenAll').hidden=true;pickDialogue=false;guide.querySelector('h2').textContent='Новая игра';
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
 if(b.dataset.dialogue!=null){
   const z=+b.dataset.dialogue;guide.close();wake();if(z===n)ending(true,true);else enter(z,true);return
 }
 if(b.dataset.stop!=null){
   let j=+b.dataset.stop;if(j>solved)return;
   guide.close();wake();enter(j)
 }else if(b.dataset.reset==='yes'){guide.close();memo('earned',0);solved=0;wake();enter(0)}
 else if(b.dataset.reset==='no')guide.close()
};
function setCalm(){app.toggleAttribute('data-calm',calm);memo('calm',calm?'1':'0');dirty=true}
$('#listenAll').onclick=()=>{pickDialogue=!pickDialogue;drawGuide();guide.scrollTop=0};
$('#calm').onclick=()=>{calm=!calm;setCalm();drawGuide()};
$('#restart').onclick=again;
$('#atlas').onclick=menu;$('#home').onclick=cover;
$('#music').onclick=()=>{sound(!Song.on);if(Song.on&&view==='end'&&!Speech.busy)Song.final()};
const actions={
 begin(){wake();enter(0)},resume(){wake();enter(solved)},result(){wake();ending()},again,
 speak(){enter(i,review)},nextLine(){if(i===n-1)ending(true,true);else enter(i+1,true)},allLines(){menu();pickDialogue=true;drawGuide()},toCover:cover,quiz:task,reward(){reward()},travel(){walk(true)},finish:ending,
 hint(){hint(route[i].hint)},reset(){task()},rhythm:playPattern,
 count(){if(count===route[i].solution)win();else error($('.counter'))},
 playnote(){if(!Song.on)sound(true);Song.cue(i)},atlas:menu,playall(){Song.stopCoda();if(!Song.on&&!Speech.on)sound(true);Speech.final(true)}
};
panel.onclick=e=>{let b=e.target.closest('button');if(!b||b.disabled||guide.open||b.closest('.toy'))return;
 let action=b.dataset.act;if(action&&actions[action])actions[action]();else answer(b)
};
document.addEventListener('keydown',e=>{
 if(!ready)return;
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
// Card entrance animations are transforms. Read the layout box only on
// content or viewport changes, so a new speaker never makes the street bob.
let bounds=null,measure=true;
function measureAgain(){measure=dirty=true}
if(window.ResizeObserver){
 const layout=new ResizeObserver(measureAgain);
 [panel,travel,label].forEach(el=>layout.observe(el))
}
function draw(){
 if(measure){
   measure=false;
   bounds=null;
   if(Town.portrait&&Town.width<=600&&view!=='intro'){
     const moving=view==='travel';
     const bottom=(moving?travel:panel).offsetTop;
     const top=moving?Town.height*.10:label.offsetTop+label.offsetHeight;
     if(bottom>top)bounds={top,bottom}
   }
 }
 Town.draw({view,pos,i,t,age,calm,move,solved,dist,talk,elapsed:t-answered,voice:Speech.pose(),bounds});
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
function resize(){Town.fit();measureAgain();if(ready){draw();canvas.classList.add('painted')}}
window.addEventListener('walkimage',()=>{dirty=true});
window.addEventListener('resize',resize);window.visualViewport?.addEventListener('resize',resize);
document.addEventListener('visibilitychange',()=>{last=0;Song.pause(document.hidden);dirty=true});
app.toggleAttribute('data-calm',calm);
// A direct review link still opens the list, never over the loading screen.
function showVoices(){
 if(ready&&!guide.open&&location.hash==='#voices'){menu();pickDialogue=true;drawGuide()}
}
window.addEventListener('hashchange',showVoices);

// Fetch the images used on the cover and the initial dialogue. Later stops and
// audio are primed by the normal route logic, outside this critical path.
async function decodePicture(img){
 if(typeof img.decode==='function')await img.decode();
 else if(!img.complete)await new Promise((resolve,reject)=>{
   img.addEventListener('load',resolve,{once:true});
   img.addEventListener('error',reject,{once:true})
 });
 if(!img.naturalWidth)throw Error('Image failed: '+img.src)
}
async function boot(){
 const jobs=Town.illustrations().map(decodePicture);
 if(document.fonts){
   for(const desc of ['400 24px Rubik','600 18px Golos']){
     jobs.push(document.fonts.load(desc,'Тюмень').then(faces=>{
       if(!faces.length)throw Error('Missing typeface: '+desc)
     }))
   }
 }
 let complete=0;
 const total=jobs.length+1;
 await Promise.all(jobs.map(work=>work.then(()=>WalkLoader.progress(++complete,total))));
 if(document.fonts)await document.fonts.ready;
 // The first frame must already be opaque and painted underneath the wheel.
 cover();Town.fit();draw();canvas.classList.add('painted');
 await new Promise(resolve=>requestAnimationFrame(resolve));
 WalkLoader.progress(total,total);
 requestAnimationFrame(now=>{
   ready=true;last=now;
   app.removeAttribute('aria-busy');app.removeAttribute('inert');
   WalkLoader.finish(showVoices);requestAnimationFrame(update)
 })
}
boot().catch(error=>{
 console.error('Не удалось подготовить прогулку',error);
 WalkLoader.fail()
});
})();
