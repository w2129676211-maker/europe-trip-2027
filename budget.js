'use strict'
const REF={CNY:1,EUR:7.1355,MYR:1.603627,QAR:1.836005,USD:6.683057}
const CURRENCIES={EUR:'欧元',CNY:'人民币',MYR:'马来西亚林吉特',QAR:'卡塔尔里亚尔',USD:'美元'}
const GROUPS={air:['机票','plane','#f85c39'],rail:['城际交通','train-front','#3878b6'],metro:['市内交通','bus-front','#4ca4bf'],gift:['纪念品','gift','#d9658b'],stay:['住宿','bed-double','#219489'],food:['餐饮','utensils','#dda927'],sight:['景点门票','ticket','#9368b3'],other:['其他','wallet','#73767f']}
function newBudget(){
 return {giftLimit:1500,people:[{id:'p1',name:'旅行者 1',cap:null,currency:'CNY'}],rates:{...REF},expenses:[
 ['kulcdg','KUL – CDG · 吉隆坡飞巴黎',19,2194,'CNY','MYR','air','含多哈转机，按整段票价计一次。'],
 ['ouigo','巴黎北站 – 布鲁塞尔南站',23,15,'EUR','EUR','rail','OUIGO Train Classique · 每人 15 欧元。按运营方线路标为 Bruxelles-Midi，具体到站请核对车票。'],
 ['crlpsa','CRL – PSA · 沙勒罗瓦飞比萨',24,375,'CNY','EUR','air','瑞安航空 FR3745'],
 ['paris','巴黎宜必思 · 三晚',20,150,'CNY','EUR','stay','1 月 20 日入住，1 月 23 日退房。三晚合计每人 150 元。'],
 ['linxmn','LIN – XMN · 米兰飞厦门',32,2509,'CNY','EUR','air','含阿姆斯特丹转机，按联程票价计一次。']
 ].map(([id,title,day,amount,currency,local,category,note])=>({id,title,day,amount,currency,local,category,note,scope:'each',paid:true})).concat(simulatedExpenses())}
}
// Day numbers follow the itinerary. Each estimate becomes an independent, editable ledger entry.
function simulatedExpenses(){
 // Preserve non-gift record IDs from the previous shared ledger.
 const rows=[],retired=[13,21,31,43,52,57]
 let next=0
 function add(day,key,title,amount,note='',currency='EUR',local=currency){
  const bucket=['metro','gift'].includes(key)?key:undefined
  const category=key==='metro'?'rail':key==='gift'?'other':key
  if(retired.includes(next))next++
  rows.push({id:'sim'+day+'x'+next++,day,title,amount,category,bucket,note,currency,local,scope:'each',paid:false,simulated:true})
 }
 add(19,'metro','吉隆坡市区 → KUL 机场大巴',18,'从市区乘机场巴士，出发点不同可改金额。','MYR')
 add(19,'food','吉隆坡 · 机场简餐',25,'出发前吃一餐，航班供餐不另计。','MYR')
 add(19,'food','多哈 · 转机饮料和点心',28,'机场买水和小吃。','QAR')
 add(19,'other','境外旅行保险',130,'覆盖全程，已有保险可删除。','CNY')
 add(19,'other','欧洲上网流量包',95,'约两周，每人一张 eSIM 或实体卡。','CNY','EUR')
 add(20,'metro','戴高乐机场 → 巴黎市区',14.9,'RER B 转地铁前往酒店。')
 add(20,'metro','巴黎 · 交通卡工本费',2,'用手机直接买票可删除。')
 add(20,'metro','巴黎 · 蒙马特往返',5.2,'地铁 2 次 × €2.60。')
 add(20,'stay','巴黎 · 住宿城市税预留',16.5,'按每晚 €5.50 × 3 晚预留，若宜必思房费已含税可删。')
 add(20,'sight','圣心大教堂 · 参观教堂',0,'不登穹顶。')
 add(21,'metro','巴黎 · 卢浮宫和西岱岛',5.2,'地铁 2 次 × €2.60，中间沿塞纳河步行。')
 add(21,'sight','卢浮宫 · 常设展',32,'按非欧洲经济区普通票预留，有减免资格可改价。')
 add(21,'sight','巴黎圣母院 · 教堂内部',0,'不含钟楼。')
 add(22,'metro','巴黎 · 凯旋门与铁塔',7.8,'地铁 3 次 × €2.60。')
 add(22,'sight','凯旋门 · 外观',0,'不登顶，沿香榭丽舍大街步行。')
 add(22,'sight','埃菲尔铁塔 · 楼梯至二层',7.4,'按 12–24 岁青年票预留，若不适用可改为成人票。')
 add(23,'metro','巴黎 · 酒店 → 巴黎北站',2.6,'乘地铁前往车站。')
 add(23,'metro','布鲁塞尔 · 车站与市中心',5.4,'地铁或电车 2 次，含次日前往机场巴士站。')
 add(23,'stay','布鲁塞尔 · 一晚',39,'1 月 23 日入住，次日退房。市区青旅床位，含税预留。')
 add(23,'sight','大广场与撒尿小童 · 步行',0,'老城步行参观。')
 add(24,'rail','布鲁塞尔南站 → 沙勒罗瓦机场',19,'Flibco 机场大巴单程，提前订。')
 add(24,'air','FR3745 · 额外行李',26,'预留一件登机箱费用，若票价已含或仅带小背包可删除。')
 add(24,'metro','比萨机场 → 比萨中央站',6.5,'PisaMover 单程。')
 add(24,'stay','比萨 · 一晚',32,'1 月 24 日入住，次日退房。火车站附近合住，含税预留。')
 add(25,'sight','比萨斜塔与奇迹广场 · 外观',0,'只逛广场，不登塔。')
 add(25,'metro','比萨 · 中央站往返斜塔',4,'市内公交两次，步行可删。')
 add(25,'rail','比萨 → 佛罗伦萨 · 区间火车',10,'午饭后从 Pisa Centrale 去 Firenze SMN。')
 add(25,'stay','佛罗伦萨 · 一晚',36,'1 月 25 日入住，次日早起坐车。车站附近青旅，含税预留。')
 add(25,'sight','佛罗伦萨 · 主教堂、老桥与观景台',0,'只看教堂外观，步行到米开朗琪罗广场。')
 add(26,'rail','佛罗伦萨 → 罗马 · 早班高铁',29,'提前购二等座，Firenze SMN 至 Roma Termini。')
 add(26,'stay','罗马 · 三晚',105,'1 月 26 日至 29 日，每人每晚 €35 × 3，青旅或标间合住，含税预留。')
 add(26,'metro','罗马 · 斗兽场往返',3,'地铁或公交 2 次 × €1.50。')
 add(26,'sight','斗兽场、古罗马广场与帕拉蒂尼山',18,'普通联票，不另计古罗马广场门票。')
 add(27,'metro','罗马 · 老城往返',3,'地铁或公交 2 次 × €1.50。')
 add(27,'sight','特雷维喷泉 · 近距离参观',2,'只在广场远观可改成零元。')
 add(27,'sight','万神殿 · 入内参观',7,'按普通票预留。')
 add(27,'other','罗马 · 自助洗衣和烘干',7,'旅程中段洗一次，洗衣费用可改为平摊。')
 add(28,'metro','罗马 · 梵蒂冈往返',3,'地铁或公交 2 次 × €1.50。')
 add(28,'sight','圣彼得广场及大教堂',0,'不登穹顶。')
 add(28,'sight','梵蒂冈博物馆 · 可选',25,'含预约费预留。当天只逛圣彼得广场可删除。')
 add(29,'metro','罗马 · 市内及前往夜巴站',3,'含前往 Tiburtina 一程。')
 add(29,'other','罗马 · 退房后寄存行李',6,'若住宿处免费寄存可删。')
 add(29,'rail','罗马 → 米兰 · 夜间巴士',32,'29 日晚出发，30 日早到。车上过夜，不另订房。')
 add(30,'stay','米兰 · 两晚',80,'1 月 30 日至 2 月 1 日，每晚 €40 × 2，近地铁青旅或合住，含税预留。')
 add(30,'metro','米兰 · 巴士站及大教堂',6.6,'地铁或电车 3 次 × €2.20。')
 add(30,'sight','米兰大教堂 · 教堂与步行登顶',22,'选择楼梯登顶，长廊散步另无需购票。')
 add(31,'metro','米兰 · 城堡和公园往返',4.4,'地铁或电车 2 次 × €2.20。')
 add(31,'sight','斯福尔扎城堡庭院与森皮奥内公园',0,'不含城堡博物馆。')
 add(32,'metro','米兰 · M4 前往利纳特机场',2.2,'地铁到 LIN，预留早班机值机时间。')
 add(32,'metro','阿姆斯特丹 · 机场往返市区',12,'Schiphol 往返 Amsterdam Centraal，按两程火车计。')
 add(32,'other','阿姆斯特丹 · 行李寄存',9,'机场存放随身行李，若无需寄存可删。')
 add(32,'sight','水坝广场与绅士运河 · 步行',0,'转机时步行游览，不另安排收费游船。')
 add(33,'metro','厦门 · 机场至市区',25,'按落地后机场巴士或拼车预留，日期随实际到达时间调整。','CNY')
 add(33,'food','厦门 · 落地简餐',25,'返程落地当天。','CNY')
 // Meal prices are separate so a traveller can confirm one purchase at a time.
 const meals=[
  ['巴黎','咖啡和可颂',5,'法棍三明治',9,'蒙马特小馆套餐',17],
  ['巴黎','面包和酸奶',4,'卢浮宫附近简餐',11,'法式薄饼配饮料',14],
  ['巴黎','烘焙店早餐',5,'热三明治和水果',9,'法式家常菜',18],
  ['巴黎 → 布鲁塞尔','面包和咖啡',5,'火车便当',9,'比利时炖牛肉配薯条',18],
  ['布鲁塞尔 → 比萨','面包和咖啡',5,'薯条和三明治',9,'抵达后吃披萨',11],
  ['比萨 → 佛罗伦萨','咖啡和面包',4,'比萨老城意面',13,'佛罗伦萨牛肚包',9],
  ['佛罗伦萨 → 罗马','车站早餐',5,'切片披萨',8,'罗马培根蛋面',16],
  ['罗马','咖啡和牛角包',4,'意式三明治',8,'街区餐馆晚餐',17],
  ['罗马','早餐面包和水果',4,'梵蒂冈附近简餐',10,'意面和炸饭团',15],
  ['罗马','咖啡和甜面包',4,'披萨和沙拉',10,'夜巴前热餐',13],
  ['米兰','热咖啡和面包',5,'烤三明治',9,'米兰烩饭',18],
  ['米兰','酸奶和面包',4,'意式薄饼卷',9,'意大利小馆套餐',17],
  ['米兰 → 阿姆斯特丹','出发前早餐',5,'运河区三明治和热汤',14,'登机前简餐',12]
 ]
 meals.forEach(([city,...items],i)=>{
  ;['早餐','午餐','晚餐'].forEach((meal,j)=>add(20+i,'food',`${city} · ${meal} · ${items[2*j]}`,items[2*j+1],'包含饮用水，堂食金额含餐位费预留。'))
 })
 for(const [day,title,price] of [[20,'巴黎 · 热巧克力',5],[22,'巴黎 · 马卡龙',5],[23,'布鲁塞尔 · 现烤华夫饼',5],[24,'沙勒罗瓦 · 候机饮料',4],[25,'佛罗伦萨 · 意式冰淇淋',4],[27,'罗马 · 提拉米苏',6],[29,'罗马 · 夜巴零食和水',5],[31,'米兰 · 咖啡和甜点',5],[32,'阿姆斯特丹 · 热饮和小吃',6]])add(day,'food',title,price)
 add(19,'other','全程 · 零星杂费',12,'公厕、纸巾、洗漱用品和换汇手续费等。')
 add(19,'other','全程 · 机动金',45,'用于临时改线、误车或价格上涨。若另记实际费用，请相应调减或删除此项。')
 return rows.concat(giftDefaults())
}
const expenseGroup=e=>e.bucket||e.category
const matchesStatus=e=>budgetFilter==='all'||(budgetFilter==='paid'?e.paid:budgetFilter==='sim'?e.simulated:!e.paid)
function estimateGuide(){
 const links=[
 ['巴黎交通','https://www.iledefrance-mobilites.fr/tarifs-titres-de-transport-en-commun'],
 ['卢浮宫','https://www.louvre.fr/fr/visiter/horaires-tarifs'],
 ['埃菲尔铁塔','https://www.toureiffel.paris/fr/tarifs-offres/billet-2eme-etage-par-escalier'],
 ['沙勒罗瓦机场巴士','https://www.flibco.com/fr/shuttle/navette-bruxelles-aeroport-charleroi'],
 ['比萨机场快线','https://www.pisa-mover.com/'],
 ['罗马交通','https://atac.roma.it/en/tickets-and-passes/bit'],
 ['罗马斗兽场','https://colosseo.it/en/tickets/colosseum-roman-forum-palatine/'],
 ['万神殿','https://direzionemuseiroma.cultura.gov.it/modifica-importo-del-titolo-di-accesso-al-pantheon-basilica-di-santa-maria-ad-martyres-dal-1-luglio-2026/'],
 ['特雷维喷泉','https://www.turismoroma.it/en/node/168455'],
 ['米兰大教堂','https://www.duomomilano.it/wp-content/uploads/2026/11/ENG_Volantino-2026.pdf'],
 ['米兰交通','https://www.atm.it/it/AtmNews/AtmInforma/Pagine/M4informazionisulserviziopasseggeribis.aspx']
 ]
 return `<details class="estimate-guide"><summary>学生旅行预算怎么算？</summary>
 <p>带「模拟数据」的费用计入待支出。多人订单可按固定人数平摊，原币栏保留整单金额，个人账本按分摊额统计。点开明细可修改，取消勾选后仍为待支出，改为已支出会自动去掉标记。</p>
 <p>巴黎三晚房费合计每人 ¥150，城市税单列。已订酒店按订单登记，未订的按合住或青旅床位估算。1 月 29 日坐夜巴，不订房。</p>
 <p>早餐选面包和咖啡，午餐以简餐为主，晚餐留出当地小馆的预算。市内步行搭配公共交通。铁塔按 12–24 岁楼梯票计，其他景点未假定学生免票。标为零元的项目按免费区域或外观安排。</p>
 <p>含可选的梵蒂冈博物馆、额外行李、纪念品和 €45 机动金，不含签证费及大额购物。用到机动金时记得调减余额，避免重复计费。住宿和交通按购买或入住日记账。</p>
 <p>部分票价参考下列官网，2027 年出行日期、余票和折扣资格会影响实付价格。汇总使用未舍入的换算金额，分项四舍五入后可能相差几分钱。可点「汇率」调整。</p>
 <div>${links.map(([name,url])=>ext(url,name)).join('')}</div></details>`
}
function ledgerSelect(key,title,pairs,current){
 return `<label class="select-wrap"><select aria-label="${title}" name="${key}">${pairs.map(([k,v])=>`<option value="${k}" ${k===current?'selected':''}>${v}</option>`).join('')}</select>${ico('chevron-down',16)}</label>`
}
document.addEventListener('change',e=>{
 if(e.target.name==='ledgerDay')billDay=e.target.value
 else if(e.target.name==='ledgerGroup')billGroup=e.target.value
 else return
 refreshLedger()
})

