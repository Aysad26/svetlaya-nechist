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

12:[[45,121,11,37,53,37,81],[147,68,-10,141,46,16,24]],
13:[[55,192,12,27,197,35,30],[143,43,-13,151,43,17,18]],
14:[[66,70,-8,32,77,44,55],[130,79,10,143,69,21,17]],
15:[[174,80,7,143,98,35,30]],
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
 1:[1.14,.28,'#edbb8f',[[329,58,348,66,5.6],[358,67,369,62,4.7]],[334,80,17,2.5]],
 3:[.67,.09,'#e6aa73',[[92,162,112,166,10],[128,168,145,176,9]],[137,189,19,3.8]],
 4:[.87,.33,'#f47925',[[181,106,233,104,26],[261,99,303,95,24]],[248,124,23,-2]],
 5:[1.32,.08,'#36271f',[[105,163,145,139,23],[185,166,230,198,26]],[146,197,36,-4]],
 6:[1.05,.14,'#f4e3c9',[[152,112,193,101,28],[207,81,231,91,14]],[199,130,21,3.8]],
 8:[1.56,.23,'#ffce99',[[173,55,185,61,8],[198,70,218,69,7.5]],[196,84,13,1.9]],
 9:[1.12,.19,'#ffce9d',[[225,65,245,58,11]],[248,83,15,2.3]],
 10:[.79,.16,'#ffc397',[[134,149,152,143,10]],[164,164,18,3.4]],
 12:[.94,.39,'#687391',[[312,78,334,81,4.5],[342,76,347,68,3]],[345,86,13,-1.7]],
 13:[.68,.17,'#c7af59',[[211,72,237,70,16],[247,62,265,63,12]],[275,79,22,4]],
 14:[1.28,.13,'#ecb088',[[259,70,284,86,7],[294,97,312,87,6]],[264,109,14,2]],
 15:[1.79,.12,'#ab6544',[[226,72,252,68,11],[269,67,288,71,10]],[265,140,26,2.8]],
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
 c.save();c.translate(w/2,-.32*h);c.scale(w*.73+s,h*1.27)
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
 if([0,8,9,10,14,17].includes(id)){
  let [x,y,r]=({0:[252,100,16],8:[206,78,10],9:[224,75,14],10:[157,150,16],14:[297,106,11],17:[246,101,12],18:[212,148,18],20:[217,206,19]})[id]
  glint(c,x,y,r,r*.62,joy*.33,'#f46734')
 }
 eyes.forEach((eye,n)=>{
  if((id===1||id===17)&&n===1)return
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
function makeRig(img,id){
 if(id===11)return applause(img)
 if(id===24)return winter(img)
 if(id===7)return kittens(img)
 const W=id===2?550:200,H=id===2?648:240,scale=Math.min(1,850/Math.max(img.naturalWidth,img.naturalHeight))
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
 const detail=liftDetails(src,id,w,h)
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
  if(t===0||t>=3){result.clearRect(0,0,width,height);result.putImageData(rest,pw,ph);return}
  let a=body.data
  const act=id===2?null:reaction(id,t)
  if(!detail&&(!act||act.blink||act.joy)){
   src.save();src.resetTransform();src.putImageData(rest,0,0)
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
   if(id===3||id===10){
    const boy=id===10
    const support=boy?ease(131,212,y):ease(164,224,y)
    const foot=boy?ease(103,114,x):ease(81,94,x)
    const stepLeft=boy?right:left,stepRight=boy?left:right
    dx=lean*(boy?11:-8)*(1-support)
    dy=-(left+right)*1.5*(1-support)+support*(boy?5.7:5)*(stepLeft*(1-foot)+stepRight*foot)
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
     if(id===4&&ty<182&&u<.36*w){
      const ti=(v*w+u)*4
      if(u>=0&&v>=0&&tail.data[ti+3]===0&&a[ti+3]!==0){sample(a,u,v,i);continue}
      sample(tail.data,u-offset*w/W,v,i)
     }else sample(a,u+dx,v+dy,i)
    }
   }
  }
  result.putImageData(pixels,0,0)
  if(detail){
   result.save();result.translate(pw,ph);detail(result,t);result.restore()
  }
 }
 return {canvas,frame}
}
