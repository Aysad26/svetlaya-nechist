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
// The rim, base and suspended cars are separate prints on the same sheet.
// Each pair of numbers is a real rivet in the painting, not a regular polygon.
const tales=[[12,112,130],[152,111,132],[292,107,131],[432,111,132],[572,113,128]];
const arch=new Path2D('M1112 465V248Q1155 161 1256 158Q1357 161 1393 248V465Z');
function loadFair(){
 src('fair');src('dial');
}
function fair(g,W,H,t,won,delta){
 loadFair();
 const sheet=src('fair'),clock=src('dial');
 if(!sheet.naturalWidth||!clock.naturalWidth)return;
 g.save();g.scale(W/540,H/540);g.imageSmoothingEnabled=true;
 drawWheel(g,sheet,t);
 // The pivots of all articulated pieces share the coordinate system of the print.
 function layer(page,x,y,w,h,ax,ay,X,Y,sx,sy,rotation=0){
   g.save();g.translate(X,Y);g.rotate(rotation);g.scale(sx,sy);
   g.drawImage(page,x,y,w,h,x-ax,y-ay,w,h);g.restore()
 }
 g.translate(270,314);
 layer(clock,24,2,980,1009,523,492,0,0,.199,.199);
 layer(clock,1052,630,82,334,1093,921,0,0,.139,.119,-1.05+t*.008);
 layer(clock,1201,540,78,426,1240,925,0,0,.127,.127,.76+t*.096);
 layer(clock,1334,794,99,99,1383,844,0,0,.151,.151);
 for(let i=0;i<12;i++){
   const phi=(i-3)*pi/6,part=won?clamp((delta-.098*i)*2.09,0,1):0;
   const opening=.5-.5*Math.cos(pi*part);
   g.save();g.translate(Math.cos(phi)*112,Math.sin(phi)*112);g.scale(.105,.105);g.translate(-1256,-278);
   g.drawImage(clock,1028,26,450,480,1028,26,450,480);
   if(opening>0){
     g.save();g.clip(arch);
     const [x,w,h]=tales[i%tales.length];
     g.drawImage(clock,x,1034,w,h,1105,148+6*Math.sin(2*t+i),299,325);
     // Foreshorten the two leaves toward separate hinges, keeping the casing fixed.
     const k=Math.cos(opening*pi/2);
     if(k>.005){
       g.drawImage(clock,1111,156,145,312,1111,156,145*k,312);
       g.drawImage(clock,1256,156,140,312,1396-140*k,156,140*k,312)
     }
     g.restore()
   }
   g.restore()
 }
 g.restore()
}
const pics=new Map(),rigs=new Map(),painted={};
const src=(key,friend=false)=>{if(!pics.has(key))pics.set(key,image((friend?'cast/':'town/')+key+'.webp'+(friend?'?art=17e':'')));return pics.get(key)};
function prime(i){const o=route[i];if(!o)return;src(o.guest,true);if(o.id==='bridge'||o.id==='river'){src('span');src('river')}else if(o.id==='wheel')loadFair();else src(o.id)}
// Keep the same image objects for decoding and drawing. No background or
// actor of the opening scene may be silently skipped during the first paint.
function illustrations(){
 const entrance=route[0];
 return [
   ...Puppet.parts,src(entrance.id),src(entrance.guest,true),
   src('row'),src('trees'),src('paper'),src('kika')
 ]
}
function getActor(id,t,active,calm,lip){
 let img=src(id,true);if(!img.naturalWidth||!img.complete)return null;
 let actor=rigs.get(id);
 if(!actor){
   if(!active)return {canvas:img,simple:true};
   if(rigs.size>2)rigs.delete(rigs.keys().next().value);
   let rig=Guests.makeRig(img,id,516);
   actor={...rig,stamp:-9};rigs.set(id,actor);
 }
 if(Math.abs(actor.stamp-t)>.037){let f=calm?0:((t*(.72+id%4*.047)+id*.11)%3);actor.frame(f,calm?null:lip);actor.stamp=t}
 return actor
}
const canvas=document.querySelector('#city'),c=canvas.getContext('2d',{alpha:false});
let W,H,M,S,ratio,compact,streetCamera;
function fit(){if(W!==canvas.clientWidth||H!==canvas.clientHeight)streetCamera=null;W=canvas.clientWidth;H=canvas.clientHeight;M=matchMedia('(orientation:portrait),(max-width:530px) and (min-height:520px)').matches;compact=H<=715;ratio=Math.min(devicePixelRatio||1,2,Math.sqrt(4500000/W/H));canvas.width=Math.round(W*ratio);canvas.height=Math.round(H*ratio);S=M?Math.min(W/410,H/790):Math.min(W/1300,H/824);c.setTransform(ratio,0,0,ratio,0,0)}
fit();
function plateau(g,cx,gy,scroll,depth,t,intro,night,s,calm,frame){
 const dusk=(a,b)=>'rgb('+a.map((v,k)=>Math.round(v+(b[k]-v)*night)).join(',')+')';
 g.fillStyle=dusk([252,243,218],[255,214,167]);g.fillRect(0,0,W,H);
 let sunY=gy-s*(M?156:325),r=s*(M?87:189);
 if(!intro&&M){sunY=gy-s*125;r=s*74}
 if(frame){sunY=gy-frame.horizon;r=Math.min(92*s,frame.sky*.237)}
 let sunX=cx+(intro?1:-1)*s*(M?77:125)+s*(M?18:39)*Math.sin(scroll/(460*s));
 oval(g,sunX,sunY,r,r,dusk([255,184,75],[247,113,61]));
 let start=intro&&!M?W*.43:0;
 let wind=scroll*.095+t*5.2*s;
 for(let i=-1;i<7;i++){
   let inc=(M?155:301)*s,slot=Math.floor(wind/inc),k=slot+i;
   let x=start+(i-frac(wind/inc))*inc,y=gy-(M?134:253)*s-(1+Math.sin(k*3.77+.42))*(M?29:71)*s;
   if(frame)y=gy-frame.sky*(.57+.26*(.5+.5*Math.sin(k*3.77+.42)));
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
 g.fillStyle=dusk([246,222,185],[249,212,170]);g.fillRect(0,gy,W,H-gy);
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
 case 'trinity':case 'sign':
  for(let [a,b] of r.id==='trinity'?[[.517,.25],[.635,.32],[.418,.327],[.188,.17]]:[[.279,.157],[.729,.25],[.499,.429]])shimmer(a,b,1.3);
  break;
 case 'cats':
  shimmer(.4,.236);shimmer(.719,.566);shimmer(.322,.4);
  dot(.191,.177,6+Math.cos(t*2),'#ffd8739e');break;
 case 'circus':
  shimmer(.496,.119,2.3);shimmer(.777,.694);
  for(let i=0;i<3;i++){let k=frac(t*.33+i/3);dot(.349+.31*k,.51-.198*Math.sin(pi*k),7,[red,sun,teal][i])}break;
 case 'fountain': {
  // The landing and takeoff coordinates refer to the open water in the 642 × 448 drawing.
  // Keep both ends between the pedestals, above the front lip, even in the finale.
  const sprays=[[66,171,67],[88,211,100],[164,258,86],[252,205,51],[265,95,128],[566,467,67],[543,425,100],[473,376,86],[386,428,51],[377,542,128]];
  g.save();g.beginPath();g.rect(.082*w,0,.833*w,.912*h);g.clip();
  sprays.forEach(([a,b,H],j)=>{
    let side=j>=5?1:-1,k=j%5,phase=t*2.15+k*.75+side*.23;
    let x0=w*a/642,x1=w*b/642,dy=(H*(.77+.21*Math.sin(phase))+(won?10:0))*h/448;
    let y0=403*h/448,y1=405*h/448;
    g.beginPath();g.moveTo(x0,y0);g.quadraticCurveTo((x0+x1)*.5,(y0+y1)*.5-2*dy,x1,y1);
    g.strokeStyle=k%2?'#b6f8e9ec':'#f4fff3ea';g.lineWidth=(1.25+.34*(1+Math.sin(phase)))*v;g.stroke();
    for(let drop=0;drop<2;drop++){
     let q=frac(t*(1.25-.07*k)+j*.29+drop*.53),px=x0+(x1-x0)*q,py=y0+(y1-y0)*q-4*dy*q*(1-q);
     oval(g,px,py,2.9*v,1.64*v,'#fffdee',Math.atan2(y1-y0+4*dy*(2*q-1),x1-x0))
    }
    oval(g,x1,y1,(3.1+Math.cos(phase*4))*v,.95*v,'#cdf1e4')
  });g.restore();break;
 }
 }
 g.restore()
}
// Ground, houses and foot shadows are computed in the same street coordinates.
const measures={bath:.638,theatre:.635,cats:.651,garden:.642,bridge:.566,river:.640,trinity:.634,street:.47,tower:.764,museum:.616,circus:.524,fountain:.698,sign:.713,house:.493,wheel:1};
const offset={0:.018,2:0,3:.004,4:0,5:0,6:0,8:.002,11:.032,12:.02,14:.006,15:.016,17:.034,19:.052,20:.022};
// On a phone the card may take anywhere from two lines to half the screen.
// Its untransformed top is the near edge of the street, including safe insets.

