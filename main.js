const $=q=>document.querySelector(q), $$=q=>Array.from(document.querySelectorAll(q)), root=document.documentElement;
const mobile=matchMedia('(max-width:760px)');
const menu=$('#menu');function menuOpen(v){$('nav').classList.toggle('open',v);menu.setAttribute('aria-expanded',v);menu.textContent=v?'×':'☰'}
menu.onclick=()=>menuOpen(!$('nav').classList.contains('open'));$('nav').onclick=()=>menuOpen(false)
let pause=matchMedia('(prefers-reduced-motion: reduce)').matches;
function motion(){root.classList.toggle('paused',pause);let b=$('#motion');b.setAttribute('aria-label',b.title=pause?'Включить анимацию':'Остановить анимацию')}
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
 layer('far','M502 183L640 0V356H451Q457 259 483 245L521 213Z','farWing')+
 '<path fill="#fae9d8" d="M182 355Q261 331 345 272Q394 247 411 313L336 373Z"/>'+
 layer('torso','M0 320L212 331Q274 366 345 347L379 265L356 234V89H485L510 197L526 210L497 226Q461 253 458 296Q453 372 360 406L320 470H0Z','torso')+
 '<image href="rose.webp" x="508" y="194" width="144" height="85"/>'+
 layer('near','M0 0H352V243L377 288Q383 336 327 347Q300 352 295 342Q263 352 250 334Q229 339 214 328L210 310H0Z','nearWing')+'</svg>'
}
$('.bird').innerHTML=dove('sky')
map.insertAdjacentHTML('beforeend','<div class="flock" aria-hidden="true">'+dove('water')+'</div>')


// Joint envelopes in the coordinate system of each illustration.
// Pivot, angle, centre of influence, horizontal and vertical radii.
const joints={
0:[[63,81,12,15,78,58,27],[45,137,-9,14,181,31,55]],
1:[[78,82,6,40,120,59,93],[151,84,9,160,103,23,30]],
2:[[258,398,1,297,100,620,340]],
3:[],
4:[[91,34,-10,79,10,26,28]],
5:[[134,116,-12,172,111,41,38],[91,24,11,90,7,27,19]],
6:[[109,224,-11,167,175,48,67],[42,57,7,19,56,28,40]],
7:[],
8:[[67,161,-13,45,214,56,61],[154,72,6,185,97,37,50]],
9:[[168,66,-7,186,52,30,27]],
10:[],
11:[[67,121,-13,60,106,17,25],[78,19,14,72,12,14,19]],
12:[[45,121,11,37,53,37,81],[147,68,-10,141,46,16,24]],
13:[[55,192,12,27,197,35,30],[143,43,-13,151,43,17,18]],
14:[[66,70,-8,32,77,44,55],[130,79,10,143,69,21,17]],
15:[[174,80,7,143,98,35,30]],
16:[[145,117,11,159,68,34,61],[48,31,-12,48,19,19,23]],
17:[[87,67,-13,59,69,34,22],[155,64,15,171,70,19,18]],
18:[[75,49,-12,54,44,29,25],[28,173,16,18,171,21,24]],
19:[[111,67,-6,111,37,55,47]],
20:[[102,67,-10,70,32,42,46],[124,65,11,123,31,19,47]],
21:[[130,44,6,154,75,30,44],[161,125,0,171,128,22,17]],
34:[[68,138,-10,35,106,44,75],[139,34,-9,142,19,17,21]]
}
function ink(c,d,fill,stroke,width=1){
 const p=new Path2D(d)
 if(fill){c.fillStyle=fill;c.fill(p)}
 if(stroke){c.lineCap='round';c.lineWidth=width;c.strokeStyle=stroke;c.stroke(p)}
}
function ease(a,b,t){let u=Math.max(0,Math.min(1,(t-a)/(b-a)));return u*u*(3-2*u)}
function beat(a,b,d,e,t){return ease(a,b,t)*(1-ease(d,e,t))}
function face(c,t){
 const eye=beat(.77,.96,2.06,2.29,t),lip=beat(1,1.35,1.94,2.32,t)
 
 for(const [a,b,x,y,endX,endY,h] of [[275,139,303,116,326,112,62],[357,106,376,97,398,99,46]]){
  if(eye<=0)continue
  c.save();c.translate(a,b)
  const w=endX-a,v=endY-b,m=x-a,k=y-b
  let lid='M-2 -1Q'+m+' '+(k+eye*h)+' '+(w+1)+' '+(v+eye*8)
  ink(c,lid+'L'+(w+2)+' '+(v-5)+'Q'+m+' '+(k-4)+' -3 -5Z','#b7b055')
  ink(c,lid,null,'#302419',3);c.restore()
 }
 if(lip>.015){
  c.save();c.translate(366,169);c.rotate(-.36)
  ink(c,'M-49 8 Q-49 -7 -28 -7 Q-9 -11 23 -9 Q47 -9 43 7 Q15 3 -47 10Z','#f9ce84')
  let w=42-30*lip,h=lip*11
  ink(c,'M-'+w+' 0Q0 '+(-15-h)+' '+w+' 0Q0 '+(-15+2.6*h)+' -'+w+' 0','#512c25','#291914',2.8)
  c.restore()
 }

}


