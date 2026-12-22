const contour='M0 155L20 155 L20 130 L29 130 L29 116 L50 103 L67 115 L67 155 L82 155 L82 100 L94 100 L94 97 L117 97 L117 155 L134 155 L134 123 L149 123 L162 112 L188 122 L188 155 L201 155 L201 145 Q219 139 239 146 L239 137 L264 137 L261 143 L261 155 L286 155 L286 126 L298 126 L298 111 L309 111 L309 78 L320 78 L320 155 L328 155 L328 88 L366 88 L366 155 L373 155 L373 118 L405 118 L405 155 L434 155 L434 136 Q451 138 465 129 C485 131 491 121 499 117 L499 106 L505 106 L505 91 Q496 86 504 78 Q513 71 514 68 Q523 75 524 81 Q526 87 520 91 L520 106 L533 106 L533 100 L541 100 L541 80 Q532 70 545 61 L550 55 Q561 69 560 72 L557 80 L557 100 L567 103 L567 112 L577 112 L579 145 L599 145 L599 155 L628 155 L628 128 L649 111 L671 126 L671 155 L694 155 L698 140 Q726 133 762 137 L813 134 L824 31 L844 30 L850 132 Q925 133 997 137 L1032 137 L1039 155 L1067 155 L1067 95 L1083 95 L1083 71 L1106 71 L1108 155 L1121 155 L1121 117 L1146 117 L1146 130 L1162 130 L1162 155 L1179 155 L1179 139 L1199 139 L1200 155 L1240 155 L1240 120 L1257 105 L1275 120 L1275 155 L1296 155 L1296 119 L1303 119 L1303 111 L1317 111 L1317 65 L1330 65 L1330 62 L1357 62 L1357 155 L1373 155 L1373 99 L1397 99 L1397 155 L1440 155';
const details='M26 145V137 M38 145V137 M57 145V137 M94 111H104 M93 120H105 M93 129H105 M93 140H105 M306 146V127 M338 98V142 M348 98V142 M357 98V142 M512 69V50 M507 55H517 M550 55V40 M545 45H555 M509 103V96 M546 86V94 M512 137V123 M523 137V123 M539 137V123 M545 137V123 M566 136V122 M720 135L824 63 M762 136L822 69 M788 134L820 77 M845 53L886 132 M846 58L935 135 M846 64L991 137 M830 38L838 38 L843 134 L820 134 Z M702 142L819 140H947L1029 143 M759 143V155 M829 141V155 M841 141V155 M976 143V155 M1093 85V141 M1130 129H1137 M1130 136H1137 M1330 74V148 M1339 74V148 M1348 74V148';
const cloud='M0 48Q10 38 37 35Q66 28 82 33Q93 23 110 20Q138 4 168 1Q182 0 187 8Q191 15 188 22Q218 18 233 29Q268 26 288 43Q236 50 194 45Q163 55 119 48Q61 43 0 48Z';
const foliage='M0 123 Q1 109 15 105 Q6 87 30 80 Q28 51 46 54 Q48 29 64 30 Q72 9 82 23 Q98 8 111 34 Q130 39 121 56 Q137 63 129 78 Q145 76 151 98 Q163 99 167 123Z';
const tree='M81 151L83 85 L63 64 M83 106L112 71 M82 118L47 87 M85 97L88 53 M84 90L102 56 M68 106L69 82 M61 100L45 99 M83 123L123 94';
const views=[
 {cx:379,cy:274,r:223,extra:'M464 158L486 17L501 14L501 20L508 19L509 15L517 12L527 16L529 205Z M33 311L698 311L693 328L639 328 L609 324L563 324L285 319 L69 328 L32 329Z'},
 {cx:377,cy:284,r:223,extra:'M452 184 L488 183 L492 185 L514 182 L516 178 L566 163 L577 160 L585 164 L605 178 L616 186 L629 183 L630 170 L640 161 L647 158 L650 150 L652 158 L680 151 L686 155 L696 151 L701 184 L672 205 L633 213 L608 231 L544 254 Z M175 344Q129 341 64 353Q126 349 177 358Z M93 364Q137 371 182 369L182 375Q132 371 93 364Z'},
 {cx:351,cy:265,r:218,extra:'M226 165L192 176L174 181L171 209L160 209L160 177 L38 177 L34 164 L51 149 L68 140 L97 135L128 136 L156 140 L201 164Z M471 165L488 110L517 112L542 104 L543 60L552 60L553 54L576 52 L586 56L586 60L599 62L599 101L599 128L570 145L546 154L540 180Z M408 279L531 221L586 207L595 196L594 149L590 149L592 138L601 138L606 144L601 154L602 191L627 195L668 195L636 236L584 236L557 263L520 310Z'},
 {cx:376,cy:272,r:226,extra:'M148 199 A228 198 0 1 1 604 199 A228 198 0 1 1 148 199 Z M111 199L112 163L135 150L151 158L159 199Z M111 293L112 258L134 248L153 256L159 292Z M593 196L593 158L608 151L629 161L633 197Z M590 293L590 254L610 248L636 257L635 292Z M166 438L256 432L234 482L145 483Z M481 420L513 418L551 479L455 479Z'}
];
const Panorama=(()=>{
const fill=(g,d,col)=>{g.fillStyle=col;g.fill(d instanceof Path2D?d:new Path2D(d))};
const stroke=(g,d,col,l=2)=>{g.lineWidth=l;g.strokeStyle=col;g.lineCap='round';g.lineJoin='round';g.stroke(d instanceof Path2D?d:new Path2D(d))};
const round=(g,x,y,w,h,col)=>{g.beginPath();g.ellipse(x,y,w,h,0,0,2*Math.PI);g.fillStyle=col;g.fill()};
const lineShape=new Path2D(contour),vents=new Path2D(details),puff=new Path2D(cloud),grove=new Path2D(foliage),twig=new Path2D(tree);
const sources=['Lovers','WalkRiver','WalkTura','WalkClocks'];
const islands=sources.map((file,i)=>{
  let img=new Image(),tile=document.createElement('canvas');
  img.onload=()=>{
    const v=views[i],sr=img.width/760;
    tile.width=img.width;tile.height=img.height;
    const g=tile.getContext('2d');g.scale(sr,sr);
    const mask=new Path2D();mask.arc(v.cx,v.cy,v.r,0,2*Math.PI);
    // The extra contour keeps the tower and rails free of the circular crop.
    for(const path of [mask,new Path2D(v.extra)]){
      g.save();g.clip(path);g.drawImage(img,0,0,760,img.height/sr);g.restore()
    }
    if(i===0){
       for(const [x,y,x2,y2] of [[488,51,40,312],[490,61,89,308],[489,71,145,305],[489,84,204,302],[489,94,267,301],[488,108,317,301],[523,54,690,313],[524,63,669,311],[524,74,646,311],[524,85,625,309],[524,97,599,308]]){
         stroke(g,'M'+x+' '+y+'L'+x2+' '+y2,'#637c6c',2.1);stroke(g,'M'+x+' '+y+'L'+x2+' '+y2,'#fff0c9',1.48)
       }
       stroke(g,'M33 313Q375 287 692 314','#244f48',5);
       stroke(g,'M33 312Q375 286 692 313','#ffedcd',3.5);
       for(let x=35;x<696;x+=13){
         let y=312-.00012*(x-33)*(694-x);
         if(x<160||x>595)stroke(g,'M'+x+' '+y+'l0 8','#fff1cd',1.55)
       }
    }
    tile.dataset.done='1';window.dispatchEvent(new Event('island-ready'))
  };
  img.src='art/'+file+'.webp';return tile
});
function skyline(g,y,s,scroll,W){
 const ox=-((scroll*.246)%(1440*s));
 g.save();g.translate(ox,y);g.scale(s,s);
 for(let i=0;i<=(W-ox)/(1440*s);i++){
  stroke(g,lineShape,'#739b89',2.7);stroke(g,vents,'#82a897',1.95);
  stroke(g,'M50 162H145M272 164H356M637 162H1007M754 170H847M1175 161H1240','#8fb8a6',1.7);
  g.translate(1440,0)
 }
 g.restore()
}
function sky(g,y,W,scroll,scale,t){
 const space=1370*scale,ox=-((scroll*.127-t*7+space*10)%space);
 for(let n=ox-space;n<W;n+=space){
  for(const [x,dy,k] of [[25,.303,.73],[568,.159,1.03],[868,.307,.48],[1200,.208,.61]]){
    g.save();g.translate(n+x*scale,y*dy);g.scale(k*scale,k*scale);fill(g,puff,'#dae5d7');g.restore()
  }
 }
 const step=1113*scale;
 for(let n=-((scroll*.17)%step)-step;n<W;n+=step){
  for(let [x,h,s,col] of [[-40,1,.81,'#e6dfb6'],[40,1,1,'#cbd8b4'],[266,1,.51,'#e5dfb4'],[539,1,.65,'#c9d8b4'],[577,1,1.09,'#dfdfa9'],[922,1,.67,'#c7dbc9']]){
   g.save();g.translate(n+x*scale,y*.835);g.scale(s*scale,s*scale);g.translate(0,-136);fill(g,grove,col);stroke(g,twig,'#a5b99b',2.1);g.restore()
  }
 }
 skyline(g,y*.839-155*scale,scale,scroll,W)
}
function island(g,k,x,y,r){
 let b=islands[k],v=views[k];if(!b.dataset.done)return;
 g.save();g.translate(x,y);g.scale(r/v.r,r/v.r);g.translate(-v.cx,-v.cy);
 g.drawImage(b,0,0,760,760*b.height/b.width);

 g.restore()
}
function scene(g,W,H,point,baseY,x,y,h,phase,dist,scale,mobile,sec){
 let scroll=dist*scale,sc=Math.min(W/980,y/731);
 if(mobile)sc=Math.max(.435,W/920);
 g.clearRect(0,0,W,H);sky(g,y,W,scroll,sc,sec);
 const side=mobile?W:W*(W<=1050?.53:.563),r=Math.min(y*.352,side*.307)*(1+.07*phase);
 const strideW=mobile?W*1.06:Math.max(side*1.11,W*.713);
 const islandX=side*(mobile?.620:.612)+phase*W*(mobile?.037:.164);
 const islandY=y*(mobile?.508:.488);
 for(let j=0;j<4;j++){
    let delta=j-point;
    let placeX=islandX+delta*strideW;
    if(placeX<-r*1.65||placeX>W+r*1.65)continue;
    g.save();g.globalAlpha=mobile?1:Math.max(phase,1-Math.abs(delta)*1.12);
    island(g,j,placeX,islandY+Math.sin(delta*1.9)*r*.125,r*(j===3?.947:1));g.restore()
 }
 const u=scroll-x,y0=y-h*.046;
 g.save();g.beginPath();g.moveTo(-3,H);for(let i=-3;i<=W+7;i+=6)g.lineTo(i,y0+sc*(Math.sin((i+u)/47)*1.45+Math.sin((i+u)/8.85)*.67+Math.sin((i+u)/2.31)*.39));
 g.lineTo(W+10,H);g.closePath();g.clip();
 g.fillStyle='#f5e6c4';g.fillRect(0,y0-6,W,H-y0+6);
 let step=h*.214;
 for(let n=-(((u%(step*5))+step*5)%(step*5))-step*5;n<W+1;n+=step*5){
   for(let j=0;j<5;j++){
      let l=n+step*j,top=y+h*(.01+.043*(j%3));
      stroke(g,'M'+l+' '+top+'l'+(step*(j%2?.38:.68))+' -.6','#d7bd91',sc*2.25);
      if(j%2===0)stroke(g,'M'+(l+10*sc)+' '+(top+sc*8)+'l'+(step*.17)+' .55','#dfc299',sc*1.7)
   }
 }
 g.restore();
 round(g,x+14*scale,y+2,h*.235,h*.016,'#79591e3d');
 // Two offset banks of plants pass the walker at different speeds.
 for(let n=0;n<2;n++){
  const gap=(n?1.51:1.3)*h;
  let offset=((scroll*(n?1.18:.93)-x+(n?.55:.92)*h)%gap+gap)%gap;
  for(let q=-offset;q<W+100;q+=gap){
    let m=sc*(n?.73:.45);
    if(Math.abs(q-x)<h*.253&&n===0)continue;
    g.save();g.translate(q,y+(n?.208:-.035)*h);g.scale(m,m);
    const f=n?'#337364':'#7c9b5e';
    fill(g,'M-58 0 Q-100 -19 -90 -33 Q-79 -39 -51 -10 Q-71 -49 -53 -51 Q-39 -52 -23 -6 Q-37 -81 -16 -78 Q4 -75 -6 -9 Q12 -73 26 -63 Q38 -56 11 -8 Q47 -54 57 -41 Q68 -25 28 -3 Q66 -17 76 -5 L66 4 Z',f);
    stroke(g,'M-8 -4Q-12 -22 -15 -58M7 -3Q29 -29 45 -35 M-31 -5L-48 -38','#e2d998',2.3);
    if(n){stroke(g,'M0 -12Q-24 -60 -7 -95M0 -36Q3 -67 18 -84',f,4);round(g,-7,-94,10,10,'#e84e2a');round(g,19,-83,8,8,'#eb5a2c')}
    g.restore()
  }
 }
}
return {scene,islands};
})();
