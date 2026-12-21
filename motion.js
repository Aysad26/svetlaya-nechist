// Joint envelopes in the coordinate system of each illustration.
// Pivot, angle, centre of influence, horizontal and vertical radii.
const joints={
0:[[63,81,12,15,78,58,27],[45,137,-9,14,181,31,55]],
2:[[258,398,1,297,100,620,340]],
3:[],
4:[[91,34,-10,79,10,26,28]],
5:[[91,24,8,90,7,27,19]],
6:[[109,224,-11,167,175,48,67],[42,57,7,19,56,28,40]],
7:[],
8:[[67,161,-13,45,214,56,61],[154,72,6,185,97,37,50]],
12:[[45,121,11,37,53,37,81],[147,68,-10,141,46,16,24]],
13:[[55,192,12,27,197,35,30],[143,43,-13,151,43,17,18]],
14:[[66,70,-8,32,77,44,55]],
15:[],
16:[[145,117,11,159,68,34,61],[48,31,-12,48,19,19,23]],
17:[[87,67,-13,59,69,34,22],[155,64,15,171,70,19,18]],
18:[[75,49,-12,54,44,29,25],[28,173,16,18,171,21,24]],
19:[[111,67,-6,111,37,55,47]],
20:[[102,67,-10,70,32,42,46],[124,65,11,123,31,19,47]],
21:[[128,46,3,150,81,38,47]],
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
  c.beginPath();c.ellipse(0,-6,w,Math.max(1.6,h),0,0,Math.PI*2);c.fillStyle='#512c25';c.fill();c.strokeStyle='#291914';c.lineWidth=2.8;c.stroke()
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
 function cat(i,g,t){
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
  let wink=i?beat(.78,.89,.93,1.05,t):beat(1.93,2.06,2.12,2.23,t)
  if(i)lid(c,[804,80,843,85,16],wink,'#ed9234')
  else lid(c,[291,196,331,196,17],wink,'#ef9534')
  leg(hip[0],hip[1],g,false,false,1.06)
  leg(shoulder[0],shoulder[1],g,true,false,1)
  c.restore()
 }
 function frame(t){
  c.clearRect(-90,-36,1180,473)
  const u=t%3,stride=5*u/3
  cat(1,stride+.02,u);cat(0,stride+.29,u)
 }
 return {canvas,frame}
}

// The faces are measured in each original portrait at a common width of 400.
// Lids use the eye's own axis, height, complexion and line colour.
const portraits={
 0:[.84,.18,'#ffbe89',[[241,92,266,88,13],[277,85,294,82,11]],[298,103,23,2.4]],
 3:[.67,.09,'#e6aa73',[[92,162,112,166,10],[128,168,145,176,9]],[137,189,19,3.8]],
 4:[.87,.33,'#f47925',[[181,106,233,104,26],[261,99,303,95,24]],[248,124,23,-2]],
 5:[1.32,.08,'#36271f',[[105,163,145,139,23],[185,166,230,198,26]],[146,197,36,-4]],
 6:[1.05,.14,'#f4e3c9',[[152,112,193,101,28],[207,81,231,91,14]],[199,130,21,3.8]],
 8:[1.56,.23,'#ffce99',[[173,55,185,61,8],[198,70,218,69,7.5]],[196,84,13,1.9]],
 12:[.94,.39,'#687391',[[312,78,334,81,4.5],[342,76,347,68,3]],[345,86,13,-1.7]],
 13:[.68,.17,'#c7af59',[[211,72,237,70,16],[247,62,265,63,12]],[275,79,22,4]],
 14:[1.28,.13,'#ecb088',[[259,70,284,86,7],[294,97,312,87,6]],[264,109,14,2]],
 15:[1.79,.12,'#ab6544',[[226,73,252,69,13.3],[269,69,288,73,11.8]],[265,140,26,2.8]],
 16:[.91,.54,'#f8f6f7',[[102,72,134,91,5],[150,98,161,91,5.7]],[144,107,14,1.6]],
 17:[1.29,.34,'#a49b88',[[229,94,255,86,13],[273,77,292,70,12]],[291,94,19,3.8]],
 18:[.88,.5,'',[],[287,186,25,-5]],
 19:[1.3,.48,'#dfa05e',[[222,85,244,76,7],[255,65,273,66,5]],[218,120,23,3]],
 20:[.71,.7,'',[],[225,226,28,-5.5]],
 21:[1.1,.55,'',[],[298,185,32,5.5]],
 34:[1.47,.2,'#ef984e',[[299,79,330,93,5],[341,93,351,79,5.5]],[333,112,20,2.2]]
}
function lid(c,eye,amount,skin,smile=true,line='#35221b'){
 if(amount<.015)return
 const [x,y,a,b,h]=eye,w=Math.hypot(a-x,b-y)
 c.save();c.translate(x,y);c.rotate(Math.atan2(b-y,a-x))
 c.globalAlpha=ease(.01,.48,amount)
 const s=1.1
 // Close from the upper lid; on a laugh the lower lid lifts too.
 const brim=h*(smile?-.25:.28),edge=-h*.1*(1-amount)
 c.save();c.translate(w/2,-.32*h);c.scale(w*.73+s,h*1.32)
 const g=c.createRadialGradient(0,0,.57,0,0,1)
 g.addColorStop(0,skin);g.addColorStop(.33,skin+'ed');g.addColorStop(1,skin+'00')
 c.fillStyle=g;c.fillRect(-1,-1,2,2*amount+.11);c.restore()
 c.lineCap='round';c.lineWidth=Math.max(1.05,w*.09);c.strokeStyle=line
 c.beginPath();c.moveTo(-.7,Math.min(edge,0))
 c.quadraticCurveTo(w*.49,(1-amount)*(-1.9*h)+amount*brim*2,w+.5,Math.min(edge,0));c.stroke()
 c.restore()
}
function glint(c,x,y,rx,ry,p,color){
 if(p<=0)return
 c.save();c.translate(x,y);c.scale(rx,ry);c.globalAlpha=p
 const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,color);g.addColorStop(1,color+'00')
 c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()
}
function reaction(id,t){
 const [at,hold,skin,eyes,smile]=portraits[id]
 const joy=beat(at-.57,at+.08,at+hold+.25,at+hold+.98,t)
 let blink=beat(at-.115,at,at+hold,at+hold+.173,t)
 if([3,5,6,14].includes(id))blink+=beat(at+.34,at+.43,at+.46,at+.62,t)
 return {joy,blink,eyes,skin,smile}
}
function expression(c,id,t,w,h){
 const {eyes,skin,blink,joy}=reaction(id,t)
 if((!joy&&!blink)||[18,20,21].includes(id))return false
 c.save();c.scale(w/400,w/400)
 if([0,8,14,17].includes(id)){
  let [x,y,r]=({0:[252,100,16],8:[206,78,10],14:[297,106,11],17:[246,101,12],18:[212,148,18],20:[217,206,19]})[id]
  glint(c,x,y,r,r*.62,joy*.33,'#f46734')
 }
 eyes.forEach((eye,n)=>{
  if(id===5){if(!n)pugBlink(c,blink);return}
   if(id===17&&n===1)return
  lid(c,eye,blink,skin,![3,4,5,12,15,16,19,34].includes(id),id===5?'#120f0c':id===17?'#272623':id===12?'#24345b':'#30201b')
 })
 c.restore();return true
}

