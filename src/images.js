const captions={
 "review-feedback":["视觉评审样例 / 选择「没用」后，原因必填，截图选填。","Visual review sample / A negative rating requires a reason. A screenshot is optional.","Esempio di revisione visiva / Un giudizio negativo richiede un motivo. Lo screenshot è facoltativo."],
 "review-match":["案例推荐卡片 / 上方是当前稿的问题，下方是可以借用的做法。","Recommendation card / The current problem appears above the approach worth borrowing.","Scheda di riferimento / Prima il problema riscontrato, poi la soluzione da cui prendere spunto."],
 "review-modes":["视觉报告样例 / 三个维度分别追问重点、判断依据与辨识度。","Visual report sample / Three checks cover focus, evidence and legibility.","Esempio di rapporto visivo / Tre verifiche su priorità, evidenze e leggibilità."],
 "review-gray":["视觉报告局部 / 原色与灰度并排核对，右侧保留判断和验收方法。","Report detail / Compare the original and grayscale views against the reasoning and test on the right.","Dettaglio del rapporto / Confronto tra colori e scala di grigi con motivazione e verifica a destra."],
 "analysis-filter":["我的分析 / 1200 px，筛选区运行截图。","My analysis / Running Vue filter panel at 1200 px.","Le mie analisi / Filtri della pagina Vue in esecuzione a 1200 px."],
 "analysis-tasks":["我的分析 / 1536 px，本地 Vue 预览使用样例数据。","My analysis / Local Vue preview at 1536 px with sample data.","Le mie analisi / Anteprima Vue locale a 1536 px con dati di esempio."],
 "analysis-small":["我的分析 / 900 px，第二列筛选字段超出视口。","My analysis / At 900 px the second column extends beyond the viewport.","Le mie analisi / A 900 px la seconda colonna supera la larghezza visibile."],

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
