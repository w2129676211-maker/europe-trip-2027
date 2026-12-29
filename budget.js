'use strict'
const REF={CNY:1,EUR:7.1355,MYR:1.603627,QAR:1.836005,USD:6.683057}
const CURRENCIES={EUR:'欧元',CNY:'人民币',MYR:'马来西亚林吉特',QAR:'卡塔尔里亚尔',USD:'美元'}
const GROUPS={air:['机票','plane','#f85c39'],rail:['地面交通','train-front','#3878b6'],stay:['住宿','bed-double','#219489'],food:['餐饮','utensils','#dda927'],sight:['游览','ticket','#9368b3'],other:['其他','wallet','#73767f']}
function newBudget(){
 return {people:[{id:'p1',name:'旅行者 1',cap:null,currency:'CNY'}],rates:{...REF},expenses:[
 ['kulcdg','KUL – CDG · 吉隆坡飞巴黎',19,2194,'CNY','MYR','air','含多哈转机，按整段票价计一次。'],
 ['ouigo','巴黎北站 – 布鲁塞尔南站',23,15,'EUR','EUR','rail','OUIGO Train Classique · 每人 15 欧元。按运营方线路标为 Bruxelles-Midi，具体到站请核对车票。'],
 ['crlpsa','CRL – PSA · 沙勒罗瓦飞比萨',24,375,'CNY','EUR','air','瑞安航空 FR3745'],
 ['paris','巴黎宜必思 · 三晚',20,150,'CNY','EUR','stay','1 月 20 日入住，1 月 23 日退房。三晚合计每人 150 元。'],
 ['linxmn','LIN – XMN · 米兰飞厦门',32,2509,'CNY','EUR','air','含阿姆斯特丹转机，按联程票价计一次。']
 ].map(([id,title,day,amount,currency,local,category,note])=>({id,title,day,amount,currency,local,category,note,scope:'each',paid:true}))}
}
let member='p1',budgetFilter='all'
const members=()=>trip.budget.people
const person=(id=member)=>members().find(p=>p.id===id)
const rate=cur=>trip.budget.rates[cur]
const money=(v,c='CNY')=>({CNY:'¥',EUR:'€',MYR:'RM ',QAR:'QR ',USD:'US$'}[c]+(Math.round((v+Number.EPSILON)*100)/100).toLocaleString('zh-CN',{minimumFractionDigits:2,maximumFractionDigits:2}))
const breakdown=(v,c='EUR')=>`<strong>${money(v)}</strong><small>≈ ${money(v/rate(c),c)}</small>`
const cost=e=>e.amount*rate(e.currency)*(e.scope==='each'&&member==='all'?members().length:e.scope==='split'&&member!=='all'?1/members().length:1)
const forMember=()=>trip.budget.expenses.filter(e=>member==='all'||e.scope==='each'||e.scope==='split'||e.scope===member)
const total=values=>values.reduce((t,v)=>t+v,0)
const costSum=rows=>total(rows.map(cost))
const scopeTitle=key=>key==='each'?'每人':key==='split'?'总额平摊':person(key)?.name||'个人'
function budgetPage(){
 if(member!=='all'&&!person())member=members()[0].id
 const current=person(),rows=forMember(),spent=costSum(rows.filter(x=>x.paid)),future=costSum(rows.filter(x=>!x.paid)),expected=spent+future
 const people=current?[current]:members(),limit=people.every(p=>p.cap!==null)?total(people.map(p=>p.cap*rate(p.currency))):null
 const categories=Object.entries(GROUPS).map(([id,meta])=>({id,meta,value:costSum(rows.filter(e=>e.category===id))})).filter(y=>y.value>0).sort((a,b)=>b.value-a.value)
 const per=limit?Math.round(100*expected/limit):0
 const visible=rows.filter(e=>budgetFilter==='all'||(budgetFilter==='paid'?e.paid:!e.paid)).sort((a,b)=>a.day-b.day)
 return `<section class="shell inner money-view">
 <div class="section-heading"><h1>旅行预算</h1><div class="money-actions">${btn('fx',ico('coins',18)+'汇率','soft')}${btn('expense',ico('plus',18)+'记一笔','primary')}</div></div>
 <div class="members">${members().map((p,i)=>btn('member:'+p.id,`<span>${i+1}</span>${html(p.name)}`,member===p.id?'current':'')).join('')}
 ${members().length>1?btn('member:all',ico('users',16)+'全员合计',member==='all'?'current':''):''}
 ${btn('newPerson',ico('user-plus',17)+'添加成员','add-person')}</div>
 <div class="summary-grid"><div class="money-hero">
 <div class="between"><span>${current?'个人已支出':'全员已支出'}</span>${btn(current?'profile:'+current.id:'groupLimits',ico('pencil',15)+(limit===null?'设置预算':'编辑预算'),'edit-limit')}</div>
 <div class="big-cost">${money(spent)} <span>≈ ${money(spent/rate('EUR'),'EUR')}</span></div>
 <div class="capline"><span>${limit!==null?'预算 '+money(limit)+' / '+money(limit/rate('EUR'),'EUR'):current?'个人预算上限未设置':'部分成员未设置预算'}</span>${limit!==null?`<b>预计使用 ${per}%</b>`:''}</div>
 ${limit!==null?`<div class="capbar"><span style="width:${Math.min(100,per)}%"></span></div>`:''}
 <div class="statistics"><div>待支出${breakdown(future)}</div><div>预计总计${breakdown(expected)}</div>${limit!==null?`<div>${limit<expected?'预计超出':'预计结余'}${breakdown(Math.abs(limit-expected))}</div>`:''}</div>
 </div>
 <div class="money-box"><div class="between"><h3>费用构成</h3><small>含待支出</small></div>
 <div class="distribution">${categories.map(y=>`<div style="width:${100*y.value/expected}%;background:${y.meta[2]}"></div>`).join('')}</div>
 ${categories.map(y=>`<div class="cost-category"><span><i style="background:${y.meta[2]}"></i>${y.meta[0]}</span><span>${money(y.value)}<small>≈ ${money(y.value/rate('EUR'),'EUR')}</small></span></div>`).join('')||'<p class="hint">记下第一笔费用后查看分类。</p>'}</div></div>
 <div class="ledger-heading between"><h2>费用明细</h2>${tabs([['all','全部'],['paid','已支出'],['plan','待支出']],budgetFilter,'bfilter')}</div>
 <div class="ledger">${visible.map(e=>{
  const [label,ic,color]=GROUPS[e.category],value=cost(e),local=e.local==='CNY'?'EUR':e.local
  return `<button data-act="expense:${e.id}" class="bill"><span class="bill-symbol" style="background:${color}17;color:${color}">${ico(ic,22)}</span>
  <span class="bill-name"><b>${html(e.title)}</b><small>${dt(e.day)} · ${label} · ${html(scopeTitle(e.scope))} · ${e.paid?'已支出':'待支出'}</small></span>
  <span class="bill-original"><small>${e.paid?'实付原币':'计划原币'} · ${e.currency}</small>${money(e.amount,e.currency)}</span>
  <span class="bill-estimate">${breakdown(value,local)}</span>${ico('pencil',16)}</button>`
 }).join('')||`<div class="notice">暂无${budgetFilter==='plan'?'待支出':'匹配的'}记录。</div>`}</div>
 <div class="rates-row"><p>估值按 1 欧元 ≈ ${rate('EUR')} 元计算。外币按所选当地币种显示，汇总以人民币和欧元列示。${current?'选择姓名可切换个人账本。':''}</p>${btn('fx',ico('settings',17)+'调整汇率','plain-link')}</div>
 <p class="hint">这是共享账本，访问者均可查看和编辑。请只填写昵称，避免记录证件或付款账户信息。</p></section>`
}
function moneySelect(key,name,list,current){return `<label>${name}${selectField(key,list,current)}</label>`}
const currencySelect=(key,title,cur)=>moneySelect(key,title,Object.entries(CURRENCIES).map(([c,n])=>[c,`${c} · ${n}`]),cur)
const priceField=(name,label,value,req=true)=>field(name,label,value??'','number',`min="0.01" max="99999999" step="0.01" placeholder="${req?'0.00':'未设置'}" ${req?'required':''}`)
function moneyDialog(title,k,id,content,del=false){
 const d=dialog(title,`<form class="form pad" data-money="${k}" data-key="${id||''}">${content}${submitRow(del?btn('billDelete',ico('trash',17)+'删除','danger'):'')}</form>`)
 const form=$('form',d)
 for(let label of $$('label',form)){const select=$('select',label);if(select)select.setAttribute('aria-label',label.firstChild.textContent)}
 return form
}
function editExpense(id){
 const e=trip.budget.expenses.find(x=>x.id===id)||{title:'',amount:null,day:day||20,currency:'EUR',local:'EUR',paid:false,category:'food',scope:member==='all'?'split':member,note:''}
 const f=moneyDialog(id?'编辑费用':'记一笔','expense',id,`
 ${field('title','费用名称',e.title,'text','required maxlength="95" placeholder="如阿姆斯特丹机场往返车票"')}
 <div class="pair">${priceField('amount','原币金额',e.amount)}${currencySelect('currency','付款币种',e.currency)}</div>
 <div class="pair">${moneySelect('category','分类',Object.entries(GROUPS).map(([k,g])=>[k,g[0]]),e.category)}${currencySelect('local','当地币种',e.local)}</div>
 <div class="pair">${dateInput('day','费用日期',e.day)}${moneySelect('paid','状态',[['yes','已支出'],['no','待支出']],e.paid?'yes':'no')}</div>
 ${moneySelect('scope','费用归属',[['each','每人按此金额计算'],['split','所有人平摊总额'],...members().map(p=>[p.id,p.name+' · 个人'])],e.scope)}
 <div class="conversion"></div>${memo(e.note)}`,!!id)
 function update(){
  let v=Object.fromEntries(new FormData(f)),n=Number(v.amount)*rate(v.currency)/(v.scope==='split'?members().length:1)
  $('.conversion',f).textContent=(v.scope==='split'?'每人分摊':'单人估值')+'　'+money(n)+' ≈ '+money(n/rate(v.local),v.local)+(v.local==='EUR'?'':' ≈ '+money(n/rate('EUR'),'EUR'))
 }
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
 switch(action){
 case 'member': member=id;budgetFilter='all';render();break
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
   if(p){trip.budget.people=members().filter(x=>x.id!==key);member=members()[0].id}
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
  let x={id:id||'e'+Date.now(),title:v.title.trim(),amount:Number(v.amount),currency:v.currency,local:v.local,day:toDay(v.day),category:v.category,scope:v.scope,note:v.note.trim(),paid:v.paid==='yes'}
  if(id)Object.assign(b.expenses.find(z=>z.id===id),x);else b.expenses.push(x)
  if(!['each','split'].includes(x.scope))member=x.scope
  budgetFilter='all'
 }else if(k==='fx'){
  for(let c of Object.keys(REF))if(c!=='CNY')b.rates[c]=Number(v[c])
 }
 finishMoney(k==='fx'?'汇率已更新':'预算已保存')
})
