// Character-specific paper cutouts. Local drawing space is 256 units wide.
// Only an outer silhouette or a joint meeting a painted cuff can move independently.
const Guests=(()=>{
 const gestures={
  0:[59,65,11,'M-4 22H45L69 39L64 57Q47 66 44 73H-4Z','#efa96d',8],
  10:[225,144,9,'M212 75H260V150L231 149L213 140Z','#eb9e65',7],
  17:[186,76,8,'M178 78L173 57Q172 36 183 17H244V83L222 92L196 84Z','#bd551e',5],
  19:[166,15,4,'M105 -12H167L170 30L114 33Z','#dc842a',5],
  20:[147,110,5,'M-10 -8L107 -12L173 57L170 95L132 119L83 99L-10 71Z','#bd721f',8],
  6:[24,184,12,'M-4 125L52 130L46 178L19 194L-4 195Z','#ea9879',3],
  8:[177,102,10,'M160 46H226V101L185 104L170 103L165 86Z','#ecac80',6],
  9:[210,90,6,'M194 37H250V90L214 95L199 91L192 69Z','#ebaa6f',5],
  12:[228,84,8,'M117 -12H272V85L206 90L171 74H124Z','#696984',9],
  15:[182,103,5,'M175 103L182 39L213 53L214 80L187 106Z','#df8d2d',3],
  4:[208,116,8,'M108 -12H275V112L238 131L181 106L101 79Z','#e56b18',12],
  5:[35,218,6,'M-14 161L34 176L57 199L44 223L22 229L-14 222Z','#f7c990',7]
 };
 // Eye plates have different sizes, slopes and skin/fur tones for each character.
 const eyes={
  0:['#ffbc87',[153,33,10,7,-.30],[177,26,7,6,-.16]],
  17:['#a08d7b',[115,66,11,11,-.34],[146,46,9,10,-.35]],
  10:['#f6ac77',[110,58,4,6,-.1],[128,53,7,7,-.24]],
  6:['#ffdeb8',[125,59,11,10,-.25],[147,45,6,8,-.39]],
  19:['#da8c41',[104,76,10,10,-.39],[122,62,7,7,-.19]],
  2:['#adb054',[126,59,13,8,-.59],[153,46,10,7,-.37]],
  8:['#f8bb89',[126,54,8,6,-.22],[145,43,5,6,-.24]],
  9:['#f1ae81',[146,47,8,7,-.37],[165,37,5,6,-.35]],
  12:['#77768a',[103,136,19,12,-.32],[135,112,11,8,.7]],
  15:['#976042',[130,50,7,7,-.2],[155,35,5,6,-.39]],
  4:['#ed7d28',[57,128,9,11,.47],[84,144,12,11,.45]],
  14:['#f2ae7b',[165,53,8.3,4,-.14],[185,50,4.1,3.8,-.43]],
  23:['#ffb275',[157,70,6.4,8,-.18]],
  3:['#efaa72',[90,106,5,3,0],[115,113,8,4,.35]],
  5:['#f0c594',[78,87,18,14,-.64],[130,113,19,21,.51]]
 };
 // Lip landmarks in the same 256-unit coordinate space as the eye plates.
 // cx, cy, half width, half height, angle, expression at rest
 const lips={
  0:[174,50,10.4,5.7,-.24],2:[150,91,13,3,-.51,'olive'],3:[105,149,9,4,-.5,'flute'],
  4:[58,165,11,8,.41],5:[92,151,28,20,-.23],6:[150,75,8,6.4,.16],8:[145,67,9,5,-.41],
  9:[166,59,8.1,4.6,-.37],12:[143,149,11.8,8.6,-.31],14:[178,71,7.2,2.8,-.065,'red'],
  15:[155,82,9,7,-.18],17:[144,76,14,5,-.4,'stone'],19:[152,100,5.5,11.6,.23],
  20:[193,185,12,13,.22],23:[147,90,10,3,-.06,'smile']
 };
 function syllable(ctx,id,amt){
   if(!lips[id]||amt==null)return;
   const [x,y,w,h,a,kind]=lips[id];
   ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.scale(w,h);
   function path(d,col){ctx.fillStyle=col;ctx.fill(new Path2D(d))}
   const top='M-1 -.61 Q0 -.12 1 -.61 ';
   if(kind==='flute'){
     // Leave the flute and lip contact intact. Articulate on the visible cheek.
     ctx.translate(-.25,.17);ctx.scale(.66,.74);
     path('M0 0 Q.62 .17 1 -.12 Q.66 '+(.18+amt*1.24)+' 0 0','#652e1f')
   }else if(kind){
     const d=.11+amt*(kind==='red'?1:1.27);
     ctx.scale(.9+.09*amt,1);
     path('M-1 -.28 Q-.19 .13 1 -.34 Q.1 '+d+' -1 -.28',kind==='stone'?'#2e231f':'#502118');
     if(amt>.38)path('M-.48 .10Q0 .03 .49 .06 Q0 '+(d*.62)+' -.48 .10',kind==='stone'?'#685755':kind==='olive'?'#aa6845':'#c36452')
   }else{
     // Close from the lower lip. Keep muzzle, whiskers, incisors and teeth in place.
     const skin=({0:'#ef9b6b',4:'#f9dcb0',5:'#e4b27a',6:'#f6d3aa',8:'#f5a66d',9:'#efa06a',12:'#9891a2',15:'#b45a2b',19:'#e89b46',20:'#f5bd70'})[id];
     const k=Math.max(0,1-amt*1.15);
     if(k>.03){
      ctx.globalAlpha=Math.min(1,k*1.64);
      const start=.87-1.22*k,arch=1.35-1.53*k;
      path('M-.98 '+start+' Q-.24 '+arch+' .93 '+start+' Q.64 1.34 0 1.14 Q-.72 1.12 -.98 '+start,skin);
      ctx.strokeStyle='#542a22';ctx.lineWidth=.093;ctx.stroke(new Path2D('M-.93 '+start+' Q-.24 '+arch+' .88 '+start))
     }
   }ctx.restore()
 }
 function makeRig(img,id,max){
   const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d'),w=canvas.width=Math.min(max,img.naturalWidth),h=canvas.height=Math.round(w*img.naturalHeight/img.naturalWidth),s=w/256;
   ctx.scale(s,s);ctx.lineCap='round';ctx.lineJoin='round';
   const g=gestures[id],blink=eyes[id],matte=g?new Path2D(g[3]):null;
   const paper=()=>ctx.drawImage(img,0,0,256,h/s);
   function loop(path,ink,width){ctx.strokeStyle=ink;ctx.lineWidth=width;ctx.stroke(new Path2D(path))}
   function fill(path,ink){ctx.fillStyle=ink;ctx.fill(new Path2D(path))}
   function oval(x,y,a,b,col){ctx.beginPath();ctx.ellipse(x,y,a,b,0,0,Math.PI*2);ctx.fillStyle=col;ctx.fill()}
   function frame(t,lip){
    const angle=t*Math.PI*2/3,wave=Math.sin(angle)*.62+Math.sin(2*angle)*.38;
    ctx.clearRect(0,0,256,h/s);paper();
    if(!t)return;
    if(g){
     const [x,y,amt,path,col,r]=g;
     const a=(id===8||id===0?Math.sin(3*angle)*(.5-.5*Math.cos(angle)):id===15?Math.pow(.5-.5*Math.cos(angle*2),3):wave)*amt*Math.PI/180;
     ctx.save();ctx.globalCompositeOperation='destination-out';ctx.fill(matte);ctx.restore();
     oval(x,y,r,r,col);
     ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.translate(-x,-y);ctx.clip(matte);paper();ctx.restore();
    }
    if(blink){
     const phase=Math.max(0,Math.min(1,(.155-Math.abs(t-1.31))/.10));
     if(phase>.08)for(let [x,y,rx,ry,tilt] of blink.slice(1)){
       ctx.save();ctx.translate(x,y);ctx.rotate(tilt);ctx.scale(rx,ry);
       ctx.beginPath();ctx.ellipse(0,0,1.1,1.13,0,0,Math.PI*2);ctx.clip();
       let Y=-1.05+1.43*phase;
       fill('M-1.5 -2H1.5V'+Y+' Q0 '+(Y+.28)+' -1.5 '+Y+'Z',blink[0]);
       loop('M-1.18 '+(Y-.19)+'Q0 '+(Y+.39)+' 1.18 '+(Y-.19),'#341c17',.23);ctx.restore()
     }
    }
    function sparkle(x,y,a=1){
     ctx.save();ctx.translate(x,y);ctx.scale(a,a);ctx.rotate(.47*wave);
     fill('M0 -11Q1 -1 9 0Q1 1 0 11Q-1 1 -9 0Q-1 -1 0 -11','#fff8d7');ctx.restore()
    }
    if(id===14){sparkle(200,120,.62*Math.sin(angle)**8);sparkle(144,54,.38*Math.cos(angle)**10)}
    if(id===23){
      // Pivot the exposed shaft at the first finger. The hand stays on the handle.
      ctx.save();ctx.globalCompositeOperation='destination-out';loop('M-2 19L39.4 67.3','#000',5.6);ctx.restore();
      ctx.save();ctx.translate(39.6,67.1);ctx.rotate(.21+.18*Math.sin(angle*2-.23)+.11*Math.sin(angle*4));
      loop('M0 0L-39.5 -46.1','#5e361d',2.9);loop('M0 0L-39.5 -46.1','#ffda99',1.5);ctx.restore()
    }
    syllable(ctx,id,lip);
    if(id===2){sparkle(202,59,.52*(1-Math.cos(angle)));if(t>1.3&&t<2.7){
      let v=(t-1.3)/1.4;ctx.save();ctx.globalAlpha=Math.sin(v*Math.PI);ctx.translate(168+21*v,77+10*v);
      loop('M0 0Q12 6 27 0 M5 9Q14 13 22 10','#fff6d9',2.8);ctx.restore()
    }}
    if(id===3||id===20||id===5){
      const [px,py]=id===3?[19,262]:id===5?[34,147]:[232,148];
      for(let j=0;j<2;j++){
       let u=(t/2+j*.48)%1;
       ctx.save();ctx.globalAlpha=Math.sin(Math.PI*u);ctx.translate(px+(id===20?1:-1)*6*u,py-69*u);ctx.rotate(.21*Math.cos(u*6));ctx.scale(.83,.83);
       if(id===3)fill('M-3 0Q-16 -2 -13 7Q-8 14 0 6V-14L9 -9V-15L-3 -21Z','#155c52');
       else loop(id===20?'M-5 -6L3 -13M-2 1L11 0':'M-9 -7L-1 -1M-12 4L-4 4','#ea5629',3.7);
       ctx.restore()
      }
    }
    if(id===6||id===15||id===4||id===0){let [px,py]=({6:[215,98],15:[199,27],4:[78,237],0:[148,106]})[id];sparkle(px,py,.76*Math.sin(angle)**6)}
    if(id===8||id===12||id===9)for(let q=0;q<2;q++){
      let v=(t/3+q*.54)%1;ctx.save();ctx.translate((id===12?21:28)+12*Math.cos(6*v),48+168*v);ctx.rotate(v*8);ctx.globalAlpha=.84*Math.sin(Math.PI*v);fill('M-3 8Q-10 -5 3 -12Q11 -3 -3 8','#cc651f');loop('M-3 8L1 -6','#713a25',.9);ctx.restore()
    }
   }
   return {frame,canvas}
 }
 return {makeRig}
})();
