const $=q=>document.querySelector(q), $$=q=>Array.from(document.querySelectorAll(q)), root=document.documentElement;
const mobile=matchMedia('(max-width:760px)');
const menu=$('#menu');function menuOpen(v){$('nav').classList.toggle('open',v);menu.setAttribute('aria-expanded',v);menu.textContent=v?'×':'☰'}
menu.onclick=()=>menuOpen(!$('nav').classList.contains('open'));$('nav').onclick=()=>menuOpen(false)
let pause=matchMedia('(prefers-reduced-motion: reduce)').matches;
function motion(){root.classList.toggle('paused',pause);let b=$('#motion');b.textContent=pause?'▶':'Ⅱ';b.setAttribute('aria-label',b.title=pause?'Включить анимацию':'Остановить анимацию')}
motion();$('#motion').onclick=()=>{pause=!pause;motion();depth()}
$$('.clouds').forEach(el=>{el.innerHTML=[0,1,2,3].map((n)=>'<svg style="top:'+([6,36,13,51][n])+'%;animation-delay:-'+[14,36,66,92][n]+'s"><use href="#cloud"/></svg>').join('')})
$('.sparkles').innerHTML=[[25,10],[69,43],[26,47],[60,5],[90,8],[6,9],[73,58],[32,65]].map(([x,y],i)=>'<i style="left:'+x+'%;top:'+y+'%;animation-delay:-'+i*.7+'s;color:'+['#e94824','#ef992c','#00675e'][i%3]+'">'+(i%2?'✧':'✦')+'</i>').join('')
const layers=$$('[data-depth]');function depth(){for(let el of layers){let r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)continue;let p=(innerHeight-2*r.top-r.height)/(innerHeight+r.height);el.style.setProperty('--y',Math.min(1,Math.max(-1,p))*Number(el.dataset.depth)*(mobile.matches?.38:1)+'px')}}
let waiting=false;function onScroll(){if(!waiting){waiting=true;requestAnimationFrame(()=>{depth();waiting=false})}}
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);depth()
const n2=n=>String(n).padStart(2,'0'),colors=['#f9b344','#e96640','#97cdbe','#ffd46e','#7cc9be','#ed9978']
let current=4,alt=false;const cast=$('#cast'),bio=$('#bio')
let actors=people.map(([name],i)=>{let b=document.createElement('button');b.className='actor';b.style.setProperty('--bg',colors[i%6]);b.innerHTML='<img src="'+i+'.webp" alt="'+name+'">';b.onclick=()=>select(i);cast.append(b);return b})
function select(i){current=(i+22)%22;alt=false;actors.forEach((b,j)=>{let d=(j-current+33)%22-11,abs=Math.abs(d);b.style.setProperty('--d',Math.max(-3,Math.min(3,d)));b.style.setProperty('--s',[1,.74,.51][abs]||.3);b.style.setProperty('--alpha',abs>2?0:1);b.style.zIndex=5-abs;b.style.pointerEvents=abs>2?'none':'auto';b.setAttribute('aria-hidden',abs>2);b.tabIndex=abs>1?-1:0;b.firstChild.src=''+j+'.webp'})
let [name,role,copy]=people[current];$('#heroes .controls span').textContent=n2(current+1)+' / 22';bio.innerHTML='<h3>'+name+'</h3><b>'+role+'</b><p>'+copy+'</p>'
if(current===14||current===8){let btn=document.createElement('button');btn.textContent=current===14?'Увидеть лису':'Позвать голубицу';btn.onclick=()=>{alt=!alt;let fox=current===14;actors[current].firstChild.src=''+(alt?(fox?34:25):current)+'.webp';btn.textContent=alt?(fox?'Вернуть девушку':'Вернуть русалку'):(fox?'Увидеть лису':'Позвать голубицу')};bio.append(btn)}
if(!pause)bio.animate([{opacity:.1,translate:'0 8px'},{opacity:1,translate:'0 0'}],{duration:380})}
function pair(sel,go){let [l,r]=$$(sel+' button');l.onclick=()=>go(-1);r.onclick=()=>go(1)}
function swipe(el,cb){let x,y;el.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});el.addEventListener('touchend',e=>{let dx=e.changedTouches[0].clientX-x;if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(e.changedTouches[0].clientY-y))cb(dx<0?1:-1)})}
select(4);pair('#heroes .controls',d=>select(current+d));swipe(cast,d=>select(current+d))
const places=[[86,16,'Мост Влюблённых','Здесь Хранитель мирит влюблённых. Он мечтает о морозе, когда люди сами потянутся друг к другу за теплом.'],[42,24,'Река Тура','Летом Руська плавает в Туре. Зимой у русалки вместо хвоста появляются крылья. Присмотритесь к белой голубице!'],[16,76,'Сквер сибирских кошек','Золотые котята так смирно сидят на каменных тумбах. Но стоит зазеваться, и вот уже два рыжих хвоста уносят один чебурек.'],[51,39,'Цветной бульвар','За колесом обозрения отыщите фонтан «Времена года». В первой повести у рыжей девицы есть вопросы ко всем четырём изваяниям.'],[13,17,'Профсоюзный мост','У этого моста тоже есть Хранитель. Зовут его Бродник, и с ним лучше не заводить разговор о бывших возлюбленных.']]
const map=$('#map'),pan=$('.pan'),locationInfo=$('.location'),pinCoords=[[84,23],[35,29],[14,77],[50,44],[12,21]],guides=[2,8,7,1,13];
const stops=document.createElement('div')
stops.className='stops'
pan.before(stops)
const bubble=document.createElement('div')
bubble.className='bubble'
map.append(bubble)
let pos=0
let pins=places.map(([, ,name],i)=>{
 const [x,y]=pinCoords[i],pin=document.createElement('button'),stop=document.createElement('button')
 pin.className='pin'
 pin.style.left=x+'%';pin.style.top=y+'%'
 pin.setAttribute('aria-label',name)
 pin.innerHTML='<span>'+(i+1)+'</span>'
 pin.onclick=stop.onclick=()=>place(i)
 stop.innerHTML='<span>'+n2(i+1)+'</span>'+name
 stops.append(stop);map.append(pin)
 return pin
})
function place(i,first=false){
 pos=(i+places.length)%places.length
 pins.forEach((p,j)=>{for(let el of [p,stops.children[j]]){el.classList.toggle('active',pos===j);el.setAttribute('aria-pressed',j===pos)}})
 let [x,y]=pinCoords[pos],[,,name,desc]=places[pos]
 bubble.classList.toggle('west',x>55)
 bubble.style.left=x+'%';bubble.style.top=([23,17,77,50,48][pos])+'%'
 bubble.innerHTML='<img alt="" src="'+guides[pos]+'.webp"><div><h3>'+name+'</h3><p>'+desc+'</p></div>'
 $('#place').innerHTML='<small>'+n2(pos+1)+' / 05</small><h3>'+name+'</h3><p>'+desc+'</p>'
 pan.scrollTo({left:pan.scrollWidth*x/100-pan.clientWidth/2,behavior:first||pause?'instant':'smooth'})
 if(!pause&&!first)bubble.animate([{opacity:0,scale:.94},{opacity:1,scale:1}],{duration:280,easing:'ease-out'})
}
place(0,true);pair('.location',d=>place(pos+d))
map.querySelector('img').draggable=false
let drag=null,blockClick=false
pan.addEventListener('pointerdown',e=>{
 if(e.pointerType==='touch'||e.button!==0)return
 drag={x:e.clientX,offset:pan.scrollLeft};blockClick=false
})
pan.addEventListener('pointermove',e=>{
 if(!drag||pan.scrollWidth<=pan.clientWidth)return
 let diff=e.clientX-drag.x
 if(Math.abs(diff)>5){pan.setPointerCapture(e.pointerId);pan.scrollLeft=drag.offset-diff;blockClick=true}
})
for(let name of ['pointerup','pointercancel','lostpointercapture'])pan.addEventListener(name,()=>{drag=null;setTimeout(()=>blockClick=false,50)})
pan.addEventListener('click',e=>{if(blockClick)e.stopPropagation()},true)
new ResizeObserver(()=>place(pos,true)).observe(pan)
let page=0,changing=false;function showPage(){let step=mobile.matches?1:2;page-=page%step;$('#page').innerHTML=pages.slice(page,page+step).map((ps,i)=>'<article><b>'+(i?'Светлана Садырина':'Глава первая · Хранитель')+'</b>'+ps.map(p=>'<p>'+p+'</p>').join('')+'<small>'+(page+i+1)+'</small></article>').join('');let [l,r]=$$('#read button');l.disabled=page===0;r.disabled=page+step>=6;$('#read .controls span').textContent=(page+1)+(step>1?'–'+(page+2):'')+' / 6'}
function flip(d){let next=page+d*(mobile.matches?1:2);if(changing||next<0||next>=6)return;page=next;if(pause)return showPage();changing=true;let t=$('.turn');t.classList.toggle('reverse',d<0);t.classList.add('flipping');setTimeout(showPage,235);setTimeout(()=>{changing=false;t.classList.remove('flipping')},580)}
showPage();mobile.addEventListener('change',showPage);pair('#read .controls',flip);swipe($('.spread'),flip)
document.addEventListener('keydown',e=>{if(e.key==='Escape')menuOpen(false);if(!['ArrowLeft','ArrowRight'].includes(e.key))return;let d=e.key==='ArrowRight'?1:-1;if(e.target.closest('#read'))flip(d);if(e.target.closest('#heroes'))select(current+d);if(e.target.closest('#places'))place(pos+d)})
const books=[['Хранитель Моста влюблённых','hranitel-mosta-vlublennyh-72820127'],['Голубая кровь','golubaya-krov-73493738'],['По следам Кикиморы','po-sledam-kikimory-74697274'],['Бусечка, Кикимора и прочая нечисть','busechka-kikimora-i-prochaia-nechist-75180863']]
$('#shelf').innerHTML=books.map(([name,slug],i)=>'<a target="_blank" rel="noopener" href="https://www.litres.ru/book/svetlana-sadyrina/'+slug+'/"><img loading="lazy" src="'+(26+i)+'.webp" alt="'+name+'"><strong>'+(i===3?'Сборник из трёх повестей':name)+'</strong><span>Купить на Литрес ↗</span></a>').join('')

