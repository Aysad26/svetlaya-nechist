// Pointer, touch and keyboard all use the same state transitions.
const Activities=(()=>{
 const games={pipes,postcard,lights,cats,juggle};
 const series=(length,fn)=>Array.from({length},(_,i)=>fn(i)).join('');
 const icon=(path,v=100)=>'<svg aria-hidden="true" viewBox="0 0 '+v+' '+v+'">'+path+'</svg>';
 function mount(el,r,calm,win,hint,small,later){
   const main=document.createElement('div');main.className='toy '+r.kind;el.append(main);
   games[r.kind](main,win,hint,calm,later);
 }
 function pipes(box,win,hint){
   // path travels east, south, east, north, then east. An elbow's base pose is west → south.
   const goal=[0,3,0,2,1,2],turns=[3,2,3,0,1,2],path=[0,3,4,1,2,5];
   // cell 1 south→east; cell 2 west→south; cell 4 west→north.
   
   const elbow=icon('<path d="M-2 50H31Q50 50 50 69V102" stroke="#252e27" stroke-width="32" fill="none"/><path class="flow" d="M-2 50H31Q50 50 50 69V102" stroke-width="24" fill="none"/><path d="M8 34v32M33 93h34" stroke="#252e27" stroke-width="6"/>');
   box.innerHTML='<div class="pipeline"><span>Башня</span><div>'+series(6,j=>'<button type="button" data-turn="'+j+'">'+elbow+'</button>')+'</div><span>Кран</span></div>';
   const all=Array.from(box.querySelectorAll('button'));
   function show(){
    let wet=true;
    for(const j of path){
     const b=all[j],n=turns[j]%4;b.firstElementChild.style.transform='rotate('+turns[j]*90+'deg)';
     if(n!==goal[j])wet=false;
     b.classList.toggle('wet',wet);
     b.setAttribute('aria-label','Труба '+(j+1)+', '+['влево и вниз','вверх и влево','вправо и вверх','вниз и вправо'][n]+(wet?', с водой':''));
    }
    if(wet){box.classList.add('full');hint('Вода пошла!',false);Song.fx('water');win()}
   }
   for(const [j,b] of all.entries())b.onclick=()=>{turns[j]++;Song.fx('turn',j);show()};
   hint('Нажимай на трубы и поворачивай их.',false);show()
 }
 function postcard(box,win,hint){
  let order=[4,2,1,3,0,5],picked=-1,view=false;
  const descriptions=['солнце и левые ванты','вершина пилона','птицы и облака','левый берег','опора моста','правый берег'];
  box.innerHTML='<div class="snapshot">'+series(6,k=>'<button type="button"></button>')+'</div><button type="button" class="sub glimpse">Показать образец</button>';
  const cells=Array.from(box.querySelectorAll('.snapshot button')),sample=box.lastElementChild;
  Town.previewBridge().then(url=>{for(let tile of cells)tile.style.backgroundImage='url("'+url+'")'});
  function render(){
    cells.forEach((b,k)=>{
     const j=view?k:order[k];b.style.backgroundPosition=(j%3*50)+'% '+(j<3?0:100)+'%';
     b.setAttribute('aria-label','Место '+(k+1)+', '+descriptions[j]);b.setAttribute('aria-pressed',k===picked);b.disabled=view
    });
    sample.textContent=view?'Вернуться к пазлу':'Показать образец';box.classList.toggle('sample',view)
  }
  cells.forEach((b,k)=>b.onclick=()=>{
    if(view)return;
    if(picked<0){picked=k;Song.fx('click',k)}
    else{[order[k],order[picked]]=[order[picked],order[k]];picked=-1;Song.fx('paper',k)}
    render();
    if(order.every((v,j)=>j===v)){box.classList.add('sample');hint('Снова целая!',false);win()}
  })
  sample.onclick=()=>{view=!view;render()};render();hint('Нажми на два фрагмента, чтобы поменять их местами.',false)
 }
 function lights(box,win,hint){
  let lit=0;window.quayLights=0;
  const lamp=icon('<path d="M50 12L20 32H80Z M27 35L33 68H67L73 35Z M50 67V94M35 94H65" fill="currentColor" stroke="#193631" stroke-width="7" stroke-linejoin="round"/><path d="M50 10V5" stroke="#193631" stroke-width="7"/>')
  box.innerHTML='<div class="photo quay">'+[[12,82],[38,65],[61,42],[84,21]].map(([x,y],j)=>'<button style="left:'+x+'%;top:'+y+'%" aria-label="Фонарь '+(j+1)+'">'+lamp+'</button>').join('')+'</div>';
  let list=Array.from(box.querySelectorAll('button'));
  list.forEach((b,j)=>b.onclick=()=>{
   if(j<lit)return;
   if(j!==lit){Song.fx('oops');hint('Посмотри чуть ниже. Есть ещё тёмный фонарь.');return}
   b.classList.add('lit');b.setAttribute('aria-pressed','true');Song.fx('water',lit);lit++;window.quayLights=lit;window.dispatchEvent(new Event('walkimage'));
   hint('Горят фонари · '+lit+' из 4',false);if(lit===4)win()
  });hint('Начни от воды.',false)
 }
 function cats(box,win,hint){
  let found=0;
  const cat=icon('<path d="M16 56L15 15L37 32Q50 25 63 32L86 15L83 56C89 109 11 109 16 56Z" fill="#e9621b" stroke="#692d14" stroke-width="5"/><path d="M39 32L45 48L47 30 M53 30L56 46L62 32" fill="#813716"/><ellipse cx="50" cy="73" rx="20" ry="13" fill="#fff1c3"/><path d="M24 58Q31 48 37 58 M63 58Q70 48 76 58 M46 68H54L50 71Z" stroke="#311d15" fill="none" stroke-width="6" stroke-linecap="round"/>');
  box.innerHTML='<div class="photo park">'+[[22,67],[53,53],[79,77]].map(([x,y],j)=>'<button aria-pressed="false" style="left:'+x+'%;top:'+y+'%" aria-label="Котёнок '+(j+1)+'">'+cat+'</button>').join('')+'</div>';
  box.querySelectorAll('button').forEach(b=>b.onclick=()=>{
   if(b.classList.contains('lit'))return;b.classList.add('lit');b.setAttribute('aria-pressed','true');Song.fx('cat',found++);
   hint('Нашлись · '+found+' из 3',false);if(found===3)win()
  });hint('Ищи рыжие мордочки с острыми ушами.',false)
 }
 function juggle(box,win,hint,calm){
   let k=0,stopped=calm;
   box.innerHTML='<div class="photo ring"><button type="button" class="ball" aria-label="Поймать мяч"><i></i></button></div><button class="sub brake"></button>';
   const ball=box.querySelector('.ball'),brake=box.querySelector('.brake');
   function pose(){
    box.classList.toggle('stop',stopped);brake.textContent=stopped?'Запустить мяч':'Остановить мяч'
   }
   brake.onclick=()=>{stopped=!stopped;pose()};
   ball.onclick=()=>{
     Song.fx('drum',k);k++;hint('Поймано · '+k+' из 3',false);
     if(k===3){ball.hidden=true;win();return}
     ball.className='ball b'+k;ball.setAttribute('aria-label','Поймать мяч '+(k+1));
   };
   pose();hint('Нажимай на мяч. Можно остановить его.',false)
 }
 return {has:k=>Object.hasOwn(games,k),mount}
})();
