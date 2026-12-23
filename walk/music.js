// «Пятнадцать огоньков» • original score in G, 6/8. Independent pizzicato, celesta, bass and clarinet lines.
const Song=(()=>{
 const melody=[67,71,74,76,74,71,69,66,67,72,76,79,78,74,67];
 const root=[43,47,48,43,40,45,38,43,40,47,48,45,43,48,38,43];
 const chords=[[67,71,74],[66,71,74],[67,72,76],[67,71,74],[64,67,71],[64,69,72],[66,69,74],[67,71,74],[67,71,76],[66,71,74],[67,72,76],[69,72,76],[67,71,74],[67,72,76],[66,69,74],[67,71,74]];
 const theme=[
 [[0,67,1.5],[2,71,.84],[3,74,2.46]],[[0,76,1.89],[2,74,.83],[3,71,2.6]],[[0,69,1.75],[2,67,.82],[3,64,1.6],[5,62,.9]],[[0,67,4]],
 [[0,71,1.78],[2,74,.96],[3,76,2.1]],[[0,79,1.58],[2,76,.76],[3,72,2.53]],[[0,69,1.63],[2,71,.83],[3,69,.85],[4,66,1.7]],[[0,67,3.9],[5,62,.8]],
 [[0,64,1.85],[2,67,.76],[3,71,1.8],[5,72,.9]],[[0,74,2.64],[3,66,2.03]],[[0,67,1.7],[2,72,.82],[3,76,2.42]],[[0,74,.95],[1,72,1.53],[3,69,1.57],[5,66,.73]],
 [[0,67,1.7],[2,71,1],[3,74,1.52],[5,76,.95]],[[0,79,2.72],[3,76,1.83],[5,74,.77]],[[0,78,1.74],[2,76,.85],[3,74,1.64],[5,69,.81]],[[0,67,4.46]]
 ];
 let ducked=false,ctx,bus,enabled=false,timer,step=0,clock=0,progress=0,restUntil=0,master,frozen=false,echo=[];
 const hz=p=>440*2**((p-69)/12);
 function start(){
   if(!ctx){
    let AC=window.AudioContext||window.webkitAudioContext;if(!AC)return false;
    ctx=new AC();master=ctx.createGain();master.gain.value=.0001;
    let limiter=ctx.createDynamicsCompressor();limiter.threshold.value=-15;limiter.ratio.value=5;
    master.connect(limiter);limiter.connect(ctx.destination);
    bus=ctx.createGain();bus.gain.value=.43;bus.connect(master);
    let delay=ctx.createDelay(.9),wet=ctx.createGain(),lp=ctx.createBiquadFilter();
    delay.delayTime.value=.284;wet.gain.value=.155;lp.frequency.value=3100;bus.connect(delay);delay.connect(lp);lp.connect(wet);wet.connect(master);
   }
   if(ctx.state==='suspended')ctx.resume().catch(()=>{});return true
 }
 function tone(note,at,dur,vol,color=0,destination=bus,bend=0){
   if(!ctx||!enabled||frozen)return;
   const env=ctx.createGain(),attack=Math.min(dur*.32,[.004,.008,.087,.007,.004][color]),release=color===2?.17:.31;
   const end=at+dur+release;
   env.gain.setValueAtTime(.0001,at);env.gain.exponentialRampToValueAtTime(vol,at+attack);
   env.gain.exponentialRampToValueAtTime(vol*(color===2?.75:.25),at+dur*.83);env.gain.exponentialRampToValueAtTime(.0001,end);env.connect(destination);
   let partials=[[[1,1],[2,.26],[3,.095]],[[1,1],[2.01,.22],[3.99,.11]],[[1,1],[3,.102],[5,.035]],[[1,1],[2,.31],[4,.044]],[[1,1],[2.78,.18],[6.31,.05]]][color];
   for(let [mult,v] of partials){
     let osc=ctx.createOscillator(),g=ctx.createGain();osc.type='sine';osc.frequency.setValueAtTime(hz(note)*mult,at);
     if(bend)osc.frequency.exponentialRampToValueAtTime(hz(note+bend)*mult,at+dur*.55);
     g.gain.value=v;osc.connect(g);g.connect(env);osc.start(at);osc.stop(end+.025);
     osc.onended=()=>{osc.disconnect();g.disconnect();env.disconnect()};
   }
 }
 // «Ветер над Турой» — flowing woodwind, «Карусель» — quick fairground rondo.
 const bankTune=[[[0,71,3.7],[4,69,1.5]],[[0,66,2.9],[3,71,2.1]],[[0,72,2.9],[3,76,1.8],[5,74,.8]],[[0,71,4.9]],
 [[0,67,2.6],[3,64,1.6],[5,67,.9]],[[0,69,2.7],[3,72,2.6]],[[0,74,3.2],[4,69,1.65]],[[0,71,4.5]],
 [[0,76,3.6],[4,74,1.7]],[[0,71,3.4],[4,66,1.6]],[[0,67,2],[2,72,3.3]],[[0,69,1.6],[2,67,.7],[3,64,2.3]],
 [[0,62,1.7],[2,67,3]],[[0,72,2.2],[3,67,2.3]],[[0,69,2.2],[3,66,2.5]],[[0,67,5]]];
 const carnival=[[74,71,67,71],[71,74,78,74],[76,79,76,72],[74,71,67],[71,67,64,67],[72,69,64,69],[74,76,78,81],[79,74,71],[76,71,67,71],[78,74,71,74],[79,76,72,76],[81,76,72],[79,74,71,74],[76,79,84,79],[78,74,69,66],[67,74,79]].map(notes=>notes.map((m,k)=>[[0,2,3,5][k],m,[1.26,.64,notes.length===3?2.6:1.18,.7][k]]));
 let chapter=0,wanted=0;
 function place(i){wanted=i<6?0:i<11?1:2}
 function fx(action,amount=0){
   if(!ctx||!enabled||frozen)return;
   let t=ctx.currentTime+.01,val=[67,71,74,79,83,86][amount%6];
   if(action==='click'){tone(val,t,.06,.094,0,master);breath(t,.05,2100,.042)}
   if(action==='turn'){tone(48+amount,t,.076,.087,3,master,-4);breath(t,.1,1320,.105,3)}
   if(action==='water'){tone(val,t,.12,.123,0,master,13);breath(t,.132,2350,.074)}
   if(action==='cat'){tone(74+amount,t,.19,.085,2,master,6);tone(80+amount,t+.105,.136,.057,2,master,-8)}
   if(action==='drum'){tone(55+3*amount,t,.112,.178,3,master,-13);breath(t,.09,345,.141)}
   if(action==='paper'){breath(t,.16,3200,.136,.5,master,.39);tone(78,t+.07,.061,.044,3,master,1)}
   if(action==='oops'){tone(64,t,.073,.075,2,master,-2);tone(60,t+.083,.093,.06,2,master)}
 }
 function tick(){
    if(!enabled||!ctx||frozen)return;
    const now=ctx.currentTime;if(now<restUntil)return;
    if(clock<now-.04)clock=now+.04;
    while(clock<now+.24){
     if(wanted!==chapter&&step%6===0){chapter=wanted;step=0}
     const j=step%6,b=Math.floor(step/6)%16,cycle=Math.floor(step/96)%3,bar=chords[b],beat=[.219,.248,.181][chapter]+(b===15?.012:0);
     const pulse=clock+(j%3===2?.012:0);
     if(!j||j===3&&chapter!==1)tone(root[b]+(j===3?7:0),pulse,.32,j===0?.16:.088,3);
     if([1,2,4,5].includes(j)&&(cycle!==2||j%2)){
       tone(bar[([0,0,1,0,2,1][j]+cycle)%3]-12,pulse,.133+.053*(j%2),j===1?.061:.041,0)
     }
     if(j===3&&progress>2)tone(bar[0]+12,pulse,.37,.022,1);
     if(chapter===1&&j===3)tone(bar[1]+12,pulse,.81,.046,1);
     if(chapter===2&&(j===0||j===3))breath(pulse,.096,840,.041,.7,bus);
     for(let [k,n,d] of [theme,bankTune,carnival][chapter][b])if(j===k){
       let color=chapter===1?2:chapter===2?cycle===1?0:1:cycle===1?2:1;
       tone(n+(cycle===2?-12:0),pulse,beat*d,.098,color);
       if((b===3||b===7||b===15)&&!j){tone(n+7,pulse+beat*2.05,.38,.044,1);tone(n+12,pulse+beat*3,.84,.034,1)}
     }
     step++;clock+=beat;
    }
 }
 function toggle(want){
   if(!want){stopCoda();enabled=false;clearInterval(timer);if(master){master.gain.setTargetAtTime(.0001,ctx.currentTime,.022)}return false}
   try{if(!start())return false;enabled=true;master.gain.cancelScheduledValues(ctx.currentTime);master.gain.setTargetAtTime(ducked?.19:.69,ctx.currentTime,.038);clock=ctx.currentTime+.064;clearInterval(timer);timer=setInterval(tick,83);tick();return true}catch{return false}
 }
 // Original, short city sounds. Every source is synthesised locally.
 let noise,ensemble;
 function breath(at,dur,center,vol,Q=.7,target=master,shape=.12){
  if(!noise){
    noise=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate);
    const a=noise.getChannelData(0);let seed=809;
    for(let j=0;j<a.length;j++){seed=seed*16807%2147483647;a[j]=seed/1073741824-1}
  }
  const s=ctx.createBufferSource(),f=ctx.createBiquadFilter(),v=ctx.createGain();
  f.type='bandpass';f.frequency.value=center;f.Q.value=Q;
  s.buffer=noise;v.gain.setValueAtTime(.0001,at);
  v.gain.exponentialRampToValueAtTime(vol,at+shape*dur);
  v.gain.exponentialRampToValueAtTime(.0001,at+dur);
  s.connect(f);f.connect(v);v.connect(target);s.start(at,(at*.07%1)*(1-dur),dur);
  s.onended=()=>{s.disconnect();f.disconnect();v.disconnect()}
 }
 function incident(i,at,v=1,dest=master){
   const short=(n,t,d,l,c=0,bend=0)=>tone(n,at+t,d,l*v,c,dest,bend);
   const air=(t,d,f,l,q=.75,a=.1)=>breath(at+t,d,f,l*v,q,dest,a);
   switch(i){
    case 0:short(71,0,.119,.205,0,17);short(89,.085,.128,.061,1,2);air(.015,.11,1600,.05);break;
    case 1:for(let j=0;j<6;j++)air(j*.05,.25,2650+j*355,.046,1,.34);break;
    case 2:for(let j=0;j<12;j++){let t=j*.036+.02*Math.sin(j*5);air(t,.096,1320+j%3*560,.21-.01*j,.57,.04);short(70-j%5,t,.023,.031,3,-6)}break;
    case 3:for(let j=0;j<3;j++)short(74,j*.18,.127,.153/(j+1),2,-2);break;
    case 4:for(let j of [0,.158]){air(j,.069,970,.19);short(58,j,.054,.172,3,-4);short(77,j+.005,.032,.045,0)}break;
    case 5:short(36,0,.58,.206,2,5);short(43,.049,.43,.112,2,1);air(0,.53,360,.087);break;
    case 6:[45,52,57,64].forEach((n,j)=>short(n,j*.063,.52,.119,0));break;
    case 7:air(0,.49,1600,.23,.4,.074);for(let j=0;j<6;j++)short(68+j%3*5,j*.052,.075,.05,0,10);break;
    case 8:short(55,0,.985,.19,4);short(62,.027,.61,.082,1);break;
    case 9:[79,84,88].forEach((n,j)=>short(n,j*.143,.45,.089,4));break;
    case 10:air(0,.061,4600,.18);short(69,0,.4,.14,4);short(95,0,.186,.066,1,-1);break;
    case 11:for(let j=0;j<13;j++){short(37+j%2,j*.043,.034,.067,3,2);air(j*.043,.056,240,.12)}break;
    case 12:for(let j of [0,.118,.268]){short(50,j,.109,.226,3,-18);air(j,.102,365,.21,.4,.03)}break;
    case 13:[72,76,79].forEach((n,j)=>{short(n,.12*j,.17,.121,2,.19);air(.12*j,.145,2100,.023)});break;
    case 14:short(86,0,.66,.13,4);short(79,.26,.86,.14,4);break
   }
 }
 function bark(at,output){
   breath(at,.175,790,.19,.53,output,.16);
   for(let k=1;k<=6;k++){
    const osc=ctx.createOscillator(),env=ctx.createGain();
    osc.frequency.setValueAtTime(242*k,at);osc.frequency.exponentialRampToValueAtTime(416*k,at+.043);
    osc.frequency.exponentialRampToValueAtTime(172*k,at+.172);
    env.gain.setValueAtTime(.0001,at);env.gain.exponentialRampToValueAtTime([0,.063,.087,.068,.043,.017,.009][k],at+.029);
    env.gain.exponentialRampToValueAtTime(.0001,at+.198);osc.connect(env);env.connect(output);osc.start(at);osc.stop(at+.21)
   }
 }
 function stopCoda(){
   if(!ensemble)return;
   let old=ensemble;ensemble=null;old.gain.setTargetAtTime(.0001,ctx.currentTime,.017);restUntil=0;clock=ctx.currentTime+.1;setTimeout(()=>old.disconnect(),175)
 }
 function cue(index,delay=0){
  if(!enabled)return;progress=Math.max(index+1,progress);
  const now=ctx.currentTime+delay+.01,n=melody[index];
  restUntil=now+.6;incident(index,now);
  tone(n,now+.163,.52,.121,[1,2,4,1,0,3,0,1,4,4,4,2,3,2,1][index],master,index===7?3:0);
  tone(n+12,now+.314,.5,.059,1,master);tone(n+7,now+.272,.35,.056,0,master);
 }
 function final(){
   if(!enabled)return;stopCoda();let t=ctx.currentTime+.1;
   ensemble=ctx.createGain();ensemble.connect(master);
   restUntil=t+6.7;clock=restUntil+.18;step=0;
   for(let i=0;i<15;i++){let p=t+i*.345+.13*Math.floor(i/3);
    incident(i,p,.38,ensemble);
    tone(melody[i],p,i===14?1.31:.48,.157,1,ensemble);
    if(i%3===0)tone([43,40,38,48,38][i/3],p,.71,.128,3,ensemble);
    if(i===14){tone(43,p,1.24,.166,3,ensemble);tone(71,p+.17,.97,.096,2,ensemble);tone(79,p+.29,1.17,.11,1,ensemble)}
   }
   bark(t+6.04,ensemble)
 }
 function tap(j,isClap){
   if(!enabled)return;let at=ctx.currentTime+.008;restUntil=at+.39;
   if(isClap){
     const buf=ctx.createBuffer(1,Math.round(ctx.sampleRate*.15),ctx.sampleRate),a=buf.getChannelData(0);
     let p=0;for(let i=0;i<a.length;i++){let v=Math.random()*2-1;a[i]=(v-p*.77)*Math.exp(-13*i/a.length);p=v}
     const src=ctx.createBufferSource(),amp=ctx.createGain();amp.gain.value=j===0?.16:.061;src.buffer=buf;src.connect(amp);amp.connect(master);src.start(at);
     tone([76,47,55][j],at,.079,.17,4,master,-5)
   }else tone([72,76,79][j],at,.23,.21,2,master)
 }
 function hush(){if(ctx)restUntil=ctx.currentTime+2.4}
 function pause(p){frozen=p;if(!ctx)return;if(p)ctx.suspend().catch(()=>{});else ctx.resume().catch(()=>{})}
 function duck(want){
   ducked=want;if(!ctx||!master||!enabled)return;
   master.gain.cancelScheduledValues(ctx.currentTime);master.gain.setTargetAtTime(want?.19:.69,ctx.currentTime,want?.033:.145)
 }
 function context(){return start()?ctx:null}
 return {context,duck,place,fx,toggle,cue,final,tap,hush,pause,stopCoda,get on(){return enabled}}
})();
