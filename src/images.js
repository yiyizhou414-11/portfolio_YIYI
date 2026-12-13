const captions={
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
export function plate(key,t){
 const label=t(...captions[key])
 return '<figure class="plate '+key+'"><button data-image="'+key+'"><img src="assets/'+key+'.webp?v=3" alt="'+label+'"></button><figcaption>'+label+'</figcaption></figure>'
}
export function bindImages(dialog,t){
 const img=dialog.querySelector('img')
 const copy=dialog.querySelector('#copy')
 const original=dialog.querySelector('#original')
 const close=()=>dialog.close()
 dialog.querySelector('#close').onclick=close
 img.onclick=()=>img.classList.toggle('zoom')
 document.addEventListener('error',e=>{
  const target=e.target
  if(!(target instanceof HTMLImageElement))return
  const file=new URL(target.src).pathname.split('/').pop()
  if(!/^[a-z]+\.webp$/.test(file))return
  if(!target.src.startsWith('https://raw.githubusercontent.com/')){
   target.src='https://raw.githubusercontent.com/yiyizhou414-11/portfolio_YIYI/main/assets/'+file
  }
 },true)
 document.addEventListener('click',e=>{
  const button=e.target.closest('[data-image]')
  if(!button)return
  const key=button.dataset.image
  img.classList.remove('zoom')
  img.alt=t(...captions[key])
  img.src=button.querySelector('img').src
  original.href=base+key+'.webp?v=3'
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
