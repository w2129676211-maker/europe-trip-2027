'use strict'
const giftCities=['paris','brussels','pisa','florence','rome','milan','amsterdam']
const giftCatalog=[
 ['paris',20,'法式薰衣草香皂',3,60,'家人','蒙马特 · 阿贝斯广场附近香皂店'],
 ['paris',21,'巴黎艺术明信片',6,15,'同学和朋友','卢浮宫 · 博物馆商店'],
 ['brussels',23,'比利时巧克力礼盒',3,90,'家人和朋友','大广场周边 · 巧克力专门店'],
 ['pisa',25,'比萨斜塔冰箱贴',3,25,'朋友','奇迹广场周边 · 纪念品摊位'],
 ['florence',25,'皮革钥匙扣',2,80,'家人','圣洛伦佐市场附近 · 皮具店'],
 ['florence',25,'手工花纸书签',4,20,'同学','老桥附近 · 手工纸品店'],
 ['rome',26,'斗兽场磁贴',4,25,'朋友','斗兽场附近 · 纪念品店'],
 ['rome',27,'罗马街景插画',3,30,'朋友','纳沃纳广场附近 · 画铺'],
 ['milan',30,'意式浓缩咖啡粉',2,70,'家人','米兰大教堂附近 · 咖啡店'],
 ['milan',31,'意式杏仁脆饼',2,45,'朋友','布雷拉街区 · 面包房或超市'],
 ['amsterdam',32,'荷兰焦糖华夫饼',3,45,'家人和朋友','中央车站附近 · 超市'],
 ['amsterdam',32,'彩绘木鞋挂件',2,45,'朋友','水坝广场附近 · 纪念品店']
]
function giftDefaults(){
 return giftCatalog.map(([city,day,name,qty,unit,recipient,shop],art)=>({
  id:'eugift'+art,title:CITY[city].name+' · '+name,day,note:'',amount:qty*unit,currency:'CNY',local:'EUR',
  paid:false,scope:'each',simulated:true,category:'other',bucket:'gift',gift:{city,qty,recipient,shop,art}
 }))
}
let giftFilter='all',giftCity='all'
const giftRows=()=>forMember().filter(e=>expenseGroup(e)==='gift').sort((a,b)=>a.day-b.day)
const giftName=e=>e.title.replace(/^(巴黎|布鲁塞尔|比萨|佛罗伦萨|罗马|米兰|阿姆斯特丹) · /,'')
function giftInfo(e){
 const city=giftCities.find(k=>e.title.startsWith(CITY[k].name))||giftCities.find(k=>dates(k).includes(e.day))||'paris'
 return {city,qty:1,shop:'',recipient:'',art:-1,...e.gift}
}
function giftArt(i){
 return i>=0&&i<giftCatalog.length?`<span class="gift-art" role="img" aria-label="${giftCatalog[i][2]}示意图" style="background-position:${i%4*100/3}% ${Math.floor(i/4)*50}%"></span>`:`<span class="gift-art blank-art">${ico('gift',36)}</span>`
}
function giftCard(e){
 const g=giftInfo(e),c=CITY[g.city],n=cost(e),count=g.qty*(e.scope==='each'&&member==='all'?members().length:1)
 return `<article class="gift-card ${e.paid?'bought':''}">
 <button type="button" class="gift-open" data-act="giftEdit:${e.id}" aria-label="编辑${html(e.title)}">
 <span class="gift-image">${giftArt(g.art)}<span class="gift-city">${flag(c)}${c.name}</span></span>
 <span class="gift-body"><span class="between gift-title"><b>${html(giftName(e))}</b>${ico('pencil',16)}</span>
 <span class="gift-detail">${ico('users',16)}${html(g.recipient||'填写收礼人')}</span>
 <span class="gift-detail">${ico('map-pin',16)}${html(g.shop||'填写购买地点')}</span>
 <span class="gift-detail">${ico('calendar',16)}${dt(e.day)} · ${html(scopeTitle(e.scope))} · ${count} 件</span>
 <span class="gift-price"><b>${money(n)}</b> ≈ ${money(n/rate('EUR'),'EUR')}</span></span></button>
 <div class="gift-status"><label><input type="checkbox" data-buy="${e.id}" aria-label="${html(e.title)}已购买" ${e.paid?'checked':''}>${e.paid?'已购买':'待购买'}</label>
 ${e.simulated?'<em>模拟数据</em>':e.paid?'<small>已记入支出</small>':'<small>已列入计划</small>'}</div></article>`
}
function giftPage(){
 if(member!=='all'&&!person())member=members()[0].id
 const rows=giftRows(),bought=rows.filter(e=>e.paid),used=costSum(bought),all=costSum(rows),cap=(trip.budget.giftLimit??1500)*(member==='all'?members().length:1)
 const match=rows.filter(e=>(giftCity==='all'||giftCity===giftInfo(e).city)&&(giftFilter==='all'||e.paid===(giftFilter==='yes')))
 const amt=n=>`${money(n)} <small>≈ ${money(n/rate('EUR'),'EUR')}</small>`
 return `<section class="shell inner gift-page"><div class="section-heading"><h1>伴手礼清单</h1>
 <div class="money-actions">${btn('giftBudget',ico('wallet',17)+'预算','soft')}${btn('giftEdit',ico('plus',17)+'添加礼物','primary')}</div></div>
 ${members().length>1?`<div class="members">${[...members(),{id:'all',name:'全员合计'}].map(p=>btn('member:'+p.id,html(p.name),member===p.id?'current':'')).join('')}</div>`:''}
 <div class="gift-totals">
 <div class="gift-target"><button data-act="giftLimit">${member==='all'?'全员':'每人'}伴手礼预算 ${ico('pencil',15)}</button><strong>${amt(cap)}</strong>
 <div class="gift-bar"><span style="width:${Math.min(100,used/(cap||1)*100)}%"></span></div>
 <span>${bought.length} / ${rows.length} 款已购买</span></div>
 <div>已购买<strong>${amt(used)}</strong></div><div>待购买<strong>${amt(all-used)}</strong></div>
 <div class="${all>cap+.005?'over':''}">清单合计<strong>${amt(all)}</strong><span>${Math.abs(all-cap)<.005?'预算已分配完':(all>cap?'预计超出 ':'还可安排 ')+money(Math.abs(all-cap))}</span></div>
 </div>
 <div class="gift-tools">${tabs([['all','全部'],['no','待购买'],['yes','已购买']],giftFilter,'giftFilter')}
 ${ledgerSelect('giftCity','筛选购买城市',[['all','全部城市'],...giftCities.map(k=>[k,CITY[k].name])],giftCity)}</div>
 <div class="gift-note">点图片可改收礼人、数量、地点和价格。勾选后按当前金额记入已支出。图片为 AI 示意图，店铺位置为建议。</div>
 <div class="gift-grid">${match.map(giftCard).join('')||'<p class="notice">没有符合条件的伴手礼。</p>'}</div></section>`
}
function giftEdit(id){
 const old=trip.budget.expenses.find(x=>x.id===id),city=giftCity==='all'?'paris':giftCity
 const e=old||{title:'',day:dates(city)[0]||20,currency:'EUR',scope:member==='all'?'split':member,note:'',gift:{city}}
 const g=giftInfo(e)
 const f=moneyDialog(old?'编辑伴手礼':'添加伴手礼','gift',id,`
 <div class="gift-editor">${giftArt(g.art)}<div>${field('title','礼物名称',giftName(e),'text','required maxlength="90"')}
 ${moneySelect('art','示意图',[[-1,'礼物图标'],...giftCatalog.map((x,i)=>[i,x[2]])],g.art)}</div></div>
 <div class="pair">${field('recipient','送给谁',g.recipient,'text','maxlength="100" placeholder="公开可见，请填昵称"')}${field('qty','买几个',g.qty,'number','min="1" max="999" step="1" required')}</div>
 ${field('shop','在哪里买',g.shop,'text','maxlength="180" placeholder="街区、店名或地址"')}
 <div class="pair">${moneySelect('city','购买城市',giftCities.map(k=>[k,CITY[k].name]),g.city)}${dateInput('day','购买日期',e.day)}</div>
 <div class="pair">${field('unit','单价',old?+(e.amount/g.qty).toFixed(6):'','number','min="0" step="any" required')}${moneySelect('currency','计价币种',Object.entries(CURRENCIES).map(([k,n])=>[k,n]),e.currency)}</div>
 <div class="pair">${priceField('amount','总价',e.amount)}${moneySelect('scope','费用归属',[['each','每人一份'],['split','所有人平摊'],...members().map(p=>[p.id,p.name])],e.scope)}</div>
 <div class="conversion"></div><div class="gift-checks"><label class="check"><input type="checkbox" name="paid" ${e.paid?'checked':''}>已购买</label><label class="check"><input type="checkbox" name="simulated" ${e.simulated?'checked':''}>模拟数据</label></div>
 <p class="hint">实际付款后可直接填总价，单价会随之更新。勾选已购买会取消模拟标记。所有访客都能查看，请使用昵称。</p>${memo(e.note)}`,!!old)
 const t=f.elements
 let remembered=!!(g.restoreSim||e.simulated)
 function update(ev){
  const field=ev?.target.name
  if(field==='art')$('.gift-art',f).outerHTML=giftArt(+t.art.value)
  if(field==='city'&&dates(t.city.value)[0])t.day.value=dateObj(dates(t.city.value)[0]).toISOString().slice(0,10)
  if(field==='paid'){t.simulated.checked=!t.paid.checked&&remembered}
  if(field==='simulated'){remembered=t.simulated.checked;if(remembered)t.paid.checked=false}
  if(field==='amount'&&+t.qty.value>0)t.unit.value=t.amount.value?+(Number(t.amount.value)/Number(t.qty.value)).toFixed(6):''
  if(field==='qty'||field==='unit')t.amount.value=t.unit.value&&t.qty.value?(Number(t.qty.value)*Number(t.unit.value)).toFixed(2):''
  const n=Number(t.amount.value)*rate(t.currency.value)/(t.scope.value==='split'?members().length:1)
  $('.conversion',f).textContent='每人计入 '+money(n)+' ≈ '+money(n/rate('EUR'),'EUR')
  f.dataset.restore=String(remembered)
 }
 f.addEventListener('input',update);update()
}
function saveGift(f,id,v){
 const b=trip.budget,old=b.expenses.find(x=>x.id===id)
 if(!v.title.trim())return toast('请填写礼物名称')
 if(!old&&b.expenses.length>=500)return toast('账本最多容纳 500 项')
 const gift={city:v.city,art:+v.art,qty:+v.qty,recipient:v.recipient.trim(),shop:v.shop.trim(),restoreSim:!!v.paid&&f.dataset.restore==='true'}
 const entry={id:id||'gift'+Date.now(),title:CITY[v.city].name+' · '+v.title.trim(),note:v.note.trim(),day:toDay(v.day),amount:+v.amount,currency:v.currency,local:'EUR',category:'other',bucket:'gift',scope:v.scope,paid:!!v.paid,simulated:!!v.simulated&&!v.paid,gift}
 if(old)Object.assign(old,entry)
 else b.expenses.push(entry)
 if(!['each','split'].includes(entry.scope))member=entry.scope
 if(!old)giftFilter=giftCity='all'
 finishMoney('伴手礼和预算已更新')
}
function giftAction(action,id){
 if(action==='giftFilter'){giftFilter=id;render()}
 if(action==='giftEdit')giftEdit(id)
 if(action==='giftLimit')moneyDialog('伴手礼预算','giftLimit','',`${priceField('cap','每人预算上限（人民币）',trip.budget.giftLimit??1500)}<p class="hint">适用于每位成员。调整上限会更新可用额度，各件礼物的金额保持不变。</p>`)
 if(action==='giftBudget'){billDay=budgetFilter='all';billGroup='gift';go('budget');setTimeout(()=>$('.ledger-heading')?.scrollIntoView({block:'start'}),100)}
}
document.addEventListener('change',ev=>{
 if(ev.target.name==='giftCity'){giftCity=ev.target.value;render()}
 const id=ev.target.dataset.buy
 if(!id)return
 const e=trip.budget.expenses.find(x=>x.id===id)
 if(!e)return
 const g=giftInfo(e)
 e.paid=ev.target.checked
 if(e.paid){g.restoreSim=!!e.simulated;e.simulated=false}
 else {e.simulated=!!g.restoreSim;g.restoreSim=false}
 e.gift=g
 render();save(e.paid?'已购买，已计入支出':'已移回待购买')
})
