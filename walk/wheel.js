// Shared by the lightweight loading print and the full-size fair on stop 15.
const drawWheel=(()=>{
const pins=[[454,65],[583,84],[696,144],[783,230],[847,342],[871,484],[853,612],[802,726],[720,819],[606,888],[452,918],[291,891],[177,818],[96,725],[44,612],[30,484],[57,342],[120,230],[211,144],[324,84]];
return function(g,sheet,t){
 const scaleSheet=sheet.naturalWidth/1536;
 const cx=270,cy=224,angle=t*.087,co=Math.cos(angle),si=Math.sin(angle),scale=.478;
 // The pivots of all articulated pieces share the coordinate system of the print.
 function layer(page,x,y,w,h,ax,ay,X,Y,sx,sy,rotation=0){
   g.save();g.translate(X,Y);g.rotate(rotation);g.scale(sx,sy);
   g.drawImage(page,x*scaleSheet,y*scaleSheet,w*scaleSheet,h*scaleSheet,x-ax,y-ay,w,h);g.restore()
 }
 // The first cabin occupies the lower right corner of the rim's bounding box.
 g.save();g.beginPath();g.arc(cx,cy,439*scale,0,Math.PI*2);g.clip();
 layer(sheet,4,35,897,908,452,492,cx,cy,scale,scale,angle);
 g.restore();
 for(let i=0;i<pins.length;i++){
   const dx=(pins[i][0]-452)*scale,dy=(pins[i][1]-492)*scale;
   const x=cx+co*dx-si*dy,y=cy+si*dx+co*dy;
   const hook=[954,1185,1415][i%3];
   // Gravity keeps each car upright, with a slight pendulum motion about its hook.
   layer(sheet,hook-102,757,204,253,hook,777,x,y,.225,.225,.017*Math.sin(t*1.84+i*1.3));
 }
 layer(sheet,940,3,536,445,1206,46,cx,cy,.735,.781);
 layer(sheet,903,453,614,283,1211,730,cx,539,.793,.36);

}
})();

// This screen starts independently of the rest of the game and of its audio context.
const WalkLoader=(()=>{
 const root=document.getElementById('loading'),status=document.getElementById('loading-status');
 const percent=document.getElementById('loading-percent'),track=document.getElementById('loading-track');
 const retry=document.getElementById('loading-retry'),wheel=document.getElementById('loading-wheel');
 const sheet=document.getElementById('loading-print');
 let stopped=false,animation=0,first=0,watchdog;
 let reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 try{reduced=reduced||localStorage.getItem('tyumen.walk.sounds.1calm')==='1'}catch{}
 if(reduced)root.dataset.calm='';
 const ctx=wheel.getContext('2d');
 function paint(time){
   if(!root.isConnected||!sheet.naturalWidth)return;
   if(!first)first=time;
   ctx.clearRect(0,0,540,540);
   drawWheel(ctx,sheet,reduced?0:(time-first)*.0056);
   wheel.style.opacity=1;
   if(!reduced&&!stopped)animation=requestAnimationFrame(paint)
 }
 function start(){
   if(!sheet.naturalWidth||animation||!root.isConnected)return;
   animation=requestAnimationFrame(paint)
 }
 if(sheet.complete)start();else sheet.addEventListener('load',start,{once:true});
 function waitForProgress(){
   clearTimeout(watchdog);
   watchdog=setTimeout(()=>{if(!stopped)retry.hidden=false},25000)
 }
 waitForProgress();
 function progress(ready,total){
   if(stopped)return;
   waitForProgress();retry.hidden=true;
   const value=Math.floor(ready*100/total);
   percent.textContent=value+'%';
   track.style.setProperty('--loaded',value+'%');
   track.setAttribute('aria-valuenow',value)
 }
 function stop(){
   stopped=true;
   clearTimeout(watchdog);cancelAnimationFrame(animation)
 }
 function fail(){
   if(stopped)return;
   stop();root.classList.add('interrupted');
   if(!first&&sheet.naturalWidth)paint(performance.now());
   status.textContent='Не всё загрузилось';
   retry.hidden=false
 }
 function finish(after){
   if(stopped)return;
   stop();
   root.classList.add('loaded');
   root.setAttribute('aria-hidden','true');
   function remove(){if(root.isConnected){root.remove();after()}}
   if(reduced)remove();
   else {
     root.addEventListener('transitionend',e=>{if(e.target===root)remove()});
     // Only release the now-invisible DOM if the transition event was suppressed.
     setTimeout(remove,410)
   }
 }
 return {progress,fail,finish}
})();