let member='p1',budgetFilter='all',billDay='all',billGroup='all'
const members=()=>trip.budget.people
const person=(id=member)=>members().find(p=>p.id===id)
const rate=cur=>trip.budget.rates[cur]
const money=(v,c='CNY')=>({CNY:'¥',EUR:'€',MYR:'RM ',QAR:'QR ',USD:'US$'}[c]+(Math.round((v+Number.EPSILON)*100)/100).toLocaleString('zh-CN',{minimumFractionDigits:2,maximumFractionDigits:2}))
const breakdown=(v,c='EUR')=>`<strong>${money(v)}</strong><small>≈ ${money(v/rate(c),c)}</small>`
const cost=e=>e.amount*rate(e.currency)*(e.scope==='each'&&member==='all'?members().length:e.scope==='split'&&member!=='all'?1/(e.splitBy||members().length):1)
const forMember=()=>trip.budget.expenses.filter(e=>member==='all'||e.scope==='each'||e.scope==='split'||e.scope===member)
const total=values=>values.reduce((t,v)=>t+v,0)
const costSum=rows=>total(rows.map(cost))
const scopeTitle=key=>key==='each'?'每人':key==='split'?'总额平摊':person(key)?.name||'个人'
function refreshLedger(){
 const wasBelow=$('.ledger-heading').getBoundingClientRect().top<$('header').offsetHeight
 render()
 if(wasBelow)$('.ledger-heading').scrollIntoView({block:'start'})
}
function budgetPage(){
 if(member!=='all'&&!person())member=members()[0].id
 const current=person(),rows=forMember(),spent=costSum(rows.filter(x=>x.paid)),future=costSum(rows.filter(x=>!x.paid)),expected=spent+future
 const people=current?[current]:members(),limit=people.every(p=>p.cap!==null)?total(people.map(p=>p.cap*rate(p.currency))):null
 const categories=Object.entries(GROUPS).map(([id,meta])=>({id,meta,value:costSum(rows.filter(e=>expenseGroup(e)===id))})).filter(y=>y.value>0).sort((a,b)=>b.value-a.value)
 const per=limit?Math.round(100*expected/limit):0
 const sim=rows.filter(e=>e.simulated),days=[...new Set(rows.map(e=>e.day))].sort((a,b)=>a-b)
 if(!days.includes(+billDay))billDay='all'
 const visible=rows.filter(e=>matchesStatus(e)&&(billGroup==='all'||expenseGroup(e)===billGroup)&&(billDay==='all'||e.day===+billDay)).sort((a,b)=>a.day-b.day)
 const subtotal=costSum(visible)
 return `<section class="shell inner money-view">
 <div class="section-heading"><h1>旅行预算</h1><div class="money-actions">${btn('fx',ico('coins',18)+'汇率','soft')}${btn('expense',ico('plus',18)+'记一笔','primary')}</div></div>
 <div class="members">${members().map((p,i)=>btn('member:'+p.id,`<span>${i+1}</span>${html(p.name)}`,member===p.id?'current':'')).join('')}
 ${members().length>1?btn('member:all',ico('users',16)+'全员合计',member==='all'?'current':''):''}
 ${btn('newPerson',ico('user-plus',17)+'添加成员','add-person')}</div>
 <div class="summary-grid"><div class="money-hero">
 <div class="between"><span>${current?'个人预计总支出':'全员预计总支出'}</span>${btn(current?'profile:'+current.id:'groupLimits',ico('pencil',15)+(limit===null?'设置预算':'编辑预算'),'edit-limit')}</div>
 <div class="big-cost">${money(expected)} <span>≈ ${money(expected/rate('EUR'),'EUR')}</span></div>
 <div class="sim-total"><span>含模拟数据 · ${sim.length} 笔</span> ${money(costSum(sim))} ≈ ${money(costSum(sim)/rate('EUR'),'EUR')}</div>
 <div class="capline"><span>${limit!==null?'预算 '+money(limit)+' / '+money(limit/rate('EUR'),'EUR'):current?'个人预算上限未设置':'部分成员未设置预算'}</span>${limit!==null?`<b>预计使用 ${per}%</b>`:''}</div>
 ${limit!==null?`<div class="capbar"><span style="width:${Math.min(100,per)}%"></span></div>`:''}
 <div class="statistics"><div>已支出${breakdown(spent)}</div><div>待支出${breakdown(future)}</div>${limit!==null?`<div>${limit<expected?'预计超出':'预计结余'}${breakdown(Math.abs(limit-expected))}</div>`:''}</div>
 </div>
 <div class="money-box"><div class="between"><h3>费用构成</h3><small>点分类查看明细</small></div>
 <div class="distribution">${categories.map(y=>`<div style="width:${100*y.value/expected}%;background:${y.meta[2]}"></div>`).join('')}</div>
 ${categories.map(y=>`<button data-act="showgroup:${y.id}" class="cost-category"><span><i style="background:${y.meta[2]}"></i>${y.meta[0]}</span><span>${money(y.value)}<small>≈ ${money(y.value/rate('EUR'),'EUR')}</small></span></button>`).join('')||'<p class="hint">记下第一笔费用后查看分类。</p>'}</div></div>
 ${estimateGuide()}
 <a href="#gifts" class="gift-jump">${ico('gift',20)} 伴手礼清单 <span>查看图片与购买进度 ${ico('chevron-right',16)}</span></a>
 <div class="ledger-heading between"><h2>费用明细</h2>${tabs([['all','全部'],['paid','已支出'],['plan','待支出'],['sim','模拟数据']],budgetFilter,'bfilter')}</div>
 <div class="ledger-filters">
 ${ledgerSelect('ledgerDay','按日期筛选',[['all','所有日期'],...days.map(d=>[String(d),dt(d)])],billDay)}
 ${ledgerSelect('ledgerGroup','按分类筛选',[['all','所有分类'],...Object.entries(GROUPS).map(([k,g])=>[k,g[0]])],billGroup)}
 ${billGroup!=='all'||billDay!=='all'||budgetFilter!=='all'?btn('breset','重置','plain-link'):''}
 <span>${visible.length} 笔 · 小计 <b>${money(subtotal)}</b> ≈ ${money(subtotal/rate('EUR'),'EUR')}</span></div>
 <div class="ledger">${visible.map(e=>{
  const [label,ic,color]=GROUPS[expenseGroup(e)],value=cost(e),local=e.local==='CNY'?'EUR':e.local
  return `<button data-act="expense:${e.id}" class="bill"><span class="bill-symbol ${e.gift?'gift-thumb':''}" style="background:${color}17;color:${color}">${e.gift?giftArt(e.gift.art):ico(ic,22)}</span>
  <span class="bill-name"><b>${html(e.title)}</b><small>${e.simulated?'<em>模拟数据</em>':''}${dt(e.day)} · ${label} · ${html(e.scope==='split'&&e.splitBy?e.splitBy+' 人平摊':scopeTitle(e.scope))} · ${e.paid?'已支出':'待支出'}</small></span>
  <span class="bill-original"><small>${e.paid?'实付原币':'计划原币'} · ${e.currency}</small>${money(e.amount,e.currency)}</span>
  <span class="bill-estimate">${breakdown(value,local)}</span>${ico('pencil',16)}</button>`
 }).join('')||`<div class="notice">暂无${budgetFilter==='plan'?'待支出':'匹配的'}记录。</div>`}</div>
 <div class="rates-row"><p>估值按 1 欧元 ≈ ${rate('EUR')} 元计算。外币按所选当地币种显示，汇总以人民币和欧元列示。${current?'选择姓名可切换个人账本。':''}</p>${btn('fx',ico('settings',17)+'调整汇率','plain-link')}</div>
 <p class="hint">这是共享账本，访问者均可查看和编辑。请只填写昵称，避免记录证件或付款账户信息。</p></section>`
}
function moneySelect(key,name,list,current){return `<label>${name}${selectField(key,list,current)}</label>`}
const currencySelect=(key,title,cur)=>moneySelect(key,title,Object.entries(CURRENCIES).map(([c,n])=>[c,`${c} · ${n}`]),cur)
const priceField=(name,label,value,req=true)=>field(name,label,value??'','number',`min="${name==='amount'?0:0.01}" max="99999999" step="0.01" placeholder="${req?'0.00':'未设置'}" ${req?'required':''}`)
function moneyDialog(title,k,id,content,del=false){
 const d=dialog(title,`<form class="form pad" data-money="${k}" data-key="${id||''}">${content}${submitRow(del?btn('billDelete',ico('trash',17)+'删除','danger'):'')}</form>`)
 const form=$('form',d)
 for(let label of $$('label',form)){const select=$('select',label);if(select)select.setAttribute('aria-label',label.firstChild.textContent)}
 return form
}
function editExpense(id){
 const e=trip.budget.expenses.find(x=>x.id===id)||{title:'',amount:null,day:Number(billDay)||day||20,currency:'EUR',local:'EUR',paid:false,category:billGroup==='all'?'food':billGroup,scope:member==='all'?'split':member,note:''}
 if(expenseGroup(e)==='gift')return giftEdit(id)
 const f=moneyDialog(id?'编辑费用':'记一笔','expense',id,`
 ${field('title','费用名称',e.title,'text','required maxlength="95" placeholder="如阿姆斯特丹机场往返车票"')}
 <div class="pair">${priceField('amount','原币金额',e.amount)}${currencySelect('currency','付款币种',e.currency)}</div>
 <div class="pair">${moneySelect('category','分类',Object.entries(GROUPS).map(([k,g])=>[k,g[0]]),expenseGroup(e))}${currencySelect('local','当地币种',e.local)}</div>
 <div class="pair">${dateInput('day','费用日期',e.day)}${moneySelect('paid','状态',[['yes','已支出'],['no','待支出']],e.paid?'yes':'no')}</div>
 <div class="sim-check"><label class="check"><input name="simulated" type="checkbox" ${e.simulated?'checked':''}>模拟数据</label><small>取消勾选后保留当前状态。选择「已支出」会自动取消标记。</small></div>
 ${moneySelect('scope','费用归属',[['each','每人按此金额计算'],['split','所有成员平摊总额'],['fixed','按指定人数平摊总额'],...members().map(p=>[p.id,p.name+' · 个人'])],e.scope==='split'&&e.splitBy?'fixed':e.scope)}
 ${field('splitBy','分摊人数（不受账本成员数影响）',e.splitBy||members().length,'number','min="1" max="50" step="1" required')}
 <div class="conversion"></div>${memo(e.note)}`,!!id)
 function update(){
  let fixed=f.elements.scope.value==='fixed',count=f.elements.splitBy
  count.disabled=!fixed;count.closest('label').style.display=fixed?'':'none'
  let v=Object.fromEntries(new FormData(f)),n=Number(v.amount)*rate(v.currency)/(fixed?Math.max(1,+v.splitBy||1):v.scope==='split'?members().length:1)
  $('.conversion',f).textContent=(fixed||v.scope==='split'?'每人分摊':'单人估值')+'　'+money(n)+' ≈ '+money(n/rate(v.local),v.local)+(v.local==='EUR'?'':' ≈ '+money(n/rate('EUR'),'EUR'))
 }
 f.elements.paid.onchange=()=>{if(f.elements.paid.value==='yes')f.elements.simulated.checked=false}
 f.elements.simulated.onchange=()=>{if(f.elements.simulated.checked)f.elements.paid.value='no'}
 f.addEventListener('input',update);update()
}
function editPerson(id){
 const p=person(id||'none')||{name:'',cap:null,currency:'CNY'}
 const f=moneyDialog(id?'编辑个人预算':'添加成员','person',id,`
 ${field('name','成员昵称',p.name,'text','required maxlength="24" placeholder="用于区分成员的昵称"')}
 <div class="pair">${priceField('cap','预算上限（可留空）',p.cap,false)}${currencySelect('currency','预算币种',p.currency)}</div>
 <div class="conversion"></div><p class="hint">每人费用按相同金额计入每位成员，平摊费用按成员人数重新分配。指定成员的费用只计入其个人预算。</p>`,!!id&&members().length>1)
 function update(){let v=Object.fromEntries(new FormData(f)),n=Number(v.cap)*rate(v.currency);$('.conversion',f).textContent=n?money(n)+' ≈ '+money(n/rate('EUR'),'EUR'):'未设上限仍可记账'}
 f.addEventListener('input',update);update()
}
function fxDialog(){
 const reference=Object.keys(REF).every(k=>REF[k]===rate(k))
 moneyDialog('编辑估算汇率','fx','',`<p>每 1 单位外币可兑换的人民币金额。调整会重算所有成员的估值，保留付款原币金额。</p>
 <div class="pair">${Object.keys(REF).filter(c=>c!=='CNY').map(c=>field(c,`${CURRENCIES[c]} · ${c}`,rate(c),'number','min="0.0001" max="9999" required step="0.000001"')).join('')}</div>
 ${btn('refRates',ico('rotate-ccw',16)+'恢复参考汇率','soft')}
 <p class="fx-source">${reference?'当前使用参考汇率。':'当前使用自定义汇率。'}初始估值采用 ${ext('https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html','欧洲央行')} 2026 年 12 月 28 日参考值，卡塔尔里亚尔按 ${ext('https://www.qcb.gov.qa/en/Pages/MonetaryPolicyTools.aspx','卡塔尔央行')} 美元挂钩价折算。实际结算以账单为准。</p>`)
}
function finishMoney(msg){closeAll();render();save(msg)}
function moneyClick(action,id){
 if(action.startsWith('gift'))return giftAction(action,id)
 switch(action){
 case 'member': member=id;budgetFilter=billDay=billGroup='all';render();break
 case 'breset':budgetFilter=billDay=billGroup='all';refreshLedger();break
 case 'showgroup':billDay=budgetFilter='all';billGroup=id;render();$('.ledger-heading').scrollIntoView({block:'start'});break
 case 'bfilter':budgetFilter=id;render();break
 case 'expense':editExpense(id);break
 case 'profile':editPerson(id);break
 case 'newPerson':editPerson();break
 case 'groupLimits':dialog('选择成员',`<div class="pad">${members().map(p=>btn('profile:'+p.id,html(p.name)+ico('pencil',15),'editable')).join('')}</div>`);break
 case 'fx':fxDialog();break
 case 'refRates':for(let c of Object.keys(REF))if(c!=='CNY')$(`[name="${c}"]`,topDialog()).value=REF[c];break
 case 'billDelete':{
  const {money:k,key}= $('form',topDialog()).dataset
  if(k==='person'&&trip.budget.expenses.some(e=>e.scope===key))return toast('请先调整该成员名下的个人费用')
  let p=k==='person'
  const d=dialog('确认删除',`<div class="pad"><p>${p?'移除这位成员后将重新分摊费用。':'这笔费用将从共享账本中删除。'}</p><div class="buttons">${btn('close','取消','soft')}<button class="primary" id="remove-bill">确认删除</button></div></div>`)
  $('#remove-bill',d).onclick=()=>{
   if(p){billDay=billGroup=budgetFilter='all';trip.budget.people=members().filter(x=>x.id!==key);member=members()[0].id}
   else trip.budget.expenses=trip.budget.expenses.filter(x=>x.id!==key)
   finishMoney('已删除')
  };break
 }
 }
}
document.addEventListener('submit',e=>{
 const f=e.target,k=f.dataset.money
 if(!k)return
 e.preventDefault()
 const v=Object.fromEntries(new FormData(f)),id=f.dataset.key,b=trip.budget
 if(k==='gift')return saveGift(f,id,v)
 if(k==='giftLimit'){b.giftLimit=+v.cap;return finishMoney('伴手礼预算已更新')}
 if(k==='person'){
  let name=v.name.trim()
  if(!name||members().some(x=>x.name===name&&x.id!==id))return toast('请填写不重复的昵称')
  if(!id&&members().length>=50)return toast('最多可添加 50 位成员')
  member=id||'p'+Date.now()
  let p={id:member,name,cap:v.cap?Number(v.cap):null,currency:v.currency}
  if(id)Object.assign(person(id),p);else b.people.push(p)
 }else if(k==='expense'){
  if(!v.title.trim())return toast('请填写费用名称')
  if(!id&&b.expenses.length>=500)return toast('账本最多容纳 500 项')
  let x={id:id||'e'+Date.now(),title:v.title.trim(),amount:Number(v.amount),currency:v.currency,local:v.local,day:toDay(v.day),category:v.category==='gift'?'other':v.category==='metro'?'rail':v.category,bucket:['metro','gift'].includes(v.category)?v.category:undefined,simulated:!!v.simulated&&v.paid!=='yes',scope:v.scope==='fixed'?'split':v.scope,splitBy:v.scope==='fixed'?Number(v.splitBy):undefined,note:v.note.trim(),paid:v.paid==='yes'}
  if(id)Object.assign(b.expenses.find(z=>z.id===id),x);else b.expenses.push(x)
  if(!['each','split'].includes(x.scope))member=x.scope
  if(!id)budgetFilter=billDay=billGroup='all'
 }else if(k==='fx'){
  for(let c of Object.keys(REF))if(c!=='CNY')b.rates[c]=Number(v[c])
 }
 finishMoney(k==='fx'?'汇率已更新':'预算已保存')
})
