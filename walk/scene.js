const Town=(()=>{
const contour='M0 155L20 155 L20 130 L29 130 L29 116 L50 103 L67 115 L67 155 L82 155 L82 100 L94 100 L94 97 L117 97 L117 155 L134 155 L134 123 L149 123 L162 112 L188 122 L188 155 L201 155 L201 145 Q219 139 239 146 L239 137 L264 137 L261 143 L261 155 L286 155 L286 126 L298 126 L298 111 L309 111 L309 78 L320 78 L320 155 L328 155 L328 88 L366 88 L366 155 L373 155 L373 118 L405 118 L405 155 L434 155 L434 136 Q451 138 465 129 C485 131 491 121 499 117 L499 106 L505 106 L505 91 Q496 86 504 78 Q513 71 514 68 Q523 75 524 81 Q526 87 520 91 L520 106 L533 106 L533 100 L541 100 L541 80 Q532 70 545 61 L550 55 Q561 69 560 72 L557 80 L557 100 L567 103 L567 112 L577 112 L579 145 L599 145 L599 155 L628 155 L628 128 L649 111 L671 126 L671 155 L694 155 L698 140 Q726 133 762 137 L813 134 L824 31 L844 30 L850 132 Q925 133 997 137 L1032 137 L1039 155 L1067 155 L1067 95 L1083 95 L1083 71 L1106 71 L1108 155 L1121 155 L1121 117 L1146 117 L1146 130 L1162 130 L1162 155 L1179 155 L1179 139 L1199 139 L1200 155 L1240 155 L1240 120 L1257 105 L1275 120 L1275 155 L1296 155 L1296 119 L1303 119 L1303 111 L1317 111 L1317 65 L1330 65 L1330 62 L1357 62 L1357 155 L1373 155 L1373 99 L1397 99 L1397 155 L1440 155';
const details='M26 145V137 M38 145V137 M57 145V137 M94 111H104 M93 120H105 M93 129H105 M93 140H105 M306 146V127 M338 98V142 M348 98V142 M357 98V142 M512 69V50 M507 55H517 M550 55V40 M545 45H555 M509 103V96 M546 86V94 M512 137V123 M523 137V123 M539 137V123 M545 137V123 M566 136V122 M720 135L824 63 M762 136L822 69 M788 134L820 77 M845 53L886 132 M846 58L935 135 M846 64L991 137 M830 38L838 38 L843 134 L820 134 Z M702 142L819 140H947L1029 143 M759 143V155 M829 141V155 M841 141V155 M976 143V155 M1093 85V141 M1130 129H1137 M1130 136H1137 M1330 74V148 M1339 74V148 M1348 74V148';
const cloud='M0 48Q10 38 37 35Q66 28 82 33Q93 23 110 20Q138 4 168 1Q182 0 187 8Q191 15 188 22Q218 18 233 29Q268 26 288 43Q236 50 194 45Q163 55 119 48Q61 43 0 48Z';
const foliage='M0 123 Q1 109 15 105 Q6 87 30 80 Q28 51 46 54 Q48 29 64 30 Q72 9 82 23 Q98 8 111 34 Q130 39 121 56 Q137 63 129 78 Q145 76 151 98 Q163 99 167 123Z';
const tree='M81 151L83 85 L63 64 M83 106L112 71 M82 118L47 87 M85 97L88 53 M84 90L102 56 M68 106L69 82 M61 100L45 99 M83 123L123 94';

const pi=Math.PI,TAU=pi*2,clamp=(v,min,max)=>Math.min(max,Math.max(min,v)),frac=v=>v-Math.floor(v);
const sun='#ffb241',mid='#1c3431',teal='#086b60',light='#fff4cf',red='#ed4722';
const edges=new Path2D(contour+' L1440 160L0 160Z'),cuts=new Path2D(contour),etches=new Path2D(details),mist=new Path2D(cloud),trunk=new Path2D(tree),crown=new Path2D(foliage);
const image=(url)=>{let im=new Image();im.decoding='async';im.onload=()=>window.dispatchEvent(new Event('walkimage'));im.src=url;return im};
const fill=(g,p,c)=>{g.fillStyle=c;g.fill(typeof p==='string'?new Path2D(p):p)};
const stroke=(g,p,c,w)=>{g.lineWidth=w;g.strokeStyle=c;g.stroke(typeof p==='string'?new Path2D(p):p)};
function oval(g,x,y,w,h,clr,rot=0){g.beginPath();g.ellipse(x,y,w,h,rot,0,TAU);g.fillStyle=clr;g.fill()}
function line(g,x,y,X,Y,col,l){g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.strokeStyle=col;g.lineWidth=l;g.stroke()}
function glimmer(g,x,y,size,opacity){if(opacity<=0)return;g.save();g.translate(x,y);g.scale(size/10,size/10);g.globalAlpha*=opacity;fill(g,'M-6 1Q0 0 0 -12Q1 -1 7 0Q0 2 0 12Q-1 2 -6 1',light);g.restore()}
// Fixed clock and A-frame. The rim turns around a separate axle and the cabins hang vertically.
function fair(g,W,H,t,won,delta){
 g.save();g.scale(W/540,H/540);
 const p=(x,y)=>({x,y}),rim=213,cy=237,cx=270,pi=Math.PI,n=20;
 const shine='#ffca4d',bone='#fff6dc',coral='#d64423',ink='#12383a',marine='#167870',a=t*.089;
 function disk(x,y,r,f,s,w){g.beginPath();g.arc(x,y,r,0,pi*2);g.fillStyle=f;g.fill();if(s){g.lineWidth=w;g.strokeStyle=s;g.stroke()}}
 function path(d,f,s,w){let shape=new Path2D(d);if(f){g.fillStyle=f;g.fill(shape)}if(s){g.lineWidth=w;g.strokeStyle=s;g.stroke(shape)}}
 function line(x,y,X,Y,c,k){g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.strokeStyle=c;g.lineWidth=k;g.stroke()}
 function rail(x,y,X,Y,R){line(x,y,X,Y,ink,R+3);line(x,y,X,Y,bone,R)}
 function pt(k,r){let b=k*2*pi/n+a;return p(cx+r*Math.cos(b),cy+r*Math.sin(b))}
 g.lineJoin='round';g.lineCap='round';
 for(let r of [rim,rim-22,77]){
   disk(cx,cy,r,'transparent',ink,r===77?3:6);disk(cx,cy,r,'transparent',bone,2.5)
 }
 for(let i=0;i<n;i++){
    let b=pt(i,rim),d=pt(i+.5,rim-22),e=pt(i+1,rim),v=pt(i+1,77);
    rail(b.x,b.y,d.x,d.y,1);rail(d.x,d.y,e.x,e.y,1);
    line(b.x,b.y,cx,cy,ink,2.25);line(b.x,b.y,v.x,v.y,marine,1.65)
    disk(b.x,b.y,6,shine,ink,2);
 }
 for(let i=0;i<n;i++){
   let v=pt(i,rim);g.save();g.translate(v.x,v.y);g.rotate(.039*Math.sin(1.74*t+.9*i));let paint=[coral,marine,shine,marine][i%4];
   path("M-13 17 L-8 1 H8 L14 17",null,ink,2.7);
   path("M-17 16 Q0 10 17 16 L13 36 Q0 42 -13 36Z",bone,ink,2.4);
   path("M-16 26H16L13 37Q0 42 -13 36Z M-19 15Q-17 8 1 8Q18 8 19 15Z",paint,ink,1.8);
   path("M-13 18H-2V24H-12Z M2 18H13L12 24H2Z",ink);
   disk(0,32,2.4,bone);g.restore()
 }
 for(let dir of [-1,1]){
  rail(cx,cy,cx+dir*164,524,14);rail(cx,cy,cx+dir*109,523,7);
  for(let j=1;j<8;j++)line(cx+dir*110*(j/8),cy+287*j/8,cx+dir*161*(j/8+.08),cy+287*(j/8+.08),ink,2);
 }
 for(let x=56;x<500;x+=26){line(x,504,x,522,ink,3)}
 rail(45,501,495,501,4);path("M32 518H508L520 536H20Z",marine,ink,3);
 path("M196 459Q270 437 344 459V525H196Z",bone,ink,4);
 path("M179 471Q195 450 270 447Q345 450 361 471L354 481H186Z",coral,ink,3);
 for(let i=0;i<5;i++){let x=203+i*28;line(x,467,x+7,455,'#ffce6c',8);path('M'+x+' 521v-29q9 -12 18 0v29Z',ink)}
 disk(270,cy,25,marine,ink,4);disk(270,cy,12,shine,ink,2);
 g.save();g.translate(270,345);
 for(let i=0;i<12;i++){
   g.save();g.rotate(i*pi/6);
   path('M-14 -45L-16 -67L1 -93L16 -63L15 -43Z',i%2?'#f59e23':'#ffd85a','#653821',2.2);
   path('M-3 -52L1 -84L8 -63Z',bone);g.restore()
 }
 disk(0,0,55,shine,ink,3);disk(0,0,47,bone,ink,2);
 for(let i=0;i<12;i++){let b=i*pi/6;line(39*Math.cos(b),39*Math.sin(b),44*Math.cos(b),44*Math.sin(b),ink,2.2)}
 g.save();g.rotate(t*.093);line(0,0,0,-36,ink,3.5);g.restore();
 g.save();g.rotate(t*.00775);line(0,0,-22,-13,ink,5);g.restore();disk(0,0,5,coral,ink,1.5);
 for(let i=0;i<12;i++){
   let phi=(i-3)*pi/6,open=won?Math.min(1,Math.max(0,(delta-i*.11)*2.35)):0;
   g.save();g.translate(104*Math.cos(phi),104*Math.sin(phi));
   path("M-18 17V-7Q0 -34 18 -7V17Z",'#ffebba',ink,2.4);
   path('M-15 13V-6Q0 -27 15 -6V13Z',ink);path('M-22 -6Q0 -39 22 -6L18 -4Q0 -27 -18 -4Z',coral,ink,2);
   if(open>0){
     g.save();g.translate(0,6*(1-open));g.rotate(.14*Math.sin(t*3+.82*i)*open);
     if(i%3===0){path("M-10 8Q-12 3 -7 -1L-9 -10L-2 -6L3 -6L10 -10L8 -1Q12 3 9 8Z",shine);disk(-4,0,1.7,ink);disk(4,0,1.7,ink);disk(0,3,1.5,coral)}
     else if(i%3===1){path("M10 0Q5 -10 -5 -3L-11 -7V6L-5 2Q3 10 10 0",shine);disk(5,-1,1.3,ink);path("M-2 -6L-4 -10L1 -8L5 -11L4 -6",coral)}
     else {path('M-7 8L-10 -6L-4 -3L0 -11L4 -3L10 -6L7 8Z',shine);disk(0,2,2,coral)}
     g.restore()
   }
   for(let j of [-1,1]){g.save();g.translate(j*15,0);g.scale(-j*Math.cos(open*2.15),1);path('M0 -5Q8 -13 15 -12V13H0Z',marine,ink,1.3);path('M3 -4L12 -9V10H3Z',null,'#ffce73',1.2);disk(12,2,1,bone);g.restore()}
   line(-20,16,20,16,'#9c451d',4);line(-20,15,20,15,shine,2);g.restore()
 }
 g.restore();g.restore()
}
const pics=new Map(),rigs=new Map(),painted={};
const src=(key,friend=false)=>{if(!pics.has(key))pics.set(key,image((friend?'cast/':'town/')+key+'.webp'));return pics.get(key)};
function prime(i){const o=route[i];if(!o)return;src(o.guest,true);if(o.id!=='wheel')src(o.id==='bridge'?'entry':o.id==='river'?'quay':o.id)}
prime(0);src('trees');src('row');
const safe=im=>im.decode().catch(()=>null);
const ready=Promise.all([Puppet.ready,safe(src('bath')),safe(src(0,true)),safe(src('trees')),safe(src('row'))]);
function getActor(id,t,active,calm){
 let img=src(id,true);if(!img.naturalWidth||!img.complete)return null;
 let actor=rigs.get(id);
 if(!actor){
   if(!active)return {canvas:img,simple:true};
   if(rigs.size>2)rigs.delete(rigs.keys().next().value);
   let rig=Guests.makeRig(img,id,516);
   actor={...rig,stamp:-9};rigs.set(id,actor);
 }
 if(Math.abs(actor.stamp-t)>.037){let f=calm?0:((t*(.72+id%4*.047)+id*.11)%3);actor.frame(f);actor.stamp=t}
 return actor
}
const canvas=document.querySelector('#city'),c=canvas.getContext('2d',{alpha:false});
let W,H,M,S,ratio,compact;
function fit(){W=canvas.clientWidth;H=canvas.clientHeight;M=matchMedia('(orientation:portrait),(max-width:530px) and (min-height:520px)').matches;compact=H<=715;ratio=Math.min(devicePixelRatio||1,2,Math.sqrt(4500000/W/H));canvas.width=Math.round(W*ratio);canvas.height=Math.round(H*ratio);S=M?Math.min(W/410,H/790):Math.min(W/1300,H/824);c.setTransform(ratio,0,0,ratio,0,0)}
fit();
function plateau(g,cx,gy,scroll,depth,t,intro,night,s,calm){
 const dusk=(a,b)=>'rgb('+a.map((v,k)=>Math.round(v+(b[k]-v)*night)).join(',')+')';
 const bg=g.createLinearGradient(0,0,0,gy);
 bg.addColorStop(0,dusk([250,245,229],[164,207,202]));bg.addColorStop(.6,dusk([255,245,219],[255,217,160]));bg.addColorStop(1,dusk([248,219,171],[249,155,113]));g.fillStyle=bg;g.fillRect(0,0,W,H);
 let sunY=gy-s*(M?156:325),r=s*(M?87:189);
 if(!intro&&M){sunY=gy-s*125;r=s*74}
 let sunX=cx+(intro?1:-1)*s*(M?77:125)+s*(M?18:39)*Math.sin(scroll/(460*s));
 oval(g,sunX,sunY,r,r,dusk([255,184,75],[247,113,61]));
 let start=intro&&!M?W*.43:0;
 let wind=scroll*.095+t*5.2*s;
 for(let i=-1;i<7;i++){
   let inc=(M?155:301)*s,slot=Math.floor(wind/inc),k=slot+i;
   let x=start+(i-frac(wind/inc))*inc,y=gy-(M?134:253)*s-(1+Math.sin(k*3.77+.42))*(M?29:71)*s;
   if(y<14||x>W||x+(M?180:330)*s<start)continue;
   g.save();g.translate(x,y);let k2=(.94+.3*Math.cos(k*11))*s*(M?.45:.9);g.scale(k2,k2);fill(g,mist,k%2?'#bbd2c762':'#fffdf3dc');g.restore();
 }
 for(let i=0;i<4;i++){
    let x=sunX+(i*46-112)*s*(M?.54:1)+Math.sin(t*.47+i*.6)*12*s;
    let y=sunY-r*(.78+.08*Math.sin(t*.7+i))-(i%2)*16*s;
    if(y<16||x<start)continue;
    let flap=(4+3*Math.sin(t*3.4+i))*s*(M?.53:1),size=(10+i)*s*(M?.51:1);
    g.beginPath();g.moveTo(x-size,y-flap);g.quadraticCurveTo(x-size*.2,y-flap,x,y+1.2*s);g.quadraticCurveTo(x+size*.4,y-flap,x+size,y-flap);g.strokeStyle='#335e53';g.lineWidth=Math.max(1.2,s*2);g.stroke()
 }
 let back=s*(M?.63:1.24),height=154*back;
 let vx=-((scroll*.195)%(1440*back));
 for(let x=vx-1440*back;x<W;x+=1440*back){
   g.save();g.translate(x,gy-height);g.scale(back,back);
   fill(g,edges,dusk([193,213,193],[169,167,138]));stroke(g,cuts,'#80ac9b',1.65);stroke(g,etches,'#85ad9d',1.65);g.restore()
 }
 let layer=s*(M?.36:.73),cell=560*layer,pos=scroll*.384;
 for(let i=-2;i<Math.ceil(W/cell)+1;i++){
   let x=i*cell-pos%cell,k=Math.floor(pos/cell)+i,img=src(k%2?'trees':'row'),w=cell*1.1;
   if(!img.complete||!img.naturalWidth||x>W||x+w<0)continue;
   let h=w*(img.naturalHeight/img.naturalWidth);
   g.save();g.globalAlpha=intro&&!M?.43:.61;g.translate(x+(k%4===1?w:0),gy+2);g.scale(k%4===1?-1:1,1);g.drawImage(img,0,-h,w,h);g.restore()
 }
 if(intro&&!M){
   let fade=g.createLinearGradient(W*.15,0,W*.546,0);fade.addColorStop(0,'#fbf6e6');fade.addColorStop(.49,'#fbf6e6ee');fade.addColorStop(1,'#fbf6e600');g.fillStyle=fade;g.fillRect(0,0,W*.55,gy+3);
 }
 const land=g.createLinearGradient(0,gy,0,H);land.addColorStop(0,dusk([236,202,150],[234,187,136]));land.addColorStop(.29,'#f7daab');land.addColorStop(1,'#f6e6c0');g.fillStyle=land;g.fillRect(0,gy,W,H-gy);
 let p=s*(M?.65:1.37),step=83*p;
 g.save();g.translate(0,gy);g.fillStyle='#d5b184';g.fillRect(0,1,W,5*p);
 for(let i=-2;i<W/step+2;i++){
  let x=i*step-(scroll*.86)%step,k=i+Math.floor(scroll*.86/step);
  let a=.5+.5*Math.sin(k*512.59);
  g.fillStyle=k%3?'#ddd1ac':'#ecd7af';g.fillRect(x,0,step-p,4*p);line(g,x,-1,x+step,-1,'#ac966a',p);
  for(let j=0;j<5;j++){
   let q=frac(Math.sin(k*46.8+j*731)*184.9),px=x+q*step;
   let py=(13+(j*1.12+q*.85)*(H-gy)/p/5.7)*p;
   oval(g,px,py,(2+q*9)*p,(.6+.5*a)*p,k%2?'#ad704336':'#fff5d58a',-.02);
   if(j%2===0)oval(g,px+12*p,py+4*p,(1+a*2)*p,p,'#9d5b2c44');
  }
 }
 g.restore();
 if(!intro&&M){let shade=g.createLinearGradient(0,gy+20*s,0,H*.8);shade.addColorStop(0,'#f8e6bd00');shade.addColorStop(1,'#fcf7e9');g.fillStyle=shade;g.fillRect(0,gy+20*s,W,H-gy-20*s)}
}
function botanical(g,x,y,scale,time,mirror){
 g.save();g.translate(x,y);g.scale(mirror?-scale:scale,scale);g.rotate(.027*Math.cos(time*1.9));
 for(let i=0;i<5;i++){let X=i*16-24,Y=-(i%2?41:27)-i*5;line(g,0,3,X,Y,'#075e4e',2.5);oval(g,X*.8-7,Y*.68,7,18,i%2?'#629849':teal,-.85);oval(g,X*.6+5,Y*.52,5,14,i%2?'#37754e':teal,.9);if(i%2===0){oval(g,X,Y,7,7,red);oval(g,X+2,Y-2,2,2,sun)}}
 g.restore()
}
function props(g,x,y,w,h,r,t,won,age,s){
 g.save();g.translate(x-w/2,y-h);let v=h/360;
 if(r.id==='wheel'){fair(g,w,h,t,won,age);g.restore();return}
 let im=src(r.id);if(!im.complete||!im.naturalWidth){g.restore();return}
 if(['river','bridge'].includes(r.id)){
   let water=13*v;
   g.fillStyle='#216766';g.fillRect(-w*.07,h-water,w*1.14,water);
   for(let j=0;j<2;j++)oval(g,j?w*1.07:-w*.07,h-water/2,w*.055,water*.5,'#216766')
 }
 g.drawImage(im,0,0,w,h);
 const dot=(a,b,rad,clr)=>oval(g,a*w,b*h,rad*v,rad*v,clr);
 function steam(X,Y){for(let j=0;j<3;j++){
  let p=frac(t*.349+j/3);
  g.save();g.translate(X*w+(j-1)*14*v+Math.sin(p*6+j)*v*7,h*Y-p*h*.17);g.scale(v*(1+p),v*(1+p));g.globalAlpha=.8*Math.sin(p*pi);
  stroke(g,'M0 0 C15 -6 -17 -13 2 -24','#fffdfa',3);g.restore()
 }}
 function shimmer(a,b,sz=1){glimmer(g,w*a,h*b,v*10*sz,Math.pow(Math.max(0,Math.sin(t*2.55+a*17)),3))}
 switch(r.id){
 case 'bath':
   steam(.38,.194);steam(.64,.09);
   for(let [a,b] of [[.221,.35],[.46,.55],[.353,.352],[.107,.62],[.57,.36]]){let active=won?.37+.28*Math.sin(t*3+a*13):Math.max(0,.34*Math.cos(t*1.67+a*13));if(active>0){g.fillStyle='rgba(255,201,93,'+active+')';g.fillRect((a-.012)*w,(b-.03)*h,.024*w,.06*h)}}
   shimmer(.715,.414);break;
 case 'garden':{
  for(let j=0;j<8;j++){let d=frac(t*.16+j*.279),a=frac(j*.384);oval(g,(a*.8+.06+.067*Math.sin(t+j))*w,h*(.29+d*.65),5*v,2.7*v,j%2?red:'#fdb942',d*8+j)}
  break}
 case 'theatre':
   for(let j=0;j<5;j++){let X=.284+.108*j;g.save();g.globalAlpha=.26+.15*Math.sin(t*2-j);if(won)g.globalAlpha=.74;g.fillStyle='#ffb749';g.beginPath();g.roundRect(X*w,.8*h,w*.045,h*.102,[.02*w,.02*w,0,0]);g.fill();g.restore()}
   shimmer(.5,.132,1.53);break;
 case 'tower':
  for(let k=0;k<4;k++){let p=frac(t*.49+k*.25);g.globalAlpha=1-p;oval(g,.54*w,.941*h,42*v*p,5*v*p,'#fce092')}g.globalAlpha=1;shimmer(.544,.226);break;
 case 'street':case 'house':{
  const slots=r.id==='street'?[.126,.223,.314,.677,.783,.884]:[.503,.602,.691,.798,.9];
  for(let j=0;j<slots.length;j++){let a=slots[j],u=Math.max(0,Math.sin(t*2-j*1.22));if(won)u=.84;g.save();g.globalAlpha=.53*u;g.fillStyle='#ffce6c';g.fillRect((a-.015)*w,h*(r.id==='street'?.49:.55),w*.03,h*.129);g.restore()}break}
 case 'museum':{
  let r=h*.047;g.save();g.translate(w*.5,h*.1);oval(g,0,0,r,r,mid);g.rotate(t*.21);line(g,0,0,0,-.91*r,light,2*v);line(g,0,0,.76*r,0,sun,2.7*v);g.restore();shimmer(.526,.082);break}
 case 'bridge':case 'river':
  for(let k=0;k<17;k++){let p=frac(k*.19+t*.046),yr=h*(.95+.047*frac(k*.68));line(g,p*w*.94,yr,p*w*.94+v*(8+5*Math.sin(t+k)),yr,light,1.37*v)}
  if(r.id==='bridge'){for(let k=0;k<3;k++){let d=frac(t*.16+k/3);g.save();g.translate(w*(.51+.12*Math.sin(2*d+k)),h*(.63-.42*d));g.scale(v*.74,v*.74);g.globalAlpha=(won?1:.72)*Math.sin(d*pi);fill(g,'M0 5 Q-15 -4 -9 -9 Q-4 -13 0 -7 Q9 -16 10 -8 Q13 -4 0 5',red);g.restore()}}
  else for(let i=0;i<4;i++)shimmer([.083,.239,.433,.643][i],[.716,.532,.37,.218][i]);
  break;
 case 'trinity':case 'sign':
  for(let [a,b] of r.id==='trinity'?[[.517,.25],[.635,.32],[.418,.327],[.188,.17]]:[[.279,.157],[.729,.25],[.499,.429]])shimmer(a,b,1.3);
  break;
 case 'cats':
  shimmer(.4,.236);shimmer(.719,.566);shimmer(.322,.4);
  dot(.191,.177,6+Math.cos(t*2),'#ffd8739e');break;
 case 'circus':
  shimmer(.496,.119,2.3);shimmer(.777,.694);
  for(let i=0;i<3;i++){let k=frac(t*.33+i/3);dot(.349+.31*k,.51-.198*Math.sin(pi*k),7,[red,sun,teal][i])}break;
 case 'fountain':
  for(let j=0;j<14;j++){
   let dir=j%2?1:-1,x0=w*(.5+dir*(.13+(j%7)*.045)),y0=h*.92,dist=dir*(.15+.032*Math.cos(j*76))*w,toH=(.11+.066*Math.sin(t*2+j)+j%4*.049+(won?.08:0))*h;
   g.beginPath();g.moveTo(x0,y0);g.quadraticCurveTo(x0+dist*.64,y0-toH*2,x0+dist,y0);g.strokeStyle=j%2?'#75e5d5de':'#f4fff2eb';g.lineWidth=1.75*v;g.stroke();
   let k=frac(t*.89+j/5);oval(g,x0+dist*k,y0-4*toH*k*(1-k),2.4*v,3.7*v,'#effff6')
  }break;
 }
 g.restore()
}
// Ground, houses and foot shadows are computed in the same street coordinates.
const measures={bath:.638,theatre:.635,cats:.651,garden:.642,bridge:.566,river:.640,trinity:.634,street:.47,tower:.764,museum:.616,circus:.524,fountain:.698,sign:.713,house:.493,wheel:1};
const offset={0:.018,2:0,3:.004,4:0,5:0,6:0,8:.002,11:.032,12:.02,14:.006,15:.016,17:.034,19:.052,20:.022};
let readyK=false;Puppet.ready.then(()=>{readyK=true});
const geometry=(view)=>{
 let intro=view==='intro',trav=view==='travel';
 let y=H*(M?(intro?.655:trav?.607:(compact?.427:.436)):(intro?.743:.75)),x=W*(M?.5:intro?.723:trav?.50:W/H<1.41?.272:.288);
 let bh=M?(intro?Math.min(H*.278,W*.53):trav?Math.min(H*.338,W*.638):Math.min(H*(compact?.254:.288),W*.531)):H*(intro?.526:.516);
 let h=M?Math.min(H*(intro?.238:trav?.298:.213),W*.449):Math.min(H*(intro?.492:.458),W*(intro?.31:.286));
 let base=y+Math.max(h*(M?.198:.21),S*13);
 if(M&&!intro&&!trav)base=Math.min(H*(compact?.453:.472),base);
 let maxW=M?.814*W:intro?.476*W:W/H<1.41?.455*W:.478*W;
 let dx=M?Math.min(W*.277,.445*maxW):Math.min(.364*maxW,.328*H);
 let world=h/535*1200;let stride=Math.ceil((W*.7+maxW*.44)/(world*.25))*world*.25;
 return {x,y,base,h,bh,dx,maxW,stride,world,step:300*stride/world}
};
let clocks=new Map();
// Two riverbank paintings share the pavement line. A feathered wipe follows the walker.
const smooth=v=>{v=clamp(v,0,1);return v*v*(3-2*v)};
let bankLayer=document.createElement('canvas'),bank=bankLayer.getContext('2d');
function riverside(pos,t,y,focus,base){
 if(pos<=5.12||pos>=7.89)return;
 const amount=smooth((pos-5.12)/.77)*smooth((7.89-pos)/.80);
 if(bankLayer.width!==canvas.width||bankLayer.height!==canvas.height){bankLayer.width=canvas.width;bankLayer.height=canvas.height}
 bank.setTransform(ratio,0,0,ratio,0,0);
 const cross=smooth((pos-6.03)/.94);
 function paint(key,r,opacity){
   if(opacity<=0)return;
   const img=src(key);if(!img.naturalWidth||!img.complete)return;
   bank.clearRect(0,0,W,H);
   const h=y/.773,w=h*1.5,cx=focus+(r?.042:0)*W;
   const dx=(r?.37:.57),px=Math.min(0,Math.max(Math.min(0,W*.55-w),cx-w*dx+(r?7-pos:6-pos)*W*.38));
   const ext=px+w;
   bank.drawImage(img,px,0,w,h);
   for(let X=ext-.7,a=1;X<W;X+=w-.7,a*=-1){
     bank.save();bank.translate(a>0?X+w:X,0);bank.scale(-a,1);bank.drawImage(img,0,0,w,h);bank.restore()
   }
   if(h<H){
    let g=bank.createLinearGradient(0,h*.93,0,h+H*.19);
    g.addColorStop(0,'#f4d9af00');g.addColorStop(.26,'#f4d9af');g.addColorStop(1,'#f5c480');
    bank.fillStyle=g;bank.fillRect(0,h*.93,W,H-h*.93)
   }
   for(let j=0;j<39;j++){
    const q=frac(j*.73415+t*.021),v=frac(j*.3957),a=(.3+.7*Math.sin(t*1.38+j*2.7))**2;
    const x=px+w*(r?.014+q*.37:(j%2?.06+q*.19:.867+q*.119)),yy=h*(r?.437+(.22-.17*q)*v:.609+v*.142);
    oval(bank,x,yy,(.006+.012*v)*w,.0016*h,'rgba(255,244,187,'+(.84*a)+')');
   }
   if(!r){for(let side of [.27,.835])glimmer(bank,px+w*side,h*.28,11*S,.51+.38*Math.sin(t*1.31+side*7))}
   if(!M){
    const cream=bank.createLinearGradient(W*.49,0,Math.min(W*.8,ext),0);
    cream.addColorStop(0,'#fcf7e800');cream.addColorStop(.74,'#fcf7e8f3');cream.addColorStop(1,'#fcf7e8');
    bank.fillStyle=cream;bank.fillRect(W*.49,0,W*.51,H);
   }
   // The river enters from the right, then the walking path returns to town.
   const wipe=r?cross:1;
   if(wipe<1){
     let edge=W*(1.22-1.44*wipe),a=bank.createLinearGradient(edge-.21*W,0,edge+.21*W,0);
     a.addColorStop(0,'#0000');a.addColorStop(1,'#000');bank.globalCompositeOperation='destination-in';
     bank.fillStyle=a;bank.fillRect(0,0,W,H);bank.globalCompositeOperation='source-over'
   }
   c.save();c.globalAlpha=opacity;c.drawImage(bankLayer,0,0,W,H);c.restore()
 }
 if(cross<1)paint('entry',false,amount);
 if(cross>0)paint('quay',true,amount)
}
function draw({view,pos,i,t,age,calm,move,solved,dist,talk,angle,elapsed}){
 let intro=view==='intro',trav=view==='travel',r=route[i],z=geometry(trav?'talk':view),{x,y,h,bh,base,dx,stride,maxW}=z;
 const pan=trav&&!calm?Math.sin(pi*frac(pos))**2:0;
 const lateral=W*(M?0:.157)*pan;
 let sceneX=x+lateral;
 let p=pos*stride;
 let alt=calm?0:t,k=Math.max(x-dx,h*.51+W*.009)+lateral;
 if(M&&trav){let down=H*.176*pan;y+=down;base+=down;}
 c.lineJoin='round';c.lineCap='round';c.globalAlpha=1;
 let evening=intro?0:clamp((pos-10)/3,0,1);
 plateau(c,sceneX,y,p,1,alt,intro,evening,S,calm);
 if(!intro)riverside(pos,alt,y,sceneX,base);
 const indices=intro?[0]:[Math.floor(pos)-1,Math.floor(pos),Math.floor(pos)+1,Math.floor(pos)+2].filter(n=>n>=0&&n<route.length);
 const actors=[];
 for(let n of indices){
   let obj=route[n],m=measures[obj.id],bw=Math.min(maxW,bh/m),vh=bw*m;
   let u=sceneX+(n-pos)*stride;
   if(u+bw*.7<0||u-bw*.7>W)continue;
   if(!trav&&n!==i)continue;
   prime(n);
   if(!intro&&trav&&n<route.length-1&&(n<5||n>=8)){let garden=src('trees'),V=stride-bw-18*S,gw=Math.min(V,bw*.76);if(garden.naturalWidth&&gw>0)c.drawImage(garden,u+stride*.52-gw*.5,y+2-gw*.519,gw,gw*.519)}
   if(n!==6&&n!==7){
    oval(c,u,y+1.6*S,bw*.513,Math.max(2,S*8),'#62381935');
    props(c,u,y,bw,vh,obj,alt,solved>n,calm?5:n===i&&view==='reward'?age:6,S);
   }
   let gx=u+dx-(M?0:.009*W),gy=base+({0:.013,2:.012,3:.013,4:.009,5:.006,6:.009,8:.009,9:.011,10:.012,12:.01,14:.01,15:.012,17:.013,19:.014,20:.01}[obj.guest]||0)*h;
   let hh=obj.size*h*(intro?1.034:1);
   if(obj.guest===0&&intro)hh=h*.80;
   actors.push({obj,gx,gy,hh,n});
 }
 for(let {obj,gx,gy,hh,n} of actors){
    if(gx+hh*.66<0||gx-hh*.66>W)continue;
    let active=Math.abs(n-pos)<.68;
    let rig=getActor(obj.guest,alt,active,calm);if(!rig)continue;
    let f=rig.canvas;
    const sw=hh*f.width/f.height,footY=gy-(obj.id==='river'?.16:0)*hh;
    oval(c,gx,footY+S*1.2,Math.min(sw*.4,h*.329),Math.max(2.5,h*.019),'#73442446');
    c.save();c.translate(gx,gy);c.scale(obj.flip?-1:1,1);
    c.drawImage(f,-sw/2,-hh,sw,hh);c.restore();
    if(!calm&&!trav&&!intro&&n===i&&view==='talk'&&age>=talk){
     for(let j=0;j<3;j++){let u=frac((alt+j*.48)*.77);c.save();c.globalAlpha=Math.sin(pi*u)*.92;c.translate(gx-hh*(.36+.16*u),gy-hh*(.83+.15*u)+j*4*S);c.rotate(-.83+j*.42);line(c,0,0,0,-7*S,red,2.3*S);c.restore()}
    }
 }
 if(readyK){
    c.save();c.translate(k,base+S*.6);c.scale(h/535,h/535);c.translate(-282,-588);
    oval(c,282,588,move>0?127:95,10,'#8c4c323d');
    let mode=intro?'':view==='talk'||view==='quiz'?'ask':view==='reward'||view==='end'?'yes':'';
    let q=intro||trav||calm?-10:view==='talk'?age*2.3/talk:view==='quiz'?age+2.5:age;
    Puppet.draw(c,dist,calm?0:move,alt,q,calm,mode,1+i%3);c.restore();
 }
 if(!M){
    for(let j=0;j<3;j++){let xx=(j*W*.55-p*1.162)%(W*1.68);if(xx<0)xx+=W*1.68;if(!j&&intro)continue;
      botanical(c,xx,H+.017*H,(j%2?1.16:.91)*S,alt,j%2)}
    if(!intro)botanical(c,W-12*S,H+6*S,1.49*S,alt,true);
    if(!intro)botanical(c,31*S,H+6*S,1.13*S,alt,false)
 }
 if(!calm&&view==='reward'&&age<2.3){
   for(let j=0;j<30;j++){let q=clamp((age-.027*j)/1.47,0,1);if(q===1||q===0)continue;
    let ang=(.089+j*.034)*pi,X=x+Math.cos(ang)*h*.79*q,Y=base-h*.48-h*q*(1.45+Math.sin(ang)*.62)+1.98*h*q*q;
    c.save();c.globalAlpha=Math.sin(q*pi);c.translate(X,Y);c.rotate(q*8+j);c.fillStyle=[teal,red,sun,light][j%4];c.fillRect(-4*S,-7*S,8*S,14*S);c.restore()
   }
 }
}
return {draw,fit,ready,prime,geometry,get width(){return W},get height(){return H},get portrait(){return M}};
})();