// Wings hinge at the two shoulders. Each instance has its own clip IDs.
function dove(id){
 const layer=(key,d,cls)=>'<clipPath id="'+id+key+'"><path d="'+d+'"/></clipPath><g class="'+cls+'"><image href="dove.webp" width="640" height="470" clip-path="url(#'+id+key+')"/></g>'
 return '<svg viewBox="-35 -50 750 560" role="img" aria-label="Голубица с розой">'+
 layer('far','M497 194L640 0V360H450Q470 225 497 194','farWing')+
 '<path fill="#fae9d8" d="M197 358Q277 296 343 268L388 301 340 370Z"/>'+
 layer('torso','M0 320L212 331Q307 356 376 288L356 234V89H485L502 191 530 210 499 229Q461 259 453 330L500 470H0Z','torso')+
 '<image href="rose.webp" x="508" y="194" width="144" height="85"/>'+
 layer('near','M0 0H352V243L378 289Q353 358 221 348L210 310H0Z','nearWing')+'</svg>'
}
$('.bird').innerHTML=dove('sky')
map.insertAdjacentHTML('beforeend','<div class="flock" aria-hidden="true">'+dove('water')+'</div>')
// Local gesture: axis, centre, reach, travel and period in seconds.
const gestures=[
 [1,.03,.35,.47,.10,.026,3.2],[0,.08,.51,.47,.5,.039,4.7],
 [1,.55,.19,.72,.56,.021,6.6],[0,.43,.13,.56,.37,.025,5.1],
 [0,.14,.29,.26,.38,.048,2.7],[1,.87,.39,.26,.33,.041,3.1],
 [0,.87,.68,.28,.39,.05,2.2],[1,.3,.38,.44,.56,.044,1.7],
 [1,.12,.8,.39,.31,.05,3.6],[0,.52,.09,.55,.39,.027,4.3],
 [1,.46,.23,.55,.39,.021,3.5],[0,.72,.49,.3,.29,.04,2.3],
 [0,.11,.21,.23,.34,.047,3.4],[1,.55,.24,.55,.48,.024,5.7],
 [1,.81,.39,.27,.25,.033,2.8],[0,.55,.16,.51,.31,.021,4.6],
 [0,.82,.59,.28,.43,.049,3.3],[0,.19,.32,.27,.32,.035,3.8],
 [1,.33,.35,.44,.37,.031,3.7],[1,.55,.29,.55,.54,.025,5.6],
 [0,.44,.08,.43,.28,.039,2.4],[0,.56,.14,.6,.35,.028,5.3]
]
const visible=new Set(),watch=new IntersectionObserver(entries=>entries.forEach(e=>e.isIntersecting?visible.add(e.target):visible.delete(e.target)))
const hosts=[$('.granny'),$('.kiki'),$('.keeper'),cast]
hosts.forEach(el=>watch.observe(el))
const cache=new WeakMap()
function prepare(el,id){
 let img=el.querySelector('img')
 if(!img.complete||!img.naturalWidth)return
 let state=cache.get(el)
 if(state&&state.src===img.src)return state
 let board=document.createElement('canvas'),s=Math.min(1,1050/Math.max(img.naturalWidth,img.naturalHeight))
 let w=board.width=Math.round(img.naturalWidth*s),h=board.height=Math.round(img.naturalHeight*s)
 let ctx=board.getContext('2d')
 ctx.drawImage(img,0,0,w,h)
 if(id===12){
  ctx.save();ctx.scale(w/1300,h/860)
  for(const [x,y,r] of [[1063,252,11],[1121,236,6]]){
   ctx.fillStyle='#499159';ctx.beginPath();ctx.ellipse(x,y,r*.79,r,-.42,0,7);ctx.fill()
   ctx.fillStyle='#102f40';ctx.beginPath();ctx.ellipse(x+1,y,r*.4,r*.89,-.42,0,7);ctx.fill()
   ctx.fillStyle='white';ctx.beginPath();ctx.arc(x+2,y-3,1.7,0,7);ctx.fill()
  }ctx.restore()
 }
 let canvas=el.querySelector('canvas')||document.createElement('canvas')
 canvas.width=w;canvas.height=h;canvas.setAttribute('aria-hidden','true')
 el.append(canvas)
 state={canvas,board,w,h,img,src:img.src,c:canvas.getContext('2d')}
 cache.set(el,state);return state
}
function blink(c,u){
 if(u<.28||u>.43)return
 c.fillStyle='#b4af50';c.strokeStyle='#352917';c.lineWidth=3.5
 for(let [mask,lid] of [['M275 139 Q300 118 326 111 Q329 144 302 146 Q284 147 275 139','M276 138 Q309 155 325 124'],['M357 106 Q380 97 398 98 Q397 122 382 123 Q365 125 357 106','M358 106 Q381 132 396 108']]){
 c.fill(new Path2D(mask));c.stroke(new Path2D(lid))
 }
}
function sigh(c,u){
 let f=(u-.32)/.34
 if(f<0||f>1)return
 c.save();c.translate(412+72*f,158-24*f);c.scale(.48+f,.48+f)
 c.strokeStyle='#fff9e8';c.lineCap='round';c.lineWidth=4;c.globalAlpha=Math.sin(f*Math.PI)
 c.stroke(new Path2D('M0 0 Q28 -2 32 -17 C36 -33 15 -31 21 -20 M9 9 Q30 11 44 0 M17 18 Q32 21 41 18'));c.restore()
}
const bell=x=>Math.abs(x)>=1?0:(1-x*x)**2
function paint(el,id,t){
 let state=prepare(el,id)
 if(!state)return
 let {canvas,board,w,h,img,c}=state
 canvas.hidden=false;img.style.opacity=0
 let [vertical,x,y,rx,ry,travel,duration]=id===34?[0,.22,.59,.37,.4,.05,3.4]:gestures[id]
 let u=(t/duration)%1,phase=u*Math.PI*2
 c.clearRect(0,0,w,h)
 let n=vertical?w:h,m=vertical?h:w,center=(vertical?y:x)*m
 let a=Math.floor(Math.max(0,center-(vertical?ry:rx)*m)),b=Math.round(center),z=Math.ceil(Math.min(m,center+(vertical?ry:rx)*m))
 if(id===2){
  let k=board.getContext('2d');k.clearRect(0,0,w,h);k.drawImage(img,0,0,w,h);k.save();k.scale(w/550,h/648);blink(k,u);k.restore()
 }
 // Keep both ends of each strip fixed. Move only the joint inside it.

 function strip(i,start,len,out,size){
  if(vertical)c.drawImage(board,i,start,1,len,i,out,1,size)
  else {c.drawImage(board,start,i,len,1,out,i,size,1)}
 }
 for(let i=0;i<n;i++){
 let f=i/n,weight=bell((f-(vertical?x:y))/(vertical?rx:ry))
 let gesture=Math.sin(phase-(id===1?8:id===0?4:1)*f)
 if(id===2)gesture=1-2*bell((u-.29)/.27)
 if(id===20||id===11)gesture=Math.sin(phase*3)*bell((u-.4)/.39)
 let shift=Math.round(weight*gesture*travel*m)
 if(Math.abs(shift)<.03){strip(i,0,m,0,m);continue}
 if(a)strip(i,0,a,0,a)
 strip(i,a,b-a,a,b-a+shift);strip(i,b,z-b,b+shift,z-b-shift)
 if(z<m)strip(i,z,m-z,z,m-z)
 }
 if(id===2){c.save();c.scale(w/550,h/648);sigh(c,u);c.restore()}
}
let lastTime=0,clock=0,active
function animate(now){
 requestAnimationFrame(animate)
 if(now-lastTime<40)return
 if(!pause)clock+=Math.min(80,now-lastTime)/1000
 lastTime=now
 let el=actors[current],id=alt?(current===14?34:25):current
 if(active!==el||el.dataset.pose!==String(id)){
  if(active){active.firstChild.style.opacity='';active.querySelectorAll('canvas,svg').forEach(node=>node.remove());cache.delete(active)}
  active=el;el.dataset.pose=id
  if(id===25){el.firstChild.style.opacity=0;el.insertAdjacentHTML('beforeend',dove('cast'))}
 }
 for(let [i,host] of hosts.entries()){
  if(!visible.has(host))continue
  let node=i===3?el:host,pose=i===3?id:i
  if(pose===25)continue
  if(pause&&cache.has(node))continue
  paint(node,pose,clock)
 }
}
requestAnimationFrame(animate)
