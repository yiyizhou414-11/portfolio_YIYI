// Adapted from David Haz, React Bits CircularCarousel. See REACT-BITS-LICENSE.md.
// https://github.com/DavidHDev/react-bits/tree/main/src/content/Components/CircularCarousel
const DRAG_THRESHOLD = 5
const SPRING = 118
const TO_RAD = Math.PI / 180;

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const wrap = degrees => ((((degrees + 180) % 360) + 360) % 360) - 180;

function settle(state,remaining){
  const damping = 2 * Math.sqrt(SPRING);
  while (remaining > 0) {
    const h = Math.min(remaining, 1 / 240);
    const accel = SPRING * (state.target - state.angle) - damping * state.velocity;
    state.velocity += accel * h;
    state.angle += state.velocity * h;
    remaining -= h;
  }
  if (Math.abs(state.target - state.angle) < 0.004 && Math.abs(state.velocity) < 0.03) {
    state.angle = state.target;
    state.velocity = 0;
    state.target = null
  }
}

// React Bits cylinder preset in design pixels. Scale the entire scene together.
const cardSize=220
const gap=25
const tiles=8
const overlap=2.5
const slides=[
 ['double','makers'],['hypermind','mind'],['gps','nio'],['perif','space'],
 ['double','ceramic'],['local','red'],['hyperflow','flow'],['double','craft'],
 ['perif','perif'],['local','mobile']
]
export function ringHTML(t,media){
 const cards=slides.map(([id,key])=>'<div class="slide" data-key="'+key+'">'+media(key,id)+'</div>').join('')
 return '<div class="wheel" tabindex="0" role="region" aria-label="'+t('拖动或使用左右键浏览作品','Drag or use arrow keys to browse','Trascina o usa le frecce')+'"><div class="scene"><div class="camera"><div class="rotor">'+cards+'</div></div></div></div>'+
 '<div class="dial"><button data-turn="-1" aria-label="'+t('上一张','Previous','Precedente')+'">‹</button><a class="current" href="#/double"></a><button data-turn="1" aria-label="'+t('下一张','Next','Successiva')+'">›</button></div>'
}
// Each strip follows the arc. Its reverse uses the opposite crop so that
// the lettering stays readable when the card travels behind the front row.
function bend(card,radius){
 const source=card.firstElementChild
 const paint=()=>{
  const url=source instanceof HTMLCanvasElement?source.toDataURL():source.src
  card.style.setProperty('--picture','url("'+url+'")')
 }
 if(source instanceof HTMLImageElement)source.onload=paint
 else paint()
 const length=cardSize/tiles
 for(let i=0;i<tiles;i++){
  const start=i*length-(i?overlap/2:0)
  const end=(i+1)*length+(i<tiles-1?overlap/2:0)
  const angle=((start+end)/2-cardSize/2)/radius
  const x=radius*Math.sin(angle)
  const z=radius*(Math.cos(angle)-1)
  for(const reverse of [false,true]){
   const strip=document.createElement('div')
   strip.className=reverse?'strip reverse':'strip'
   strip.style.width=(end-start)+'px'
   strip.style.left=-(end-start)/2+'px'
   strip.style.transform='translate3d('+x+'px,0,'+z+'px) rotateY('+angle+'rad)'+(reverse?' rotateY(180deg)':'')
   const left=(reverse?i===tiles-1:i===0)?'12px':'0'
   const right=(reverse?i===0:i===tiles-1)?'12px':'0'
   strip.style.borderRadius=[left,right,right,left].join(' ')
   strip.style.setProperty('--offset',(reverse?end-cardSize:-start)+'px')
   card.append(strip)
  }
 }
}
export function mountRing(projects){
 const wheel=document.querySelector('.wheel')
 if(!wheel)return
 const scene=wheel.querySelector('.scene')
 const rotor=wheel.querySelector('.rotor')
 const cards=Array.from(rotor.children)
 const radius=cards.length*(cardSize+gap)/(2*Math.PI)
 let scale
 function resize(){
  scale=Math.min(wheel.clientHeight/306,wheel.clientWidth/(wheel.clientWidth<700?526:840))
  scene.style.transform='scale('+scale+')'
 }
 wheel.querySelector('.camera').style.transform='translateZ('+(-radius)+'px) rotateX(-5deg)'
 cards.forEach((card,i)=>{
  card.style.transform='rotateY('+(i*360/cards.length)+'deg) translateZ('+radius+'px)'
  bend(card,radius)
 })
 const caption=document.querySelector('.current')
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 const step=360/cards.length
 const state={angle:reduced?0:-44,velocity:0,target:0}
 let raf=0,last=0,active=-1,drag=null
 function render(){
  rotor.style.transform='rotateY('+state.angle+'deg)'
  cards.forEach((card,i)=>{
   const facing=Math.cos((i*step+state.angle)*TO_RAD)
   card.style.setProperty('--shade',(.42*Math.pow((1-facing)/2,1.25)).toFixed(3))
  })
  const index=((Math.round(-state.angle/step)%cards.length)+cards.length)%cards.length
  if(index!==active){
   active=index
   const project=projects.find(p=>p.id===slides[index][0])
   caption.href='#/'+project.id
   caption.textContent=project.name+'   ·   '+project.year
  }
 }
 function tick(time){
  raf=0
  if(state.target!==null){
   if(reduced){state.angle=state.target;state.target=null}
   else settle(state,last?Math.min(.05,(time-last)/1000):1/60)
  }
  last=time
  render()
  if(state.target!==null)raf=requestAnimationFrame(tick)
 }
 function focus(target){
  state.target=target
  last=0
  if(!raf)raf=requestAnimationFrame(tick)
 }
 function turn(dir){focus((state.target??Math.round(state.angle/step)*step)-dir*step)}
 document.querySelectorAll('[data-turn]').forEach(btn=>btn.onclick=()=>turn(Number(btn.dataset.turn)))
 wheel.onkeydown=e=>{
  if(e.key==='Enter')caption.click()
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
   e.preventDefault()
   turn(e.key==='ArrowLeft'?-1:1)
  }
 }
 wheel.onpointerdown=e=>{
  if(e.button!==0||drag)return
  const card=e.target.closest('.slide')
  drag={id:e.pointerId,start:e.clientX,x:e.clientX,time:e.timeStamp,index:cards.indexOf(card),moved:false}
  state.target=null
  state.velocity=0
  wheel.setPointerCapture(e.pointerId)
 }
 wheel.onpointermove=e=>{
  if(drag?.id!==e.pointerId)return
  if(!drag.moved&&Math.abs(e.clientX-drag.start)<DRAG_THRESHOLD)return
  drag.moved=true
  const delta=(e.clientX-drag.x)*step/((cardSize+gap)*scale)
  state.angle+=delta
  state.velocity=clamp(delta*1000/Math.max(e.timeStamp-drag.time,8),-320,320)
  drag.x=e.clientX
  drag.time=e.timeStamp
  render()
 }
 wheel.onpointercancel=wheel.onpointerup=e=>{
  if(drag?.id!==e.pointerId)return
  const {moved,index,time}=drag
  drag=null
  if(!moved&&index>=0&&e.type==='pointerup'){
   if(index===active)caption.click()
   else focus(state.angle-wrap(state.angle+index*step))
  }else{
   if(e.timeStamp-time>90)state.velocity=0
   focus(Math.round((state.angle+state.velocity*.18)/step)*step)
  }
 }
 const observer=new ResizeObserver(resize)
 resize()
 observer.observe(wheel)
 render()
 focus(0)
 return ()=>{observer.disconnect();cancelAnimationFrame(raf)}
}
