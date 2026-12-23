const $=q=>document.querySelector(q), $$=q=>Array.from(document.querySelectorAll(q)), root=document.documentElement;
const mobile=matchMedia('(max-width:760px)');
const menu=$('#menu');function menuOpen(v){$('nav').classList.toggle('open',v);menu.setAttribute('aria-expanded',v);menu.textContent=v?'×':'☰'}
menu.onclick=()=>menuOpen(!$('nav').classList.contains('open'));$('nav').onclick=()=>menuOpen(false)
let pause=matchMedia('(prefers-reduced-motion: reduce)').matches;
function motion(){root.classList.toggle('paused',pause);let b=$('#motion');b.setAttribute('aria-pressed',String(pause));b.setAttribute('aria-label',b.title=pause?'Включить анимацию':'Остановить анимацию')}
document.body.append($('#motion'));motion();$('#motion').onclick=()=>{pause=!pause;motion();depth()}
$$('.clouds').forEach(el=>{el.innerHTML=[0,1,2,3].map((n)=>'<svg style="top:'+([6,36,13,51][n])+'%;animation-delay:-'+[14,36,66,92][n]+'s"><use href="#cloud"/></svg>').join('')})
// Figma • «Голубая кровь», the small gold stars and snow above the roofs.
const lightDust=[
 [[25,5,3],[65,55,2],[13,86,3.8],[83,-19,2],[39,62,2.4]],
 [[31,3,2],[13,42,3],[-16,22,2],[48,67,2.8]],
 [[40,18,3],[-15,45,2],[7,72,2.5],[39,51,2]]
]
function flecks(el,points){
 el.insertAdjacentHTML('afterbegin','<svg class="skyPrint" viewBox="0 0 1000 1000" aria-hidden="true">'+points.map(([x,y,size,color,dots],i)=>
  '<g transform="translate('+x+' '+y+')"><path fill="'+color+'" style="animation-delay:-'+i*1.17+'s" transform="scale('+size/47.36+')" d="M 23.68 0 C 25.57 24.48 33.47 38.88 47.36 43.2 C 33.31 45.49 25.41 59.89 23.68 86.4 C 21.95 61.07 14.05 46.67 0 43.2 C 14.21 39.73 22.11 25.33 23.68 0 Z"/>'+
  dots.map(([a,b,r])=>'<circle cx="'+a+'" cy="'+b+'" r="'+r+'" fill="#fffae9"/>').join('')+'</g>').join('')+'</svg>')
}
flecks($('.moon'),[[65,415,22,'#f3cc74',lightDust[0]],[144,228,14,'#fff9e7',lightDust[1]],[88,613,11,'#fff9e7',lightDust[2]]])
flecks($('.sun'),[[897,468,20,'#fff9e7',lightDust[0]],[767,145,13,'#fff9e7',lightDust[2]]])
const layers=$$('[data-depth]');function depth(){if(innerWidth<=960){const btn=$('#motion'),r=btn.getBoundingClientRect();btn.classList.toggle('reading',Array.from(document.querySelectorAll('#world .text,#bio > *, .location,#read .spread,#shelf,#invite .callout')).some(el=>{let b=el.getBoundingClientRect();return b.right>r.left-10&&b.top<r.bottom+12&&b.bottom>r.top-12}))}else $('#motion').classList.remove('reading');if(pause)return;for(let el of layers){let r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)continue;let p=(innerHeight-2*r.top-r.height)/(innerHeight+r.height);el.style.setProperty('--y',Math.min(1,Math.max(-1,p))*Number(el.dataset.depth)*(mobile.matches?.38:1)+'px')}}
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
const portraitURL=i=>i===0?'sled.webp':i===1?'kikimora.webp':i+'.webp'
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
places.push(
 [73,69,'Круглая баня','Кикимора зовёт на чай. Адрес подскажет сама баня. Где ещё в Тюмени увидишь здание в форме шайбы?'],
 [47,12,'Свято-Троицкий монастырь','В 1616 году здесь основали монастырь. А когда появился каменный собор? Послушайте рассказ Милы.'],
 [85,39,'Казённые амбары','В 1702 году здесь возвели амбары. Позже над ними вырос Благовещенский собор. Теперь у моста можно увидеть его макет.']
)
places[3][3]='У колеса обозрения есть часы с двенадцатью окошками. Мотя уже ждёт, когда в них покажутся герои сказок.'
const sources=[["01","https://disk.yandex.ru/d/62rg3D85ujNnKA/01%20%20%20%D0%9A%D0%B8%D0%BA%D0%B8%D0%BC%D0%BE%D1%80%D0%B0%20%20%20%E2%80%A2%20%20%20%D0%9A%D1%80%D1%83%D0%B3%D0%BB%D0%B0%D1%8F%20%D0%B1%D0%B0%D0%BD%D1%8F.mp4"],["04","https://disk.yandex.ru/d/62rg3D85ujNnKA/04%20%20%20%D0%9C%D0%BE%D1%82%D1%8F%20%20%20%E2%80%A2%20%20%20%D0%A6%D0%B2%D0%B5%D1%82%D0%BD%D0%BE%D0%B9%20%D0%B1%D1%83%D0%BB%D1%8C%D0%B2%D0%B0%D1%80.mp4"],["12","https://disk.yandex.ru/d/62rg3D85ujNnKA/12%20%20%20%D0%9C%D0%B8%D0%BB%D0%B0%20%20%20%E2%80%A2%20%20%20%D0%A1%D0%B2%D1%8F%D1%82%D0%BE-%D0%A2%D1%80%D0%BE%D0%B8%D1%86%D0%BA%D0%B8%D0%B9%20%D0%BC%D0%BE%D0%BD%D0%B0%D1%81%D1%82%D1%8B%D1%80%D1%8C.mp4"],["13","https://disk.yandex.ru/d/62rg3D85ujNnKA/13%20%20%20%D0%91%D1%83%D1%81%D0%B5%D1%87%D0%BA%D0%B0%20%20%20%E2%80%A2%20%20%20%D0%9A%D0%B0%D0%B7%D1%91%D0%BD%D0%BD%D1%8B%D0%B5%20%D0%B0%D0%BC%D0%B1%D0%B0%D1%80%D1%8B.mp4"]]
const movies={3:[1,'Мотя и музыкальные часы'],5:[0,'Кикимора и Круглая баня'],6:[2,'Мила и Свято-Троицкий монастырь'],7:[3,'Бусечка и казённые амбары']}
const cinema=$('#cinema'),screenFilm=cinema.querySelector('video')
function openFilm(i){
 if(!movies[i]||cinema.open)return
 const [key,title]=movies[i], [id,backup]=sources[key]
 $('#film-title').textContent=title
 $('#film-original').href=backup
 screenFilm.src='clip-'+id+'.mp4';cinema.showModal()
 screenFilm.play().catch(()=>{})
}
cinema.querySelector('button').onclick=()=>cinema.close()
cinema.onclick=e=>{if(e.target===cinema)cinema.close()}
cinema.onclose=()=>{screenFilm.pause();screenFilm.removeAttribute('src');screenFilm.load()}
const map=$('#map'),pan=$('.pan'),locationInfo=$('.location'),pinCoords=[[84,23],[35,29],[14,77],[50,44],[12,21],[73,69],[47,12],[85,39]],guides=[2,8,7,5,13,1,9,0];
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
// Keep the active pin next to its bubble without hiding another stop.
function fitCard(i){
 const w=map.clientWidth,h=map.clientHeight,W=bubble.offsetWidth,H=bubble.offsetHeight
 if(!W||!H)return
 const dots=pinCoords.map(([x,y])=>[w*x/100,h*y/100]),[cx,cy]=dots[i]
 const r=pins[i].offsetWidth/2+7, gap=Math.ceil(r*1.25+8)
 const clamp=(v,a,b)=>Math.max(a,Math.min(v,b))
 let best=Infinity,l=0,t=0
 function consider(a,b,bias){
  const x=clamp(a,12,w-W-12),y=clamp(b,14,h-H-25)
  const d=Math.hypot(cx-clamp(cx,x,x+W),cy-clamp(cy,y,y+H))
  let cost=bias+Math.hypot(cx-x-W/2,cy-y-H/2)*.1+Math.max(0,d-gap)*.7
  dots.forEach(([px,py],j)=>{
   const distance=Math.hypot(px-clamp(px,x,x+W),py-clamp(py,y,y+H))
   const overlap=(j===i?gap-1:r+3)-distance
   if(overlap>0)cost+=j===i?100000+5000*overlap:1000+120*overlap
  })
  if(cost<best){best=cost;l=x;t=y}
 }
 for(let n=0;n<=24;n++){
  const f=n/24,off=Math.abs(f-.5)*22
  consider(cx+gap,cy-H*f,off+(cx>w*.55?6:0))
  consider(cx-gap-W,cy-H*f,off+(cx>w*.55?0:6))
  consider(cx-W*f,cy+gap+9,off+19)
  consider(cx-W*f,cy-gap-H,off+19)
 }
 if(best>=1000){
  const xx=[12,w-W-12,cx-W/2],yy=[14,h-H-25,cy-H/2]
  dots.forEach(([px,py],j)=>{
   const v=j===i?gap:r+5
   xx.push(px+v,px-W-v)
   yy.push(py+v+9,py-H-v)
  })
  for(const a of xx)for(const b of yy)consider(a,b,25)
 }
 bubble.style.left=l+'px';bubble.style.top=t+'px'
}
function place(i,first=false){
 pos=(i+places.length)%places.length
 pins.forEach((p,j)=>{for(let el of [p,stops.children[j]]){el.classList.toggle('active',pos===j);el.setAttribute('aria-pressed',j===pos)}})
 let [x,y]=pinCoords[pos],[,,name,desc]=places[pos]
 const watch=movies[pos]?'<button class="watch" type="button" aria-haspopup="dialog"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3L21 12 5 21Z"/></svg>Смотреть видео</button>':''
 const copy='<h3>'+name+'</h3><p>'+desc+'</p>'+watch
 bubble.innerHTML='<img alt="" src="'+portraitURL(guides[pos])+'"><div>'+copy+'</div>'
 $('#place').innerHTML='<small>'+n2(pos+1)+' / '+n2(places.length)+'</small>'+copy
 for(const btn of document.querySelectorAll('#places .watch'))btn.onclick=()=>openFilm(pos)
 fitCard(pos)
 pan.scrollTo({left:pan.scrollWidth*x/100-pan.clientWidth/2,behavior:first||pause?'instant':'smooth'})
 if(!pause&&!first)bubble.animate([{opacity:0,scale:.94},{opacity:1,scale:1}],{duration:280,easing:'ease-out'})
}
place(0,true)
$('.location > .prev-place').onclick=()=>place(pos-1)
$('.location > .next-place').onclick=()=>place(pos+1)
map.querySelector('img').draggable=false
let drag=null,blockClick=false
pan.addEventListener('pointerdown',e=>{
 if(e.pointerType==='touch'||e.button!==0||e.target.closest('.watch'))return
 drag={x:e.clientX,offset:pan.scrollLeft};blockClick=false
})
pan.addEventListener('pointermove',e=>{
 if(!drag||pan.scrollWidth<=pan.clientWidth)return
 let diff=e.clientX-drag.x
 if(Math.abs(diff)>5){pan.setPointerCapture(e.pointerId);pan.scrollLeft=drag.offset-diff;blockClick=true}
})
for(let name of ['pointerup','pointercancel','lostpointercapture'])pan.addEventListener(name,()=>{drag=null;setTimeout(()=>blockClick=false,50)})
pan.addEventListener('click',e=>{if(blockClick)e.stopPropagation()},true)
new ResizeObserver(()=>{fitCard(pos);if(pan.scrollWidth>pan.clientWidth)pan.scrollLeft=pan.scrollWidth*pinCoords[pos][0]/100-pan.clientWidth/2}).observe(pan)
new ResizeObserver(()=>fitCard(pos)).observe(bubble)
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
document.addEventListener('keydown',e=>{if(cinema.open)return;if(e.key==='Escape')menuOpen(false);if(!['ArrowLeft','ArrowRight'].includes(e.key))return;if(!e.target.closest('#read,#heroes,#places'))return;e.preventDefault();let d=e.key==='ArrowRight'?1:-1;if(e.target.closest('#read'))flip(d);if(e.target.closest('#heroes')){select(current+d);if(e.target.closest('.actor'))actors[current].focus({preventScroll:true})};if(e.target.closest('#places'))place(pos+d)})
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


