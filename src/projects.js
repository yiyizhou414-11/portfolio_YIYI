// Each translation has the same order: Chinese, English, Italian.
export const projects = [
{
 id:'hypermind',name:'HyperMind',year:'2026',group:0,place:'JD Retail · Beijing',cover:'mind',
 intro:['超脑设计评审，让每条建议都能回到原稿。','Design critique that points back to the work.','Una critica di design che torna al progetto.'],
 role:['产品定义、评审方法、原型与验证','Product definition, critique methods, prototyping and validation','Definizione del prodotto, metodo di revisione, prototipi e verifica'],
 chapters:[
 [['一句「优化体验」之后呢？','What follows “improve the experience”?','Cosa viene dopo «migliorare l’esperienza»?'],
 ['面对密集的企业页面，设计师最难用的是一句没有位置的建议。我把评审拆到画板和模块，要求每个问题说清现状、影响、改法和验收条件。截图看不到的交互，留给下一次验证。','On a dense enterprise screen, a comment without a location is hard to act on. I anchored each finding to a frame and module, then asked for the observed issue, its impact, an edit and a way to check it. Hidden interactions stay open for testing.','Su una schermata complessa è difficile usare un commento senza riferimenti. Ho collegato ogni rilievo a una tavola e a un modulo, con problema, impatto, modifica e criterio di verifica. Le interazioni invisibili restano da testare.']],
 [['同一张稿，三种问题','One design, three questions','Un progetto, tre domande'],
 ['我将业务流程与交互放进综合评审，用跨页检查比对同一组件的不同状态，再用规范检查核对字号、间距与颜色。团队可以在后台更新规则，设计师从画布选稿就能发起评审。','I separated the review of task flows from cross-screen consistency and design-system checks. A team can maintain rules centrally while designers start a review from a canvas selection.','Ho separato la revisione dei flussi dai controlli di coerenza tra schermate e da quelli del design system. Il team aggiorna le regole in un unico spazio e i designer avviano la revisione dalla selezione sulla tela.']],
 [['先发现问题，再找案例','Diagnose before searching','Prima la diagnosi, poi gli esempi'],
 ['当评审和案例检索合并后，建议质量出现回落。我把检索放到问题确认之后，并让每条推荐说明适用条件。报告与工作流共用同一份结构化结果，方便核对建议在传递中有没有丢失。','Quality slipped when critique and example retrieval ran together. I moved retrieval after diagnosis and asked each example to explain when it applies. A common record lets us compare what reaches the report and the workflow.','La qualità è scesa unendo analisi e ricerca dei casi. Ho spostato la ricerca dopo la diagnosi e richiesto condizioni di applicabilità per ogni esempio. Un dato condiviso consente di confrontare rapporto e flusso di lavoro.']]
 ]},
{
 id:'hyperflow',name:'HyperFlow',year:'2026',group:0,place:'JD Retail · Beijing',cover:'flow',
 intro:['B 端 AI 托管，从截图推到可复用的企业组件。','From a screenshot to reusable enterprise components.','Da una schermata a componenti aziendali riutilizzabili.'],
 role:['生成流程、设计系统、验收实验','Generation workflow, design systems and evaluation','Flusso generativo, design system e valutazione'],
 chapters:[
 [['截图里藏着哪些规则？','What can a screenshot tell us?','Quali regole rivela una schermata?'],
 ['一行筛选项看起来只是几个输入框。真正决定它能否复用的，是字段标题怎么对齐、何时换行、按钮组随容器如何移动。我的目标是让模型识别这些关系，选择企业组件，再生成可交付的 Vue 页面。','A row of filters looks like a handful of inputs. Reuse depends on label alignment, wrapping and how actions move with their container. My aim is to infer these relationships, choose enterprise components and generate a usable Vue page.','Una riga di filtri sembra un insieme di campi. Il riuso dipende da allineamento, ritorno a capo e posizione dei comandi. Il mio obiettivo è riconoscere queste relazioni, scegliere i componenti aziendali e generare una pagina Vue utilizzabile.']],
 [['把列表页当成压力测试','A list view as a stress test','Una lista come prova di tenuta'],
 ['在供应商管理设计实验里，我用高级筛选组件替代零散拼装。最长的标签决定标题列宽，文字右对齐，查询动作放在组尾。缩窄容器后再次检查重叠、换行和主次操作。','In a supplier management experiment I replaced isolated inputs with an advanced filter component. The longest label set the column width, labels aligned right and search came last. I checked collisions, wrapping and hierarchy at narrower widths.','In una prova di gestione fornitori ho sostituito i campi isolati con un filtro avanzato. L’etichetta più lunga definiva la colonna, i testi erano allineati a destra e la ricerca chiudeva il gruppo. Ho verificato ingombri e gerarchie a larghezze ridotte.']],
 [['记录失败的位置','Locate the failure','Localizzare il problema'],
 ['复核后，筛选区和按钮组基本达到预期，弹窗内容仍有上下留白和左侧越界。我把生成指令、组件插槽和渲染结果分开核对。设计稿验证和 Vue 运行验收各自记录，后者仍待实测。','Filters and actions largely met the criteria, but dialog content still overflowed on the left and had excess vertical space. I separated generation instructions, component slots and rendering in the investigation. The running Vue output still needs independent validation.','Filtri e azioni hanno quasi raggiunto gli obiettivi. Nelle finestre di dialogo restavano spazio verticale in eccesso e contenuti fuori margine. Ho distinto istruzioni, slot e rendering. La pagina Vue in esecuzione richiede ancora una verifica dedicata.']]
 ]},
{
 id:'gps',name:'NIO GPS+',year:'2023',group:1,place:'NIO · Shanghai',cover:'nio',
 intro:['采购申请从四步表单变成可回看的工作面。','A purchase request on one navigable surface.','Una richiesta di acquisto su un’unica pagina navigabile.'],
 role:['企业 UX 设计实习 · 采购系统','Enterprise UX internship · Procurement','Tirocinio UX · Acquisti aziendali'],
 chapters:[
 [['让填表人可以回头看','Designing for revision','Progettare per le correzioni'],
 ['创建采购申请时，基本信息、类型、明细和附件彼此关联。逐步填写让回查前面的选择很费力。我把步骤条改为页内分区导航，让申请人可以跳回任一区块核对信息，再继续编辑。','Basic information, purchase type, line items and attachments depend on each other. A wizard made earlier decisions expensive to revisit. I replaced the stepper with section navigation so applicants could check a choice and keep editing.','Dati generali, tipo di acquisto, voci e allegati sono collegati. Una procedura a passi rendeva difficile rivedere le scelte. Ho sostituito i passi con una navigazione per sezioni per controllare i dati durante la modifica.'],'ux'],
 [['跨业务域的共同语言','Patterns across domains','Un linguaggio comune'],
 ['我也参与了合作伙伴、合同和寻源模块。团队三名设计师用一个半月产出 360 多个页面，沉淀 15 个以上业务组件。对我而言，最有价值的工作是识别哪些字段与操作可以跨流程复用。','I also worked on partners, contracts and sourcing. In six weeks our three-person design team produced over 360 screens and at least 15 reusable components. My focus was identifying which fields and actions could travel across flows.','Ho lavorato anche su partner, contratti e ricerca di fornitori. In sei settimane il team di tre designer ha prodotto oltre 360 schermate e almeno 15 componenti. Mi sono concentrata sui campi e sulle azioni riutilizzabili.']]
 ]},
{
 id:'local',name:'RED Local',year:'2023',group:1,place:'Shanghai',cover:'red',
 intro:['小红书本地生活，从收藏一家店到决定去哪里。','From saving a café to deciding where to go.','Dal salvataggio di un bar alla scelta della meta.'],
 role:['独立改版概念 · 移动端体验','Independent redesign concept · Mobile UX','Concept indipendente · UX mobile'],
 chapters:[
 [['一次发现，两种意图','Two kinds of discovery','Due modi di scoprire'],
 ['有人在内容流里偶然遇到一家店，有人打开应用就想找附近的餐厅。我把藏在三级菜单里的本地入口提到主导航，保留笔记带来的偶遇，也为带着目的来的人提供更短的路径。','Some readers stumble on a café in a post. Others arrive hungry and want something nearby. I moved Local from a third-level menu into primary navigation, keeping editorial discovery alongside deliberate search.','C’è chi scopre un bar in un post e chi cerca subito un ristorante vicino. Ho portato la sezione locale dal terzo livello alla navigazione principale, mantenendo la scoperta casuale accanto alla ricerca mirata.']],
 [['收藏和出发之间','Between saving and going','Tra salvare e partire'],
 ['人气、收藏和环境榜单分别响应不同的选店理由。进入详情后，营业状态、距离、人均消费和导航集中出现，让读者在出发前完成最后一次判断。','Popularity, saves and atmosphere offer distinct reasons to choose. The place page brings hours, distance, average spend and directions together for the final decision.','Popolarità, salvataggi e atmosfera suggeriscono criteri diversi. Orari, distanza, spesa media e indicazioni si trovano insieme nella scheda del locale.'],'mobile']
 ]},
{
 id:'double',name:'Double Signature',year:'2022–23',group:2,place:'Dergano · Milano',cover:'ds',
 intro:['让米兰的年轻创作者和老手艺人在同一件作品上署名。','Two generations of makers sign one object.','Due generazioni di artigiani firmano un solo oggetto.'],
 role:['米兰理工大学 · 三人合作服务设计','Politecnico di Milano · Service design, team of three','Politecnico di Milano · Service design in tre'],
 chapters:[
 [['打开街区里的工作坊','Opening the workshop','Aprire la bottega'],
 ['Dergano 的手艺人拥有工具和经验，却常在街面看不到的工作室里独自工作。我们为 30 岁以下的年轻创作者设计流动合作计划，让他们带着一个具体的创作意图进入工作坊。','Dergano makers had tools and expertise but often worked out of sight. We designed a mobility programme that brought creators under thirty into local workshops with a specific idea to explore.','A Dergano gli artigiani disponevano di strumenti e competenze ma lavoravano spesso lontano dalla strada. Abbiamo ideato un programma di mobilità per portare giovani creativi sotto i trent’anni nelle botteghe con una proposta concreta.'],'service'],
 [['共同署名是一条服务规则','Credit as a service rule','La firma come regola del servizio'],
 ['我们跟随年轻艺术家 Ambra 的故事，把报名、结对、共享设备、制作和展览画进服务蓝图。双重署名让双方的贡献在展示时都能被看见。桌面模型帮助我们向观众解释合作关系。','We followed Ambra, a young artist, from application and pairing to shared tools, fabrication and exhibition. Two signatures made both contributions visible. A tabletop model helped visitors trace the partnership.','Con la storia di Ambra abbiamo tracciato candidatura, abbinamento, uso degli strumenti, produzione e mostra. Due firme rendono visibili entrambi i contributi. Un modello da tavolo racconta la collaborazione ai visitatori.'],'show']
 ]},
{
 id:'perif',name:'Perif Hub',year:'2022',group:2,place:'San Siro · Milano',cover:'sound',
 intro:['一间闲置超市，一条从说唱课堂到舞台的路径。','From an empty supermarket to a neighbourhood stage.','Da un supermercato vuoto a un palco di quartiere.'],
 role:['社区调研、服务蓝图、视频与测试','Community research, blueprint, film and testing','Ricerca sul territorio, blueprint, video e test'],
 chapters:[
 [['先听社区怎么说','Listening in San Siro','Ascoltare San Siro'],
 ['在米兰理工 Off Campus 项目中，我参与社区观察和焦点小组。我们从当地说唱文化出发，设想一间能容纳课堂、共享录音室和表演舞台的社区空间。','Through the Politecnico Off Campus project I joined field observation and focus groups. Local rap culture inspired a space linking classes, a shared studio and a stage.','Nel progetto Off Campus del Politecnico ho partecipato a osservazioni e focus group. Dalla cultura rap locale è nato uno spazio con corsi, studio condiviso e palco.']],
 [['把房间连成一次体验','Connecting the rooms','Collegare gli spazi'],
 ['我用人物画像和故事板追踪第一次来访的人，再把学习、录音和演出的衔接画进旅程图。视频原型把抽象的服务步骤变成可供参与者讨论和测试的场景。','I mapped a first visit through personas and storyboards, then connected learning, recording and performing in a journey map. A film prototype gave participants concrete scenes to discuss and test.','Con personas e storyboard ho seguito la prima visita, collegando studio, registrazione ed esibizione nella mappa del percorso. Il video ha reso le scene del servizio discutibili e verificabili.']]
 ]},
{
 id:'studio',name:'Studio Notes',year:'2022–23',group:3,place:'Milano · Shanghai',cover:'film',
 intro:['从手工绘制到生成图像，企业视觉怎样保持一致？','How do generated images fit a visual identity?','Come integrare immagini generate in un’identità visiva?'],
 role:['视觉设计、动效与生成实验','Visual design, motion and generative studies','Design visivo, motion e sperimentazione generativa'],
 chapters:[
 [['同一主题的不同尺度','One campaign, several scales','Una campagna, diverse scale'],
 ['为数字化调研制作运营物料时，我在横幅和长图之间重新分配标题、插画与行动信息。画幅改变后，优先保留一眼能读出的调查主题。','For a digital capability survey I rearranged headlines, illustrations and calls to action between banners and vertical posters. Each format needed to communicate the subject at a glance.','Per un sondaggio sulle competenze digitali ho ricomposto titoli, illustrazioni e inviti tra banner e manifesti verticali, mantenendo leggibile il tema.'],'poster'],
 [['一张好图能否再做一次？','Can the image be repeated?','Si può ripetere il risultato?'],
 ['我测试了参考图、种子和描述词对三维头图的影响。材质细节容易出现，精确配色和统一风格较难复现。我把这两个维度单列为业务使用前的检查项。','I tested reference images, seeds and prompts for 3D banners. Material detail came easily, but precise colour and consistent style proved elusive. I made both explicit checks before production.','Ho provato immagini guida, seed e descrizioni per banner 3D. I dettagli dei materiali riuscivano bene, mentre colore preciso e coerenza erano difficili da replicare. Li ho inclusi tra i controlli prima della produzione.'],'ai']
 ]},
{
 id:'qingtian',name:'Qingtian',year:'2022',group:3,place:'Tsinghua × Roblox',cover:'game',
 intro:['在未来世界里重新发现青田的稻鱼共生。','Rediscovering rice–fish farming through play.','Riscoprire la risipiscicoltura attraverso il gioco.'],
 role:['世界观、交互流程与游戏界面','Worldbuilding, interaction flows and game UI','Ambientazione, flussi e interfaccia di gioco'],
 chapters:[
 [['从地方知识到游戏世界','A landscape as a game world','Il paesaggio come mondo di gioco'],
 ['浙江青田的稻田里，鱼与水稻共享同一片水域。我们从这个关系出发，在 Roblox 里用未来视角讲述传统农业。我负责背景设定、交互流程和界面，项目入选训练营优秀作品。','In Qingtian, fish and rice share the same water. We used this relationship to imagine a future world on Roblox. I designed the setting, interaction flow and interface. The project was recognised by the programme.','A Qingtian pesci e riso condividono la stessa acqua. Abbiamo immaginato un mondo futuro su Roblox. Ho curato ambientazione, flusso e interfaccia. Il progetto è stato premiato dal programma.']]
 ]}
]
