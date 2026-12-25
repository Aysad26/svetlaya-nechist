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
const layers=$$('[data-depth]');function depth(){if(innerWidth<=960){const btn=$('#motion'),r=btn.getBoundingClientRect();btn.classList.toggle('reading',Array.from(document.querySelectorAll('#world .text,#bio > *, #places,#read .spread,#shelf,#invite .callout')).some(el=>{let b=el.getBoundingClientRect();return b.right>r.left-10&&b.top<r.bottom+12&&b.bottom>r.top-12}))}else {const r=$('#motion').getBoundingClientRect(),b=$('#places').getBoundingClientRect();$('#motion').classList.toggle('reading',b.right>r.left-10&&b.top<r.bottom+12&&b.bottom>r.top-12)};if(pause)return;for(let el of layers){let r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)continue;let p=(innerHeight-2*r.top-r.height)/(innerHeight+r.height);el.style.setProperty('--y',Math.min(1,Math.max(-1,p))*Number(el.dataset.depth)*(mobile.matches?.38:1)+'px')}}
let waiting=false;function onScroll(){if(!waiting){waiting=true;requestAnimationFrame(()=>{depth();waiting=false})}}
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);depth()
for(let btn of document.querySelectorAll('.controls button,.city-turns button,.up')){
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
// The illustration uses a 2700 × 1250 viewBox. Label anchors can be offset
// from the buildings so neighbouring streets and bridges remain legible.
// The episode number belongs to the v9 master, not the order of the stops.
const places=[
 {at:[560,167],center:[556,296],guide:2,name:'Мост Влюблённых',desc:'Пока Хранитель мирит влюблённых, Мила и Вадим вспоминают, как у моста появилось имя.',films:[18,19,14]},
 {at:[788,522],guide:8,name:'Набережная Туры',desc:'Руська зовёт на нижний ярус. Наклонитесь к воде, и, может быть, сама русалка помашет вам в ответ.',films:[2]},
 {at:[553,561],art:['bath',157],guide:1,name:'Круглая баня',desc:'Кикимора зовёт на чай. Адрес подскажет сама баня. Где ещё в Тюмени увидишь здание в форме шайбы?',films:[1]},
 {at:[307,482],art:['museum',190],guide:"museum",name:'Музей «Городская Дума»',label:'Городская Дума',desc:'Мамонт Иваныч меряется возрастом с купеческим домом. Самого Иваныча ищите в музее, а нашли его кости у деревни Решетниково.',films:[3]},
 {at:[410,333],art:[3,100],guide:0,name:'Казённые амбары',label:'Амбары',desc:'Бусечка знает, что прятали под сводами. Амбары и построенный над ними Благовещенский собор утрачены. У моста можно увидеть макет собора.',films:[13]},
 {at:[188,199],art:['trinity',229],guide:9,name:'Свято-Троицкий монастырь',label:'Монастырь',desc:'В 1616 году здесь основали монастырь. Как он тогда назывался? Послушайте рассказ Милы.',films:[12]},
 {at:[777,702],art:[6,133],guide:"composer",name:'Старая Тюмень',desc:'По этим улицам Бобр прокладывает маршрут Беринга. А у музыканта есть своя версия о том, где родился Ирвинг Берлин.',films:[7,11]},
 {at:[1134,666],art:[1,159],guide:9,name:'Дом Буркова',desc:'Мила нашла деревянное кружево на улице Дзержинского. Как думаете, мастер повторил один узор или придумал для каждого окна свой?',films:[9]},
 {at:[992,827],art:['cats',139],guide:4,name:'Сквер сибирских кошек',label:'Сквер кошек',desc:'Золотые котята так смирно сидят на каменных тумбах. А Йося знает легенду о том, зачем их сородичей позвали в Ленинград.',films:[5]},
 {at:[1021,1018],art:[8,172],guide:5,name:'Цветной бульвар',desc:'У колеса обозрения есть часы с двенадцатью окошками. Мотя уже ждёт, когда в них покажутся герои сказок.',films:[4]},
 {at:[1288,853],art:[0,202],guide:14,name:'Центральная площадь',label:'Центральная пл.',desc:'Лиса уже достала протокол. Перед зданием правительства области она проверяет, кто помнит три слова с областного герба.',films:[10]},
 {at:[1664,1148],art:['theatre',256],guide:0,name:'Большой драматический театр',label:'Драмтеатр',desc:'Бусечка отправилась за кулисы и теперь ищет свой выход. Сколько залов ей придётся обойти?',films:[8]},
 {at:[1046,422],guide:3,name:'Река Тура',label:'Акулы?',desc:'Болотник разглядывает акулий зуб. Как он оказался под Тюменью, если отсюда до моря так далеко?',films:[6]},
 {at:[1548,428],art:[2,169],guide:3,name:'Пароходы на Туре',label:'Пароходы',desc:'На Туре пыхтит пароход. Болотник прислушивается и представляет, как гудели тюменские причалы в XIX веке.',films:[15]},
 {at:[1890,347],guide:13,name:'Профсоюзный мост',desc:'У этого моста тоже есть Хранитель. Зовут его Бродник, и с ним лучше не заводить разговор о бывших возлюбленных.',films:[]},
 {at:[1844,670],art:['garden',200],guide:9,name:'Загородный сад',desc:'Мила назначила встречу в Александровском саду. Почему мы пришли в Загородный и откуда здесь ананасы?',films:[20,21]},
 {at:[2124,612],art:[4,193],guide:15,name:'Тюменская судоверфь',label:'Судоверфь',desc:'На правом берегу Туры работал завод № 639. Бобр расскажет, какие катера здесь строили в годы войны.',films:[17]},
 {at:[2425,1092],art:[5,152],guide:0,name:'Весы «Тюмень»',desc:'На Одесской выпускали знаменитые торговые весы. Бусечка просит полкило конфет и выясняет, куда уезжали сами весы.',films:[16]}
]
const films={
  1:['Кикимора и Круглая баня'],
  2:['Сколько этажей у реки?'],
  3:['Я старше этого дома!'],
  4:['Мотя и музыкальные часы'],
  5:['Йося и сибирские кошки'],
  6:['В Сибири были акулы?'],
  7:['Откуда эта мелодия?', 'Композитор'],
  8:['Где тут мой выход?'],
  9:['Кружево из дерева'],
 10:['Три слова на гербе'],
 11:['Беринг в Тюмени?', 'Беринг'],
 12:['Мила и Свято-Троицкий монастырь'],
 13:['Бусечка и казённые амбары'],
 14:['Какой мост здесь был раньше?', 'Старый мост'],
 15:['Кто пыхтит на Туре?'],
 16:['Взвесьте мне Тюмень!'],
 17:['Морские катера из Сибири?'],
 18:['Как поцелуй назвал мост?', 'Поцелуй'],
 19:['Дефо здесь проезжал?', 'Дефо'],
 20:['Один сад, два имени', 'Два имени'],
 21:['Ананасы в Тюмени?', 'Ананасы']
}
const cinema=$('#cinema'),screenFilm=cinema.querySelector('video')
const filmList=$('#film-list'),filmLink=$('#film-original'),filmError=$('#film-error')
let captionsOn=false
function loadFilm(place,index){
 const id=n2(place.films[index]),title=films[place.films[index]][0]
 const path='clip-'+id+'.mp4?v=9'
 screenFilm.pause()
 filmError.hidden=true
 $('#film-location').textContent=place.name+(place.films.length>1?' · '+(index+1)+' из '+place.films.length:'')
 $('#film-title').textContent=title
 filmLink.href=path
 Array.from(filmList.children).forEach((btn,i)=>btn.setAttribute('aria-pressed',String(i===index)))
 const track=document.createElement('track')
 track.kind='captions'
 track.label='Русский'
 track.srclang='ru'
 track.src='captions/'+id+'.vtt?v=9'
 track.default=captionsOn
 screenFilm.replaceChildren(track)
 screenFilm.src=path
 if(captionsOn)track.track.mode='showing'
 screenFilm.play().catch(()=>{ /* The browser may require its own Play control. */ })
}
function openFilm(place,index=0){
 if(!place.films.length||cinema.open)return
 filmList.replaceChildren()
 filmList.hidden=place.films.length===1
 if(!filmList.hidden)place.films.forEach((key,i)=>{
  const btn=document.createElement('button')
  btn.type='button'
  btn.textContent=films[key][1]
  btn.title=films[key][0]
  btn.onclick=()=>loadFilm(place,i)
  filmList.append(btn)
 })
 cinema.showModal()
 loadFilm(place,index)
}
screenFilm.textTracks.onchange=()=>{
 if(screenFilm.textTracks.length)captionsOn=screenFilm.textTracks[0].mode==='showing'
}
screenFilm.onerror=()=>{if(cinema.open&&screenFilm.error)filmError.hidden=false}
filmLink.onclick=()=>screenFilm.pause()
cinema.querySelector('.film-close').onclick=()=>cinema.close()
cinema.onclick=e=>{if(e.target===cinema)cinema.close()}
cinema.onclose=()=>{
 if(cinema.open)return
 screenFilm.pause()
 screenFilm.removeAttribute('src')
 screenFilm.replaceChildren()
 screenFilm.load()
}
const map=$('#map'),pan=$('.city-view'),cityIndex=$('#city-index'),watch=$('.city-actions .watch')
const citySize=[2700,1250],cityScales=[.34,.46,.59,.73,.88,1.05,1.26,1.55,1.9]
const startScale=()=>pan.clientWidth<540?3:4
let zoom=startScale(),pos=0,episode=0
function onMap(el,x,y,w){
 el.style.left=x/citySize[0]*100+'%'
 el.style.top=y/citySize[1]*100+'%'
 if(w)el.style.width=w/citySize[0]*100+'%'
}
function building(kind,x,y,w){
 const node=document.createElement('span')
 node.className='city-building'
 node.setAttribute('aria-hidden','true')
 onMap(node,x,y,w)
 if(typeof kind==='number'){
  node.classList.add('atlas-sprite')
  node.style.backgroundPosition=(kind%3)*50+'% '+Math.floor(kind/3)*50+'%'
 }else{
  const img=new Image()
  img.loading='lazy'
  img.alt=''
  img.draggable=false
  img.src='walk/town/'+kind+'.webp'
  node.append(img)
 }
 map.append(node)
 return node
}
for(const scenic of [[7,115,396,98],['row',503,821,207],[7,706,966,89],
 ['trees',1418,303,124],['row',1550,756,170],[7,1754,694,83],
 ['trees',2030,864,141],[7,2298,786,103],['row',2378,365,158],
 [7,719,155,81],['trees',381,652,135]])building(...scenic)
const pins=places.map((stop,i)=>{
 const {at:[x,y],name,label,art,films:ids}=stop
 const pin=document.createElement('button')
 pin.className='city-pin'
 pin.dataset.index=i
 pin.setAttribute('aria-label',name+(ids.length?', видео '+ids.length:', история'))
 pin.title=name
 const icon=ids.length?'<path d="M7 4 20 12 7 20Z"/>':'<path d="M3 5q5-1 9 2 4-3 9-2v14q-4-1-9 1-4-2-9-1zM12 7v12" fill="none" stroke="currentColor" stroke-width="2"/>'
 pin.innerHTML='<i><svg viewBox="0 0 24 24" aria-hidden="true">'+icon+'</svg></i>'
 if(ids.length){
  const caption=document.createElement('span')
  caption.textContent=label||name
  pin.append(caption)
 }else pin.classList.add('city-story')
 onMap(pin,x,y)
 if(art){
  const house=building(art[0],x,y-8,art[1])
  house.classList.add('city-hit')
  house.onclick=()=>place(i)
 }
 const opt=new Option(n2(i+1)+' · '+name,String(i))
 cityIndex.add(opt)
 pin.onclick=()=>place(i)
 map.append(pin)
 return pin
})
const cityCoords=(x,y)=>[x*map.clientWidth/citySize[0],y*map.clientHeight/citySize[1]]
function moveMap([x,y],direct){
 const [left,top]=cityCoords(x,y)
 pan.scrollTo({left:left-pan.clientWidth/2,top:top-pan.clientHeight/2,behavior:direct||pause?'instant':'smooth'})
}
function centerPlace(direct=false){
 const stop=places[pos]
 moveMap(stop.center||[stop.at[0],stop.at[1]-(stop.art?44:0)],direct)
}
function place(i,direct=false,key=0){
 pos=(i+places.length)%places.length
 const stop=places[pos],ids=stop.films
 episode=Math.max(0,ids.indexOf(key))
 cityIndex.value=String(pos)
 for(const [id,pin] of pins.entries())pin.setAttribute('aria-pressed',String(id===pos))
 const img=$('.city-art img')
 img.src=stop.guide==='museum'?'walk/town/museum.webp':stop.guide==='composer'?'walk/cast/23.webp':portraitURL(stop.guide)
 $('#city-name').textContent=stop.name
 $('#city-step').textContent='Место '+n2(pos+1)+' из '+places.length
 $('#city-text').textContent=key&&ids.length>1&&ids.includes(key)?'«'+films[key][0]+'» '+stop.desc:stop.desc
 watch.hidden=!ids.length
 watch.querySelector('.film-count').textContent=ids.length>1?ids.length:''
 watch.setAttribute('aria-label',ids.length?'Смотреть видео «'+films[ids[episode]][0]+'»':'Смотреть видео')
 const more=$('.city-more')
 const hero=Number.isInteger(stop.guide)&&stop.guide!==2
 more.href=hero?'#heroes':'#read'
 more.textContent=hero?'В галерею · '+people[stop.guide][0]:'Читать фрагмент'
 more.onclick=()=>{if(hero)select(stop.guide)}
 centerPlace(direct)
}
function setZoom(next,reset=false){
 const cx=(pan.scrollLeft+pan.clientWidth/2)/map.clientWidth,cy=(pan.scrollTop+pan.clientHeight/2)/map.clientHeight
 zoom=Math.max(0,Math.min(cityScales.length-1,next))
 const minimum=Math.max(pan.clientWidth/citySize[0],pan.clientHeight/citySize[1])
 while(zoom<cityScales.length-1&&cityScales[zoom+1]<=minimum)zoom++
 const scale=Math.max(cityScales[zoom],pan.clientWidth/citySize[0],pan.clientHeight/citySize[1])
 map.style.width=Math.round(citySize[0]*scale)+'px'
 map.style.height=Math.round(citySize[1]*scale)+'px'
 map.style.setProperty('--pin-type',Math.min(18,Math.max(12,scale*16))+'px')
 map.classList.toggle('city-small',scale<.695)
 $('#city-plus').disabled=zoom===cityScales.length-1
 $('#city-minus').disabled=zoom===0||cityScales[zoom]<=Math.max(pan.clientWidth/citySize[0],pan.clientHeight/citySize[1])
 if(reset)centerPlace(true)
 else moveMap([cx*citySize[0],cy*citySize[1]],true)
}
const requestedClip=Number(new URLSearchParams(location.search).get('clip'))
const initialStop=places.findIndex(stop=>stop.films.includes(requestedClip))
setZoom(zoom,true)
place(Math.max(0,initialStop),true,requestedClip)
watch.onclick=()=>openFilm(places[pos],episode)
cityIndex.onchange=()=>place(Number(cityIndex.value))
$('.prev-place').onclick=()=>place(pos-1)
$('.next-place').onclick=()=>place(pos+1)
$('#city-plus').onclick=()=>setZoom(zoom+1)
$('#city-minus').onclick=()=>setZoom(zoom-1)
$('#city-center').onclick=()=>setZoom(startScale(),true)
new ResizeObserver(()=>setZoom(zoom,true)).observe(pan)
// Native scrolling on touch devices. A mouse can start a two-axis drag
// anywhere, including over a label, without triggering its click on release.
let drag=null,blockClick=false
pan.addEventListener('pointerdown',e=>{
 blockClick=false
 if(e.pointerType==='touch'||e.button!==0)return
 drag={id:e.pointerId,x:e.clientX,y:e.clientY,left:pan.scrollLeft,top:pan.scrollTop}
})
pan.addEventListener('pointermove',e=>{
 if(!drag||e.pointerId!==drag.id||!(e.buttons&1))return
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y
 if(Math.hypot(dx,dy)>5||blockClick){
  if(!blockClick)pan.setPointerCapture(e.pointerId)
  blockClick=true
  pan.scrollTo({left:drag.left-dx,top:drag.top-dy,behavior:'instant'})
 }
})
for(const event of ['pointerup','pointercancel','lostpointercapture'])pan.addEventListener(event,()=>{drag=null})
pan.addEventListener('click',e=>{if(blockClick&&e.detail){e.preventDefault();e.stopPropagation()}blockClick=false},true)
pan.addEventListener('keydown',e=>{
 if(e.target!==pan)return
 const dir={ArrowLeft:[-100,0],ArrowRight:[100,0],ArrowUp:[0,-100],ArrowDown:[0,100]}[e.key]
 if(!dir)return
 e.preventDefault()
 e.stopPropagation()
 pan.scrollBy(...dir)
})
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
document.addEventListener('keydown',e=>{if(cinema.open||e.target===cityIndex)return;if(e.key==='Escape')menuOpen(false);if(!['ArrowLeft','ArrowRight'].includes(e.key))return;if(!e.target.closest('#read,#heroes,#places'))return;e.preventDefault();let d=e.key==='ArrowRight'?1:-1;if(e.target.closest('#read'))flip(d);if(e.target.closest('#heroes')){select(current+d);if(e.target.closest('.actor'))actors[current].focus({preventScroll:true})};if(e.target.closest('#places'))place(pos+d)})
const books=[['Хранитель Моста влюблённых','hranitel-mosta-vlublennyh-72820127'],['Голубая кровь','golubaya-krov-73493738'],['По следам Кикиморы','po-sledam-kikimory-74697274'],['Бусечка, Кикимора и прочая нечисть','busechka-kikimora-i-prochaia-nechist-75180863']]
$('#shelf').innerHTML=books.map(([name,slug],i)=>'<a target="_blank" rel="noopener" href="https://www.litres.ru/book/svetlana-sadyrina/'+slug+'/"><img width="800" height="1200" loading="lazy" src="'+(26+i)+'.webp" alt="'+name+'"><strong>'+(i===3?'Сборник из трёх повестей':name)+'</strong><span>'+(i===0?'Читать бесплатно на ЛитРес · 18+':'Купить на ЛитРес')+' ↗</span></a>').join('')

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
