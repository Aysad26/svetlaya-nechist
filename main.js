const $=q=>document.querySelector(q), $$=q=>Array.from(document.querySelectorAll(q)), root=document.documentElement;
const mobile=matchMedia('(max-width:760px)');
const menu=$('#menu');function menuOpen(v){$('nav').classList.toggle('open',v);menu.setAttribute('aria-expanded',v);menu.textContent=v?'×':'☰'}
menu.onclick=()=>menuOpen(!$('nav').classList.contains('open'));$('nav').onclick=()=>menuOpen(false)
let pause=matchMedia('(prefers-reduced-motion: reduce)').matches;
function motion(){root.classList.toggle('paused',pause);let b=$('#motion');b.setAttribute('aria-pressed',String(pause));b.setAttribute('aria-label',b.title=pause?'Включить анимацию':'Остановить анимацию')}
document.body.append($('#motion'));motion();$('#motion').onclick=()=>{pause=!pause;motion();depth()}
$$('.clouds').forEach(el=>{el.innerHTML=[0,1,2,3].map((n)=>'<svg style="top:'+([6,36,13,51][n])+'%;animation-delay:-'+[14,36,66,92][n]+'s"><use href="#cloud"/></svg>').join('')})
$('.sparkles').innerHTML=[[25,10],[69,43],[26,47],[60,5],[90,8],[6,9],[73,58],[32,65]].map(([x,y],i)=>'<i style="left:'+x+'%;top:'+y+'%;animation-delay:-'+i*.7+'s;color:'+['#e94824','#ef992c','#00675e'][i%3]+'">'+(i%2?'✧':'✦')+'</i>').join('')
const layers=$$('[data-depth]');function depth(){if(innerWidth<=960){const btn=$('#motion'),r=btn.getBoundingClientRect();btn.classList.toggle('reading',Array.from(document.querySelectorAll('#world .text,#bio > *, .location,#read .spread,#shelf')).some(el=>{let b=el.getBoundingClientRect();return b.right>r.left-10&&b.top<r.bottom+12&&b.bottom>r.top-12}))}else $('#motion').classList.remove('reading');if(pause)return;for(let el of layers){let r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)continue;let p=(innerHeight-2*r.top-r.height)/(innerHeight+r.height);el.style.setProperty('--y',Math.min(1,Math.max(-1,p))*Number(el.dataset.depth)*(mobile.matches?.38:1)+'px')}}
let waiting=false;function onScroll(){if(!waiting){waiting=true;requestAnimationFrame(()=>{depth();waiting=false})}}
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);depth()
for(let btn of document.querySelectorAll('.controls button,.location button,.up')){
 const rotate=btn.classList.contains('up')?-90:btn.textContent==='←'?180:0
 btn.innerHTML='<svg aria-hidden="true" viewBox="0 0 32 32"><path transform="rotate('+rotate+' 16 16)" stroke-width="2.6" d="M5 16H27M17.5 6L27.5 16L17.5 26" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"/></svg>'
}
const n2=n=>String(n).padStart(2,'0')
// Support a direct link to any of the 22 portraits.
const requestedHero=Number(new URLSearchParams(location.search).get('hero'))
let current=Number.isInteger(requestedHero)&&requestedHero>=1&&requestedHero<=people.length?requestedHero-1:0,alt=false
const cast=$('#cast'),bio=$('#bio')
const portraitURL=i=>i===0?'sled.webp':i+'.webp'
const actors=people.map(([name],i)=>{
 const b=document.createElement('button')
 b.className='actor';b.dataset.hero=i
 b.style.setProperty('--bg',(['#7ed3ca','#faac47','#ffd072','#9bcdc2','#16394e','#82c4b8','#fcb54e','#143c51','#95d4c2','#70c6bd','#84c4cf','#78cabb','#ffc15b','#f79058','#087e70','#ffc054','#19394e','#f7be55','#84c9bb','#173c50','#0e8a7e','#92cdbf'])[i])
 b.innerHTML='<img loading="lazy" decoding="async" draggable="false" alt="'+name+'">'
 b.onclick=()=>{if(current!==i)select(i)}
 cast.append(b);return b
})
function select(i){
 const count=people.length,mid=Math.floor(count/2)
 current=(i+count)%count;alt=false
 actors.forEach((b,j)=>{
  let d=(j-current+count+mid)%count-mid,abs=Math.abs(d)
  b.style.setProperty('--d',Math.max(-3,Math.min(3,d)))
  b.style.setProperty('--pos',Math.sign(d)*([0,.92,1.55][abs]||2.35))
  b.style.setProperty('--s',[1,.74,.51][abs]||.3);b.style.setProperty('--alpha',abs>2?0:1)
  b.style.zIndex=5-abs;b.style.pointerEvents=abs>2?'none':'auto'
  b.setAttribute('aria-hidden',abs>2);b.setAttribute('aria-current',abs===0)
  b.tabIndex=abs!==1?-1:0
  if(abs<=3&&b.firstChild.getAttribute('src')!==portraitURL(j))b.firstChild.src=portraitURL(j)
  b.firstChild.alt=people[j][0]
 })
 let [name,role,copy]=people[current]
 $('#heroes .controls span').textContent=n2(current+1)+' / '+count
 bio.innerHTML='<h3>'+name+'</h3><b>'+role+'</b><p>'+copy+'</p>'
 if(current===14||current===8){
  let btn=document.createElement('button'),fox=current===14
  btn.textContent=fox?'Увидеть лису':'Позвать голубицу'
  btn.onclick=()=>{
   alt=!alt
   let im=actors[current].firstChild
   im.src=portraitURL(alt?(fox?34:25):current)
   im.alt=alt?(fox?'Лиса в зверином облике':'Руська в облике голубицы'):name
   btn.textContent=alt?(fox?'Вернуть девушку':'Вернуть русалку'):(fox?'Увидеть лису':'Позвать голубицу')
  }
  bio.append(btn)
 }
 onScroll()
 if(!pause)bio.animate([{opacity:.25,translate:'0 6px'},{opacity:1,translate:'0 0'}],{duration:270})
}
function pair(sel,go){let [l,r]=$$(sel+' button');l.onclick=()=>go(-1);r.onclick=()=>go(1)}
function swipe(el,cb){let x,y;el.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});el.addEventListener('touchend',e=>{let dx=e.changedTouches[0].clientX-x;if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(e.changedTouches[0].clientY-y))cb(dx<0?1:-1)})}
select(current);pair('#heroes .controls',d=>select(current+d));swipe(cast,d=>select(current+d))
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
let page=0,changing=false
const pagesEl=$('#page')
function showPage(){
 const step=mobile.matches?1:2
 page-=page%step
 // All leaves occupy the same grid cells so that the controls remain fixed.
 if(!pagesEl.children.length)pagesEl.innerHTML=pages.map((ps,i)=>'<article><b>'+(i%2?'Светлана Садырина':'Глава первая · Хранитель')+'</b>'+ps.map(p=>'<p>'+p+'</p>').join('')+'<small>'+(i+1)+'</small></article>').join('')
 Array.from(pagesEl.children).forEach((el,i)=>el.setAttribute('aria-hidden',i<page||i>=page+step))
 const [l,r]=document.querySelectorAll('#read button')
 l.disabled=page===0;r.disabled=page+step>=pages.length
 $('#read .controls span').textContent=(page+1)+(step>1?'–'+(page+2):'')+' / '+pages.length
}
function flip(d){let next=page+d*(mobile.matches?1:2);if(changing||next<0||next>=6)return;page=next;if(pause)return showPage();changing=true;let t=$('.turn');t.classList.toggle('reverse',d<0);t.classList.add('flipping');setTimeout(showPage,235);setTimeout(()=>{changing=false;t.classList.remove('flipping')},580)}
showPage();mobile.addEventListener('change',showPage);pair('#read .controls',flip);swipe($('.spread'),flip)
document.addEventListener('keydown',e=>{if(e.key==='Escape')menuOpen(false);if(!['ArrowLeft','ArrowRight'].includes(e.key))return;if(!e.target.closest('#read,#heroes,#places'))return;e.preventDefault();let d=e.key==='ArrowRight'?1:-1;if(e.target.closest('#read'))flip(d);if(e.target.closest('#heroes')){select(current+d);if(e.target.closest('.actor'))actors[current].focus({preventScroll:true})};if(e.target.closest('#places'))place(pos+d)})
const books=[['Хранитель Моста влюблённых','hranitel-mosta-vlublennyh-72820127'],['Голубая кровь','golubaya-krov-73493738'],['По следам Кикиморы','po-sledam-kikimory-74697274'],['Бусечка, Кикимора и прочая нечисть','busechka-kikimora-i-prochaia-nechist-75180863']]
$('#shelf').innerHTML=books.map(([name,slug],i)=>'<a target="_blank" rel="noopener" href="https://www.litres.ru/book/svetlana-sadyrina/'+slug+'/"><img width="800" height="1200" loading="lazy" src="'+(26+i)+'.webp" alt="'+name+'"><strong>'+(i===3?'Сборник из трёх повестей':name)+'</strong><span>Купить на Литрес ↗</span></a>').join('')