// The stationary silhouette and the two articulated arms are separate layers.
// Painting under the sleeves avoids exposing cut fingers at the widest pose.
function surface(w,h){
 const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h
 return canvas.getContext('2d')
}
function applause(img){
 const scale=1.2,c=surface(792,955),base=surface(792,955),near=surface(792,955),far=surface(792,955)
 for(const f of [base,near,far,c]){f.scale(scale,scale);f.lineJoin='round';f.lineCap='round'}
 base.drawImage(img,0,0,660,796)
 const outline='#b66b3e',shadow='#d88754'
 const gap='M142 305L223 302L266 323L311 361Q305 391 330 397L396 366Q432 349 459 389L465 451Q394 539 348 523C307 521 286 485 274 483L266 500L196 514L144 503Z'
 base.save();base.globalCompositeOperation='destination-out';ink(base,gap,'black');base.restore()
 base.save()
 base.clip(new Path2D(gap))
 ink(base,'M313 341Q302 380 342 386L435 354L465 460L414 510L330 535L210 507L204 418Z','#ffba7d')
 ink(base,'M239 498Q260 433 282 373Q291 345 313 348C296 382 315 424 370 381Q401 344 435 363Q465 375 466 481L415 508L364 569L194 519Z','#f4d8a2','#cc9755',3)
 for(let [x,y] of [[310,421],[366,478],[296,492],[424,417]]){
  base.save();base.translate(x,y)
  for(let n=0;n<6;n++){base.rotate(Math.PI/3);base.fillStyle='#e3a442';base.beginPath();base.ellipse(0,12,4.7,9,0,0,7);base.fill()}
  base.restore()
 }
 base.restore()
 function skin(ctx,x,y,r){
  const g=ctx.createRadialGradient(x,y,0,x,y,r)
  g.addColorStop(0,'#ffcb94');g.addColorStop(.7,'#ffb678');g.addColorStop(1,'#e79560');return g
 }
 // Each wrist keeps its connection to the elbow throughout the clap.
 ink(far,'M190 439Q180 468 197 489C218 516 276 499 260 442L251 391Q267 374 251 348L242 324Q233 314 228 327L230 345Q197 310 185 316Q180 318 181 323Q170 321 172 333Q163 337 171 350Q163 352 171 365Q184 390 204 403Z',skin(far,205,387,145),outline,2.4)
 ink(far,'M181 323Q200 333 212 350M172 333Q191 343 203 359M171 350Q184 354 195 370M227 346Q207 345 202 365M207 367Q222 364 228 376M204 403L219 410',null,shadow,2.5)
 ink(near,'M319 507Q285 486 258 428Q240 418 230 395Q218 368 233 370Q230 351 243 352Q242 340 254 340L267 352Q257 337 270 336Q281 333 297 363Q305 376 301 401Q329 415 357 437Q389 460 386 481C384 510 346 529 319 507Z',skin(near,279,406,151),outline,2.5)
 ink(near,'M233 370Q241 371 253 389M243 352Q255 359 265 377M266 351L277 366M301 400L287 415',null,shadow,2.4)
 // A fine stochastic print texture is fixed to each painted arm.
 for(let ctx of [far,near]){
  const p=ctx.getImageData(0,0,792,955),d=p.data;let seed=71
  for(let i=0;i<d.length;i+=4)if(d[i+3]){
   seed=(seed*16807)%2147483647;let f=15*(seed/2147483647-.5)
   for(let j=0;j<3;j++)d[i+j]+=f
  }
  ctx.resetTransform();ctx.putImageData(p,0,0)
 }
 function rotateLayer(layer,x,y,a){
  c.save();c.translate(x,y);c.rotate(a);c.translate(-x,-y);c.drawImage(layer.canvas,0,0,660,796);c.restore()
 }
 function frame(t){
  const u=beat(.04,.57,.6,.87,t)+.95*beat(.94,1.21,1.28,1.53,t)+.82*beat(1.63,1.96,2,2.25,t)
  const joy=beat(.39,.89,2.24,2.9,t),dip=5*Math.sin(Math.PI*u)
  c.clearRect(0,0,660,796);c.drawImage(base.canvas,0,0,660,796)
  const eyes=beat(.71,.91,1.15,1.42,t)+beat(2.07,2.23,2.38,2.57,t)
  lid(c,[280,202,320,207,37],eyes,'#ffc18c')
  lid(c,[363,230,419,240,41],eyes,'#ffc18d')
  glint(c,386,269,44,31,.31*joy,'#f75323')
  if(joy>0){
   c.save();c.globalAlpha=joy;c.translate(320,270);c.rotate(.27)
   ink(c,'M-38 -13Q-7 -4 37 -13Q31 '+(28+9*joy)+' 0 '+(29+8*joy)+'Q-24 '+(28+10*joy)+' -38 -13','#7e321d')
   ink(c,'M-26 -9Q-14 3 19 -7Q-5 -7 -26 -9','#ffefd2')
   ink(c,'M-19 20Q-5 8 17 20Q-4 '+(37+10*joy)+' -19 20','#e37550')
   c.restore()
  }
  c.save();c.translate(0,-dip)
  // Soft upper-arm caps hide both hinges when the palms part.
  ink(c,'M282 370C255 363 200 407 190 443C173 496 250 527 262 458L285 401',skin(c,225,421,109),outline,2.4)
  rotateLayer(far,225,463,-.86*u)
  ink(c,'M339 447Q374 402 388 387C421 349 485 401 437 461Q389 515 349 515Q321 520 307 482',skin(c,389,437,137),outline,2.8)
  rotateLayer(near,343,479,.77*u)
  c.restore()
 }
 return {canvas:c.canvas,frame}
}

