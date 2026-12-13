import {demo,bindDemo} from './demo.js'
import {projects} from './projects.js'
import {journal} from './journal.js?v=2'
import {profile} from './profile.js'
const codes=['zh-CN','en','it']
let lang=Math.max(0,codes.indexOf(localStorage.getItem('lang')))
const t=(...words)=>words[lang]
const get=q=>document.querySelector(q)
const work=()=>t('作品','Work','Progetti')
const about=()=>t('关于我','About','Profilo')
const log=()=>t('阶段记录','Milestones','Percorso')
const groups=[['AI 产品','AI products','Prodotti IA'],['交互设计','UX design','Design UX'],['服务设计','Service design','Servizi'],['视觉实验','Visual studies','Studi visivi']]
let filter=-1
let frame
const media=(key,alt)=>['mind','flow','sound'].includes(key)
 ? '<canvas width="1100" height="680" data-art="'+key+'" aria-label="'+alt+'"></canvas>'
 : '<img src="assets/'+key+'.webp" alt="'+alt+'">'
function artwork(canvas,phase=0){
 const c=canvas.getContext('2d'), key=canvas.dataset.art
 c.save()
 c.translate(550,340)
 c.fillStyle=key==='mind'?'#203ef5':key==='flow'?'#ff572e':'#131417'
 c.fillRect(-550,-340,1100,680)
 c.strokeStyle=key==='sound'?'#baff42':'white'
 c.lineWidth=2
 for(let i=0;i<110;i++){
  const u=i/110,a=u*Math.PI*2
  c.save()
  c.beginPath()
  if(key==='mind'){
   c.ellipse(210*Math.cos(a),105*Math.sin(a),203,102,1.5*a+phase+.6,0,2*Math.PI)
  }else if(key==='flow'){
   c.translate(0,183-366*u)
   c.scale(1,.37)
   c.rotate(.35+Math.sin(u*3.14+phase)*.8)
   c.roundRect(-266,-266,532,532,40)
  }else{
   c.translate((u-.5)*920,0)
   const h=42+190*Math.pow(Math.sin(a*2+phase),2)*Math.sin(u*Math.PI)
   c.ellipse(0,0,26,h,.2,0,2*Math.PI)
  }
  c.stroke()
  c.restore()
 }
 c.restore()
}
function reel(){
 const keys=['show','red','nio','flow','film','ds','mind','poster','mobile','game','sound']
 const links=['double','local','gps','hyperflow','studio','double','hypermind','studio','local','qingtian','perif']
 return '<div class="reel">'+keys.map((key,i)=>{
 const n=i-5
 return '<a style="--x:'+n+';--y:'+n*n+';--z:'+(10-Math.abs(n))+'" href="#/'+links[i]+'" aria-label="'+links[i]+'">'+media(key,links[i])+'</a>'
 }).join('')+'</div>'
}
function gallery(){
 return '<div class="grid">'+projects.filter(p=>filter===-1||filter===p.group).map(p=>
 '<a class="tile" href="#/'+p.id+'"><figure>'+media(p.cover,p.name)+'</figure><div class="row"><h2>'+p.name+'</h2><small>'+p.year+'</small></div><p>'+t(...p.intro)+'</p></a>').join('')+'</div>'
}
function home(){
 return '<section class="hero"><h1>ZHOU YIYI</h1><div class="row"><span>AI Product Designer Expert</span><i>Milano &nbsp; / &nbsp; Beijing</i><span>2022 — 2026</span></div>'+reel()+'</section><section id="work"><div class="filters">'+[[ '全部作品','All work','Tutti'],...groups].map((g,i)=>'<button data-group="'+(i-1)+'" aria-pressed="'+(i-1===filter)+'">'+t(...g)+'</button>').join('')+'</div><div id="gallery">'+gallery()+'</div></section>'
}
function rows(items){
 return items.map(([date,title,body])=>'<article><small>'+date+'</small><div><h2>'+(Array.isArray(title)?t(...title):title)+'</h2><p>'+t(...body)+'</p></div></article>').join('')
}
function bio(){
 return '<section class="case"><h1>ZHOU YIYI</h1><p class="lead">'+t('周伊依，现居北京。从江南大学的数字媒体艺术到米兰的服务设计，我一直在研究人如何使用复杂系统。现在我在京东零售设计 AI 产品。','I’m a designer in Beijing. From digital media at Jiangnan University to service design in Milan, I’ve studied how people use complex systems. Today I design AI products at JD Retail.','Sono una designer a Pechino. Dai media digitali alla Jiangnan University al design dei servizi a Milano, ho studiato come le persone usano sistemi complessi. Oggi progetto prodotti con IA in JD Retail.')+'</p>'+rows(profile)+'</section>'
}
function detail(p,history){
 const next=projects[(projects.indexOf(p)+1)%projects.length]
 const tabs=journal[p.id]?'<nav class="tabs"><a aria-current="'+!history+'" href="#/'+p.id+'">'+t('项目','Case study','Progetto')+'</a><a aria-current="'+history+'" href="#/'+p.id+'/journal">'+log()+'</a></nav>':''
 const chapters=p.chapters.map(([heading,body,img],i)=>'<article><h2>'+t(...heading)+'</h2><p>'+t(...body)+'</p></article>'+(img?'<button class="plate" data-image="'+img+'">'+media(img,t(...heading))+'</button>':'')+(i===0?demo(p.id,t):'')).join('')
 return '<section class="case"><small>'+p.place+' &nbsp; / &nbsp; '+p.year+'</small><h1>'+p.name+'</h1><p class="lead">'+t(...p.intro)+'</p>'+tabs+
 (history?rows(journal[p.id]):'<div class="cover">'+media(p.cover,p.name)+'</div><div class="role">'+t(...p.role)+'</div>'+chapters)+
 '<div class="end">'+(journal[p.id]&&!history?'<a href="#/'+p.id+'/journal">'+log()+'</a>':'')+'<a href="#/'+next.id+'">'+t('下一项目','Next project','Progetto successivo')+' · '+next.name+'</a></div></section>'
}
function render(reset=true){
 cancelAnimationFrame(frame)
 const [,id,sub]=location.hash.split('/')
 const p=projects.find(item=>item.id===id)
 document.documentElement.lang=codes[lang]
 document.title='ZHOU YIYI — '+(p?.name||(id==='about'?about():work()))
 get('header').innerHTML='<a class="mark" href="#/" aria-label="ZHOU YIYI">✳</a><nav><a href="#/work">'+work()+'</a><a href="#/about">'+about()+'</a></nav><nav>'+['中文','EN','IT'].map((label,i)=>'<button data-lang="'+i+'" aria-pressed="'+(i===lang)+'">'+label+'</button>').join('')+'</nav>'
 get('main').innerHTML=p?detail(p,sub==='journal'&&journal[id]):id==='about'?bio():home()
 get('footer').innerHTML='<a href="#/">© ZHOU YIYI</a><a href="https://github.com/yiyizhou414-11/portfolio_YIYI">GitHub</a>'
 document.querySelectorAll('canvas').forEach(el=>artwork(el))
 bindDemo(t)
 const cover=get('.cover canvas')
 if(cover&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  function animate(ms){artwork(cover,ms*.00026);frame=requestAnimationFrame(animate)}
  frame=requestAnimationFrame(animate)
 }
 if(reset)scrollTo(0,id==='work'?get('#work').offsetTop:0)
}
const dialog=get('dialog')
dialog.onclick=()=>dialog.close()
document.addEventListener('click',event=>{
 const el=event.target.closest('button,a')
 if(!el)return
 const {lang:language,group,image}=el.dataset
 if(language!==undefined){
  lang=Number(language)
  localStorage.setItem('lang',codes[lang])
  render(false)
 }
 if(group!==undefined){
  filter=Number(group)
  document.querySelectorAll('[data-group]').forEach(b=>b.setAttribute('aria-pressed',b===el))
  get('#gallery').innerHTML=gallery()
  document.querySelectorAll('#gallery canvas').forEach(el=>artwork(el))
 }
 if(image){
  get('dialog img').src='assets/'+image+'.webp'
  get('dialog img').alt=el.querySelector('img').alt
  dialog.showModal()
 }
 if(el.hash&&el.hash===location.hash)render()
})
window.addEventListener('hashchange',()=>{dialog.close();render()})
render()