// Wings hinge at the two shoulders. Each instance has its own clip IDs.
function dove(id){
 const layer=(key,d,cls)=>'<clipPath id="'+id+key+'"><path d="'+d+'"/></clipPath><g class="'+cls+'"><image href="dove.webp" width="640" height="470" clip-path="url(#'+id+key+')"/></g>'
 return '<svg viewBox="-35 -50 750 560" role="img" aria-label="Голубица с розой">'+
 layer('far','M502 183L640 0V356H451Q457 259 483 245L521 213Z','farWing')+
 '<path fill="#fae9d8" d="M182 355Q261 331 345 272Q394 247 411 313L336 373Z"/>'+
 layer('torso','M0 320L212 331Q274 366 345 347L379 265L356 234V89H485L510 197L526 210L497 226Q461 253 458 296Q453 372 360 406L320 470H0Z','torso')+
 '<g class="birdLid"><path d="M403 195Q442 171 478 191L475 218Q440 233 403 214Z" fill="#faeee0"/><path d="M405 207Q432 221 460 203" fill="none" stroke="#26211f" stroke-linecap="round" stroke-width="4"/></g>'+
 '<image href="rose.webp" x="508" y="194" width="144" height="85"/>'+
 layer('near','M0 0H352V243L377 288Q383 336 327 347Q300 352 295 342Q263 352 250 334Q229 339 214 328L210 310H0Z','nearWing')+'</svg>'
}
$('.bird').innerHTML=dove('sky')
map.insertAdjacentHTML('beforeend','<div class="flock" aria-hidden="true">'+dove('water')+'</div>')