function frameStreet(z,bounds,now,calm,trav,pos){
 const room=bounds.bottom-bounds.top;
 const bWidth=Math.min(W*.944,room*1.31);
 const building=Math.min(W*.684,room*.727);
 const floorGap=clamp((room-Math.min(building,bWidth*.64))*.37,19*S,Math.min(105*S,room*.21));
 const near=bounds.bottom-floorGap;
 const arc=trav&&!calm?Math.sin(pi*frac(pos))**2:0;
 const target=trav?bounds.bottom-Math.min(floorGap,(86-18*arc)*S):near;
 // Ease changes of camera height without moving the controls. When a taller
 // card arrives, let the characters clear its edge during the page entrance.
 if(!streetCamera||calm)streetCamera={base:target,time:now};
 const dt=clamp(now-streetCamera.time,0,.1);
 const diff=target-streetCamera.base;
 let base=target-diff*Math.exp(-dt*(diff<0?24:13));
 if(Math.abs(diff)<.35)base=target;
 streetCamera={base,time:now};
 const depth=Math.min(z.h*.16,(base-bounds.top)*.12);
 const y=base-depth;
 const sky=Math.max(28,y-bounds.top);
 const horizon=sky*.66;
 return {...z,base,y,bh:building,maxW:bWidth,sky,horizon};
}
const geometry=(view)=>{
 let intro=view==='intro',trav=view==='travel';
 let y=H*(M?(intro?.655:trav?.607:(compact?.427:.436)):(intro?.743:.75)),x=W*(M?.5:intro?.723:trav?.50:W/H<1.41?.272:.288);
 let bh=M?(intro?Math.min(H*.278,W*.53):trav?Math.min(H*.338,W*.638):Math.min(H*(compact?.254:.288),W*.531)):H*(intro?.526:.516);
 let h=M?Math.min(H*(intro?.238:trav?.298:.213),W*.449):Math.min(H*(intro?.492:.458),W*(intro?.31:.286));
 if(M&&W<=600&&!intro&&!trav)h=Math.min(H*.248,W*.452);
 let base=y+Math.max(h*(M?.198:.21),S*13);
 if(M&&!intro&&!trav)base=Math.min(H*(compact?.453:.472),base);
 let maxW=M?.814*W:intro?.476*W:W/H<1.41?.455*W:.478*W;
 let dx=M?Math.min(W*.277,.445*maxW):Math.min(.364*maxW,.328*H);
 let world=h/535*1200;let stride=Math.ceil((W*.7+maxW*.44)/(world*.25))*world*.25;
 return {x,y,base,h,bh,dx,maxW,stride,world,step:300*stride/world}
};
let clocks=new Map();
// A single strip of the Tura. All distances are measured along the path,
// including the banks at each end. The postcard uses the same bridge drawing.
const shrubCache=new Map();
function grove(g,x,y,size,seed){
  if(!shrubCache.has(seed)){
    let layer=document.createElement('canvas');layer.width=470;layer.height=226;
    let ctx=layer.getContext('2d');ctx.lineCap='round';ctx.scale(2,2);paintBush(ctx,117,101,170,seed);shrubCache.set(seed,layer)
  }
  let v=size/170;g.drawImage(shrubCache.get(seed),x-117*v,y-101*v,235*v,113*v)
}
function paintBush(g,x,y,size,seed){
 const colors=['#174f45','#275b41','#3a703c','#617d35','#8f9b38','#c99d31','#f2b43c'];
 const rnd=n=>frac(Math.sin(5.527*seed+n*433.53)*7324.7);
 g.save();g.translate(x,y);g.scale(size/170,size/170);
 for(let i=0;i<8;i++){
  const px=-79+i*22.4,ht=24+rnd(i)*26+30*Math.sin(pi*i/7),shade=(i*3+seed)%4;
  const wide=20+14*rnd(i+8);
  g.save();g.translate(px,-.45*ht);g.scale(wide*.01,ht*.005);
  oval(g,0,0,92,90,colors[shade],.17);
  for(let k=0;k<11;k++){
    let theta=k*TAU/11,scale=.82+.13*rnd(i*200+k*5);
    oval(g,82*Math.sin(theta)*scale,71*Math.cos(theta)*scale,33+7*rnd(k),30+12*rnd(i+k),colors[shade],theta);
  }
  stroke(g,'M3 71L-9 -36 M0 34L34 -1 M-3 14L-43 -24 M-8 -11L14 -47','#184634ad',5.5);
  for(let n=0;n<39;n++){
    let a=TAU*rnd(i*154+n),r=86*Math.sqrt(rnd(10*i+87+n));
    let tx=Math.cos(a)*r,ty=Math.sin(a)*r*.88-7;
    oval(g,tx,ty,4+3*rnd(i*70+n),8+8*rnd(n+40),colors[Math.min(6,shade+1+(n%4===0?2:0))],n%2?.62:-.63)
  }g.restore();
 }g.restore()
}
function shore(g,x,y,u,gap,t,portrait,card=false,lamps=0,ground=0){
 const bridge=src('span'),stairs=src('river'),trees=src('trees');
 const drawIm=(a,X,Y,w,h)=>{if(a.complete&&a.naturalWidth)g.drawImage(a,X,Y,w,h)};
 g.save();g.translate(x,y);g.scale(u/1000,u/1000);
 const dx=gap*1000/u,top=portrait?404:416,river=portrait?114:99;
 const A=-488,B=dx+609,stepX=dx-358,stepW=668,stepH=portrait?474:426;
 const level=-river,base=level+16,crest=base-stepH*.764;
 // Quay walls recede into the hills. The river keeps the same horizon throughout.
 g.save();
 g.beginPath();g.moveTo(A-160,0);g.quadraticCurveTo(A-50,level+28,A+40,level);
 g.lineTo(B-170,level);g.quadraticCurveTo(B-43,level+5,B+28,0);g.closePath();g.clip();
 g.fillStyle='#176b6b';g.fillRect(A-176,level,B-A+260,river+4);
 for(let j=0;j<10;j++){
  let k=j/10,yy=level+river*k;
  g.fillStyle=['#134d50','#1f6461','#258382','#1b7474','#277977','#318a7e','#1f7674','#237974','#1d666a','#195e61'][j];
  g.fillRect(A-166,yy,B-A+284,river/10+1)
 }
 for(let j=0;j<280;j++){
  let v=frac(j*.618),a=frac(j*.47169),X=A-131+frac(j*.389268)*(B-A+220);
  X+=7*Math.sin(t*.8+j);
  if(X<-x*1000/u-100||!card&&X>(W-x)*1000/u+80)continue;
  let Y=level+river*v,reflect=Math.abs(X+220)<83*a+30;
  let width=4+24*a*a+.8*Math.cos(t*2.3+j),h=.39+.69*v;
  let tint=reflect?(j%3?'#ffdb81':'#fff3bd'):['#abd6be','#529989','#183f42','#cce4c8','#91afa1'][j%5];
  g.beginPath();g.moveTo(X-width,Y);g.lineTo(X+width*.36,Y-h);g.lineTo(X+width,Y+.4);g.lineTo(X-width*.35,Y+h);g.closePath();g.fillStyle=tint;g.fill();
 }
 g.restore();
 // Stone abutments and the low bank behind the bridge.
 fill(g,'M-721 1Q-616 -37 -562 -119L-429 -147L-298 -78L-470 -71Q-515 -17 -531 1Z','#68783c');
 fill(g,'M310 '+level+'Q416 '+(base-57)+' 505 '+(base-92)+' L575 '+(base-92)+' L672 '+level+'Z','#5f7f48');
 if(!card){
  let ridge=new Path2D();ridge.moveTo(335,level);ridge.quadraticCurveTo(557,level-129,651,level-47);ridge.bezierCurveTo(910,level-20,dx-246,level-91,dx+20,level-8);ridge.lineTo(dx+320,level);ridge.closePath();fill(g,ridge,'#588553');
  for(let n=0;n<11;n++)grove(g,446+n*(dx-854)/10,level-5,154+32*Math.cos(n*3.1),n+5);
  for(let j=0;j<3;j++)grove(g,483+j*58,level-32,131+j*4,2+j);
 }
 let bx=card?-463:-398,by=base-top;
 if(card)drawIm(trees,bx-358,base-213,413,214);
  drawIm(bridge,bx,by,1000,top);
 for(let i=0;i<4;i++){
   let X=bx+364+(i-1.5)*26,Y=base+7+i*6;
   line(g,X-27,Y,X+35,Y,'#e0cb8e',1.6);line(g,X+42,Y+5,X+58,Y+5,'#85bc9b',1.2)
 }
 for(let j=0;j<3;j++){
  let d=frac(t*.116+j/3);g.save();g.translate(56+Math.sin(4*d+j)*52,base-top*(.25+.27*d));g.scale(.72,.72);g.globalAlpha=.96*Math.sin(pi*d);fill(g,'M0 5 Q-15 -4 -9 -9 Q-4 -13 0 -7 Q9 -16 10 -8 Q13 -4 0 5',red);g.restore()
 }
 // Left and right edges of the cover cutout are hidden by the landing plantings.
 grove(g,card?-504:-399,base+8,165,1);grove(g,card?504:578,level+7,170,3);
 if(!card){
  // A convex shoulder continues the stepped terrace down to ground level on the right.
  let sx=stepX+stepW-14;
  g.save();g.translate(sx,0);
  fill(g,'M-30 '+crest+' C105 '+crest+' 209 -139 294 -91 Q379 -48 456 -1H-30Z','#5d803c');
  fill(g,'M-30 '+(crest+8)+' C85 '+(crest+9)+' 190 -121 293 -80 Q211 -122 169 -151 Q27 -274 -30 -269Z','#95a334');
  fill(g,'M-10 '+(crest+57)+' Q102 -270 167 -159 Q82 -256 -10 '+(crest+87)+'Z','#b9b253');
  for(let n=0;n<7;n++)grove(g,n*50+14,crest+58+(-crest-77)*Math.pow(n/6,1.22),111+14*Math.sin(n*5.7),n+3);

  g.restore();
  let ty=level-stepH*.914;
  g.save();g.beginPath();g.rect(stepX,ty-1,stepW,stepH*.914);g.clip();drawIm(stairs,stepX,ty,stepW,stepH);g.restore();
  // Soft plant silhouettes break up the straight cut of the printed terrace.
  for(let j=0;j<6;j++)grove(g,sx+36+(j%2)*21,crest+48+j*(-crest-58)/5,109+j*15,8-j);
  grove(g,stepX+4,level+3,93,3);
  for(let n=0;n<5;n++)grove(g,sx+102+n*62,-9,171-n*14,1+n);
  const lights=[[.238,.614],[.473,.446],[.635,.30],[.885,.116]];
  for(let l=0;l<4;l++){
    let [a,b]=lights[l],X=stepX+a*stepW,Y=ty+b*stepH;
    if(l<lamps)oval(g,X,Y,7.2,9,'#ffdb6d');
    glimmer(g,X,Y,11,(l<lamps?.87:.24)+.11*Math.cos(t*2.7+l))
  }
 }
 // Warm granite of the continuous walkway. Its front edge meets the other street scenes.
 const L=A-167,R=B+143;
 g.fillStyle='#c8814c';g.fillRect(L,-9,R-L,8);g.fillStyle='#f5d6a0';g.fillRect(L,-9,R-L,4);
 for(let X=L+7;X<R;X+=61)line(g,X,-8.6,X+1,-1,'#835134',1);
 if(!card){
   // Street furniture stands on the near pavement, independently of the high waterline.
   for(const [start,wide] of [[-835,410],[dx+345,410]]){
     const ht=wide*389/749;
     oval(g,start+wide*.5,ground-1,wide*.515,4.1,'#6e3c1e46');
     drawIm(trees,start,ground+1-ht,wide,ht);
   }
   grove(g,-462,ground,150,2);grove(g,-805,ground,99,1);
   grove(g,dx+358,ground,128,3);grove(g,dx+722,ground,110,2)
 }
 g.restore()
}
let postcardReady;
function previewBridge(){
 if(!postcardReady)postcardReady=Promise.all(['span','trees','row'].map(x=>src(x).decode())).then(()=>{
  let sheet=document.createElement('canvas');sheet.width=1200;sheet.height=800;
  let b=sheet.getContext('2d');b.lineJoin=b.lineCap='round';
  b.fillStyle='#faf1d8';b.fillRect(0,0,1200,800);
  oval(b,360,264,215,215,'#ffa543');
  for(let i=0;i<6;i++){b.save();b.translate((i%3)*423-88+(i%2?112:0),108+85*(i%3)+103*Math.floor(i/3));b.scale(1.46,1.35);fill(b,mist,i%2?'#75b4aa':'#fffdfa');b.restore()}
  for(let j=0;j<4;j++){let x=807+j*47,y=96+43*Math.sin(j);stroke(b,'M'+x+' '+y+'q14 1 16 12q4 -11 19 -9','#174e47',3)}
  for(let i=0;i<3;i++){let im=src(i===1?'row':'trees');let h=465*im.naturalHeight/im.naturalWidth;b.drawImage(im,i*440-66,675-h,465,h)}
  shore(b,574,792,1225,1580,1.7,true,true);
  botanical(b,70,811,2.15,0,0);botanical(b,1140,812,2.6,.4,1);
  return sheet.toDataURL('image/webp',.94)
 }).catch(()=>{postcardReady=null;return 'town/span.webp'});
 return postcardReady
}
function riverside(pos,t,y,focus,stride,solved,streetY){
 if(pos<4.4||pos>8.5)return;
 const u=M?Math.min(W*1.03,y*1.204):Math.min(y*1.54,W*.572);
 let x=focus+(6-pos)*stride;
 if(x-u*.90>W||x+stride+u*.815<0)return;
 shore(c,x,y,u,stride,t,M,false,solved>7?4:window.quayLights||0,(streetY-y)*1000/u)
}
// Rowan at the two near edges, in the same inks as the book cover.
// Grow from outside the frame and let the paper conceal the stem ends.
const blade=new Path2D('M0 0C-4 -11 1 -23 8 -29C15 -17 10 -4 0 0');
const fallen=new Path2D('M0 0L-11 -3L-7 -5L-13 -11L-5 -9L-4 -16L1 -10L7 -14L6 -7L13 -7L8 -3L10 0Z');
function verge(g,bounds,base,t,pos,s,trav){
 const air=bounds.bottom-base;
 if(air<11*s)return;
 const factor=Math.min(s,air/68);
 const edge=bounds.bottom+(trav?30:4)*factor;
 function sprig(x,d,size,lean,paint){
   g.save();g.translate(x,edge);
   g.scale(d*size,size);g.rotate(lean);
   stroke(g,'M-24 7Q21 -1 56 -44M9 -7Q17 -20 12 -41M29 -18Q49 -18 64 -27','#164f43',2.55);
   const leaves=[[8,-8,-.63,1.24],[12,-24,-1,.89],[13,-27,.22,.90],[24,-13,-.38,1.03],[33,-22,.9,1.18],[40,-29,-.53,.91],[47,-36,.79,.77],[53,-42,.4,.64],[16,-9,1.36,1.05]];
   for(let j=0;j<leaves.length;j++){
     let [a,b,tilt,f]=leaves[j];
     g.save();g.translate(a,b);g.rotate(tilt);g.scale(f,f);
     fill(g,blade,paint[j%paint.length]);
     if(j%3===1)line(g,0,0,5,-18,'#f3cb6c',1.25);
     g.restore()
   }
   for(const [a,b] of [[9,-45],[18,-41],[9,-35],[56,-31],[63,-25],[53,-22]]){
     oval(g,a,b,5.7,5.7,red);oval(g,a+1,b-2.3,1.85,1.6,sun)
   }
   g.restore()
 }
 const wind=.024*Math.sin(t*1.4);
 const drift=5*factor*Math.sin(pos*TAU);
 const near=trav?1.32*factor:factor;
 sprig(-4*factor-drift,1,1.20*near,.11+wind,[teal,'#557b3b','#8a9e44','#185744']);
 sprig(W+2*factor-1.15*drift,-1,.96*near,-.08-wind,['#76913e',teal,'#185744','#569152']);
 // A few windblown leaves lie flat on the paving; the middle stays open.
 const step=W*1.07;
 for(let i=0;i<3;i++){
   const x=frac([.34,.42,.72][i]-pos*1.46)*step-.035*W;
   const y=base+air*[.53,.71,.37][i];
   const fade=clamp((Math.min(x,W-x)/W-.105)/.105,0,1);
   if(!fade)continue;
   const u=factor*[.8,.43,.64][i];
   g.save();g.globalAlpha=fade;g.translate(x,y);g.scale(u,u);
   oval(g,1,1,13,2,'#ab6f362b');
   g.scale(1,.54);g.rotate(i*1.46-.64);
   fill(g,fallen,['#dc8a32','#bb7833','#e6a738'][i]);
   line(g,-1,-7,.4,6,'#ab5929',1.55);g.restore()
 }
}
function draw({view,pos,i,t,age,calm,move,solved,dist,talk,angle,elapsed,voice,bounds}){
 let intro=view==='intro',trav=view==='travel',r=route[i],z=geometry(trav?'talk':view);
 if(bounds)z=frameStreet(z,bounds,t,calm,trav,pos);else streetCamera=null;
 let {x,y,h,bh,base,dx,stride,maxW}=z;
 const pan=trav&&!calm?Math.sin(pi*frac(pos))**2:0;
 const lateral=W*(M?0:.157)*pan;
 let sceneX=x+lateral;
 let p=pos*stride;
 let alt=calm?0:t,k=Math.max(x-dx,h*.51+W*.009)+lateral;
 if(M&&trav&&!bounds){let down=H*.176*pan;y+=down;base+=down;}
 c.lineJoin='round';c.lineCap='round';c.globalAlpha=1;
 let evening=intro?0:clamp((pos-10)/3,0,1);
 plateau(c,sceneX,y,p,1,alt,intro,evening,S,calm,bounds?z:null);
 // The horizon, building footprints and walking line are distinct planes.
 const streetY=y+(base-y)*(M?.43:.53);
 if(!intro)riverside(pos,alt,y,sceneX,stride,solved,streetY);
 const indices=intro?[0]:[Math.floor(pos)-1,Math.floor(pos),Math.floor(pos)+1,Math.floor(pos)+2].filter(n=>n>=0&&n<route.length);
 const actors=[];
 function foundation(x,foot,w){
   const r=Math.min(w*.015,7.8*S);
   oval(c,x,foot,w*.526,Math.max(1.8,r),'#75422032');
   oval(c,x,foot-.5*S,w*.487,Math.max(1.4,r*.43),'#47271346')
 }
 if(!intro){
   const garden=src('trees');
   for(const n of indices){
     if(n>=route.length-1||n>=5&&n<8)continue;
     const left=Math.min(maxW,bh/measures[route[n].id]);
     const right=Math.min(maxW,bh/measures[route[n+1].id]);
     const gw=Math.min(stride-(left+right)/2-26*S,maxW*.67);
     const center=sceneX+(n+.5-pos)*stride+(left-right)*.25;
     if(gw<10||!garden.naturalWidth||center+gw*.54<0||center-gw*.54>W)continue;
     const gh=gw*garden.naturalHeight/garden.naturalWidth,sy=streetY-2*S;
     foundation(center,sy,gw);
     c.drawImage(garden,center-gw*.5,sy-gh*.995,gw,gh)
   }
 }
 for(let n of indices){
   let obj=route[n],m=measures[obj.id],bw=Math.min(maxW,bh/m),vh=bw*m;
   let u=sceneX+(n-pos)*stride;
   if(u+Math.max(bw*.7,dx+obj.size*h*.65)<0||u-bw*.7>W)continue;
   if(!trav&&n!==i)continue;
   prime(n);
   if(n!==6&&n!==7){
    const wheel=obj.id==='wheel';
    const opened=wheel?view==='end'||(solved>n&&!(n===i&&(view==='talk'||view==='quiz'))):solved>n;
    foundation(u,streetY,bw*(wheel?.89:1));
    props(c,u,streetY+vh*(wheel?.002:.004),bw,vh,obj,alt,opened,calm?5:n===i&&view==='reward'?age:6,S);
   }
   let gx=u+dx-(M?0:.009*W),gy=base+({0:.013,2:.012,3:.012,23:.016,4:.009,5:.006,6:.009,8:.009,9:.011,10:.012,12:.01,14:.005,15:.012,17:.013,19:.014,20:.01}[obj.guest]||0)*h;
   let hh=obj.size*h*(intro?1.034:1);
   if(obj.guest===0&&intro)hh=h*.80;
   actors.push({obj,gx,gy,hh,n});
 }
 for(let {obj,gx,gy,hh,n} of actors){
    if(gx+hh*.66<0||gx-hh*.66>W)continue;
    let active=Math.abs(n-pos)<.68;
    if(trav){const pass=Math.sin(pi*frac(pos))**2;hh*=1-.14*pass;gy-=(base-streetY)*.69*pass}
    let rig=getActor(obj.guest,alt,active,calm,(n===i&&voice)?voice.lip:null);if(!rig)continue;
    let f=rig.canvas;
    const sw=hh*f.width/f.height,footY=gy-(obj.id==='river'?.165:.007)*hh;
    oval(c,gx+(obj.guest===23?sw*.125:obj.guest===3?-sw*.145:obj.guest===17?sw*.063:0),footY+S*1.2,Math.min(sw*(obj.guest===23?.385:obj.guest===17?.27:.4),h*.329),Math.max(2.5,h*.019),'#73442446');
    c.save();c.translate(gx,gy);c.scale(obj.flip?-1:1,1);
    c.drawImage(f,-sw/2,-hh,sw,hh);c.restore();
    if(!calm&&!trav&&!intro&&n===i&&view==='talk'&&(voice?voice.guest:age>=talk)){
     for(let j=0;j<3;j++){let u=frac((alt+j*.48)*.77);c.save();c.globalAlpha=Math.sin(pi*u)*.92;c.translate(gx-hh*(.36+.16*u),gy-hh*(.83+.15*u)+j*4*S);c.rotate(-.83+j*.42);line(c,0,0,0,-7*S,red,2.3*S);c.restore()}
    }
 }
 {
    c.save();c.translate(k,base+S*.6);c.scale(h/535,h/535);c.translate(-282,-588);
    oval(c,282,588,move>0?127:95,10,'#8c4c323d');
    let mode=intro?'':view==='talk'||view==='quiz'?'ask':view==='reward'||view==='end'?'yes':'';
    let q=intro||trav||calm?-10:view==='talk'?(voice?voice.q:age*2.3/Math.max(.01,talk)):view==='quiz'?age+2.5:age;
    Puppet.draw(c,dist,calm?0:move,alt,q,calm,mode,1+i%3,voice?voice.mouth:null);c.restore();
 }
 if(!M){
    for(let j=0;j<3;j++){let xx=(j*W*.55-p*1.162)%(W*1.68);if(xx<0)xx+=W*1.68;if(!j&&intro)continue;
      botanical(c,xx,H+.017*H,(j%2?1.16:.91)*S,alt,j%2)}
    if(!intro)botanical(c,W-12*S,H+6*S,1.49*S,alt,true);
    if(!intro)botanical(c,31*S,H+6*S,1.13*S,alt,false)
 }
 if(bounds)verge(c,bounds,base,alt,pos,S,trav);
 if(!calm&&view==='reward'&&age<2.3){
   for(let j=0;j<30;j++){let q=clamp((age-.027*j)/1.47,0,1);if(q===1||q===0)continue;
    let ang=(.089+j*.034)*pi,X=x+Math.cos(ang)*h*.79*q,Y=base-h*.48-h*q*(1.45+Math.sin(ang)*.62)+1.98*h*q*q;
    c.save();c.globalAlpha=Math.sin(q*pi);c.translate(X,Y);c.rotate(q*8+j);c.fillStyle=[teal,red,sun,light][j%4];c.fillRect(-4*S,-7*S,8*S,14*S);c.restore()
   }
 }
}
return {draw,fit,illustrations,prime,previewBridge,geometry,get width(){return W},get height(){return H},get portrait(){return M}};
})();
