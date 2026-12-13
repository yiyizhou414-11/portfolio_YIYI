// Interactive reconstructions with fictional data, isolated from production tools.
export function demo(id,t){
 if(!['hypermind','hyperflow'].includes(id))return ''
 const review=id==='hypermind'
 const labels=review?
 [t('原始页面','Original','Originale'),t('查看评审','Inspect','Analisi'),t('应用建议','Apply edit','Applica')]:
 [t('截图结构','Layout','Struttura'),t('组件映射','Components','Componenti'),t('窄屏验证','Narrow view','Vista stretta')]
 const notes=review?[
 t('两条记录已选中。此时点「确认」，会发生什么？','Two records are selected. What will “Confirm” actually do?','Due elementi selezionati. Che cosa farà «Conferma»?'),
 t('操作区 · 文案。按钮没有交代操作对象和范围，用户只能靠记忆判断。把动作和数量写回按钮。','Actions · Copy. The button hides the scope. Include the action and the selection count in the label.','Azioni · Testo. Il pulsante nasconde la portata. Indicare azione e numero di elementi.'),
 t('验收时改变选中数量，检查按钮上的数字是否同步。','Change the selection count to check whether the label follows.','Cambia il numero di righe selezionate e controlla il pulsante.')]:
 [t('选择列表页的筛选区，观察标签、输入框与操作的关系。','Read the relationship between labels, inputs and actions.','Osserva la relazione fra etichette, campi e azioni.'),
 t('把字段归到同一个高级筛选组，标题共用宽度，查询排在最后。','Group the fields, share a label width and place search last.','Raggruppa i campi, uniforma le etichette e metti la ricerca alla fine.'),
 t('收窄后字段自动换行，操作组仍在末尾。','Fields wrap while actions stay at the end.','I campi vanno a capo e i comandi restano in fondo.') ]
 const sample=review?
 '<div class="records">'+['Studio Alba','Orto Milano','Casa Blu'].map((name,i)=>'<label><input type="checkbox" '+(i<2?'checked':'')+'>'+name+'</label>').join('')+'</div><div class="action"><span></span></div>':
 '<div class="fields">'+[t('供应商','Supplier','Fornitore'),t('合作状态','Status','Stato'),t('所在城市','City','Città')].map((label,i)=>'<div><b>'+label+'</b><span>'+['Studio Alba',t('已合作','Active','Attivo'),'Milano'][i]+'</span></div>').join('')+'<strong>'+t('查询','Search','Cerca')+'</strong></div>'
 return '<section class="demo" data-id="'+id+'"><small>'+t('交互示意 · 模拟数据','Interactive study · Sample data','Studio interattivo · Dati simulati')+'</small><h2>'+(review?t('一个按钮的评审过程','Reviewing one button','Revisione di un pulsante'):t('一个筛选区的三种状态','One filter, three states','Un filtro, tre stati'))+'</h2><nav>'+labels.map((label,i)=>'<button data-step="'+i+'">'+label+'</button>').join('')+'</nav><div class="stage"><div class="mock">'+sample+'</div></div>'+notes.map(n=>'<p>'+n+'</p>').join('')+'</section>'
}
export function bindDemo(t){
 const demo=document.querySelector('.demo')
 if(!demo)return
 const update=step=>{
  demo.dataset.step=step
  demo.querySelectorAll('nav button').forEach((btn,i)=>btn.setAttribute('aria-pressed',i===step))
  demo.querySelectorAll('p').forEach((p,i)=>p.hidden=i!==step)
  const label=demo.querySelector('.action span')
  if(label){
   const n=demo.querySelectorAll('input:checked').length
   label.textContent=step===2?t('归档所选','Archive selected','Archivia selezione')+' ('+n+')':t('确认','Confirm','Conferma')
  }
 }
 demo.querySelectorAll('nav button').forEach((btn,i)=>btn.onclick=()=>update(i))
 demo.onchange=()=>update(Number(demo.dataset.step))
 update(0)
}