const hosts=[$('.granny'),$('.kiki'),$('.keeper'),cast,$('.runners'),actors[7],actors[0],actors[9],actors[10]]
document.addEventListener('click',e=>{if(e.target.closest('a[href^="#"]'))root.classList.add('navigating')},true)
window.addEventListener('load',onScroll)
const running=new Set(),states=new Map()
const observer=new IntersectionObserver(events=>events.forEach(({target,isIntersecting})=>{
 if(isIntersecting)running.add(target)
 else running.delete(target)
}))
hosts.forEach(el=>observer.observe(el))
let last=0
function animate(now){
 requestAnimationFrame(animate)
 if(document.hidden||now-last<32)return
 const dt=Math.min(.09,(now-last)/1000);last=now
 for(const host of running){
  const i=hosts.indexOf(host),el=i===3?actors[current]:host
  const id=[0,1,2,alt?(current===14?34:25):current,7,7,24,9,10][i]
  const standalone=i===3&&[0,7,9,10].includes(current)
  let s=states.get(host)
  if(s&&(s.id!==id||standalone)){
   s.img.style.opacity='';s.node.remove();states.delete(host);s=null
  }
  if(standalone||host.getAttribute('aria-hidden')==='true'&&i>=5)continue
  if(!s){
   const img=el.querySelector('img')
   if(!img.complete||!img.naturalWidth)continue
   // Keep full detail on Retina screens; scale the CPU resampler to the
   // rendered size on smaller screens to protect the animation frame rate.
   const resolution=Math.max(490,Math.min(850,Math.ceil(Math.max(el.clientHeight,el.clientWidth)*Math.min(2,1.36*devicePixelRatio))))
   const rig=id===25?null:makeRig(img,id,resolution)
   if(!rig)el.insertAdjacentHTML('beforeend',dove('cast'))
   const node=rig?rig.canvas:el.querySelector('svg')
   node.setAttribute('aria-hidden','true')
   if(rig)el.append(node)
   img.style.opacity=0
   s={img,id,node,rig,time:0,previous:-1};states.set(host,s)
  }
  if(!s.rig||pause&&s.previous>=0)continue
  const still=i>=6&&el!==actors[current]
  if(still)s.time=0
  const t=still?0:Math.min(3,s.time)
  if(t!==s.previous){s.rig.frame(t);s.previous=t}
  if(!pause&&!still)s.time=(s.time+dt)%(s.id===7?3:5.4)
 }
}
requestAnimationFrame(animate)