// Two independent gallop cycles. Foot trajectories pass through reach,
// contact, push-off and recovery. The far legs land slightly earlier.
function kittens(img){
 const canvas=document.createElement('canvas')
 canvas.width=1534;canvas.height=614
 if(canvas.style)canvas.classList.add('padded')
 const c=canvas.getContext('2d')
 c.scale(1.3,1.3);c.translate(90,36)
 const bodies=[
 new Path2D('M0 50H400V246L304 265L288 282Q265 323 203 323Q166 315 128 300Q70 305 69 268L73 235H0Z'),
 new Path2D('M400 0H1000V243H910L899 161L852 158L834 122L796 153L769 185Q727 214 675 210Q606 206 578 193Q494 204 506 157L520 123H400Z')]
 const fore=[[96,23],[79,64],[37,100],[-19,103],[-58,75],[-49,39],[-5,50],[55,38]]
 const hind=[[-94,42],[-54,51],[1,62],[47,73],[57,90],[10,107],[-49,88],[-87,58]]
 function position(keys,phase){
   let u=(phase%1)*8,i=Math.floor(u),f=u-i
   return [0,1].map(k=>{
    let a=keys[(i+7)%8][k],b=keys[i][k],d=keys[(i+1)%8][k],e=keys[(i+2)%8][k]
    return b+.5*f*(d-a+f*(2*a-5*b+4*d-e+f*(3*(b-d)+e-a)))
   })
 }
 function leg(x,y,g,front,far,size){
  const [tx,ty]=position(front?fore:hind,g+(far?.118:0))
  const length=Math.hypot(tx,ty),bend=Math.sqrt(Math.max(0,58*58-length*length/4))*(front?-.79:.92)
  const kx=tx*.5+ty/length*bend,ky=ty*.5-tx/length*bend
  c.save();c.translate(x,y);c.scale(size,size)
  const orange=far?'#c86a27':'#e67f25',cream=far?'#ecc08b':'#ffdbab',line=far?'#98481e':'#ac5925'
  c.lineCap=c.lineJoin='round'
  function trail(width,color,end=false){
   c.beginPath();c.moveTo(0,0)
   if(end)c.quadraticCurveTo(kx*1.38-tx*.19,ky*1.38-ty*.19,tx,ty)
   else {
    const t=.39,a=t*(1-t)*2,b=t*t,m=kx*1.38-tx*.19,n=ky*1.38-ty*.19
    c.quadraticCurveTo(m*t,n*t,m*a+tx*b,n*a+ty*b)
   }
   c.strokeStyle=color;c.lineWidth=width;c.stroke()
  }
  trail(31,line,true);trail(29,orange,true);trail(43,orange)
  c.save();c.rotate(Math.atan2(ky,kx))
  ink(c,'M7 -20 Q25 -6 15 20 L23 20 Q36 1 7 -20','#b85621')
  c.restore()
  c.beginPath();c.moveTo(tx*.49+(kx*1.38-tx*.19)*.42,ty*.49+(ky*1.38-ty*.19)*.42);c.quadraticCurveTo(tx*.7+(kx*1.38-tx*.19)*.3,ty*.7+(ky*1.38-ty*.19)*.3,tx,ty)
  c.strokeStyle=cream;c.lineWidth=28;c.stroke()
  c.translate(tx,ty)
  if(!front){const r=ease(-74,-15,tx);c.rotate((1-r)*.47)}
  c.rotate(.13*Math.sin(g*Math.PI*2))
  ink(c,'M-12 5Q-6 15 12 14C31 13 30 -9 14 -12Q6 -14 -4 -13',cream,line,1.6)
  ink(c,'M9 14Q16 10 14 4M18 12Q23 7 20 1',null,line,1.5)
  c.restore()
 }
 function cat(i,g){
  let x=i?634:163,y=i?153:265,phase=g*2*Math.PI
  let rise=-10*Math.cos(phase)-6*Math.cos(2*phase)-5
  c.save();c.fillStyle='rgba(137,88,37,.21)';c.beginPath()
  c.ellipse(x+25,i?290:400,116+rise,6,0,0,7);c.fill();c.restore()
  c.save();c.translate(x+5*Math.sin(phase),y+rise);c.rotate(.049*Math.sin(phase));c.translate(-x,-y)
  let hip=i?[533,158]:[97,258],shoulder=i?[725,172]:[218,282]
  leg(hip[0]+12,hip[1]+6,g,false,true,1)
  leg(shoulder[0]+20,shoulder[1]-2,g,true,true,1)
  if(i)ink(c,'M849 149Q872 171 903 195L924 183L904 145Z','#f3ac36','#c87922',2)
  c.save();c.clip(bodies[i]);c.drawImage(img,0,0,1000,400);c.restore()
  if(i){
    ink(c,'M854 162Q864 187 901 199Q903 208 913 202L928 188L902 155Q890 169 854 162','#f8b53d')
    for(let n=0;n<5;n++){
     c.beginPath();c.ellipse(865+n*10,170+n*7,6,4,.65,0,7);c.fillStyle='#d98621';c.fill()
    }
  }
  leg(hip[0],hip[1],g,false,false,1.06)
  leg(shoulder[0],shoulder[1],g,true,false,1)
  c.restore()
 }
 function frame(t){
  c.clearRect(-90,-36,1180,473)
  const u=t>=3?0:t,stride=4*(u/3-Math.sin(2*Math.PI*u/3)*.06)
  cat(1,stride+.02);cat(0,stride+.29)
 }
 return {canvas,frame}
}