// Each portrait has a separate clock. Only the hero section, the runners,
// and the portraits inside the visible part of the gallery need a canvas.
const scenes=new Map([[$('.granny'),0],[$('.kiki'),1],[$('.keeper'),2],[$('.runners'),7]])
document.addEventListener('click',e=>{if(e.target.closest('a[href^="#"]'))root.classList.add('navigating')},true)
window.addEventListener('load',onScroll)
const running=new Set(),states=new Map()
const observer=new IntersectionObserver(events=>events.forEach(({target,isIntersecting})=>{
 if(isIntersecting)running.add(target)
 else running.delete(target)
}))
for(const el of [...scenes.keys(),cast])observer.observe(el)
function release(el){
 const s=states.get(el)
 if(!s)return
 s.img.style.opacity=''
 s.node.remove()
 if(s.rig)s.node.width=1
 states.delete(el)
}
function play(el,id,now,dt,distance=-1){
 const gallery=distance>=0,focus=distance===0,side=distance>0
 let s=states.get(el)
 if(s&&s.id!==id){release(el);s=null}
 // Promote an approaching portrait without rewinding its pose.
 if(!s||(focus&&s.small)||(id===1&&(s.view!==innerWidth||s.ratio!==devicePixelRatio))){
  const img=el.querySelector('img')
  if(!img.complete||!img.naturalWidth)return
  const size=Math.max(el.clientHeight,el.clientWidth)
  const resolution=side?Math.max(260,Math.min(460,Math.ceil(size*(distance===1?1.03:.78)))):Math.max(490,Math.min(850,Math.ceil(size*Math.min(2,1.36*devicePixelRatio))))
  const special=[1,7,9,10,11,24,25].includes(id)
  const rig=id===25?null:makeRig(img,id,resolution,id===1?img.clientHeight*devicePixelRatio:0)
  const time=s?s.time:(!pause&&side?(id*.831+distance*.22)%3:0)
  if(s)release(el)
  if(!rig)el.insertAdjacentHTML('beforeend',dove('cast'))
  const node=rig?rig.canvas:el.querySelector('svg')
  node.setAttribute('aria-hidden','true')
  if(rig)el.append(node)
  img.style.opacity=0
  s={img,id,node,rig,time,view:innerWidth,ratio:devicePixelRatio,small:side&&!special,previous:-1,stamp:0}
  states.set(el,s)
 }
 if(!s.rig||(pause&&s.previous>=0))return
 // Only the two portraits outside the carousel have a breathing rest.
 // The three-second animation endpoints match. The lock waves and the
 // kittens' stride use periodic curves that continue through that boundary.
 const continuous=gallery||id===7||id===1
 const speed=id===7?1:id===1?.79:gallery?(1-(id%4)*.045)*(side?.86:1):1
 if(!pause&&s.previous>=0)s.time=(s.time+dt*speed)%(continuous?3:5.4)
 // Stagger the cost of the peripheral drawings while their clocks keep going.
 const interval=side?(distance===1?47:69):29
 if(now-s.stamp<interval&&s.previous>=0)return
 const t=continuous?s.time:Math.min(3,s.time)
 if(t!==s.previous){s.rig.frame(t);s.previous=t;s.stamp=now}
}
let last=0
function animate(now){
 requestAnimationFrame(animate)
 if(document.hidden)return
 const dt=Math.min(.14,(now-last)/1000);last=now
 for(const [el,id] of scenes)if(running.has(el))play(el,id,now,dt)
 if(!running.has(cast))return
 for(let j=0;j<actors.length;j++){
  const el=actors[j],delta=Math.abs(j-current),d=Math.min(delta,actors.length-delta)
  if(d>(innerWidth<=960?1:2)){release(el);continue}
  const id=d===0&&alt?(j===14?34:25):j===0?24:j
  play(el,id,now,dt,d)
 }
}
requestAnimationFrame(animate)
