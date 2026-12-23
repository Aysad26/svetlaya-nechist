// Coordinates are in the 256-unit space of each portrait. Every moving point
// samples the original drawing. A soft falloff pins the cuff or joint to it.
const Guests=(()=>{
 function ease(a,b,x){const k=Math.max(0,Math.min(1,(x-a)/(b-a)));return k*k*(3-2*k)}
 // Pivot, excursion and falloff. Protect adjoining face, hair, second ear or paw.
 const gestures={
   0:[62,72,10,(x,y)=>ease(74,45,x)*ease(98,65,y)],
   17:[194,93,7,(x,y)=>ease(175,196,x)*ease(96,65,y)],
   19:[177,30,3.8,(x,y)=>ease(45,23,y)*ease(198,166,x)],
   20:[154,143,5.4,(x,y)=>ease(145,74,y)*ease(119+.62*y,93+.62*y,x)],
   6:[25,226,6,(x,y)=>ease(51,32,x)*ease(222,174,y)*ease(130,167,y)],
   8:[177,106,7.6,(x,y)=>ease(163,179,x)*ease(113,86,y)*ease(56,71,y)],
   9:[207,104,7,(x,y)=>ease(180,196,x)*ease(110,78,y)],
   12:[236,134,5.2,(x,y)=>ease(146,47,y)*ease(102,131,x)*ease(101+.45*y,122+.45*y,x)*(1-ease(59,91,y)*ease(219,181,x))],
   15:[179,119,4,(x,y)=>ease(185-.34*y,194-.34*y,x)*ease(223-.16*y,216-.16*y,x)*ease(120,90,y)],
   4:[215,115,6,(x,y)=>ease(94,135,x)*ease(137,57,y)*ease(228,202,x)],
   5:[42,247,5.8,(x,y)=>ease(254,216,y)*ease(69,43,x)*ease(171,194,y)],
   23:[39.6,67.1,19,(x,y)=>ease(49,39,x)*ease(85,70,y)]
 };
 // Upper and lower cubic outlines traced in a 200-unit close-up of each face.
 // Stop exactly at the lash line, including inside the composer's spectacle lens.
 const eyes={
   0:[158,36,'#fbb37c',[73,110,73,77,97,78,109,103,81,105,101,105],[130,89,123,67,139,56,153,81,136,88,148,85]],
   17:[132,61,'#948274',[45,130,31,87,62,77,86,115,54,130,75,126],[125,90,112,54,131,37,152,76,138,86,146,80]],
   23:[150,72,'#f7a665',[104,110,101,94,118,75,134,86,113,115,134,102]],
   6:[140,58,'#f2d4aa',[58,125,33,97,66,57,92,109,70,121,81,114],[107,67,119,55,127,66,136,80,111,91,123,91]],
   19:[125,77,'#e8a14b',[39,88,50,69,79,86,75,108,35,106,61,133],[81,59,94,50,101,61,108,69,76,74,91,93]],
   2:[143,61,'#a1a34a',[35,105,52,93,65,84,82,74,59,124,99,111],[101,65,110,61,121,56,131,51,114,89,151,76]],
   8:[134,53,'#f7b889',[69,113,72,87,89,83,98,105,82,116,91,117],[118,92,111,67,129,62,139,88,128,94,132,91]],
   9:[158,45,'#f0a881',[62,116,63,88,83,86,90,107,74,120,85,119],[107,74,113,66,123,71,130,90,101,92,116,95]],
   12:[114,128,'#77788d',[43,149,26,103,62,59,119,117,58,142,103,126],[150,87,124,60,130,9,172,74,160,84,165,78]],
   15:[143,54,'#aa693a',[59,87,62,70,88,75,88,102,55,112,78,112],[118,47,127,39,136,50,139,64,116,62,125,79]],
   4:[66,144,'#e98433',[59,73,84,26,115,48,89,90,73,89,84,92],[109,112,125,66,173,80,161,124,123,123,147,128]],
   14:[167,54,'#f0ac74',[80,101,91,98,103,91,112,101,96,111,106,111],[131,99,136,91,144,84,149,88,143,101,147,100]],
   3:[99,125,'#ec9e65',[69,58,80,57,84,56,94,55,74,69,83,73],[117,65,132,75,142,78,156,79,124,85,141,89]],
   5:[104,112,'#f2c390',[41,83,49,50,86,36,81,77,51,87,63,83],[115,108,117,66,152,66,163,113,133,140,159,132]]
 };
 function lids(ctx,id,phase){
   const data=eyes[id];if(!data||phase<=0)return;
   const [x,y,ink,...paths]=data,scale=id===5?1.43:2.14;
   ctx.save();ctx.translate(x,y);ctx.scale(1/scale,1/scale);ctx.translate(-100,-100);
   for(const [l,a,p,b,q,c,r,d,m,e,n,f] of paths){
     const blend=(a,b,k)=>a+(b-a)*k;
     function curve(k,back=false){
       const u=blend(p,m,k),v=blend(b,e,k),w=blend(q,n,k),z=blend(c,f,k);
       if(back)ctx.bezierCurveTo(w,z,u,v,l,a);else ctx.bezierCurveTo(u,v,w,z,r,d)
     }
     const top=phase*.67,low=1-phase*.33;
     ctx.fillStyle=ink;ctx.beginPath();ctx.moveTo(l,a);
     curve(0);curve(top,true);curve(low);curve(1,true);ctx.fill();
     ctx.lineWidth=id===5||id===12?4:2.45;ctx.strokeStyle='#36201c';
     ctx.beginPath();ctx.moveTo(l,a);curve(top);ctx.stroke()
   }
   ctx.restore()
 }
 // Lip landmarks in the same 256-unit coordinate space as the eye plates.
 // cx, cy, half width, half height, angle, expression at rest
 const lips={
  0:[174,50,10.4,5.7,-.24],2:[150,91,13,3,-.51,'olive'],3:[105,149,9,4,-.5,'flute'],
  4:[58,165,11,8,.41],5:[91,154,28,19,-.23],6:[150,75,8,6.4,.16],8:[145,67,9,5,-.41],
  9:[166,59,8.1,4.6,-.37],12:[143,149,11.8,8.6,-.31],14:[178,71,7.2,2.8,-.065,'red'],
  15:[155,85,8,6,-.18],17:[145,78,14,5,-.43,'stone'],19:[152,100,5.5,11.6,.23],
  20:[191,189,11,10,.22],23:[147,92.3,10,3,-.06,'smile']
 };
 function syllable(ctx,id,amt){
   if(!lips[id]||!lips[id][5]||amt==null)return;
   const [x,y,w,h,a,kind]=lips[id];
   ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.scale(w,h);
   function path(d,col){ctx.fillStyle=col;ctx.fill(new Path2D(d))}

   if(kind==='flute'){
     // Leave the flute and lip contact intact. Articulate on the visible cheek.
     ctx.translate(-.25,.17);ctx.scale(.66,.74);
     path('M0 0 Q.62 .17 1 -.12 Q.66 '+(.18+amt*1.24)+' 0 0','#652e1f')
   }else if(kind){
     const d=.11+amt*(kind==='red'?1:1.27);
     ctx.scale(.9+.09*amt,1);
     path('M-1 -.28 Q-.19 .13 1 -.34 Q.1 '+d+' -1 -.28',kind==='stone'?'#2e231f':'#502118');
     if(amt>.38)path('M-.48 .10Q0 .03 .49 .06 Q0 '+(d*.62)+' -.48 .10',kind==='stone'?'#685755':kind==='olive'?'#aa6845':'#c36452')
   }ctx.restore()
 }
 // Compile weights once. Compact indices let the drawing stay full-resolution even
 // on phones. Each animated region is sampled at most once, including the edge.
 function deformation(ctx,w,h,s,id){
   const original=ctx.getImageData(0,0,w,h),output=ctx.createImageData(w,h);
   const src=original.data,dst=output.data;
   function region(X,Y,R,T,fn){
     const indices=[],du=[],dv=[];
     const minX=Math.max(0,Math.floor((X-R)*s)),maxX=Math.min(w,Math.ceil((X+R)*s));
     const minY=Math.max(0,Math.floor((Y-T)*s)),maxY=Math.min(h,Math.ceil((Y+T)*s));
     for(let j=minY;j<maxY;j++)for(let i=minX;i<maxX;i++){
        const d=fn((i+.5)/s,(j+.5)/s);if(!d)continue;
        indices.push(j*w+i);du.push(d[0]*s);dv.push(d[1]*s)
     }
     const pixels=Uint32Array.from(indices),dx=Float32Array.from(du),dy=Float32Array.from(dv);
     return amount=>{
       for(let k=0;k<pixels.length;k++){
         const dest=pixels[k],b=dest*4;
         const u=dx[k]*amount,v=dy[k]*amount,ix=Math.floor(u),iy=Math.floor(v);
         const x=dest%w+ix,a=(dest+ix+w*iy)*4;
         if(x<0||x+1>=w||a<0||a+4*w+7>=src.length){
           dst[b]=dst[b+1]=dst[b+2]=dst[b+3]=0;continue
         }
         const fu=u-ix,fv=v-iy,c=a+4*w;
         // Alpha-weighted interpolation avoids light or dark hairlines on the silhouette.
         const p=src[a+3]*(1-fu)*(1-fv),q=src[a+7]*fu*(1-fv),r=src[c+3]*(1-fu)*fv,l=src[c+7]*fu*fv;
         const alpha=p+q+r+l;
         dst[b+3]=alpha;
         if(alpha>0)for(let j=0;j<3;j++)dst[b+j]=(p*src[a+j]+q*src[a+j+4]+r*src[c+j]+l*src[c+j+4])/alpha
       }
     }
   }
   const pose=gestures[id],actions=[];
   if(pose){
     const [px,py,deg,mask]=pose;
     const joint=region(128,132,128,132,(x,y)=>{
       let z=mask(x,y);
       if(z<.001)return;
       const a=z*deg*Math.PI/180;
       // The outline already meets the edge of the print at these points.
       if(id===6)return [-1.4*z*ease(0,11,x),a*(px-x)-4*z];
       if(id===8)return [a*(y-py),a*(px-x)*.75];
       if(id===19||id===12||id===4)return [(y-py)*a,(px-x)*a*ease(0,32,y)];
       if(id===20)return [(y-py)*a*ease(0,32,x),a*(px-x)*ease(0,27,y)];
       if(id===5)return [-1.4*z*ease(0,26,x),5.2*z];
       if(id===15)return [1.1*z,-2.7*z];
       return [a*(y-py),a*(px-x)]
     });
     actions.push((angle,wave)=>{
       let k=wave;
       if(id===8||id===0)k=Math.sin(3*angle)*(.5-.5*Math.cos(angle));
       if(id===15)k=Math.pow(.5-.5*Math.cos(angle*2),3);
       if(id===23)k=.51+.34*Math.sin(2*angle-.23)+.15*Math.sin(4*angle);
       joint(k)
     })
   }
   // The centre of the lip moves most. Preserve the nose, muzzle and teeth.
   function fold([cx,cy,rx,ry,angle]){
     const cs=Math.cos(angle),sn=Math.sin(angle),radius=2.65*Math.max(rx,ry);
     return region(cx,cy,radius,radius,(x,y)=>{
       const u=((x-cx)*cs+(y-cy)*sn)/rx;
       if(Math.abs(u)>1.29)return;
       const v=((y-cy)*cs-(x-cx)*sn)/ry;
       if(Math.abs(v)>1.73)return;
       const arch=.14;
       const b=v-arch;
       const shift=ry*ease(1.29,.59,Math.abs(u))*ease(1.73,.47,Math.abs(v))*b/(.22+Math.abs(b));
       return [-sn*shift,cs*shift]
     })
   }
   const mouth=lips[id]&&!lips[id][5]?fold(lips[id]):null;
   return (t,angle,wave,lip)=>{
     dst.set(src);
     if(t)for(const run of actions)run(angle,wave);
     if(mouth&&lip!=null)mouth((id===5||id===20?.58:.79)*(1-1.21*lip));
     ctx.putImageData(output,0,0)
   }
 }
 function makeRig(img,id,max){
   const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d'),w=canvas.width=Math.min(max,img.naturalWidth),h=canvas.height=Math.round(w*img.naturalHeight/img.naturalWidth),s=w/256;
   ctx.scale(s,s);ctx.lineCap='round';ctx.lineJoin='round';
   ctx.drawImage(img,0,0,256,h/s);
   ctx.setTransform(1,0,0,1,0,0);
   const animate=deformation(ctx,w,h,s,id);
   function loop(path,ink,width){ctx.strokeStyle=ink;ctx.lineWidth=width;ctx.stroke(new Path2D(path))}
   function fill(path,ink){ctx.fillStyle=ink;ctx.fill(new Path2D(path))}
   function frame(t,lip){
    const angle=t*Math.PI*2/3,wave=Math.sin(angle)*.62+Math.sin(2*angle)*.38;
    const phase=ease(.166,.055,Math.abs(t-1.31));
    ctx.setTransform(1,0,0,1,0,0);
    animate(t,angle,wave,lip);
    ctx.setTransform(s,0,0,s,0,0);
    if(!t)return;
    lids(ctx,id,phase);
    function sparkle(x,y,a=1){
     ctx.save();ctx.translate(x,y);ctx.scale(a,a);ctx.rotate(.47*wave);
     fill('M0 -11Q1 -1 9 0Q1 1 0 11Q-1 1 -9 0Q-1 -1 0 -11','#fff8d7');ctx.restore()
    }
    if(id===14){sparkle(200,120,.62*Math.sin(angle)**8);sparkle(144,54,.38*Math.cos(angle)**10)}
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