function makeRig(img,id){
 if(id===7)return kittens(img)
 const W=id===2?550:200,H=id===2?648:240,scale=Math.min(1,960/Math.max(img.naturalWidth,img.naturalHeight))
 const w=Math.round(img.naturalWidth*scale),h=Math.round(img.naturalHeight*scale)
 function layer(){
  let l=document.createElement('canvas');l.width=w;l.height=h
  let c=l.getContext('2d');c.scale(w/W,h/H);return c
 }
 let src=layer();src.drawImage(img,0,0,W,H)
 if(id===12){
  src.save();src.scale(W/1300,H/860)
  for(const [x,y,r] of [[1063,252,11],[1121,236,6]]){
   for(const [a,b,rx,ry,color] of [[x,y,r*.79,r,'#499159'],[x+1,y,r*.4,r*.89,'#102f40'],[x+2,y-3,1.7,1.7,'white']]){
    src.fillStyle=color;src.beginPath();src.ellipse(a,b,rx,ry,-.42,0,7);src.fill()
   }
  }src.restore()
 }

 // Each joint contributes to one continuous UV field. No duplicate pixels
 // around pivots and no hard rectangular cuts through the illustration.
 const pw=Math.round(w*.09),ph=Math.round(h*.09),width=w+2*pw,height=h+2*ph
 const result=layer(),canvas=result.canvas
 canvas.width=width;canvas.height=height
 if(canvas.style)canvas.classList.add('padded')
 result.resetTransform();const pixels=result.createImageData(width,height),dst=pixels.data
 let rest=src.getImageData(0,0,w,h),tail=null
 if(id===4){
  // The tail has empty space on either side above its root.
  // Partition only inside this empty corridor, then lock the root below it.
  tail=layer();tail.save()
  tail.clip(new Path2D('M0 94H46L52 122L56 132L55 147L51 155L47 162L43.5 170L38 180L36 186H0Z'))
  tail.drawImage(src.canvas,0,0,W,H);tail.restore()
  tail=tail.getImageData(0,0,w,h)
 }
 function sample(a,x,y,i){
  if(x<0||y<0||x>=w-1||y>=h-1){dst[i+3]=0;return}
  let l=x|0,k=y|0,n=(k*w+l)*4,r=n+w*4
  let fx=x-l,fy=y-k
  let p=(1-fx)*(1-fy)*a[n+3],q=fx*(1-fy)*a[n+7],s=(1-fx)*fy*a[r+3],v=fx*fy*a[r+7]
  const alpha=p+q+s+v
  dst[i+3]=alpha
  if(alpha<.5)return
  for(let j=0;j<3;j++)dst[i+j]=(a[n+j]*p+a[n+4+j]*q+a[r+j]*s+a[r+4+j]*v)/alpha
 }
 const step=8,cols=Math.ceil(width/step)+1,rows=Math.ceil(height/step)+1
 const grid=new Float32Array(cols*rows*2)
 function frame(t){
  if(t===0||t>=3){result.clearRect(0,0,width,height);result.putImageData(rest,pw,ph);return}
  let a=rest.data
  if(id===2){
   src.save();src.resetTransform();src.putImageData(rest,0,0);src.restore();face(src,t);a=src.getImageData(0,0,w,h).data
  }
  let keys=joints[id].map(([x,y,angle,cx,cy,rx,ry],j)=>{
   const u=t-j*.19
   let f=beat(.04,.77,.87,1.54,u)-.65*beat(1.47,2,2.1,2.76,u)
   if([6,11,14,18,20].includes(id))f=Math.sin(u*5.25)*beat(0,.42,1.86,2.78,u)
   let dx=0,dy=0
   if(id===21&&j===1){dx=6*beat(.76,1.95,2.34,2.8,u);dy=5*f}
   if(id===2){f=-2.5*beat(.04,.96,1.14,1.97,t)+2.6*beat(1.13,1.94,2.08,2.98,t);dy=f*1.6}
   const strength=({0:.67,1:.78,4:.65,5:.58,6:.58,8:.77,11:.5,12:.65,13:.67,14:.65,15:.71,16:.66,17:.74,18:.64,19:.7,20:.66,21:.57,34:.72})[id]||1
   let r=-angle*strength*f*Math.PI/180
   return {x,y,cx,cy,rx,ry,dx,dy,s:Math.sin(r),c:Math.cos(r)-1}
  })
  let left=beat(.4,.68,.78,1.1,t),right=beat(1.57,1.88,2,2.34,t)
  const lean=beat(0,.47,.86,1.44,t)-beat(1.24,1.72,2.14,2.96,t)
  for(let iy=0,n=0;iy<rows;iy++)for(let ix=0;ix<cols;ix++){
   let x=(ix*step-pw)*W/w,y=(iy*step-ph)*H/h,dx=0,dy=0
   for(let j=0;j<keys.length;j++){
    const b=keys[j],d=((x-b.cx)/b.rx)**2+((y-b.cy)/b.ry)**2
    let weight=1-ease(.13,1,Math.sqrt(d))
    if(id===2)weight=1-ease(218,385,y)
    dx+=weight*((x-b.x)*b.c-(y-b.y)*b.s-b.dx)
    dy+=weight*((x-b.x)*b.s+(y-b.y)*b.c-b.dy)
   }
   if(id===3||id===10){
    const boy=id===10
    const support=boy?ease(131,212,y):ease(164,224,y)
    const foot=boy?ease(103,114,x):ease(81,94,x)
    const stepLeft=boy?right:left,stepRight=boy?left:right
    dx=lean*(boy?11:-8)*(1-support)
    dy=-(left+right)*1.5*(1-support)+support*(boy?5.7:5)*(stepLeft*(1-foot)+stepRight*foot)
   }
   grid[n++]=dx*w/W;grid[n++]=dy*h/H
  }
  const swing=beat(.05,.81,.85,1.62,t)-.32*beat(1.6,2.06,2.16,2.98,t)
  for(let y=0,i=0;y<height;y++){
   let row=(y>>3)*cols*2,fy=(y%step)/step
   const ty=(y-ph)*H/h
   const offset=id===4?(-14*swing*(1-ease(110,182,ty))):0
   for(let x=0;x<width;x+=step){
    let n=row+(x>>3)*2,m=n+cols*2
    let dx=grid[n]*(1-fy)+grid[m]*fy,dy=grid[n+1]*(1-fy)+grid[m+1]*fy
    let ax=(grid[n+2]*(1-fy)+grid[m+2]*fy-dx)/step,ay=(grid[n+3]*(1-fy)+grid[m+3]*fy-dy)/step
    for(let k=x;k<Math.min(x+step,width);k++,i+=4,dx+=ax,dy+=ay){
     let u=k-pw,v=y-ph
     if(id===4&&ty>90&&ty<182&&u<.36*w){
      const ti=(v*w+u)*4
      if(u>=0&&tail.data[ti+3]===0&&a[ti+3]!==0){sample(a,u,v,i);continue}
      sample(tail.data,u-offset*w/W,v,i)
     }else sample(a,u+dx,v+dy,i)
    }
   }
  }
  result.putImageData(pixels,0,0)
 }
 return {canvas,frame}
}
const hosts=[$('.granny'),$('.kiki'),$('.keeper'),cast,$('.runners')]
const running=new Set(),states=new Map()
const observer=new IntersectionObserver(events=>events.forEach(({target,isIntersecting})=>{
 if(isIntersecting)running.add(target)
 else {running.delete(target);const state=states.get(target);if(state)state.time=0}
}))
hosts.forEach(el=>observer.observe(el))
let last=0
function animate(now){
 requestAnimationFrame(animate)
 if(document.hidden||now-last<33)return
 const dt=Math.min(.09,(now-last)/1000);last=now
 for(const host of running){
  const i=hosts.indexOf(host),el=i===3?actors[current]:host,id=i===4?7:i===3?(alt?(current===14?34:25):current):i
  let s=states.get(host)
  if(!s||s.id!==id){
   if(s){s.img.style.opacity='';s.node.remove();states.delete(host)}
   let img=el.querySelector('img')
   if(!img.complete||!img.naturalWidth)continue
   let rig=id===25?null:makeRig(img,id)
   if(!rig)el.insertAdjacentHTML('beforeend',dove('cast'))
   const node=rig?rig.canvas:el.querySelector('svg')
   node.setAttribute('aria-hidden','true')
   if(rig)el.append(node)
   img.style.opacity=0
   s={img,id,node,rig,time:0,previous:-1};states.set(host,s)
  }
  if(!s.rig||pause&&s.previous>=0)continue
  let t=Math.min(3,s.time)
  if(t!==s.previous){s.rig.frame(t);s.previous=t}
  s.time=(s.time+dt)%5.4
 }
}
requestAnimationFrame(animate)

