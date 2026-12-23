// A step is measured in path units. The supporting foot is fixed in world space.
const Puppet=(()=>{
const tau=Math.PI*2;
const image=name=>{let pic=new Image();pic.src='art/'+name+'.webp';return pic};
const body=image('body'),joints=image('joints'),backHand=image('left'),locks=image('locks');
const ready=Promise.all([body,joints,backHand,locks].map(pic=>pic.decode()));
const pieces={
 thigh:[115,8,217,541,223,88,.267,.296],
 shin:[477,25,174,519,563,87,.275,.317],
 shoe:[768,87,456,436,900,271,.287,.282],
 sleeve:[246,572,220,660,360,685,.274,.196],
 cuff:[748,560,192,304,854,615,.258,.252],
 ring:[765,865,175,388,848,888,.242,.19]
};
function piece(c,name,x,y,r,stretch=1){
 const [u,v,w,h,m,n,sx,sy]=pieces[name];
 c.save();c.translate(x,y);c.rotate(r);c.scale(sx,sy*stretch);c.drawImage(joints,u,v,w,h,u-m,v-n,w,h);c.restore()
}
const stride=300,contact=.58,A=124,B=119;
function ease(a){a=Math.max(0,Math.min(1,a));return a*a*(3-2*a)}
function foot(p,move,rest){
 const swing=(p-contact)/(1-contact),end=Math.max(0,swing);
 let dx=(.271-p+ease(swing)**1.086)*stride;
 const lift=ease((p-.404)/.251);
 let theta=-.115*(1-ease(p/.078))+.307*lift*(1-ease((p-.652)/.19))-.115*ease((p-.85)/.15);
 let clearance=(p>contact?Math.pow(Math.sin(end*Math.PI),1.35)*(11+2*Math.cos(Math.PI*end)):0);
 let px=theta<0?-32:75,py=63;
 let x=dx+px*(1-Math.cos(theta))+py*Math.sin(theta);
 let h=px*Math.sin(theta)+py*Math.cos(theta)+clearance;
 return [x*move+rest*(1-move),-63-(h-63)*move,theta*move]
}
function gait(p,move){
 const near=foot(p,move,59),far=foot((p+.5)%1,move,-58);
 const lift=(u,x)=>-u[1]+Math.sqrt((A+B)**2-(u[0]-x)**2);
 let hipH=(()=>{let a=lift(near,5),b=lift(far,-5);return (a+b-Math.sqrt((b-a)**2+3))*.5})()-((.46+1.65*move*ease(1-Math.abs(p% .5-.105)*8)));
 return {near,far,hip:-hipH};
}
function leg(c,px,py,f){
 let [x,y,r]=f,v=x-px,u=y-py,d=Math.min(A+B-.03,Math.hypot(v,u));
 let alpha=Math.atan2(v,u)+Math.acos(Math.min(1,(A*A+d*d-B*B)/(2*A*d)));
 let kx=px+Math.sin(alpha)*A,ky=py+Math.cos(alpha)*A;
 let beta=Math.atan2(x-kx,y-ky);
 piece(c,'thigh',px,py,-alpha);
 piece(c,'shin',kx,ky,-beta,Math.hypot(x-kx,y-ky)/B);
 piece(c,'shoe',x,y,r)
}
// The shoulder leads the elbow. The wrist follows 1/12 of a step later.
// All limb coordinates are measured from the same shoulder, elbow and wrist pins.
function performancePose(t,move,age,mode,station,seconds,reduced){
 const quiet=1-move,sec=reduced?0:seconds;
 const burst=(a,b,c,d)=>ease((age-a)/(b-a))*ease((d-age)/(d-c));
 const asking=mode==='ask',right=mode==='yes',listen=mode==='retry';
 let line=asking?[2.4,2.02,2.68,2.22][station]:right?1.76:listen?1.89:1.86;
 let wink=reduced?0:Math.max(0,1-Math.abs((sec+2.41)%4.69-.088)/.088);
 const now=age>=0&&!reduced;
 let speak=now?quiet*burst(.08,.24,line-.16,line):0;
 let talk=0,rounded=0,invite=0,point=0,rise=0,repeat=0,beat=0;
 if(now){
   // Broader first vowel, short closures, a separate final stress.
   let r=age/line,syllables=asking?[6,7,9,7][station]:right?5:6;
   let pos=(r*syllables+.22*Math.sin(r*12.9)+.03*Math.sin(r*21.1))*Math.PI;
   talk=speak*Math.pow(Math.abs(Math.sin(pos)),1.46)*(.62+.38*Math.cos(r*5.77+.45)**2);
   rounded=.5+.5*Math.sin(2.58*pos-.68);
   wink=Math.max(wink,burst(.016,.099,.124,.216),burst(line+.11,line+.172,line+.2,line+.306));
   invite=burst(.06,.68,line-.09,line+.67)*quiet;
   point=asking&&station>1?burst(.32,.88,line-.31,line+.26)*quiet:listen?burst(.22,.54,1.1,1.71)*quiet:0;
   beat=quiet*burst(.47,.69,.72,1.08)+.56*quiet*burst(line-.72,line-.47,line-.37,line+.12);
   rise=invite*(right?.77:listen?.88:1)+.1*beat;
   let cycle=(age-line+3.7)%7.3;
   repeat=age>line+.7&&asking?ease((cycle-4.1)/.9)*ease((6.96-cycle)/1.2)*.67*quiet:0;
 }
 const tide=Math.sin(sec*2.38)*quiet;
 let nearU=(.257+.024*tide)*quiet+move*(.105+.335*Math.cos(t-.10))+.055*rise;
 let farU=(-.123-.021*tide)*quiet+move*(.071-.335*Math.cos(t-.10))-.32*rise-.132*repeat;
 let flexN=quiet*(.355+.095*rise+.028*beat)+move*(.384-.148*Math.cos(t-.37));
 let flexF=quiet*(.475+.73*rise+.48*repeat+.128*beat+.15*point)+move*(.384+.148*Math.cos(t-.37));
 const nearL=nearU-flexN,farL=farU-flexF;
 const nearH=nearL+.093*Math.sin(t-.39)*move+.064*quiet;
 const farH=farL-.102*Math.sin(t-.39)*move+(.04-.138*rise+.077*point-.15*beat+.09*repeat)*quiet;
 return {near:[nearU,nearL,nearH],far:[farU,farL,farH],shape:point>.55?2:rise+repeat>.24?1:0,
  rock:.029*move*Math.sin(t-.48)+.006*tide+.031*invite-.026*beat-.032*right*invite,breath:1.3*tide-1.58*beat,
  talk,rounded,blink:wink,brow:invite*.8+beat*.2,wind:move*.26+.63,sec};
}
function arm(c,x,y,angles,near,shape){
 const [u,l,h]=angles,elx=x-91*Math.sin(u),ely=y+91*Math.cos(u);
 const wx=elx-60.5*Math.sin(l),wy=ely+60.5*Math.cos(l);
 // Wrist is tucked under the leather hem. Only the near hand wears a ring.
 if(near)piece(c,'ring',wx,wy,h);
 else {
  // Left hand points along +X. The thumb stays underneath as the arm swings forward.
  // Rotate the wrist continuously; do not swap in a palm-facing pose at the apex.
  const pitch=Math.max(-.44,Math.min(1.23,Math.PI*.5+h-.165+.05*Math.sin(l)));
  c.save();c.translate(wx,wy);c.rotate(pitch);c.drawImage(backHand,-9.1,-11.2,80,28.95);c.restore()
 }
 piece(c,'cuff',elx,ely,l-.067);
 piece(c,'sleeve',x,y,u-.102)
}
// A separate drawing for each moving strand. Roots sit inside the olive hair mass.
const curls=[
 [118,20,1931,232,1970,96,577,346,.305,.346,-.244],
 [90,267,2002,277,1985,351,520,555,.251,.37,-.524],
 [153,566,1876,158,1965,608,536,411,.318,.38,-.395],
 [118,20,1931,232,1970,96,550,751,.249,.375,-.95],
 [90,267,2002,277,1985,351,550,520,.323,.39,-.42],
 [153,566,1876,158,1965,608,593,677,.252,.375,-1.15]
];
function curl(c,j,t,f){
 let [u,v,w,h,ax,ay,rootX,rootY,sx,sy,alpha]=curls[j];
 let phase=1.05*j, breeze=f.sec*(1.93+.085*j);
 let angle=alpha+f.wind*(.147*Math.sin(breeze+phase)+.045*Math.sin(breeze*1.43+phase*1.9)+.066*Math.cos(t+phase));
 c.save();c.translate(rootX,rootY);c.rotate(angle);c.scale(sx,sy);c.drawImage(locks,u,v,w,h,u-ax,v-ay,w,h);c.restore()
}
function face(c,f){
 const {talk:q,rounded:o,blink:b,brow}=f;
 const path=(d,col)=>{c.fillStyle=col;c.fill(new Path2D(d))};
 if(b>.015){
  c.save();c.translate(0,2*b);
  c.save();c.beginPath();c.rect(858,131,83,11+b*36);c.clip();
  let shade=c.createLinearGradient(0,132,0,176);shade.addColorStop(0,'#e19a56');shade.addColorStop(.6,'#f6b771');shade.addColorStop(1,'#e49b58');
  path('M863 159 Q891 133 910 137 Q922 138 934 156 Q926 186 896 176 Q884 174 863 159',shade);
  path('M874 155 Q907 122 927 151 Q907 132 874 155','#824820');
  c.restore();
  let yy=147+21*b;
  path('M859 156 Q873 '+(yy+15)+' 883 '+(yy+5)+' Q902 '+(yy-9+20*b)+' 929 '+(yy-2)+' Q907 '+(yy+22*b)+' 883 '+(yy+10)+' Z','#291c10');
  if(b>.56)path('M954 150 Q962 139 976 146 L981 156 Q969 151 959 156 Z','#df9854');
  c.restore();
 }
 if(q>.015){
   // Follow the actual curved lip line. The upper lip stays fixed.
   c.save();c.translate(902,226);c.rotate(.274);
   let d=27*q,w=83-18*o*q,x=(83-w)*.54;
   c.translate(x,0);c.scale(w/83,1);
   path('M0 0 Q39 11 83 -2 C72 '+(9+d*.44)+' 48 '+(16+d)+' 26 '+(10+d*.69)+' Q7 5 0 0','#853c27');
   path('M0 0 Q39 10 83 -2 Q59 '+(17+d*1.46)+' 29 '+(9+d*.67)+' Q10 6 0 0','#381b19');
   if(q>.26)path('M13 3 Q44 10 74 1 Q61 '+(6+q*7)+' 48 '+(7+q*6)+' Q27 '+(8+q*5)+' 13 3','#ffe4ba');
   if(q>.56)path('M30 '+(7+d*.61)+' Q47 '+(6+d*.31)+' 63 '+(7+d*.53)+' Q49 '+(12+d*.69)+' 30 '+(7+d*.61),'#cf6353');
   c.restore()
 }
}
function draw(c,dist,move,time,age=-10,reduce=false,mode='',station=0,mouth=null){
 const p=((dist/stride+.01)%1+1)%1,t=p*tau;
 const f=performancePose(t,move,age,mode,station,time,reduce);
 if(mouth!==null&&!reduce)f.talk=mouth;
 const {near,far,hip}=gait(p,move);
 c.save();c.translate(282,588);
 c.save();c.filter='brightness(.78)';leg(c,-5,hip,far);c.restore();
 c.save();c.translate(0,hip+f.breath);c.rotate(f.rock);arm(c,33,-122,f.far,false,f.shape);c.restore();
 leg(c,5,hip,near);
 c.save();c.translate(0,hip+f.breath);c.rotate(f.rock);
 c.save();c.scale(.297,.297);c.translate(-789,-832);
 for(let j of [0,1,2,3])curl(c,j,t,f);
 c.drawImage(body,0,0);
 for(let j of [4,5])curl(c,j,t,f);
 face(c,f);c.restore();
 arm(c,-22,-120,f.near,true,0);c.restore();c.restore();
}
return {ready,draw,stride,performancePose,curls};
})();
