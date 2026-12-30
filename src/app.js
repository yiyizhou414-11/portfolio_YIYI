import {ringHTML,mountRing} from './ring.js?v=5'
import {plate,bindImages,photo,hydrateImages} from './images.js?v=6'
let disposeRing
import {demo,bindDemo} from './demo.js?v=7'
import {projects} from './projects.js?v=7'
import {journal} from './journal.js?v=2'
import {profile} from './profile.js?v=3'
const codes=['zh-CN','en','it']
let lang=Math.max(0,codes.indexOf(localStorage.getItem('lang')))
const t=(...words)=>words[lang]
const get=q=>document.querySelector(q)
const work=()=>t('作品','Work','Progetti')
const about=()=>t('关于我','About','Profilo')
const log=()=>t('阶段记录','Milestones','Percorso')
const groups=[['企业 AI','Enterprise AI','IA aziendale'],['数字产品','Digital products','Prodotti digitali'],['社区与服务','Community & service','Comunità e servizi']]
let filter=-1
let frame
const media=(key,alt)=>['mind','flow','sound'].includes(key)
 ? '<canvas width="1100" height="680" data-art="'+key+'" aria-label="'+alt+'"></canvas>'
 : photo(key,alt)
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
function gallery(){
 return '<div class="grid">'+projects.filter(p=>filter===-1||filter===p.group).map(p=>
 '<a class="tile" href="#/'+p.id+'"><figure class="art-'+p.cover+'">'+media(p.cover,p.name)+'</figure><div class="row"><h2>'+p.name+'</h2><small>'+p.year+'</small></div><p>'+t(...p.intro)+'</p></a>').join('')+'</div>'
}
function home(){
 return '<section class="hero"><h1>ZHOU YIYI</h1><div class="row"><span>AI Product Designer Expert</span><i>Milano &nbsp; / &nbsp; Beijing</i><span>'+t('拖动浏览作品','Drag to explore','Trascina per esplorare')+'</span></div>'+ringHTML(t,media)+'</section><section id="work"><div class="statement"><i>周伊依</i><p>'+t('我在北京设计企业 AI 产品。在米兰，我从手艺人的工坊和社区说唱文化里学习服务设计。两种工作都从同一个问题开始，怎样把一个人凭经验做出的判断，变成更多人能用的方法？','I design enterprise AI in Beijing. In Milan I studied how craft workshops and rap culture shape neighbourhoods. Both begin with a question. How can one person’s know-how become a method others can use?','Progetto prodotti di IA per le imprese a Pechino. A Milano ho studiato il ruolo delle botteghe e del rap nei quartieri. Come trasformare l’esperienza di una persona in un metodo utile a molti?')+'</p></div><div class="filters">'+[[ '全部作品','All work','Tutti'],...groups].map((g,i)=>'<button data-group="'+(i-1)+'" aria-pressed="'+(i-1===filter)+'">'+t(...g)+'</button>').join('')+'</div><div id="gallery">'+gallery()+'</div></section>'
}
function rows(items){
 return items.map(([date,title,body])=>'<article><small>'+date+'</small><div><h2>'+(Array.isArray(title)?t(...title):title)+'</h2><p>'+t(...body)+'</p></div></article>').join('')
}
function bio(){
 const lead=t('我在三个地方学会了三种看问题的方法。','Three places shaped how I design.','Tre luoghi hanno formato il mio modo di progettare.')
 const story=t('在无锡学数字媒体艺术时，我用手绘、三维和动效训练自己看细节。在米兰，我把镜头转向人，跟着一位年轻创作者走进工坊，再把她遇到的每个人都画进服务蓝图。','In Wuxi I learned to notice detail through drawing, 3D and motion. In Milan I turned the camera towards people, following a young maker into a workshop and mapping everyone she might meet.','A Wuxi ho imparato a osservare i dettagli attraverso disegno, 3D e animazione. A Milano ho rivolto lo sguardo alle persone, seguendo il percorso di una giovane creativa in bottega e mappando gli incontri.')
 const now=t('2023 年在蔚来，我开始测试 AI 能不能稳定复现品牌视觉。现在在北京，我把同样的实验方法用在更复杂的任务上，亲手搭原型、写评审规则，再拿真实页面检查 AI 究竟学会了什么。','At NIO in 2023 I tested whether AI could reproduce a brand’s visual language consistently. Today in Beijing I build prototypes, write review rules and use real screens to test what a model has learned.','Nel 2023 in NIO ho verificato se l’IA potesse riprodurre con costanza il linguaggio di un marchio. Oggi a Pechino costruisco prototipi, scrivo regole di revisione e metto alla prova i modelli su schermate reali.')
 return '<section class="case"><h1>ZHOU YIYI</h1><p class="lead">'+lead+'</p><div class="bio">'+plate('show',t)+'<div><p>'+story+'</p><p>'+now+'</p></div></div>'+rows(profile)+'</section>'
}
function detail(p,history){
 const next=projects[(projects.indexOf(p)+1)%projects.length]
 const tabs=journal[p.id]?'<nav class="tabs"><a aria-current="'+!history+'" href="#/'+p.id+'">'+t('项目','Case study','Progetto')+'</a><a aria-current="'+history+'" href="#/'+p.id+'/journal">'+log()+'</a></nav>':''
 const chapters=p.chapters.map(([heading,body,img],i)=>{
  const images=img?[img].flat():[]
  return '<article><h2>'+t(...heading)+'</h2><p>'+t(...body)+'</p></article>'+
   ((p.id==='hyperflow'?i===3:i===0)?demo(p.id,t):'')+
   '<div class="plates '+p.id+'">'+images.map(key=>plate(key,t)).join('')+'</div>'
 }).join('')
 return '<section class="case"><small>'+p.place.replace('\u00b7','/')+' &nbsp; / &nbsp; '+p.year+'</small><h1>'+p.name+'</h1><p class="lead">'+t(...p.intro)+'</p>'+tabs+
 (history?rows(journal[p.id]):'<div class="role">'+t(...p.role)+'</div><div class="cover art-'+p.cover+'">'+(p.group?plate(p.cover,t):media(p.cover,p.name))+'</div>'+chapters)+
 '<div class="end">'+(journal[p.id]&&!history?'<a href="#/'+p.id+'/journal">'+log()+'</a>':'')+'<a href="#/'+next.id+'">'+t('下一项目','Next project','Progetto successivo')+' / '+next.name+'</a></div></section>'
}
function render(reset=true){
 disposeRing?.()
 cancelAnimationFrame(frame)
 const [,id,sub]=location.hash.split('/')
 const p=projects.find(item=>item.id===id)
 document.documentElement.lang=codes[lang]
 document.title='ZHOU YIYI — '+(p?.name||(id==='about'?about():work()))
 get('header').innerHTML='<a class="mark" href="#/" aria-label="ZHOU YIYI">✳</a><nav><a href="#/work">'+work()+'</a><a href="#/about">'+about()+'</a></nav><nav>'+['中文','EN','IT'].map((label,i)=>'<button data-lang="'+i+'" aria-pressed="'+(i===lang)+'">'+label+'</button>').join('')+'</nav>'
 get('main').innerHTML=p?detail(p,sub==='journal'&&journal[id]):id==='about'?bio():home()
 get('footer').innerHTML='<a href="#/">© ZHOU YIYI</a><a href="https://github.com/yiyizhou414-11/portfolio_YIYI">GitHub</a>'
 document.querySelectorAll('canvas').forEach(el=>artwork(el))
 disposeRing=mountRing(projects)
 hydrateImages()
 bindDemo(t)
 const covers=document.querySelectorAll('.cover canvas, .tile canvas')
 if(covers.length&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  function animate(ms){
   for(const cover of document.querySelectorAll('.cover canvas, .tile canvas')){
    const rect=cover.getBoundingClientRect()
    if(rect.top<innerHeight && rect.bottom>0)artwork(cover,ms*.00026)
   }
   frame=requestAnimationFrame(animate)
  }
  frame=requestAnimationFrame(animate)
 }
 if(reset)scrollTo(0,id==='work'?get('#work').offsetTop:0)
}
const dialog=get('dialog')
bindImages(dialog,t)
document.addEventListener('click',event=>{
 const el=event.target.closest('button,a')
 if(!el)return
 const {lang:language,group}=el.dataset
 if(language!==undefined){
  lang=Number(language)
  localStorage.setItem('lang',codes[lang])
  render(false)
 }
 if(group!==undefined){
  filter=Number(group)
  document.querySelectorAll('[data-group]').forEach(b=>b.setAttribute('aria-pressed',b===el))
  get('#gallery').innerHTML=gallery()
  hydrateImages()
  document.querySelectorAll('#gallery canvas').forEach(el=>artwork(el))
 }
 if(!event.defaultPrevented&&el.hash&&el.hash===location.hash)render()
})
window.addEventListener('hashchange',()=>{dialog.close();render()})
render()
