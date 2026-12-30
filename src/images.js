const captions={
 mind:['画板定位与逐条反馈，脱敏重绘示意','Frame annotations and feedback, anonymized reconstruction','Annotazioni e feedback, ricostruzione anonimizzata'],
 flow:['分析列表与任务状态，脱敏重绘示意，数据为虚构示例','Analysis and task states, anonymized reconstruction with fictional data','Analisi e stati delle attività, ricostruzione anonimizzata con dati fittizi'],
 makers:['Double Signature 项目主视觉','Double Signature campaign','Identità di Double Signature'],
 ceramic:['作品与共同签名','The object and its signatures','L’oggetto e le firme'],
 craft:['工坊系列海报','Workshop poster','Manifesto della bottega'],
 story:['Ambra 的工坊之旅','Ambra’s journey through the workshop','Il percorso di Ambra in bottega'],
 service:['从结对到展览的服务蓝图','Service blueprint from pairing to exhibition','Blueprint del servizio, dalla coppia alla mostra'],
 show:['展览现场与桌面模型','Exhibition and tabletop model','Mostra e modello da tavolo'],
 nio:['商业采购系统','Procurement system','Sistema di acquisti'],
 ux:['采购申请流程对比','Purchase request flow comparison','Confronto dei flussi di richiesta'],
 nav:['从步骤条到分区导航','From steps to section navigation','Dai passaggi alle sezioni'],
 red:['从笔记进入本地生活','From posts to local places','Dai post ai luoghi'],
 mobile:['餐厅详情与到店信息','Restaurant and visitor information','Scheda del ristorante e indicazioni'],
 perif:['Perif Hub 的空间构想','The idea behind Perif Hub','Il concept di Perif Hub'],
 plan:['从平面图理解活动分区','Activity zones in plan','Pianta delle attività'],
 space:['空间标识和场景效果图','Wayfinding and spatial renders','Segnaletica e viste dello spazio']
}
const base='https://yiyizhou414-11.github.io/portfolio_YIYI/assets/'
const raw='https://raw.githubusercontent.com/yiyizhou414-11/portfolio_YIYI/main/assets/'
const ready=new Map()
let previews
const sources=key=>['assets/'+key+'.webp?v=4',raw+key+'.webp']

export function photo(key,label){
 return '<img draggable="false" data-photo="'+key+'" alt="'+label+'">'
}

// Share one request per asset across the ring, grid, project page and viewer.
// A slow original can replace a decoded preview, never the other way round.
function loadPhoto(key){
 if(ready.has(key))return ready.get(key)
 const record={url:null,targets:new Set(),rank:0}
 ready.set(key,record)
 function deliver(url,rank){
  if(rank<=record.rank)return
  record.rank=rank
  record.url=url
  for(const img of record.targets){
   if(img.isConnected)img.src=url
  }
  if(rank===3)record.targets.clear()
 }
 async function decode(url,rank){
  const photo=new Image()
  photo.src=url
  await photo.decode()
  deliver(url,rank)
 }
 async function preview(){
  if(record.rank)return
  try{
   previews??=import('./previews.js?v=4')
   const src=(await previews).default[key]
   if(src)await decode(src,1)
  }catch{previews=null}
 }
 const [primary,secondary]=sources(key)
 let backup
 function alternate(){
  if(record.rank>=2)return
  backup??=decode(secondary,2).catch(preview)
 }
 const timer=setTimeout(preview,2000)
 const timeout=setTimeout(alternate,6000)
 decode(primary,3).catch(()=>{alternate();preview()}).finally(()=>{
  clearTimeout(timer)
  clearTimeout(timeout)
 })
 return record
}
function attach(img,key){
 const record=loadPhoto(key)
 if(record.url)img.src=record.url
 if(record.rank<3)record.targets.add(img)
}
export function hydrateImages(){
 for(const record of ready.values()){
  for(const img of record.targets)if(!img.isConnected)record.targets.delete(img)
 }
 for(const img of document.querySelectorAll('img[data-photo]:not([src])')){
  attach(img,img.dataset.photo)
 }
}
export function plate(key,t){
 const label=t(...captions[key])
 return '<figure class="plate '+key+'"><button data-image="'+key+'">'+photo(key,label)+'</button><figcaption>'+label+'</figcaption></figure>'
}
export function bindImages(dialog,t){
 const img=dialog.querySelector('img')
 const copy=dialog.querySelector('#copy')
 const original=dialog.querySelector('#original')
 const close=()=>dialog.close()
 dialog.querySelector('#close').onclick=close
 img.onclick=()=>img.classList.toggle('zoom')
 dialog.addEventListener('close',()=>{
  for(const record of ready.values())record.targets.delete(img)
  img.removeAttribute('src')
 })
 document.addEventListener('click',e=>{
  const button=e.target.closest('[data-image]')
  if(!button)return
  const key=button.dataset.image
  img.classList.remove('zoom')
  img.alt=t(...captions[key])
  attach(img,key)
  original.href=base+key+'.webp?v=4'
  original.textContent=t('查看原图','Open image','Apri immagine')
  copy.textContent=t('复制图片链接','Copy link','Copia link')
  copy.onclick=async()=>{
   try{
    await navigator.clipboard.writeText(original.href)
    copy.textContent=t('已复制','Copied','Copiato')
   }catch{window.prompt(t('复制链接','Copy link','Copia link'),original.href)}
  }
  dialog.showModal()
  dialog.scrollTo(0,0)
 })
}
