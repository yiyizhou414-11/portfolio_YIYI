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

const slides=[
 ['double','makers'],['hypermind','mind'],['gps','nio'],['perif','space'],
 ['double','ceramic'],['local','red'],['hyperflow','flow'],['double','craft'],
 ['perif','perif'],['local','mobile']
]
export function ringHTML(t,media){
 const cards=slides.map(([id,key])=>'<div class="slide" data-key="'+key+'">'+media(key,id)+'</div>').join('')
 return '<div class="wheel" tabindex="0" role="region" aria-label="'+t('拖动或使用左右键浏览作品','Drag or use arrow keys to browse','Trascina o usa le frecce')+'">'+cards+'</div>'+
 '<div class="dial"><button data-turn="-1" aria-label="'+t('上一张','Previous','Precedente')+'">‹</button><a class="current" href="#/double"></a><button data-turn="1" aria-label="'+t('下一张','Next','Successiva')+'">›</button></div>'
}
export function mountRing(projects){
 const wheel=document.querySelector('.wheel')
 if(!wheel)return
 const cards=Array.from(wheel.children)
 const caption=document.querySelector('.current')
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 const step=360/cards.length
 const state={angle:reduced?0:-44,velocity:0,target:0}
 let raf=0,last=0,active=-1,drag=null
 function render(){
  const width=wheel.clientWidth
  const radius=width*(width<700?.59:.389)
  const tilt=width<700?.22:.204
  cards.forEach((card,i)=>{
   const world=wrap(i*step+state.angle)
   const radians=world*TO_RAD
   const facing=Math.cos(radians)
   const depth=1/(1.18-.18*facing)
   const x=radius*Math.sin(radians)*depth
   const y=radius*tilt*facing*depth
   const yaw=Math.asin(Math.sin(radians))*0.83
   card.style.transform='translate(-50%,-50%) translate('+x+'px,'+y+'px) scale('+depth+') perspective(1100px) rotateX(-10deg) rotateY('+yaw+'rad)'
   card.style.zIndex=Math.round((facing+1)*100)
   card.style.opacity=1-.47*Math.pow((1-facing)/2,1.25)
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
  const delta=(e.clientX-drag.x)*step/cards[0].offsetWidth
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
 const observer=new ResizeObserver(render)
 observer.observe(wheel)
 render()
 focus(0)
 return ()=>{observer.disconnect();cancelAnimationFrame(raf)}
}