// The distant firs, path, sled, shawl and foreground powder move at different speeds.
function winter(img){
 const c=surface(1260,1260),tau=Math.PI*2
 c.scale(1260/1640,1260/1640)
 function pine(x,y,size,color){
  c.save();c.translate(x,y);c.scale(size,size)
  ink(c,'M-12 0L-9 -52H-96L-52 -131H-78L-38 -207L-54 -205L0 -319L53 -213L35 -217L82 -132L55 -134L98 -56L12 -51L11 0Z',color)
  ink(c,'M-54 -205L0 -319L53 -213L2 -251Z M-78 -131L-38 -207L-16 -224L-30 -192Z M46 -133L98 -56L68 -67Z','#ecf7ef')
  c.restore()
 }
 function snow(x,y,r){
  c.fillStyle='#fffcf4';c.beginPath();c.arc(x,y,r,0,tau);c.fill()
 }
 function frame(t){
  const u=(t%3)/3,flow=u-Math.sin(u*tau)/tau,wind=flow*tau
  const lift=beat(.04,.3,2.38,3,t),jump=lift*(11*Math.sin(5*wind)+5*Math.sin(8*wind))
  c.clearRect(0,0,1640,1640)
  c.save();c.beginPath();c.arc(820,825,771,0,tau);c.clip()
  c.fillStyle='#7ed3ca';c.fillRect(0,0,1640,1640)
  ink(c,'M0 690Q420 408 894 592T1710 548V1700H0Z','#bce2ce')
  for(let k=0;k<2;k++){
   const step=k?335:244
   for(let j=0;j<9;j++){
    const x=(j+flow*(k?6:3))*step
    const px=((x+420)%(step*9))-420
    pine(px,1100-.21*px+(k?65:-72),.73+((j+2)%3)*.29,k?'#268d80':'#73b5a0')
   }
  }
  ink(c,'M0 1232Q450 1184 882 1005T1720 763V1750H0Z','#fffcef')
  ink(c,'M0 1378Q1103 1108 1710 911V964Q680 1341 0 1434Z M148 1584L1598 1147Q708 1493 148 1584Z','#d4e9e3')
  for(let k=0;k<47;k++)snow((k*323+flow*3280)%1640,(k*k*69+167+k*51+flow*1640)%1640,3+(k%4)*2.1)
  c.restore()
  c.save()
  const x=820+82*Math.sin(wind),y=820-.26*(x-820)
  c.translate(x,y)
  c.rotate(-.061+lift*.021*Math.sin(wind*4))
  c.translate(-724,-543)
  c.save();c.translate(709,985);c.rotate(-.23);c.fillStyle='#3b7c7833'
  c.beginPath();c.ellipse(0,0,435,25,0,0,tau);c.fill();c.restore()
  c.translate(0,jump)
  // Only free fabric moves. The knot stays registered with the coat.
  c.drawImage(img,0,0,825,1086,0,0,825,1086)
  c.drawImage(img,825,375,623,711,825,375,623,711)
  const wave=x=>{
   const f=(x-825)/623
   return lift*Math.pow(f,1.3)*(79*Math.sin(3*wind-f*6.92)+25*Math.sin(5*wind-f*8))
  }
  for(let i=825;i<1448;i+=9){
   const w=Math.min(9,1448-i),h=wave(i)
   c.save();c.transform(1,(wave(i+w)-h)/w,0,1,i,h)
   c.drawImage(img,i,0,w+.55,375,0,0,w+.55,375);c.restore()
  }
  const blink=beat(.81,1.02,1.34,1.56,t)+beat(2.29,2.43,2.47,2.6,t)
  lid(c,[532,115,572,119,15],blink,'#ffca91')
  lid(c,[602,133,653,145,22],blink,'#ffc98d')
  glint(c,626,169,63,38,lift*.28,'#ff632b')
  // Snow is kicked up from the point of contact, not from the rider.
  if(lift)for(let k=0;k<26;k++){
   const s=(k*.731+flow*6)%1
   c.globalAlpha=lift*(1-s)
   snow(1080+s*(175+k*7),886-4*s*(1-s)*(98+(k%6)*48)-s*105,8+4*(k%5))
  }
  c.restore()
 }
 return {canvas:c.canvas,frame}
}
// The little sigh and crumbs are surrounded by clear space in the originals.
// Each can therefore be animated without distorting the carved face.
function liftDetails(src,id,w,h){
 if(id!==18&&id!==21)return null
 const puff=id===21
 const detail=surface(w,h)
 detail.drawImage(src.canvas,0,0)
 const path=new Path2D(puff?'M309 225L316 212L386 212V274H309Z':'M336 193L373 179L379 231L348 231L336 214Z')
 src.save();src.resetTransform();src.scale(w/400,w/400);src.globalCompositeOperation='destination-out'
 src.fillStyle='#000';src.fill(path);src.restore()
 return function paint(c,t){
  const u=beat(.56,1.51,1.65,2.52,t)
  const breathe=beat(.48,.97,2.12,2.86,t)
  const x=puff?317:347,y=puff?215:200
  c.save();c.scale(w/400,w/400);c.translate(x,y)
  if(puff){
   const f=1-.32*breathe+.48*u
   c.translate(19*u+4*breathe,-9*u-6*breathe)
   c.globalAlpha=1-.91*beat(1.42,1.83,2,2.59,t)
   c.scale(f,f)
  }else{
   const f=Math.sin(6*Math.PI*t/3)**2*beat(.12,.6,1.9,2.9,t)
   c.translate(f*10,-f*14);c.rotate(.33*f)
  }
  c.translate(-x,-y);c.clip(path)
  c.drawImage(detail.canvas,0,0,400,h*400/w);c.restore()
 }
}
// The winter garden. All measurements below are in the native 1307px artwork.
// The plate is painted once and shared by every frame of the scene.
function garden(mila){
 const c=surface(1260,1400),cx=630,cy=707,sky=mila?'#70c6bd':'#84c4cf'
 c.beginPath();c.arc(cx,cy,589,0,Math.PI*2);c.clip()
 c.fillStyle=sky;c.fillRect(0,0,1260,1400)
 function dot(x,y,r,fill){c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=fill;c.fill()}
 if(!mila){c.translate(1260,0);c.scale(-1,1)}
 dot(431,569,340,'#ffb853')
 ink(c,'M13 687Q295 590 581 714T1237 639V1290H0Z','#acd9d1')
 // Distant elms on the riverbank.
 for(let i=0;i<17;i++){
  const x=18+82*i,y=805+36*Math.sin(1.7*i)
  c.fillStyle='#78b3ab'
  c.beginPath();c.ellipse(x,y-48,43+12*Math.sin(i),135+72*Math.cos(i*1.42),.07*Math.sin(i),0,7);c.fill()
 }
 ink(c,'M0 859C409 775 637 927 1299 786V1380H0Z','#eff9eb')
 ink(c,'M139 944Q706 888 999 923L724 950L1327 963Q429 986 139 944M0 1090Q478 1074 733 1101L1260 1078V1127Q553 1096 0 1113Z','#cee7d9')
 function elm(x,y,k){
  c.save();c.translate(x,y);c.scale(k,k)
  ink(c,'M-41 0C-12 -75 -14 -302 -28 -402L-118 -488L-181 -504L-116 -501L-188 -604L-84 -485L-36 -455L-54 -600L-102 -681L-57 -629L-46 -767L-31 -595L-5 -518L14 -647L42 -681L60 -785L56 -686L148 -784L38 -627L20 -482L136 -579L169 -718L160 -577L290 -691L164 -547L91 -495L169 -508L287 -544L196 -500L34 -457L14 -395Q16 -128 50 0Z','#28675f')
  ink(c,'M8 0L-8 -260L18 -56L47 0Z','#184f48')
  ink(c,'M-75 3Q-27 -29 -5 -15Q36 -41 87 5Z','#fffcef')
  c.restore()
 }
 elm(112,886,.93);elm(1171,915,.91)
 c.save();c.translate(978,939)
 const iron='#175649'
 glint(c,0,-439,172,174,.48,'#fff6ab')
 ink(c,'M-31 0L-23 -29L-16 -46L-13 -98L-7 -130L-6 -344L-20 -358L-19 -373L-36 -385L-57 -493H57L36 -385L19 -373L20 -358L6 -344L7 -130L13 -98L16 -46L23 -29L31 0Z',iron)
 ink(c,'M-42 -482H41L26 -390H-26Z','#ffd272')
 glint(c,0,-438,34,41,.93,'#fffec7')
 ink(c,'M-6 -483H6L4 -389H-4Z',iron)
 ink(c,'M-74 -491Q-16 -508 0 -539Q22 -504 74 -491Z',iron,iron,7)
 dot(0,-536,9,iron)
 ink(c,'M-76 -490Q-69 -510 -44 -509Q-24 -525 -5 -522L-32 -506L-15 -506Z M-46 0Q-25 -9 -6 -6Q16 -27 52 2Z','#fffdf0')
 c.restore()
 // Snow-covered cast-iron bench.
 c.save();c.translate(205,956)
 for(let x of [25,221]){
  ink(c,'M'+x+' 0q25 -58 2 -113m-4 60q-29 1 -18 -27q23 -16 25 4',null,iron,10)
 }
 for(let y of [-121,-96,-55]){
  c.fillStyle='#35766e';c.fillRect(0,y,287,19)
  ink(c,'M2 '+y+'q25 -14 66 -5q51 -8 128 -1q70 -12 90 6Z','#fffdf5')
 }
 c.restore()
 // Small flecks of print on both winter skies.
 let rand=23
 for(let k=0;k<20000;k++){
  rand=rand*16807%2147483647;let x=rand%1260
  rand=rand*16807%2147483647;c.fillStyle=k%2?'#fdedc622':'#00484512'
  c.fillRect(x,rand%1360,1.8,1.8)
 }
 return c.canvas
}
function snowCrystal(c,x,y,r,spin,opacity){
 if(opacity<.003)return
 c.save();c.translate(x,y);c.rotate(spin);c.scale(r/42,r/42);c.globalAlpha=opacity
 c.lineJoin=c.lineCap='round'
 for(let i=0;i<6;i++){
  c.rotate(Math.PI/3)
  ink(c,'M0 0V-40M-9 -32L0 -23L9 -32M-7 -19L0 -13L7 -19',null,'#fffdf3',4.6)
 }
 c.restore()
}
function turning(c,x,y,angle,paint){
 c.save();c.translate(x,y);c.rotate(angle);c.translate(-x,-y);paint();c.restore()
}
function rotatePoint(x,y,a,b,r){
 return [a+(x-a)*Math.cos(r)-(y-b)*Math.sin(r),b+(x-a)*Math.sin(r)+(y-b)*Math.cos(r)]
}
function masked(img,outline){
 const target=surface(img.naturalWidth,img.naturalHeight)
 target.clip(new Path2D(outline));target.drawImage(img,0,0)
 return target.canvas
}
function frost(c,x,y,dir,phase,amount){
 if(amount<.001)return
 c.save();c.translate(x,y);c.scale(dir,1)
 for(let k=0;k<5;k++){
  const p=Math.max(0,Math.min(1,phase*1.4-k*.092))
  c.globalAlpha=amount*(1-p)*.44
  c.beginPath();c.ellipse(18+155*p,11-66*p*p-4*k,14+55*p,12+28*p,-.39,0,7)
  c.fillStyle='#fffef2';c.fill()
 }
 c.restore()
}
function parkPortrait(img,id){
 const mila=id===9,park=garden(mila),c=surface(1260,1400)
 const body=mila?milaLayers(img):vadimLayers(img)
 function frame(t){
  t=t%3
  c.clearRect(0,0,1260,1400);c.drawImage(park,0,0)
  const flow=t/3-Math.sin(Math.PI*2*t/3)/(Math.PI*2)
  c.save();c.beginPath();c.arc(630,707,588,0,7);c.clip()
  for(let n=0;n<65;n++){
   c.beginPath()
   c.arc((n*347+97+45*Math.sin(flow*6.283185307+n))%1260,(n*461+133+1400*flow)%1400,3.8+n%5,0,7)
   c.fillStyle=n%3?'#fffef7ba':'#ffffffe2';c.fill()
  }
  c.restore()
  c.save();c.translate(mila?347:427,46)
  c.fillStyle='#254e451f';c.beginPath();c.ellipse(mila?224:196,1302,mila?186:188,16,0,0,7);c.fill()
  body(c,t)
  c.restore()
 }
 return {canvas:c.canvas,frame}
}
function milaLayers(img){
 // Hat, face and hair remain a single drawing, including the pompom.
 const head=masked(img,'M0 0H474V166L358 164L318 145L297 161L261 151L224 166L213 213L190 269L177 320H0Z')
 const torso=masked(img,'M251 151L297 158L372 162L397 221V271L380 298L358 327L332 346L314 357L317 399L363 416L397 400L450 401L470 852L378 853L376 877Q232 879 93 832L82 799L142 456L229 411L253 383L239 297L223 231L222 179Z')
 const glove=masked(img,'M280 383L311 362L365 320L389 290L399 238L434 193L474 204V380L416 369L373 397Q332 439 299 450Q271 447 258 414Z')
 const leg=masked(img,'M0 977L182 977L182 1103L144 1241H0Z')
 const boot=masked(img,'M200 1010H348L398 1040V1307H179L185 1073Z')
 const scarf=masked(img,'M313 442L357 424L379 575H310Z')
 return function draw(c,t){
  const reach=beat(.04,.64,.92,1.56,t),blow=beat(.98,1.66,1.99,2.52,t)
  const chin=.32*reach+.27*blow-.06*beat(2.28,2.56,2.62,3,t)
  const kick=beat(1.11,1.76,1.91,2.72,t)
  const upper=-.19*reach+.035*blow,fore=.56*reach-.27*blow
  const [ex,ey]=rotatePoint(301,403,235,273,upper)
  const [gx,gy]=rotatePoint(448,210,301,403,fore)
  const palmX=gx+ex-301,palmY=gy+ey-403
  const back=beat(.05,.4,.59,1.13,t)*.09
  turning(c,225,852,.45*kick-back,()=>{
   ink(c,'M214 829Q162 887 113 1018L148 1027Q206 939 264 875L263 824Z','#19171a')
   ink(c,'M196 864L247 897L271 857L221 835Z','#100d10')
   c.drawImage(leg,0,0)
  })
  ink(c,'M241 841Q201 918 221 1095L257 1097L304 842Z','#1b191a')
  ink(c,'M236 866L283 893L293 867Z','#0e0e0f')
  c.drawImage(boot,0,0)
  c.drawImage(torso,0,0)
  // Paint through the old arm position, retaining the wool scarf beneath it.
  ink(c,'M201 280Q191 360 236 421L315 455L367 401L344 317L298 248L246 221Z','#1d1919')
  ink(c,'M304 240Q346 251 350 243Q379 283 370 357L358 417L319 443L335 349Q336 285 304 240','#20362d','#141e1b',2.2)
  ink(c,'M327 249Q369 322 346 413M351 287Q363 337 361 386',null,'#162a24',3)
  ink(c,'M214 251Q193 177 262 139L311 160L278 239Z','#191417')
  ink(c,'M219 213Q193 164 249 140L293 153Q334 172 349 157Q371 204 341 202L291 201Z','#1e342b','#13191a',3)
  ink(c,'M219 186L270 165L328 184Q376 184 346 218Q343 234 293 221L214 207Z','#243b30')
  ink(c,'M233 182Q282 184 309 200Q349 214 355 201',null,'#152618',2.4)
  ink(c,'M253 131L299 125L296 158L260 164Z','#ffcb97')
  // The end of the scarf lies over the overcoat and beneath the moving arm.
  c.drawImage(scarf,0,0)
  turning(c,257,156,chin,()=>{
   c.drawImage(head,0,0)
   ink(c,'M159 220Q212 191 225 172C201 233 215 247 174 294Q168 310 130 315Q171 282 159 220','#100e10')
   ink(c,'M156 308Q196 313 190 259Q190 224 220 202M129 306Q183 320 177 258',null,'#161416',8)
   ink(c,'M193 215C144 260 219 289 146 313',null,'#201e20',3)
   const eyes=beat(1.47,1.63,1.98,2.21,t)
   lid(c,[267,76,290,66,15],eyes,'#ffc796')
   const lips=beat(1.45,1.71,1.89,2.13,t)
   if(lips){
    c.save();c.globalAlpha=lips
    ink(c,'M290 93Q310 89 323 81L332 99L300 109Q286 104 290 93','#ffca95')
    ink(c,'M313 93Q330 77 332 87Q337 94 322 97Z','#bb4329')
    ink(c,'M324 90Q331 85 333 89Q329 93 324 90','#592113')
    c.restore()
   }
   glint(c,280,92,25,18,.29*kick,'#fa6225')
   frost(c,333,88,1,(t-1.6)/.68,.7*beat(1.59,1.79,1.91,2.29,t))
  })
  // One fixed-length sleeve and a second pivot at the elbow.
  turning(c,235,273,upper,()=>{
   ink(c,'M193 314C167 236 226 184 261 238C284 276 318 343 339 386C362 433 282 474 254 419Q207 359 193 314Z','#231f20','#131112',3)
   ink(c,'M205 306Q215 370 259 417L242 375Z M296 355Q261 351 265 381Z','#141111')
   ink(c,'M197 251Q229 205 268 254M295 303L265 275',null,'#1b1716',3)
  })
  c.save();c.translate(ex-301,ey-403)
  turning(c,301,403,fore,()=>c.drawImage(glove,0,0));c.restore()
  // A falling crystal settles onto the embroidered mitten and takes off again.
  const catchIt=ease(.03,.78,t),takeoff=ease(1.73,2.71,t)
  const crystalX=palmX+155*(1-catchIt)+278*takeoff
  const crystalY=palmY-28-276*(1-catchIt)-202*takeoff-56*Math.sin(Math.PI*takeoff)
  snowCrystal(c,crystalX,crystalY,37+9*takeoff,1.74*catchIt-3.5*takeoff,beat(.06,.27,2.39,2.72,t))
 }
}
function vadimLayers(img){
 const head=masked(img,'M0 0H323L259 153L265 179L211 213L194 211L180 227L172 228L161 210L135 206L105 169H0Z')
 const torso=masked(img,'M206 211L257 167L266 122L422 64L360 689L320 699L204 712L177 713L174 731L161 731L155 711L94 703L118 563L127 510L137 476L72 452L83 256L128 213L159 208L176 229Z')
 const sleeve=masked(img,'M236 392Q266 282 338 291Q377 303 365 359Q361 403 275 506L239 525L208 500L196 458L223 427Z')
 const hand=masked(img,'M0 470L69 480L81 509L195 458Q239 441 269 510Q264 525 95 573L0 594Z')
 const farLeg=masked(img,'M114 704L186 715Q218 805 225 900L226 927L234 991L238 1083L232 1118L231 1172L234 1237L214 1251L204 1267L202 1307H84Z')
 const nearLeg=masked(img,'M193 712L325 696L390 1307H204L208 1272L215 1252L232 1237L237 1221L238 1173L231 1151L237 1122L238 1045L234 941L226 902Z')
 return function draw(c,t){
  const inhale=beat(.04,.8,1,1.58,t),warm=beat(.73,1.44,1.95,2.77,t)
  const bend=beat(1.02,1.57,1.81,2.55,t)
  const initial=beat(.02,.35,.45,.83,t),shift=beat(1.94,2.28,2.36,2.81,t)
  const dx=16*initial-16*shift,dy=7*(initial+shift)-11*inhale+7*bend
  const shoulder=.4*warm-.07*inhale,fore=1.65*warm-.14*inhale
  const neck=.43*inhale-.075*bend+.09*shift
  const [x,y]=rotatePoint(232,485,315,344,shoulder)
  // Two boots take the weight in turn. The torso settles before each lift.
  ink(c,'M145 685L285 674L252 863L228 922L192 869Z','#101012')
  c.save();c.translate(-7*initial,-25*initial)
  ink(c,'M154 704L221 716L218 881L184 835Z M183 1220L231 1193L233 1284L183 1281Z','#161418')
  c.drawImage(farLeg,0,0);c.restore()
  c.save();c.translate(8*shift,-21*shift);c.drawImage(nearLeg,0,0);c.restore()
  c.save();c.translate(dx,dy)
  c.drawImage(torso,0,0)
  ink(c,'M140 477L271 416L332 436L289 501L255 542L123 570L127 523Z','#666237')
  ink(c,'M138 463L122 581L145 580L166 436Z','#24221b')
  ink(c,'M163 429L144 601L158 601L177 434Z','#100f12')
  ink(c,'M164 610L185 426M119 583L132 466',null,'#181619',3)
  ink(c,'M183 465L163 594',null,'#aa8c59',2)
  ink(c,'M185 159L255 146L283 201L210 243L160 205Z','#171519')
  ink(c,'M210 216L202 168L257 156L260 179Z','#f1b280')
  ink(c,'M177 215L258 172Q280 165 287 203L219 242Z','#19181b')
  // Shoulder socket and sleeve underpainting.
  ink(c,'M255 420Q283 312 317 301Q384 318 354 387L337 450L299 488L268 504L235 476Z','#605d34')
  ink(c,'M358 335Q368 393 333 437L294 481',null,'#413c25',5)
  turning(c,213,187,neck,()=>{
   c.drawImage(head,0,0)
   lid(c,[142,159,161,151,10],beat(.46,.69,1.2,1.53,t)+beat(1.63,1.76,1.95,2.08,t),'#fbbf8b')
   glint(c,167,163,19,17,.4*warm,'#ff5531')
   const lips=beat(1.32,1.52,1.9,2.13,t)
   c.save();c.globalAlpha=lips
   ink(c,'M151 191L161 186L173 169L182 168L173 190L162 204L154 198Z','#fbc492')
   ink(c,'M151 196Q154 189 160 194Q162 199 154 199Z','#692b20')
   c.restore()
   frost(c,148,194,-1,(t-1.42)/.92,beat(1.42,1.63,1.97,2.35,t))
  })
  turning(c,315,344,shoulder,()=>{
   c.drawImage(sleeve,0,0)
   ink(c,'M246 391L198 457Q181 488 207 513Q237 536 269 509L294 477','#726d40')
   ink(c,'M271 509Q324 452 355 394M242 393L207 440',null,'#262219',3)
   ink(c,'M209 451Q227 441 255 453Q233 437 213 446Z','#37331e')
  })
  c.translate(x-232,y-485)
  turning(c,232,485,fore,()=>c.drawImage(hand,0,0))
  c.restore()
 }
}
// The pendant hangs from the joined paws. Separate chain, enamel and
// tassel from the fur before moving them. Nothing under it is transparent.
function pendant(src,w,h){
 const shape=new Path2D('M244 250L251 247L262 265L270 246L275 248L271 277Q306 303 288 337L269 359L270 378L277 402L264 422L248 407L254 362L252 356Q228 339 231 310Q234 288 251 276Z')
 const jewel=surface(w,h)
 jewel.save();jewel.scale(w/400,w/400);jewel.clip(shape);jewel.drawImage(src.canvas,0,0,400,h*400/w);jewel.restore()
 src.save();src.resetTransform();src.scale(w/400,w/400);src.clip(shape)
 src.fillStyle='#ffdeae';src.fillRect(220,245,90,188)
 ink(src,'M227 392L242 374L238 389L250 378L234 405M280 392L271 416L283 404','#ffdab0')
 src.restore()
 return function paint(c,t){
  const k=beat(.04,.65,2.17,2.94,t)
  const angle=k*.157*Math.sin(t*7.1-.86)*Math.exp(-t*.24)
  c.save();c.scale(w/400,w/400)
  turning(c,260,251,angle,()=>{
   c.drawImage(jewel.canvas,0,0,400,h*400/w)
   shine(c,271,297,21,beat(.47,.79,.81,1.18,t)+.73*beat(1.46,1.63,1.68,1.97,t))
  })
  c.restore()
 }
}
function shine(c,x,y,size,light){
 if(light<=.001)return
 c.save();c.translate(x,y);const k=size*light/20
 c.scale(k,k);c.rotate(.36*light)
 glint(c,0,0,26,26,.7,'#fff455')
 ink(c,'M0 -21 Q2 -2 16 0 Q2 2 0 21 Q-2 2 -16 0 Q-2 -2 0 -21','#fffef2')
 c.restore()
}
function accents(c,id,t,pw,ph,w,h){
 if(![2,5,8,15,17].includes(id))return
 c.save();c.translate(pw,ph);c.scale(w/400,w/400)
 if(id===2){
  // Air curls away from the mouth at the end of the exhalation.
  for(let n=0;n<3;n++){
   const k=ease(1.18+n*.085,2.13+n*.12,t)
   if(!k||k>=1)continue
   c.save();c.translate(299+55*k,135+6*n-22*k*k)
   c.globalAlpha=.89*Math.sin(k*Math.PI);c.rotate(-.27+.14*n)
   ink(c,'M0 0Q15 5 26 -2',null,'#fff1c8',2.2);c.restore()
  }
 }
 if(id===5){
  const k=ease(.87,2.81,t)
  if(k>0&&k<1){
   c.translate(378-26*k+22*Math.sin(7.7*k),264+248*k)
   c.globalAlpha=beat(0,.089,.73,1,k);c.rotate(k*6.4);c.scale(1,.7+.3*Math.cos(k*11))
   ink(c,'M-12 -6C-1 -21 19 -8 12 4Q8 10 -6 15Q-2 5 -12 -6','#ed3f23','#a62212',1.8)
   ink(c,'M-10 -5Q-4 -1 -6 15Q0 3 6 -1','#bf2512')
  }
 }
 if(id===8){
  for(let n=0;n<5;n++){
   const k=ease(.48+n*.062,1.42+n*.094,t)
   if(!k||k>=1)continue
   c.save();c.globalAlpha=.9*beat(0,.11,.69,1,k)
   c.translate(51+(n-2)*13+k*(n-1)*21,443-4*k*(1-k)*(74+21*(n%3))+35*k)
   c.rotate((n-1.6)*.37);
   ink(c,'M0 -12C-20 15 18 15 0 -12','#eefdf7','#4caa9e',1.2)
   c.restore()
  }
  shine(c,222,102,13,beat(.91,1.35,1.45,1.98,t))
 }
 if(id===15)shine(c,298,154,16,beat(.72,1.04,1.12,1.57,t))
 if(id===17){
  const k=ease(.83,2.91,t)
  if(k>0&&k<1){
   c.save();c.translate(77-40*k-29*Math.sin(7*k),239+177*k)
   c.rotate(5.5*k);c.globalAlpha=beat(0,.11,.73,1,k)
   ink(c,'M0 9C-24 -13 7 -19 0 9','#fffcf2','#685440',1.3);c.restore()
  }
 }
 c.restore()
}
// Preserve the pug's dark fur mask. Close just the two whites and retain
// a russet light edge above the crease so the smile reads at thumbnail size.
function pugBlink(c,b){
 if(b<.001)return
 for(const [x,y,a,z,r] of [[105,157,148,136,18.3],[192,162,229,190,20.5]]){
  c.save();c.translate(x,y);c.rotate(Math.atan2(z-y,a-x))
  let w=Math.hypot(a-x,z-y)
  c.beginPath();c.ellipse(w*.5,0,w*.55,r*1.07,0,0,7);c.clip()
  c.globalAlpha=ease(.01,.53,b)
  c.fillStyle='#1e1917'
  c.fillRect(-6,-24,w+12,24-19+46*b)
  const lid=y===157?3:2
  c.beginPath();c.moveTo(-2,3);c.quadraticCurveTo(w*.5,-35+46*b,w+2,lid)
  c.lineCap='round';c.lineWidth=7;c.strokeStyle='#48332a';c.stroke()
  c.translate(0,1.3);c.lineWidth=3.8;c.strokeStyle='#0c0907';c.stroke()
  c.restore()
 }
}
// Kikimora — two native plates from the approved «По следам Кикиморы»,
// 809 × 1506. Sections follow the air between locks in the original.
// Rows in each section give y and the left and right limits of the curl.
// Negative reach bends a horizontal lock along its length (from the right).
const tresses=[
 // Wind along the crown, then down the left edge.
 [-13,.34,[[28,380,511],[60,386,511],[62,386,438],[83,388,409],[87,388,399]]],
 [-9,1.42,[[106,337,403],[114,337,398],[122,337,388],[130,337,383]]],
 [18,.38,[[170,106,246],[198,106,209],[259,106,181]]],
 [14,.87,[[344,21,111],[354,21,97],[370,20,78],[406,20,59]]],
 [19,1.39,[[361,84,178],[376,77,144],[398,64,111],[430,42,90],[482,42,82]]],
 [-12,2.2,[[502,0,101],[518,0,93],[535,0,74],[541,0,72]]],
 [23,1.7,[[537,27,125],[566,25,117],[610,13,98],[649,12,63]]],
 [36,.83,[[649,0,170],[674,0,137],[706,0,96],[745,0,87],[777,0,84],[833,0,71]]],
 [27,1.58,[[832,14,135],[890,0,135],[948,0,103],[970,0,94],[980,0,87],[983,0,77]]],
 [33,1.34,[[890,114,185],[918,108,186],[941,106,176],[977,91,151],[982,83,147],[1015,42,123],[1067,44,120]]],
 [54,.67,[[915,186,268],[936,184,268],[957,171,264],[983,144,248],[1017,128,216],[1058,115,209],[1180,94,236]]],
 [30,.19,[[916,269,316],[956,267,316],[985,250,316],[1017,214,309],[1051,209,285],[1069,211,274]]],
 [22,1.01,[[776,356,410],[795,342,409],[813,327,394],[844,311,372],[894,309,374]]],
 // Separate filaments outside the cheek and in front of the jacket.
 [19,1.81,[[193,756,807],[217,741,807],[246,734,805],[304,735,804],[330,721,804],[334,717,803],[335,718,802]]],
 [20,.26,[[425,662,697],[442,660,707],[470,665,719],[494,666,719],[521,667,718],[560,688,721]]],
 [11,1.31,[[425,698,777],[442,708,778],[470,720,778],[494,720,777],[518,719,779]]]
]
function greenHair(img,displayPixels){
 const w=809,h=1506,px=73,py=136
 const c=surface(w+2*px,h+2*py),plate=surface(w,h)
 // Keep the master at its native resolution. On small screens antialias
 // ink contours before the browser composites the scaled portrait.
 const k=displayPixels&&displayPixels<h*.54?Math.min(1,displayPixels*1.65/h):1
 const output=k===1?c:surface(Math.round(c.canvas.width*k),Math.round(c.canvas.height*k))
 if(output.canvas.style)output.canvas.classList.add('padded','hair')
 if(output!==c){output.imageSmoothingQuality='medium';output.globalCompositeOperation='copy'}
 plate.drawImage(img,0,0,w,h)
 const body=plate.getImageData(0,0,w,h),base=new Uint32Array(body.data.buffer)
 const curls=tresses.map(([amplitude,delay,rows])=>{
  const x0=Math.min(...rows.map(p=>p[1])),y0=rows[0][0]
  const width=Math.max(...rows.map(p=>p[2]))-x0+1,height=rows[rows.length-1][0]-y0+1
  const layer=surface(width,height),part=layer.createImageData(width,height)
  const dst=new Uint32Array(part.data.buffer)
  // Move each original pixel exactly once. No residue on the resting plate.
  let i=1
  for(let y=y0;y<y0+height;y++){
   if(y>rows[i][0])i++
   const [ay,ax,ar]=rows[i-1],[by,bx,br]=rows[i],u=(y-ay)/(by-ay)
   const left=Math.round(ax+(bx-ax)*u),right=Math.round(ar+(br-ar)*u)
   for(let x=left;x<=right;x++){
    let idx=w*y+x
    dst[(y-y0)*width+x-x0]=base[idx];base[idx]=0
   }
  }
  layer.putImageData(part,0,0)
  return {x0,y0,width,height,amplitude,delay,img:layer.canvas}
 })
 plate.putImageData(body,0,0)
 function strand(lock,wind){
  const {x0,y0,width,height,amplitude,delay,img}=lock,across=amplitude<0
  const span=across?width:height,section=12
  function displacement(j){
   // A travelling bend. The anchor and its first derivative stay fixed.
   const s=across?Math.max(0,1-j/(span*(y0===502?.72:.85))):j/span
   const q=Math.max(0,(s-.065)/.935),a=wind-delay-1.42*q
   return amplitude*q*q*(1.85-.85*q)*(.76*Math.sin(a)+.24*Math.sin(a*2+delay-.55))
  }
  let d=displacement(0)
  for(let j=0;j<span;j+=section){
   const b=Math.min(section,span-j),next=displacement(j+b),m=(next-d)/b
   if(across){
    c.setTransform(1,m,0,1,px+x0+j,py+y0+d)
    c.drawImage(img,j,0,b,height,0,0,b,height)
   }else{
    c.setTransform(1,0,m,1,px+x0+d,py+y0+j)
    c.drawImage(img,0,j,width,b,0,0,width,b)
   }
   d=next
  }
 }
 function frame(t){
  const u=t%3,wind=u*Math.PI*2/3
  c.resetTransform();c.clearRect(0,0,c.canvas.width,c.canvas.height)
  c.drawImage(plate.canvas,px,py)
  for(const curl of curls)strand(curl,wind)
  c.setTransform(1,0,0,1,px,py)
  const close=beat(.87,1.01,1.113,1.31,u)
  lid(c,[678,118,715,126,10],close,'#ffcb94',false)
  lid(c,[736,129,756,126,9],close,'#f8bc85',false)
  shine(c,665,585,12,beat(1.37,1.63,1.69,1.98,u))
  c.resetTransform()
  if(output!==c)output.drawImage(c.canvas,0,0,output.canvas.width,output.canvas.height)
 }
 return {canvas:output.canvas,frame}
}
function makeRig(img,id,limit=850,displayPixels){
 if(id===1)return greenHair(img,displayPixels)
 if(id===9||id===10)return parkPortrait(img,id)
 if(id===11)return applause(img)
 if(id===24)return winter(img)
 if(id===7)return kittens(img)
 const W=id===2?550:200,H=id===2?648:240,scale=Math.min(1,limit/Math.max(img.naturalWidth,img.naturalHeight))
 const w=Math.round(img.naturalWidth*scale),h=Math.round(img.naturalHeight*scale)
 function layer(){
  let l=document.createElement('canvas');l.width=w;l.height=h
  let c=l.getContext('2d',{willReadFrequently:true});c.scale(w/W,h/H);return c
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
 const detail=id===4?pendant(src,w,h):liftDetails(src,id,w,h)
 const body=detail?src.getImageData(0,0,w,h):rest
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
 const packed=new Uint32Array(pixels.data.buffer)
 const step=8,cols=Math.ceil(width/step)+1,rows=Math.ceil(height/step)+1
 const grid=new Float32Array(cols*rows*2)
 function frame(t){
  if((t===0||t>=3)&&id!==4){result.clearRect(0,0,width,height);result.putImageData(rest,pw,ph);return}
  let a=body.data
  const act=id===2?null:reaction(id,t)
  if((!detail||id===4)&&(!act||act.blink||act.joy)){
   src.save();src.resetTransform();src.putImageData(body,0,0)
   if(!act){src.restore();face(src,t);a=src.getImageData(0,0,w,h).data}
   else{
    if(expression(src,id,t,w,h))a=src.getImageData(0,0,w,h).data
    src.restore()
   }
  }
  let keys=joints[id].map(([x,y,angle,cx,cy,rx,ry],j)=>{
   const u=t-j*.19
   let f=beat(.04,.77,.87,1.54,u)-.65*beat(1.47,2,2.1,2.76,u)
   if([6,11,14,18,20].includes(id))f=Math.sin(u*5.25)*beat(0,.42,1.86,2.78,u)
   let dx=0,dy=0
   if(id===21)f=beat(.04,.66,.72,1.31,t)-beat(1.13,1.67,1.93,2.86,t)
   if(id===2){f=-2.5*beat(.04,.96,1.14,1.97,t)+2.6*beat(1.13,1.94,2.08,2.98,t);dy=f*1.6}
   const strength=({0:.67,1:.78,4:.65,5:.58,6:.58,8:.77,11:.5,12:.65,13:.67,14:.65,15:.71,16:.66,17:.74,18:.64,19:.7,20:.66,21:.57,34:.72})[id]||1
   let r=-angle*strength*f*Math.PI/180
   return {x,y,cx,cy,rx,ry,dx,dy,s:Math.sin(r),c:Math.cos(r)-1}
  })
  let left=beat(.4,.68,.78,1.1,t),right=beat(1.57,1.88,2,2.34,t)
  const lean=beat(0,.47,.86,1.44,t)-beat(1.24,1.72,2.14,2.96,t)
  const giggle=beat(.22,.6,1.83,2.73,t)*Math.sin(12*t)
  const engage=beat(.04,.77,1.08,1.85,t)-.53*beat(1.38,1.94,2.13,2.94,t)
  const tuck=beat(.35,1.01,1.37,2.5,t),watch=beat(.16,.88,1.51,2.64,t)
  const writing=beat(.22,.51,1.93,2.55,t)
  const stroke=writing*Math.sin(19*t),line=writing*Math.sin(6.39*t)
  const sniff=beat(.41,.78,.85,1.11,t)+.7*beat(1.17,1.43,1.5,1.86,t)
  for(let iy=0,n=0;iy<rows;iy++)for(let ix=0;ix<cols;ix++){
   let x=(ix*step-pw)*W/w,y=(iy*step-ph)*H/h,dx=0,dy=0
   for(let j=0;j<keys.length;j++){
    const b=keys[j],d=((x-b.cx)/b.rx)**2+((y-b.cy)/b.ry)**2
    let weight=1-ease(.13,1,Math.sqrt(d))
    if(id===2)weight=1-ease(218,385,y)
    dx+=weight*((x-b.x)*b.c-(y-b.y)*b.s-b.dx)
    dy+=weight*((x-b.x)*b.s+(y-b.y)*b.c-b.dy)
   }
   if(id===3){
     const support=ease(164,224,y),foot=ease(81,94,x)
     dx=-lean*9*(1-support)
     dy=-(left+right)*1.6*(1-support)+support*6.4*(left*(1-foot)+right*foot)
   }
   if(act&&act.joy){
    const [sx,sy,r,d]=act.smile,px=x*400/W,py=y*h*400/(w*H)
    const smile=1-ease(.15,1,Math.hypot((px-sx)/r,(py-sy)/r))
    dy+=d*act.joy*smile*w*H/(h*400)
    // Cheek and brow anticipation trails the footfall or tail flick.
    if(act.eyes.length&&![4,5,12,16].includes(id)){
     const [a,b,x2,y2,hh]=act.eyes[0],len=Math.hypot(a-x2,b-y2)
     const brow=1-ease(.28,1,Math.hypot((px-(a+x2)/2)/(len*.84),(py-(b+y2)/2+hh*1.6)/(len*.46)))
     dy+=act.joy*brow*len*.088*w*H/(h*400)
    }
   }
   if(id===18||id===20){
    // Gyy laughs into his sweet; the hare covers his giggle with a paw.
    const top=1-ease(id===18?56:64,id===18?112:126,y)
    dy+=(id===18?2.36:1.75)*giggle*top
    dx+=giggle*(id===18?-1.35:1.8)*top
   }
   if(id===19||id===5||id===6||id===34){
    const nose=({19:[145,42],5:[86,85],6:[125,46],34:[182,52]})[id]
    const q=sniff*(1-ease(.04,1,Math.hypot((x-nose[0])/21,(y-nose[1])/15)))
    dy+=q*1.35;dx-=q*.62
   }
   if(id===17){
    let q=act.joy*(1-ease(32,85,y));dy+=q*(x-114)*.056;dx-=q*(y-62)*.048
   }
   if(id===15){
    let q=act.joy*(1-ease(46,88,y));dy-=q*(x-91)*.071;dx+=q*(y-61)*.062
   }
   // Extra motion is local to the anatomical landmark. The feet,
   // wrists in contact with objects, and objects on the bench stay registered.

   if(id===5){
    // Turn the rose, muzzle and eyes together about the neck.
    const nod=engage*(1-ease(101,157,y)),angle=.162*nod
    dx+=angle*(y-116);dy-=angle*(x-90)
    dy+=sniff*1.1*(1-ease(84,123,y))
   }
   if(id===6){
    const hands=tuck*(1-ease(.33,1,Math.hypot((x-100)/34,(y-94)/36)))
    dy+=hands*4.3;dx+=hands*1.5
    const chin=engage*(1-ease(64,100,y))
    dy+=chin*(x-81)*.086;dx-=chin*(y-63)*.106
   }
   if(id===8){
    const fin=ease(156,221,y)*(1-ease(80,134,x))
    dx+=fin*11*writing*Math.sin(t*5-y*.047)
    dy+=fin*3.1*engage
   }
   if(id===12||id===34){
    const cat=id===12
    const paw=1-ease(.21,1,Math.hypot((x-(cat?168:176))/(cat?33:28),(y-(cat?139:173))/(cat?49:41)))
    dy+=paw*(cat?5.7:8)*tuck;dx+=paw*(cat?-5.9:4.7)*tuck
   }
   if(id===13||id===19){
    const broad=id===13
    const top=1-ease(50,128,y)
    dy+=top*(broad?4.7:5.8)*tuck+top*(broad?giggle*1.53:0)
    dx-=(x-108)*.052*watch*(1-ease(89,154,y))*ease(34,83,y)
    if(!broad){dy-=.121*top*engage*(x-121);dx+=.128*top*engage*(y-51)}
   }
   if(id===14){
    // Hand and nib follow two lines of shorthand, then glance up.
    const hand=1-ease(.24,1,Math.hypot((x-137)/26,(y-65)/18))
    dx+=hand*(1.67*stroke+1.93*line);dy+=hand*(1.31*line-.78*stroke)
    let down=writing*(1-ease(31,59,y))
    dy-=.065*(x-120)*down;dx+=.18*(y-43)*down
   }
   if(id===15){
    const cuff=watch*(1-ease(.26,1,Math.hypot((x-146)/44,(y-92)/30)))
    dy+=cuff*7.3;dx+=cuff*4.1
    dy-=(1-ease(48,85,y))*watch*2.6
   }
   if(id===16){
    const chin=engage*(1-ease(55,122,y))
    dy+=.115*chin*(x-56);dx-=.118*chin*(y-70)
   }
   if(id===17){
    const daisy=1-ease(.18,1,Math.hypot((x-54)/36,(y-126)/19))
    dx+=daisy*engage*3.4;dy+=daisy*engage*1.5
   }
   if(id===20){
    const mouth=1-ease(.06,1,Math.hypot((x-128)/25,(y-92)/22))
    dy+=mouth*3.3*tuck;dx+=mouth*1.66*giggle
   }
   grid[n++]=dx*w/W;grid[n++]=dy*h/H
  }
  const packedSrc=new Uint32Array(a.buffer,a.byteOffset,a.length/4)
  const swing=beat(.05,.81,.85,1.62,t)-.32*beat(1.6,2.06,2.16,2.98,t)
  for(let y=0,i=0;y<height;y++){
   let row=(y>>3)*cols*2,fy=(y%step)/step
   const ty=(y-ph)*H/h
   const offset=id===4?(-14*swing*(1-ease(110,182,ty))):0
   for(let x=0;x<width;x+=step){
    let n=row+(x>>3)*2,m=n+cols*2
    let dx=grid[n]*(1-fy)+grid[m]*fy,dy=grid[n+1]*(1-fy)+grid[m+1]*fy
    let ax=(grid[n+2]*(1-fy)+grid[m+2]*fy-dx)/step,ay=(grid[n+3]*(1-fy)+grid[m+3]*fy-dy)/step
    const end=Math.min(x+step,width)
    // Static spans are copied intact. Only animated areas require interpolation.
    if(id!==4&&ax===0&&ay===0&&dx===0&&dy===0){
     let v=y-ph,base=v*w+x-pw,di=i>>2
     if(v<0||v>=h||end<=pw||x>=w+pw)packed.fill(0,di,di+end-x)
     else for(let k=x;k<end;k++)packed[di++]=k<pw||k>=pw+w?0:packedSrc[base+k-x]
     i+=(end-x)*4;continue
    }
    for(let k=x;k<end;k++,i+=4,dx+=ax,dy+=ay){
     let u=k-pw,v=y-ph
     if(id===4&&ty<182&&ty>92&&u<.36*w){
      const ti=(v*w+u)*4
      if(u>=0&&v>=0&&tail.data[ti+3]===0&&a[ti+3]!==0){sample(a,u,v,i);continue}
      sample(tail.data,u-offset*w/W,v,i)
     }else sample(a,u+dx,v+dy,i)
    }
   }
  }
  result.putImageData(pixels,0,0)
  accents(result,id,t,pw,ph,w,h)
  if(detail){
   result.save();result.translate(pw,ph);detail(result,t);result.restore()
  }
 }
 return {canvas,frame}
}
